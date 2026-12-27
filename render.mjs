import { spawnSync } from "node:child_process";
import { constants, copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
if (args[0] === "--help") {
  console.log("用法：node render.mjs [宽] [高] [输出.png] [contain|cover|stretch] [ipad|iphone]");
  console.log("无参数时输出 2560 × 1440 wallpaper.png。");
  process.exit(0);
}

function render() {
  const [widthText = "2560", heightText = "1440", output = "wallpaper.png", fit = "contain", layout = "desktop"] = args;
  const width = Number(widthText);
  const height = Number(heightText);
  if (args.length > 5 || !["desktop", "ipad", "iphone"].includes(layout) || ![width, height].every(n => Number.isInteger(n) && n >= 400 && n <= 8192)
      || !["contain", "cover", "stretch"].includes(fit) || !/\.png$/i.test(output)) {
    throw new Error("请指定 400–8192 之间的整数宽高、PNG 文件名、有效的适配方式及可选布局（desktop、ipad、iphone）。运行 --help 查看用法。");
  }

  if (layout === "iphone" && (width >= height || fit === "stretch")) {
    throw new Error("iPhone 锁屏请使用竖版像素，适配方式用 cover 或 contain。");
  }

  const destination = resolve(output);
  if (existsSync(destination)) throw new Error("输出文件已存在，请换一个文件名。");

  const chrome = process.env.CHROME_PATH || (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : process.platform === "win32"
    ? join(process.env.PROGRAMFILES || "C:\\Program Files", "Google", "Chrome", "Application", "chrome.exe")
    : "google-chrome");
  const scratch = mkdtempSync(join(tmpdir(), "vision-board-"));
  try {
    const screenshot = join(scratch, "board.png");
    const page = new URL(`./index.html?fit=${fit}`, import.meta.url);
    if (layout === "iphone") page.searchParams.set("layout", "phone");
    if (layout === "ipad") page.searchParams.set("layout", width >= height ? "landscape" : "portrait");
    if (!existsSync(new URL("./index.html", import.meta.url))) {
      throw new Error("找不到 index.html，请保留完整的项目目录。");
    }
    const result = spawnSync(chrome, [
      "--headless", "--disable-gpu", "--no-first-run", "--disable-background-networking",
      "--hide-scrollbars", `--user-data-dir=${join(scratch, "profile")}`,
      "--force-color-profile=srgb", "--force-device-scale-factor=1",
      `--window-size=${width},${height}`, "--virtual-time-budget=3000",
      "--dump-dom", `--screenshot=${screenshot}`, page.href,
    ], { encoding: "utf8", timeout: 45000 });
    if (result.error || result.status !== 0 || !existsSync(screenshot)) {
      const detail = result.error?.message || result.stderr?.trim().split("\n").at(-1);
      throw new Error(`无法启动兼容的无头浏览器或完成截图。请检查 Chrome/Chromium、CHROME_PATH 和运行权限。${detail ? ` (${detail})` : ""}`);
    }

    const assets = result.stdout.match(/<html\b[^>]*\sdata-export-assets="([^"]*)"/i)?.[1];
    if (assets === undefined) throw new Error("页面未完成加载检查，请检查 index.html。");
    if (assets) throw new Error(`无法加载素材：${decodeURIComponent(assets)}。请检查相对路径和文件格式。`);

    const png = readFileSync(screenshot);
    if (png.length < 24 || png.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a"
        || png.readUInt32BE(16) !== width || png.readUInt32BE(20) !== height) {
      throw new Error("导出文件不是所要求尺寸的 PNG。");
    }
    copyFileSync(screenshot, destination, constants.COPYFILE_EXCL);
    console.log(`已导出 ${width} × ${height} PNG：${destination}`);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

try {
  render();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
