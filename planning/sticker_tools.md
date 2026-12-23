# Drawing stickers with `tools/draw.js`
Read `planning/scene_tools.md` for the table of tools (skip its brushes and checklist), then the whole of `art/_example/stickers-a.js`: an animal, a bird, a plant and a made object, complete. Then `stickers-b.js` beside it: a zebra, a duck and a van made with the frames below. Their look is the standard to reach. Borrow its methods, not its subjects.

File: `art/<key>/stickers-a.js` or `-b.js`
```js
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ const a=A(230,210);            // the sticker's own w and h, from the plan
  ...
  list.push({id:'kettle',label:'Enamel kettle',finish:'vinyl',w:230,h:210,svg:a.out()});
}
module.exports=list;
```
Look: `node tools/build_set.js <key> look a <out-folder>` draws all six; add a sticker's id to draw it large. Open the PNG it names.

Extra tools for stickers: `a.eye(x,y,r,iris)` a natural eye with catch-light; `flow([[x,y,deg],...])` gives `a.fur` a direction that changes over the body, as fur and feathers do.

## Frames: correct bodies, ready made. Use them whenever they fit
In the pilot every animal built from nothing had wrong legs, neck or head. A frame has the anatomy right; you choose proportions, then add what makes the species. All face LEFT.

**`a.quad({...})`** a four-legged animal standing or walking, side view. Everything is measured in shoulder-heights `h`.
`x` = front leg's px position, `base` = ground, `h` = shoulder height in px, `len` body length, `depth` chest depth, `leg` leg thickness, `rump` rump height, `sag` dip of the back (negative = arched), `hump`, `belly`, `neck:[angle up, length]`, `neckW:[at chest, at head]`, `head:[angle down, length]`, `type` horse, deer, cow, dog, bear or cat (cat = also lion, otter, small round heads), `muzzle` deeper than 1 or finer, `foot` hoof, paw or pad, `shag:1` rough coat, `walk` 0 to 1, `col:[light,own,dark]`, `legCol`, `headCol`, `footCol`.
`marks(part, shape, at, pts){}` is called with part 'body', 'head', 'leg' while drawing is clipped to that part: paint stripes, patches, socks, blaze there. `behindHead(at){}` paints the far ear or far horn.
It returns `{body, head, eye, ear, poll, nose, mouth, tail, withers, at}`; `at(u,v)` is a point on the head, u from 0 (back of skull) to 1 (nose), v up. Afterwards add: near ear, eye with `a.eye(...z.eye,r,iris)`, nostril, mouth line, horns or antlers from `z.poll`, mane, tail from `z.tail`, fur with `a.fur(z.body,...)`.
Good starting numbers (then adjust by looking):
| | len | depth | leg | rump | neck | neckW | head | type, foot |
|---|---|---|---|---|---|---|---|---|
| horse, zebra | 1.15 | .46 | .08 | .98 | [50,.5] | [.46,.27] | [42,.42] | horse, hoof |
| deer | 1.05 | .42 | .065 | 1 | [58,.5] | [.34,.18] | [30,.34] | deer, hoof |
| giraffe | .98 | .4 | .075 | .88 | [66,.95] | [.4,.17] | [28,.33] | deer, hoof |
| moose | 1.1 | .46 | .075 | .92, hump .06 | [18,.35] | [.44,.3] | [40,.5] | cow, hoof |
| cow, musk ox | 1.35 | .55 | .1 | 1 | [16,.38] | [.5,.36] | [42,.44] | cow, hoof |
| ibex, sheep | 1.15 | .52 | .09 | 1 | [48,.38] | [.42,.24] | [35,.34] | deer, hoof |
| rhino | 1.5 | .6 | .16 | .96 | [2,.34] | [.62,.42] | [30,.62] | cow, pad |
| hippo | 1.9 | .74 | .17 | .98 | [4,.3] | [.7,.55] | [12,.6] muzzle 1.5 | cow, pad |
| elephant | 1.02 | .56 | .18 | .92, sag -.04 | [25,.22] | [.6,.46] | [55,.4] | bear, pad. Draw trunk, ear, tusk yourself, over it |
| bear | 1.3 | .54 | .15 | 1 | [12,.4] | [.55,.36] | [14,.42] | bear, paw |
| wolf, dog, coyote, fox | 1.15 | .46 | .08 | .98 | [40,.34] | [.42,.28] | [14,.42] | dog, paw |
| cat, lion | 1.35 | .44 | .11 | 1 | [28,.34] | [.46,.36] | [14,.38] | cat, paw |

Dinosaurs on four legs: use it too, with `depth` .5 to .6, a long tail as your own outline behind it and your own head over `z.at`. For animals lying or hanging, trace the outline yourself, 24 to 34 points, like the fox.

**`a.sit({...})`** an animal sitting on its haunches, side view: dog, cat, fox, hare, panda, monkey, beaver, otter; `upright:1` for a meerkat, marmot or squirrel standing up. `x` = front paws, `base`, `h` = shoulder height in px, `wide` .6 slim, 1 dog, 1.3 stout, `arms` 'down', 'belly', 'mouth' (holding food) or 'none', `tail:[[x,y,width],...]` with `tailFluff:1` (drawn behind; or add your own in front), `chest` = colour of a pale chest, and `leg`, `neck`, `neckW`, `head`, `type`, `muzzle`, `shag`, `col`, `legCol`, `headCol`, `marks`, `behindHead` as in quad (marks also gets part 'thigh'). Returns the same points plus `paw`. Start with: dog `{type:'dog',head:[12,.46]}`, cat `{type:'cat',head:[8,.46],muzzle:.8}`, hare `{type:'deer',leg:.09,head:[24,.48]}`, panda or beaver `{type:'bear',wide:1.25,leg:.2,shag:1,head:[10,.52],muzzle:.85}`, meerkat `{upright:1,wide:.6,arms:'belly',leg:.1,head:[8,.28]}`. Total height is about 1.45 h, so h = box height / 1.5; with tall ears less.

Heads: a short-faced animal (cat, seal, monkey, panda, owl) needs a small `muzzle` and a shorter head; look at the profile before adding fur.

**`a.bird({...})`** standing, perched or swimming. `x,y` middle of the body, `L` length breast to tail root in px, `tilt` 0 swimming, 35 perched, 70 upright (owl, parrot, puffin), `fat` .42 slim to .65 round, `neck:[angle, length, width]` length 0 to .12 for small birds, .3 duck, .75 heron or crane (long necks curve by themselves; `curve` sets how much), `head` size, `bill:[length, depth, hook]` hook 0 straight, .7 parrot or eagle, `billCol`, `billDown`, `tail`, `tailW`, `legs` (0 = none), `legW`, `legCol`, `perch` = y of the branch the feet stand on, `feet` 'web', `toe`, `wingL`, `wing:null` for none, `fluff:1`, and colours `col`, `belly`, `wing`, `headCol`, `tailCol`, each [light,own,dark]. `marks(part, shape, {T,C,hr,N})` with part 'body' or 'wing': `T(u,v)` a point on the body (u -.5 breast to .5 tail, v up), `C` head centre, `hr` head radius, `N(t,w,side)` across the neck. Returns `{body, wing, head:[x,y,r], eye, bill, T, feet, tailTip}`; add the eye with `a.eye`. Paint a branch first, then the bird. Owls seen from the front and birds in flight: trace them yourself, wings with separate finger feathers.

**`a.fish({x,y,L,depth,tail,tailL,fork,nose,fins:[[from,to,height,1 top or -1 below],...],col:[side,back,belly],finCol,scales:0})`** also dolphins and sharks with their own fins. `marks('body',shape,T)`. Returns `{body, eye, T}`.
**`a.wheel(x,y,r,{spokes:10,rim:[light,dark],tyre,tread:1,tyreW})`** a true wheel, for every vehicle. Spoked iron wheels: small `tyreW`.
**`a.limb([[x,y,width],...],paint)`** anything long that changes thickness: tail, trunk, horn, antler, arm, tentacle, stripe.
**`a.mirror(axisX,()=>{ left half })`** exact symmetry: butterflies, beetles, helmets, faces from the front.
`a.boards`, `a.courses`, `a.rock`, `a.frond` from the scene tools work here too.

## Study a finished one first
Before you draw, open the finished sticker nearest to yours, read its code, and copy how it is built (not its subject).
| Yours is | Read |
|---|---|
| a person or suit, padded limbs | `art/moon-walk/stickers-a.js`: astronaut (its `tube` helper) |
| a round tower, tin or rocket with bands | `art/moon-walk/stickers-a.js`: rocket (`cyl`, `band`) |
| a vehicle or machine with wheels and arms | `art/moon-walk/stickers-b.js`: Mars rover; `stickers-a.js`: moon buggy |
| a rod, tube or tool lying at a slant | `art/moon-walk/stickers-b.js`: telescope; `art/baking-kitchen/stickers-a.js`: rolling pin (draw it level, then turn it) |
| a kitchen machine, shiny metal, enamel | `art/baking-kitchen/stickers-a.js`: stand mixer |
| a bowl, jug or cup | `art/baking-kitchen/stickers-a.js`: mixing bowl; `stickers-b.js`: measuring jug |
| cake, bread, food cut open | `art/baking-kitchen/stickers-a.js`: layer cake, crusty loaf |
| a building or box seen from a corner | `art/baking-kitchen/stickers-a.js`: gingerbread house |
| an animal, bird or plant | `art/_example/`; `art/lake-camp/stickers-a.js` and `-b.js` |

## How each one is made
1. **Know it.** Write one comment line with what a naturalist or engineer would check: proportions in head-lengths or wheel-sizes, number of legs, how the joints bend, the marks that name the species or type.
2. **Silhouette first.** Big parts as traced outlines, `S([...])` with 12 to 30 points each: every bump, joint and hollow gets a point. An animal is never an oval with parts stuck on: neck, shoulder, belly and rump are one flowing outline. Parts overlap generously so nothing floats.
3. **Order:** far legs or far wheels (darker), tail, body, near legs, neck and head, ears, eye. Legs grow out of the body: start each leg's outline well inside it and give its top the body's own colour.
4. **Light** every part from the upper left with a 3 or 4 stop gradient, then `a.clip(part, ...)` and add `a.soft` shade where forms turn away and light where they face up, then markings.
5. **Surface**, inside the outline: fur, feathers, scales, grain, rivets or panel lines, a dark set and a light set, following the form.
6. **Finish** with the few exact things that bring it to life: eye with catch-light, nostril, claws, a rim of light, one highlight.
Made things: straight and true. Wheels are circles with tyre, rim, hub and spokes; use a loop for anything repeated, evenly spaced. Every handle, strut and axle joins something at both ends. Panel lines, windows and bolts follow the object's own perspective.

## Traps: what made stickers fail review
1. **A raw frame is not an animal.** `quad`, `sit`, `bird` and `fish` give a plain body. Left as they come out they all look like the same grey toy. Change the proportions until the silhouette is the species, then build at least three things over it that only this species has (mane, horns, trunk, crest, folds, plates, tail).
2. **Wrong family.** A two-legged dinosaur on `quad` read as a goat; a falcon with long bare legs read as a crow; a monkey with a pointed muzzle read as a rat. Before drawing, write what it could be mistaken for, and which mark prevents that.
3. **The smile.** One curve from nose to cheek always reads as a grin. A mouth is a short line that starts under the nose and runs back level or slightly down, no longer than a third of the head.
4. **A head stuck on.** The head and body share one outline through the neck, or fur, mane or feathers cover the join on both sides. Never a head shape with its whole edge visible on top of a body.
5. **Lying, swimming and sitting animals drawn as one oval.** Show shoulder, rump and belly as separate swellings in the outline, and at least two limbs that leave the outline.
6. **White things on white.** The app prints a white edge. White animals and objects need blue-grey or cream shade on a third of their area, or they vanish.
7. **Copies.** Two of a kind in one set (two trucks, three ducklings) need different shapes and poses, not another colour.
8. **Pictures on things.** A badge, crest or pattern stays simple: stripes, a cross, a star. A small picture of a building became a hand.
9. **Made things floating apart or missing the working part.** An axe is its blade; a propeller is its twisted blades; a truck is its wheels under it. Draw the working part first and largest.
10. **Loose hairlines and gaps.** Whiskers, smoke, strings and rays outside the outline print as white blobs. Keep them inside the shape or make them 3 px thick and joined.

11. **Lobes drawn as fangs.** The foot of a pepper, a tooth or a paw is two or three shallow, wide bumps, no deeper than a tenth of the height. Long points between deep gaps look like teeth.
12. **Lumpy circles.** A ball, wheel, dial, plate or ring is a true ellipse: `a.e(...)`, or an arc path `M x-r y a r r 0 1 0 2r 0 a r r 0 1 0 -2r 0`. Points joined by `S` wobble. Panels on a ball are curves that all meet at one pole.
13. **A blank middle.** A cauliflower, cake or helmet with one smooth pale area looks unfinished. Break it into the parts it is really made of (florets, crumb, plates), each with its own light and shade.
14. **Fans.** Several of a thing spread out evenly from one point (radishes, brushes, flowers) look like a badge. Let them overlap, at three sizes and different angles, with one clearly in front.
15. **Round tops with no opening.** A bowl, jug, pot or cup shows its rim as an ellipse: far edge, inside wall, contents, near edge, in that order.
16. **Folding and jointed things.** Legs, seat and back meet at real joints, and the weight rests on the ground. Trace one side frame, then the far one shifted and darker, then what lies between.

17. **The wrong mass.** A mixer became a bottle because its head did not reach out over the bowl. First place the two or three biggest masses and the gap between them; look at the black shape; only then draw detail.
18. **Straight things drawn wavy.** A pin, tube, tower or wall made with bare `S` points bulges. Give corners the third value 1, or write a plain `M L Z` path.

## Rules
- True to life, gentle, no smiles, no human faces on animals, no clothes on them, no letters, numbers or logos.
- Fill the box: the art comes within 5 to 8 px of its four sides, never closer than 4 (the builder tells you if it is cut off). One connected shape, no hair-thin loose parts.
- No white outline, no ground shadow, no background: the app adds them. Bits of ground, twig or water only if the plan asks.
- `foil` stickers get a rainbow sheen from the app: paint their true colours, not rainbows.
- Six stickers together within the limit the build prints (64 to 80 KB; the whole set file stays under 290 KB). Simple things take 4 to 8 KB, furry animals 12 to 18. If over, use fewer fur strokes, not fewer parts.

## Check at every look
The small black shape beside each sticker is its silhouette. Cover the colour picture and name the black shape. If you cannot, the outline is wrong, and no amount of detail inside will help.
0. Hold the picture beside the zebra and the fox: is it as finished, as solid? A smooth oval with an eye is not a sticker yet: it needs a shoulder, a neck, folds, markings, a second tone.
1. Would a child's nature or machine book print it? Name what it would be mistaken for; if anything, fix the silhouette.
2. Count: legs, wings, wheels, fingers, petals. Do the legs reach the same ground and bend the right way?
3. Is anything floating, poking through, or stuck on? Do the parts meet?
4. Is the eye in the right place, the head the right size for the body?
5. Is it flat? Then it lacks the shade under the belly, behind the front leg, under the chin or rim.
6. Does each look equally finished? The weakest one gets the next round.

## Rounded solids: `a.form`
`a.form(shape,[lit,own,shade],{k:.26,marks(){...}})` fills your outline and shades it so that the light and dark follow the edge. Use it for bodies, helmets, fruit and stones. `marks` draws fur, stripes or panels inside the outline, under the shading. `k` is how far the shading reaches in, as a part of the size. It returns nothing to draw on; keep your shape in a const if you need it again.
