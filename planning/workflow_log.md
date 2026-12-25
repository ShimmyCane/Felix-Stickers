# Workflow log: scenes and sticker sets

How the scene and sticker workflow runs, what each run cost, and what went wrong. Append a row for every run; don't rewrite old rows.

## How the workflow runs
1. **Pick** an idea from `planning/scene_bank.csv` (status `idea`).
2. **Scene:** `/make-scene <subject>` in Claude Code, or the prompt in `planning/scene_prompt.md`. Output is `scenes/<key>.svg`. Checked by `tools/render_scene.js` (tone, element count, size), then looked at, then redrawn at least three times.
3. **Stickers (optional):** a set file `js/sets/<key>.js` (12 SVG stickers, following `planning/art-brief.md`). Checked by `tools/preview_set.js`.
4. **Book:** add the script tag to `index.html`, run `tools/play_test.js` at five sizes, commit, push, update the pull request.

## Runs so far
Times and tokens are the sub-agent figures the harness reported. "Elements" counts drawn parts (`<path>`, `<use>`, `<rect>`, `<ellipse>`, `<circle>`, `<line>`, `<polygon>`), outside `<defs>`.

| Run | Kind | Model | Tokens | Tool uses | Time | Result | Problems the artist reported |
|---|---|---|---|---|---|---|---|
| Woods | set (scene + 12 stickers) | Opus 5.6 | ~196k | 22 | 6 min | 31 KB scene, 197 elements; stickers ~14 KB, ~85 parts each | Owl looks toy-like; squirrel tail edge coarse; hit a usage limit mid-run and resumed |
| Reef | set | Opus 5.6 | ~221k | 26 | 4.6 min | 38 KB scene, 167 elements; stickers ~13 KB | Branching coral decorative; jellyfish tube-like |
| Garden | set | Opus 5.6 | ~206k | 18 | 5.2 min | 36 KB scene, 197 elements; stickers ~13 KB | Carrot tops read as fern; snail shell join simplified |
| Diggers | set | Opus 5.6 | ~162k | 13 | 2.7 min | 55 KB scene, 258 elements; stickers ~11.5 KB | Hard hat simplified; roller drum looks like a wheel |
| Harbour scene (cold test) | scene | Opus 5.6 | ~113k | 15 | 4.2 min | 67 KB, 300 elements | Foreground puddle pasted on; lighthouse cut by edge |
| Workshop scene (cold test) | scene | Opus 5.6 | ~114k | 13 | 4.0 min | 53 KB, 313 elements | Lower right crowded; no eye level given indoors |
| Harbour set | set | Haiku 5.5 | ~117k | 10 | 3.4 min | 86 KB; stickers ~1.5 KB, ~15 parts each | Gull legs stick-like; repeats the scene |
| Workshop set | set | Haiku 5.5 | ~123k | 16 | 3.8 min | 80 KB; stickers ~2.2 KB, ~22 parts each | Saw thin; plane flat; repeats the scene |
| Farm scene | scene | Haiku 5.5 | ~99k | 16 | 2.1 min | 11 KB, 110 elements | Barn side flat; sky empty |
| Autumn park scene | scene | Haiku 5.5 | ~105k | 31 | 2.2 min | 12 KB, 127 elements | Trunks look like pillars; crowns stamped |
| Jungle river scene | scene | Haiku 5.5 | ~154k | 30 | 2.3 min | 11 KB, 81 elements | Log bridge sits on the water, not across it |
| Snow village scene | scene | Haiku 5.5 | ~113k | 23 | 2.9 min | 10 KB, 85 elements | Foreground drifts flat; tone checker false alarms on snow |
| Harbour sticker redraw | set | Haiku 5.5 | ~141k | 6 | 1.4 min | **stopped**, file unchanged | Misread the request (it was about scenes) |
| Scene redraws: farm (550 elements, 49 KB), snow village (573, 47 KB), jungle river (308, 50 KB), autumn park (381, 32 KB) | scene | Haiku 5.5 | ~139k / 128k / 143k / 135k | 20 / 15 / 14 / 18 | 4.5 / 3.7 / 4.5 / 3.9 min | all four up to the 170+ target and committed | Hay bales read as yellow balls; snow pines crowd the foreground; waterfall reads as a pale wall; near crowns look blobby |
| Harbour and workshop sticker redraws | set | Haiku 5.5 | ~141k / 166k | 6 / 5 | 1.4 / 3.9 min | both stopped on request; files unchanged | Misread request: the user meant the scenes |
| Four new sticker sets: farm, snow village, autumn park, jungle river | set | Haiku 5.5 | ~146k / 139k / 176k / 239k | 14 / 10 / 11 / 17 | 5.4 / 4.8 / 4.9 / 6.4 min | drafts, not in the book | Simple objects good; squirrel, mitten, sledge, bananas, monstera, dragonfly wrong; farm repeats things from its scene |
| Drawing trial, autumn park, 20 pictures | scene | Haiku 5.5 | ~91k to 134k each | 17 to 40 | 1 to 3.5 min each | average 3.8 to 7.8 out of 10 | `planning/haiku-drawing-trial/` |

| Batch of 20 sets, scenes: rockpool-shore, cactus-desert, baking-kitchen, kelp-forest | scene | Haiku tier | not recorded per run | 25 to 40 | 3.5 to 5 min | all four pass review; 76 to 104 KB | Sand patch and rock arch blobby; the top of the sky is empty |
| Batch of 20 sets, 12 scenes and 8 sets of stickers (resumed after the weekly limit) | set | Haiku tier, drafts reviewed by the coordinator | not recorded per run | 5 to 46 per run | 0.4 to 4 min per resume | 12 scenes, 8 full sets drafted; 8 sets have nothing yet | Frames missing for falcon, shield, propeller, glider; sizes over the limit (bamboo part a, 55 KB, trimmed to 48) |
| Two sets each by tier: lake-camp and station-platform; market-stall and sandy-beach | set | medium tier; low tier | not recorded per run | not recorded | not recorded | all four built "ok": 4 scenes, 48 stickers | Medium: compass, railway cap. Low: peppers, radishes, cauliflower, beach ball, deckchair |
| Background round: 6 scenes redrawn, 2 new (rainforest-canopy, moon-walk), 5 improved | scene | high tier, in the main session | not recorded | 2 to 4 looks each | not recorded | 18 scenes pass the build, 58 to 160 KB | grass-airfield, fire-station and baking-kitchen are now the plainest |
| Test of the rewritten scene prompt: alpine-meadow | scene | medium tier | 204,791 tokens, 40 tool calls | 3 rounds | 5 min 34 s | "ok" first time, 159.8 KB; best agent scene so far | foam, sun glow |
| Test of the rewritten scene prompt: blossom-orchard | scene | low tier | 138,371 tokens, 19 tool calls | 2 of 3 rounds | 3 min 5 s | "ok" first time, 127 KB; complete but flat, then partly redrawn by the high tier | lane, tree rows, ladder, corners |
| Two sticker sheets with the refined prompt: moon-walk a, b; baking-kitchen a, b | 24 stickers | low tier, four runs side by side | 188,730; 205,704; 213,345; 174,914 tokens (55, 44, 58, 52 tool calls) | 3 rounds each | 5 min 49 s; 6 min 31 s; 7 min 11 s; 5 min 6 s | all "ok" first time, 40 to 58 KB; 6 of 24 kept, 18 redrawn by the high tier | mixer, comet, rocket, buggy, cake, loaf, jug, whisk |

## What we learned
- **Correction: the model mattered.** An earlier note here said detail follows the prompt, not the model. The transcripts show Opus 5.6 drew the first four sets and the harbour and workshop scenes; Haiku 5.5 drew everything after that, including the thinner harbour and workshop stickers. Part count is not what separates them either. See `planning/haiku-drawing-trial/`.
- **Counting parts was the wrong measure.** Four times the parts looked no better. What matters is traced outlines with texture clipped inside, and `tools/render_scene.js` now warns when that is missing.
- **Runs are quicker when the artist has a reference.** Redrawing a scene against the book's own scene file works better than starting from a blank page.
- **Crowding and repeats.** Stickers that copy objects already in their scene look like duplicates. The brief should say so.
- **Usage limit.** Four parallel runs hit the 5-hour limit once; they resumed with a message and no work was lost.
- **Stop requests work** when a run hasn't started a new step. The harbour redraw stopped with its file unchanged.
- **Tone checker.** It is tuned to daylight. Snow and mist scenes trip "top not paler" and "few elements"; the skill now says to ignore those when the picture is right.

## Status of the bank (`planning/scene_bank.csv`)
Ideas: 193 idea · 4 scene drawn (farm, snow-village, jungle-river, autumn-park) · 2 set (harbour, workshop) · total 200.

## Next runs
- Redraw farm, snow village, jungle river and autumn park with the new method.
- Try it on a bank idea with no trees or path (indoors, sea), where fewer brushes apply.
- Build the same kind of tools and example for stickers, then fix the weak stickers in the four draft sets.
