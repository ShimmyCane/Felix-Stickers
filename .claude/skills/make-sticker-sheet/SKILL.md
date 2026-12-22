---
name: make-sticker-sheet
description: Turn a sticker-sheet picture the user supplies into a playable sheet for Felix Stickers version 1 (the archive in v1/). Use when the user gives a picture (or says "make a sheet / new images / more sticker sheets"), asks for a ChatGPT prompt for sheet pictures, or wants a sheet reflowed for iPhone or iPad. Saves the input in planning/input/<key>/, cuts the pieces, wires the sheet into index.html and checks it headlessly.
---

> **Version 1 only.** Everything this skill touches moved to `v1/` on 2026-12-22. Run the commands below from inside `v1/`; every path below is relative to it.
> Version 2 sticker sets are drawn as SVG: see `planning/art-brief.md`.

# Make a sticker sheet from a picture

The user supplies ONE picture per sheet: a main scene in the middle and separate white-bordered stickers on a
cream page around it. You save it, build the sheet and check it. Don't narrate the cutting; the user wants the
result, not the work (they said so once: "I don't need to see all the work done").

Everything is in `tools/` (`python3 tools/intake.py --help`, `tools/README.md`). Install once:
`pip install -r tools/requirements.txt`.

## Steps

1. **Rights first.** The repo is public. Art must be AI-generated or the user's own and confirmed free to
   publish. If the user said "public" or "free to publish", record their words and the date in `--rights`.
   If it is unconfirmed, ask once. Never commit someone else's artwork or photos.
2. **Which picture is which.** When two pictures arrive, the order in the message is the order of the saved
   files, but check by looking (or by the centre colour). We once copied them under the wrong names.
3. **Save the input.**
   `python3 tools/intake.py new <key> --picture <file> --name "<3+ words>" --rights "<...>" --main "<what the middle scene is>"`
   `key` is a short folder name (`soccer`, `city-street`). It creates `planning/input/<key>/`.
4. **Detect.** `python3 tools/intake.py detect <key>`, then look at `planning/input/<key>/check/overlay.png`
   (red boxes with numbers, blue box = main picture). Look for: the main box wrong (set `main.box`), pieces fused
   together (see lessons), crumbs (petals, sparkles) to `drop`, and real stickers missing (lower `min_area`).
5. **Label.** Edit `sheet.json`: `"labels": {"1": "Bunny in blue kit", ...}`, `"drop": [..]`. Labels are short,
   plain English a child's parent would read ("Red car", not "vehicle_03"). Every kept number needs a label.
6. **Build.** `python3 tools/intake.py build <key> [--layouts]`, then look at `check/pieces.png` (cut-outs on
   blue-grey): missing bits, white fringes, a body gone transparent. `--layouts` also writes phone and iPad
   layouts (see below).
7. **Check.** `NODE_PATH=$(npm root -g) node tools/smoke_test.js` must say `0 errors`. Warnings about
   overlapping boxes on a normal sheet are expected (bounding boxes of neighbouring pieces).
8. **Ship.** Commit the input, art, `js/sheets/<key>.js` and `index.html` together. Branch `claude/...`, push,
   open a draft PR, subscribe to its activity. Don't merge unless the user says "merge". GitHub MCP tools can be
   retired; then use `gh api` REST (no `gh pr`, GraphQL is refused). Mark a draft ready before merging.
9. **Say what you did in a few lines**: the sheet name, how many stickers, what is untested (a real iPad/iPhone),
   and anything you chose (names, drops). Admit what you can't do: there is no image generator here, so new
   pictures come from ChatGPT (`planning/chatgpt_sheet_prompt.md`).

## Lessons learned (read before debugging a cut)

- **Background is found by flood fill from the picture edge** (cream `#FDF7F0` plus white borders). A white-bodied
  piece (unicorn, bunny) keeps its body because the colour around it encloses it. A page that is not exactly
  `#FDF7F0` needs `"background": [r, g, b]` in `sheet.json`; stickers with no coloured outline vanish.
- **Touching stickers become one piece**; pieces that overlap the main picture are cut by the main box. Fix the
  picture (ask for more space) rather than splitting by hand. Thin parts (a flag pole) need a seed on the pole.
- **Explicit seeds** (`"pieces": [{"id","label","seed":[x,y]}]`) beat auto-detect and make a rebuild identical.
  The four first sheets use them; auto-detect later found two stickers we had missed (a small ball, a bush).
- **Pale stickers** (cream clouds) fade into the page, and a thin white fringe stays on some cuts. Accept small
  ones; for bad ones ask ChatGPT for a stronger outline.
- **Sheets can be any shape.** The sheet frame takes its shape from `ref` in the sheet file (a hard-coded Woods
  shape squashed every 1536x1024 sheet until it was fixed). Never hard-code a picture size in CSS or JS.
- **The gear and the bars take room.** The gear button sits lower right over the sheet; keep stickers off that
  corner (the reflow script does). On a phone held upright the title and footer are now slim (CSS block at the
  end of `css/app.css`), leaving a 390x557 play area on an iPhone 14, so the `iphone-portrait` canvas is
  1000x1428 to match it; a landscape sheet there is only 390x260 with 12-18 px stickers. If the bars change,
  change the preset shape in `tools/reflow_sheet.py` with them.
- **Measure before claiming "bigger".** Compare screen pixels per source pixel (frame width / ref width x
  sticker scale), not the reflow script's scale number. A reflow that kept the main picture at 60% of the height
  made stickers *smaller* than the plain landscape sheet; `MIN_MAIN_H = 0.5` made them ~24% bigger on a phone
  (the main scene still larger than on landscape). A finger target is ~44 px; 24 stickers can't all reach it,
  so small stickers get a 7.5%-of-width minimum, and a larger minimum leaves no layout that fits.
- **A layout is a presentation, not a packing puzzle** (the user's design call). The main picture comes first, as
  big as it can be, and is always centred on the page ("general practice"): on portrait screens NO side columns
  (stickers in rows above and below, staggered a little so it is not a spreadsheet); on wide screens, columns left
  and right. Letting it sit off-centre fit more stickers but looked wrong. `--mode side` (hero on one side) is for
  a very tall main picture only.
  Leave generous gaps, as on a printed sheet you would peel (`PAD = 28` px on a 1000 px canvas, double the first
  attempt). A maximal-sticker-size objective gave a tidy grid that "fills the page but is not playful".
- **Sticker count caps the main picture.** With 23 stickers and those gaps the main picture tops out near 70% of a
  phone's width and 40% of an iPad landscape's; past that the stickers fit at no usable size. For a bigger hero,
  ask ChatGPT for fewer stickers (12-16), or later split stickers over two pages. Tilting stickers like a real
  sheet would need slot rotation in `js/app.js`; not built.
- **Layouts are live.** `js/app.js` joins `js/sheets/layouts/<key>-<shape>.js` to its sheet and picks the
  arrangement whose shape is closest to the play area, on load and when the screen turns. Placed stickers (and
  undo, and saved creations, which carry a `layout` field) are carried over relative to the main picture, so a
  creature stays on its picture. `reflow_sheet.py` writes a layout only if the main picture ends up *bigger*
  than on the plain sheet on that screen; otherwise it skips (and removes) it. Result today: only the bedroom
  has phone and iPad portrait layouts. Wide-main sheets (cherry blossom, soccer, city) and every iPad landscape
  stay plain, because 23 stickers cap a re-laid main picture below the plain one. The smoke test's turn test
  covers the switch.
- **Aim for about 20-24 stickers**, three or more words in the name, labels in plain English.
- **Test the real viewport.** Headless iPhone 14 is 390x664 (Safari chrome already removed); iPad (gen 7) is
  810x1080. A peel does nothing on `file://`; the smoke test serves the repo over HTTP itself.
