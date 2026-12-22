# Scene drawing tools: `tools/draw.js`
Read this, then `planning/scene_example_woods.js`, the complete script behind the woods scene: borrow its methods, not its subject.

The reference pictures were made with these tools. Use them for everything; do not write your own shape helpers, and do not draw natural things from circles or rectangles.
```js
const {S,A,R,furry,leaves,tuft,flow,mix}=require('/ABSOLUTE/PATH/TO/REPO/tools/draw.js');
const a=A(1200,1200);            // the picture. Later calls paint on top.
```
| Call | What it does |
|---|---|
| `S([[x,y],[x,y,1],...])` | smooth closed outline through your points; a third item `1` makes that point a sharp corner. 8 to 20 points round the true silhouette. `S(pts,false)` is an open curve |
| `furry(shape,step,size,.3)` | the same outline with a ragged leafy or mossy edge: step 6-11, size 4-14 (or `(x,y)=>size`) |
| `a.p(shape,paint,'opacity=".8"')` | fill a shape. Also takes a raw path string |
| `a.line(shape,colour,width,opacity)` | stroke with round ends |
| `a.lg(x1,y1,x2,y2,['#lit',0],['#own',.45],['#shade',1])` | linear gradient paint in picture coordinates; `a.rg(cx,cy,r,'#in','#out')` radial. A third item in a stop is its opacity |
| `a.soft(cx,cy,rx,ry,colour,opacity,rot)` | soft-edged oval of light or shade that fades to nothing. Pools of light, contact shadows, damp, mist |
| `a.clip(shape,()=>{...})` | everything drawn inside stays within the shape. Use it for all surface texture |
| `a.fur(shape,count,angle,length,colour,width,opacity,{jit:40,gap:8})` | many short strokes inside a shape, in one path. Angle in degrees or `(x,y)=>deg`: bark 90, glints on foliage -90 |
| `leaves(count,w,h,len)` `tuft(blades,tall)` | many small leaves in an oval w x h, or one grass tuft, as ONE path string round 0,0. A `leaves` spray belongs on a branch; for falling or fallen leaves use `a.leaf` |
| `a.def('id',path)` then `a.use('id',x,y,scale,colour,{rot,flat,flip,op})` | reuse a drawing. |
| `a.e(cx,cy,rx,ry,paint,rot,op)` `a.raw('<rect .../>')` | plain ellipse; raw SVG for sawn or built things |
| `R(lo,hi)` | random number |
| `a.save('.../scene.svg')` | write the file |

A solid object is: `const s=S([...]); a.soft(contact shadow); a.p(s,a.lg(lit to shade)); a.clip(s,()=>{ bark or grain: 20-50 short curved strokes joined in one path, dark at .45; a third as many light ones at .6 });`

Do not count elements; few, well-made shapes beat many simple ones. Up to 110 KB.

# Brushes: the hard things, already right. Prefer these to building your own.
| Call | What you get |
|---|---|
| `a.farTrees(x0,x1,horizon,height,colour,opacity)` | misty row of far trees in one shape. Two calls, the back one taller and paler |
| `a.tree(x,base,height,tones,{far:0..1})` | a whole tree standing at (x,base). `tones` = 3 or 4 colours, dark to bright. `far` fades it into the air; `bark:[lit,own,shade]` sets the trunk. Draw far ones first, and vary height, colour and spacing |
| `a.trunk({x,base,top,w,col:[lit,own,shade]})` | big trunk with bark and roots; `w` = width in px, x = its middle. May run off an edge. Returns its shape |
| `a.branch([[x,y],...],w0,w1)` | tapering branch, thick end first. Draw it BEFORE the trunk it grows from, starting inside the trunk |
| `a.foliage([[x,y,size],...],tones,{dense:2})` | hanging leaves in depth, dark to bright; size 1 is about 200 px wide. Overlap 5 to 9 spots so the trunk's top is hidden |
| `a.way([[x,y],...],horizon,nearWidth,paint,{verge:colour,grit:[dark,light]})` | path or stream along a centre line, far to near, in true perspective, with gravel. Returns its shape |
| `a.scatter(count,horizon,[avoid...],(x,y,k,i)=>{...},{x0,x1})` | ground cover at the right size `k` for its distance. `avoid` takes shapes (the path) and boxes `[x0,y0,x1,y1]` |
| `a.leaf(x,y,size,colour,{flat:.5})` | one leaf. `flat:.5` lies on the ground; leave it out for a falling leaf |

Example: `a.def('t',tuft(13,60)); a.scatter(40,540,[path,[700,400,980,640]],(x,y,k,i)=>a.use('t',x,y,k,['#7f8f45','#a7ae5c'][i%2]));`
Shapes may be given as plain point lists anywhere. Everything the brushes do not cover (buildings, benches, lamps) you build with the tools above.

# Check at every look (each of these spoiled a trial picture)
1. Season and place: every leaf, tree and the grass match the subject. Nothing left over from the woods example.
2. The path or stream is narrow at the horizon and only widens toward the viewer; it never bulges.
3. Nothing grows on, or passes in front of, what it should not: no grass on roofs, trunks or paths, no bench on the path. Ground cover first, then stand things on it; list every object's box in `avoid`.
4. Falling and fallen leaves, petals or flakes are single and well apart, never sprays.
5. Trunks are nearly straight and flare only at the foot; foliage hides their tops.
6. A building is built: a floor with a visible front edge, posts or walls that reach from floor to eaves and stay upright, a roof a little wider than the floor, a dark inside that stays INSIDE (clip it). Check that the parts still meet after every change.
7. Scale: a person is as tall as a doorway, a bench as wide as a person is tall. The same thing further away is smaller and paler.
8. It is a particular place: four to six smaller things that belong there, at true sizes, the middle left open.
9. Near things are richer and more detailed than far things.
