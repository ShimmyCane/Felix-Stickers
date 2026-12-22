# Scene prompt

Makes a background picture in the same tone as the Felix Stickers scenes, for any subject. In Claude Code, use `/make-scene <subject>` instead: it adds the drawing tools (`planning/scene_tools.md`), which matter more than this text, above all for smaller models.
In any other Claude chat, copy the block below, fill in the first three lines and send it. If the first picture is close but not there, use a line from "Asking for changes".

Subjects that work best name a **place, a time and one landmark**: "a fishing harbour on a still morning, with a stone lighthouse" beats "the sea".

```text
SUBJECT: <a place, a time of day or weather, and one landmark>
SIZE: 1200 x 1200
LEAVE OUT: <things that will be added on top later, or "nothing">

Draw this scene as one SVG. Write it by hand, or with a small script where planks, bricks or perspective need exact sums. It is a calm, empty stage from a good printed nature book: a real place, true in
perspective and light, painted softly. Not clip art, not cartoon, not a flat vector poster.

Decide before you draw (tell me in five lines): horizon height, where the light comes from, the landmark and its side,
the path or shape that leads the eye in, and 8 to 12 colours in three groups: far, middle, near.

COMPOSITION
- Horizon between 40% and 52% of the height.
- One leading shape (stream, path, road, floorboards, beam of light) starts narrow at the horizon and widens toward the viewer, usually in a lazy S.
- One landmark, at the side. Let the picture's edge cut it, or, if it must be seen whole (a lighthouse, a windmill), cut something beside it. Smaller things balance it on the other side.
- The middle stays open and quiet. Leave at least four clear places to put something: sky or wall, a ledge or perch, middle ground, foreground.
- True perspective: things shrink, crowd together and lose detail with distance. Fix the vanishing point first and draw to it.
- INDOORS: the wall meets the floor at 55% to 68% of the height; eye level is a little below the middle, with one vanishing point on it that floorboards, ceiling, shelves
  and benches all run to. "Far" is the view through the window and the lit back wall, "middle" is what stands against the wall, "near" is
  the floor and what is cut by the edge. The light through the window, and the shape it makes on the floor, is the leading shape.
- Keep big near objects off each other, or give them clearly different tones, so no corner turns into one brown lump.

TONE (this makes the family look)
- Air: the far layer is pale and nearly grey (lightness about 85%, saturation 10-18%). Each layer nearer is a step darker, warmer and
  richer. (Still water, mist and snow stay pale in the middle; let the near ground carry the colour.) The nearest ground is the richest (lightness about 65%, saturation 30-40%). Even there, nothing is neon and nothing is black.
- Colours are the real ones, softened, as if a little cream was mixed in. Shadows are a deeper, cooler version of the local colour,
  never grey or black laid on top. Whites are warm.
- One soft light from the upper left or straight above, with a visible effect: beams, a glow on the ground, lit left edges.
- Night, dusk or storm: keep the same steps from pale far to rich near, but shift them all darker and bluer, and keep one warm light.

DRAWING
- Work back to front in this order: sky or wall gradient; glow; 2 or 3 far silhouettes; middle ground; landmark; leading shape; near ground; foreground edge.
- NO outlines round things. Edges come from one tone meeting another. Thin lines only for real lines: bark, planks, ripples, wire, the joints between stones.
- Every important object gets at least five layers: base gradient, a shadow side, a lit plane, surface texture (grain, brick, bark, stone), and a
  few small highlights. Puddles, patches of light and shadows lie flat: wide, soft-edged, and drawn in the ground's perspective. Ground every object with a soft contact shadow made from a radial gradient that fades to nothing.
- Irregular on purpose: no two stones, trees or clouds the same; vary size, spacing and tilt. Define a detail once and repeat it with <use>, scaled, flipped and tinted.
- Scatter small true details, thickly near the viewer and thinly far away: tufts, pebbles, fallen leaves, nail heads, tyre marks.
- Few objects, each a true silhouette: one path through 8 to 20 hand-placed points with smooth curves. Never build natural things by stacking circles or rectangles.
- Texture goes inside: clip to the object's outline and draw 20 to 50 short curved strokes in one path, then a few lighter ones. Many small leaves or grass blades also go in one path, reused with <use>.
- Do not count elements. 110 KB at most, one decimal place.

Keep coordinates relative and short to save space.

LIMITS: only g, path, circle, ellipse, rect, line, polyline, polygon, defs, linearGradient, radialGradient, stop, clipPath, use.
No filter, mask, pattern, image, text, style or script. Paint covers the whole picture. No people, brand names, or copied artwork.

THEN LOOK AND FIX. If you can render it, do; look at the picture, not the code. Do at least three rounds. Each round, name the three weakest
things and redraw them from scratch rather than nudging them. Ask:
 1. Squint: do far, middle and near separate into three clear steps?
 2. Would someone who knows this place believe it: scale, perspective, how it is built, what grows there?
 3. Does anything look like a blob, a sticker, or a repeated stamp?
 4. Is the middle calm enough that something placed on it would be the first thing you see?
 5. Is there one spot of light you would want to stand in?
Finish with the complete SVG and one honest line about its weakest part.
```

## Asking for changes
| If it looks | Say |
|---|---|
| Flat, like clip art | "Give each main object a shadow side, a lit plane and surface texture. Redraw the landmark from scratch." |
| Too bright or childish | "Mix cream into every colour, and make the far layer paler and greyer." |
| Muddy or dull | "Widen the steps: paler far away, richer up close. Add one pool of warm light." |
| Busy | "Clear the middle. Move detail to the edges and the foreground." |
| Stamped | "Vary the size, tilt and spacing of the repeated things; break up any row." |
| Wrong perspective | "State the vanishing point, then redraw the path and buildings to it." |

## What this is based on
The four scenes in version 2 (woods, reef, garden, machines) were measured: far band 80-88% light and 10-19% saturated, near band 62-76% light and
22-39% saturated. `node tools/render_scene.js scenes/<key>.svg` measures a new one the same way.
