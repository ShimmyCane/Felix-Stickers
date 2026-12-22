# Drawing tools: kit/draw.js
The reference pictures were made with these tools. Use them for everything; do not write your own shape helpers, and do not draw natural things from circles or rectangles.
```js
const {S,A,R,furry,leaves,tuft,flow}=require('./draw.js');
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
| `leaves(count,w,h,len)` `tuft(blades,tall)` | many small leaves, or one grass tuft, as ONE path string round 0,0 |
| `a.def('id',path)` then `a.use('id',x,y,scale,colour,{rot,flat,flip,op})` | reuse a drawing. `flat:.35` lays leaves on the ground as litter |
| `a.e(cx,cy,rx,ry,paint,rot,op)` `a.raw('<rect .../>')` | plain ellipse; raw SVG for sawn or built things |
| `R(lo,hi)` | random number |
| `a.save('.../scene.svg')` | write the file |

A solid object is: `const s=S([...]); a.soft(contact shadow); a.p(s,a.lg(lit to shade)); a.clip(s,()=>{ bark or grain: 20-50 short curved strokes joined in one path, dark at .45; a third as many light ones at .6 });`
Foliage is: ragged pale mass far off; near the viewer, sprays from `leaves(44,105,60,22)` reused in three tones (mid behind, dark, then small bright on top) hanging in from the top corners. Never a pile of balls.
About 200 calls is plenty. 70 KB at most.
