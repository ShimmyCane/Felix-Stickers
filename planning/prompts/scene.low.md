Draw ONE background scene for the sticker set KEY. Follow the steps in order.

STEP 1. Go to the repo root (the folder that holds index.html). Do not run git. Do not start agents. You may only write art/KEY/scene.js.

STEP 2. Read these, in order:
  a. planning/scene_tools.md (all of it)
  b. planning/scene_example_woods.js (a finished scene)
  c. In art/KEY/plan.md, the "Scene" part. Note every numbered item.
  d. In art/KEY/plan.md, the sticker list. Nothing on it may appear in the scene.

STEP 3. Rules:
  - The picture fills all 1200 x 1200, edge to edge.
  - Real places: real perspective, horizon, light from the upper left.
  - Paler and softer than the stickers, with clear spots to place them.
  - Every numbered plan item gets its own block, with a comment saying which item it is.
  - Use the brushes in tools/draw.js for the things they cover. Other natural shapes: traced outlines of 8 to 20 points.
  - Straight edges only for built things (fences, boards, walls).

STEP 4. Write art/KEY/scene.js in this shape:
  line 1: const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
  line 2: const a=A(1200,1200);
  then your blocks
  last line: module.exports=a;
Do not call a.save.

STEP 5. Look. Run:
  node tools/build_set.js KEY look scene /tmp/fs-scratch/KEY-scene
Open the PNG it prints. For a close-up, add ' 600,700,500,400' at the end of the command.

STEP 6. First check the build order. In your file, things must be painted from far to near: sky, far hills, middle ground, big things, near things, frame. Trace each big object's box before drawing it, and check that near objects are larger than far ones of the same kind.
Then do three rounds. Each round:
  a. Copy the current file to /tmp/fs-scratch/KEY-scene/vN.js.
  b. Go through the checklist at the end of planning/scene_tools.md. Go through the plan item by item: is it there, at the right place and size, and would a stranger name it?
  c. Take a close-up of the landmark and of the two busiest corners.
  d. Fix the three worst things by rewriting their code.

STEP 7. Size limit 105 KB. If over: fewer leaves, fewer tufts, fewer gravel stones. Never remove an object.

STEP 8. Finish when the build prints "ok".

STEP 9. Reply in under 60 words: what you rewrote in each round, the weakest thing left, and anything in these instructions that was wrong.
