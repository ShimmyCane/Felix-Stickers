// Baking-kitchen stickers, part b: whisk, measuring jug, egg box, oven glove, cupcake, butter dish.
// Look: node tools/build_set.js baking-kitchen look b <folder> [id]
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
{ // ---- foil: balloon whisk, steel. Five things: separate wire loops of different widths crossing at the top, seen from a little above so they spread like a cage, a bound steel ferrule, a turned wooden handle, a hanging ring. Could be mistaken for a light bulb: the crossing wires and wooden handle prevent it
const a=A(110,240);
// the inside of the cage: a faint cool shade so the wires read together
a.p('M55 7C104 7 110 74 88 112C78 130 66 140 63 152H47C44 140 32 130 22 112C0 74 6 7 55 7Z',a.lg(0,0,110,150,['#e6edf0',0],['#c3cfd5',.55],['#8d9ca5',1]));
const loop=(w,top,k)=>`M${n(55-6*k)} 154C${n(55-w*.5)} 124 ${n(55-w*1.18)} 92 ${n(55-w)} 56C${n(55-w*.8)} ${top} ${n(55+w*.8)} ${top} ${n(55+w)} 56C${n(55+w*1.18)} 92 ${n(55+w*.5)} 124 ${n(55+6*k)} 154`;
for(const[w,t,f]of[[7,2,1],[17,-1,1],[27,-3,1],[36,-5,0],[44,-6,0]]){const d=loop(w,t+(f?8:0),w/44);a.line(d,'#3f4b53',f?3.4:4.4).line(d,f?'#aebbc3':'#cfdae0',f?1.9:2.7);a.line(d,'#ffffff',.9,.9,'transform="translate(-.7 -.4)"')}
// one loop turned nearly edge on, passing in front
{const d='M57 154C70 118 74 74 66 34C62 12 48 10 45 32C38 74 42 118 53 154';a.line(d,'#3f4b53',4.2).line(d,'#dfe8ec',2.6).line(d,'#ffffff',.9,1,'transform="translate(-.7 0)"')}
const f=S([[46,146,1],[64,146,1],[66,164,1],[44,164,1]]);a.p(f,a.lg(44,0,66,0,['#7f8d96',0],['#f7fafb',.32],['#9fadb5',.65],['#4b5861',1])).line('M45 151H65M45 155.500H65M45 160H65','#4b5861',1.2,.7);
const H=S([[45,164,1],[65,164,1],[63,172],[65,184],[68,200],[65,214],[58,221],[52,221],[45,214],[42,200],[45,184],[47,172]]);
a.p(H,a.lg(42,0,68,0,['#d99a5c',0],['#f0c48c',.28],['#b9763e',.66],['#6f3d1d',1]));
a.clip(H,()=>{a.line('M50 166Q48 192 51 220M56 166Q59 194 56 220M61 168Q65 196 60 218','#7d4722',1,.5).line('M42 173H68M42 209H68','#7d4722',1.6,.55).soft(50,194,3,18,'#fff3dc',.8)});
a.line('M55 221V225M49 229a6 5 0 1 0 12 0a6 5 0 1 0 -12 0','#56636c',3.6).line('M49 229a6 5 0 1 0 12 0a6 5 0 1 0 -12 0','#dde6ea',1.5);
list.push({id:'whisk',label:'Balloon whisk',finish:'foil',w:110,h:240,svg:a.out()});
}
{ // ---- vinyl: clear glass measuring jug, half full of milk. Five things: straight sides that taper to a thick glass base, an oval rim seen from above that runs out into a pouring lip, milk with its own oval surface, red measure lines as plain marks, a thick loop handle. Could be mistaken for a teacup: the lip, the lines and the height prevent it
const a=A(180,170);
// handle first: a thick glass loop that joins the wall at both ends
const hd='M128 50C152 40 171 52 169 78C167 106 150 124 124 126';
a.line(hd,'#5b8c9e',17).line(hd,'#a9d0dc',12.5).line(hd,'#d9eef4',6.500).line('M134 45C152 40 165 52 164 74','#ffffff',2.6,.95);
// back of the rim and the inside wall
const rim='M22 30C18 26 8 24 8 18C10 11 24 14 36 15C54 8 120 6 134 20C142 34 112 43 80 43C52 43 32 39 22 30Z';
const wall=S([[22,30,1],[28,70],[33,120],[37,148],[48,159],[80,164],[112,159],[122,148],[127,112],[136,26,1],[110,40],[80,43],[46,40]]);
a.p(rim,a.lg(20,10,136,40,['#d2e8ef',0],['#a4cbd8',.6],['#83b2c2',1]));
a.p(wall,a.lg(22,0,136,0,['#b4d7e2',0],['#e6f4f8',.2],['#d2e9f0',.55],['#9cc6d4',.85],['#6f9fb0',1]));
a.clip(wall,()=>{
 a.p('M10 84H150V152Q80 164 10 152Z',a.lg(28,0,130,0,['#e3e4e2',0],['#fffef9',.25],['#fbf5e8',.62],['#cfd0cc',1]));
 a.e(79,84,53,10,a.lg(28,76,130,92,'#ffffff','#ece6d8')).line('M26 84A53 10 0 0 0 132 84','#cbc6b8',1.6,.9);
 a.soft(118,124,16,44,'#8fa3aa',.55).soft(80,152,60,8,'#9aa9ad',.6);
 a.p('M30 147Q80 160 128 147V168H30Z','#a8cfdb','opacity=".85"').line('M36 148Q80 160 122 148','#f3fbfd',2,.9);
 a.p('M33 46L43 47L50 142L42 139Z','#ffffff','opacity=".75"').line('M118 48L113 138','#ffffff',2.4,.55)});
a.line('M76 58H104M84 70H103M76 94H102M84 106H101M76 118H100M84 130H99','#cf3a2c',3,.95);
a.line('M22 30Q30 92 36 146Q46 162 80 164Q112 162 122 148Q130 92 136 26','#5b8c9e',2.2,.85);
// near rim: a thick rolled edge with a light on it
a.line(rim,'#5b8c9e',5).line(rim,'#e2f2f7',2.8).line('M12 17Q24 15 37 18M52 41Q86 45 116 37','#ffffff',2.2);
list.push({id:'measuring-jug',label:'Measuring jug',finish:'vinyl',w:180,h:170,svg:a.out()});
}
{ // ---- paper: open grey pulp egg box, six eggs. Five things: the grey pulp carton with its fibres, the open lid behind, the cups under each egg, brown and cream eggs, one speckled
const a=A(240,130);
const egg=(cx,cy,c,spots)=>{const P=[];for(let i=0;i<16;i++){const t=i/16*6.283;P.push([cx+19*Math.cos(t)*(1+.1*Math.sin(t)),cy+27*Math.sin(t)])}
 a.form(P,c,{k:.3});
 if(spots)for(let i=0;i<16;i++)a.e(cx+R(-11,11),cy+R(-20,20),1.3,1.6,'#7a4a2a',0,.85);};
const BR=['#e3b48a','#c48a5a','#7d4a2a'],CR=['#fffdf6','#f3e6cf','#b9a58a'],PB=['#eedbc0','#d9b48c','#94603a'];
// open lid, pushed back
const lid=S([[10,58],[18,16],[222,16],[230,58]]);
a.p(lid,a.lg(0,16,0,58,['#e4ddd0',0],['#bdb5a6',1]));
a.clip(lid,()=>{a.fur(lid,30,0,9,'#8f877a',1,.4).fur(lid,20,0,8,'#f5f0e6',1,.6).soft(60,30,50,10,'#ffffff',.6,0).soft(140,58,90,8,'#6d665b',.5,0);
 let rib='';for(let x=24;x<=220;x+=22)rib+=`M${x} 20L${x+3} 60`;a.line(rib,'#7d7568',1.4,.45);});
a.line('M18 22Q120 14 222 22','#f4efe6',2,.8);
a.line('M12 58Q120 64 228 58','#6d665b',1.8,.7);
// back row of eggs
egg(72,66,PB);egg(144,66,CR);egg(216,66,BR);
// front row, the last one speckled
egg(36,92,BR);egg(108,92,CR,true);egg(180,92,PB);
// grey pulp carton front with its cups
// carton front with a scalloped top: each egg sits in a cup, the pulp rises between the cups
const body=S([[6,108],[6,98],[18,94],[30,102],[36,104],[42,102],[54,94],[72,92],[90,94],[102,102],[108,104],[114,102],[126,94],[144,92],[162,94],[174,102],[180,104],[186,102],[198,94],[220,94],[234,98],[234,110],[228,122],[12,122]]);
a.p(body,a.lg(0,92,0,122,['#d6cfc2',0],['#b9b1a3',.5],['#8e867a',1]));
a.clip(body,()=>{a.soft(36,108,22,6,'#4f483f',.6).soft(108,110,22,6,'#4f483f',.6).soft(180,108,22,6,'#4f483f',.6).soft(72,96,10,4,'#f7f3ea',.7).soft(144,96,10,4,'#f7f3ea',.7).soft(120,116,120,6,'#f7f3ea',.4)});
a.fur(body,40,0,7,'#7a7266',1,.45).fur(body,30,0,6,'#eee8dc',1,.6);
a.line('M18 94Q30 102 42 102M54 94Q72 91 90 94M102 102Q108 104 114 102M126 94Q144 91 162 94M174 102Q180 104 186 102M198 94Q220 93 234 98','#f2ede4',1.6,.8);
a.line(body,'#6f685d',1.6,.8);
list.push({id:'egg-box',label:'Box of eggs',finish:'paper',w:240,h:130,svg:a.out()});
}
{ // ---- puffy: quilted blue oven glove. Five things: the padded mitten with its thumb on the side, the quilted diamond stitching that puffs up, the red and white checked cuff, the hanging loop at the top, the seam where the thumb joins
const a=A(140,200);
const BL=a.lg(34,22,110,168,['#7fb4e6',0],['#3f82c8',.4],['#2a5f9c',.8],['#173f73',1]);
// a wide padded hand, its thumb a fat bulge on the left that starts well inside the body
const hand=S([[36,60],[44,36],[62,22],[86,20],[104,30],[112,50],[114,80],[112,120],[110,150],[106,168],[36,168],[32,150],[30,120],[30,90]]);
const thumb=S([[40,80],[28,70],[16,68],[9,76],[9,92],[16,108],[28,118],[42,120]]);
const hook='M62 26Q58 12 72 12Q86 12 82 24';
a.line(hook,'#173f73',6.5).line(hook,'#3f82c8',4);
a.p(thumb,BL);a.clip(thumb,()=>{a.soft(16,84,6,14,'#cfe6ff',.7,0).line('M18 76Q24 92 18 110','#0f2d52',.9,.35)});
a.line('M40 84Q30 98 40 116','#173f73',2,.8);
a.p(hand,BL);
a.clip(hand,()=>{
 for(let k=-14;k<=14;k++){const x=20+k*15;a.line(`M${x} 0L${x+210} 210`,'#17406f',1,.55,'stroke-dasharray="3 2"');}
 for(let k=-14;k<=14;k++){const x=20+k*15;a.line(`M${x} 0L${x-210} 210`,'#17406f',1,.55,'stroke-dasharray="3 2"');}
 for(let i=-2;i<12;i++)for(let j=-1;j<14;j++){const cx=28+i*15+(j%2)*7.5,cy=24+j*13;a.soft(cx,cy,7,7,'#b9dcff',.55,0)}
 a.soft(60,50,12,18,'#cfe6ff',.7,0).soft(100,120,10,30,'#0f2d52',.35,0).soft(112,150,8,20,'#0f2d52',.3,0)});
a.line('M104 40Q112 80 110 120','#0f2d52',1.6,.45);
const cuff=S([[28,164],[112,164],[114,190],[28,190]]);
a.p(cuff,'#f6f1e6');
a.clip(cuff,()=>{for(let i=0;i<8;i++)for(let j=0;j<2;j++)if((i+j)%2){const x0=28+i*10.5,y0=164+j*13;a.p(`M${x0} ${y0}H${x0+10.5}V${y0+13}H${x0}Z`,'#c8392b');}
 a.soft(70,164,50,4,'#8f9aa8',.6,0).soft(40,190,20,6,'#8f9aa8',.4,0)});
a.line(cuff,'#173f73',1.8,.85);
a.line('M30 164Q70 160 112 164','#0f2d52',2,.8);
list.push({id:'oven-glove',label:'Oven glove',finish:'puffy',w:140,h:200,svg:a.out()});
}
{ // ---- glitter: cupcake. Five things: the pleated paper case with its rim, the pink icing in three tiers with clear ridges, sprinkles, a cherry on a stem, a glossy highlight on the top
const a=A(140,160);
a.raw('<g transform="translate(70 80)scale(.9)translate(-70 -80)">');
const CASE=S([[20,98],[70,102],[120,98],[112,124],[104,152],[70,156],[36,152],[28,124]]);
a.p(CASE,a.lg(28,98,112,156,['#ffe9a3',0],['#f2c24d',.5],['#c98a22',1]));
a.clip(CASE,()=>{for(let i=-7;i<=7;i++){const x=70+i*6.5,x2=70+i*5.4;a.line(`M${x} 98L${x2} 156`,'#a8701a',1.4,.55);a.line(`M${x+1.8} 98L${x2+1.8} 156`,'#fff2c2',.9,.6)}
 a.soft(44,128,8,22,'#fff7d6',.7,0).soft(96,130,10,22,'#8a5414',.5,0)});
a.line(CASE,'#8a5414',1.4,.7);
a.e(70,98,50,6,'#fff3c4').line('M20 98Q70 106 120 98','#b98a3a',1.6,.8);
// icing, bottom tier first
const T1=S([[24,88],[30,80],[44,74],[70,72],[96,74],[110,80],[116,90],[108,102],[70,108],[32,102]]);
a.p(T1,a.lg(24,72,116,108,['#ffe6f0',0],['#f5a6c6',.5],['#c2466f',1]));
a.clip(T1,()=>{a.line('M26 92Q70 104 114 92','#ffffff',1.6,.7).line('M30 98Q70 110 110 98','#b0345c',1.2,.5);a.soft(52,82,18,6,'#ffffff',.8,-8)});
const T2=S([[34,74],[40,62],[56,54],[70,52],[84,54],[100,62],[106,74],[70,82]]);
a.p(T2,a.lg(34,52,106,82,['#ffeef5',0],['#f7b3cf',.5],['#d05882',1]));
a.clip(T2,()=>{a.line('M38 70Q70 80 102 70','#ffffff',1.5,.7).line('M40 76Q70 86 100 76','#b0345c',1.1,.5);a.soft(60,60,14,5,'#ffffff',.8,-10)});
const T3=S([[46,60],[50,44],[60,32],[70,28],[80,32],[90,44],[94,60],[70,66]]);
a.p(T3,a.lg(46,28,94,66,['#fff3f8',0],['#f7b3cf',.55],['#c2466f',1]));
a.clip(T3,()=>{a.line('M50 52Q70 58 90 52','#ffffff',1.4,.7).line('M56 46Q62 36 72 36','#ffffff',2,.8).soft(60,44,8,6,'#ffffff',.8,-20)});
// sprinkles on the icing
for(const[x,y,c,r]of[[44,84,'#5fc0e8',30],[56,96,'#ffe66b',-40],[72,88,'#7dd87d',70],[90,84,'#ffffff',10],[100,96,'#6ec2ff',-20],[60,66,'#ffe66b',50],[80,62,'#6ec2ff',-60],[52,52,'#ffffff',20],[88,56,'#7dd87d',40],[70,42,'#ffe66b',0],[66,100,'#ffffff',-30]])
 a.line(`M${x-2.2} ${y}h4.4`,c,2.4,1,`transform="rotate(${r} ${x} ${y})"`);
// cherry with stem
a.line('M70 22Q72 14 80 12','#4f7a2a',1.8);
a.e(70,24,9,9,a.rg(66,20,10,'#ffb3ad','#8a0f1a')).soft(66,20,3,2.5,'#ffffff',.9,0);
a.raw('</g>');
list.push({id:'cupcake',label:'Cupcake',finish:'glitter',w:140,h:160,svg:a.out()});
}
{ // ---- vinyl: blue-and-white china butter dish. Five things: the white china body with its blue band and dots, the rim and cream well, the golden block of butter with its side and top, a curl cut from the corner, a small knife across the front
const a=A(210,130);
const DISH=S([[14,80],[20,100],[40,114],[80,122],[128,122],[170,112],[190,96],[194,80]]);
a.p(DISH,a.lg(14,80,194,122,['#ffffff',0],['#eef2f7',.5],['#b8c6d6',1]));
a.clip(DISH,()=>{a.line('M20 102Q104 114 190 100','#2f5fa8',4,.9).line('M22 95Q104 107 188 93','#7ea4d6',1.2,.8);
 for(let i=0;i<14;i++)a.e(28+i*12,107-Math.sin(i/13*3.1)*4,1.7,1.7,'#2f5fa8',0,.85);
 a.soft(70,116,60,8,'#7d8fa6',.5,0).soft(120,96,30,10,'#ffffff',.9,0)});
a.line(DISH,'#8ea3bd',1.4,.7);
// rim: far edge, then the cream well
a.e(104,80,90,12,'#ffffff');
a.e(104,80,84,9,'#f1ecdc');
a.soft(104,76,50,4,'#c9bfa6',.5,0);
a.line('M14 80A90 12 0 0 0 194 80','#2f5fa8',2.4,.9);
// butter block: front, top, side
const FRONT='M60 40H148V80H60Z';
a.p(FRONT,a.lg(60,40,148,80,['#fff3a6',0],['#f7d25a',.45],['#d9a22a',.8],['#a8701a',1]));
a.p('M60 40L74 12H162L148 40Z',a.lg(60,12,162,40,['#fff8c8',0],['#fbe27a',1]));
a.p('M148 40L162 12V52L148 80Z','#c9902a');
a.clip(FRONT,()=>{a.soft(78,56,14,9,'#ffffff',.7,0).soft(132,70,18,9,'#a8701a',.4,0).soft(104,80,50,6,'#8a5a14',.5,0)
 .line('M64 52Q100 56 140 50','#c98f2a',1,.5).line('M66 64Q104 68 146 62','#c98f2a',1,.45).line('M64 74Q100 72 142 76','#b9832a',1.2,.45)});
a.line('M60 40V80','#fff6c0',2,.8).line('M60 40H148','#fff6c0',1.2,.8);
// the slice already cut from the top corner: a creamier, paler face
a.p('M128 12H162L148 40H134Z',a.lg(128,12,162,40,['#fffbe6',0],['#fff1b8',1]));
a.line('M134 26Q142 24 148 30','#d9a22a',1,.6);
a.line('M130 12L134 40','#b9832a',1,.5);
// one long curl shaved off the top: a rolled ribbon with its spiral end toward us
a.p('M84 27C82 15 96 8 108 11L132 14C142 16 142 30 131 32L104 34C94 36 85 34 84 27Z',a.lg(0,9,0,35,['#fffbe0',0],['#fbe27a',.5],['#d9a22a',1])).e(94,24,10,11,'#f7d25a').line('M101 27C96 33 87 30 87 23C87 16 97 14 100 20C102 25 95 28 93 24','#b9832a',1.8);
a.line('M108 13L131 16','#ffffff',2,.8);
// small knife resting across the rim: the blade lies on the near edge, the bone handle reaches out to the left
a.soft(66,92,44,5,'#5d718c',.45);
a.p('M58 84L118 74Q132 73 134 79Q126 87 112 88L60 93Z',a.lg(58,74,64,94,['#ffffff',0],['#d5dde3',.5],['#8896a2',1])).line('M60 92L112 87.500Q126 86 133 80','#5b6670',1.2,.8).line('M64 85L118 76','#ffffff',1.6,.9);
a.p(S([[8,94],[16,88],[40,86],[60,83,1],[62,94,1],[42,98],[18,103],[8,101]]),a.lg(0,84,0,103,['#fff6df',0],['#ecd3a0',.5],['#a9793f',1])).line('M22 95h.1M42 92h.1','#7d5a2a',3.4);
list.push({id:'butter-dish',label:'Butter dish',finish:'vinyl',w:210,h:130,svg:a.out()});
}
module.exports=list;
