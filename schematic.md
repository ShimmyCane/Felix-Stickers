# Felix Stickers V2: schematic

**Track: A. Family play. Status: 2.0.0**, built 2026-12-22, tested headlessly at five screen sizes, not yet on a real iPad or iPhone. V1's schematic is in `v1/schematic.md`.

## Purpose
The same question as V1, answered again from scratch: does it feel like playing with real stickers? V2 imitates the real thing: a wire-bound sticker book and a glossy kiss-cut sheet on a wooden table.

## Where things go
| Screen | Layout |
|---|---|
| iPad, desktop | The whole sticker sheet, and a separate scene in the book beside it (above it when upright) |
| iPhone | One shared page: the scene is printed on it, the stickers sit in the paper below it (beside it when sideways) |

A sticker is the same size on the sheet and on the page. `js/desk.js` makes the scene as big as it can be while every sticker still fits.

## How a sticker behaves
| Finger | Sticker |
|---|---|
| Tap one that is stuck | One edge lifts and lies down again: it shows it can be peeled |
| Pull | The edge behind the finger lifts, rolls over, shows its white back; the roll runs under the finger |
| Let go early | It lies back down |
| Peel about three quarters | It comes away and hangs from the finger, above its shadow; the free edge flutters |
| Second finger (or mouse wheel) | Twists it |
| Let go on the scene | Laid down lightly, one edge still up. It can be slid about; slid by its rim, it swings round |
| Tap it | Pressed flat. To move it again it must be peeled again |
| Let go anywhere else | It goes back to its own place on the sheet |

This replaces V1's aim, wait, dial and roll-on steps.

## Materials
`vinyl` glossy, `paper` matte, `puffy` padded, `foil` rainbow prism, `glitter`. The light is a window up and to the left; its reflection slides over a sticker as it moves.

## Data
- Art: `js/sets/<key>.js`, hand-written SVG, read-only. No pictures to download, and it works from file://.
- On the device: `fs2.book.v1` (each page as it was left), `fs2.creations.v1`, `fs2.notes.v1`, `fs2.prefs.v1`. V1's saved creations keep their own keys and stay in V1.
- Family database (optional): same `fs_creations` and `fs_notes` tables; V2 rows have a `sheet_id` starting `v2:`.

## Limits
Needs WebGL 2 (iOS 15 or later). Safari's left-edge swipe cannot be turned off by a page; the settings panel suggests adding it to the Home Screen.

## Drawing
Stickers at rest are kept on a still canvas (`#still`); only a moving sticker is drawn each frame (`draw()` in `js/app.js`).
