# ChatGPT prompt: one sticker-sheet picture

Paste the block, fill in the bracketed parts, and give ChatGPT any reference. Save the result you like as
`planning/input/<key>/picture.png` (`tools/intake.py new`). Generate **one picture per sheet**.

Pick the shape by where it will be played: **landscape 1536 x 1024** works everywhere today; **portrait
1024 x 1536** suits a phone held upright. (`tools/reflow_sheet.py` can also re-lay a landscape sheet for
other screens, so landscape is a safe default.)

```
Create a children's sticker sheet illustration, [landscape 1536 x 1024 | portrait 1024 x 1536] pixels.

Style: soft, cheerful, friendly cartoon. Every sticker has a thick white die-cut border, gentle shading, a warm
pastel-to-bright palette, simple shapes and clean outlines. Suitable for toddlers. No photorealism.

Background: the whole page around the stickers is one flat cream, exactly #FDF7F0, with nothing on it.

Layout: ONE large main scene in the middle, about 55% of the page width and 90% of its height (landscape) or
80% of the width and 60% of the height (portrait), as a rounded panel with a thin white frame. Around it,
16 to 24 separate stickers in neat columns (landscape) or rows (portrait), each fully separate:
- clear cream space between every sticker, none touching or overlapping each other or the main scene,
- nothing cut off at the page edge,
- each sticker is one whole object (a character with its own ball or flag is fine) with its own white border.
Vary the sizes a little: a few large, most medium, a few small. Nothing smaller than a thumbnail.

Subject: [THEME, e.g. "a farm morning: barn, tractor, cow, hen, haystack, scarecrow, sunflowers"].
The main scene is the empty stage (background only: no characters or props that belong on the stickers).

No text except words that are part of an item (a "TAXI" sign, a "STOP" sign, a scoreboard).
No real brands, characters from films or games, logos, watermarks or people.
```

Notes
- Check the page really is flat #FDF7F0 and every sticker has a white border; the tools find pieces by that.
- A sticker that touches another is cut as one piece. Ask ChatGPT to redraw with more space if that happens.
- Very pale stickers (cream clouds) fade into the page. Ask for a stronger outline colour on pale items.
- Keep to about 24 stickers per sheet: more cannot all be big enough to tap on a phone.
