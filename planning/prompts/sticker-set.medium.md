Draw six stickers for the sticker set KEY, part PART (a or b).

Work from the repo root (the folder that holds index.html). Edit only art/KEY/stickers-PART.js. Do not run git. Do not start agents.

Standard: real things, true to life. Real proportions, anatomy, markings, colours and machines. Soft poses for a three-year-old. No smiles, no human faces, no clothes on animals. Light from the upper left. One connected silhouette per sticker.

1. Read planning/sticker_tools.md, the first table in planning/scene_tools.md, and both files in art/_example/ (worked examples).
2. In art/KEY/plan.md, read the table "Stickers, part PART". Use its ids, labels, finishes, w and h exactly.
3. Write art/KEY/stickers-PART.js: six stickers, each drawn with the care of the fox in the example. Animals: use the frames in tools/draw_life.js. Other things: the brushes in tools/draw.js. Size limit 48 KB for the six together.
4. Look: `node tools/build_set.js KEY look PART /tmp/fs-scratch/KEY-PART`. Open the PNG it names. Add an id as a last argument to see one large.
5. Make at least three look-and-fix rounds. Each round: judge all six against the checklist in sticker_tools.md. Redraw the two weakest from their outlines, with more points, rather than nudging. Keep a copy of each version in /tmp/fs-scratch/KEY-PART. If a redraw is worse, go back to the older copy.
6. Finish with the build printing "ok".

Reply in under 50 words: the weakest sticker left and why, and anything in these instructions that was wrong.
