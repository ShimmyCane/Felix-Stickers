// Part a of the storybook-castle set: a knight in plate, his trotting war-horse, a sleeping green dragon (foil),
// a king's crown (foil), a painted heater shield and a barn owl on a stone ledge.
// Look: node tools/build_set.js storybook-castle look a <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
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
a.e(52,100,14,12,steel,-20);
a.e(112,100,14,12,steel,20);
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
{ // ---- knight's horse: checked: strong arched neck, trotting legs, long cloth coat (caparison) from the neck to the hocks with a zigzag hem, war saddle with high front and back, plaited mane, bridle. Not a donkey: deep neck, small ears
const a=A(290,240),G=['#f4f5f7','#c6cbd3','#7d8490'],Rd=['#e8524a','#b3202a','#5f0c18'],Au='#f0bd48';
const z=a.quad({x:98,base:231,h:146,len:1.13,depth:.47,neck:[52,.5],neckW:[.52,.32],head:[48,.42],leg:.088,type:'horse',walk:1.3,col:G,legCol:['#e4e6ea','#9aa1ac','#4d535e'],footCol:'#2f2c30',
 behindHead(at){a.p([at(.04,.2),[...at(-.06,.5),1],at(.16,.27)],'#8d949f')},marks(p,s,at){if(p==='head')a.soft(...at(1,-.02),15,12,'#5c626d',.9)}});
// tail
const[tx,ty]=z.tail;const tl=S([[tx-6,ty+2],[tx+8,ty+4],[tx+17,ty+30],[tx+13,ty+70],[tx+17,ty+92,1],[tx+4,ty+84],[tx-3,ty+50]]);a.form(tl,['#f2f2f2','#b3b8c0','#666c78'],{k:.3});a.line(`M${tx+3} ${ty+10}q9 34 4 70M${tx+8} ${ty+14}q8 34 3 62`,'#666c78',1.400,.6);
const hem=(x0,x1,y,h,k)=>{const r=[];for(let i=0;i<=k*2;i++)r.push([x0+(x1-x0)*i/(k*2),y+(i%2?h:0)+Math.sin(i*1.1)*2,1]);return r};
// body coat
const c=S([[70,96],[92,88],[120,90],[160,94],[204,90],[236,90],[256,102],[263,124],[264,150],[266,166,1],...hem(262,74,170,13,8),[66,166,1],[64,146],[60,120]]);
a.form(c,Rd,{k:.22,marks(){let d='',l='';for(const[x,t]of[[90,8],[118,-6],[146,5],[176,-5],[206,7],[234,-4]]){d+=`M${x} 104q${t} 36 ${t*.4} 78`;l+=`M${x+6} 106q${t} 36 ${t*.4} 76`}a.line(d,'#5f0c18',5,.35).line(l,'#ff8a7a',3,.35);const q=hem(268,68,162,13,8);a.line(q.map((p,i)=>(i?'L':'M')+n(p[0])+' '+n(p[1])).join(''),Au,4.500);
 let s='';for(let r=0;r<3;r++)for(let i=0;i<6;i++){const x=88+i*32+(r%2)*16,y=114+r*19;s+=`M${x} ${y-5}l3.500 5l-3.500 5l-3.500 -5z`}a.p(s,Au,'opacity=".85"')}});
// neck coat
const nk=S([[...z.at(-.02,.12)],[70,46],[88,64],[104,86],[100,104],[80,116],[58,116],[48,98],[46,78],[...z.at(.12,-.24)]]);a.form(nk,Rd,{k:.24,marks(){a.line(S([[52,72],[66,82],[88,88],[106,84]],false),'#5f0c18',4,.3);a.p('M64 66l4 6l-4 6l-4-6zM82 88l4 6l-4 6l-4-6zM62 94l4 6l-4 6l-4-6z',Au)}});a.line(S([[100,104],[80,116],[58,116],[49,100]],false),Au,3.500);
// plaited mane: a row of knots
for(let i=0;i<8;i++){const t=i/7,x=50+t*52,y=26+t*56-Math.sin(t*3.1)*6;a.form([[x-6,y],[x,y-6],[x+7,y-1],[x+4,y+7],[x-4,y+6]],['#ffffff','#c2c7cf','#707682'],{k:.4})}
// saddle and girth
a.p([[150,96,1],[164,96,1],[160,168],[150,168]],'#5b3416').p('M147 146h17v9h-17z',Au).p('M151 149h9v3h-9z','#5b3416');
const sd=S([[126,98],[124,80],[128,64],[136,62],[142,76],[156,84],[176,84],[190,76],[196,58],[205,58],[206,78],[204,98],[190,106],[164,108],[140,106]]);a.form(sd,['#b9743c','#7c4420','#3b1c0a'],{k:.24});a.line(S([[136,66],[143,79],[157,87],[177,87],[192,79],[199,62]],false),Au,2,.9);
a.p([[158,104],[176,104],[178,126],[170,136],[160,128]],'#8c5027').line('M168 130v10','#3b1c0a',3).line('M160 154q8 6 16 0l-3-14h-10z','#d9dde2',3);
// head: ear, bridle, eye
a.form([z.at(.0,.2),z.at(-.08,.4),[...z.at(-.02,.56),1],z.at(.14,.27)],G,{k:.3});
a.line(S([z.at(.62,.15),z.at(.64,-.02),z.at(.62,-.18)],false),'#7a1620',4.500).line(S([z.at(.1,.27),z.at(.2,.02),z.at(.16,-.28)],false),'#7a1620',4.500).line(S([z.at(.2,.02),z.at(.45,-.02),z.at(.64,-.03)],false),'#7a1620',3.500);for(const q of[z.at(.2,.02),z.at(.64,-.03),z.at(.62,.12)])a.e(...q,3.200,3.200,Au);
a.line(S([z.at(.8,-.12),[60,96],[92,100],[132,80]],false),'#7a1620',3);
a.eye(...z.at(.36,.1),3.600,'#2c1c14');a.e(...z.at(.94,.0),2.600,1.700,'#33353c',-40);a.line(S([z.at(.98,-.1),z.at(.86,-.1)],false),'#4a4e57',1.500,.8);
list.push({id:'war-horse',label:"Knight's horse",finish:'vinyl',w:290,h:240,svg:a.out()});
}
{ // ---- green dragon asleep: checked: curled like a cat, long-snouted head resting on its own tail, swept horns, folded bat wing with finger bones, spines down the back, scales in rows. Not a caterpillar: haunch, wing and neck all leave the mound
const a=A(298,174),G=['#a6dd6c','#4c9a3d','#1a4a26'];
const sc=(s,x0,y0,x1,y1,k,c)=>{let d='';for(let r=0,y=y0;y<y1;y+=k*.7,r++)for(let x=x0+(r%2)*k/2;x<x1;x+=k)if(inPoly(s.poly,x,y))d+=`M${n(x)} ${n(y)}q${n(k/2)} ${n(k*.75)} ${n(k)} 0`;a.line(d,c,1.300,.45)};
// spines
let sp='';for(const[x,y,g,h]of[[96,56,-125,13],[112,42,-118,15],[200,38,-80,15],[222,46,-62,15],[243,60,-45,14],[258,80,-25,13],[268,102,-8,11]]){const r=g/57.3,c=Math.cos(r),t=Math.sin(r);sp+=`M${n(x-t*8)} ${n(y+c*8)}L${n(x+c*h)} ${n(y+t*h)}L${n(x+t*8)} ${n(y-c*8)}Z`}a.p(sp,'#d9a63e').line(sp,'#8a5a1c',1.200,.7);
const b=S([[72,92],[90,62],[118,42],[158,32],[204,36],[240,58],[264,92],[268,122],[252,146],[210,156],[150,158],[100,154],[72,138],[62,114]]);a.form(b,G,{k:.34,marks(){sc(b,60,34,270,150,15,'#1a4a26')}});
const h=S([[172,92],[204,80],[236,92],[254,118],[248,144],[218,158],[182,156],[160,138],[158,112]]);a.soft(168,120,22,36,'#143a1e',.5);a.form(h,G,{k:.3,marks(){sc(h,155,84,255,150,14,'#1a4a26')}});
// folded wing
const w=S([[112,86],[122,52],[142,20],[156,5,1],[164,24],[196,16],[236,24],[272,44,1],[238,58],[236,78,1],[206,76],[196,100,1],[172,90],[146,104]]);a.soft(170,84,60,24,'#143a1e',.5);a.form(w,['#f0c56a','#c98032','#6b3713'],{k:.2});
for(const p of[[[118,92,9],[134,50,8],[156,8,4]],[[154,14,5],[200,24,3.500],[268,44,2]],[[152,20,4.500],[196,46,3],[234,77,1.600]],[[148,28,4.500],[174,62,3],[195,98,1.600]]])a.form(a.limb(p),G,{k:.5});
// neck coming forward, tail round the front
const nk=a.limb([[132,84,58],[104,86,52],[88,106,46],[84,124,40]]);a.form(nk,G,{k:.32,marks(){sc(nk,56,56,150,140,13,'#1a4a26')}});
const t=S([[262,96],[276,104],[290,128],[282,152],[254,166],[200,170],[130,170],[70,170],[34,168],[10,160],[6,154,1],[34,154],[80,152],[140,150],[200,148],[240,142],[256,124]]);a.clip(b,()=>a.soft(150,146,90,9,'#143a1e',.6));a.form(t,G,{k:.5,marks(){sc(t,10,104,290,168,13,'#1a4a26')}});
a.form([[4,146,1],[18,146],[30,155],[34,162],[24,170],[6,171,1],[13,159]],['#f7d37a','#d9a63e','#8a5a1c'],{k:.3});
// far horn, head, near horn
a.form(a.limb([[86,86,11],[108,70,8],[122,48,2]]),['#fff3cf','#dcc48c','#8f7440'],{k:.5});
const hd=S([[110,112],[106,92],[88,82],[70,84],[56,94],[40,100],[22,104],[12,114],[13,128],[24,138],[46,143],[72,148],[94,144],[106,132]]);a.clip(t,()=>a.soft(70,152,48,8,'#143a1e',.7));a.form(hd,G,{k:.3,marks(){sc(hd,78,86,112,144,11,'#1a4a26');a.soft(34,134,34,9,'#e6eaa0',.8,8)}});
a.line(S([[15,127],[34,129],[58,132],[74,128]],false),'#173f20',2.200,.8);a.e(20,112,3,2,'#173f20',-30);a.line(S([[60,108],[69,114],[80,112],[86,105]],false),'#173f20',2.800).line('M64 112l-3 4M71 115l-1 5M78 113l2 4','#173f20',1.500,.8);a.line(S([[56,101],[68,95],[84,97]],false),'#cdf08f',3,.8);
a.form(a.limb([[92,92,13],[118,82,9],[142,62,2]]),['#fff3cf','#e6cf98','#9a7d46'],{k:.5});a.form([[96,102],[110,98],[126,104,1],[114,114],[100,114]],['#f0c56a','#c98032','#6b3713'],{k:.3});
// front claw under the chin
a.form([[96,142],[116,140],[122,152],[112,160],[88,162],[82,154]],G,{k:.3});for(const x of[84,93,102])a.p([[x,154],[x+6,156],[x-3,165,1]],'#f3e3b4');
// smoke
a.line(S([[18,106],[12,92],[22,82],[30,72],[22,62],[28,52]],false),'#f2f4f4',6).line(S([[18,106],[12,92],[22,82],[30,72],[22,62],[28,52]],false),'#c7d0d2',2,.8);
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
for(const [x,y] of [[58,24],[91,10],[124,24]]){a.e(x,y-2,5,5,gold)}
a.e(40,40,3.5,3.5,gold).e(142,40,3.5,3.5,gold);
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
for(const [x,y,c] of gems){a.e(x,y,6.5,7,gold);a.e(x,y,4.6,5.2,c)}
// pearls on the arches
for(const [x,y] of [[36,70],[44,56],[66,40],[82,30],[100,30],[118,40],[138,56],[146,70],[91,58],[76,80],[108,80]]){a.e(x,y,2.8,2.8,'#fbf6ea')}
// highlights on the gold
a.line('M36 66Q40 52 52 40','#ffffff',2,.9).line('M132 44Q144 56 146 70','#ffffff',1.6,.7);
list.push({id:'crown',label:"King's crown",finish:'foil',w:182,h:144,svg:a.out()});
}
{ // ---- heater shield: checked: flat top, straight sides curving to a point, quartered blue and gold, iron rim with evenly spaced studs, one plain stone tower with three square teeth
const a=A(144,174),o=k=>S([[8+k,10+k*.9,1],[72,6+k*.9],[136-k,10+k*.9,1],[136-k,70],[124-k*.9,112],[100-k*.5,146],[72,168-k*1.2,1],[44+k*.5,146],[20+k*.9,112],[8+k,70]]);
a.form(o(0),['#d3d8dd','#7f878f','#363b42'],{k:.12});const s=o(11);
a.clip(s,()=>{a.p('M0 0h72v80H0zM72 80h72v94H72z','#2f5fb8').p('M72 0h72v80H72zM0 80h72v94H0z','#eab13a');let d='';for(const x of[28,50,94,116])d+=`M${x} 10v150`;a.line(d,'#1b2a4a',1.200,.35);let g='';for(let i=0;i<20;i++){const x=R(20,124),y=R(20,140);g+=`M${n(x)} ${n(y)}v${n(R(8,20))}`}a.line(g,'#fff2c4',1,.3);a.line('M72 0v174M0 80h144','#f6ead0',3)});
a.clip(s,()=>{for(const t of[44,34,24,14,7])a.line(s,'#0f1530',t,.1,`transform="translate(${-t*.36} ${-t*.42})"`);a.soft(44,40,34,40,'#fff',.35,-20)});
const T=S([[46,50,1],[46,36,1],[56,36,1],[56,43,1],[67,43,1],[67,36,1],[77,36,1],[77,43,1],[88,43,1],[88,36,1],[98,36,1],[98,50,1],[92,58,1],[92,104,1],[100,112,1],[100,120,1],[44,120,1],[44,112,1],[52,104,1],[52,58,1]]);
a.line(T,'#1a2036',4,.55);a.form(T,['#ffffff','#e3ded1','#8d8674'],{k:.2,marks(){a.line('M44 58h56M44 104h56M52 74h40M52 89h40M62 58v16M80 58v16M71 74v15M62 89v15M82 89v15','#8d8674',1.500,.7)}});a.p([[63,120,1],[63,100],[72,91],[81,100],[81,120,1]],'#3a3f55').p([[68,80,1],[68,68],[72,63],[76,68],[76,80,1]],'#3a3f55');
const q=o(5.5).poly;for(let i=0;i<20;i++){const[x,y]=q[Math.round(i*q.length/20)%q.length];a.e(x,y,3.200,3.200,'#4a5058').e(x-.5,y-.6,2.300,2.300,'#c5ccd2').e(x-1,y-1.200,.9,.9,'#fff')}
a.line(s,'#2a2e35',1.800,.7);a.line('M30 62l9 7M106 124l8-6','#f3f0e0',1.800,.6);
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
