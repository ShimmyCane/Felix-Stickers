# Teaching Haiku to draw: trial notes
Question: which instructions get Haiku closest to the finish of the woods and garden scenes, which Opus drew? One subject throughout (autumn park), every artist Haiku 5.5, three rounds of fixing each.

## Why the originals look better
They use few objects, each one long hand-placed outline (average path 180-240 characters; the Haiku scenes 35-75, one 166), with hundreds of small marks packed in single paths and clipped inside the object. The Haiku scenes used circles and rectangles and no clipping. Part count is not the difference: the woods has 197.
Opus first wrote itself drawing tools (smooth outline, ragged edge, soft light, clip); Haiku first wrote rectangle, circle and line helpers.

## Round 1 (scored blind by one judge, out of 10)
| Instructions | Runs | Average |
|---|---|---|
| A current scene prompt | A1 3, A2 4.5 | 3.8 |
| E tools + example, parts drawn alone first | E1 4, E3 4.5 | 4.3 |
| B technique in words | B1 4, B2 5.5 | 4.8 |
| C drawing tools | C1 4.5, C2 6.5 | 5.5 |
| D tools + the full woods script as example | D1 5.5, D2 8, E2 5 | 6.2 |

E2 skipped its parts step, so it counts as D. The repo's autumn park scored 6, not blind. Small groups: a direction, not proof.
Faults left: grass on the roof, bulging path, leaf sprays floating in the air, bell-shaped trunks, a bandstand with no posts (a late fix deleted them).

## Round 2 (three runs each; scored before opening the key, but the layout plan makes H easy to recognise)
| Instructions | Runs | Average | Worst |
|---|---|---|---|
| F round 1's winner + a checklist of the faults | 7, 7.5, 4.5 | 6.3 | 4.5 |
| G + brushes: tree, trunk, foliage, path, scatter | 8, 7, 7.5 | 7.5 | 7 |
| H + a measured plan by Opus | 8.5, 8, 7 | 7.8 | 7 |

Round 1's winner, re-scored alongside, stayed at 8: one lucky run in three. The brushes' main gain is that the bad runs went away.

## Final check
Two new Haiku artists used only the installed `/make-scene` and a corrected plan (`plan-autumn-park.md`). Both (`final/`) beat every trial picture: about 8.5 each, judged openly, not blind. Posts upright, steps joined, path edge natural.
Left over: both are over the size guide (125 and 128 KB), middle trees share one shape, benches a little flat.

## What works, in order of effect
1. Give it the drawing tools, not a description of them.
2. Give it one complete, good script to learn from.
3. Do the hard, repeated things once, as brushes.
4. Let a stronger model write the plan as measurements. Check its sums: H's slanted posts came from a plan that made the roof wider than the floor and did not say the posts stay upright.
5. Three looks, a list of known faults, keep every version, hand in the best.

What did not help: asking for more elements (four times as many looked no better), an element limit, longer descriptions, drawing the parts alone first.
Still weak: buildings, and anything no brush covers. Not tested: other subjects, animals, stickers. One judge (Opus), small groups.

Files: `round1/` and `round2/` hold the instructions (`kit/`) and every picture. The method as installed: `tools/draw.js`, `planning/scene_tools.md`, `/make-scene`.
