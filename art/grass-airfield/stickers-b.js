// Part b of the Little Airfield stickers: a wooden propeller, flying goggles, a little fuel truck, a paper aeroplane, a barn swallow and a silver airship.
// Look: node tools/build_set.js grass-airfield look b <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
// a closed ring of points round a centre, for padding, rims and tyres
const ring=(cx,cy,rx,ry,k=16)=>{const p=[];for(let i=0;i<k;i++){const t=i/k*6.2832;p.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])}return p};
{ // ---- wooden propeller: checked: two blades that are half-turn copies (not mirror images), each twisting from a thick root to a broad flat tip, laminated wood showing as curved contour lines, brass sheath on the leading edge and tip, round hub with eight bolts. Not a bow tie: the twist and the brass
const a=A(288,95),Wd=['#f0bd78','#b8702f','#5a2c10'],Br=['#fff0b0','#dda93a','#80540f'];
for(const g of[1,-1]){const T=q=>q.map(([x,y,k])=>g>0?[x,y,k]:[288-x,95-y,k]);
 const s=S(T([[144,36],[164,38],[184,34],[206,22],[232,10],[258,7],[276,16],[283,34],[280,52],[266,64],[244,68],[218,64],[194,59],[166,59],[144,59]]));
 a.form(s,Wd,{k:.3,marks(){for(const[i,c]of[[0,'#8d4d1d'],[1,'#e9ac63'],[2,'#7c4218'],[3,'#dda05a'],[4,'#8d4d1d']]){const o=i*7;a.line(S(T([[150,41+o*.6],[186,40+o*.75],[212,30+o*1.15],[240,20+o*1.35],[270,22+o*1.3],[284,32+o]]),false),c,3,.6)}
  a.p(S(T([[172,60],[196,55],[220,58],[246,60],[262,54],[290,44],[290,80],[180,76]])),g>0?'#4a230c':'#ffd9a0','opacity=".28"')}});
 const b=S(T([[204,23],[232,9],[258,6],[277,15],[285,34],[281,53],[268,64],[262,54],[268,42],[266,28],[252,18],[232,19],[210,28]]));a.clip(s,()=>{a.form(b,Br,{k:.24});let d='';for(const[x,y]of[[218,20],[232,14],[246,12],[260,15],[270,24],[275,36],[272,49]]){const[u,v]=T([[x,y]])[0];d+=`M${u} ${v}h.1`}a.line(d,'#80540f',3).line(d,'#fff3c4',1.300)})}
a.form(S([[120,34],[144,30],[168,34],[172,47],[168,61],[144,65],[120,61],[116,47]]),Wd,{k:.3});
const e=(r,c)=>a.e(144,47.500,r,r,c);e(24,'#80540f');e(22.500,a.lg(126,30,162,66,...Br));e(17,a.lg(130,34,158,62,'#b8892c','#f6d67a'));let d='';for(let i=0;i<8;i++){const t=i/8*6.283+.4;const x=144+Math.cos(t)*17,y=47.500+Math.sin(t)*17;a.e(x,y,3.300,3.300,'#6a4610').e(x-.4,y-.5,2.300,2.300,'#ffe9a8')}
e(9,'#6a4610');e(7,a.lg(138,42,150,54,'#1c1410','#5a4630'));a.line('M128 37q6-8 15-9','#fff8dc',2,.9);
list.push({id:'propeller',label:'Wooden propeller',finish:'foil',w:288,h:95,svg:a.out()});
}
{ // ---- paper: flying goggles seen from the front. Two amber glass lenses in brass rims, padded leather eye surrounds, a bridge, a padded strap with a brass buckle. Checked: the lenses are level, the strap runs behind both, the rims are equal
const a=A(198,108);
const Lc=[58,54],Rc=[140,54];
// strap, behind everything
const strap=S([[5,47],[30,44],[58,46],[140,46],[168,44],[192,47],[194,61],[168,62],[140,62],[58,62],[30,63],[6,61]]);
a.p(strap,a.lg(0,44,0,63,['#7a4a2a',0],['#5a3218',.5],['#2e1a0e',1]));
a.line('M8 50Q60 47 140 49Q170 47 190 50','#b07c4e',1.2,.6);
a.line('M10 58Q60 60 140 58Q170 60 188 58','#22120a',1,.6);
// brass buckle at the right end
a.p(S([[178,40,1],[190,40,1],[190,66,1],[178,66,1]]),a.lg(178,40,190,66,'#f6dc86','#8a6321'));
a.p(S([[182,45,1],[187,45,1],[187,61,1],[182,61,1]]),'#3a2412');
// padded leather eye surrounds: lighter top, dark underside, a stitched seam
[Lc,Rc].forEach(c=>{const o=ring(c[0],c[1],45,43,24);a.p(S(o),a.lg(c[0]-40,c[1]-40,c[0]+30,c[1]+40,['#b47c4a',0],['#8a5a33',.5],['#4a2a14',1]));a.soft(c[0]-14,c[1]-22,22,8,'#e0b282',.55,-30);a.line(S(ring(c[0],c[1],40,38,24)),'#d8a86e',1.3,.7)});
// brass rims, slimmer
[Lc,Rc].forEach(c=>{a.e(c[0],c[1],34,34,a.lg(c[0]-30,c[1]-30,c[0]+30,c[1]+30,['#fdeba6',0],['#c99c3e',.5],['#7b5a1e',1]))});
// clear-tinted glass: pale centre, sky-blue then amber rim, with a dark inner edge and glints
[Lc,Rc].forEach(c=>{a.e(c[0],c[1],28,28,a.rg(c[0]-6,c[1]-7,30,'#f7fdff','#8fb9c7'));
 a.soft(c[0]+12,c[1]+14,18,14,'#c9782c',.55,0);
 a.line(S(ring(c[0],c[1],27,27,18)),'#2b3e4a',1.6,.7);
 a.e(c[0]-9,c[1]-10,10,6,'#ffffff',-30,.9);a.e(c[0]-16,c[1]-2,2.6,2,'#ffffff',-30,.9);a.e(c[0]+8,c[1]+12,5,2.4,'#ffffff',-30,.45)});
// bridge between the lenses
a.p(S([[92,48,1],[106,48],[106,60],[92,60,1]]),a.lg(92,48,106,60,'#f1d68a','#8a6321'));
// stitching on the padding
a.line(S(ring(Lc[0],Lc[1],46,44,28),false),'#e7c08a',.9,.4);
a.line(S(ring(Rc[0],Rc[1],46,44,28),false),'#e7c08a',.9,.4);
list.push({id:'flying-goggles',label:'Flying goggles',finish:'paper',w:198,h:108,svg:a.out()});
}
{ // ---- vinyl: a little old fuel truck, side view facing left. Rounded cab in red, a silver oval tank with a filler cap and straps, a hose reel at the back, chrome bumper and grille, arched wings over two spoked wheels. Checked: both wheels on one ground line, the tank sits on the chassis, windows share a sill line
const a=A(258,148);
// dark chassis, under everything
a.p(S([[6,108,1],[252,108,1],[252,122,1],[6,122,1]]),'#2a2b2e');
// silver tank
const tank=a.e(176,80,66,27,a.lg(0,52,0,108,['#f4f6f8',0],['#c3cbd3',.4],['#8c97a3',.8],['#5d6672',1]));
a.soft(160,62,40,5,'#ffffff',.9,0).soft(176,104,60,7,'#3b4148',.6,0);
[130,212].forEach(x=>a.p(S([[x-5,60,1],[x+5,60,1],[x+5,104,1],[x-5,104,1]]),'#4a4f57','opacity=".7"'));
a.e(176,53,7,4,'#c9322a').e(176,52,3,2,'#f0a098',0,.8);
// hose reel at the back of the tank
a.p(S([[222,88,1],[240,88,1],[240,108,1],[222,108,1]]),a.lg(222,0,240,0,['#e0493a',0],['#b92c20',.6],['#6e1812',1]));
a.e(231,88,9,3.2,'#8f2a20').e(231,108,9,3.2,'#6a1e16');
a.line('M224 93H238M224 98H238M224 103H238','#6a1e16',1,.6);
a.line('M240 98Q252 100 250 112Q248 120 238 118Q232 114 240 110','#2b2b2d',2.6,.95);
// red cab, rounded old shape
const cab=S([[8,96],[10,82],[24,76],[34,60],[42,38],[56,26],[74,20],[98,20],[110,26],[114,44],[114,106,1],[8,108,1]]);
a.p(cab,a.lg(0,20,0,108,['#f0584a',0],['#d8382c',.45],['#a72019',1]));
a.clip(cab,()=>{a.soft(60,30,30,5,'#ffd0c4',.7,-20).soft(40,98,40,8,'#5a120c',.55,0).soft(12,86,8,16,'#ffb8a8',.5,0)});
// glass: windscreen and side window, with reflections
const glass=q=>{const s=S(q);a.p(s,a.lg(40,30,100,56,['#d7eef5',0],['#7fb0c2',.6],['#3e6a7c',1]));a.line('M48 46L58 36M86 46L94 36','#ffffff',1.4,.75);return s};
glass([[40,56],[50,38],[66,32],[70,56]]);
glass([[76,32],[96,30],[104,46],[106,56],[76,56]]);
a.line('M76 62V104','#7e1812',1.5,.8);
a.p(S([[90,78,1],[100,78,1],[100,82,1],[90,82,1]]),'#e8e2d2');
// chrome grille, headlamp, bumper
a.p(S([[4,84,1],[14,82,1],[16,102,1],[4,104,1]]),a.lg(4,82,16,104,'#eef1f4','#7d858e'));
a.line('M7 88h6M7 93h6M7 98h6','#5b5f66',1.2,.9);
a.e(12,76,6.5,6.5,'#c9d0d6').e(12,76,4.6,4.6,a.rg(10,74,5,'#fffbe0','#e7b84a'));
a.p(S([[1,104,1],[22,102,1],[22,110,1],[3,112,1]]),a.lg(0,102,0,112,'#f1f3f5','#7d858e'));
// wheel arches, dark red, then the wheels
[62,196].forEach(x=>{const arch=[];for(let i=0;i<=10;i++){const t=Math.PI+i/10*Math.PI;arch.push([x+27*Math.cos(t),116+27*Math.sin(t)])}arch.push([x+27,124,1],[x-27,124,1]);a.p(S(arch),'#7f1c15')});
[62,196].forEach(x=>a.wheel(x,116,22,{spokes:6,tyreW:.22,rim:['#eee9dc','#a7a39b']}));
list.push({id:'fuel-truck',label:'Little fuel truck',finish:'vinyl',w:258,h:148,svg:a.out()});
}
{ // ---- paper: a folded paper dart seen from above, nose to the left. Two wings with crisp creases, the lower wing in shade, a centre fold and the nose folds drawn as lines. Checked: wings mirror about the centre fold, tips sharp, creases run from the nose
const a=A(178,108);
const up=S([[8,54,1],[46,40],[92,28],[140,18],[170,12,1],[150,40],[136,50,1],[104,56],[60,58]]);
const lo=S([[8,54,1],[60,50],[104,52],[136,58,1],[150,68],[170,96,1],[140,90],[92,80],[46,68]]);
a.p(lo,a.lg(8,50,170,96,['#d3dbe6',0],['#9aa8ba',.55],['#5f6e83',1]));
a.clip(lo,()=>{a.soft(120,84,44,9,'#3e4c60',.7,-12).soft(46,66,30,6,'#ffffff',.75,0).soft(150,80,16,8,'#f4f7fb',.5,-20)});
a.p(up,a.lg(8,30,170,70,['#ffffff',0],['#f7f9fc',.4],['#c9d4e0',1]));
a.clip(up,()=>{a.soft(80,36,44,6,'#ffffff',.95,-12).soft(140,46,30,6,'#8e9db0',.65,4).soft(60,46,24,4,'#e6edf5',.6,0)});
// card edge: a firm dark rim so the paper reads against the page
a.line(lo,'#4b5870',1.2,.75).line(up,'#4b5870',1.2,.75);
// folded tip of each wing, flipped and lit
a.p(S([[150,40],[170,12,1],[158,30]]),'#ffffff','opacity=".85"').p(S([[150,68],[170,96,1],[158,78]]),'#8e9db0','opacity=".8"');
// nose folds: a wedge on top of each wing
a.p(S([[8,54,1],[60,40],[70,54]]),'#ffffff','opacity=".5"').p(S([[8,54,1],[60,68],[70,54]]),'#c6d0dc','opacity=".5"');
// crisp creases and outline
a.line('M8 54L136 54','#6f7f95',1.4,.85);
a.line('M8 54L92 28M8 54L92 80M92 28L136 50M92 80L136 58','#6f7f95',1,.7);
a.line('M46 40L104 56M46 68L104 52','#7f8da0',.8,.5);
a.line(up,'#8a97a8',1,.6).line(lo,'#8a97a8',1,.6);
list.push({id:'paper-plane',label:'Paper aeroplane',finish:'paper',w:178,h:108,svg:a.out()});
}
{ // ---- vinyl: a barn swallow in flight, facing left, seen from the side. Glossy blue-black back, rust throat, cream belly, long pointed wings swept back, a deeply forked tail. Checked: the near wing rises from the shoulder, the far wing is darker behind it, the fork is deep
const a=A(218,138);
// far wing and far tail, darker, behind the body
const farW=S([[92,56],[116,38],[144,20],[166,8,1],[168,16],[152,36],[126,56],[106,66]]);
a.p(farW,a.lg(92,8,168,66,'#23395f','#101c35'));
a.line('M100 58Q126 42 156 20','#0c1528',1,.6);
const tail=S([[136,76],[150,84],[178,90],[208,94,1],[182,104,1],[206,124,1],[168,104,1],[146,96],[134,88]]);
a.p(tail,a.lg(134,76,210,124,['#2c4a7e',0],['#1a2d52',.6],['#0f1b33',1]));
a.line('M142 86Q176 94 200 98M150 92Q176 100 196 112','#0a1220',.9,.55);
// body: head and body as one streamlined shape
const body=S([[22,62,1],[28,53],[40,42],[56,38],[74,44],[96,54],[122,64],[150,74],[164,84],[158,94],[142,96],[118,92],[92,88],[70,84],[52,84],[38,78],[28,70]]);
a.p(body,a.lg(40,38,150,96,['#2e5290',0],['#1d355f',.6],['#12203d',1]));
a.clip(body,()=>{
 a.p(S([[60,84],[92,88],[118,94],[146,98],[150,86],[120,80],[92,74],[66,72]]),a.lg(60,70,100,96,['#f6ecd6',0],['#efe0bd',.6],['#d9c39a',1]));
 a.p(S([[26,62],[36,58],[48,64],[60,74],[58,84],[40,80],[26,72]]),a.lg(30,60,60,84,'#c4602f','#9a4420'));
 a.soft(94,50,30,5,'#8fb2e8',.7,-18).soft(126,62,16,4,'#6d93cc',.6,-8);
 a.soft(70,62,10,12,'#3c6bb0',.5,0);
});
// near wing: long and pointed
const wing=S([[80,62],[98,40],[128,20],[160,10,1],[170,12,1],[156,28],[136,46],[118,62],[102,72],[86,74]]);
a.p(wing,a.lg(80,10,170,74,['#3a63a3',0],['#22406e',.5],['#101d36',1]));
a.clip(wing,()=>{a.soft(118,36,26,5,'#9dbbe8',.6,-30);
 a.line('M92 62Q120 42 158 16M100 66Q128 46 160 24M108 68Q130 54 150 40','#0b1426',1,.7);
 a.line('M96 50Q122 34 150 14','#7ea6dc',.8,.55)});
a.line('M82 66Q96 46 160 12','#0b1426',1,.55);
// bill, eye
a.p(S([[22,61,1],[36,58],[40,63],[36,66]]),'#1b1b1b');
a.eye(44,54,3.4,'#2a1d18');
list.push({id:'swallow',label:'Barn swallow',finish:'vinyl',w:218,h:138,svg:a.out()});
}
{ // ---- foil: a silver airship, side view facing left. Long ribbed silver envelope, four tail fins, a small gondola with windows, two engine pods. Checked: the envelope is one smooth shape with a blunt nose, the gondola hangs from struts, fins sit at the tail
const a=A(318,138);
const hull=S([[9,58,1],[12,42],[30,28],[62,18],[112,12],[172,12],[216,20],[240,36],[248,56],[240,76],[216,92],[172,100],[112,100],[62,94],[30,84],[12,70]]);
// tail fins: top and bottom, then a slim pair at the back
a.p(S([[224,40],[258,22],[300,10,1],[298,30],[274,42],[246,56]]),a.lg(224,10,300,56,'#e9eef3','#8e99a6'));
a.p(S([[224,72],[258,90],[300,102,1],[296,86],[276,72],[246,58]]),a.lg(224,58,300,102,'#dbe2ea','#6f7a88'));
a.p(S([[238,52],[276,50],[302,54,1],[276,62],[240,62]]),a.lg(238,50,302,62,'#f2f5f8','#7f8a97'));
a.p(S([[262,44],[272,30],[280,26,1],[276,48]]),'#a9b4c0','opacity=".75"');
a.p(hull,a.lg(0,12,0,100,['#fbfdff',0],['#d7dee6',.35],['#9ea9b5',.7],['#66717e',1]));
a.clip(hull,()=>{
 a.soft(150,26,80,6,'#ffffff',.9,-2).soft(150,96,80,8,'#4b5561',.5,0).soft(60,40,30,4,'#ffffff',.7,-10);
 [[44,26,88],[74,18,96],[104,13,100],[134,12,100],[164,13,100],[194,18,96],[222,30,80]].forEach(([x,t,b])=>a.line(`M${x} ${t}Q${x+5} 56 ${x} ${b}`,'#7c8794',1.2,.55));
 a.line('M18 60Q120 52 246 56','#ffffff',1,.5);
});
a.line(S([[12,42],[30,28],[62,18],[112,12],[172,12],[216,20],[240,36],[248,56]],false),'#5d6876',1,.6);
// gondola under the hull, with windows and struts
a.p(S([[110,96],[170,96],[176,104],[178,114],[170,120],[112,120],[104,114],[104,104]]),a.lg(0,96,0,120,'#d4dbe3','#6b7684'));
[116,128,140,152,164].forEach(x=>a.e(x,108,3.6,3.2,'#2b3e52').e(x-1,107,1,.9,'#cfe6f2',0,.8));
a.line('M120 96V104M166 96V104','#5d6876',2.5,.95);
// two engine pods under the wing
a.e(78,96,15,8,a.lg(63,88,93,104,'#c7cfd8','#6b7684'));
a.e(204,94,15,8,a.lg(189,86,219,102,'#c7cfd8','#6b7684'));
a.e(64,96,3,6,'#4b5560').e(190,94,3,6,'#4b5560');
list.push({id:'airship',label:'Silver airship',finish:'foil',w:318,h:138,svg:a.out()});
}
module.exports=list;
