Draw six stickers for the sticker set KEY, part PART. Follow the steps in order.

STEP 1. Go to the repo root (the folder that holds index.html). Do not run git. Do not start agents. You may only write art/KEY/stickers-PART.js.

STEP 2. Read these files, in this order:
  a. planning/sticker_tools.md (all of it)
  b. art/_example/stickers-a.js (the fox, robin, strawberry, kettle)
  c. art/_example/stickers-b.js (the zebra, mallard, van)
  d. In art/KEY/plan.md, the table titled "Stickers, part PART". Copy its ids, labels, finishes, w and h.

STEP 3. Rules you must keep:
  - Real things only: real proportions, real markings, real colours. Recognisable to a naturalist or an engineer.
  - No smiles. No human faces. No clothes on animals. No blush cheeks.
  - Light from the upper left. Use darker tones of the local colour at the edges, not black outlines.
  - Do not draw a white border, a drop shadow or a background. The app adds those.
  - Nothing thinner than 2 px sticking out. One connected shape.
  - Each sticker needs 25 to 60 lines of real drawing, not a quick sketch.

STEP 4. Use the frames. Animals: a.quad (four legs), a.sit (sitting), a.bird, a.fish, a.wheel (vehicles and wheels), a.limb, a.mirror. They are in tools/draw_life.js and their parameters are in planning/sticker_tools.md. Anything else: the brushes in tools/draw.js. Six stickers together must stay under 48 KB.

STEP 5. Write art/KEY/stickers-PART.js with six stickers.

STEP 6. Look. Run:
  node tools/build_set.js KEY look PART /tmp/fs-scratch/KEY-PART
Open the PNG it prints. To see one sticker large, run the same command with its id as the last argument.

STEP 7. Do three rounds. In each round:
  a. Copy the current file to /tmp/fs-scratch/KEY-PART/vN.js (N = the round number).
  b. Judge all six against the checklist at the end of sticker_tools.md.
  c. Name the two weakest. Delete their drawing code and write it again from the outline, with more points.
  d. If a redraw looks worse than the copy, put the copy back.

STEP 8. Finish when `node tools/build_set.js KEY look PART /tmp/fs-scratch/KEY-PART` prints "ok" on its last line.

STEP 9. Reply in under 50 words: the weakest sticker left and why, and anything in these instructions that was wrong.
