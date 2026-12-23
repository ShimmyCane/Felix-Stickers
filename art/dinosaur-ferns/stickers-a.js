// Part a of the Valley of the Dinosaurs stickers: six dinosaurs and a hatching egg.
// Look: node tools/build_set.js dinosaur-ferns look a <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
// scale or plate texture: small arcs on a staggered grid, clipped to a shape
const scl=(a,shape,x0,y0,x1,y1,st0,col,op)=>{const st=st0*2.6;let d='';for(let y=y0,r=0;y<y1;y+=st,r++)for(let x=x0+(r%2)*st/2;x<x1;x+=st)d+=`M${n(x-st*.4)} ${n(y)}q${n(st*.4)} ${n(st*.55)} ${n(st*.8)} 0`;a.clip(shape,()=>a.line(d,col,1,op));};
{ // ---- Tyrannosaurus rex, side view facing left. Two big hind legs, head about a third of the body length, tiny two-fingered arms held at the chest, closed mouth with teeth tips showing, tail straight out as a balance.
const a=A(290,202),O='#6b5a33',L='#a8905a',K='#2e2619',K2='#4b4128',Bel='#cfbf93';
const tail=a.limb([[186,104,46],[220,114,34],[250,126,22],[270,137,12],[282,142,6]]);
a.p(tail,a.lg(180,96,290,150,[L,0],[O,.5],[K2,1]));
a.clip(tail,()=>{for(const x of[206,230,252,270])a.line(`M${x} 88Q${x+7} 118 ${x+3} 160`,K,6,.45)});
const farLeg=a.limb([[178,112,40],[160,146,26],[164,170,20],[176,186,14],[170,194,12]]);
a.p(farLeg,a.lg(150,110,190,196,[O,0],[K2,.7],[K,1]));
a.p(S([[186,182,1],[196,190],[190,196],[152,196],[146,192,1],[160,190],[172,188]]),K);
const body=S([[6,74,1],[14,58],[34,42],[60,30],[84,22],[104,24],[118,38],[126,56],[146,66],[176,68],[200,78],[212,98],[210,124],[196,144],[170,154],[140,156],[118,150],[106,136],[102,118],[94,104],[70,92],[44,89],[22,86],[10,82]]);
a.p(body,a.lg(40,20,170,156,[L,0],[O,.45],[K2,1]));
a.clip(body,()=>{
 a.soft(70,40,30,14,'#d8c89a',.55,-20).soft(150,124,60,14,Bel,.7,4).soft(120,140,40,10,Bel,.6,0).soft(190,100,20,40,K,.3,10);
 for(const[x,y]of[[134,62],[160,66],[186,74]])a.line(`M${x} ${y}q-7 14-3 30`,K,6,.5);
 a.line('M40 46Q80 26 110 30','#e4d6a8',2,.5);
 scl(a,body,20,20,210,156,9,K,.35);
});
const nearLeg=a.limb([[196,104,40],[178,140,28],[172,164,18],[186,182,14],[180,192,12]]);
a.p(nearLeg,a.lg(160,100,200,196,[L,0],[O,.45],[K2,1]));
a.clip(nearLeg,()=>{a.soft(186,116,14,22,'#d8c48c',.5,8);scl(a,nearLeg,150,100,210,196,8,K,.3)});
a.p(S([[190,184,1],[200,188],[198,196],[154,197,1],[148,192,1],[162,190],[178,188]]),K);
for(const x of[150,158,166])a.line(`M${x} 197l-3 3`,'#e9e0c8',1.4,.9);
const arm=a.limb([[104,124,7],[96,130,6],[90,134,4]]);a.p(arm,a.lg(88,120,108,136,[L,0],[K2,1]));
a.line('M90 134l-5 4M90 134l-2 5',K,2,.9);
const jaw=S([[12,84],[40,90],[70,98],[96,108],[102,118],[92,118],[68,106],[40,100],[18,94]]);
a.p(jaw,a.lg(20,88,100,118,[Bel,0],[L,1]));
a.line('M14 88Q50 96 100 110',K,1.8,.9);
for(const x of[24,38,52,66,80])a.p(S([[x,91,1],[x+3,99,1],[x+5,92,1]]),'#f6f0df');
a.line('M58 46Q72 40 90 44',K,4,.8);
a.eye(76,52,4,'#c99a3a');
a.e(12,64,2.2,1.4,K,-10,.9);
list.push({id:'trex',label:'Tyrannosaurus rex',finish:'vinyl',w:290,h:202,svg:a.out()});
}
{ // ---- Triceratops, side view facing left. Stout legs, heavy barrel body, a big head with a solid bony frill rising back over the neck, two long brow horns, a short nose horn and a parrot beak. Grey-green with a pale belly.
const a=A(280,174),O='#6f7c63',L='#aab59b',K='#33402e',Bel='#cfd2bb',HN='#efe6cc';
const tail=a.limb([[224,84,26],[250,96,16],[268,110,9],[276,118,4]]);
a.p(tail,a.lg(220,80,278,120,[L,0],[O,.5],[K,1]));
const fFore=a.limb([[134,116,22],[136,142,16],[138,160,18]]);a.p(fFore,a.lg(130,114,142,164,[O,0],[K,1]));
const fHind=a.limb([[190,110,30],[184,140,20],[190,160,18]]);a.p(fHind,a.lg(180,110,196,162,[O,0],[K,1]));
a.e(140,164,12,6,K).e(196,162,12,6,K);
const frill=S([[70,60],[80,40],[100,22],[122,12],[142,10],[156,20],[158,38],[150,52],[126,62],[100,74]]);
const frillF=furry(frill,7,3,.3);
a.p(frillF,a.lg(80,10,150,60,[L,0],[O,.6],[K,1]));
a.clip(frill,()=>{a.soft(110,30,26,12,'#dfe6cc',.5,-20).line('M96 56Q118 40 150 30',K,2.4,.6).line('M104 64Q124 50 150 44',K,1.6,.5);scl(a,frill,70,10,160,74,7,K,.35)});
a.line(frillF,K,1.6,.8);
const body=S([[76,80],[96,66],[130,62],[170,60],[206,62],[232,72],[238,92],[230,112],[214,126],[180,132],[140,134],[110,130],[88,118],[78,102]]);
a.p(body,a.lg(90,60,220,134,[L,0],[O,.45],[K,1]));
a.clip(body,()=>{a.soft(120,72,50,14,'#dfe6cc',.55,-6).soft(160,126,60,12,Bel,.7,-4).soft(226,96,10,24,K,.5,0);scl(a,body,80,60,236,134,8,K,.35);a.line('M120 70Q170 66 226 84',K,2,.35)});
const nearFore=a.limb([[112,116,30],[108,140,24],[110,160,22]]);
a.p(nearFore,a.lg(96,112,126,164,[L,0],[O,.45],[K,1]));
a.clip(nearFore,()=>{a.soft(106,124,10,20,'#dfe6cc',.5,0)});
a.p(S([[94,164],[100,156],[124,154],[130,164],[124,170],[96,170]]),K);
const nearHind=a.limb([[210,106,40],[206,136,26],[214,160,22]]);
a.p(nearHind,a.lg(196,104,226,164,[L,0],[O,.45],[K,1]));
a.clip(nearHind,()=>{a.soft(200,112,12,20,'#dfe6cc',.5,0)});
a.p(S([[204,160],[214,156],[232,160],[234,168],[212,170],[200,168]]),K);
const head=S([[8,78,1],[18,60],[40,52],[64,50],[84,58],[96,72],[98,92],[90,108],[72,116],[48,116],[24,108],[10,96]]);
a.p(head,a.lg(20,50,90,116,[L,0],[O,.55],[K,1]));
a.clip(head,()=>{a.soft(56,74,22,12,'#dfe6cc',.5,0);scl(a,head,8,50,100,116,7,K,.3)});
const horn=a.limb([[64,58,12],[46,44,8],[30,36,2]]);a.p(horn,a.lg(30,36,70,60,[HN,0],['#c9bc98',.6],['#8f8466',1]));
const nose=a.limb([[14,88,9],[8,80,3],[6,74,1]]);a.p(nose,a.lg(6,74,14,88,[HN,0],['#8f8466',1]));
a.p(S([[8,88,1],[4,92],[6,102],[16,104],[20,96]]),K);
a.line('M20 96Q52 102 90 104',K,1.8,.9);
a.eye(42,76,3.6,'#c2a13a');
a.line('M30 70Q40 64 52 66',K,3,.8);
list.push({id:'triceratops',label:'Triceratops',finish:'vinyl',w:280,h:174,svg:a.out()});
}
{ // ---- brachiosaurus: checked: front legs longer than the hind, so the back slopes down to a short tail; very long upright neck; small head with a domed crest over the eye. Not a giraffe: thick neck base, column legs
const a=A(240,298),B=['#b9cddb','#6f8ca3','#30475c'],K=['#6f879a','#4a6276','#22323f'];
const leg=(p,c,x,y)=>{a.form(p,c,{k:.3});let d='';for(let i=0;i<3;i++)d+=`M${x+i*11} ${y}q4-9 8 0`;a.line(d,c===B?'#e8eef0':'#93a5b2',2.500,.9)};
leg([[72,170],[106,170],[106,214],[98,246],[102,280],[104,288],[66,290],[66,282],[72,246],[66,212]],K,70,288);leg([[170,186],[202,190],[206,216],[196,246],[202,280],[204,288],[168,290],[168,282],[172,248],[166,218]],K,171,288);
const b=S([[40,44],[52,36],[64,46],[74,76],[88,108],[110,128],[142,138],[174,152],[202,174],[222,202],[235,232,1],[214,222],[200,216],[182,220],[150,228],[116,226],[92,214],[76,192],[66,158],[56,122],[46,88],[38,62]]);
a.form(b,B,{k:.32,marks(){a.soft(120,214,60,18,'#dfe7e6',.7);for(const[x,y,w]of[[70,82,9],[88,120,12],[112,142,14],[142,152,14],[170,168,13],[196,188,10],[100,168,11],[132,180,13]])a.soft(x,y,w,w*.8,'#4a6c86',.6);let s='';for(let i=0;i<70;i++){const x=R(44,226),y=R(50,222);if(inPoly(b.poly,x,y))s+=`M${n(x)} ${n(y)}q2.500 2.500 5 0`}a.line(s,'#30475c',1.200,.45);a.line('M54 74q10 4 18-2M58 92q12 4 20-3M64 112q12 5 24-4M72 132q12 5 26-6','#30475c',1.500,.4)}});
leg([[80,160],[120,156],[130,190],[122,222],[116,252],[122,284],[124,292],[80,294],[80,286],[86,252],[82,222],[74,190]],B,85,292);leg([[146,168],[186,168],[202,196],[196,228],[184,256],[190,284],[192,292],[148,294],[148,286],[154,256],[148,228],[138,196]],B,153,292);
const h=S([[8,44],[10,34],[22,28],[32,24],[36,12],[48,8],[58,16],[64,30],[62,44],[50,52],[34,53],[16,52]]);a.form(h,B,{k:.3,marks(){a.soft(16,46,14,6,'#dfe7e6',.6)}});a.line(S([[10,46],[24,45],[40,42]],false),'#22323f',1.700,.8);a.e(20,33,2.200,1.400,'#22323f',-20);a.soft(43,31,8,6,'#30475c',.5);a.eye(43,31,3.700,'#b07a28');a.line('M36 26q7-4 14 0','#30475c',1.600,.8);
list.push({id:'brachiosaurus',label:'Brachiosaurus',finish:'vinyl',w:240,h:298,svg:a.out()});
}
{ // ---- stegosaurus: checked: tiny low head, back arching high over the hips, seventeen kite-shaped plates in two staggered rows largest over the hips, four tail spikes, hind legs twice the length of the front
const a=A(270,174),G=['#b4d08c','#6c9458','#2c4a30'],K=G.map(v=>mix(v,'#1c2c1c',.35));
const back=[[36,102],[54,88],[76,72],[102,58],[130,51],[158,55],[184,70],[206,86],[228,96],[246,99]],bp=S(back,false).poly;
const pl=(t,o,far)=>{const i=Math.min(bp.length-2,Math.round(t*(bp.length-1))),[x,y]=bp[i],[u,v]=bp[Math.min(i+4,bp.length-1)],[u0,v0]=bp[Math.max(0,i-4)],g=Math.atan2(v-v0,u-u0),z=9+33*Math.pow(Math.sin(Math.min(1,t*1.06)*3.14),1.15),T=(p,q,k)=>{const X=x+Math.cos(g)*p*z+Math.sin(g)*q*z,Y=y+4+Math.sin(g)*p*z-Math.cos(g)*q*z;return k?[X,Y,1]:[X,Y]};
 const s=S([T(-.2,-.1),T(-.44,.45),T(-.3,.82),T(.06,1.18,1),T(.38,.8),T(.46,.42),T(.22,-.1)]);a.form(s,far?['#c8733f','#8f4522','#4a1e0e']:['#ffbf78','#e07b38','#87391a'],{k:.24});const e=T(.03,.95);let d='';for(const p of[-.22,0,.22]){const f=T(p*.6,.05),h=T(p,.72);d+=`M${n(f[0])} ${n(f[1])}L${n(h[0])} ${n(h[1])}`}a.line(d,'#87391a',1.100,.5)};
for(let i=0;i<8;i++)pl(.13+i*.107,0,1);
const leg=(p,c)=>a.form(p,c,{k:.28});
leg([[74,108],[96,108],[94,132],[90,150],[94,166],[66,167],[64,160],[72,148]],K);leg([[136,96],[164,96],[170,122],[158,142],[160,166],[130,167],[128,160],[138,144],[132,120]],K);
for(const p of[[[240,102,7],[250,86,5],[262,70,1.500]],[[228,100,7],[236,82,5],[246,64,1.500]]])a.form(a.limb(p),['#fffbe8','#e6d9b0','#9c8a58'],{k:.5});
const b=S([[34,106],[42,98],[56,86],[76,71],[102,57],[130,50],[158,54],[184,69],[206,85],[230,96],[262,100,1],[238,111],[208,114],[188,124],[160,134],[124,138],[92,134],[68,126],[48,122],[36,116]]);
a.form(b,G,{k:.34,marks(){a.soft(110,136,80,14,'#e6ecc0',.75);let s='';for(let i=0;i<90;i++){const x=R(44,240),y=R(56,132);if(inPoly(b.poly,x,y))s+=`M${n(x)} ${n(y)}q2.500 2.500 5 0`}a.line(s,'#2c4a30',1.200,.45);for(const[x,y]of[[96,82],[122,76],[150,80],[174,92],[134,100],[104,104]])a.soft(x,y,13,9,'#4a7342',.6)}});
for(let i=0;i<9;i++)pl(.08+i*.107,0);
leg([[92,104],[114,104],[118,126],[110,146],[114,167],[84,168],[82,161],[92,148],[88,126]],G);leg([[156,82],[186,80],[202,100],[198,126],[184,142],[188,166],[152,168],[150,161],[164,146],[154,126],[148,104]],G);
a.line('M88 168v-6M96 168v-7M105 168v-6M156 168v-6M165 168v-7M175 167v-6','#22361f',2.600,.6);
for(const p of[[[246,103,7],[256,112,5],[266,126,1.500]],[[232,106,7],[240,118,5],[248,134,1.500]]])a.form(a.limb(p),['#fffbe8','#e6d9b0','#9c8a58'],{k:.5});
const h=S([[5,118],[9,109],[22,101],[36,97],[48,102],[50,114],[40,122],[24,125],[10,125]]);a.form(h,G,{k:.3,marks(){a.p([[0,104],[12,104],[15,116],[12,130],[0,130]],'#5a5b3c')}});a.line(S([[7,119],[20,118],[34,115]],false),'#22361f',1.700,.8);a.e(13,110,1.500,1,'#22361f');a.eye(31,107,3,'#a8741e');
list.push({id:'stegosaurus',label:'Stegosaurus',finish:'vinyl',w:270,h:174,svg:a.out()});
}
{ // ---- pteranodon gliding, seen from just above: checked: both wings spread, skin stretched from one long finger to the ankle, three small claws at the bend, long toothless beak with a backward crest, tiny tail. Not a bird: no feathers
const a=A(298,144),M=['#ecd0a0','#c39158','#714722'],B=['#d9a878','#97653c','#4d2d16'];
const wing=g=>{const X=x=>149+g*(149-x);const s=S([[X(146),62],[X(120),48],[X(92),32],[X(62),38],[X(30),50],[X(6),72,1],[X(40),70],[X(72),76],[X(100),90],[X(122),108],[X(138),126],[X(147),120]]);a.form(s,M,{k:.3,marks(){let d='';for(const[u,v]of[[34,66],[62,72],[88,82],[108,96],[126,112]])d+=`M${X(98)} 38Q${X((98+u)/2+6)} ${(38+v)/2-8} ${X(u)} ${v}`;a.line(d,'#8a5a2e',1.500,.5);a.soft(X(80),52,40,10,'#fff0cc',.5,g*-12)}});
 a.form(a.limb([[X(142),64,11],[X(116),50,9],[X(92),34,8],[X(56),42,5],[X(8),71,1.500]]),B,{k:.5});a.line(`M${X(94)} 32l${g*4} -9M${X(89)} 32l${g*8} -7M${X(98)} 34l${g*-1} -10`,'#4d2d16',2.600)};
wing(1);wing(-1);
for(const g of[-1,1]){a.limb([[149+g*6,104,6],[149+g*11,122,4],[149+g*15,136,3]],'#97653c');a.line(`M${149+g*15} 134l${g*3} 6M${149+g*15} 134l${-g*2} 6`,'#4d2d16',2)}
const b=S([[149,42],[161,52],[166,72],[162,96],[154,116],[149,130,1],[144,116],[136,96],[132,72],[137,52]]);a.form(furry(b,4,1.200,.5),B,{k:.34,marks(){a.fur(b,30,90,7,'#4d2d16',1,.5,{gap:6});a.soft(144,66,8,20,'#f3d2a4',.6)}});
a.form(a.limb([[150,62,17],[148,48,14],[146,34,13]]),B,{k:.35});
a.form([[142,20],[158,14],[182,8],[212,5,1],[186,20],[164,32],[150,36]],['#ff9d5c','#d95f2a','#7a2c10'],{k:.3});
const h=S([[62,37,1],[96,27],[122,19],[140,14],[155,18],[160,28],[152,38],[138,43],[118,41],[92,40]]);a.form(h,['#fff0c8','#e3b468','#8f5f28'],{k:.3,marks(){a.p([[132,6],[170,6],[170,50],[134,50],[126,28]],'#b57a48','opacity=".7"')}});a.line(S([[66,37],[100,34],[132,33]],false),'#5a3416',1.600,.8);a.eye(141,25,3.200,'#c98a2a');
list.push({id:'pteranodon',label:'Pteranodon',finish:'foil',w:298,h:144,svg:a.out()});
}
{ // ---- Hatching dinosaur egg. Speckled cream shell, the top broken open, a small green hatchling's head looking out with a snout, two little head bumps and big eyes, one clawed hand resting on the rim.
const a=A(124,154),C=['#f7edd3','#e6d4ad','#b89a6a'],SK='#8f7a52',HG=['#b6d68a','#7fa85a','#3e5e30'];
const egg=S([[62,6],[98,14],[116,48],[120,96],[108,134],[84,150],[40,150],[16,134],[6,96],[10,48],[28,14]]);
a.p(egg,a.lg(10,6,116,150,[C[0],0],[C[1],.55],[C[2],1]));
a.clip(egg,()=>{a.soft(50,70,22,30,'#fffaf0',.7,0).soft(100,120,14,24,C[2],.5,0);for(let i=0;i<40;i++){const x=R(14,112),y=R(16,148);a.e(x,y,R(1,2),R(1,1.6),SK,0,R(.35,.7))}});
// broken shell cap at the top right, lifted away
const cap=S([[92,12],[112,40],[104,30],[98,20]]);a.p(cap,C[1]).line('M96 16L108 34',C[2],1,.8);
// hatchling head in the opening, snout to the left
const hd=S([[28,46],[30,30],[42,18],[60,14],[78,18],[90,30],[94,46],[84,58],[60,62],[38,60]]);
a.p(hd,a.lg(30,14,92,60,[HG[0],0],[HG[1],.6],[HG[2],1]));
const bump=S([[52,15,1],[56,6],[62,15]]);a.p(bump,HG[1]).line('M54 14L56 9',HG[2],1,.8);
const bump2=S([[66,17,1],[72,8],[76,18]]);a.p(bump2,HG[1]).line('M68 16L71 11',HG[2],1,.8);
a.clip(hd,()=>{a.soft(58,24,14,6,'#e4f3c4',.6,-10);scl(a,hd,28,12,94,62,6,HG[2],.3)});
a.eye(64,36,6.4,'#3a2a1a');a.e(61,32.5,2.2,2.2,'#fff');
a.line('M40 46Q36 54 44 56',HG[2],1.4,.8);
// clawed hand on the rim
const hand=S([[24,60],[30,52],[38,52],[40,60],[36,68],[26,70]]);
a.p(hand,a.lg(24,52,40,70,[HG[0],0],[HG[1],1]));
a.line('M26 68L18 74M32 70L28 79M38 68L38 77',HG[2],2,.9);
// crack along the rim
a.line('M16 62L30 58L42 64L54 60L66 64L80 58L92 62L104 56',C[2],1.8,.8);
list.push({id:'dino-egg',label:'Hatching dinosaur egg',finish:'puffy',w:124,h:154,svg:a.out()});
}
module.exports=list;
