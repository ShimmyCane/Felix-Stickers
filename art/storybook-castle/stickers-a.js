// Part a of the storybook-castle set: a knight in plate, his trotting war-horse, a sleeping green dragon (foil),
// a king's crown (foil), a painted heater shield and a barn owl on a stone ledge.
// Look: node tools/build_set.js storybook-castle look a <folder>
const {S,A,R,furry,flow,n}=require('../../tools/draw.js');
const list=[];
{ // ---- a knight in full plate, standing, closed visor, red plume, grounded sword. Steel with light, a blue surcoat and gold star.
// Checked: helmet about a seventh of the height, shoulders a little wider than the helm, legs in greaves to the sabatons.
const a=A(164,280);
const steel='#9aa3ad',steelD='#4b535d',steelL='#eef3f7',blue='#2a4f9a',blueD='#152c5c',gold='#d9a836',goldL='#fff0a8',red='#b3202a',redL='#e8524a';
// plume, behind the helm
const plume=S([[84,14],[92,9,1],[104,11],[112,18],[104,16],[96,21],[90,28],[84,26]]);
a.p(plume,a.lg(84,4,112,26,[redL,0],[red,.5],['#6e0f16',1]));
// far arm and far leg (darker, behind the surcoat)
a.p(S([[104,114],[118,122],[126,150],[128,176],[124,190],[114,186],[108,160],[100,136]]),a.lg(100,114,128,190,['#6b7480',0],[steelD,1]));
a.p(S([[92,206],[104,208],[110,248],[108,262],[120,268],[120,274],[100,275],[94,264],[92,246]]),a.lg(92,206,110,280,[steel,0],[steelD,1]));
// skirt of the surcoat and the cloth
const surcoat=S([[58,90],[82,84],[106,90],[112,104],[110,148],[118,196],[124,220],[98,226],[82,222],[64,228],[40,220],[46,196],[54,150],[54,104]]);
a.p(surcoat,a.lg(44,90,120,228,[blueD,0],[blue,.4],['#3a68b8',.75],['#1c3a78',1]));
a.clip(surcoat,()=>{a.soft(70,128,14,36,'#7aa2e8',.5,6).soft(104,150,10,40,blueD,.55,-8).soft(82,212,40,10,blueD,.5,0)});
// hem: gold band with a zigzag
const hem=S([[40,220],[64,228],[82,222],[98,226],[124,220],[124,228],[108,226],[98,234],[82,228],[64,236],[46,228],[40,230]]);
a.p(hem,gold);
// plain gold star on the surcoat
const star=[];for(let i=0;i<10;i++){const r=i%2?5:13,t=-Math.PI/2+i*Math.PI/5;star.push([82+r*Math.cos(t),146+r*Math.sin(t)])}
a.p(S(star),gold);
a.line('M82 136L82 140','#fff0a8',1,.6);
// belt with a steel buckle
a.p(S([[54,178],[110,176],[112,190],[52,192]]),a.lg(54,176,54,192,[steelL,0],[steel,.5],[steelD,1]));
a.p(S([[78,174],[88,174],[90,194],[78,194]]),a.lg(78,174,90,194,[goldL,0],[gold,.5],['#8a6418',1]));
// far arm (the one holding the sword is near)
// near arm, left side, hanging, gauntlet
a.p(S([[48,96],[34,104],[26,130],[24,156],[26,172],[36,176],[44,170],[46,148],[52,126],[58,108]]),a.lg(24,96,48,176,[steelL,0],[steel,.35],[steelD,1]));
a.p(S([[24,168],[34,166],[44,170],[42,184],[32,187],[22,182]]),a.lg(22,166,44,190,[steel,0],[steelD,1]));
// near leg with greave, sabaton
const legL=S([[58,214],[78,216],[80,246],[78,262],[84,268],[84,272],[56,273],[52,264],[58,256],[60,236]]);
a.p(legL,a.lg(52,214,84,282,[steelL,0],[steel,.3],[steelD,.8],['#2c333b',1]));
a.clip(legL,()=>{a.soft(62,236,5,26,'#fff',.7,0)});
a.line('M56 230L60 252M70 228L72 262','#2c333b',1.2,.6);
// near leg right, behind sword
const legR=S([[84,214],[100,216],[102,246],[100,262],[108,268],[106,273],[82,274],[80,264],[86,256],[86,236]]);
a.p(legR,a.lg(84,214,104,282,[steelL,0],[steel,.35],[steelD,.85],['#2c333b',1]));
a.line('M92 230L94 256','#2c333b',1.2,.55);
// chest and helm
const helm=S([[82,14],[100,18],[110,34],[112,50],[106,68],[98,80],[82,86],[66,80],[58,68],[52,50],[54,34],[64,18]]);
a.p(helm,a.lg(56,14,108,86,[steelL,0],[steel,.35],[steelD,.8],['#2c333b',1]));
a.clip(helm,()=>{a.soft(70,30,10,18,'#ffffff',.9,-20).soft(96,58,10,14,steelD,.55,20).soft(80,80,30,8,steelD,.6,0)});
// closed visor: a dark slit with breathing holes, and a ridge down the nose
a.p(S([[60,50],[80,46],[104,50],[106,56],[82,58],[62,58]]),'#1a1e24');
a.line('M82 46L82 84','#2f3740',1.6,.9);
for(let i=0;i<4;i++)a.e(66+i*4.6,64+i%2*2,1,1.2,'#1a1e24');
for(let i=0;i<4;i++)a.e(88+i*4.6,64+i%2*2,1,1.2,'#1a1e24');
a.line('M64 52L70 50M96 50L102 52','#ffffff',1,.7);
// shoulder plates
a.e(52,100,14,12,a.lg(40,88,64,112,[steelL,0],[steel,.5],[steelD,1]),-20);
a.e(112,100,14,12,a.lg(100,88,124,112,[steelL,0],[steel,.5],[steelD,1]),20);
a.line('M44 98Q52 104 60 98M104 98Q112 104 120 98','#2c333b',1,.7);
// sword: hand on the pommel, cross guard, blade grounded
a.p(S([[124,150],[133,150],[134,162],[124,162]]),'#2c333b');
const blade=S([[124,174],[131,172],[134,190],[134,246],[138,262,1],[132,262],[127,246],[126,190]]);
a.p(blade,a.lg(124,172,138,262,['#ffffff',0],[steelL,.2],[steel,.6],[steelD,1]));
a.line('M129 180L129 248','#ffffff',1.3,.9);
a.p(S([[112,176],[138,172],[140,180],[114,186]]),a.lg(112,172,140,186,[goldL,0],[gold,.6],['#8a6418',1]));
a.p(S([[122,162],[136,160],[138,172],[124,176]]),a.lg(122,160,138,176,[steelL,0],[steelD,1]));
// the gauntlet over the pommel
a.p(S([[116,150],[132,146],[138,156],[126,166],[114,162]]),a.lg(114,146,138,166,[steelL,0],[steel,.5],[steelD,1]));
a.line('M120 152L130 150M118 158L128 156','#2c333b',1,.7);
// steel sparkle
a.line('M108 62L110 58M106 58L108 62M104 60L110 60','#ffffff',1.2,.9);
list.push({id:'knight',label:'Knight in armour',finish:'vinyl',w:164,h:280,svg:a.out()});
}
{ // ---- a war-horse, trotting left: dapple grey, red and gold caparison with a zigzag hem, saddle, plaited mane, no rider
// Checked: neck about half the shoulder height and held high, hooves on the ground in a trot, dappling on the barrel and quarters.
const a=A(290,240);
const z=a.quad({x:112,base:222,h:112,len:1.15,depth:.46,leg:.08,rump:.98,neck:[50,.5],neckW:[.46,.27],head:[42,.42],type:'horse',foot:'hoof',walk:.7,
 col:['#ebeff2','#c9d0d7','#8a939e'],legCol:['#d9dee4','#b9c1ca','#6e7782'],headCol:['#e2e7ec','#c2cad3','#7b8590'],footCol:'#2b2521'});
const bd=z.body.d;
// caparison: red cloth with gold edge over the back and barrel, zigzag hem
const cap=S([[112,98],[124,90],[160,92],[196,96],[204,126],[198,160],[180,170],[160,160],[138,176],[118,166],[106,150],[104,118]]);
a.p(cap,a.lg(104,90,204,176,['#e8534a',0],['#a81d26',.45],['#6e0f16',1]));
a.clip(cap,()=>{a.soft(152,108,30,12,'#ffb0a0',.45,-4).soft(190,150,16,10,'#4a0a10',.5,0)});
const zig=[];for(let i=0;i<=6;i++){zig.push([106+i*15.5,i%2?158:170])}
a.line('M'+zig.map(p=>p.join(' ')).join('L'),'#e7b44a',4,.95);
a.line('M108 110Q150 104 200 112','#e7b44a',2.4,.9);
// the gold pattern on the cloth
for(let i=0;i<3;i++)a.e(124+i*22,126+(i%2)*6,2.6,3.4,'#f2c95a',0,.9);
// saddle: seat and skirt, dark leather with a light edge
const saddle=S([[124,88],[160,84],[176,96],[170,112],[148,114],[128,106]]);
a.p(saddle,a.lg(130,80,198,116,['#7a4a26',0],['#4d2c15',1]));
a.line('M130 96Q152 90 172 98','#b7834f',1.4,.8);
// girth strap and stirrup
a.p(S([[150,114],[160,116],[166,140],[160,146],[152,132]]),'#5a3418');
a.line('M166 140Q170 152 176 158','#c7a24d',2,.9);
// plaited mane along the crest of the neck, from the withers (123,110) to the poll (69,73)
a.line('M123 106Q96 84 69 70','#3c3a3a',7,.85);
for(let i=0;i<8;i++){const t=i/7,x=121-t*50,y=104-t*32;a.e(x,y,3.8,3,i%2?'#f7f1e6':'#c9c0b5',-35,.9)}
// hooves: dark, with a light sheen on the near legs
a.line('M176 222L176 232','#2b2521',2,.9);
// dapple spots over the barrel and quarters, clipped to the body
a.clip(bd,()=>{for(const [x,y,r] of [[168,130,6],[190,118,7],[214,134,5],[226,116,6],[196,150,6],[210,160,5],[232,150,5],[150,150,5]]){a.e(x,y,r,r*.8,'#6f7985',0,.5)}});
// the far legs are darker, the near are grey: the frame draws them. Dapple lighter on the chest
a.clip(bd,()=>{a.soft(140,156,24,18,'#ffffff',.5,0)});
// bridle and bit at the head: dark leather lines
a.line('M44 104Q62 90 84 84','#3a2a1f',1.6,.9);
a.e(76,86,3.5,3.2,'#d9a836',0,.95);
// a red plume between the ears
a.line('M70 66Q66 56 76 50','#e8534a',3,.85);
list.push({id:'war-horse',label:"Knight's horse",finish:'vinyl',w:290,h:240,svg:a.out()});
}
{ // ---- a green dragon asleep, curled like a cat: scales in rows, folded bat wings, small horns, tail round its nose, one curl of smoke (foil)
// Checked: head resting on the coil, closed eyes, wings folded flat along the back with scalloped edges, the tail tip wraps the nose.
const a=A(298,174);
const g1='#5fae55',g2='#2f7a3e',g3='#1b4a28',g4='#b9e27a',cr='#e9d88c';
// smoke curl above the nose
a.line('M66 40Q48 32 56 22Q64 14 60 10','#d9d4c8',3,.6);
// folded wing (behind the body)
const wing=S([[120,52],[146,36],[160,42,1],[156,54],[172,50],[176,64],[168,70,1],[184,80],[170,92,1],[168,104],[150,110],[150,126],[128,124],[132,100]]);
a.p(wing,a.lg(120,36,184,124,[g2,0],[g3,.6],['#0f2a18',1]));
a.line('M134 112Q146 84 166 66M142 118Q158 96 176 80','#6fbf68',1.3,.6);
// the long coil of the body
const body=S([[60,96],[78,74],[106,62],[140,60],[176,66],[212,72],[240,86],[256,108],[258,132],[244,148],[216,156],[182,156],[150,150],[122,144],[96,140],[74,132],[62,116]]);
a.p(furry(body,4.5,(x,y)=>1.2,1),a.lg(60,60,256,156,[g4,0],[g1,.4],[g2,.8],[g3,1]));
a.clip(body,()=>{a.soft(110,84,36,12,'#d8f2a0',.7,-6).soft(190,144,50,12,'#0f2a18',.7,0).soft(240,110,14,24,g3,.6,0)});
// scales in rows along the back and flank
for(let r=0;r<3;r++){for(let c=0;c<6;c++){const x=100+c*22+(r%2)*11,y=80+r*20;a.line(`M${x-7} ${y}Q${x} ${y-8} ${x+7} ${y}`,'#143820',1.3,.55)}}
// the tail curls round in front of the nose
const tail=S([[248,118],[258,134],[240,150],[214,158,1],[190,162],[172,164],[160,158],[168,150],[192,152],[214,146],[232,140],[240,130]]);
a.p(tail,a.lg(160,120,258,166,[g1,0],[g2,.5],[g3,1]));
a.line('M246 128Q226 150 190 150','#6fbf68',1.2,.5);
// front legs and paws under the chin
const paw=S([[70,112],[82,108],[96,118],[98,132],[88,138],[72,136],[62,130],[64,120]]);
a.p(paw,a.lg(62,108,98,138,[g4,0],[g1,.5],[g2,1]));
a.line('M70 130L68 136M80 134L80 140M90 132L92 138','#143820',1.3,.8);
// the head resting on the paws, facing left, eyes shut
const head=S([[18,96],[34,84],[56,84],[74,96],[80,116],[68,132],[44,134],[24,124],[12,110],[12,102]]);
a.p(furry(head,4,(x,y)=>1,1),a.lg(12,84,80,134,[g4,0],[g1,.4],[g2,.8],[g3,1]));
a.clip(head,()=>{a.soft(38,96,20,8,'#d8f2a0',.7,-6).soft(44,126,26,8,'#0f2a18',.7,0)});
// the muzzle and the lighter jaw
a.p(S([[14,110],[22,104],[34,108],[44,116],[42,124],[24,124],[14,118]]),a.lg(14,104,44,124,[cr,0],['#d1c181',1]));
// nostril and smoke wisp
a.e(16,104,2.3,1.6,'#0f2a18',0,.9);
// a sleeping eye: an arc with a lash
a.line('M40 100Q48 106 56 99','#0f2a18',2.4,.95);
a.line('M48 96Q50 92 54 92','#0f2a18',1,.8);
// small horns sweeping back from the brow
a.p(S([[34,84],[38,76],[44,66,1],[48,74],[50,84]]),a.lg(34,66,50,84,[cr,0],['#8a7a3a',1]));
a.p(S([[54,88],[58,80],[62,72,1],[64,80],[62,90]]),a.lg(54,72,64,90,[cr,0],['#8a7a3a',1]));
// bony ridge along the spine
a.line('M80 74Q120 60 170 64Q210 70 232 84','#d1c181',1.4,.6);
// a light rim
a.line('M68 90Q70 80 100 70','#f4ffd8',1.2,.6);
list.push({id:'dragon',label:'Green dragon asleep',finish:'foil',w:298,h:174,svg:a.out()});
}
{ // ---- a king's crown: gold, red velvet inside, pearls, sapphires and rubies set in mounts, ermine band with black flecks (foil)
// Checked: five points, the centre one tallest, each with a ball; the band is about a third of the height.
const a=A(182,144);
const gold='#e6b43e',goldL='#fff3b0',goldD='#8a6418',red='#a3152a',redL='#d9415a';
// the arches: front and sides, gold, from the band up to the points
const arch=S([[30,96],[28,70],[40,40],[58,24,1],[62,44],[76,30,1],[91,10,1],[106,30,1],[120,44],[124,24,1],[142,40],[154,70],[152,96]]);
a.p(arch,a.lg(28,10,154,100,[goldL,0],[gold,.45],[goldD,1]));
// the red velvet cap seen inside the arches
a.p(S([[44,94],[46,64],[64,46],[91,36],[118,46],[136,64],[138,94]]),a.lg(44,36,138,94,[redL,0],[red,.6],['#5a0a14',1]));
a.clip(S([[44,94],[46,64],[64,46],[91,36],[118,46],[136,64],[138,94]]),()=>{a.soft(70,62,14,12,'#ff9aa8',.45,0).soft(116,82,20,10,'#3c0610',.5,0)});
// gold arch lines over the velvet
a.line('M30 96Q40 60 58 26M154 96Q142 60 124 26M91 10Q91 40 91 96','#8a6418',1.4,.75);
// the points, each with a ball on top
for(const [x,y] of [[58,24],[91,10],[124,24]]){a.e(x,y-2,5,5,a.rg(x,y-3,6,goldL,goldD))}
a.e(40,40,3.5,3.5,a.rg(40,38,4,goldL,goldD)).e(142,40,3.5,3.5,a.rg(142,38,4,goldL,goldD));
// the band: gold with sapphire, ruby and pearl settings
const band=S([[24,96],[156,96],[160,112],[154,124],[28,124],[22,112]]);
a.p(band,a.lg(22,96,160,124,[goldL,0],[gold,.4],[goldD,1]));
a.line('M26 102L156 102M26 118L156 118','#8a6418',1.1,.6);
// ermine band: white with black flecks, along the foot
const erm=S([[22,124],[160,124],[162,134],[150,140],[32,140],[20,134]]);
a.p(erm,a.lg(20,124,162,140,['#fff9ea',0],['#f2ead8',.6],['#d8ccb0',1]));
for(let i=0;i<14;i++){const x=34+i*9+(i%2)*2,y=130+(i%3)*2;a.e(x,y,1.7,2.4,'#1b1614',0,.9)}
// gems in mounts across the band
const gems=[[44,110,'#2e6fd0'],[70,110,'#b3152a'],[92,110,'#2e6fd0'],[114,110,'#b3152a'],[138,110,'#2e6fd0']];
for(const [x,y,c] of gems){a.e(x,y,6.5,7,a.lg(x-6,y-6,x+6,y+6,[goldL,0],[goldD,1]));a.e(x,y,4.6,5.2,a.rg(x-1.5,y-1.8,4,'#ffffff',c))}
// pearls on the arches
for(const [x,y] of [[36,70],[44,56],[66,40],[82,30],[100,30],[118,40],[138,56],[146,70],[91,58],[76,80],[108,80]]){a.e(x,y,2.8,2.8,a.rg(x-1,y-1,2.4,'#ffffff','#c9c3b4'))}
// highlights on the gold
a.line('M36 66Q40 52 52 40','#ffffff',2,.9).line('M132 44Q144 56 146 70','#ffffff',1.6,.7);
list.push({id:'crown',label:"King's crown",finish:'foil',w:182,h:144,svg:a.out()});
}
{ // ---- a painted heater shield, quartered blue and gold, a plain tower in the middle, iron rim and studs, a few dents (vinyl)
// Checked: the outline is a heater (flat top, straight sides, point at the bottom), rim even all round, studs spaced evenly.
const a=A(144,174);
const blue='#2a4f9a',blueD='#152c5c',gold='#dcaa3a',goldD='#8a6418',iron='#4b535d',ironL='#a9b2bb',stone='#c9bda9',stoneD='#8c7f6a';
const outer=S([[10,14],[72,8],[134,14],[136,92],[124,122],[98,148],[72,162],[46,148],[20,122],[8,92]]);
a.p(outer,a.lg(8,4,136,168,[ironL,0],[iron,.6],['#2b313a',1]));
const face=S([[16,20],[72,15],[128,20],[129,90],[118,116],[96,140],[72,154],[48,140],[26,116],[15,90]]);
const q=(x,y,w,h,c)=>a.p(S([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),c);
a.p(face,blue);
a.clip(face,()=>{
  // gold top-right and bottom-left
  a.p(S([[72,11],[129,16],[129,90],[72,90]]),a.lg(72,11,129,90,[gold,0],['#f0cb6a',.4],[goldD,1]));
  a.p(S([[15,90],[72,90],[72,158],[48,144],[26,118]]),a.lg(15,90,72,158,[gold,0],[goldD,1]));
  a.soft(44,40,30,20,'#7aa2e8',.45,0).soft(104,68,22,30,'#fff2b8',.45,0);
});
// the plain tower in the centre: a grey keep with three merlons, a dark arched door and two slit windows
a.p(S([[58,62],[86,62],[86,112],[58,112]]),a.lg(58,62,86,112,['#e8dfcb',0],[stone,.5],[stoneD,1]));
for(const x of [58,68,78]) a.p(S([[x,50],[x+8,50],[x+8,62],[x,62]]),stone);
a.p(S([[66,112],[66,98,1],[72,90],[78,98],[78,112]]),'#2a1d14');
a.p(S([[68,72],[70,72],[70,80],[68,80]]),'#2a1d14').p(S([[76,72],[78,72],[78,80],[76,80]]),'#2a1d14');
// the rim: a band of iron round the edge with studs
a.line('M14 16Q72 10 130 16','#2b313a',1,.5);
for(const [x,y] of [[24,34],[44,26],[72,22],[100,26],[120,34],[26,62],[120,62],[22,96],[124,96],[34,122],[110,122],[50,142],[94,142],[72,152]]){a.e(x,y,3,3,a.rg(x-1,y-1,2,ironL,iron))}
// dents, a scrape of light on the rim
a.line('M96 26Q104 34 102 44','#2b313a',2,.6).line('M30 84Q36 92 34 102','#2b313a',1.8,.55);
a.line('M18 40Q22 28 36 20','#ffffff',1.6,.7);
a.p(S([[116,112],[124,108,1],[124,124],[118,118]]),'#0f1a2c','opacity=".25"');
list.push({id:'shield',label:'Painted shield',finish:'vinyl',w:144,h:174,svg:a.out()});
}
{ // ---- a barn owl on a stone ledge, front view: heart-shaped white face, gold and grey speckled back, paper finish
// Checked: heart-shaped face with dark rim to the eyes, no ear tufts, feathered legs and talons gripping the ledge.
const a=A(154,202);
const cream='#fbf4e2',creamD='#e7dcc2',gold='#d8a85a',goldD='#9a6f36',grey='#8f8d88',greyD='#56534f',beak='#e0b070';
// the ledge: a block of stone with a lit top edge
const ledge=S([[8,178],[150,176],[152,190],[146,198],[12,198],[4,190]]);
a.p(ledge,a.lg(4,176,152,198,['#b5ab98',0],['#8a806c',.6],['#5a5246',1]));
a.line('M16 184L60 184M92 186L140 186','#6e6456',1,.6);
// wings folded down the sides, speckled gold and grey
const wingL=S([[56,70],[36,84],[24,118],[24,156],[34,176],[48,172],[56,140],[60,104]]);
const wingR=S([[98,70],[118,84],[130,118],[130,156],[120,176],[106,172],[98,140],[94,104]]);
a.p(wingL,a.lg(24,70,60,176,[gold,0],[goldD,.7],['#5e4824',1]));
a.p(wingR,a.lg(94,70,130,176,[gold,0],[goldD,.7],['#5e4824',1]));
a.clip(wingL,()=>{a.soft(36,116,12,40,'#f2d89a',.5,0)});
a.clip(wingR,()=>{a.soft(118,116,12,40,'#7a5a2a',.5,0)});
// speckles on the wings: grey and dark dots
for(let i=0;i<12;i++){const x=34+(i*7)%22,y=100+(i*13)%70;a.e(x,y,1.3,1.8,i%3?'#5e4824':'#e9dfc9',0,.85)}
for(let i=0;i<12;i++){const x=104+(i*5)%22,y=100+(i*11)%70;a.e(x,y,1.3,1.8,i%3?'#4b3a1c':'#e9dfc9',0,.85)}
// the body: a pear shape, gold above, cream breast below
const body=S([[62,74],[92,74],[110,96],[118,126],[116,160],[104,180],[80,186],[52,178],[40,158],[38,126],[46,98]]);
a.p(body,a.lg(38,74,118,186,[cream,0],[creamD,.45],[gold,.7],[goldD,1]));
a.clip(body,()=>{
  a.p(S([[44,112],[62,128],[80,132],[98,126],[114,134],[116,160],[104,180],[80,186],[52,178],[40,158]]),a.lg(40,112,116,186,['#fffdf6',0],[cream,.6],[creamD,1]));
  a.soft(78,140,20,12,'#ffffff',.55,0).soft(60,96,12,20,gold,.4,0);
  for(let i=0;i<10;i++){const x=48+(i*7)%56,y=120+(i*11)%56;a.e(x,y,1.2,1.7,goldD,0,.55)}
});
// the heart-shaped face: two lobes at the top, a point at the bottom
const face=S([[77,38],[96,30],[114,36],[120,56],[114,76],[96,94,1],[77,102,1],[58,94,1],[40,76],[34,56],[40,36],[58,30]]);
a.p(face,a.lg(34,30,120,102,['#ffffff',0],[cream,.6],[creamD,1]));
a.clip(face,()=>{a.soft(56,50,20,14,'#e7dcc2',.5,0).soft(98,50,20,14,'#e7dcc2',.5,0)});
// a fine rim of gold round the face
a.line('M40 66Q40 40 58 32','#c8a36a',2,.6).line('M114 66Q114 40 96 32','#c8a36a',2,.6);
// eyes: dark rims, black pupils, a bright glint
a.e(60,60,8.2,8.4,'#1f1a16').e(60,60,6.6,6.8,'#0b0807').e(57.4,57.4,2.1,2,'#fff').e(94,60,8.2,8.4,'#1f1a16').e(94,60,6.6,6.8,'#0b0807').e(91.4,57.4,2.1,2,'#fff');
// the beak: a short hooked beak below the eyes
a.p(S([[72,70],[82,68],[88,74],[80,86,1],[76,80]]),a.lg(72,68,88,86,[beak,0],[goldD,1]));
// feather flecks round the face
a.line('M52 88Q60 92 68 88M90 88Q98 92 106 88','#c8a36a',1.2,.7);
// the chest: a dark speckle line
for(let i=0;i<6;i++){a.e(64+i*6,160+(i%3)*4,1.1,1.5,goldD,0,.6)}
// feet: feathered legs and talons gripping the ledge
a.p(S([[62,176],[72,176],[74,188],[68,192],[58,190]]),a.lg(60,176,74,192,[cream,0],[creamD,1]));
a.p(S([[84,176],[94,176],[96,188],[90,192],[80,190]]),a.lg(80,176,96,192,[cream,0],[creamD,1]));
for(const x of [56,64,70,82,90,98]){a.line(`M${x} 190L${x-2} 196`,'#4b3a2a',1.4,.9)}
list.push({id:'castle-owl',label:'Barn owl',finish:'paper',w:154,h:202,svg:a.out()});
}
module.exports=list;
