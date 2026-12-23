// The Country Railway Station, stickers part b. Look: node tools/build_set.js station-platform look b <folder>
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
// long paths are rewritten in whole pixels to keep the file small
const whole=svg=>svg.replace(/ d="([^"]{90,})"/g,(m,d)=>{if(/[aA]/.test(d))return m;const T=d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g),K={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2};let o='',i=0,cmd='',x=0,y=0,sx=0,sy=0,px=0,py=0;
 while(i<T.length){if(/[a-zA-Z]/.test(T[i]))cmd=T[i++];const u=cmd.toUpperCase();if(u==='Z'){o+='Z';x=sx;y=sy;px=Math.round(x);py=Math.round(y);continue}
  const r=cmd!==u,v=T.slice(i,i+K[u]).map(Number);i+=K[u];const ab=v.map((q,k)=>u==='H'?q+(r?x:0):u==='V'?q+(r?y:0):q+(r?(k%2?y:x):0)),R2=ab.map(Math.round);
  o+=cmd.toLowerCase()+R2.map((q,k)=>q-(u==='V'||(u!=='H'&&k%2)?py:px)).join(' ').replace(/ -/g,'-');
  if(u==='H'){x=ab[0];px=R2[0]}else if(u==='V'){y=ab[0];py=R2[0]}else{x=ab[K[u]-2];y=ab[K[u]-1];px=R2[K[u]-2];py=R2[K[u]-1]}
  if(u==='M'){sx=x;sy=y;cmd=r?'l':'L'}}
 return` d="${o}"`});
const C=pts=>S(pts.map(p=>[p[0],p[1],1])); // straight-sided shape

/* RAILWAY HAND LAMP. (a) black japanned tin drum; one thick bull's-eye lens in front; red and green glasses at the sides; vented chimney with a cap; wire bail pivoting on two lugs.
   (b) a camera, a kettle, a garden lantern. (c) tall capped chimney above, hoop handle pivoting at the sides, two coloured half-domes sticking out. */
{ const a=A(120,190),K=['#66666c','#2e2d32','#121115'],brass=a.lg(20,60,100,180,['#f7dc8a',0],['#b98d34',.5],['#6e4f17',1]);
 // wire handle: up over the chimney
 const bail=S([[25,82],[14,52],[24,20],[60,7],[96,20],[106,52],[95,82]],false);
 a.line(bail,'#1b1a1e',7).line(bail,'#55545b',4).line(S([[23,74],[15,50],[26,22],[56,9]],false),'#c9c8cf',1.600,.9);
 // chimney and cap
 const neck=C([[43,40],[77,40],[78,66],[42,66]]);a.p(neck,a.lg(42,0,78,0,[K[0],0],[K[1],.45],[K[2],1]));
 for(const x of[48,57,66])a.e(x+2,49,2.400,4.200,'#08070a').e(x+2.500,51,1.300,2,'#d08a2c',0,.8);
 const cap=S([[33,40,1],[37,32],[47,27],[60,25],[73,27],[83,32],[87,40,1],[60,44]]);a.p(cap,a.lg(36,26,82,44,[K[0],0],[K[1],.5],[K[2],1])).line('M38 36Q48 28 62 28','#d5d4da',2,.8).e(60,23,6,4,brass).e(58,22,2,1.200,'#fff6cf');
 // side glasses: red left, green right
 for(const[x,d,c1,c2,c3]of[[20,-1,'#ff9a86','#d2241c','#6d0c0b'],[100,1,'#b5f2c2','#1f9a55','#08482a']]){
  const g=S([[x,92,1],[x+d*9,95],[x+d*14,108],[x+d*14,118],[x+d*9,131],[x,134,1]]);a.p(g,a.rg(x+d*6,104,28,[c1,0],[c2,.45],[c3,1])).e(x+d*7,103,2.200,5.500,'#fff',d*-18,.85);
  a.p(C([[x-4,89],[x+2,89],[x+2,137],[x-4,137]]),brass)}
 // body drum
 const bd=S([[20,70,1],[32,63],[60,60],[88,63],[100,70,1],[101,120],[100,164,1],[88,170],[60,173],[32,170],[20,164,1],[19,120]]);
 a.p(bd,a.lg(20,0,101,0,['#3d3c42',0],['#77767e',.18],[K[1],.45],[K[2],.85],['#3a3940',1]));
 a.clip(bd,()=>{a.soft(31,112,6,52,'#e6e6ee',.55).soft(95,150,12,40,'#000',.5);a.line('M20 74Q60 66 100 74M20 156Q60 167 100 156','#0b0a0d',2.400,.85).line('M20 77Q60 69 100 77M20 159Q60 170 100 159','#a9a8b0',1.200,.7)});
 // foot and rim
 const ft=S([[18,166,1],[60,173],[102,166,1],[108,179],[104,184],[60,186],[16,184],[12,179]]);a.p(ft,a.lg(12,0,108,0,['#55545b',0],['#2c2b30',.5],['#100f12',1])).line('M15 178Q60 186 105 178','#8e8d95',1.600,.8);
 // lugs for the handle
 for(const x of[25,95])a.e(x,82,6,6,brass).e(x,82,2.400,2.400,'#3a2a0c');
 // bull's-eye lens
 a.soft(60,114,40,40,'#ffcf5c',.55);
 a.e(60,114,34,34,'#100f12').e(60,114,32,32,brass).e(60,114,25.500,25.500,'#5a3d0e');
 a.e(60,114,23.500,23.500,a.rg(56,109,29,['#fffef0',0],['#ffe98a',.3],['#f6b32c',.68],['#a35d0d',1]));
 a.line('M41 114a19 19 0 0 1 38 0M46.500 114a13.500 13.500 0 0 0 27 0','#fff7cc',1.400,.7).line('M44 124a19 19 0 0 0 32 1','#8a4a08',1.600,.5);
 a.e(50,102,7,4.500,'#fff',-35,.95).e(71,127,3,2,'#fff',-35,.7);
 let d='';for(let i=0;i<8;i++){const t=i/8*6.283+.39;d+=`M${n(60+Math.cos(t)*28.800)} ${n(114+Math.sin(t)*28.800)}l.1.1`}a.line(d,'#5a3d0e',3.400);
 list.push({id:'signal-lamp',label:'Railway hand lamp',finish:'glitter',w:120,h:190,svg:whole(a.out())});
}

/* STATION CAT. (a) brown tabby: M on forehead, stripes on flank and legs, ringed tail with dark tip; green eyes with upright pupils; pink nose; white chest and toes; haunch folded, front legs straight.
   (b) a fox, an owl, a toy bear. (c) two pointed ears, long whiskers, ringed tail laid round the paws. */
{ const a=A(180,170),D='#3b2a1d',col=['#c9aa7c','#9d7d55','#65503a'];
 const z=a.sit({x:62,base:158,h:106,wide:1.28,type:'cat',head:[8,.2],neck:[66,.16],neckW:[.46,.34],leg:.135,col,arms:'none',muzzle:.8,
  marks(part){const st=q=>a.limb(q,D);
   if(part==='body')for(const q of[[[118,62,1],[112,76,6],[98,86,1]],[[140,80,1],[128,94,7],[112,100,1]],[[160,102,1],[146,110,7],[130,112,1]]])st(q);
   if(part==='thigh')for(const q of[[[116,106,1],[138,112,6.500],[152,128,1]],[[108,122,1],[126,126,6],[140,146,1]]])st(q)}});
 a.fur(z.body,30,flow([[80,50,70],[150,100,60]]),7,'#4a3422',.9,.5,{where:(x,y)=>x>96&&y<130}).fur(z.body,28,flow([[80,50,70],[150,100,60]]),7,'#ecd4aa',.9,.65,{where:(x,y)=>x>92&&y<124});
 // two straight front legs
 for(const[x,far]of[[76,1],[52,0]]){const l=S([[x-10,86],[x+12,86],[x+10,112],[x+8,136],[x+10,152],[x-10,152],[x-8,136],[x-9,112]]);
  a.p(l,a.lg(x-10,0,x+12,0,[far?'#a5865e':'#c9aa7c',0],[far?'#65503a':'#8d6f4b',1]));a.clip(l,()=>{for(const y of[112,125,137])a.limb([[x-13,y-2,2],[x,y+2,5],[x+13,y-2,2]],D);a.soft(x+12,120,6,36,'#3b2a1d',.5)})}
 // white bib
 const bib=S([[42,76],[76,76],[90,88],[82,102],[74,118],[64,130],[56,116],[46,104],[38,90]]);a.p(furry(bib,4.500,3,.8),a.lg(48,80,80,128,'#fffdf6','#e3d6c0'));a.fur(bib,14,92,8,'#c4b398',.9,.8);
 // tail, round the feet, thinner, in front
 const t=[[160,136,17],[164,150,17],[148,156,16],[120,156,16],[94,156,15],[66,157,14],[40,156,14],[22,148,13],[16,136,10]];
 const tail=a.limb(t);a.p(tail,a.lg(60,146,70,166,['#c2a070',0],['#96764e',.5],['#5d442d',1]));a.e(16,136,5,5,D);
 a.clip(tail,()=>{for(const[x,y,g]of[[162,146,10],[145,157,70],[123,156,90],[101,156,90],[79,156,88]])a.e(x,y,4.500,14,D,g-90);a.e(20,142,20,17,D);a.soft(100,149,70,3.500,'#f4e0b8',.8)});
 // white toes, resting against the tail
 for(const x of[52,76]){const p=S([[x-12,154],[x-10,146],[x-4,142],[x+5,142],[x+10,147],[x+11,154],[x+4,156],[x-6,156]]);a.p(p,a.lg(x,142,x,156,'#fffcf4','#d8c9ae')).line(`M${x-4} 155q-2-4 0-8M${x+3} 155q-1-4 0-8`,'#8d7a62',1.200,.9)}
 // head, turned to look out
 const hd=S([[26,5,1],[40,13],[49,22],[62,20],[75,22],[84,13],[98,5,1],[102,22],[102,39],[108,53],[106,62],[111,70,1],[99,71],[90,81],[76,88],[62,90],[48,88],[34,81],[25,71],[13,70,1],[18,62],[16,53],[22,39],[22,22]]);
 a.p(hd,a.lg(30,20,92,90,['#cfb07f',0],['#a07f55',.55],['#72573a',1]));
 a.clip(hd,()=>{a.soft(62,82,40,14,'#4c3622',.45).soft(42,36,18,12,'#e3c798',.7);
  for(const k of[-1,1]){const X=x=>62+k*(x-62);a.p(S([[X(29),14,1],[X(42),20],[X(46),27],[X(36),31],[X(28),38],[X(27),26]]),a.lg(X(30),14,X(40),36,'#8a5a50','#e3aba0'));a.line(`M${X(31)} 34q${3*k}-7 ${9*k}-9`,'#f6ecd9',1.200,.9);
   a.limb([[X(14),55,1],[X(24),55,4.500],[X(37),60,1]],D);a.limb([[X(17),68,1],[X(26),67,3.800],[X(36),70,1]],D)}
  a.line('M44 44L49 29L56 40M80 44L75 29L68 40M62 24V39','#3b2a1d',3.800).line('M53 25q2 6 4 7M71 25q-2 6-4 7','#3b2a1d',2.600);
  a.p(S([[62,62],[70,66],[80,72],[78,82],[70,90],[62,94],[54,90],[46,82],[44,72],[54,66]]),a.lg(56,62,72,92,'#fffcf3','#e5d5bb'))});
 a.fur(hd,44,flow([[62,20,-90],[20,50,165],[104,50,15],[62,90,90]]),6,'#53392a',.9,.45,{where:(x,y)=>!(x>44&&x<80&&y>62)&&y>34}).fur(hd,26,flow([[20,50,165],[104,50,15],[62,20,-90]]),5,'#f2ddb6',.9,.65,{where:(x,y)=>y<52&&y>30});
 for(const[x,k]of[[43,1],[81,-1]]){const e=S([[x-10.500,54],[x-4,47],[x+4,47],[x+10.500,52,1],[x+5,59],[x-4,60]].map(p=>k<0?[2*x-p[0],p[1],p[2]]:p));
  a.line(S([[x-11,49],[x,44],[x+11,49]],false),'#efddb8',2.600,.9);
  a.p(e,a.rg(x,54,11,['#d9e777',0],['#86b23c',.6],['#4d7422',1]));a.e(x,53.500,2.700,6,'#0d0b06').line(e,'#241709',1.900);a.e(x-3.200,50.500,2.200,1.900,'#fff')}
 a.p(S([[56,66],[62,64.500],[68,66],[65,71],[62,73],[59,71]]),'#c96f6a').line('M58 66.500Q62 65.500 66 66.500','#f1aaa2',1.400,.9);
 a.line('M62 73V78M62 78L57 79.500M62 78L67 79.500','#5d4432',1.400);
 a.line('M50 74l.1.1M46 72l.1.1M47 77l.1.1M74 74l.1.1M78 72l.1.1M77 77l.1.1','#7c6248',1.900);
 a.line('M52 73Q34 68 14 70M52 76Q34 76 18 81M72 73Q90 68 110 70M72 76Q90 76 106 81','#fffaf0',1.300,.95);
 list.push({id:'station-cat',label:'Station cat',finish:'vinyl',w:180,h:170,svg:whole(a.out())});
}

/* BRASS PEA WHISTLE. (a) flat mouthpiece whose top runs level into the round drum; drum twice as deep as the mouthpiece; square sound window with a sharp lip on top; split ring at the back; plaited cord.
   (b) a snail, a key, a little horn. (c) the level top with the open window notch, the flat mouth slot, the ring and braided loop. */
{ const a=A(150,110),g=['#fff2b0','#e8bd4a','#a9761d','#66430c'];
 // cord: from the ring, a short loop under the drum, ending in a knot and tassel
 const cord=S([[130,46],[140,66],[136,88],[118,99],[92,99],[68,91],[48,82]],false);
 a.line(cord,'#4a1610',12).line(cord,'#b8382a',9);
 const P=cord.poly;let d1='',d2='',acc=0;for(let i=1;i<P.length;i++){const[x0,y0]=P[i-1],[x,y]=P[i];acc+=Math.hypot(x-x0,y-y0);if(acc<6)continue;acc=0;const t=Math.atan2(y-y0,x-x0),c=Math.cos(t),s=Math.sin(t);d1+=`M${n(x-s*4)} ${n(y+c*4)}L${n(x+c*3.500)} ${n(y+s*3.500)}`;d2+=`M${n(x+s*4)} ${n(y-c*4)}L${n(x+c*3.500)} ${n(y+s*3.500)}`}
 a.line(d1,'#f08a6c',2.600).line(d2,'#f3d9a0',2.200);
 a.p(S([[46,76],[32,70],[9,68],[15,75],[5,79],[16,82],[7,91],[30,88],[46,88]]),a.lg(8,70,44,92,'#d9503c','#7c2016')).line('M40 80L14 72M40 82L12 80M40 84L14 87','#f29a7c',1.300,.9);
 a.e(47,82,8,9,a.rg(44,79,11,'#f08a6c','#8d2416')).line('M44 74q5 8 0 16M50 74q5 8 0 16','#f3d9a0',1.600);
 // split ring
 const rg='M117 40a12 12 0 1 0 24 0a12 12 0 1 0-24 0';a.line(rg,'#66430c',7.500).line(rg,'#e2b23c',4.500).line('M121 34Q127 27 136 31','#fff6c4',1.800);
 // mouthpiece, window notch and drum in one outline
 const body=S([[5,11,1],[50,8],[55,7,1],[60,19,1],[74,19,1],[75,6,1],[90,5],[106,9],[118,19],[124,32],[123,47],[115,60],[102,69],[87,72],[72,68],[61,58],[56,46],[53,38],[44,35],[22,35],[8,37,1],[5,34,1]]);
 a.p(body,a.lg(20,0,62,80,[g[1],0],[g[0],.2],[g[1],.45],[g[2],.75],[g[3],1]));
 a.clip(body,()=>{a.line('M6 15Q40 11 56 11','#fffbe0',3.500,.9).line('M6 33Q35 30 56 35','#8a5a10',3,.7).line('M16 6V40','#66430c',1.600,.8).line('M19 6V40','#fff2b0',1.400,.8).soft(112,56,26,22,'#5a3806',.7).soft(96,16,22,9,'#fff8d0',.9)});
 a.p(C([[5,15],[9,16],[9,31],[5,30]]),'#2e1e04');
 // drum side plate with its rim
 a.e(90,39,24,24,a.lg(72,20,108,60,['#ffe99c',0],['#d6a638',.5],['#8a5e14',1]));a.line('M66 39a24 24 0 1 0 48 0a24 24 0 1 0-48 0','#7a5210',2,.9).line('M73 39a17 17 0 0 1 25-15','#fffbe0',3,.95).line('M80 56a19 19 0 0 0 26-10','#fff2b0',1.600,.8);
 a.e(90,39,4,4,a.rg(88,37,6,'#fff6c4','#8a5e14'));a.e(78,28,4,2.600,'#fff',-40,.95);
 // window: the pea inside, the sharp lip
 a.p(C([[56,9],[75,9],[74,19],[60,19]]),'#2a1a04').e(68,17,5.500,5.500,a.rg(66,15,7,'#f0d29a','#6e4a1c'));a.line('M55 7L60 19H74L75 6','#fff0ac',1.800);
 list.push({id:'whistle',label:'Brass whistle',finish:'foil',w:150,h:110,svg:whole(a.out())});
}

/* WOOD PIGEON. (a) plump body, small head; white patch on the side of the neck; white band across the wing; mauve-pink breast; black tail end with a pale band above; short pink legs; red bill with yellow tip; pale eye.
   (b) a dove, a duck, a gull. (c) white neck patch and wing band, deep chest over short pink legs, three toes forward on the ground. */
{ const a=A(190,150),grey=['#b3bfcc','#8796a8','#5d6a7d'];
 // tail: tapering wedge with a rounded black end
 const tl=S([[118,78],[146,88],[170,102],[184,114],[180,122],[170,124],[146,116],[116,102]]);a.p(tl,a.lg(130,84,140,124,['#8d99a8',0],['#6b7787',1]));
 a.clip(tl,()=>{a.p(S([[158,88],[166,92],[152,126],[142,122]]),'#c3cbd6').p(S([[168,92],[192,108],[188,130],[154,128]]),'#262a34').line('M128 92L184 116M126 100L178 122','#3a414f',1.200,.7)});
 const b=a.bird({x:92,y:74,L:118,tilt:19,fat:.62,neck:[62,.13,.34],head:.152,bill:[.12,.07,.3],billCol:['#e4604a','#b23628'],tail:0,legs:.2,perch:138,legCol:'#d4586a',legW:.05,feet:'none',
  col:grey,belly:['#d9a9a8','#bd8a94','#8f6a78'],wing:['#a1a9b4','#7b8391','#525a68'],headCol:['#9fb0c4','#76879d','#53627a'],wingL:.66,
  marks(part,s,{T,C,hr,N}){
   if(part==='body'){a.soft(...T(-.3,.02),46,38,'#c3878f',.95).soft(...T(-.34,-.1),30,25,'#d79c9c',.9).soft(...T(.22,-.4),46,18,'#c9ced8',.9);
    a.soft(...N(.55,0,1),22,19,'#5f9b7f',.75).soft(...N(.1,4,1),20,15,'#96699c',.6);
    a.p(S([N(1.15,6,1),N(.75,21,1),N(.1,27,1),N(-.05,13,1),N(.35,4,1),N(.75,4,1)]),'#fbf9f2')}
   if(part==='wing'){a.p(S([T(-.28,.18),T(-.18,.17),T(-.07,.07),T(.05,-.07),T(.15,-.19),T(.04,-.2),T(-.11,-.1),T(-.23,.02)]),'#f8f6ee');a.p(S([T(.18,.13),T(.66,.04),T(.66,-.02),T(.18,-.12)]),'#3d4450','opacity=".8"')}}});
 // cere, bill tip and eye
 const[hx,hy,hr]=b.head;a.e(hx-hr*1.08,hy+1,4,2.400,'#f4e9e4',-14);a.p(S([[hx-hr*1.72,hy+3],[hx-hr*1.35,hy+1.500],[hx-hr*1.25,hy+6,1],[hx-hr*1.66,hy+7,1]]),'#efc33f');
 a.e(b.eye[0],b.eye[1],4.600,4.500,'#3d4250').e(b.eye[0],b.eye[1],3.700,3.600,'#f2e7a6').e(b.eye[0]-.3,b.eye[1],1.800,2,'#17130c').e(b.eye[0]-1.300,b.eye[1]-1.300,1,1,'#fff');
 // pink toes on the ground
 b.feet.forEach(([x,y],i)=>{const c=i?'#d4586a':'#a9465a';a.line(`M${n(x)} ${n(y-6)}L${n(x)} ${n(y)}`,c,6).line(`M${n(x)} ${n(y)}q-9-2-17 4M${n(x)} ${n(y)}q-4 2-7 7M${n(x)} ${n(y)}q7 0 12 5`,c,4.200).line(`M${n(x-16)} ${n(y+4)}l-3 2M${n(x-7)} ${n(y+7)}l-1.500 1.500M${n(x+12)} ${n(y+5)}l2.500 1.500`,'#4a2430',2)});
 list.push({id:'pigeon',label:'Wood pigeon',finish:'vinyl',w:190,h:150,svg:whole(a.out())});
}

/* LUGGAGE TROLLEY. (a) flat plank bed with iron corner plates; two spoked iron wheels on axle brackets; tall tubular handle with a brace and a wooden grip at one end; strapped trunk; wicker hamper; round hat box.
   (b) a cart, a pram, a shelf. (c) long flat bed on two iron wheels, one tall upright handle, luggage piled on top. */
{ const a=A(240,170),brass=a.lg(0,60,0,124,['#fae39a',0],['#8c6520',1]),leather=a.lg(0,60,0,124,['#b9783f',0],['#6a3f1c',1]);
 // handle: one tube bent over at the top, braced to the bed
 const h=S([[38,128],[27,100],[19,56],[17,22],[25,9],[38,11]],false);
 a.line('M22 72L52 122','#1e1d21',8).line('M22 72L52 122','#5d5c63',4);
 a.line(h,'#1e1d21',11).line(h,'#5d5c63',6.500).line(S([[23,96],[15,54],[14,22],[24,7]],false),'#c6c6ce',1.600,.85);
 a.line('M32 9L52 15','#4a2c14',13).line('M34 8L50 13','#c99159',5);
 // trunk with a slightly domed lid
 const tr=S([[46,70,1],[54,64],[96,61],[138,64],[146,70,1],[146,122,1],[46,122,1]]);a.p(tr,a.lg(46,62,116,130,['#5a9883',0],['#2f6455',.5],['#19392f',1]));
 a.clip(tr,()=>{a.soft(72,69,36,7,'#e4fff4',.7).soft(142,108,22,36,'#08180f',.55);a.line('M44 80Q96 75 148 80','#0f2a23',2.400).line('M44 83Q96 78 148 83','#93c6b4',1.200,.85)});
 for(const x of[63,129]){a.p(C([[x-5,63],[x+5,63],[x+5,122],[x-5,122]]),leather).p(C([[x-6,88],[x+6,88],[x+6,97],[x-6,97]]),brass)}
 a.line('M51 118V100M141 118V100','#e9c66f',3,.8);
 a.p(S([[86,76,1],[106,76,1],[105,90],[96,95],[87,90]]),brass).e(96,85,2.200,3.400,'#3a2a0c');
 // wicker hamper
 const hm=S([[148,68,1],[228,68,1],[226,96],[220,122],[156,122],[150,96]]);a.p(hm,a.lg(150,68,224,122,['#ecc27c',0],['#c08a45',.55],['#7d4e20',1]));
 a.clip(hm,()=>{let d='',e='';for(let y=76,r=0;y<122;y+=8,r++)for(let x=146+(r%2)*7;x<230;x+=14){d+=`M${x} ${y}h9`;e+=`M${x+1} ${y-3}h7`}a.line(d,'#855524',4,.75).line(e,'#fadfa6',2.400,.85);a.soft(222,108,18,30,'#4a2c0c',.6).soft(164,84,14,20,'#fff0c8',.5)});
 const lid=S([[145,66],[152,58],[186,54],[222,58],[231,66],[229,73,1],[147,73,1]]);a.p(lid,a.lg(0,54,0,74,['#f4d092',0],['#ad7936',1]));
 a.line('M150 68Q188 61 226 68','#7a4d1e',2.200,.8).line('M147 73H229','#5e3a14',3);
 for(const x of[164,212])a.p(C([[x-4,56],[x+4,56],[x+4,90],[x-4,90]]),leather).p(C([[x-5,75],[x+5,75],[x+5,83],[x-5,83]]),brass);
 // round striped hat box on the trunk
 const hb=S([[64,28,1],[124,28,1],[123,60],[108,65],[80,65],[65,60]]);a.p(hb,a.lg(64,0,124,0,['#efb4a4',0],['#fbdcd0',.25],['#d57d77',.68],['#99484c',1]));
 a.clip(hb,()=>{let d='';for(let x=72;x<122;x+=13)d+=`M${x} 24V70`;a.line(d,'#fbf1e2',5,.85);a.soft(122,48,12,30,'#6d2b34',.6)});
 const hl=S([[60,21],[72,15],[94,13],[116,15],[128,21],[128,31,1],[112,35],[94,36],[76,35],[60,31,1]]);a.p(hl,a.lg(62,13,126,36,['#f9cdbf',0],['#cf7872',.55],['#8f4047',1])).e(94,21,31,6,'#eeb0a4').line('M66 20Q76 15 92 16','#fff0ea',1.600,.9);
 a.line('M80 17Q94 0 108 17','#4a2c18',5.500).line('M83 13Q94 5 104 13','#b9814a',2);
 // flat bed
 const bed=S([[30,120,1],[232,120,1],[235,124],[235,137,1],[30,137,1]]);a.p(bed,a.lg(0,120,0,137,['#dcab6c',0],['#aa7438',.45],['#633d14',1]));
 a.line('M32 129H233','#5a3710',1.400,.8).line('M32 122H233','#f7d9a4',1.800,.9).line('M54 125q16-2 30 0M104 133q20 2 34 0M150 125q14 2 28 0M196 134q10-2 22 0','#6d451a',1.100,.7);
 let d='';for(const x of[30,223]){a.p(C([[x,119],[x+12,119],[x+12,138],[x,138]]),'#3b3a41');d+=`M${x+6} 123l.1.1M${x+6} 133l.1.1`}a.line(d,'#c9c9d0',2.800);
 // wheels
 for(const x of[68,192]){a.p(C([[x-13,136],[x+13,136],[x+5,150],[x-5,150]]),'#2b2a2f');a.wheel(x,144,22,{spokes:8,tyre:'#232226',rim:['#8d8c94','#4a494f'],gap:'#c9bfae',tyreW:.16,spokeW:.11});
  a.line(`M${x-19} 137a21 21 0 0 1 14-13`,'#b9b9c2',1.600,.8).e(x,144,5,5,'#c9a650').e(x-1.500,142.500,1.600,1.400,'#fff2c0')}
 list.push({id:'trolley',label:'Luggage trolley',finish:'paper',w:240,h:170,svg:whole(a.out())});
}

/* STATION MASTER'S CAP. (a) navy cloth; wide flat round top overhanging the band, highest at the front; stiff red band; twisted gold cord held by two buttons; glossy black peak jutting forward and down; plain round badge.
   (b) a hat box, a cake, a bowler. (c) three-quarter view: the curved black peak juts out past the band in front, under a saucer crown. */
{ const a=A(180,110),gold=['#fff0a8','#e2ad30','#8c6212'];
 const cr=S([[13,33],[21,17],[44,7],[74,5],[112,9],[148,19],[170,32],[175,43],[168,51],[157,55],[156,68,1],[42,70,1],[38,54],[24,47]]);
 a.p(cr,a.lg(30,6,150,74,['#4c5f94',0],['#27345c',.45],['#101834',1]));
 a.clip(cr,()=>{a.soft(60,17,44,11,'#8da0d2',.8,2).soft(164,46,24,16,'#070b1c',.75).soft(100,50,66,9,'#080d22',.7,3);
  a.line('M15 33Q28 45 76 46T173 43','#0a1026',2.400,.85).line('M16 30Q30 41 76 42T172 39','#7b8ec4',1.400,.85).line('M70 47Q68 56 70 66M120 49Q124 58 122 66','#0d1430',1.300,.55)});
 // band
 const bd=S([[40,62,1],[92,65],[156,58,1],[157,78,1],[108,87],[68,89],[41,84,1]]);a.p(bd,a.lg(40,0,157,0,['#d33730',0],['#ee6255',.2],['#bf2823',.55],['#650b10',1]));
 a.clip(bd,()=>{a.line('M40 65Q92 69 156 61','#f9998c',1.400,.8)});
 // peak: jutting left and down, glossy
 const pk=S([[41,77,1],[56,82],[82,84],[108,81],[126,77,1],[115,89],[94,99],[66,105],[36,106],[14,100],[5,92,1],[14,86],[28,80]]);
 a.p(pk,a.lg(30,80,62,106,['#4d4e5a',0],['#121217',.5],['#050507',.8],['#33343f',1]));
 a.clip(pk,()=>{a.soft(34,90,26,5.500,'#f2f5ff',.95,-18).soft(92,90,18,3,'#cfd8ee',.65,-24)});
 a.line(S([[7,93],[16,100],[36,104.500],[66,103.500],[94,97],[113,88]],false),'#777987',1.800,.9);
 // gold cord and buttons
 const c='M44 75Q84 87 134 73';a.line(c,gold[2],6.500).line(c,gold[1],4.500);let e='';for(let i=1;i<17;i++){const t=i/17,u=1-t,x=u*u*44+2*u*t*84+t*t*134,y=u*u*75+2*u*t*87+t*t*73;e+=`M${n(x-2)} ${n(y+2)}l3.500-4`}a.line(e,gold[0],1.800);
 for(const[x,y]of[[44,75],[135,73]])a.e(x,y,6,6,a.rg(x-2,y-2,8,[gold[0],0],[gold[1],.55],[gold[2],1])).e(x-1.800,y-2,1.600,1.200,'#fff');
 // plain round badge with braid sprigs
 for(const k of[-1,1]){let s='';for(let i=0;i<(k<0?3:4);i++){const x=78+k*(13+i*6.500),y=65-i*i*.4+(k<0?i*.3:-i*.3);s+=`M${n(x)} ${n(y)}q${k*4}-7 ${k*9}-6q${-k*2} 7 ${-k*9} 6`}a.p(s,gold[1]).line(`M${78+k*9} 68q${k*12} 3 ${k*(k<0?22:28)}-5`,gold[1],2)}
 a.e(78,60,13,14,a.lg(68,48,90,74,[gold[0],0],[gold[1],.5],[gold[2],1])).e(78,60,9,9.500,a.lg(88,70,70,52,gold[0],'#b4831c')).e(78,60,5,5.500,a.rg(75,57,9,'#fff6c4','#a97814')).e(74.500,55,3,2,'#fff',-35,.9);
 list.push({id:'railway-cap',label:"Station master's cap",finish:'puffy',w:180,h:110,svg:whole(a.out())});
}
module.exports=list;
