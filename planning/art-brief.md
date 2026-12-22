# Art brief: V2 sticker sets

Every set is one file, `js/sets/<key>.js`, holding hand-written SVG. No pictures, no build step.

```js
(window.FS2_SETS = window.FS2_SETS || []).push({
  key: 'woods',
  name: 'Walking Through the Woods',          // three or more words
  sheetTint: '#e9f0dc',                       // pale colour the sticker sheet is printed in
  sheetInk: '#4b6a3f',                        // the sheet's title colour
  scene: '<svg markup, INNER content only>',  // drawn on viewBox 0 0 1200 1200
  stickers: [
    { id: 'fox', label: 'Red fox', finish: 'vinyl', w: 240, h: 190, svg: '<inner content>' }  // viewBox 0 0 w h
  ]
});
```

Use template literals (backticks) for the SVG. Each `svg` is rendered as its own document, so gradient ids need
only be unique within that one sticker. `w` and `h` are both the viewBox and the true size on the 1200-wide scene.

## What it must look like
These are printed stickers of **real things, true to life**: the plate from a good nature guide or a museum shop
sticker sheet, not cartoon clip art.
- Real proportions, real anatomy, real markings, real colours. A recognisable species or machine, not a generic one.
  No smiles, no blush cheeks, no big "kawaii" heads, no human expressions, no clothes on animals. Natural eyes with
  a catch-light. Correct number of legs, fins, wheels, petals.
- Warm and gentle enough for a three-year-old: nothing frightening, soft natural poses, clear silhouettes.
- Painterly depth from layered shapes: a base form with a gradient, then shadow shapes, lighter planes, markings, then fine
  strokes (fur, feather, scale, vein, rivet), then highlights. Aim for 25 to 80 elements per sticker. Light always
  comes from the **upper left**. No uniform black outline; use darker tones of the local colour at the edges.
- Silhouette: one connected shape that a child could peel. Avoid hair-thin parts sticking out (whiskers may be drawn
  inside the outline or kept short). The app adds the white die-cut border and all shadows by itself: do NOT draw a white
  border, drop shadow, ground shadow or background rectangle.
- Art fills its viewBox but nothing is clipped: keep about 4 px clear at each edge. Transparent outside.

## The scene
A calm, empty **place** for the stickers to live in, true to life in perspective and light, fills all 1200 x 1200 edge to edge.
Slightly softer and paler than the stickers so they stand out. Several clear spots to put things (sky, ground, water,
branch, shelf). None of the sticker subjects may already be in it. 60 to 200 elements.

## Hard limits (it must run on an iPad in Safari)
- Only: g, path, circle, ellipse, rect, line, polyline, polygon, defs, linearGradient, radialGradient, stop, clipPath, use (href to
  a local id). NO filter, mask, pattern, image, text, foreignObject, style, script, animation, CSS variables or external links.
- 12 stickers per set. Sizes in scene units: smallest side at least 95, longest side at most 330, relative sizes sensible.
  Sum of w*h over the 12 must be at most 480000.
- `finish` is a real sticker material: `vinyl` (glossy, the default), `paper` (matte), `puffy` (padded), `foil` (rainbow
  prism), `glitter`. Use 5-7 vinyl, 2 puffy, 1-2 foil, 1-2 glitter, 1-2 paper, matched to the subject (wet or shiny things
  foil; round plump things puffy).
- Whole file at most 200 KB, coordinates at one decimal at most. No brand names or logos, no copied artwork, no real people.

## Check your work
`node tools/preview_set.js <key> <out-folder>` validates the file and writes `<key>-stickers.png`, `<key>-scene.png`. Look at them with the Read tool,
be a harsh critic (would a naturalist or an engineer recognise it? is the anatomy right? does anything look like blobs?),
fix, and look again: at least three rounds of looking. Redraw weak stickers from scratch rather than nudging them.
