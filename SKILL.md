---
name: vision-board-studio
description: Create or revise an editable magazine-style vision board or desktop wallpaper using layered photos, HTML/CSS and exact-size PNG export. Use for image selection, optional role model imagery, composition or targeted replacements.
---

# Vision Board Studio

## Collect a single brief

Accept multiple devices in one request. Use this form only as needed. Skip fields already provided.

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

Treat explicit pixel dimensions as authoritative. For a model alone, verify the exact variant and native pixel dimensions against manufacturer specifications. If ambiguous, ask only for the missing detail on that device. Never infer resolution from the OS, a product family, a scaled desktop setting or this sample. Continue with confirmed devices. Optional role model fields never block output.

Use the desktop composition for computers. For iPad select the independent landscape or portrait arrangement using the ipad argument below. For both directions, render separate files with the long side horizontal and then vertical. Keep essential content clear of status, clock and dock areas. Check each crop and adapt layers if the target shape differs significantly. Never stretch a desktop image to fit a tablet. For an experimental iPhone lock screen, use the independent phone layout and the verified width and height. Leave the top clear for the clock. Inspect crops at other ratios; device overlays have not been tested.

## Set the scope

Use the requested dimensions and audience. Ask only if missing information would change the work. Keep personal originals separate from public examples. To start from this example, copy `index.html`, `board.css`, `photos/` and `render.mjs` together to a new working folder. Retain the source record when reusing imagery. For an existing board, preserve a recoverable copy.

Choose one visual focus. Connect smaller images through light, color, movement or shape. Preserve individual colors unless the user requests grading. Let the images guide the typography. The sample's subjects, colors, text and placement are editable choices.

## Optional role model

The user may name someone they admire, a trait, a behavior or value to show, and an image they have permission to use. All fields are optional. A name can inform a theme without appearing on the board. Translate the value into a visible action, object or scene. By default use a symbolic scene or an original, unrecognizable fictional person. No face or reference photo is required. Do not upload personal references without permission or imitate a specific person's face.

Before using any real portrait for publication, check three questions separately for that image.

1. Does the photographer or rights holder allow cropping, collage, public display and redistribution of the image file in an editable package? Record the actual terms and attribution. A source link alone is insufficient.
2. Is use of the person's likeness cleared for this audience and context? Check any applicable release and its scope separately.
3. Could the composition, names, branding or surrounding words imply endorsement or affiliation?

If uncertain, substitute a cleared scene, original fictional subject or clearly marked placeholder. Report generation status honestly.

## Replace one layer

1. Find the named figure and corresponding CSS rule. The sample's portrait is `.lookout`. Assess the candidate at the actual frame ratio, including any clipped edge. If asked for options only, show a short sourced selection and wait.
2. Save the new asset under a fresh relative path. Update the selected image's `src` and `alt`. Keep the figure class and sibling layers intact. Adjust only that layer's `--crop` first. If needed and authorized, change its size, position, mask, angle or stacking order. Check hands, gaze, key objects and neighboring text.
3. For publication, list each asset, creator or generator, original URL if any, terms and retrieval or generation date in [ATTRIBUTION.md](ATTRIBUTION.md). Package only reviewed files. Check for unused private assets, identifying metadata, local paths, hidden drafts and broken references.

## Export and verify

For a new layout or substantial change use one small preview to check emphasis, overlaps and legibility. Make necessary corrections before final exports. Respect requests to skip a preview.

Run `node render.mjs WIDTH HEIGHT FILE.png [contain|cover|stretch] [ipad|iphone]` with Node.js and Chrome. Omit the final argument on desktop. For iPad use, for example, `node render.mjs 2360 1640 tablet-wide.png cover ipad` and `node render.mjs 1640 2360 tablet-tall.png cover ipad`. Substitute verified dimensions. Use the matching `[data-layout="landscape"]` or `[data-layout="portrait"]` rules for layout-specific corrections. For tablet output choose `cover` or `contain` only. Default to `contain` for the complete composition. Check edge crops for `cover`. Use `stretch` only when distortion is acceptable. Use a new filename for each export. Verify the PNG dimensions and inspect the actual output at each requested aspect ratio. Return the editable files and requested images. See [README.md](README.md) and [PROMPTS.md](PROMPTS.md).

- Experimental iPhone example: `node render.mjs 1170 2532 iphone-lockscreen.png cover iphone`. Verify the target dimensions and recheck the top clock area on the actual lock screen.
