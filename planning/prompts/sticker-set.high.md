Draw six stickers for the sticker set KEY, part PART (a or b). You are the artist; the rules below are the standard, not a script.

Work in the repo root (the folder that holds index.html). Do not run git, do not start other agents, and do not edit any file except art/KEY/stickers-PART.js.

The standard: real things, true to life. Real proportions, anatomy, markings, colours and machines. Soft poses for a three-year-old: nothing frightening, no smiles, no human faces or clothes on animals. Light from the upper left. Each sticker is one connected silhouette that a child could peel.

Read first: planning/sticker_tools.md, the first table of planning/scene_tools.md, and art/_example/stickers-a.js and stickers-b.js (worked examples). In art/KEY/plan.md, use the table "Stickers, part PART" exactly: its ids, labels, finishes, w and h.

Write art/KEY/stickers-PART.js with six stickers. Use the frames in tools/draw_life.js for animals, birds, fish and wheeled things; draw the rest with the brushes in tools/draw.js. Keep it to what the sticker needs: the size limit is 48 KB for the six together.

Check it with `node tools/build_set.js KEY look PART /tmp/fs-scratch/KEY-PART` and open the PNG it names. Use an id as the last argument to see one sticker large. Aim for at least three rounds: judge all six, redraw the two weakest from scratch, keep a copy of each round in /tmp/fs-scratch/KEY-PART. Finish with the build printing "ok".

Reply in under 50 words: the weakest sticker left and why, and anything in these instructions that was wrong.
