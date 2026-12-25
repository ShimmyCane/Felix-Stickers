Draw six stickers for the sticker set KEY, part PART (a or b).

Work from the repo root (the folder that holds index.html). Edit only art/KEY/stickers-PART.js. Do not run git. Do not start agents.

Standard: real things, true to life. Real proportions, anatomy, markings, colours and machines. Soft poses for a three-year-old. No smiles, no human faces, no clothes on animals. Light from the upper left. One connected silhouette per sticker, and the silhouette alone must name the thing.

1. Read planning/sticker_tools.md (all of it, and the Traps section twice), the first table in planning/scene_tools.md, both files in art/_example/ (worked examples), and for each of your six the finished sticker named in the table "Study a finished one first".
2. In art/KEY/plan.md, read the table "Stickers, part PART". Use its ids, labels, finishes, w and h exactly. Read the Scene part too: do not repeat an object that is already in the scene.
3. Above each sticker's code, write one comment with: (a) five facts a naturalist or engineer would check, (b) what it could be mistaken for, (c) the mark that prevents that.
4. Choose the method for each. Standing, sitting or perching animal: a frame from tools/draw_life.js, with its numbers changed until the outline is the species, then at least three species parts built over it. Lying, hanging, flying or two-legged animal, and every made thing: trace your own outline, 20 to 34 points for the main shape.
5. Write art/KEY/stickers-PART.js. The build prints the size limit for the six together (64 to 80 KB). Simple things take 4 to 8 KB, furry animals 12 to 18. For rounded bodies use `a.form(shape,[lit,own,shade],{marks(){...}})`.
   Balls, wheels, dials and rims are true ellipses, not points joined by S. Bowls and jugs show far rim, inside, contents, near rim. If the six come to under 40 KB, the plainest ones need more real parts.
6. Look: `node tools/build_set.js KEY look PART /tmp/fs-scratch/KEY-PART`. Open the PNG it names. The small black shape beside each sticker is its silhouette.
7. Then look at every sticker large, one at a time, by adding its id as a last argument. For each, say in one sentence what a stranger would call it and what looks wrong, then fix that.
8. Do three rounds of steps 6 and 7. In each round, redraw the two weakest from their outlines rather than nudging them. Copy the file to /tmp/fs-scratch/KEY-PART/vN.js before each round, and go back to the copy if a redraw is worse.
9. Finish with the build printing "ok".

Reply in under 60 words: which stickers you redrew in each round, the weakest one left and why, and anything in these instructions that was wrong.
