---
name: make-scene
description: Draw a new background scene, for any subject, in the soft storybook-realist tone of the Felix Stickers version 2 scenes. Use when the user asks for a scene, background, backdrop or picture "like the woods / reef / garden one", or wants the same tone with another subject. Writes scenes/<key>.svg and PNG copies, and shows them.
---

# Make a scene

1. **Subject.** Take it from the user's words. If they gave only a topic ("space", "farm"), choose a place, a time and one landmark yourself and say which;
   do not ask. Size is 1200 x 1200 unless they name a use (iPad wallpaper 2048 x 1536, phone 1179 x 2556, wide 1920 x 1080).
2. **Look first.** Render or view one of the existing scenes (`js/sets/woods.js`, `garden.js`, `reef.js`, `diggers.js`; `node tools/preview_set.js woods <folder>` draws it) so the
   tone is in front of you. Do not reuse its shapes.
3. **Draw** by the block in `planning/scene_prompt.md`, following every part. Write the five-line plan it asks for in your reply to the user, before you draw. Write `scenes/<key>.svg`, a complete SVG file with `xmlns` and `viewBox="0 0 W H"`.
4. **Look and fix.** `node tools/render_scene.js scenes/<key>.svg`, then open the PNG from the preview folder you gave (a scratch folder, so only the `.svg` goes into `scenes/`).
   To see a part up close, add a crop: `node tools/render_scene.js scenes/<key>.svg <scratch-folder> 600,700,500,400` (x, y, width, height) writes `<key>-crop.png` at 2x into the scratch folder. At least three rounds, redrawing the weakest parts
   from scratch. The tone numbers are a guide for daylight; your eye decides, and indoor, night, snow or mist scenes will differ: a pale middle is correct there, so the checker's "few elements" and "top not paler" notes can be ignored when the picture is right.
5. **Show** the user the PNG from the preview folder (`-paper.png` has the book's printed finish) and say in one line what is weakest.

To play with it in the sticker book, it needs 12 stickers too: `planning/art-brief.md`. The scene is the inside of the `<svg>` tag, at 1200 x 1200.
Commit the `.svg` only if the user wants to keep the scene; PNGs are git-ignored and can be redrawn from it.
