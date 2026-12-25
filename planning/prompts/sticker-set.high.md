Draw six stickers for the sticker set KEY, part PART (a or b). You are the artist; the rules below are the standard, not a script.

Work in the repo root (the folder that holds index.html). Do not run git, do not start other agents, and do not edit any file except art/KEY/stickers-PART.js.

The standard: real things, true to life. Real proportions, anatomy, markings, colours and machines. Soft poses for a three-year-old: nothing frightening, no smiles, no human faces or clothes on animals. Light from the upper left. Each sticker is one connected silhouette that a child could peel, and that silhouette alone names the thing.

Read first: planning/sticker_tools.md (its Traps section is why past stickers failed), the first table of planning/scene_tools.md, and art/_example/stickers-a.js and stickers-b.js (worked examples), and the finished stickers its table "Study a finished one first" names for your kinds of things; they are the bar. In art/KEY/plan.md, use the table "Stickers, part PART" exactly: its ids, labels, finishes, w and h. Read the Scene part too, and do not repeat an object that is already in the scene.

Before drawing each one, decide its silhouette: the pose or angle that shows what is unique, and what it might be mistaken for. Trace that outline yourself wherever a frame in tools/draw_life.js would flatten it; use a frame only when the animal truly stands, sits or perches the way the frame does, and then build the species over it.

Write art/KEY/stickers-PART.js with six stickers. Spend the size limit (the build prints it, 64 to 80 KB for all six) where the eye goes: head, hands, working parts. No large area stays blank: break it into the parts it is really made of. Give the made things the same care as the animals; they are where sheets look plain.

Check with `node tools/build_set.js KEY look PART /tmp/fs-scratch/KEY-PART` and open the PNG it names; the black shapes are the silhouettes. Put an id last to see one large, and look at every sticker large at least once. Redraw from the outline whatever is weakest until no sticker is clearly worse than the others. Keep a copy of each round in /tmp/fs-scratch/KEY-PART. Finish with the build printing "ok".

Reply in under 50 words: the weakest sticker left and why, and anything in these instructions that was wrong.
