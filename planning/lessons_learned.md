# Lessons learned: drawing sticker sets with a model

What the batch of 20 new sets (December 23) taught us. Written for the next person who draws a set, and for anyone asked to help improve the prompts. The prompts themselves are in `planning/prompts/` and open from the settings page (Prompts for new sets).

## Where things stand
- **Backgrounds come first.** The scene is what makes a set; stickers follow it.
- **Scenes:** all 20 drawn. Plainest now: grass-airfield, fire-station and baking-kitchen.
- **Stickers:** 14 sets have both halves. Six have none: cactus-desert, kelp-forest, rockpool-shore, rainforest-canopy, alpine-meadow, blossom-orchard.
- **Before these can go in the book:** four halves are over the size limit (bamboo-grove a 95 KB, dinosaur-ferns a 88, savanna-sunset a 111, storybook-castle a 87). Three stickers touch the edge of their box (arctic fox, lion, meerkat).
- **Weak stickers to redraw:** market stall (peppers look like teeth, radishes, cauliflower), sandy beach (beach ball, deckchair).
- **Not in the book.** None of the 20 sets is in `index.html` yet, so the book plays as it did before.

## What the background round taught us (three tiers, side by side)
1. **The medium tier matched the best scenes** (lake-camp, station-platform) when its plan had one strong idea: a sunset mirrored in a lake, a railway running away from us. Perspective and one light did more than detail.
2. **The low tier followed the plan's numbers and stopped there.** Its scenes were correct lists of objects on flat ground: an oval pool, a pill-shaped moat, a sand patch like a rug. Its prompt now gives the layers in order and a list of shapes that failed.
3. **Weak scenes were weak in the ground, not in the objects.** Rolls of land (`a.land`), real mirrors (`a.reflect`) and one good drawing placed many times (`a.sym`, `a.place`) fixed most of them.
4. **Point to a finished scene of the same kind.** The one woods example did not help with water, buildings or ice. The guide now has a table of which scene to read.
5. **The limit of 105 KB was starving the scenes.** It is now 160 KB, 290 KB for the whole set file.
6. **A tool bug hid paint.** A name such as `b1` given to a part could clash with an automatic name, and a whole sand floor vanished. Automatic names now end in `_`.
7. **The new prompts were tested once each.** Same prompts, one run per tier:
   - Medium tier, alpine-meadow: the best first result of any run. Fixed afterwards: foam that looked like shells, the edge of the sun's glow, size.
   - Low tier, blossom-orchard: nearly every plan item, right light, clean build. Redrawn afterwards: the lane (a straight flat wedge), the rows (tops at one height), the ladder, the front corners, and the farmhouse, hidden behind a tree because the plan put them in the same place. It skipped its third round. All of this is now in the low-tier prompt.
8. **Large soft glows showed a rim** because they faded in a straight line. `a.soft` now fades large ovals in a curve.

## What the low tier did with two sticker sheets (moon-walk, baking-kitchen)
1. **6 of its 24 stickers were kept as drawn:** moon lander, satellite, moon rock, egg box, oven glove, cupcake. The high tier redrew the other 18; the butter dish only in part.
2. **It is good at** flat-sided things, patterns and things with one main shape. **It is weak at** things with an overhang or a gap (mixer, buggy), true ellipses (bowl, jug), cutaways (cake) and thin structures (comet tails, whisk).
3. **It cannot rescue a weak drawing.** Two redraws came out worse and it put the old ones back. A better start helps more than more rounds: big shapes first, and a finished sticker of the same kind to study.
4. **Its sheets are thin:** 40 to 58 KB of 80 at first; the finished ones are 52 to 74.

## What made the Haiku sheets fall short, and the fixes (round 4)
Measured on 24 Haiku stickers (moon walk, baking kitchen) against the Opus redraws:
1. **Silhouette first.** Haiku drew detail before the big shapes were right, so a bottle stood for a mixer and a bowl for a skirt. Fix: write the three biggest masses and the gap between them, and look at the black shape before any detail (low prompt, step 4c).
2. **Study a finished one.** Haiku copied the wrong method for each kind of thing. Fix: the "Study a finished one first" table in `planning/sticker_tools.md` names the best sticker to read for each kind (vehicles, bowls, cakes, buildings, rods, animals).
3. **No self-check of the fill.** The build checks only the 4 px cut-off, so Haiku's stickers stopped short of the box. Fix: the prompt makes the agent check the 8 px fill itself. Still open: the build should measure it.
4. **Too plain.** Haiku's halves came to 40 to 58 KB against 52 to 74 for the Opus ones. Fix: a target of 55 to 75 KB, and a rule that under 50 is too plain.
5. **Weak redraws were not the cure.** Two redraws came out worse and were put back. The better fix is the first pass: silhouette and study come before detail.

## What worked
1. **Frames and brushes beat free drawing.** A sticker drawn from a frame (`a.quad`, `a.sit`, `a.bird`, `a.fish`, `a.wheel`) comes out with a real body. Without one, the same model gave blobs and stick legs. The trial in `planning/haiku-drawing-trial/` said the same.
2. **Worked examples are the standard.** `art/_example/` (fox, robin, strawberry, kettle, zebra, mallard, van) was read by every agent and set the level of care. Keep it current.
3. **Scenes are good on the cheaper model once the brushes exist.** Kitchen, rockpool, cactus desert and kelp forest all passed review, and bamboo, castle and dinosaur scenes passed after one or two rounds.
4. **Resuming beats restarting.** When the weekly limit stopped about fourteen runs, each one was resumed by message and kept its work. No work was lost.
5. **Look sheets for every set.** `tools/build_set.js KEY look` draws all six stickers on one picture. Reviewing one sheet at a time caught most problems in one glance.

## What went wrong
1. **The size limit was too tight, then loosened.** Sticker halves started at 44 KB and the frames need about 8 KB each for quad animals. The whole set file must stay under 200 KB, so the half limit became 48 KB and scenes 105 KB. Both were raised again after the background round; the build prints the current limit.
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
