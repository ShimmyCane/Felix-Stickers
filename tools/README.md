# Tools

One picture in, one playable sticker sheet out. Needs `pip install -r tools/requirements.txt`
(and Playwright with Chromium for the smoke test; cloud sessions have it).

| Tool | What it does |
|---|---|
| `intake.py new / detect / build / list` | Saves an input in `planning/input/<key>/`, finds the pieces, cuts them, writes `art/sheets/<key>/`, `js/sheets/<key>.js` and the `index.html` tag. Full usage: `python3 tools/intake.py --help`. |
| `reflow_sheet.py` | Re-lays a built sheet for iPhone portrait, iPad portrait or iPad landscape (`js/sheets/layouts/`, wired into `index.html` and picked by `js/app.js` by screen shape; skipped when the main picture would not get bigger): main picture first and big, stickers in staggered rows above and below (portrait) or in columns left and right (landscape), generous gaps. `--mode rows|cols|side` overrides; the main picture is always centred. Not wired into `index.html` yet. Also run by `intake.py build --layouts`. |
| `smoke_test.js` | Headless iPhone and iPad run over every sheet: page errors, missing files, frame shape, stickers off the page, overlaps, the gear corner. `NODE_PATH=$(npm root -g) node tools/smoke_test.js [--layouts] [--shots DIR]` |
| `sheetlib.py` | Shared helpers (sheet file writer, safe quoting, ids). |

The whole flow, with the lessons behind it, is in `.claude/skills/make-sticker-sheet/SKILL.md`.
