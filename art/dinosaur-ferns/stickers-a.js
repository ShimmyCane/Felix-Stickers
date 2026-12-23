// Part a of the Valley of the Dinosaurs stickers: six dinosaurs and a hatching egg.
// Look: node tools/build_set.js dinosaur-ferns look a <folder>
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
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
a.clip(nearFore,()=>{a.soft(106,124,10,20,'#dfe6cc',.5,0);scl(a,nearFore,92,112,130,164,7,K,.3)});
a.p(S([[94,164],[100,156],[124,154],[130,164],[124,170],[96,170]]),K);
const nearHind=a.limb([[210,106,40],[206,136,26],[214,160,22]]);
a.p(nearHind,a.lg(196,104,226,164,[L,0],[O,.45],[K,1]));
a.clip(nearHind,()=>{a.soft(200,112,12,20,'#dfe6cc',.5,0);scl(a,nearHind,190,100,232,164,7,K,.3)});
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
{ // ---- Brachiosaurus, side view facing left. Front legs longer than the hind legs, so the back slopes up to the shoulders; a long neck reaching steeply up to a small domed head; a short tail; soft blue-grey with a pale belly.
const a=A(240,298),O='#7d8c9c',L='#b8c6d0',K='#46536a',Bel='#e6eaea';
const tail=a.limb([[200,128,30],[220,136,20],[236,146,10]]);a.p(tail,a.lg(200,126,238,148,[L,0],[O,.6],[K,1]));
const fFore=a.limb([[120,160,22],[118,220,18],[120,280,20]]);a.p(fFore,a.lg(116,150,128,290,[O,0],[K,1]));
const fHind=a.limb([[178,168,26],[182,230,18],[186,286,18]]);a.p(fHind,a.lg(176,160,192,290,[O,0],[K,1]));
a.e(122,288,16,6,K).e(186,288,14,6,K);
const neck=a.limb([[96,120,46],[86,90,36],[74,60,28],[64,36,22]]);
a.p(neck,a.lg(60,30,120,130,[L,0],[O,.45],[K,1]));
const body=S([[84,112],[120,96],[160,104],[200,120],[222,134],[226,156],[210,172],[180,180],[140,184],[108,176],[90,160],[84,134]]);
a.p(body,a.lg(90,96,220,184,[L,0],[O,.45],[K,1]));
a.clip(body,()=>{a.soft(120,110,50,14,'#d7e0e6',.6,-10).soft(150,176,70,12,Bel,.75,-4).soft(206,140,18,26,K,.35,0);scl(a,body,84,96,226,184,10,K,.3)});
a.clip(neck,()=>{a.soft(84,96,14,30,'#d7e0e6',.5,-30).soft(104,130,18,20,K,.3,0);scl(a,neck,60,30,124,130,10,K,.3)});
const nearFore=a.limb([[104,150,30],[102,220,22],[102,276,22]]);a.p(nearFore,a.lg(90,150,116,290,[L,0],[O,.45],[K,1]));
a.clip(nearFore,()=>{a.soft(96,170,8,40,'#dfe8ee',.5,0);scl(a,nearFore,88,150,118,290,9,K,.3)});
a.p(S([[88,292],[88,282],[100,276],[120,276],[124,292],[110,294]]),K);
const nearHind=a.limb([[168,160,32],[170,224,22],[172,284,22]]);a.p(nearHind,a.lg(156,160,186,290,[L,0],[O,.45],[K,1]));
a.clip(nearHind,()=>{a.soft(160,176,8,30,'#dfe8ee',.5,0);scl(a,nearHind,152,160,186,290,9,K,.3)});
a.p(S([[160,292],[160,282],[172,276],[190,276],[194,292],[178,294]]),K);
const head=S([[22,34,1],[30,20],[46,10],[66,12],[74,22],[70,36],[52,42],[30,44]]);
a.p(head,a.lg(22,10,74,44,[L,0],[O,.5],[K,1]));
a.clip(head,()=>{a.soft(50,20,14,6,'#e5eef2',.7,-10)});
a.eye(52,26,3,'#3a4456');
a.e(30,30,1.6,1.2,K,-10,.9);
list.push({id:'brachiosaurus',label:'Brachiosaurus',finish:'vinyl',w:240,h:298,svg:a.out()});
}
{ // ---- Stegosaurus, side view facing left. Small low head, high arched back with seventeen leaf-shaped plates in two staggered rows, four tail spikes, hind legs longer than the front. Rust-brown plates on a mossy green body.
const a=A(270,174),O='#6f8a6a',L='#a9bf9c',K='#2d3a2c',P='#c0703a',PL='#e6a466',PD='#6b3a20',SP='#efe2bc';
// backline height at x, by interpolation over the top of the back
const bx=[[66,84],[90,70],[120,52],[156,48],[186,56],[212,78]];
const yb=x=>{for(let i=0;i<bx.length-1;i++){const[x0,y0]=bx[i],[x1,y1]=bx[i+1];if(x>=x0&&x<=x1)return y0+(y1-y0)*(x-x0)/(x1-x0)}return x<bx[0][0]?bx[0][1]:bx[5][1]};
const tail=a.limb([[210,112,30],[236,122,18],[256,128,8]]);a.p(tail,a.lg(206,108,260,130,[L,0],[O,.6],[K,1]));
for(const x of[222,232,242,250]){const y=122+(x-226)*.12;a.p(S([[x,y-12,1],[x+12,y-6,1],[x+2,y+4]]),SP).line(`M${x+1} ${y-8}L${x+8} ${y-5}`,PD,.8,.6)}
const fFore=a.limb([[92,124,22],[90,146,16],[88,162,14]]);a.p(fFore,a.lg(84,122,100,164,[O,0],[K,1]));
const fHind=a.limb([[186,120,28],[184,144,18],[188,162,14]]);a.p(fHind,a.lg(180,118,194,164,[O,0],[K,1]));
a.e(90,166,10,5,K).e(188,164,10,5,K);
const body=S([[46,96],[64,82],[90,70],[120,52],[156,48],[186,56],[212,78],[226,100],[222,118],[196,126],[160,132],[120,134],[90,134],[66,126],[52,114]]);
a.p(body,a.lg(60,50,220,134,[L,0],[O,.45],[K,1]));
a.clip(body,()=>{a.soft(120,60,50,10,'#d8e6c8',.5,-6).soft(120,130,60,10,K,.5,0).soft(40,100,14,20,'#c9d9b4',.45,0);scl(a,body,50,50,224,134,9,K,.3)});
const nearFore=a.limb([[78,126,26],[76,146,18],[74,162,16]]);a.p(nearFore,a.lg(66,124,88,166,[L,0],[O,.45],[K,1]));
a.clip(nearFore,()=>{scl(a,nearFore,62,124,92,166,7,K,.3)});
a.p(S([[64,164],[70,157],[86,156],[90,164],[84,169],[64,169]]),K);
const nearHind=a.limb([[196,118,36],[190,140,24],[196,162,18]]);a.p(nearHind,a.lg(180,116,212,166,[L,0],[O,.45],[K,1]));
a.clip(nearHind,()=>{a.soft(190,124,10,20,'#d8e6c8',.5,0);scl(a,nearHind,178,116,214,166,7,K,.3)});
a.p(S([[190,162],[198,158],[214,162],[216,168],[196,169],[186,168]]),K);
const head=S([[10,100,1],[16,90],[34,84],[52,86],[60,98],[56,110],[38,114],[18,112]]);
a.p(head,a.lg(10,84,60,114,[L,0],[O,.5],[K,1]));
a.eye(30,96,2.8,'#c9a24a');
// plates: alternating heights, staggered on the midline of the back
for(let i=0;i<17;i++){const x=84+i*8.2,base=yb(x)+4,h=i%2?25:34,sh=i%2?-3:2,pl=S([[x-9,base],[x-7,base-h*.5],[x-1,base-h+sh],[x+6,base-h*.6],[x+9,base]]);
 a.p(pl,a.lg(x-9,base-h,x+9,base,[PL,0],[P,.5],[PD,1])).line(S([[x-1,base-h+sh+2],[x-2,base-2]],false),PD,1.2,.7)}
list.push({id:'stegosaurus',label:'Stegosaurus',finish:'vinyl',w:270,h:174,svg:a.out()});
}
{ // ---- Pteranodon, gliding, seen from below and to the side. Toothless pointed beak, a long swept-back crest, a small body with tucked feet, and one very long wing finger from a wrist holding a wide membrane. Warm brown body, pale membrane with darker veins.
const a=A(298,144),O='#9a7a5a',L='#c9ad84',K='#4a3626',M='#d9c7a4',MD='#b49d74',CR='#c49a4a',SP='#efe2bc';
// far wing, lower and darker, only its trailing strip shows
const far=S([[120,92],[160,100],[206,110],[248,120],[276,128],[284,132,1],[260,130],[222,118],[186,108],[150,100],[128,96]]);
a.p(far,a.lg(120,92,284,132,[MD,0],[K,.6],['#8c7458',1]),'opacity=".85"');
a.line('M150 100L276 128',K,1,.5);
// tucked feet
const leg=a.limb([[100,96,5],[94,108,4],[90,116,3]]);a.p(leg,a.lg(88,96,102,118,[L,0],[K,1]));
a.p(S([[92,118,1],[84,118],[86,113],[94,114]]),K);
// near wing: leading edge to the wrist, one long finger out to the tip, trailing edge scalloped back to the body
const wing=S([[108,70],[128,58],[150,46,1],[190,30],[236,16],[288,6,1],[270,30],[258,46,1],[246,62],[226,76],[200,86],[170,92],[146,92],[126,88],[114,82]]);
a.p(wing,a.lg(110,20,290,100,[M,0],[MD,.55],['#a8906a',1]));
a.clip(wing,()=>{for(let i=0;i<9;i++){const t=i/9;a.line(`M${n(130+t*60)} ${n(66-t*6)}Q${n(170+t*60)} ${n(74+t*10)} ${n(220+t*70)} ${n(46-t*36)}`,MD,.9,.55)}a.soft(180,72,50,9,'#f6eedb',.55,-14);a.soft(120,70,20,10,K,.25,0)});
a.line('M150 46Q200 32 288 6',K,2.2,.9);
a.line('M150 46Q200 32 288 6',L,.9,.7);
// body
const body=S([[74,70],[92,62],[112,64],[126,74],[132,88],[122,98],[100,100],[82,96],[72,84]]);
a.p(body,a.lg(70,60,134,100,[L,0],[O,.5],[K,1]));
a.clip(body,()=>{a.soft(94,68,22,8,'#e6d5b5',.5,0).soft(110,94,18,6,K,.35,0)});
// head with long toothless beak
const head=S([[48,70],[58,60],[76,56],[88,62],[90,72],[80,80],[60,80]]);
a.p(head,a.lg(48,56,90,80,[L,0],[O,.6],[K,1]));
const beak=S([[64,68],[30,68],[8,76,1],[30,80],[64,78]]);
a.p(beak,a.lg(8,68,64,78,[SP,0],['#b89452',1]));
a.line('M14 75Q36 72 62 74',K,1,.8);
// swept-back crest
const crest=S([[82,58],[104,46],[132,34],[158,28,1],[136,38],[110,50],[88,64]]);
a.p(crest,a.lg(82,28,158,64,[CR,0],['#8c6a2a',1]));
a.eye(68,66,2.8,'#c99a3a');
list.push({id:'pteranodon',label:'Pteranodon',finish:'foil',w:298,h:144,svg:a.out()});
}
{ // ---- Hatching dinosaur egg. Speckled cream shell, the top broken open, a small green hatchling's head looking out with a snout, two little head bumps and big eyes, one clawed hand resting on the rim.
const a=A(124,154),C=['#f7edd3','#e6d4ad','#b89a6a'],SK='#8f7a52',HG=['#b6d68a','#7fa85a','#3e5e30'];
const egg=S([[62,6],[98,14],[116,48],[120,96],[108,134],[84,150],[40,150],[16,134],[6,96],[10,48],[28,14]]);
a.p(egg,a.lg(10,6,116,150,[C[0],0],[C[1],.55],[C[2],1]));
a.clip(egg,()=>{a.soft(50,70,22,30,'#fffaf0',.7,0).soft(100,120,14,24,C[2],.5,0);for(let i=0;i<60;i++){const x=R(14,112),y=R(16,148);a.e(x,y,R(1,2),R(1,1.6),SK,0,R(.35,.7))}});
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
