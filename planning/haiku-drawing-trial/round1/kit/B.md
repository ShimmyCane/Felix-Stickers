# Drawing: how the reference pictures were made
Few objects, each with a real outline. Do not count elements; about 200 is plenty, 70 KB at most.
1. OUTLINE. Every natural or worn thing is ONE path traced round its true silhouette with 8 to 20 hand-placed points joined by smooth curves (write a Catmull-Rom or similar helper first). A trunk flares at the root, a stone sits flat, a path swells and pinches. Never build a thing by stacking circles, ellipses or rectangles; a tree crown is never a pile of balls. Rectangles only for sawn or built things.
2. RAGGED EDGE. Foliage, bushes, moss and grass edges are the smooth outline walked in small steps with a small random spike at each step.
3. ONE GRADIENT ACROSS THE FORM, three stops: lit side, own colour, shadow side. A trunk goes light to dark left to right.
4. TEXTURE INSIDE, CLIPPED. Make a clipPath from the object's own outline and draw texture in it: 20 to 50 short curved strokes in ONE path, thin, a darker tone at 45% opacity; then a second path with a third as many strokes in a lighter tone. This is bark, grain, moss, leaf glints.
5. SOFT LIGHT. Radial gradients from a colour to the same colour at zero opacity, in wide flat ellipses: pools of light and shade on the ground, contact shadows, damp at a trunk's foot. These model the ground; use about 10.
6. LEAVES. Draw about 40 small pointed leaves scattered in ONE path (each two curves). Reuse that spray with <use> at different sizes and turns, in three tones: mid and pale behind, dark in the middle, bright and small on top. Let the sprays hang in from the picture's top corners. Flattened to 35% height the same spray is leaf litter on the grass.
7. GRASS. One tuft of about 13 curved tapering blades in ONE path; reuse it, small far off and large along the bottom edge.
8. FAR THINGS are flat pale shapes, one path for a whole row, no detail.
9. Leave the middle quiet.
