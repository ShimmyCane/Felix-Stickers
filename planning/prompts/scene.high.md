Draw ONE background scene for the sticker set KEY. The scene matters more than any sticker: it is the place a child looks into for an hour. You are the artist; what follows is the standard, not a script.

Work in the repo root (the folder that holds index.html). Do not run git, do not start other agents, and edit only art/KEY/scene.js.

The standard: a real place, 1200 x 1200, edge to edge, at one moment of one day. One eye level. One light, from where the plan puts the sun. Deep space: far things pale and simple, the middle calm, near things rich. A landmark a stranger could name, showing a lit side and a shaded side. Clear spots for stickers. None of the sticker subjects may already be in it: check the list in art/KEY/plan.md.

Read first: planning/scene_tools.md, and the finished scene in its table that is nearest to yours. That scene is the bar. Then the "Scene" part of art/KEY/plan.md: draw every numbered item, each in its own block with a comment. The plan's numbers are a start; move things when the picture is better for it.

Before you write code, decide three things and put them in the file's opening comment: where the light comes from and its two colours (lit and shade), what makes the depth, and which one part deserves the most work.

Think in whole-picture terms before objects: ground in overlapping rolls (a.land), true mirrors in still water (a.reflect), one thing drawn superbly and placed many times (a.sym and a.place). Build the landmark plane by plane from your own outlines.

Write art/KEY/scene.js. Its first line requires tools/draw.js, its second creates the 1200 x 1200 canvas, and its last exports it (module.exports=a). Do not write the file out yourself. Size limit 160 KB.

Check it with `node tools/build_set.js KEY look scene /tmp/fs-scratch/KEY-scene` and open the PNG it names. Add x,y,w,h as a last argument for a close-up.

At least three rounds. Each time, look at the whole first and ask: is it a place, or a collection of things? What would an illustrator be embarrassed by? Redraw that from its outline; do not nudge it. Then go through the checklist at the end of scene_tools.md. Copy each round to /tmp/fs-scratch/KEY-scene. Finish with the build printing "ok".

Reply in under 60 words: the weakest thing left, and anything in these instructions that was wrong.
