---
name: make-scene
description: Draw a new background scene, for any subject, in the soft storybook-realist tone of the Felix Stickers version 2 scenes. Use when the user asks for a scene, background, backdrop or picture "like the woods / reef / garden one", or wants the same tone with another subject. Writes scenes/<key>.svg and PNG copies, and shows them.
---

# Make a scene

1. **Subject.** Take it from the user's words. If they gave only a topic ("space", "farm"), choose a place, a time and one landmark yourself and say which;
   do not ask. Size is 1200 x 1200 unless they name a use (iPad wallpaper 2048 x 1536, phone 1179 x 2556, wide 1920 x 1080).
2. **Look first.** Render or view one of the existing scenes (`js/sets/woods.js`, `garden.js`, `reef.js`, `diggers.js`; `node tools/preview_set.js woods <folder>` draws it) so the
   tone is in front of you. Do not reuse its shapes.
3. **Read** the TONE and COMPOSITION parts of `planning/scene_prompt.md`, then `planning/scene_tools.md`, then `planning/scene_example_woods.js`. The tools matter most: in trials they, not longer
   instructions or more elements, brought Haiku's scenes close to the book's own (`planning/haiku-drawing-trial/`).
4. **Plan with numbers**, before drawing, in your reply: horizon y, light, 8 to 12 colours (far, middle, near), and every object with its position, width, height and what it stands on, far to near.
   Work out the landmark most carefully: its floor, uprights and roof as measurements. If a stronger model is at hand, let it write this plan.
5. **Draw** with a Node script in a scratch folder that uses `tools/draw.js` and saves `scenes/<key>.svg`. Use the brushes for trees, trunks, foliage, paths and ground cover; build the rest from traced outlines with clipped texture.
6. **Look and fix**, three rounds. `node tools/render_scene.js scenes/<key>.svg <scratch-folder>`, then open the PNG (add ` 600,700,500,400` for a 2x crop: x, y, width, height). Go through the checklist in `scene_tools.md`,
   name the three weakest things, replace the code that draws them and leave the rest alone. Keep a copy of each version and finish with the best one, not the last one: late fixes can break good parts.
   The tone numbers are a guide for daylight; indoor, night, snow and mist scenes differ.
7. **Show** the user the PNG from the preview folder (`-paper.png` has the book's printed finish) and say in one line what is weakest.

To play with it in the sticker book, it needs 12 stickers too: `planning/art-brief.md`. The scene is the inside of the `<svg>` tag, at 1200 x 1200.
Commit the `.svg` only if the user wants to keep the scene; PNGs are git-ignored and can be redrawn from it.

For a scene that matters, have two or three artists (sub-agents) draw it from the same plan and keep the best: results still vary from run to run.
