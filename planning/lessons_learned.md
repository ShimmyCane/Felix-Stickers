# Lessons learned: drawing sticker sets with a model

What the batch of 20 new sets (December 23) taught us. Written for the next person who draws a set, and for anyone asked to help improve the prompts. The prompts themselves are in `planning/prompts/` and open from the settings page (Prompts for new sets).

## Where things stand
- **Scenes:** 12 of 20 drawn. Eight sets have a scene and both sticker halves (bamboo-grove, dinosaur-ferns, fire-station, grass-airfield, polar-ice, savanna-sunset, storybook-castle, willow-pond). Four have a scene only (baking-kitchen, cactus-desert, kelp-forest, rockpool-shore). Eight have nothing yet (alpine-meadow, blossom-orchard, lake-camp, market-stall, moon-walk, rainforest-canopy, sandy-beach, station-platform).
- **Not in the book.** None of the 20 sets is in `index.html` yet, so the book plays as it did before.
- **Weak stickers to redraw:** polar ice (walrus, seal pup, arctic fox, beluga, puffin), savanna (elephant), willow pond (ducklings), fire station (helmet, one truck), dinosaur ferns (velociraptor), airfield (glider, propeller), castle (war-horse, shield), bamboo (snow monkey).

## What worked
1. **Frames and brushes beat free drawing.** A sticker drawn from a frame (`a.quad`, `a.sit`, `a.bird`, `a.fish`, `a.wheel`) comes out with a real body. Without one, the same model gave blobs and stick legs. The trial in `planning/haiku-drawing-trial/` said the same.
2. **Worked examples are the standard.** `art/_example/` (fox, robin, strawberry, kettle, zebra, mallard, van) was read by every agent and set the level of care. Keep it current.
3. **Scenes are good on the cheaper model once the brushes exist.** Kitchen, rockpool, cactus desert and kelp forest all passed review, and bamboo, castle and dinosaur scenes passed after one or two rounds.
4. **Resuming beats restarting.** When the weekly limit stopped about fourteen runs, each one was resumed by message and kept its work. No work was lost.
5. **Look sheets for every set.** `tools/build_set.js KEY look` draws all six stickers on one picture. Reviewing one sheet at a time caught most problems in one glance.

## What went wrong
1. **The size limit was too tight, then loosened.** Sticker halves started at 44 KB and the frames need about 8 KB each for quad animals. The whole set file must stay under 200 KB, so the half limit is now 48 KB, and scenes stay at 105 KB.
2. **Tree and fur brushes cost a lot.** One `a.tree` costs about 14 KB, so ten trees do not fit. Reuse one drawn tree through `a.def` and `a.use`, and keep far trees simple.
3. **Shapes without a frame still come out wrong.** Falcon (reads as a crow), shield (keep reads as a hand), propeller, glider, helmet, velociraptor and snow monkey all needed a second round or a redraw. Write the frame or a worked outline for these before drawing.
4. **Lying and sitting animals.** Heads were pasted onto bodies, and mouths were drawn as smile lines. The rule now: no smile lines, and use `a.sit` for animals on their haunches.
5. **Three rounds were asked for, but most agents did one or two.** A round costs time; the reviewer has to make up the gap. Say what counts as "done" in the prompt, and check it.
6. **Instructions that did not match the tools.** The sticker guide said 44 KB, the tool said 48 KB; the scene guide said 110 KB, the tool said 105 KB; the job sheet asked for 25 to 60 lines per sticker, which dense one-line drawing cannot reach. Fixed in the prompt files; check the numbers against `tools/build_set.js` before a run.
7. **Tool bugs found by the agents.** `a.bird` gave NaN for some leg options (castle run). `a.line` does not set round caps, so arms need `stroke-linecap` passed in. `a.out()` truncated arc commands (fixed earlier). Each one cost a run.
8. **Repeats.** Stickers that copy objects already in their scene read as duplicates (seen in the farm and autumn-park drafts). Name what the scene holds in the sticker prompt.
9. **Reference images were in a scratch folder.** Agents could not see them. Put references in the repo, under `planning/`.

## Method for each new set
1. Pick the set from `planning/scene_bank.csv` and read its plan in `art/KEY/plan.md`.
2. Draw the scene. Review it on a look sheet. Fix at most three things per round.
3. Draw the stickers, part a and part b. Review each half on its look sheet. Redraw the two weakest from scratch.
4. Keep everything, including drafts. Mark weak stickers in the commit message.
5. Install only after the play test passes. Do not install a set with a weak sticker in it.

## For people helping improve the prompts
- Open **Settings → Prompts for new sets**. Copy a prompt into your tool, or edit it on the page.
- Use **Export as JSON** and send the file back, with a note of what you changed and why.
- The standard text lives in `planning/prompts/*.md`. Changes there go through a pull request. Run `node tools/build_prompts.js --check` before you send it.
- Good changes name a specific failure and a rule that prevents it, for example "the falcon reads as a crow: draw the pale cheek and the breast bars".
