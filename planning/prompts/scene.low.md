Draw ONE background scene for the sticker set KEY. Follow the steps in order.

STEP 1. Go to the repo root (the folder that holds index.html). Do not run git. Do not start agents. You may only write art/KEY/scene.js.

STEP 2. Read these, in order:
  a. planning/scene_tools.md (all of it)
  b. The finished scene that its table names for a subject like yours. Copy its methods, not its subject.
  c. In art/KEY/plan.md, the "Scene" part. Note every numbered item.
  d. In art/KEY/plan.md, the sticker list. Nothing on it may appear in the scene.

STEP 3. Write art/KEY/scene.js in this shape:
  line 1: const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
  line 2: const a=A(1200,1200);
  then the layers below, far to near, each plan item in its own block with a comment
  last line: module.exports=a;
Do not call a.save.

STEP 4. Paint the layers in this order:
  1. SKY. One rect with a.lg, 3 or 4 colours. One a.soft glow where the plan puts the sun. That is now the light for everything: the sides facing it are pale and warm, the far sides are dark and cool, shadows fall away from it.
  2. FAR. Two or three a.ridge or a.farTrees, palest at the back. A band of a.soft mist between them.
  3. GROUND. Two to five a.land rolls, each starting lower than the last. Give each roll bottom:1215. Every roll runs from x -20 to x 1220.
  4. WATER, if any. Paint it, then put the things that stand in it or behind it inside a.reflect(waterline,()=>{...}).
  5. LANDMARK. Trace it with S, 12 to 30 points for each part. Draw a lit side and a shaded side as two shapes. Put a.soft shade where it meets the ground. Spend the most lines here.
  6. MIDDLE THINGS from the plan, at the plan's places and sizes.
  7. REPEATED THINGS. Draw one, well, inside a.sym('name',()=>{...}) round 0,0. Then a.place('name',x,y,scale,{flip:1}) 5 to 30 times: small when far, large when near, never evenly spaced.
  8. NEAR FRAME. Large rich plants or rocks at the bottom corners, partly off the edge. Leave the middle open.

STEP 5. Do not do these. Each one failed a review:
  - a pond, moat, sand patch or clearing shaped like an oval, a pill or a blob: let it run off the edge, or cover part of its outline with rocks and plants
  - one flat green or brown ground with a few tufts
  - tree trunks or stems with cut-off tops
  - a building or rock that shows only a flat front
  - flowers bigger than a person's hand
  - light beams or shadows with hard edges at the far end
  - the same rock or tree in a row at one size
  - a path that gets wider and then narrower
  - a path with ruler-straight edges and one flat colour: bend it, add stripes, wear and shadows across it
  - a row of trees or posts whose tops are all at one height: the near ones must rise far above the horizon, so the tops slope down to the far end
  - a landmark hidden behind something nearer. If two plan positions clash, move the smaller thing to the nearest gap
  - grass clumps that are all one green, or that stand in pairs like a hedge
  - bottom corners with only three or four plants: they need a mixed clump of grass, leaves and flowers

STEP 6. Look. Run:
  node tools/build_set.js KEY look scene /tmp/fs-scratch/KEY-scene
Open the PNG it prints. For a close-up, add ' 600,700,500,400' at the end of the command.

STEP 7. Do three rounds. Each round:
  a. Copy the current file to /tmp/fs-scratch/KEY-scene/vN.js.
  b. Look at the whole picture. Write one sentence: what would a stranger call this place, and what looks wrong first?
  c. Go through STEP 5 and the checklist at the end of planning/scene_tools.md, one line at a time. Then the plan, item by item: is it there, at the right place and size?
  d. Take a close-up of the landmark and of the two busiest corners.
  e. Delete the code of the three worst things and draw them again. Changing a colour or moving a thing does not count.
  You must redraw three things in all three rounds. "Good enough" is not an answer in round 3.
  If a round made it worse, go back to the copy.

STEP 8. Size limit 160 KB. If over: use a.sym for the biggest repeated thing, then use fewer leaves and strokes. Never remove an object.

STEP 9. Finish when the build prints "ok".

STEP 10. Reply in under 60 words: what you redrew in each round, the weakest thing left, and anything in these instructions that was wrong.
