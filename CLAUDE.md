# Felix Stickers: Claude Code pointer

Purpose: a warm, tactile sticker book for young children on an iPad. Peel a real-feeling sticker off a printed sheet, carry it, twist it, lay it on a scene, press it flat.

Track: A. Family play. Version 2.0.0. Version 1 is archived, still playable, in `v1/` (open `v1/index.html`; its own tools, art, plan and pictures moved with it). Do not change `v1/` unless asked.

- Design: `schematic.md` · Q&A history: `convo/` (never compact; start a new version instead)
- Shared conventions: root `CLAUDE.md` (public repo, privacy)

How to run: open `index.html` (no server or build).

Code map: `index.html` (page, bar, panels), `css/app.css`, `js/stage.js` (WebGL2 sticker: curl, light, materials, die-cut edge), `js/desk.js` (layout; table, book page and sheet), `js/app.js` (gestures, undo, saving, panels), `js/sets/<key>.js` (one sticker set each: 12 SVG stickers and a scene), `js/family.js` + `js/config.js` (optional family copy).

Add a set: follow `planning/art-brief.md`, check it with `node tools/preview_set.js <key> <out-folder>`, add its script tag to `index.html`.
Draw a new background in the same tone: `/make-scene <subject>` (prompt in `planning/scene_prompt.md`, drawing tools `tools/draw.js` with guide `planning/scene_tools.md`, results in `scenes/`, checked by `tools/render_scene.js`).
Test: `node tools/play_test.js [shots-folder] [screen]` plays it with real touches at five sizes; give a screen name to run the sizes side by side.

Project rules:
- True to life: real sticker behaviour, real species and machines. Stickers never change size between sheet and page.
- iPad: a whole sticker sheet beside a separate scene. iPhone: one shared page with the scene and the stickers on it.
- Public repo. V2 art is drawn by Claude; V1 art is AI-generated (ChatGPT), used freely per Jimmy (convo v0.9). Do not commit other people's artwork or photos.
- Family sign-in and the family database are optional: the device copy is always kept first (`supabase/`). No sound yet; if added, Web Audio API only, no audio files.
- Gestures are locked for iPad: no pinch zoom, double-tap zoom, pull-to-refresh or long-press menus.
- The gear stays lower right; its panel holds Reset, the notes box and the error panel.
