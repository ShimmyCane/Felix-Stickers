// Camping by the Quiet Lake, stickers part b.
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
// long paths are rewritten in whole pixels (absolute rounding, so nothing drifts) to stay inside the size limit
const AR={m:2,l:2,h:1,v:1,c:6,q:4,t:2,z:0};
const whole=d=>{if(d.length<1||/[aAsS]/.test(d))return d;const T=d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g);let i=0,cmd='',x=0,y=0,sx=0,sy=0,X=0,Y=0,SX=0,SY=0,o='',last='';
 const j=v=>v.reduce((a,q,k)=>a+(k&&q>=0?' ':'')+q,'');
 while(i<T.length){if(/[a-zA-Z]/.test(T[i]))cmd=T[i++];const c=cmd.toLowerCase(),rel=cmd===c,k=AR[c];if(c==='z'){o+='Z';x=sx;y=sy;X=SX;Y=SY;last='z';continue}
  const v=T.slice(i,i+k).map(Number);i+=k;const ab=v.map((q,m)=>q+(rel?(c==='v'||(c!=='h'&&m%2)?y:x):0)),r=ab.map(Math.round);
  const out=r.map((q,m)=>q-(c==='v'||(c!=='h'&&m%2)?Y:X)),s=j(out);o+=(last===c&&c!=='m'?(out[0]<0?'':' '):c)+s;last=c;
  if(c==='h'){x=ab[0];X=r[0]}else if(c==='v'){y=ab[0];Y=r[0]}else{x=ab[k-2];y=ab[k-1];X=r[k-2];Y=r[k-1]}
  if(c==='m'){sx=x;sy=y;SX=X;SY=Y;cmd=rel?'l':'L'}}
 return o};
// three-digit colours only where no eye could tell (two steps of 255 at most)
const short=(m,h)=>{const v=h.match(/../g).map(q=>parseInt(q,16));return v.every(q=>Math.abs(q-Math.round(q/17)*17)<3)?'#'+v.map(q=>Math.round(q/17).toString(16)).join(''):m};
const add=o=>{o.svg=o.svg.replace(/#([0-9a-fA-F]{6})/g,short);o.svg=o.svg.replace(/ d="([^"]+)"/g,(m,d)=>` d="${whole(d)}"`);list.push(o)};

// outline with fur tufts: a list of points, then small sharp tips pushed outward on the listed edges
const tufted=(pts,at,h=4)=>{const o=[];pts.forEach((p,i)=>{o.push(p);if(at.includes(i)){const q=pts[(i+1)%pts.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,N=dy/l,M=-dx/l;for(const t of[.33,.7])o.push([p[0]+dx*t+N*h,p[1]+dy*t+M*h,1],[p[0]+dx*(t+.12)+N*.8,p[1]+dy*(t+.12)+M*.8])}});return S(o)};
// Raccoon. (a) black mask under white brows; 4 to 7 dark tail rings; hunched rump higher than shoulders; black hand-like fingers; pointed pale muzzle with black nose.
// (b) badger, cat, red panda. (c) the band mask across both eyes and the thick ringed tail.
{ const a=A(210,190);
const tail=tufted([[140,104],[152,86],[168,72],[186,70],[199,82],[204,102],[198,126],[186,146],[170,160],[154,162],[146,150],[160,142],[172,126],[176,108],[170,98],[160,104],[152,118]],[1,3,4,5,6],3.500);
a.p(tail,a.lg(160,70,200,150,['#c6bcac',0],['#9a9184',.5],['#6e655c',1]));
a.clip(tail,()=>{const D='#26201e';for(const q of[[146,86,176,112],[170,62,176,102],[210,76,172,106],[216,116,164,116],[204,150,156,128],[176,170,148,142]])a.limb([[q[0],q[1],11],[(q[0]+q[2])/2+1,(q[1]+q[3])/2-2,13],[q[2],q[3],11]],D);a.soft(152,156,13,12,D,1).soft(182,78,24,10,'#fff6e4',.45,25)});
// far legs
a.p(S([[72,104],[96,108],[90,132],[84,144],[88,151],[62,151],[64,142],[70,130]]),'#4a423c');
a.p(S([[118,138],[142,142],[138,164],[134,176],[138,184],[112,184],[114,176],[122,172],[120,156]]),'#453d38');
const body=tufted([[58,82],[80,66],[106,56],[132,58],[154,72],[166,94],[167,118],[160,140],[146,152],[126,152],[108,144],[92,136],[76,130],[62,116],[54,98]],[1,2,3,4,8,9,10],4);
a.p(body,a.lg(84,55,140,156,['#bcb2a2',0],['#8d8478',.45],['#5c534b',1]));
a.clip(body,()=>{a.soft(108,72,44,15,'#e3dccd',.7,-8).soft(104,138,34,18,'#cdbfa6',.85,8).soft(84,118,14,32,'#3f3833',.55,-22).soft(116,100,16,26,'#3f3833',.25,30);
 a.fur(body,9,flow([[70,90,110],[110,66,15],[150,85,60],[160,130,110],[100,130,60]]),10,'#3d3531',1.3,.6)});
// near hind leg: the haunch is shading on the body, only its lower edge is drawn
const hind=S([[136,102],[156,108],[165,126],[160,144],[151,156],[149,170],[151,178],[147,184],[118,184],[116,178],[129,173],[132,162],[124,150],[118,132],[124,112]]);
a.p(hind,a.lg(140,102,142,184,['#a89e90',0,0],['#958c7f',.2],['#6f665e',.55],['#3a332f',.8],['#221d1b',1]));
a.line(S([[118,132],[124,150],[132,162],[129,173]],false),'#3a332f',1.6,.6);a.soft(143,122,17,17,'#cfc6b6',.75);
a.line('M124 183l1-5M130 183l1-5M136 183l1-5','#8b7f76',1.4,.9);
// log
const log=S([[20,146,1],[50,143],[92,146],[108,150],[106,184],[96,186,1],[60,183],[20,186,1]]);
a.p(log,a.lg(0,143,0,186,['#a5805a',0],['#7a5638',.45],['#432e1f',1]));
a.clip(log,()=>{a.line('M24 154q30-4 60 1t22-1M30 164q20 3 44-1M58 174q24 3 46-3','#3a2618',2,.7).line('M28 150q30-5 56 0M48 160q22 2 40-2','#d0ab7e',1.2,.65);a.soft(60,146,44,6,'#e8c99a',.6)});
a.e(20,166,13,20,'#6d4a2f').e(20,166,10.5,17,a.lg(12,150,28,184,'#ecd09e','#b98f5e')).line('M20 155a7 11 0 1 0 .1 0M20 161a3.500 5.500 0 1 0 .1 0','#8a6238',1.2,.8).line('M21 166l7-11','#6d4a2f',1,.7);
// near fore leg, hand on the log
const fore=S([[64,100],[88,96],[92,114],[82,128],[72,140],[68,148],[48,150],[50,140],[58,132],[62,118]]);
a.p(fore,a.lg(72,98,62,150,['#8f867a',0],['#665e56',.5],['#2c2623',1]));
a.clip(fore,()=>{a.fur(fore,7,115,8,'#c9c1b2',.8,.5,{where:(x,y)=>y<130})});
const hand=(x,y)=>{for(const[dx,dy]of[[-15,5],[-9,10],[-1,11],[7,9]])a.line(`M${x} ${y}q${dx*.7} ${-1} ${dx} ${dy}`,'#2a2321',4.6).line(`M${x+dx*.4} ${y}q${dx*.3} 0 ${dx*.45} ${dy*.55}`,'#6b5f58',1.2,.8);a.e(x,y+1,10,6,'#2a2321')};
a.raw('<g id="hd">');hand(58,142);a.raw('</g><use href="#hd" x="28" y="1"/>');
// head, turned to the viewer
const ear=(pts,inner)=>{a.p(S(pts),'#4a413b');a.p(S(inner),'#1f1a18')};
ear([[24,48],[18,24],[24,10,1],[40,16],[52,32]],[[28,40],[25,23],[27,17,1],[39,22],[44,34]]);
ear([[78,30],[92,14],[108,9,1],[111,26],[106,48]],[[85,30],[95,19],[104,15,1],[104,28],[99,40]]);
a.line('M23 40Q17 22 24 12Q35 13 46 24M84 26Q96 10 108 10Q112 26 106 44','#f4efe4',3.6);
const head=S([[30,38],[48,28],[66,26],[86,30],[102,42],[108,60],[115,68],[124,80,1],[112,80],[116,92,1],[102,91],[94,96],[80,101],[68,110],[56,112],[44,108],[36,99],[24,97],[12,93,1],[18,86],[6,82,1],[18,72],[20,58],[23,48]]);
a.p(head,a.lg(30,30,100,104,['#c6bdae',0],['#989083',.5],['#6e655d',1]));
a.clip(head,()=>{
 // white brows, mask, white muzzle
 a.p(S([[14,70],[24,52],[40,46],[56,56],[63,66],[70,56],[88,46],[104,54],[112,72],[92,66],[76,66],[64,78],[50,68],[32,66]]),'#f7f3ea');
 a.p(S([[10,84],[18,70],[30,60],[46,60],[56,70],[63,76],[70,70],[80,60],[96,60],[108,70],[118,84],[100,84],[86,86],[74,82],[63,86],[52,84],[40,90],[26,88]]),'#231d1b');
 a.p(S([[36,100],[44,88],[56,82],[63,70],[70,82],[82,88],[90,98],[80,114],[46,116]]),a.lg(48,82,80,112,'#fffdf7','#d3c8b6'));
 a.limb([[62,26,3],[63,50,7],[63,74,9],[63,88,4]],'#342c28');
 const fl=(x,y)=>Math.atan2(y-78,x-63)*57.3;a.fur(head,8,fl,8,'#4c433d',1.2,.55,{where:(x,y)=>y<50||x<20||x>108||(y>92&&(x<36||x>92))}).fur(head,8,fl,7,'#efe9dc',.8,.55,{where:(x,y)=>y<46});a.soft(46,36,22,9,'#fff',.35,-12)});
a.eye(45,73,4.6,'#3b2415','#0e0a09');a.eye(81,73,4.6,'#3b2415','#0e0a09');
a.p(S([[55,93],[63,90],[71,93],[68,99],[63,102],[58,99]]),'#171211').e(60,93.500,2.400,1.300,'#8d8582',0,.9);
a.line('M63 102v5M63 107q-5 2-9 1M63 107q5 2 9 1','#5b4a42',1.3,.9);

add({id:'raccoon',label:'Raccoon',finish:'vinyl',w:210,h:190,svg:a.out()});
}

// Toasted marshmallows. (a) short cylinders, flat round ends; browned in patches, pale in places; skin blisters; molten one sags and drips; stick whittled to a pale point, bark at the grip.
// (b) corks, bread rolls, sausages on a stick. (c) white-cream body with golden blisters, soft puffy end faces and a sticky drip.
{ const a=A(230,110);
const ang=-13/57.3,c=Math.cos(ang),s=Math.sin(ang),T=(u,v,q)=>{const p=[8+u*c-v*s,82+u*s+v*c];if(q)p.push(1);return p};
// stick: bark at the grip, whittled further on
const st=S([T(0,-5,1),T(40,-8),T(52,-9),T(57,-6),T(120,-5),T(214,-3),T(224,0,1),T(214,3),T(120,6),T(60,7),T(20,7),T(0,6,1)]);
a.p(st,a.lg(...T(60,-8),...T(60,8),['#f3dcae',0],['#d6ae74',.5],['#8d6638',1]));
const bark=S([T(0,-5,1),T(40,-8),T(54,-9),T(50,-3,1),T(62,0),T(48,3,1),T(56,7),T(20,7),T(0,6,1)]);
a.p(bark,a.lg(...T(30,-8),...T(30,8),['#99744f',0],['#6b4a30',.5],['#382516',1]));
a.line(S([T(4,-2),T(28,-4),T(46,-5)],false),'#c29c70',1.4,.8).line(S([T(6,3),T(30,2),T(44,4)],false),'#2c1c10',1.4,.7);
a.p(S([T(22,-7),T(26,-15),T(31,-15,1),T(31,-7)]),'#6b4a30');a.e(...T(28.500,-15),3,2,'#e0bd85',-13);
const puff=(u0,melt)=>{const U=(u,v,q)=>T(u0+u,v,q);
 const sh=melt?S([U(0,-24),U(8,-33),U(24,-32),U(42,-34),U(54,-27),U(58,-4),U(56,22),U(48,31),U(40,32),U(37,47),U(31,51),U(26,45),U(26,33),U(10,33),U(1,24),U(-2,0)])
  :S([U(0,-25),U(10,-34),U(28,-31),U(45,-33),U(55,-24),U(58,0),U(55,25),U(45,34),U(27,31),U(10,34),U(0,25),U(-2,0)]);
 a.p(sh,a.lg(...U(12,-34),...U(36,36),['#fffaec',0],['#fbe7bd',.4],['#e9c07a',.75],['#b4813f',1]));
 a.clip(sh,()=>{
  const patch=(u,v,rx,ry,k)=>{a.soft(...U(u,v),rx*1.4,ry*1.4,'#e59a35',.95,-13).soft(...U(u,v),rx,ry,'#a8581a',.9,-13);if(k)a.soft(...U(u+1,v+1),rx*.55,ry*.55,'#54270f',.85,-13)};
  if(melt){patch(27,-20,22,14,1);patch(14,18,17,14,0);patch(33,34,9,16,0);patch(42,6,11,18,0)}else{patch(22,19,24,16,1);patch(36,-20,18,12,0);}
  let d='',h='';for(let i=0;i<6;i++){const[x,y]=U(R(4,40),R(-28,30)),r=R(1.5,3.500);d+=`M${n(x-r)} ${n(y)}q${n(r)} ${n(r*1.3)} ${n(2*r)} 0`;h+=`M${n(x-r*.6)} ${n(y-1.2)}q${n(r*.6)} ${n(-r*.6)} ${n(r*1.2)} 0`}a.line(d,'#8a4a18',1.2,.45).line(h,'#fffdf2',1.3,.8);
  a.soft(...U(12,-22),16,8,'#ffffff',.85,-20)});
 // rounded end face, seen at a slant
 const end=S([U(48,-27),U(54,-18),U(56,0),U(54,19),U(48,27),U(43,18),U(41,0),U(43,-18)]);
 a.p(end,a.lg(...U(42,-22),...U(54,24),['#fff1cf',0],['#f0cd8c',.55],['#cf9448',1]),'opacity=".92"');
 a.soft(...U(48,-6),9,17,'#c9822e',.5,-13);
 a.e(...U(50,0),3,5,'#7a4a1c',-13,.75);
 a.line(S([U(4,-25),U(13,-30),U(28,-28)],false),'#fff',3,.85);
 if(melt){a.line(S([U(32,38),U(32,46)],false),'#fff6da',2.4,.9)}
};
const rod=(u0,u1,w)=>{const q=S([T(u0,-w,1),T(u1,-w*.8),T(u1+7,0,1),T(u1,w*.8),T(u0,w,1)]);a.p(q,a.lg(...T(u0,-w),...T(u0,w),['#f3dcae',0],['#d6ae74',.5],['#8d6638',1]))};
puff(70,true);rod(120,146,5);puff(142,false);rod(192,218,4);
add({id:'marshmallow',label:'Toasted marshmallows',finish:'puffy',w:230,h:110,svg:a.out()});
}

// Hiker's rucksack. (a) canvas sack with a lid flap held by two leather straps with metal buckles; pocket below; bedroll strapped on top showing its rolled end; enamelled tin mug with handle and dark rim; shoulder strap joins top and bottom.
// (b) satchel, suitcase, rubbish bin. (c) the bedroll on top with a spiral end, the flap and two buckles.
{ const a=A(170,220),G=['#9aad6a','#6c8046','#43542c'],Lr=['#c08a52','#8c5a30','#553418'];
const leather=(d,w)=>a.line(d,Lr[2],w).line(d,Lr[1],w-3);
// shoulder strap looping out on the left, carry handle
leather('M32 62Q9 76 12 122Q13 166 32 192',9);
// side pocket
const sp=S([[18,126],[34,118],[44,130],[44,196],[30,200],[17,190],[13,156]]);a.p(sp,a.lg(14,120,42,196,G[1],G[2]));
const sf=S([[15,124],[34,115],[44,122],[42,142],[30,146],[15,140]]);a.p(sf,a.lg(16,118,42,146,G[0],G[2])).line(sf,G[2],1.4);
const bag=S([[30,54],[50,44],[84,40],[118,44],[136,56],[144,100],[148,160],[144,200],[132,212],[84,215],[38,212],[26,198],[23,150],[24,96]]);
a.p(bag,a.lg(30,60,146,190,[G[0],0],[G[1],.45],[G[2],1]));
a.clip(bag,()=>{a.soft(46,150,14,54,'#d3dfa0',.55,4).soft(138,150,16,66,'#202a12',.6).soft(84,214,70,14,'#202a12',.7).soft(84,128,60,12,'#202a12',.55);a.line('M32 197Q84 206 140 197','#2f3b1d',2,.8)});
// front pocket
const pk=S([[46,144],[84,140],[122,144],[126,190],[116,201],[84,203],[52,201],[42,190]]);
a.soft(86,204,44,8,'#1c2410',.6);a.p(pk,a.lg(46,142,122,200,[G[0],0],[G[1],.55],[G[2],1]));
const pf=S([[42,142],[84,136],[126,142],[124,160],[84,170],[44,160]]);a.p(pf,a.lg(60,136,100,170,['#a6b975',0],[G[1],1])).line('M47 157Q84 167 121 157','#dbe3b0',1,.7,'stroke-dasharray="3 4"').line(pf,G[2],1.4,.8);
// lid flap
const flap=S([[30,56],[52,46],[84,43],[116,46],[136,58],[140,92],[138,116],[120,128],[84,132],[48,128],[30,116],[28,90]]);
a.line('M29 118Q84 142 139 118','#1f2910',5,.55);
a.p(flap,a.lg(34,48,136,130,['#adbf7c',0],['#778b4d',.45],['#4d5f32',1]));
a.clip(flap,()=>{a.soft(62,66,32,14,'#e1ebb4',.7,-12).soft(134,100,14,40,'#263015',.55)});
a.line('M34 112Q50 124 84 127T134 112','#dbe3b0',1.1,.75,'stroke-dasharray="3 4"').line(flap,G[2],1.6,.8);
// straps and buckles
for(const x of[58,110]){leather(`M${x} 48Q${x-1} 100 ${x} 168`,13);a.line(`M${x-3} 52V164`,Lr[0],1,.8,'stroke-dasharray="2 4"');a.p(S([[x-7,166,1],[x+7,166,1],[x,178,1]]),Lr[1]);
 a.p(`M${x-10} 134h20v18h-20Z`,'none','stroke="#5e4a22" stroke-width="5" stroke-linejoin="round"').line(`M${x-10} 134h20v18h-20Z`,'#e5c56c',2.6).line(`M${x} 134v13`,'#f7e3a0',2.6);a.e(x,158,1.6,1.6,'#2e1c0c')}
// bedroll
const roll=S([[20,14],[60,8],[110,8],[146,12],[152,32],[146,54],[110,52],[60,54],[20,56],[10,36]]);
a.p(roll,a.lg(0,8,0,56,['#e07a55',0],['#b4452f',.5],['#70261f',1]));
a.clip(roll,()=>{for(const x of[38,128])a.limb([[x,4,9],[x+2,58,9]],'#efd9a8');for(const x of[50,116])a.limb([[x,4,3],[x+2,58,3]],'#3c4f63');a.soft(70,16,50,7,'#ffd9bd',.6)});
a.e(20,35,12,21,a.lg(10,16,30,56,'#d9684a','#8c3022')).line('M20 35q4-1 4 3q-1 5-6 3q-6-4-3-11q5-8 11-2q5 10 0 18q-8 8-14-4q-4-12 2-20','#f0cf9e',1.8,.95);
for(const x of[58,110]){leather(`M${x} 7Q${x+4} 30 ${x} 56`,11);a.line(`M${x-2} 12Q${x+1} 30 ${x-2} 48`,Lr[0],1,.8)}
// tin mug, its handle through a leather loop
const mug=S([[125,146,1],[153,146,1],[152,176],[147,182],[130,182],[126,176]]);
a.line('M152 154q13 0 11 12q-2 11-12 9','#33455c',8).line('M152 154q13 0 11 12q-2 11-12 9','#e8eff4',4);
a.p(mug,a.lg(125,0,153,0,['#f8fbfc',0],['#cfdbe4',.45],['#76889b',1]));a.soft(132,164,4,16,'#fff',.95);
a.e(139,146,14,4.500,'#33455c').e(139,146.600,10.500,2.600,'#8496a8').line('M128 178q11 4 22 0','#33455c',2.400,.9);
leather('M138 130Q162 132 161 156',7);a.e(138,130,5,5,'#e5c56c').e(138,130,2,2,'#5e4a22');
add({id:'backpack',label:"Hiker's rucksack",finish:'vinyl',w:170,h:220,svg:a.out()});
}

// Little brown bat. (a) wing is skin over arm and four long fingers, thumb claw free at the wrist; membrane scallops between tips and reaches the legs and tail; fur glossy brown; ears rounded-pointed with a small tragus; tiny eyes.
// (b) bird, butterfly, flying fox. (c) scalloped edge with visible finger bones, two ears, tail membrane and feet.
{ const a=A(230,120);
const wing=S([[108,52],[92,40],[76,28],[60,12],[55,6,1],[50,12],[34,13],[18,22],[5,40,1],[16,45],[21,57],[20,74,1],[34,70],[44,79],[48,97,1],[60,89],[73,93],[80,109,1],[88,98],[101,95],[112,86]]);
const tm=S([[106,80],[124,80],[128,96],[122,101],[115,113,1],[108,101],[102,96]]);
a.p(tm,a.lg(115,80,115,113,'#6b4838','#42291f'));a.line('M115 82L115 111','#2e1b13',2);
a.mirror(115,()=>{a.p(wing,a.lg(30,8,90,108,['#8f6450',0],['#684535',.45],['#3f281e',1]));
 a.clip(wing,()=>{a.soft(40,34,26,18,'#c08a6c',.6,-30).soft(92,70,20,30,'#2c1a12',.6);
  a.line('M50 60q-6 8-4 18M94 60q-14 14-13 36','#b9876a',.8,.55);
  a.line('M57 17Q26 16 6 40M57 17Q40 40 21 73M57 17Q58 55 48 96M57 17Q76 52 80 108','#2e1b13',2.6,.9).line('M56 16Q26 15 7 38M56 17Q40 39 22 71M57 20Q56 55 47 94M59 21Q76 52 79 106','#c89878',1,.85)});
 a.line('M108 56L83 41L57 16','#2e1b13',6).line('M108 54L83 39L57 14','#a5755a',3);
 a.line('M57 14q2-8 9-8','#2e1b13',2.6);
 a.line('M108 90L100 102M100 102l-6 3M100 102l-3 6M100 102l1 7','#3a2418',2.4)});
const body=tufted([[100,50],[115,44],[130,50],[136,66],[132,82],[124,92],[115,95],[106,92],[98,82],[94,66]],[3,4,7,8],3);
a.p(body,a.lg(100,46,132,92,['#b07c50',0],['#85572f',.5],['#52321b',1]));
a.clip(body,()=>{a.soft(115,74,13,18,'#d3ab7c',.85).soft(100,56,8,14,'#dba877',.5);a.fur(body,16,(x,y)=>90+(x-115)*1.4,7,'#3f2513',.8,.55).fur(body,16,(x,y)=>90+(x-115)*1.4,6,'#edca9a',.7,.55)});
// ears, head
for(const k of[-1,1]){const X=v=>115+k*v;a.p(S([[X(5),30],[X(11),15],[X(21),5],[X(27),12],[X(26),28],[X(17),40]]),'#4a2f1f');a.p(S([[X(10),30],[X(14),18],[X(21),10],[X(23),16],[X(22),28],[X(16),34]]),a.lg(X(14),12,X(20),34,'#a8705e','#6b4336'));a.limb([[X(14),34,4],[X(17),22,1]],'#c59078')}
const head=S([[97,42],[101,31],[111,25],[115,21,1],[119,25],[129,31],[133,42],[136,49,1],[128,52],[122,60],[115,63],[108,60],[102,52],[94,49,1]]);
a.p(head,a.lg(100,26,130,60,['#b88457',0],['#8d5e35',.55],['#5e3b22',1]));
a.clip(head,()=>{a.fur(head,28,(x,y)=>Math.atan2(y-50,x-115)*57.3,5,'#452914',.7,.55);a.soft(115,52,10,9,'#5a3a2a',.9).soft(106,32,9,5,'#e8c092',.7)});
a.eye(106.500,42,3.400,null,'#120b08').eye(123.500,42,3.400,null,'#120b08');
a.p(S([[109,50],[112,47],[115,49],[118,47],[121,50],[118,54],[115,55],[112,54]]),'#2b1a14').e(112.300,50.500,1.2,1,'#0c0706').e(117.700,50.500,1.2,1,'#0c0706').e(114,48.500,1.800,.8,'#8d6a5c');
a.line('M111 58.500Q115 60 119 58.500','#2b1a14',1.2);
add({id:'bat',label:'Little brown bat',finish:'vinyl',w:230,h:120,svg:a.out()});
}

// Brass compass. (a) round brass case with hinged lid standing open; white card under glass; star rose with long cardinal points; evenly spaced degree ticks; pivoted needle, red half and blue half; bail ring opposite the hinge.
// (b) pocket watch, locket, button. (c) eight-point star and the two-colour diamond needle, no hands or numerals.
{ const a=A(150,150),B=['#fff0b0','#d9ac48','#9a6f22','#5e4010'];
const cx=89,cy=91,r=51;
// bail ring, hinge
a.line('M123 125q12-2 17 8q4 11-6 12q-11 1-13-14','#5e4010',8).line('M123 125q12-2 17 8q4 11-6 12q-11 1-13-14','#dcb04c',4.4).line('M126 124q9-1 13 6','#fff0b0',1.6);
// open lid, a circle seen at a slant
a.e(42,40,40,33,a.lg(14,10,70,70,[B[0],0],[B[1],.4],[B[2],.8],[B[3],1]),-40);
a.e(42,40,32,25,a.lg(22,16,62,64,[B[3],0],[B[2],.4],[B[0],1]),-40);
a.line('M18 44q3-24 30-27',B[0],3,.9);a.soft(34,28,16,9,'#fff',.6,-40);
// hinge barrel between lid and case
a.limb([[48,73,13],[70,51,13]],a.lg(54,58,66,70,B[0],B[3]));a.line('M53 63l7 7M62 54l7 7',B[3],1.8).line('M50 70l17-17',B[0],1.6,.9);
// case
a.e(cx+1.500,cy+2,r,r,B[3]);a.e(cx,cy,r,r,a.lg(cx-r,cy-r,cx+r,cy+r,[B[0],0],[B[1],.35],[B[2],.75],[B[1],1]));
a.e(cx,cy,r-6,r-6,a.lg(cx-r,cy-r,cx+r,cy+r,[B[3],0],[B[1],.6],[B[0],1]));
a.e(cx,cy,r-9,r-9,a.rg(cx-12,cy-14,r+8,['#fffef8',0],['#f6efdc',.65],['#d9cdb0',1]));
const pt=(g,d)=>[cx+Math.sin(g/57.3)*d,cy-Math.cos(g/57.3)*d],q=p=>n(p[0])+' '+n(p[1]);
let t='',u='';for(let i=0;i<48;i++){const g=i*7.5,d=`M${q(pt(g,40))}L${q(pt(g,i%6?37:34.500))}`;i%6?t+=d:u+=d}a.line(t,'#5a4a34',.8,.9).line(u,'#2c2318',1.8);
a.line(`M${cx} ${cy-29}a29 29 0 1 0 .1 0`,'#b08a3e',1,.8);
const ray=(g,L,w,c1,c2)=>{a.p(`M${q(pt(g,L))}L${q(pt(g-90,w))}L${cx} ${cy}Z`,c1).p(`M${q(pt(g,L))}L${q(pt(g+90,w))}L${cx} ${cy}Z`,c2)};
for(const g of[45,135,225,315])ray(g,23,6,'#d9b766','#8a6a2a');for(const g of[0,90,180,270])ray(g,33,7,'#5b5346','#23201a');
a.p(`M${q(pt(0,39))}l4-7h-8Z`,'#23201a');
// needle
ray(32,37,6.500,'#f0553c','#a8201a');ray(212,37,6.500,'#4a86c8','#1c4478');
a.e(cx,cy,5.500,5.500,a.rg(cx-2,cy-2,7,'#fff2b8','#8a601a')).e(cx-1.500,cy-1.500,1.500,1.500,'#fff');
// glass
a.line(`M${q(pt(280,36))}A36 36 0 0 1 ${q(pt(350,36))}`,'#fff',5,.7).line(`M${q(pt(118,37))}A37 37 0 0 1 ${q(pt(150,37))}`,'#fff',2.4,.7);a.soft(cx-16,cy-22,22,13,'#fff',.45,-38);
add({id:'compass',label:'Brass compass',finish:'foil',w:150,h:150,svg:a.out()});
}

// Great horned owl. (a) wide-set ear tufts; orange-yellow eyes with black pupils; rusty facial disc with dark rim; white throat bib; fine horizontal bars on a pale breast; thick feathered feet with black talons.
// (b) cat, long-eared owl, eagle owl. (c) tufts set at the corners, white bib and crossbars.
{ const a=A(170,230);
// stump
const stump=S([[36,184,1],[134,184,1],[136,204],[146,218],[164,224,1],[132,222],[118,225,1],[100,220],[70,225,1],[52,220],[30,225,1],[8,222],[26,214],[34,202]]);
a.p(stump,a.lg(30,0,146,0,['#a9835c',0],['#77573a',.5],['#3f2c1e',1]));
a.clip(stump,()=>{let d='';for(let i=0;i<13;i++){const x=38+i*7.800;d+=`M${n(x)} ${n(190+R(0,8))}q${n(R(-4,4))} 14 ${n((x-85)*.12)} ${n(R(20,34))}`;}a.line(d,'#332215',2.2,.75)});
a.e(85,184,49,11,a.lg(40,176,130,194,'#efd6a6','#b08a58')).line('M58 184a27 6 0 1 0 54 0M72 184a13 3 0 1 0 26 0a13 3 0 1 0-26 0M46 184a39 8.500 0 0 0 30 8','#8c6538',1.2,.75);
// tail behind
const tail=S([[108,152],[134,160],[152,196,1],[140,199],[128,196,1],[112,182]]);a.p(tail,a.lg(108,155,150,198,'#8a6744','#4b3321'));a.clip(tail,()=>a.line('M106 170l44-8M108 180l48-8M116 192l44-10','#2f1e12',4,.8));
const body=tufted([[36,82],[56,70],[114,70],[134,82],[146,106],[148,134],[140,160],[126,176],[106,184],[85,186],[64,184],[44,174],[30,158],[22,134],[24,106]],[3,4,5,11,12,13],3);
a.p(body,a.lg(36,80,140,180,['#e8d2ac',0],['#c9a676',.5],['#8a6540',1]));
a.clip(body,()=>{a.soft(76,128,38,40,'#fff3da',.9).soft(136,150,20,44,'#3f2a18',.55).soft(85,76,52,14,'#4a301b',.7);
 let d='';for(let y=102;y<184;y+=14)for(let x=48+(y%28?0:9);x<134;x+=19){const X=Math.round(x+R(-2,2)),Y=Math.round(y+R(-2,2));d+=`M${X-6} ${Y}q3 3 6 0t6 0`}a.line(d,'#5a3b22',2,.85);
 a.line('M70 110l1 8M84 104v9M99 110l-1 8M60 100l1 7M110 100l-1 7','#4a2f1b',3.400,.8)});
// wings
const wing=(pts,f)=>{const w=S(pts);a.p(w,a.lg(f?114:24,90,f?152:62,180,f?'#8d6842':'#b28a5c',f?'#47301d':'#6b4a2d'));a.clip(w,()=>{let d='',h='';for(let y=102;y<184;y+=20)for(let x=18;x<156;x+=19){const X=Math.round(x+(y%34?8:0)+R(-2,2));d+=`M${X} ${Math.round(y+R(-2,2))}q6 9 12 0`;if(R()<.15)h+=`M${X+3} ${y-4}l4 2`}a.line(d,'#3a2413',2,.8).line(h,'#f0d9b0',2.6,.85)})};
wing([[34,88],[50,100],[52,128],[50,156],[56,184,1],[40,174],[28,152],[22,120],[24,100]]);
wing([[136,88],[122,102],[118,130],[122,158],[120,186,1],[134,174],[145,152],[150,118],[147,100]],1);
// feet over the edge
a.raw('<g id="ft">');for(const x of[66]){a.p(S([[x-12,170],[x+12,170],[x+13,184],[x,189],[x-13,184]]),a.lg(x-10,170,x+10,190,'#f2dfba','#bf9e70'));
 for(const dx of[-9,0,9]){a.line(`M${x+dx*.5} 180Q${x+dx} 183 ${x+dx} 189`,'#d9bc8c',7.500);a.line(`M${x+dx} 189q1 5-2 8`,'#1b1410',3.200)}}
a.raw('</g><use href="#ft" x="38"/>');
// head: tufts, then disc
const tuft=pts=>a.p(S(pts),a.lg(30,6,56,52,'#8a6440','#2e1d10'));
a.mirror(85,()=>{tuft([[24,56],[21,36],[15,28,1],[20,24],[17,6,1],[28,15],[32,11,1],[37,19],[50,30],[64,42]]);a.line('M22 14Q32 28 44 38','#e0bd8a',2.600,.85)});
const head=tufted([[24,62],[32,44],[52,34],[85,38],[118,34],[138,44],[146,64],[142,88],[126,104],[104,112],[85,114],[66,112],[44,104],[28,88]],[6,7,12,13],3.500);
a.p(head,a.lg(36,38,136,110,['#b8905f',0],['#8c6640',.55],['#5a3d25',1]));
a.clip(head,()=>{a.fur(head,14,(x,y)=>Math.atan2(y-72,x-85)*57.3,8,'#3b2615',1,.7,{where:(x,y)=>y<52||x<40||x>130||y>96})});
const disc=(k)=>{const X=v=>85+k*v,d=S([[X(2),56],[X(18),48],[X(40),50],[X(52),66],[X(48),86],[X(32),98],[X(12),96],[X(3),84]]);a.p(d,a.rg(X(24),70,32,['#f6c58a',0],['#d8904f',.6],['#ad6a35',1]));a.line(S([[X(16),48],[X(40),50],[X(52),66],[X(48),86],[X(32),98],[X(14),96]],false),'#2a1a0e',3.600,.95)};
a.mirror(85,()=>{disc(-1);a.p(S([[83,62],[72,49],[58,45],[41,51,1],[55,50],[68,53],[80,66]]),'#f1dfbd')});
a.raw('<g id="ey">');for(const x of[60]){a.e(x,70,15,15,'#21140b');a.e(x,70,12.500,12.500,a.rg(x-3,66,18,['#ffd23a',0],['#f5a012',.6],['#c56a08',1])).e(x,70.500,7,7,'#0d0906').e(x-4,65.500,3.200,3,'#fff').e(x+3.500,75,1.400,1.400,'#fff',0,.7)}
a.raw('</g><use href="#ey" x="50"/>');
// beak
a.p(S([[78,78],[85,75],[92,78],[90,90],[85,99,1],[80,90]]),a.lg(78,76,92,96,'#9a958e','#2e2a28')).line('M83 80Q83 88 85 94','#dbd6cf',1.400,.8);
// white throat bib
const bib=S([[54,108],[68,103],[85,108],[102,103],[116,108],[108,117],[98,120],[90,119],[85,125],[80,119],[72,120],[62,117]]);
a.p(bib,a.lg(70,104,100,124,'#ffffff','#dfe0dd'));a.line('M66 110l4 6M80 110l2 8M92 110l-2 8M104 110l-4 6','#b4b5b4',1.200,.8);
add({id:'luna-owl',label:'Great horned owl',finish:'paper',w:170,h:230,svg:a.out()});
}
module.exports=list;
