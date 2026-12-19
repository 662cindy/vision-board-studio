# Vision Board Studio

用 HTML 和 CSS 把独立图片拼成一张可编辑的愿景板。示例 **Wide Awake** 从岸边的望远镜出发，沿着鲸跃的方向看到窗边亮起的灯，再顺着极光回到桌上的咖啡。六张图均由 AI 生成，人物为虚构背影。

![Wide Awake · 一张由观海者、跃鲸、暖灯、拉花、花枝与极光组成的英文拼贴](preview.png)

## 不写代码也能用

把下面整段复制给能读取项目文件的助手，填好方括号即可。

```text
请用 Vision Board Studio 做可编辑愿景板，按每台设备和方向分别交付 PNG。
设备（电脑／iPad／iPhone）和机型或屏幕像素（宽 × 高）、方向（iPad 横／竖／都要；iPhone 竖版）如下，多个设备可复制此行。
- [设备] ｜ [准确机型或宽 × 高 px] ｜ [方向]
主题／风格：[想表达的感受、色彩、文字，或沿用示例]
素材：[附件、授权范围、可否生成新图，或沿用示例]
可选 role model：[欣赏的人或特质、想表达的行为或价值、自己有权使用的图片。可留空，无需露脸]
请优先使用我给出的像素。只有机型时，请核实精确型号和分辨率再做，不清楚时只问缺的那一项。iPad 和 iPhone 请使用各自布局，为系统元素留空间。不要拉伸。
```

电脑通用示例有 1920 × 1080（16∶9）、2560 × 1600（16∶10），Mac 与 Windows 均可用，也支持自定义像素。示例不绑定机型。iPad 可选横版、竖版或两张都要，选两张时按长短边分别排列。iPhone 支持实验性竖版锁屏布局（预览 1170 × 2532）；请填写实际屏幕像素，其他手机、横版及真机遮挡尚未验证。

## 自己动手的三个步骤

1. **打开**　保留文件夹结构，用 Chrome 打开 [index.html](index.html)。无需联网或安装依赖。
2. **换图**　在工作副本的 `photos/` 放入自己的图片。在 `index.html` 找到 `class="layer tile lookout"`，只替换其中的 `img`，保存并刷新。保留原图便于还原。

   ```html
   <img src="photos/my-scene.jpg" alt="A path through the dunes at sunrise.">
   ```

3. **导出**　安装 Node.js 和 Google Chrome 后，在项目文件夹运行以下命令。无需安装 npm 包。同名文件会保留，再次导出请换文件名。

   ```sh
   node render.mjs 1600 900 wide.png
   node render.mjs 2560 1664 custom.png cover
   ```

### 一次做几种尺寸

下列命令分别演示通用电脑分辨率和 [iPad（第十代）的 2360 × 1640 屏幕](https://support.apple.com/en-us/111840)。请用目标屏幕的实际像素替换宽高。每条命令输出一张图。

```sh
node render.mjs 1920 1080 desktop-16x9.png
node render.mjs 2560 1600 desktop-16x10.png cover
node render.mjs 2360 1640 tablet-wide.png cover ipad
node render.mjs 1640 2360 tablet-tall.png cover ipad
```

最后的 `ipad` 会按宽高选用独立布局。横版让海面和极光上下衔接，竖版把鲸移至顶部，人物和灯移到中段。打开示例后可在地址末尾分别加 `?layout=landscape` 或 `?layout=portrait` 检查平板构图。两种方向均已按以上像素导出并检查。标题与短句避开了屏幕顶部和底部，实际时钟、图标和程序坞的遮挡会随设备设置变化，未在实体平板上测试。

## 调整构图

[board.css](board.css) 的电脑布局以 1600 × 900 为基准。平板的横版和竖版规则分别位于文件末尾的 `[data-layout="landscape"]` 和 `[data-layout="portrait"]` 下。每张图有独立的选择器，改动一个图层后刷新即可查看效果。

| 图层 | 选择器 | 换图时先看 |
| --- | --- | --- |
| 观海者 | `.lookout` | 头部、手与望远镜是否避开撕边 |
| 跃鲸 | `.ocean` | 胸鳍和头部是否完整 |
| 暖灯 | `.room` | 灯罩两端与画布右沿的距离 |
| 咖啡 | `.coffee` | 杯口和拉花是否完整 |
| 极光 | `.night` | 光带弯折处是否露出 |
| 花枝 | `.flowers` | 透明背景和枝条的交叠位置 |

- `--x`、`--y` 移动图层，`--w`、`--h` 改变取景框，`--z` 越大越靠前，`--tilt` 控制旋转。
- `--crop: 55% 40%` 表示水平和垂直对齐位置。图片会等比铺满，只有超出框的方向会移动。原图和框等比例时，先改框的宽或高。部分图层的 `--edge` 控制剪边。
- 在 `index.html` 编辑标题和短句，分别用 `.masthead`、`.note` 调位置。可用 [PROMPTS.md](PROMPTS.md) 和 [SKILL.md](SKILL.md) 指定只换一张图，或用场景表现欣赏的特质。

## 选择导出比例

默认 `contain` 保留整幅，比例不同时留底色。`cover` 从中心裁边并铺满。`stretch` 会分别缩放宽高，可能使圆形变椭圆。可在浏览器地址末尾加 `?fit=cover` 查看当前窗口的裁剪效果。

运行 `node render.mjs --help` 查看参数。默认输出 2560 × 1440，每边可指定 400–8192 像素。Chrome 安装在其他位置时，用环境变量 `CHROME_PATH` 指定可执行文件。

已在 macOS 上用 Node.js 和 Chrome 实测 1600 × 900 的默认模式、2560 × 1600 和 2560 × 1664 的 `cover` 模式和同名保护。2560 × 1664 左右各裁去约 108 个设计像素，包括一部分衣袖与窗景。其他平台的字体和换行可能不同。

## 公开分享前

在独立副本里制作私人版本。发布时按清单检查素材目录，未引用的照片也可能随文件夹一起公开。核对 [素材来源](ATTRIBUTION.md) 和 [许可说明](LICENSE-NOTES.md)，替换图片后同步更新来源记录和预览。

### iPhone 竖版（实验性）

[查看 1170 × 2532 锁屏预览](preview-iphone.png)。上方为时钟留出空间；鲸、标题和下半部分照片采用独立竖版构图。实际锁屏组件遮挡尚未在真机验证。

```bash
node render.mjs 1170 2532 iphone-lockscreen.png cover iphone
```

按你的屏幕像素替换宽高；建议先打开 `index.html?layout=phone` 检查裁剪。
