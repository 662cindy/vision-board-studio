---
name: vision-board-studio
description: Create or revise an editable magazine-style vision board for desktop, iPad or iPhone using layered photos, HTML/CSS and exact-size PNG export. Use for image selection, optional role model imagery, composition or targeted replacements.
---

# Vision Board Studio

## Start from the request

Follow [PROMPTS.md](PROMPTS.md) for defaults, device selection and export. A bare project URL calls for the bundled 1920 × 1080 PNG. Deliver it without an intake form or a browser. Explicit requests such as a review or a single-photo edit take precedence. Do not require a device, personal photos or role model.

## Set the scope

Use the requested dimensions and audience. Ask only if missing information would change the work. Keep personal originals separate from public examples. To start from this example, copy `index.html`, `board.css`, `photos/` and `render.mjs` together to a new working folder. Keep the source record and license files with reused material. Do not use the bundled wallpaper for edits. For an existing board, preserve a recoverable copy.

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

## Check the result

For significant changes, review one small preview before final output unless asked to skip it. For a small change inspect the export directly. Check the actual PNG dimensions, all image layers, text and edge crops. Use the matching data-layout rule in `board.css` for a device-specific correction. Keep essential elements clear of the lock screen controls. Return the requested files and note anything unverified.
