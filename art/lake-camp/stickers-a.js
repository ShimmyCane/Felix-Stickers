const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
const P=q=>S(q.map(p=>[...p,1]));
// TENT. (a) ridge along the top from gable to gable; triangular front gable; low side wall under the roof slope; upright pole at each end carries the ridge; guy ropes run from ridge ends and eaves to pegs.
// (b) a house roof or a paper pyramid. (c) sagging canvas edges, tied-back flaps, pole tips, ropes and pegs.
{ const a=A(280,200),C=['#f0b65a','#cf8b32','#8f5a22','#5c3815'];
const rope=(x1,y1,x2,y2)=>{a.line(`M${x1} ${y1}L${x2} ${y2}`,'#7d6a48',3.4).line(`M${x1} ${y1}L${x2} ${y2}`,'#eadbb2',1.6)};
const peg=(x,y,d)=>{a.line(`M${x-d*4} ${y-9}L${x+d*2} ${y+3}`,'#5a3c24',5).line(`M${x-d*5} ${y-9}L${x-d*2} ${y-3}`,'#b98d5c',2)};
rope(235,30,272,180);peg(272,182,1);rope(93,14,10,184);peg(10,186,-1);
a.line('M94 30V12M234 46V30','#5b4029',6).line('M93 28V13M233 44V31','#b48a5e',2);
const side=S([[94,22,1],[130,30],[166,35],[200,36],[236,38,1],[250,88],[262,134,1],[268,174,1],[224,182],[172,190,1],[160,142,1],[128,82]]);
a.p(side,a.lg(150,24,200,190,[C[0],0],[C[1],.5],[C[2],1]));
a.clip(side,()=>{a.p(P([[160,142],[262,134],[272,184],[172,196]]),a.lg(0,134,0,190,[C[2],0],[C[1],.3],[C[2],1]));
 a.line('M160 142Q212 143 262 134','#f7cd7e',2.4,.9).line('M161 146Q212 147 263 138',C[3],2,.6).line('M128 28Q156 90 196 140M183 36Q205 90 232 137',C[3],1.6,.55).line('M131 29Q159 90 199 140M186 37Q208 90 235 136','#ffd896',1.2,.65);
 a.soft(175,88,13,58,C[3],.3,-32).soft(214,88,11,54,'#ffd58a',.45,-24).soft(238,110,9,36,C[3],.3,-18).soft(185,185,70,8,C[3],.5,-5);
 a.line('M180 60l14 30M224 70l9 28M150 62l10 20',C[3],3,.3)});
const front=S([[94,22,1],[74,72],[56,124],[40,174,1],[62,178],[94,186],[134,183],[172,190,1],[150,130],[122,76]]);
a.p(front,a.lg(30,60,160,190,[C[0],0],[C[1],.6],[C[2],1]));
const door=S([[94,34,1],[74,92],[70,140],[60,178,1],[94,183],[142,183,1],[130,136],[112,88]]);
a.p(door,a.rg(100,156,110,['#ffe9a6',0],['#f7ae45',.35],['#a2501f',.75],['#4b2414',1]));
a.clip(door,()=>{a.line('M94 34V150','#6a3818',3,.8).p(S([[56,170],[76,160],[112,162],[132,172],[134,186],[52,186]]),'#9c3f2c').line('M62 171Q92 163 126 173','#e8955c',2,.8).e(100,148,9,11,'#fff3bf').soft(100,148,30,30,'#ffe28a',.9).p(P([[93,139],[107,139],[104,134],[96,134]]),'#5b3b22').line('M93 160H108','#5b3b22',4)});
for(const k of[0,1]){const f=k?S([[94,30,1],[114,80],[128,118],[142,126],[139,136],[146,160],[156,184,1],[140,183],[130,150],[124,132],[114,108],[102,70]]):S([[94,30,1],[86,72],[78,108],[72,128],[68,140],[62,162],[52,178,1],[42,168],[54,134],[62,126],[76,86]]);
 a.p(f,a.lg(k?100:40,40,k?155:90,180,['#f9c870',0],['#d9963a',.55],['#9a6226',1])).line(f,C[3],1.3,.7);a.clip(f,()=>a.line(k?'M100 44Q120 100 134 128Q136 150 150 182':'M88 44Q76 100 65 132Q60 155 49 174','#8a521c',2,.6));
 const x=k?133:65,y=k?129:131;a.line(`M${x-8} ${y-4}L${x+8} ${y+4}`,'#5c3a20',4.5).line(`M${x} ${y}q${k?6:-6} 8 ${k?4:-4} 16`,'#6b4a2a',2.4)}
a.line('M94 22L74 72L56 124L40 174','#ffe1a0',3,.9).line('M94 22L122 76L150 130L172 190',C[3],2.4,.8).line('M94 22Q166 36 236 38','#ffdc94',3.4).line('M95 25Q166 39 235 41',C[3],1.4,.6);
rope(161,142,190,192);peg(190,190,1);
a.e(94,13,4,3,'#3f2c1c').e(234,31,4,3,'#3f2c1c');
list.push({id:'tent',label:'Canvas tent',finish:'vinyl',w:280,h:200,svg:a.out()});
}
// CANOE. (a) both ends curve up alike to stems; symmetrical hull; wooden gunwales run stem to stem; thin ribs and thwarts inside; single-bladed paddle with a T grip.
// (b) a rowing boat, banana or shoe. (c) high recurved pointed ends, wooden rail and ribs, the paddle.
{ const a=A(330,110);
const inside=S([[18,22],[50,42],[100,44],[165,43],[230,44],[280,42],[312,22],[296,52],[240,66],[165,68],[90,66],[34,52]]);
a.p(inside,a.lg(0,36,0,68,['#c48a50',0],['#8b5a30',.6],['#543318',1]));
a.clip(inside,()=>{let d='',l='';for(let x=44;x<300;x+=17){d+=`M${x} 36Q${x+3} 56 ${x-1} 70`;l+=`M${x+3} 36Q${x+6} 56 ${x+2} 70`}a.line(d,'#e0ab6c',5,.9).line(l,'#43240f',2,.8)});
a.line('M16 20Q40 42 90 43Q165 40 240 43Q290 42 314 20','#6d4320',5).line('M20 22Q46 39 92 40Q165 37 238 40Q284 39 310 22','#e3b273',2);
a.line('M112 42l-6 14M224 42l6 14','#d9a468',6);
const hull=S([[6,9,1],[20,17],[36,38],[62,52],[110,57],[165,58],[220,57],[268,52],[294,38],[310,17],[324,9,1],[322,38],[310,66],[288,86],[246,99],[165,104],[84,99],[42,86],[20,66],[8,38]]);
a.p(hull,a.lg(0,40,0,104,['#e8503c',0],['#c52e24',.4],['#8d1c1a',.78],['#4f1012',1]));
a.clip(hull,()=>{a.soft(110,66,110,8,'#ffab8c',.9,1).soft(80,64,45,4,'#fff0e6',.8,2).soft(285,75,35,30,'#5c0f12',.6).soft(165,104,150,12,'#3a0a0c',.6);
 a.line('M14 56Q60 87 165 90T316 56','#6e1416',1.8,.7).line('M14 53Q60 84 165 87T316 53','#f37a62',1.2,.7)});
const g='M6 9Q22 18 36 39Q56 56 110 58Q165 60 220 58Q274 56 294 39Q308 18 324 9';
a.line(g,'#5a3316',8).line(g,'#c98e4e',5).line('M10 10Q24 20 37 37Q58 53 110 55Q165 57 220 55Q272 53 292 37Q306 19 320 11','#f2cd92',1.5);
a.line('M8 14Q8 40 20 64M322 14Q322 40 310 64','#7a1a18',3);
let d='';for(let x=60;x<280;x+=22)d+=`M${x} 58l.1.1`;a.line(d,'#6b4520',2.4);
// paddle: blade to the left, shaft resting on both gunwales, cross grip at the end
const sh='M104 29L278 60';a.line(sh,'#54341a',8.5).line(sh,'#d6a565',5.5).line('M106 28L276 58.5','#f8dfae',1.6);
const bl=S([[114,27],[96,23],[70,10],[52,6],[41,10],[40,19],[48,27],[68,31],[92,32],[112,35]]);a.p(bl,a.lg(70,6,74,34,['#f4d095',0],['#c99154',.55],['#8a5a2a',1])).line(bl,'#54341a',1.8).line('M45 16Q78 19 114 31','#8a5a2a',2.2,.85);
const gr=S([[273,54],[280,52],[286,58],[285,66],[280,69],[275,64]]);a.p(gr,'#d6a565').line(gr,'#54341a',2);
list.push({id:'canoe',label:'Red canoe',finish:'vinyl',w:330,h:110,svg:a.out()});
}
// LOON. (a) heavy dagger bill held level; steep forehead and black head; rides low with long flat back; white barred necklace on the black neck; back a chequer of white squares, flanks finely spotted; white breast; red eye.
// (b) a duck, cormorant or goose. (c) straight pointed bill, chequered back, striped necklace, no tail sticking up.
{ const a=A(240,140);
const body=S([[36,37],[44,25],[55,18],[69,18],[81,26],[87,40],[86,58],[92,69],[112,64],[140,62],[170,68],[198,80],[220,93],[235,103],[218,109],[196,117],[150,122],[100,122],[70,116],[55,104],[52,90],[59,76],[60,63],[53,54],[42,52],[35,48]]);
a.p(body,a.lg(70,20,150,122,['#34423f',0],['#1b2224',.5],['#0c1012',1]));
a.clip(body,()=>{
 a.soft(56,28,17,10,'#3f7a66',.8,-20).soft(74,42,8,20,'#4a6a70',.7,10);
 a.p(S([[40,84],[62,80],[68,98],[84,108],[120,112],[170,112],[216,106],[220,126],[40,130]]),a.lg(70,90,100,122,'#fdfcf6','#b9c6cf'));
 // necklace and chin strap
 let d='';for(let i=0;i<8;i++)d+=`M${60+i*3.8} ${61+i*.5}l${-3+i*.3} ${15-Math.abs(i-4)}`;a.line(d,'#f5f4ec',2.2);
 d='';for(let i=0;i<4;i++)d+=`M${62+i*3.6} ${48+i*.4}l-1 5`;a.line(d,'#eceae0',1.6);
 // chequered back: squares largest at the middle of the back
 let q='';for(let r=0;r<4;r++)for(let i=0;i<12;i++){const x=98+i*9.6+r*3,y=67+r*8.6+(x-135)**2/400,k=Math.max(2,7.2-Math.abs(x-145)/22-r*.5);if(x<214)q+=`M${n(x)} ${n(y)}l${n(k)} .8l-.8 ${n(k*.9)}l${n(-k)} -.8Z`}a.p(q,'#eef0e9');
 d='';for(let i=0;i<22;i++)d+=`M${n(86+i*5.2)} ${n(104+(i*7)%9)}l.1.1`;a.line(d,'#dfe6e8',2.2,.85);
 a.soft(130,66,45,6,'#8fa6ac',.6,4).soft(160,120,70,8,'#4f6a7a',.5);
});
a.line('M70 19Q84 27 86 46','#7f9a98',1.6,.6);
// dagger bill, thick at the base
const bill=S([[5,46,1],[18,40],[34,34],[41,38],[41,47],[34,50],[18,49]]);a.p(bill,a.lg(10,34,16,50,['#59626a',0],['#1c2023',.55],['#08090a',1]));a.line('M9 46L37 43','#8d979c',1.1);
a.e(52,32,5,4.6,'#0a0607').e(52,32,3.6,3.4,'#e0261c').e(52,32,1.4,1.4,'#14080a').e(50.8,30.6,1.1,1.1,'#fff');
// water
const w=S([[34,122],[60,115],[100,120],[150,119],[204,114],[232,118],[222,126],[180,133],[120,134],[64,131]]);
a.p(w,a.lg(0,115,0,134,['#9cc3d2',0],['#5d8ca6',.6],['#3f6a86',1])).line('M50 123Q90 127 130 123M140 127Q175 129 212 120','#e6f4f8',2,.9);
list.push({id:'loon',label:'Great northern loon',finish:'vinyl',w:240,h:140,svg:a.out()});
}
// BEAVER. (a) stout hunched body; small round ears; blunt broad nose; two orange incisors; broad flat scaly paddle tail; small dark front paws that grip a stick.
// (b) otter, marmot or bear cub. (c) wide criss-scaled flat tail, orange teeth biting a stick with pale gnawed ends.
{ const a=A(220,170);
const tail=S([[124,146],[140,135],[162,126],[190,124],[209,133],[215,147],[206,159],[184,165],[156,163],[132,161],[116,156]]);
a.p(tail,a.lg(150,124,166,166,['#877b74',0],['#544a45',.5],['#2c2523',1]));
a.clip(tail,()=>{let d='';for(let k=62;k<250;k+=13){d+=`M${k} 120L${k+44} 170M${k+44} 120L${k} 170`}a.line(d,'#1e1817',1.6,.75).soft(174,133,34,9,'#d8ccc2',.6,-6)});
const body=S([[27,56],[34,45],[48,38],[62,23],[80,16],[98,19],[111,30],[132,44],[150,66],[162,94],[164,124],[156,149],[136,162],[104,165],[70,165,1],[62,159],[72,148],[66,128],[62,106],[60,86],[48,84],[34,77],[27,67]]);
a.p(furry(body,6,(x,y)=>x>70&&y>24?2.2:0,1),a.lg(50,30,150,165,['#c08a54',0],['#8a5730',.5],['#452715',1]));
const thigh=S([[96,112],[120,100],[144,108],[156,130],[148,154],[120,163],[98,152],[88,132]]);
a.clip(body,()=>{a.soft(100,56,44,26,'#e0ab70',.65,30).soft(80,125,24,44,'#d9ac78',.55).soft(152,118,18,44,'#2e190c',.6).soft(100,166,60,14,'#2e190c',.7).soft(68,88,26,9,'#3a2010',.6,8);
 a.p(thigh,a.lg(100,100,140,166,'#a56f42','#4f2e18'));a.soft(114,114,18,11,'#e6b67c',.7,-25);a.line('M92 148Q84 122 100 110Q122 96 146 110','#3d2312',2,.5)});
const bf=flow([[60,30,0],[110,50,40],[145,100,75],[130,150,130],[80,120,95]]);
a.fur(body,48,bf,11,'#3d2312',1.2,.5,{where:(x,y)=>x>66}).fur(body,30,bf,10,'#e8bb82',1,.6,{where:(x,y)=>x<130&&y<120});
// hind foot, webbed and flat
a.p(S([[62,166],[62,158],[76,153],[96,154],[108,161],[104,166]]),a.lg(0,153,0,166,'#5a3a26','#2a1a10')).line('M68 165l2 -5M75 165l2 -6M83 165l1 -5','#1a0f08',1.4,.8);
// blunt muzzle
a.clip(body,()=>a.soft(40,64,24,18,'#e3bd93',1));
// stick held up to the mouth, both ends gnawed pale
const st='M10 110L112 82';a.line(st,'#3f2b1b',15).line(st,'#8d6540',11.5).line('M14 106L108 80.5','#c59d6e',2.6,.9).line('M24 110l20 -5M66 98l26 -7','#5d3f26',1.2,.8).line('M24 106L17 94','#7a5434',5.5);
a.e(11,110,5.2,7.8,'#f0d49c',-15).e(11,110,2.3,3.6,'#c79c60',-15).e(112,82,5.2,7.8,'#f0d49c',-15).e(112,82,2.3,3.6,'#c79c60',-15);
// two orange teeth biting the stick, mouth line above them
a.p(P([[34,73],[47,75],[45,91],[36,90]]),a.lg(0,73,0,91,'#ffb43a','#d9740f')).line('M40.5 76L40.5 90','#8a4a08',1.1);
a.line('M29 70Q35 76 48 76L58 75','#4a2a18',2.4);
a.p(S([[25,54],[29,46],[40,45],[44,52],[38,59],[30,62]]),'#241712').e(34,49.5,4,1.8,'#a58c80',-20,.8);
a.line('M44 62l15 -3M45 67l15 2M43 71l11 6','#f4dfc2',.9,.85);
// arms and hands wrapping the stick
for(const[x,y,far]of[[86,88,1],[52,100,0]]){a.limb([[x+26,y+28,19],[x+14,y+16,13],[x+2,y+3,10]],a.lg(x,y-4,x+30,y+32,far?'#6a452c':'#8d5c38',far?'#3a2314':'#4d2e1a'));
 for(let i=0;i<4;i++){const fx=x-7+i*4.6,fy=y-7-i*1.3;a.line(`M${fx+4} ${fy+12}Q${fx+2} ${fy-1} ${fx-1} ${fy+5}`,'#3a2316',4.6);a.line(`M${fx-1} ${fy+4}l-.6 2.500`,'#a57e60',1.3)}}
// ear and eye
a.e(92,23,9,10,'#6a4026').e(92,25,5,6,'#321c10');
a.eye(62,42,4,'#3a2012');a.line('M54 37Q62 32 70 37','#e6b67c',1.4,.8);
list.push({id:'beaver',label:'Beaver',finish:'puffy',w:220,h:170,svg:a.out()});
}
// MOOSE. (a) humped shoulders higher than the rump; very long legs, pale lower; long head with overhanging bulbous nose; bell (dewlap) under the throat; broad palmate antlers with points round the edge; short tail.
// (b) a deer, horse or cow. (c) flat palm antlers, drooping nose, dewlap, hump.
{ const a=A(290,280);
const C=['#8a5c3a','#5a3822','#2f1c10'],H=['#f1dfb4','#cfab74','#8a6638'];
const palm=(pts,far)=>{const s=S(pts);a.p(s,a.lg(60,10,170,130,[far?'#b59768':H[0],0],[far?'#94743f':H[1],.55],[far?'#6a4c28':H[2],1])).line(s,'#5d421f',1.6,.8);return s};
const z=a.quad({x:112,base:272,h:146,len:1.08,depth:.44,hump:.17,rump:.9,sag:.04,leg:.078,neck:[20,.33],neckW:[.46,.3],head:[42,.5],type:'cow',muzzle:1.15,walk:.45,col:C,legCol:['#cdbb9c','#a8937a','#6d5946'],headCol:['#8f6240','#60402a','#382316'],footCol:'#2c211c',
 behindHead(at){
  palm([[108,128],[92,108],[64,104],[34,88],[20,62,1],[36,70],[30,38,1],[48,56],[52,24,1],[64,48],[76,22,1],[80,52],[90,70],[98,98],[116,122]],1);
  const e=S([at(.02,.2),[...at(-.12,.52),1],at(.18,.3)]);a.p(e,'#3d2616')},
 marks(part,s,at,pts){if(part==='body'){a.soft(132,126,44,24,'#2a170c',.55).soft(215,205,60,18,'#24140b',.6).soft(150,190,18,34,'#2a180e',.45,12).soft(234,160,16,30,'#a47850',.45,-20)}
  if(part==='leg'){const p=pts[1];a.soft(p[0],p[1],p[2]*1.2,30,'#4a2e1c',1)}
  if(part==='head'){a.soft(...at(.95,-.04),22,20,'#a98d72',.95).soft(...at(.5,.05),22,10,'#2e1b0e',.5,-38)}}});
a.fur(z.body,20,flow([[60,150,75],[130,120,20],[180,140,5],[250,150,60],[170,190,80]]),15,'#24130a',1.6,.5).fur(z.body,12,flow([[60,150,75],[130,120,20],[180,140,5],[250,150,60]]),8,'#b8875a',.9,.55,{where:(x,y)=>y<185});
a.clip(z.body,()=>a.soft(136,112,30,14,'#c2935f',.8,10));
// dewlap
const[bx,by]=z.at(.34,-.29);const bell=S([[bx-9,by-6],[bx+10,by-2],[bx+9,by+14],[bx+4,by+33],[bx-3,by+36],[bx-7,by+25],[bx-7,by+10]]);
a.p(bell,a.lg(bx-8,by,bx+10,by+34,'#6b4428','#2c190d'));
// overhanging nose
const nose=S([z.at(.76,.13),z.at(.92,.13),z.at(1.07,.04),z.at(1.1,-.14),z.at(1.0,-.27),z.at(.9,-.2),z.at(.8,-.14)]);
a.p(nose,a.lg(...z.at(.85,.14),...z.at(1,-.26),['#a3846a',0],['#7d604a',.55],['#4d382a',1]));
a.p(S([z.at(.98,.04),z.at(1.04,0),z.at(1.02,-.07),z.at(.97,-.03)]),'#1c100a').line(S([z.at(1.02,-.21),z.at(.86,-.16),z.at(.72,-.17)],false),'#2b1a10',1.8,.9);
a.eye(...z.at(.34,.07),3.8,'#3a2012');a.line(S([z.at(.27,.13),z.at(.36,.16),z.at(.44,.11)],false),'#2a190e',2.2,.8);
// near antler: brow tine and broad palm
const ant=palm([[122,134],[132,112],[146,104],[170,98],[194,80],[204,48,1],[190,62],[188,20,1],[176,52],[164,8,1],[158,46],[138,14,1],[138,52],[120,32,1],[124,66],[122,90],[116,104],[96,100],[76,86,1],[88,108],[110,116],[118,128]]);
a.clip(ant,()=>{a.soft(152,72,30,22,'#fff3d2',.7,-30).soft(160,104,44,12,'#6b4a22',.6,-20);a.line('M122 122Q140 92 202 50M148 90L188 24M143 90L164 14M140 90L139 20M134 94L122 38','#8c6838',1.6,.65)});
const ear=S([z.at(.0,.2),z.at(-.2,.27),[...z.at(-.3,.44),1],z.at(-.08,.45),z.at(.13,.3)]);a.p(ear,a.lg(130,120,155,140,'#8a5c3a','#452a18')).line([z.at(-.03,.27),z.at(-.21,.38)],'#c9a37c',3,.75);
const[tx,ty]=z.tail;a.p(S([[tx-6,ty-8],[tx+3,ty-1],[tx+5,ty+12],[tx,ty+14]]),'#3d2616');
list.push({id:'moose',label:'Bull moose',finish:'vinyl',w:290,h:280,svg:a.out()});
}
// LANTERN. (a) hurricane lantern: wide fuel fount at the foot, pear-shaped glass globe, two side air tubes up to a vented cap, wire cage, wire bail, wick flame.
// (b) a jar, bell or bottle. (c) arched bail handle, side tubes standing off the globe, flame inside.
{ const a=A(120,200),R0=['#f26a50','#c92c20','#7c1511'];
const bail='M14 72C4 -14 116 -14 106 72';a.line(bail,'#3b3a3d',6).line(bail,'#b9bcc2',2.4);
a.p(P([[45,8],[75,8],[74,20],[46,20]]),a.lg(45,0,75,0,'#c58c56','#5d381d')).line('M50 9V19M60 9V19M70 9V19','#4a2b16',1.2,.7);
for(const k of[1,-1]){const X=x=>60+k*(x-60),t=`M${X(28)} 164C${X(8)} 150 ${X(12)} 110 ${X(12)} 86C${X(12)} 56 ${X(28)} 48 ${X(44)} 44`;a.line(t,R0[2],12).line(t,R0[1],8.5).line(t,k>0?'#ff9a84':'#e2483a',2.4)}
const rg=a.lg(20,0,104,0,[R0[0],0],[R0[1],.45],[R0[2],1]);
const red=q=>{const s=S(q);a.p(s,rg).line(s,'#5c0d0b',1.2,.7);return s};
const glass=S([[42,64,1],[78,64,1],[82,82],[94,108],[92,130],[78,150,1],[42,150,1],[28,130],[26,108],[38,82]]);
a.soft(60,112,56,58,'#ffd66b',.8);
a.p(glass,a.rg(60,120,52,['#fffbe2',0],['#ffdf72',.35],['#f4a52e',.75],['#a9764a',1]));
a.clip(glass,()=>{a.line('M40 80Q28 108 36 136','#fff',5,.75).line('M82 90Q90 112 83 134','#fff',2.4,.55).soft(60,150,26,9,'#8a3a10',.6)});
a.p(P([[50,138],[70,138],[68,150],[52,150]]),a.lg(50,0,70,0,'#e8c170','#8a6225'));
a.p(S([[60,90,1],[68,110],[70,126],[65,137],[55,137],[50,126],[53,112]]),a.lg(0,90,0,137,['#ff8a1c',0],['#ffd23a',.45],['#fff6c0',1])).p(S([[60,110,1],[65,126],[60,135],[55,126]]),'#fffef2');
a.line('M28 118Q60 130 92 118M38 82Q60 90 82 82','#6a4a30',2.4,.9).line('M46 68Q30 108 46 148M74 68Q90 108 74 148','#7a5a3c',2,.8);
a.line(glass,'#8a5a30',1.6,.8);
red([[36,56],[46,48,1],[74,48,1],[84,56],[82,66,1],[38,66,1]]);
red([[28,42],[36,28],[48,20,1],[72,20,1],[84,28],[92,42,1],[76,49],[44,49]]);
a.line('M42 34Q50 26 62 26','#ffc0ae',3,.85).line('M44 40v5M54 41v5M66 41v5M76 40v5','#4a0a08',3,.8);
red([[40,148,1],[80,148,1],[84,158,1],[36,158,1]]);
red([[34,156],[60,154],[86,156],[104,168],[106,180],[96,190],[60,194],[24,190],[14,180],[16,168]]);
a.soft(34,170,16,7,'#ffd0c0',.9,-15).line('M16 178Q60 190 104 178','#6b100d',2.2,.8).line('M17 175Q60 187 103 175','#ff8a74',1.4,.7);
a.e(97,166,6,5,a.rg(95,164,7,'#f3d28a','#8a6225'));
a.p(P([[22,190],[98,190],[100,195],[20,195]]),'#6b100d');
list.push({id:'camp-lantern',label:'Oil lantern',finish:'glitter',w:120,h:200,svg:a.out()});
}
module.exports=list;
