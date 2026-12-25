// High in the Mountain Meadow, stickers part b. Look: node tools/build_set.js alpine-meadow look b <folder> [id]
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- foil: hammered bronze cowbell. Five things: a hoop on top, a flared mouth with a rolled lip, hammered dimples over the bell, a leather strap with stitches and a buckle, the clapper hanging below the mouth. Could be mistaken for a bucket or a lampshade: the clapper, hoop and strap prevent it
const a=A(150,170),BR=['#f7e2b0','#d9a85a','#9a6a2c','#5a3a14'],LE=['#9a6a3c','#5c3a1f','#2e1b0c'];
a.line('M67 32C58 2 92 2 83 32',BR[3],5).line('M67 32C58 2 92 2 83 32',BR[1],2.2,.9);
a.e(75,146,68,9,a.lg(7,0,143,0,[BR[2],0],[BR[3],1]));
const bell=S([[66,30],[84,30],[98,42],[112,72],[126,108],[137,128],[143,138,1],[120,147],[75,151],[30,147],[7,138,1],[13,128],[24,108],[38,72],[52,42]]);
a.p(bell,a.lg(38,30,120,150,[BR[0],0],[BR[1],.4],[BR[2],.8],[BR[3],1]));
a.clip(bell,()=>{
 a.soft(52,62,12,28,'#fff6d8',.9,15).soft(118,106,14,44,BR[3],.6,0).soft(75,144,62,8,BR[3],.6,0);
 let dl='',dd='';for(let i=0;i<34;i++){const x=R(36,116),y=R(40,146);dl+=`M${n(x-3)} ${n(y+1)}Q${n(x)} ${n(y-2.4)} ${n(x+3)} ${n(y+1)}`;dd+=`M${n(x-3)} ${n(y+1.6)}Q${n(x)} ${n(y+.4)} ${n(x+3)} ${n(y+1.6)}`}
 a.line(dd,BR[3],1.5,.6).line(dl,'#fff0c0',1.3,.7)
 a.line('M30 56Q75 64 120 56','#fff0c8',1.4,.6)});
a.line('M7 138Q75 163 143 138',BR[3],5).line('M7 136Q75 161 143 136',BR[0],1.8,.85);
const strap=S([[34,78],[75,86],[116,78],[122,96],[75,104],[28,96]]);
a.p(strap,a.lg(28,78,122,104,[LE[0],0],[LE[1],.5],[LE[2],1]));
a.clip(strap,()=>{a.soft(60,88,20,4,'#d9a070',.5,0).soft(100,100,22,4,'#1a0d05',.6,0)});
a.line('M36 83Q75 92 114 83M32 92Q75 101 118 92','#e8c48a',1.1,.8,'stroke-dasharray="3 2"');
a.p('M63 79H87V99H63Z',a.lg(63,0,87,0,[BR[0],0],[BR[1],.5],[BR[3],1]));
a.p('M67 83H83V95H67Z',LE[2]);
a.line('M75 83V95',BR[0],1.6);
a.line('M75 140V148',BR[2],3.2);
a.e(75,153,9,9,a.rg(71,149,11,[BR[0],0],[BR[1],.45],[BR[2],.8],[BR[3],1])).e(72,149,2.6,2.2,'#fff8e2',0,.9);
list.push({id:'cowbell',label:'Cowbell',finish:'foil',w:150,h:170,svg:a.out()});
}
{ // ---- vinyl: pair of brown leather walking boots, the far one behind and to the right. Five things: two boots, folded cuffs at the top, red laces crossing steel hooks down the front, thick ribbed soles, creases over the ankle. Could be mistaken for two tall shoes or two sticks: the lacing, cuffs and soles prevent it
const a=A(200,150),LB=['#d9a06a','#9a5e34','#5a3118'],FB=['#9c6440','#6a3d1e','#3e2210'];
const UP=[[58,14,1],[104,12,1],[108,40],[110,86],[116,112],[112,124],[84,126],[50,124],[20,122],[8,116],[10,108],[30,100],[48,96],[56,72],[58,40]];
const SOLE=[[8,114,1],[114,108,1],[120,128,1],[112,142,1],[84,146],[50,144],[20,142],[6,130],[8,120]];
const boot=(dx,dy,C,near)=>{
 const P=q=>q.map(p=>[p[0]+dx,p[1]+dy,p[2]]);
 const up=S(P(UP)),cuff=S(P([[56,14,1],[106,12,1],[108,32],[58,34]])),sl=S(P(SOLE));
 a.p(up,a.lg(58+dx,10+dy,116+dx,126+dy,[C[0],0],[C[1],.45],[C[2],1]));
 a.clip(up,()=>{a.soft(70+dx,70+dy,9,34,'#f7d7aa',.6,0).soft(106+dx,80+dy,10,46,C[2],.7,0).soft(40+dx,112+dy,30,8,C[2],.6,0)
  .line(S(P([[52,92],[68,84],[84,90]]),false),C[2],1.4,.5).line(S(P([[46,104],[64,98],[80,102]]),false),C[2],1.4,.5)});
 a.p(cuff,a.lg(56+dx,0,108+dx,0,[C[0],0],[C[2],1])).line(S(P([[58,34],[108,32]]),false),C[2],1.6,.8);
 if(near){
  a.line('M64 44L94 60L64 76M94 44L64 60L94 76','#b8322a',2.4,.95).line('M64 44L94 60L64 76M94 44L64 60L94 76','#f09a8a',.8,.6);
  for(const y of[44,60,76])for(const x of[64,94])a.e(x,y,2.8,2.4,a.rg(x-1,y-1,4,['#ffffff',0],['#8a949c',1]));
  a.line(S(P([[70,22],[70,40]]),false),'#2a1408',1.2,.6);
 }
 a.p(sl,a.lg(0,108+dy,0,146+dy,['#8a6e5a',0],['#5a4232',.5],['#2a1c14',1]));
 a.clip(sl,()=>{let d='';for(let i=0;i<22;i++){const x=10+i*4.6+dx;d+=`M${n(x)} ${108+dy}V${150+dy}`}a.line(d,'#8f8176',1.6,.75).line(d,'#110c0a',1,.6)});
 a.line(S(P([[10,116],[112,110]]),false),'#2a221e',1.2,.8).line(S(P([[14,112],[108,107]]),false),'#d8b89a',1.4,.7);
};
boot(76,-8,FB,0);boot(0,0,LB,1);
list.push({id:'walking-boots',label:'Mountain boots',finish:'vinyl',w:200,h:150,svg:a.out()});
}
{ // ---- vinyl: standing Saint Bernard, white with red-brown patches. Five things: a massive square head with a dark muzzle and heavy drooping lips, red-brown ears and eye patches, a deep chest in a long shaggy coat, a red-brown saddle, a small wooden barrel on a strap under the throat. Could be mistaken for a bear or a cow: the lips, the head patches and the barrel prevent it
const a=A(250,220),RB=['#c77a44','#8a4420','#4f2510'],W=['#ffffff','#efe9df','#8e9aa8'],D='#2a1a12';
const z=a.quad({x:113,base:210,h:140,len:.86,depth:.7,leg:.15,rump:.96,neck:[32,.3],neckW:[.72,.56],head:[8,.6],type:'bear',muzzle:1.1,shag:1,foot:'paw',col:W,legCol:['#f6f2ea','#d8d0c4','#8e8a84'],headCol:W,footCol:'#8a8078',
 behindHead(at){a.p(S([at(.3,.7),at(.5,.8),at(.6,.5),at(.5,0),at(.36,-.3),at(.2,-.1)]),RB[2])},
 marks(part,s,at){if(part==='head'){a.p(S([at(-.02,.5),at(.3,.7),at(.6,.6),at(.6,.2),at(.2,.3)]),RB[1]);a.soft(...at(.55,.58),8,6,D,.6)}
  if(part==='body'){const xs=s.poly.map(p=>p[0]),ys=s.poly.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);a.soft((x0+x1)/2,y0+(y1-y0)*.3,(x1-x0)*.22,(y1-y0)*.26,RB[0],.95).soft((x0+x1)/2,y0+(y1-y0)*.28,(x1-x0)*.12,(y1-y0)*.14,RB[1],.8)}}});
const ear=S([z.at(.26,.5),z.at(.5,.6),z.at(.66,.34),z.at(.64,-.04),z.at(.52,-.2),z.at(.3,-.14),z.at(.18,.2)]);a.p(ear,RB[1]);
a.eye(...z.eye,3,'#3a2012');
a.e(...z.at(.98,.02),3.2,2.4,D);
a.line(S([z.at(.92,-.06),z.at(.78,-.12)],false),'#5a3a2a',1.2,.8);
a.p(S([z.at(1,-.04),z.at(.92,-.24),z.at(.8,-.4),z.at(.66,-.34),z.at(.6,-.18),z.at(.8,-.1)]),'#3a2418');
a.line('M58 100Q76 92 96 98',RB[2],4).line('M58 100Q76 92 96 98','#9a5a2a',1.6,.8);
const bar=S([[58,110,1],[84,104],[98,116],[98,134],[84,142],[58,138,1],[50,124]]);
a.p(bar,a.lg(50,104,98,142,['#e9c48a',0],['#b8843e',.55],['#6a4418',1]));
a.clip(bar,()=>{a.line('M52 115H96M52 124H96M52 132H96','#6a4418',1.2,.7).soft(66,114,8,5,'#fff2d0',.8,0)});
a.line('M68 104V140M84 104V142','#4a4a48',3).line('M68 104V140M84 104V142','#a8a8a4',1,.7);
list.push({id:'saint-bernard',label:'Saint Bernard dog',finish:'vinyl',w:250,h:220,svg:a.out()});
}
{ // ---- vinyl: plump summer ptarmigan, standing. Five things: a round body mottled brown and black in neat chevrons, a white wing panel, a red eyebrow over the eye, feathered feet, a short dark bill. Could be mistaken for a grouse or a hen: the feathered feet, red eyebrow and white wing prevent it
const a=A(180,140),BR=['#d8c49c','#a88a5e','#5a4630'];
const b=a.bird({x:89.5,y:69.5,L:122,tilt:26,fat:.64,neck:[36,.1,.32],head:.16,bill:[.12,.06,0],billCol:['#4a4540','#1f1b19'],tail:.24,tailW:.16,legs:.3,legCol:'#d9d2c2',perch:129.5,
 col:BR,belly:['#f7f3ea','#e0d9c8','#a9a18f'],wing:['#ffffff','#f1efe8','#b9b4a8'],headCol:['#b89a6c','#8a6a44','#4e3a26'],tailCol:['#5a4630','#3a2e20','#241c14']});
// mottling: fine, faint chevrons scattered at random angles, denser toward the back and the breast, with pale flecks between them
a.clip(b.body,()=>{let d='',e='';for(let i=0;i<220;i++){const x=R(22,138),y=R(40,116),s=R(1.8,3.2),t=R(0,6.283);const p1=[x+s*Math.cos(t+Math.PI-.5),y+s*Math.sin(t+Math.PI-.5)],p2=[x+s*Math.cos(t+Math.PI+.5),y+s*Math.sin(t+Math.PI+.5)];d+=`M${n(p1[0])} ${n(p1[1])}L${n(x)} ${n(y)}L${n(p2[0])} ${n(p2[1])}`}for(let i=0;i<50;i++){const x=R(22,138),y=R(40,116);e+=`M${n(x)} ${n(y)}h${n(R(2,4))}`}a.line(d,'#5a4630',1,.38).line(e,'#f4eee0',1,.35)});
const[ex,ey]=b.eye;a.line(`M${n(ex-6)} ${n(ey-6)}Q${n(ex)} ${n(ey-11)} ${n(ex+7)} ${n(ey-5)}`,'#c8382a',3.2,.95).line(`M${n(ex-5)} ${n(ey-5)}Q${n(ex)} ${n(ey-8)} ${n(ex+5)} ${n(ey-5)}`,'#f08a70',1,.6);
a.e(ex,ey,2.4,2.4,'#120d0a').e(ex-.8,ey-.8,.8,.8,'#fff');
for(const[fx,fy]of b.feet)a.e(fx,fy+1,7,3.6,'#f2ede2').line(`M${n(fx-5)} ${n(fy+2)}l2 2M${n(fx)} ${n(fy+2)}l1 2`,'#b9b1a0',.9,.8);
list.push({id:'ptarmigan',label:'Ptarmigan',finish:'vinyl',w:180,h:140,svg:a.out()});
}
{ // ---- puffy: mountain cheese wheel with a wedge cut from the front, so its two cut faces meet in a V. Five things: a round wheel with a flat top, a rough rind down the side, a golden top with a rind ring, two pale cut faces with holes, the notch in the front. Could be mistaken for a pie or a drum: the V of cut faces and their holes prevent it
const a=A(200,130),cx=100,cy=40,cb=95,rx=92,ry=32,G0=52,G1=118;
const Pt=t=>[cx+rx*Math.cos(t*Math.PI/180),cy+ry*Math.sin(t*Math.PI/180)],Pb=t=>[cx+rx*Math.cos(t*Math.PI/180),cb+ry*Math.sin(t*Math.PI/180)];
const arc=(f,t0,t1,k)=>{const o=[];for(let i=0;i<=k;i++)o.push(f(t0+(t1-t0)*i/k));return o};
const wallL=S([...arc(Pt,G1,180,22),...arc(Pb,180,G1,22)]);
const wallR=S([...arc(Pt,0,G0,18),...arc(Pb,G0,0,18)]);
const top=S([[cx,cy,1],...arc(Pt,G1,G0+360,44).map((p,i,q)=>i===0||i===q.length-1?[...p,1]:p)]);
const faceR=S([[cx,cy,1],[...Pt(G0),1],[...Pb(G0),1],[cx,cb,1]]);
const faceL=S([[cx,cy,1],[...Pt(G1),1],[...Pb(G1),1],[cx,cb,1]]);
a.p(wallL,a.lg(8,40,60,122,['#f0c070',0],['#c58534',.5],['#7a4a1a',1])).p(wallR,a.lg(120,40,192,95,['#c58534',0],['#7a4a1a',1]));
a.clip(wallL,()=>{a.fur(wallL,50,-6,5,'#8a5a22',1,.3).fur(wallL,30,-6,5,'#f7d490',1,.35).soft(30,100,30,10,'#ffe6a8',.5,0)});
a.clip(wallR,()=>{a.fur(wallR,40,-6,5,'#8a5a22',1,.3).soft(170,110,30,8,'#4a2a0c',.5,0)});
a.p(top,a.lg(20,8,180,72,['#f8dc8a',0],['#e8ab44',.55],['#a86a1a',1]));
a.clip(top,()=>{a.e(cx,cy,rx-8,ry-4,a.lg(30,12,170,70,['#fff3c0',0],['#f6cd62',.55],['#e09a2a',1])).soft(70,32,40,6,'#fff8d8',.7,0)});
a.p(faceL,a.lg(cx,cy,118,cb,['#fff7d0',0],['#fbe9a0',.5],['#eecf6e',1]));
a.p(faceR,a.lg(cx,cy,156,cb,['#f6e6a6',0],['#e6c466',.6],['#c99a44',1]));
for(const f of[faceL,faceR]){for(let i=0;i<30;i++){const x=R(60,150),y=R(50,112);if(inPoly(f.poly,x,y)){const r=R(2,3.4);a.e(x,y,r,r*.75,'#e2b862',0,.95).e(x+.3,y+.5,r*.8,r*.5,'#fff3c8',0,.7).e(x,y-.3,r*.7,r*.45,'#b98a3a',0,.5)}}}
a.line(S([Pt(G1),Pb(G1)],false),'#b07a26',1.2,.8).line(S([Pt(G0),Pb(G0)],false),'#b07a26',1.2,.8);
list.push({id:'cheese-wheel',label:'Mountain cheese',finish:'puffy',w:200,h:130,svg:a.out()});
}
{ // ---- vinyl: red cable car cabin hanging from its carriage. Five things: a rounded red cabin with a dome roof, big windows with cream pillars, a steel arm from the carriage to the roof, two grooved wheels riding a thick cable, a dark bumper along the foot. No lettering. Could be mistaken for a bus or a lantern: the cable, wheels and arm prevent it
const a=A(200,230),RD=['#ff8f7e','#d63a2c','#9a1a16','#5a0c0c'],ST=['#9aa5b0','#5b6670','#2b3138'];
a.line('M56 12H144',ST[2],4.6).line('M56 10.5H144',ST[0],1.6,.85);
a.line('M100 40V62',ST[2],7).line('M99 40V62',ST[0],2,.9);
const wh=x=>{a.e(x,16,10,10,a.rg(x-3,12,11,[ST[0],0],[ST[1],.6],[ST[2],1])).e(x,16,4,4,ST[2]).line(`M${x-7} 16H${x+7}`,'#d5dce3',.8,.7)};
wh(86);wh(114);
a.p('M84 22H116V40H84Z',a.lg(84,0,116,0,[ST[0],0],[ST[1],.5],[ST[2],1]));
const cab=S([[8,130],[12,86],[30,68],[62,60],[100,58],[138,60],[170,68],[188,86],[192,130],[192,206],[184,222,1],[16,222,1],[8,206]]);
a.p(cab,a.lg(8,58,192,222,[RD[0],0],[RD[1],.45],[RD[2],.82],[RD[3],1]));
a.clip(cab,()=>{a.soft(40,96,14,56,'#ffd6cc',.7,0).soft(176,150,18,60,RD[3],.7,0).soft(100,206,100,14,RD[3],.6,0).soft(100,66,30,6,'#ffe2da',.6,0)});
const win=(x0,x1)=>{const w=S([[x0,92,1],[x1,92,1],[x1,152,1],[x0,152,1]]);a.p(w,a.lg(x0,92,x1,152,['#e6f4f8',0],['#8fb8c8',.5],['#2c5566',1]));a.clip(w,()=>{a.p(S([[x0+4,92],[x0+16,92],[x0+6,152],[x0-2,152]]),'#ffffff','opacity=".38"').soft(x1-8,150,16,8,'#0f2630',.5,0)});a.line(w,'#f6e9dc',3.2,.95)};
win(24,70);win(82,118);win(130,176);
a.line('M8 166H192',RD[2],3);
a.p('M14 210H186V220H14Z',a.lg(14,210,14,220,['#6a6f76',0],['#2c3138',1]));a.line('M14 212H186',ST[0],1,.6);
list.push({id:'cable-car',label:'Red cable car',finish:'vinyl',w:200,h:230,svg:a.out()});
}
module.exports=list;
