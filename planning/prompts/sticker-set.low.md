Draw six stickers for the sticker set KEY, part PART. Follow the steps in order.

STEP 1. Go to the repo root (the folder that holds index.html). Do not run git. Do not start agents. You may only write art/KEY/stickers-PART.js and files in /tmp/fs-scratch/KEY-PART.

STEP 2. Read these files, in this order:
  a. planning/sticker_tools.md (all of it)
  b. art/_example/stickers-a.js (the fox, robin, strawberry, kettle)
  c. art/_example/stickers-b.js (the zebra, mallard, van)
  d. art/KEY/plan.md. In the table titled "Stickers, part PART", copy the ids, labels, finishes, w and h exactly.

  e. The table "Study a finished one first" in planning/sticker_tools.md. For each of your six, open the finished sticker it names and read its code.
  f. The first two tables in planning/scene_tools.md (the brushes).

STEP 3. Rules you must keep:
  - Real things only: real proportions, real markings, real colours.
  - No smiles: a mouth is a short level line under the nose, never a curve up the cheek. No human faces. No clothes on animals.
  - Light from the upper left. Darker tones of the local colour at the edges, not black outlines.
  - No white border, drop shadow or background. The app adds those.
  - One connected shape. Nothing thinner than 3 px sticking out.
  - White things need blue-grey or cream shade on a third of their area.

STEP 4. Draw ONE sticker at a time. For each sticker:
  a. Write a comment: five things this subject always has (from the plan and what you know), and one thing it could be mistaken for.
  b. Pick the method:
     - animal standing on four legs: a.quad with the numbers from the table in sticker_tools.md
     - animal sitting: a.sit
     - bird standing, perched or swimming: a.bird
     - fish, whale or dolphin: a.fish
     - vehicle: your own outline for the body, plus a.wheel
     - ball, wheel, dial, plate, ring: a true ellipse with a.e or an arc path, never S
     - bowl, jug, cup, pot: draw in this order: far rim, inside wall, contents, outside wall, near rim, handle
     - fruit, bread, stone, helmet: your outline with a.form
     - other symmetric thing: a.mirror
     - everything else: S([...]) with 20 to 30 points round the real outline
  c. Before drawing, write the silhouette in words: the three biggest masses, where each one sits, and the gap between them. Then draw only the two or three biggest shapes, then build and look at the black shape. If you cannot name the thing from it, change the shapes now, before any detail. Then go on: every big shape gets a gradient from light (upper left) to dark (lower right).
  d. Inside each big shape use a.clip to add: one soft light (a.soft), one soft shade (a.soft), and one surface texture (fur, grain, panel lines, ribs, seeds).
  e. Draw the five things from your comment. Each must be visible.
  f. Build and look at this one sticker large:
     node tools/build_set.js KEY look PART /tmp/fs-scratch/KEY-PART STICKER-ID
     Open the PNG. The small black shape is the silhouette.
  g. Answer these with yes or no. Fix every "no" before you go to the next sticker.
     1. Could a stranger name the black shape?
     2. Are all five things from the comment there?
     3. Do all parts touch? No gaps, nothing floating, nothing poking through?
     4. Does it fill its box to within 8 px on all four sides?
     5. Is there a light side and a dark side?
     6. Is every large area broken into its real parts, with no blank patch bigger than a third of the sticker?
     7. Did you check it against all the numbered Traps in planning/sticker_tools.md?
     8. Does it look as finished as the kettle and the fox in the example?

STEP 5. When all six exist, look at them together:
  node tools/build_set.js KEY look PART /tmp/fs-scratch/KEY-PART
  Copy the file to /tmp/fs-scratch/KEY-PART/v1.js.

STEP 6. Name the two weakest. Delete their drawing code and write it again with a better outline (more points, a different angle if that shows it better). Look at them large. If the new one is worse, do not just put the old one back: say why it is worse, change that, and look again. Put the old one back only after two tries. Copy to v2.js.

STEP 7. Do STEP 6 once more, with the two that are weakest now. Copy to v3.js. You must do this step even if you are happy with all six.

STEP 8. The six together must stay under the limit the build prints (64 to 80 KB). Simple things take 4 to 8 KB, furry animals 12 to 18. If over, use fewer fur strokes, never fewer parts. Aim for 55 to 75 KB. Under 50 KB the six are too plain: add real parts, edges, wear and reflections to the plainest ones. Note: the build checks only the 4 px cut-off. You must check the 8 px fill yourself: each silhouette must reach within 8 px of all four sides of its box.

STEP 9. Finish when the last line of the build says "ok".

STEP 10. Reply in under 60 words: which stickers you redrew in STEP 6 and in STEP 7, the weakest one left and why, and anything in these instructions that was wrong.
