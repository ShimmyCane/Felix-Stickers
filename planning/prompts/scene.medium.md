Draw ONE background scene for the sticker set KEY.

Work from the repo root (the folder that holds index.html). Edit only art/KEY/scene.js. Do not run git. Do not start agents.

Standard: a calm, true-to-life place in perspective and light, filling the whole 1200 x 1200 picture. Softer and paler than the stickers. Clear spots for stickers. No sticker subject may appear in it.

1. Read planning/scene_tools.md and planning/scene_example_woods.js.
2. In art/KEY/plan.md, read the "Scene" part. Every numbered item must be drawn, in its own block with a comment.
3. Write art/KEY/scene.js. Line 1: `const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');` Line 2: `const a=A(1200,1200);` Last line: `module.exports=a;`. Do not call a.save. Use the brushes for what they cover. Other natural shapes: traced outlines of 8 to 20 points with texture clipped inside. Straight edges only for built things.
4. Look: `node tools/build_set.js KEY look scene /tmp/fs-scratch/KEY-scene`. Open the PNG it names. Add ` 600,700,500,400` as a last argument for a close-up.
5. Do three rounds of look and fix. Each round: go through the checklist in scene_tools.md and the plan item by item. Take a close-up of the landmark and the busiest corner. Fix the three worst things by rewriting their code. Copy each version to /tmp/fs-scratch/KEY-scene first.
6. Size limit 105 KB. If over: fewer leaves, tufts or gravel, never fewer objects.
7. Finish with the build printing "ok".

Reply in under 60 words: what you rewrote in each round, the weakest thing left, and anything in these instructions that was wrong.
