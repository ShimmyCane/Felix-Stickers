// Part a: elephant, giraffe, plains zebra, lion, meerkat, weaver bird and nest. Plan: art/savanna-sunset/plan.md
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
{ // ---- African elephant, walking left. Checked: domed head, ear shaped like Africa over the shoulder, trunk hanging with rings, short ivory tusk, pillar legs with toenails
const a=A(286,226);
const z=a.quad({x:118,base:206,h:124,len:1.02,depth:.56,leg:.17,rump:.92,sag:-.04,neck:[25,.22],neckW:[.6,.46],head:[55,.4],type:'bear',foot:'pad',
 col:['#aaa092','#918579','#6a6058'],legCol:['#938779','#7e7267','#554b44'],footCol:'#3e3630',
 marks(part,s,at,pts){
  if(part==='body'){for(let i=0;i<3;i++){const x=158+i*24,y=124+(i%2)*18;a.line(`M${x} ${y}q5 6 1 13`,'#4e463f',1.2,.6)}}
  if(part==='leg'){const[fx,fy]=pts[pts.length-1];a.line(`M${n(fx-3)} ${n(fy-4)} l0 5M${n(fx+3)} ${n(fy-4)} l0 5`,'#e6ddd0',1.4,.8)}
 }});
// ear shaped like Africa: wide at the top, narrow at the tip
const c=z.at(.3,.02);
a.p(S([[-30,-30],[-8,-40],[16,-36],[30,-22],[24,-6],[14,6],[12,26],[5,42,1],[-6,32],[-14,12],[-32,6],[-38,-12]].map(([u,v])=>[c[0]+u,c[1]+v])),'#8f8478');

// trunk: hangs from the nose, curls at the tip, rings across it
const n0=z.at(1,-.12);
const tr=[[n0[0],n0[1],15],[n0[0]-4,n0[1]+22,13],[n0[0]-10,n0[1]+44,11],[n0[0]-8,n0[1]+64,10],[n0[0]-14,n0[1]+80,9],[n0[0]-24,n0[1]+86,8],[n0[0]-28,n0[1]+80,6]];
a.limb(tr,'#8e8478');
for(let i=0;i<1;i++){const y=n0[1]+30+i*26;a.line(`M${n(n0[0]-14)} ${n(y)} q8 3 16 -1`,'#4b433c',1.1,.7)}
a.p(S([[n0[0]-22,n0[1]+86,1],[n0[0]-30,n0[1]+80,1],[n0[0]-26,n0[1]+74],[n0[0]-18,n0[1]+78]]),'#6d635a');
// short ivory tusk
const tu=z.at(.9,-.32);
a.p(S([[tu[0]-2,tu[1],1],[tu[0]-4,tu[1]+26],[tu[0]-14,tu[1]+36,1],[tu[0]-8,tu[1]+18],[tu[0]+4,tu[1]-4]]),'#f4ecd8');
a.eye(...z.eye,3.4,'#4a3a30');
list.push({id:'elephant',label:'African elephant',finish:'vinyl',w:286,h:226,svg:a.out()});
}
{ // ---- giraffe, standing, neck nearly upright. Checked: two ossicones with dark tufts, patches tan-brown with cream lines between, legs pale below the knee, tufted tail
const a=A(168,316);
const z=a.quad({x:78,base:306,h:132,len:.62,depth:.4,leg:.07,rump:.88,neck:[80,1.28],neckW:[.36,.17],head:[28,.33],type:'deer',foot:'hoof',
 col:['#e8b56a','#c88a48','#9a6230'],legCol:['#f2e3c4','#ddc49a','#b29a72'],footCol:'#3a2a1e',
 marks(part,s,at,pts){
  const blob=(cx,cy,r,k)=>S(Array.from({length:6},(_,i)=>{const t=i/6*6.283,q=r*(1+.22*Math.sin(i*2.3+k));return[cx+Math.cos(t)*q*1.1,cy+Math.sin(t)*q*.9]}));
  if(part==='body'){[[96,196,12,1],[124,186,11,2],[146,200,12,3],[110,224,12,4],[138,222,11,5]].forEach(([x,y,r,k])=>a.p(blob(x,y,r,k),'#a25f2b'))}
  if(part==='leg'){const[fx,fy]=pts[pts.length-1];a.line(`M${n(fx-3)} ${n(fy-4)} l0 4`,'#4a382a',1.2,.7)}
 }});
// neck patches
const blob=(cx,cy,r,k)=>S(Array.from({length:6},(_,i)=>{const t=i/6*6.283,q=r*(1+.22*Math.sin(i*2.3+k));return[cx+Math.cos(t)*q,cy+Math.sin(t)*q*.85]}));
[[70,140,9,1],[64,114,8,2],[58,90,7,3]].forEach(([x,y,r,k])=>a.p(blob(x,y,r,k),'#a25f2b'));
// ossicones with dark tufts
const p=z.poll;
a.limb([[p[0]-3,p[1],3.4],[p[0]-5,p[1]-14,3]],'#d8b67d');
a.limb([[p[0]+4,p[1],3],[p[0]+6,p[1]-11,2.6]],'#b78a52');
// tail with a dark tuft
const[tx,ty]=z.tail;a.limb([[tx,ty,3.5],[tx+4,ty+22,3],[tx+2,ty+46,2.4]],'#c88a48');
a.eye(...z.eye,2.8,'#2a1a10');
list.push({id:'giraffe',label:'Giraffe',finish:'vinyl',w:168,h:316,svg:a.out()});
}
{ // ---- plains zebra, taken from the example and fitted to 246 x 196
const a=A(250,200),D='#2a2422';
a.raw('<g transform="scale(.984 .98)">');
const z=a.quad({x:86,base:192,h:128,len:1.15,depth:.46,neck:[50,.5],neckW:[.46,.27],head:[42,.42],type:'horse',col:['#fffdf6','#efe8da','#b9ad9b'],
 behindHead(at){const e=S([at(.02,.18),[...at(-.1,.52),1],at(.16,.3)]);a.p(e,D)},
 marks(part,s,at,pts){const st=(...q)=>a.limb(q,D);
  if(part==='body'){for(let i=0;i<7;i++){const x=76+i*13;st([x+3,60,1],[x+5,84,6.500],[x+2,112,6],[x-3,136,1])}
   for(let i=0;i<4;i++)st([183+i*2,112-i*9,1],[204,103-i*9.500,6],[236,107-i*10,3]);
   for(let i=0;i<3;i++)st([34+i*7,28+i*6,1],[44+i*7,36+i*9,5.500],[43+i*6,52+i*10,1])}
  if(part==='leg'){const p=pts[3],q=pts[4]||p;st([p[0]-p[2]*.6,p[1]+1,2.5],[(p[0]+q[0])/2+p[2]*.6,(p[1]+q[1])/2-1,1.5])}
  if(part==='head'){a.soft(...at(1,-.04),13,11,'#1d1716',1);for(let i=0;i<3;i++)st([...at(.12+i*.13,.24),1],[...at(.2+i*.12,.02),3],[...at(.1+i*.12,-.24),1])}}});
const m=S([[29,20],[38,14],[52,18],[66,32],[80,50],[88,64],[74,56],[60,42],[46,30],[36,26]]);a.p(furry(m,6,3,.2),'#f4ecdc');a.clip(m,()=>{for(let i=0;i<3;i++)a.limb([[34+i*12,8+i*10,5],[44+i*10,34+i*8,5]],D)});
const ear=S([z.at(.02,.2),z.at(-.1,.42),[...z.at(-.02,.62),1],z.at(.12,.46),z.at(.16,.26)]);a.p(ear,'#f7f0e2').line(ear,D,1.300);
a.eye(...z.eye,3.300,'#3a2417');a.e(...z.at(.94,.02),1.500,1,'#0d0a09');
const[tx,ty]=z.tail;a.limb([[tx-3,ty,6],[tx+5,ty+18,4],[tx+3,ty+42,4]],'#d9cfbd');a.p(furry(S([[tx,ty+36],[tx+7,ty+36],[tx+8,ty+58],[tx+3,ty+70],[tx-2,ty+56]]),4,3,.8),D);
a.raw('</g>');
list.push({id:'zebra',label:'Plains zebra',finish:'vinyl',w:246,h:196,svg:a.out()});
}
{ // ---- lion, male, lying down facing left with forepaws stretched out. Checked: mane round the head and shoulders, broad muzzle, amber eye, tufted tail up at the rump
const a=A(266,176);
const gold='#e2a23e',brown='#5b2e13',tan='#d9a062',cream='#f0d2a0';
// tail curled up to the right, dark tuft at the tip
a.limb([[222,134,6],[240,146,4.5],[252,134,3.5],[250,112,3],[240,98,2.5]],'#b57a3f');
a.p(S([[236,96],[244,86],[252,90],[248,100],[242,104]]),'#4a2612');
// body lying on its belly, folded haunch
a.p(S([[100,118],[114,104],[140,98],[170,96],[200,102],[222,116],[228,134],[220,148],[196,154],[160,154],[128,152],[106,146],[96,132]]),'#c98c4e');
a.p(S([[170,106],[196,100],[216,114],[224,134],[214,148],[190,152],[172,146],[162,128]]),tan);

// forepaws stretched forward, one behind the other
a.limb([[126,144,20],[92,148,14],[58,152,12]],'#c98c4e');
a.p(S([[60,144],[48,146],[38,150,1],[42,158,1],[60,160]]),'#d6a464');
a.limb([[118,136,18],[84,156,12],[52,160,11]],tan);
a.p(S([[54,154],[42,156],[34,160,1],[36,166,1],[54,166]]),'#e3b272');
// mane round head and shoulders
const mane=S([[44,46],[66,36],[88,38],[104,52],[114,72],[114,98],[108,124],[92,140],[70,146],[46,138],[30,122],[22,100],[26,72],[34,56]]);
a.p(furry(mane,5,3.4,1),'#b0692a');
a.clip(mane,()=>{a.fur(mane,16,-70,11,'#5b2e13',.8,.55);a.fur(mane,8,-60,9,gold,.8,.55,{where:(x,y)=>y<80})});
// face: broad muzzle, cream cheek, dark nose
a.p(S([[38,86],[52,78],[72,78],[90,86],[98,100],[94,116],[80,126],[60,126],[42,118],[32,104]]),tan);
a.p(S([[22,106],[30,100],[46,104],[60,112],[62,124],[48,132],[30,128],[20,118]]),cream);
a.p(S([[14,100],[24,95],[29,103],[24,112],[15,108]]),'#2a1a12');

a.eye(60,94,3.8,'#d5912a');
a.e(84,50,7,6,'#7a4a24');
list.push({id:'lion',label:'Lion',finish:'vinyl',w:266,h:176,svg:a.out()});
}
{ // ---- meerkat, upright on the hind legs with paws on the belly. Checked: dark eye patches, pointed snout, faint bands on the back, tail as a prop on the ground
const a=A(108,206);
const fur='#b8945f',fl='#dcbc86',fd='#6a4b2a',dk='#2a1c12';
a.limb([[72,170,7],[84,184,5],[94,192,4],[100,188,3],[98,180,2.5]],fd);
a.limb([[50,152,13],[44,172,9],[40,188,7]],fd);a.limb([[64,152,13],[68,172,9],[68,188,7]],fd);
a.e(38,196,9,4.5,dk).e(70,196,9,4.5,dk);
const body=S([[38,70],[52,62],[66,68],[74,88],[78,116],[76,146],[70,164],[56,172],[40,164],[32,144],[30,116],[32,92]]);
a.p(body,fur);
a.clip(body,()=>{a.soft(54,132,14,30,fl,.8,0);for(const y of[98,112,126,140]){a.line(`M28 ${y}Q54 ${y+6} 80 ${y-2}`,'#4e3218',1.6,.55)}});
a.limb([[46,82,8],[52,100,7],[60,114,6]],fur);a.e(62,118,6,5,fl);
const head=S([[8,52,1],[20,44],[30,36],[40,24],[54,20],[68,22],[78,32],[80,48],[74,62],[58,68],[42,62],[30,56],[18,56]]);
a.p(head,fur);
a.e(44,40,10,8,dk,-10,.92);
a.eye(46,42,4.2,'#c58a2e');
a.e(66,28,4.5,4.2,fd);a.e(9,52,2.4,2,dk);
list.push({id:'meerkat',label:'Meerkat',finish:'vinyl',w:108,h:206,svg:a.out()});
}
{ // ---- weaver bird and its nest: yellow male with a black face mask, clinging to a round woven nest with an entrance tube below, on a thorny twig. Checked: mask over eye and bill root, nest hangs from the twig
const a=A(168,206);
const yel='#f2c623',yd='#c9900e',blk='#1b1714';
const twig=S([[8,18],[40,14],[80,16],[120,12],[160,18],[162,24],[120,20],[80,22],[40,20],[10,24]]);
a.p(twig,'#6a4c2e');
a.line('M66 22Q66 36 62 50M104 22Q104 36 108 50','#8b6c48',1.6,.8);
const nest=S([[84,50],[108,54],[128,70],[138,94],[134,122],[118,142],[100,150],[84,152],[68,150],[50,142],[34,122],[30,94],[40,70],[60,54]]);
a.p(nest,'#d6b46e');
a.clip(nest,()=>{a.fur(nest,8,35,8,'#7a5a2c',.9,.6);});
a.p(S([[68,140],[70,166],[72,174,1],[96,174,1],[98,166],[100,140]]),'#b8914c');
a.e(84,174,12,3,'#2a1c10');
// the bird, upright, clinging to the nest
const b=a.bird({x:112,y:92,L:62,tilt:62,fat:.55,neck:[30,.12,.44],head:.24,bill:[.24,.12,0],billCol:['#4a3e36','#2a221e'],tail:.42,tailW:.14,legs:0,
 col:[yel,yd,'#8a6408'],belly:['#fbe36a','#f2c623','#b8860c'],wing:['#d9a51a','#9a6e0a','#4a3206'],headCol:[yel,yd,'#8a6408'],tailCol:['#c9900e','#8a6408','#4a3206']});
const[hx,hy,hr]=b.head;
a.p(S([[hx-hr*.95,hy-hr*.35],[hx-hr*.2,hy-hr*.7],[hx+hr*.5,hy-hr*.45],[hx+hr*.9,hy],[hx+hr*.6,hy+hr*.5],[hx-hr*.5,hy+hr*.55]]),blk);
a.e(...b.eye,2.8,2.8,'#f4ead0').e(...b.eye,1.4,1.4,'#0c0806');
list.push({id:'weaver-nest',label:'Weaver bird and its nest',finish:'glitter',w:168,h:206,svg:a.out()});
}
module.exports=list;
