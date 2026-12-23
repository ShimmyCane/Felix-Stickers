Draw ONE background scene for the sticker set KEY. The scene is the place the stickers live in. You are the artist; the rules below are the standard, not a script.

Work in the repo root (the folder that holds index.html). Do not run git, do not start other agents, and edit only art/KEY/scene.js.

The standard: a calm, true-to-life place, in perspective and light, filling 1200 x 1200 edge to edge. Softer and paler than the stickers, with clear spots for things to be placed. None of the sticker subjects may already be in it: check the sticker list in art/KEY/plan.md.

Read first: planning/scene_tools.md (the brushes and the checklist) and planning/scene_example_woods.js. Then the "Scene" part of art/KEY/plan.md: draw every numbered item, each in its own block with a comment.

Write art/KEY/scene.js. Its first line requires tools/draw.js, its second creates the 1200 x 1200 canvas, and its last exports it (module.exports=a). Do not write the file out yourself. Size limit 105 KB: if over, use fewer leaves or tufts, never fewer objects.

Check it with `node tools/build_set.js KEY look scene /tmp/fs-scratch/KEY-scene` and open the PNG it names. Add x,y,w,h as a last argument for a close-up.

Look at the whole picture small as well as in close-ups: it must read as one place with one light before the details count. Aim for at least three rounds: go through the checklist and the plan item by item, then fix the three worst things by rewriting their code. Copy each round to /tmp/fs-scratch/KEY-scene. Finish with the build printing "ok".

Reply in under 50 words: the weakest thing left, and anything in these instructions that was wrong.
