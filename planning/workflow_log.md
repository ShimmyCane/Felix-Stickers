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
| Woods | set (scene + 12 stickers) | session model, in-session | ~196k | 22 | 6 min | 31 KB scene, 197 elements; stickers ~14 KB, ~85 parts each | Owl looks toy-like; squirrel tail edge coarse; hit a usage limit mid-run and resumed |
| Reef | set | session model | ~221k | 26 | 4.6 min | 38 KB scene, 167 elements; stickers ~13 KB | Branching coral decorative; jellyfish tube-like |
| Garden | set | session model | ~206k | 18 | 5.2 min | 36 KB scene, 197 elements; stickers ~13 KB | Carrot tops read as fern; snail shell join simplified |
| Diggers | set | session model | ~162k | 13 | 2.7 min | 55 KB scene, 258 elements; stickers ~11.5 KB | Hard hat simplified; roller drum looks like a wheel |
| Harbour scene (cold test) | scene | session model | ~113k | 15 | 4.2 min | 67 KB, 300 elements | Foreground puddle pasted on; lighthouse cut by edge |
| Workshop scene (cold test) | scene | session model | ~114k | 13 | 4.0 min | 53 KB, 313 elements | Lower right crowded; no eye level given indoors |
| Harbour set | set | session model | ~117k | 10 | 3.4 min | 86 KB; stickers ~1.5 KB, ~15 parts each | Gull legs stick-like; repeats the scene |
| Workshop set | set | session model | ~123k | 16 | 3.8 min | 80 KB; stickers ~2.2 KB, ~22 parts each | Saw thin; plane flat; repeats the scene |
| Farm scene | scene | session model at launch (not checked per run) | ~99k | 16 | 2.1 min | 11 KB, 110 elements | Barn side flat; sky empty |
| Autumn park scene | scene | session model at launch (not checked per run) | ~105k | 31 | 2.2 min | 12 KB, 127 elements | Trunks look like pillars; crowns stamped |
| Jungle river scene | scene | session model at launch (not checked per run) | ~154k | 30 | 2.3 min | 11 KB, 81 elements | Log bridge sits on the water, not across it |
| Snow village scene | scene | session model at launch (not checked per run) | ~113k | 23 | 2.9 min | 10 KB, 85 elements | Foreground drifts flat; tone checker false alarms on snow |
| Harbour sticker redraw | set | session model at launch (not checked per run) | ~141k | 6 | 1.4 min | **stopped**, file unchanged | Misread the request (it was about scenes) |
| Scene redraws: farm (550 elements, 49 KB), snow village (573, 47 KB), jungle river (308, 50 KB), autumn park (381, 32 KB) | scene | session model at launch (not checked per run) | ~139k / 128k / 143k / 135k | 20 / 15 / 14 / 18 | 4.5 / 3.7 / 4.5 / 3.9 min | all four up to the 170+ target and committed | Hay bales read as yellow balls; snow pines crowd the foreground; waterfall reads as a pale wall; near crowns look blobby |
| Harbour and workshop sticker redraws | set | session model at launch | ~141k / 166k | 6 / 5 | 1.4 / 3.9 min | both stopped on request; files unchanged | Misread request: the user meant the scenes |

## What we learned
- **Detail follows the prompt, not the model.** The earlier sticker sets made about 75 to 130 parts per sticker. The later two made 15 to 22, which was too thin. The brief's 25 to 80 range is the floor, and the checker doesn't enforce it.
- **Thin scenes are the same problem.** The four scenes came in at 81 to 127 elements, against 167 to 258 for the book's scenes. The checker warns "few elements" but doesn't stop the run.
- **Runs are quicker when the artist has a reference.** Redrawing a scene against the book's own scene file works better than starting from a blank page.
- **Crowding and repeats.** Stickers that copy objects already in their scene look like duplicates. The brief should say so.
- **Usage limit.** Four parallel runs hit the 5-hour limit once; they resumed with a message and no work was lost.
- **Stop requests work** when a run hasn't started a new step. The harbour redraw stopped with its file unchanged.
- **Tone checker.** It is tuned to daylight. Snow and mist scenes trip "top not paler" and "few elements"; the skill now says to ignore those when the picture is right.

## Status of the bank (`planning/scene_bank.csv`)
Ideas: 193 idea · 4 scene drawn (farm, snow-village, jungle-river, autumn-park) · 2 set (harbour, workshop) · total 200.

## Next runs
- Decide whether the four scenes get sticker sets (12 each).
- Test a Haiku-only run on a bank idea, using the same brief, and compare its scene and element count with the earlier runs.
