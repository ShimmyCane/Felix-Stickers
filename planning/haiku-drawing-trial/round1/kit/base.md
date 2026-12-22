# The picture (same for every artist)
Subject: a city park in autumn, late afternoon, with a bandstand, a curved gravel path and falling leaves. No people.
One SVG, viewBox 0 0 1200 1200, xmlns set. A calm, empty stage from a good printed nature book: a real place, true in perspective and light, softly painted. Not clip art, not a flat vector poster.
Look at ref-woods.png and ref-garden.png in this folder first. Match their finish: that is the target. Do not reuse their subjects.

COMPOSITION: horizon 40-52% down. The path starts narrow at the horizon and widens to the viewer in a lazy S. The bandstand stands to one side, whole or cut by the edge. A big tree frames one or both sides, cut by the edge. The middle stays open and quiet. Things shrink and pale with distance.
TONE: far layer pale, nearly grey (lightness about 85%, saturation 10-18%); each nearer layer darker, warmer, richer; the nearest ground richest (lightness about 65%, saturation 30-40%). Real colours with a little cream mixed in; no neon, no black. Shadows are a deeper, cooler version of the local colour. One soft light from the upper left, with a visible effect.
LIMITS: only g, path, circle, ellipse, rect, line, polyline, polygon, defs, linearGradient, radialGradient, stop, clipPath, use. No filter, mask, pattern, image, text, style, script.
WORK: draw it with a Node script in your own run folder that writes scene.svg there. Check with `node /home/user/Felix-Stickers/tools/render_scene.js <run>/scene.svg <run>` and open scene.png with the Read tool (add ` x,y,w,h` as a third argument for a 2x crop, scene-crop.png). First picture, then exactly THREE rounds of fixing, looking at the picture each time. Each round: name the three weakest things and redraw them from scratch.
RULES: read only the files your instructions name. Do not open anything else in the repo or the lab folder, and no other artist's run. Write only in your run folder. No git, no sub-agents.
