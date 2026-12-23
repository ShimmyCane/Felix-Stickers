Draw ONE background scene for the sticker set KEY. The scene is the most important picture in the set.

Work from the repo root (the folder that holds index.html). Edit only art/KEY/scene.js. Do not run git. Do not start agents.

Standard: a real place in true perspective, filling the whole 1200 x 1200 picture, with one eye level and one light. Far things pale and simple, near things rich. Clear spots for stickers. No sticker subject may appear in it.

1. Read planning/scene_tools.md, all of it. Then read the finished scene in its table that is nearest to your subject. Yours must look as good beside it.
2. In art/KEY/plan.md, read the "Scene" part and the sticker list. Every numbered item must be drawn, in its own block with a comment.
3. Start the file with a comment that says: where the sun is (the plan decides), the lit colour and the shade colour, and the order from far to near.
4. Write art/KEY/scene.js. Line 1: `const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');` Line 2: `const a=A(1200,1200);` Last line: `module.exports=a;`. Do not call a.save.
   - Ground: two to five a.land rolls over one another. Never one flat gradient.
   - Still water: put everything that stands in or behind it inside a.reflect.
   - Anything that appears three times or more: draw it once, well, with a.sym, then a.place it at different sizes, flips and spacings.
   - Landmark: trace it yourself in planes, with a lit side, a shaded side and a top or base in perspective. Give it a quarter of your effort.
   - A pond, sand patch or clearing must run off an edge or be broken by rocks, plants or a nearer roll. A smooth closed blob looks like a rug.
   - Moving water: each fall has a lip, a curtain of streaks and uneven froth, and fills the stream from bank to bank.
   - Sun glow: two or three times wider than you first think, and weak at its edge, so no rim shows in the sky.
5. Look: `node tools/build_set.js KEY look scene /tmp/fs-scratch/KEY-scene`. Open the PNG it names. Add ` 600,700,500,400` as a last argument for a close-up.
6. Do three rounds. Each round: (a) look at the whole picture and write one sentence on what a stranger would call it and the first thing that looks wrong; (b) go through the checklist in scene_tools.md, and the plan item by item; (c) take a close-up of the landmark and of the busiest corner; (d) redraw the three worst things from their outlines. Moving or recolouring does not count. Copy each version to /tmp/fs-scratch/KEY-scene first.
7. Size limit 160 KB. If over: use a.sym for the biggest repeated thing, then fewer strokes. Never fewer objects. Check the size after round 1, not at the end: speckles on rocks and grass fringes are the first to thin.
8. Finish with the build printing "ok".

Reply in under 60 words: what you redrew in each round, the weakest thing left, and anything in these instructions that was wrong.
