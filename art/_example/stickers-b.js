// Second worked example: the frames of tools/draw_life.js. The frame gives a correct body; the marks, mane, eye and finish make it a species.
// Look: node tools/build_set.js _example look b <folder>
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
{ // ---- four legs: plains zebra. Checked: neck half the shoulder height, stripes upright on neck and body, bending level over the rump, black muzzle
const a=A(250,200),D='#2a2422';
const z=a.quad({x:86,base:192,h:128,len:1.15,depth:.46,neck:[50,.5],neckW:[.46,.27],head:[42,.42],type:'horse',col:['#fffdf6','#efe8da','#b9ad9b'],
 behindHead(at){const e=S([at(.02,.18),[...at(-.1,.52),1],at(.16,.3)]);a.p(e,D)},
 marks(part,s,at,pts){const st=(...q)=>a.limb(q,D);
  if(part==='body'){for(let i=0;i<9;i++){const x=76+i*13;st([x+3,60,1],[x+5,84,6.500],[x+2,112,6],[x-3,136,1])}                  // body: upright, thin at both ends
   for(let i=0;i<5;i++)st([183+i*2,112-i*9,1],[204,103-i*9.500,6],[236,107-i*10,3]);                                                // rump: level
   for(let i=0;i<7;i++)st([34+i*7,28+i*6,1],[44+i*7,36+i*9,5.500],[43+i*6,52+i*10,1])}                                              // neck
  if(part==='leg'){for(let i=2;i<7;i++){const p=pts[i],q=pts[i+1]||p;for(const t of[.1,.6]){const x=p[0]+(q[0]-p[0])*t,y=p[1]+(q[1]-p[1])*t,w=p[2]*.6;st([x-w,y+1,2.500],[x+w,y-1,1.500])}}}
  if(part==='head'){a.soft(...at(1,-.04),13,11,'#1d1716',1);for(let i=0;i<4;i++)st([...at(.12+i*.13,.24),1],[...at(.2+i*.12,.02),3],[...at(.1+i*.12,-.24),1])}}});
// mane: upright, striped, along the crest; then near ear, eye, tail
const m=S([[29,20],[38,14],[52,18],[66,32],[80,50],[88,64],[74,56],[60,42],[46,30],[36,26]]);a.p(furry(m,4,3,.2),'#f4ecdc');a.clip(m,()=>{for(let i=0;i<7;i++)a.limb([[34+i*8,8+i*8,5],[44+i*7,34+i*7,5]],D)});
const ear=S([z.at(.02,.2),z.at(-.1,.42),[...z.at(-.02,.62),1],z.at(.12,.46),z.at(.16,.26)]);a.p(ear,'#f7f0e2').line(ear,D,1.300).line([z.at(.05,.28),z.at(.01,.5)],'#8d7f70',2.500,.7);
a.eye(...z.eye,3.300,'#3a2417');a.line(S([z.at(.98,-.09),z.at(.86,-.1)],false),'#7d7068',1,.8);a.e(...z.at(.94,.02),1.500,1,'#0d0a09');
const[tx,ty]=z.tail;a.limb([[tx-3,ty,6],[tx+5,ty+18,4],[tx+3,ty+42,4]],'#d9cfbd');a.p(furry(S([[tx,ty+36],[tx+7,ty+36],[tx+8,ty+58],[tx+3,ty+70],[tx-2,ty+56]]),4,3,.8),D);
list.push({id:'zebra',label:'Plains zebra',finish:'vinyl',w:250,h:200,svg:a.out()});
}
{ // ---- bird: mallard drake, swimming. Checked: bottle-green head, white collar, chestnut breast, pale grey sides, black curled tail feathers, yellow bill
const a=A(240,140);
const b=a.bird({x:138,y:88,L:150,tilt:2,fat:.5,neck:[64,.26,.32],head:.155,bill:[.2,.085,-.1],billCol:['#ecd05a','#a98a1e'],tail:.14,legs:0,col:['#d9d8d2','#b9b7b0','#8b8880'],belly:['#efeeea','#d2d0c8','#8f8b82'],wing:['#b3a48d','#8a7a64','#5a4d3e'],headCol:['#4db080','#1d6a48','#0d3626'],
 marks(part,s,{T,C,hr,N}){if(part==='body'){a.p(furry(S([N(.6,26,1),N(.6,26,-1),T(-.62,-.05),T(-.5,-.42),T(-.24,-.34),T(-.2,.1),T(-.2,.34)]),5,2,.5),a.lg(70,40,90,120,'#8a4a2c','#4f2617'));a.p(S([N(.62,24,1),N(.78,24,1),N(.78,24,-1),N(.62,24,-1)]),'#fbf8ef');a.p(S([T(.3,.3),T(.6,.2),T(.6,-.2),T(.36,-.3)]),'#1f2322');
   a.fur(s,50,8,7,'#6f6c66',.7,.5,{where:(x,y)=>x>112&&y>84})}
  if(part==='wing'){a.p(S([T(.12,-.02),T(.3,.02),T(.3,-.09),T(.13,-.12)]),a.lg(150,80,180,100,'#3f63b8','#6a4aa8')).line(S([T(.11,.0),T(.31,.03)],false),'#f7f4ea',2)}}});
a.line('M208 74q12-8 9-17q-3-5-8-1','#1f2322',4).line('M206 74q10-7 8-14','#4f6660',1.200,.8);a.e(...b.eye,3.200,3.200,'#120d0a').e(b.eye[0]-1,b.eye[1]-1.200,1,1,'#fff');a.soft(b.head[0]-4,b.head[1]-12,13,6,'#a7f0c4',.7);
a.p(S([[72,119],[110,124],[170,124],[214,112],[222,118],[176,132],[110,132],[62,125]]),a.lg(0,112,0,132,'#cfe6ea','#7fb0be'),'opacity=".9"').line('M80 126Q140 132 206 120','#f4fbfb',1.600,.8);
list.push({id:'mallard-example',label:'Mallard',finish:'vinyl',w:240,h:140,svg:a.out()});
}
{ // ---- wheels: little delivery van. Checked: wheel height a third of the van, arches concentric with the wheels, windows share one sill line, wheels level
const a=A(260,150),C=['#8fc9bd','#4f9d90','#2c6a60'],w=[[68,120],[196,120]],r=22;
const bd=S([[12,108,1],[13,84],[22,76],[46,70],[62,40],[74,30],[98,26],[214,24],[238,28],[247,44],[250,84],[249,112,1]]);
a.p(S([[14,104,1],[248,104,1],[246,120],[18,120]]),'#2c2b2d');a.p(bd,a.lg(0,24,0,116,[C[0],0],[C[1],.5],[C[2],1]));
a.clip(bd,()=>{a.p(S([[0,92,1],[260,92,1],[260,120,1],[0,120,1]]),'#f3ead6').line('M0 91H260',C[2],2,.8).soft(150,32,110,9,'#e9fff9',.8).soft(250,70,16,60,'#1d463f',.5);
 for(const[x,y]of w)a.e(x,y,r+7,r+7,'#1d1c1e').line(`M${x-r-9} ${y}A${r+9} ${r+9} 0 0 1 ${x+r+9} ${y}`,'#fff6e2',2.500,.9)});
const win=q=>{const s=S(q.map(p=>[...p,1]));a.p(s,a.lg(60,36,100,72,['#dff0f4',0],['#8fb6c4',.6],['#547b8c',1])).clip(s,()=>a.p('M70 30L84 30L62 76L48 76ZM92 30L97 30L76 76L71 76Z','#ffffff','opacity=".45"')).line(s,C[2],2.500)};win([[56,70],[70,42],[80,38],[86,38],[86,70]]);win([[93,38],[122,38],[122,70],[93,70]]);
a.line('M89 34V108M126 32V108M186 30V92M126 32H240',C[2],1.500,.7).line('M91 35V106M128 34V92','#dff7f1',1,.6);a.line('M98 80h12M176 66h7','#f5efe2',3.500).line('M98 81.500h12M176 67.500h7','#5a5a58',1.200);
a.e(20,88,6,8,'#c9c4b8').e(19,88,4.500,6.500,a.rg(17,85,7,'#fffef0','#e9cf7c')).p(S([[6,104,1],[40,104,1],[42,111],[8,112]]),a.lg(0,104,0,112,'#f5f3ee','#8d8a84')).p(S([[222,104,1],[254,104,1],[254,111],[222,112]]),a.lg(0,104,0,112,'#f5f3ee','#8d8a84')).p(S([[244,80,1],[250,80,1],[250,92,1],[244,92,1]]),'#d2402f');
for(const[x,y]of w)a.wheel(x,y,r,{rim:['#f7f3ea','#b5afa4']});
list.push({id:'van',label:'Delivery van',finish:'vinyl',w:260,h:150,svg:a.out()});
}
module.exports=list;
