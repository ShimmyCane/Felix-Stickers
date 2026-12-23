// Part b of the fire station set: a rolled hose, a fire axe, firefighter's boots, a brass bell, a hand radio, and a rescued kitten.
// Look: node tools/build_set.js fire-station look b <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- paper: a rolled canvas fire hose seen from above. Checked: a neat spiral with a thin seam between turns, the loose end running out to a brass coupling
const a=A(190,170),cx=80,cy=84,canvas='#e9bd6f',seam='#6e4a1d';
const ring=(rx,ry,k)=>{const P=[];for(let i=0;i<k;i++){const t=i/k*6.283;P.push([cx+Math.cos(t)*rx,cy+Math.sin(t)*ry])}return P};
const spiral=dr=>{const P=[],T=8*Math.PI;for(let t=0;t<=T+1e-6;t+=.3){const r=16+37*t/T+dr;P.push([cx+Math.cos(t)*r,cy+Math.sin(t)*r*.94])}return S(P,false)};
// the coil's edge, dark where the roll meets the table
const disc=S(ring(62,58,18));a.p(disc,seam);
// turns of canvas, then light on the upper turns and shade under each turn
a.line(spiral(0),canvas,8.5);
a.line(spiral(-2.4),'#fbe6b5',2,.7);
a.line(spiral(2.6),'#8f5f22',2,.6);
a.clip(disc,()=>{a.soft(cx-18,cy-20,40,30,'#fff6d8',.5,-30).soft(cx+22,cy+24,50,26,'#5a3a12',.45,-35)});
// the loose end running out, lying flat
a.limb([[cx+50,cy,9.5],[cx+70,cy,9],[cx+86,cy,9]],seam);
a.limb([[cx+50,cy,8],[cx+70,cy,7.6],[cx+84,cy,7.6]],canvas);
a.line('M133 80.5H166','#fbe6b5',1.2,.7);
// brass coupling: a hex collar, then the body and its open end
a.p(S([[162,72,1],[170,70],[172,96],[162,98,1]]),a.lg(0,70,0,98,['#e6b75a',0],['#7a4f12',1]));
const br=S([[164,76,1],[178,74],[184,78],[184,90],[178,94],[164,92,1]]);
a.p(br,a.lg(0,74,0,94,['#fff1b8',0],['#d9a441',.45],['#8c5f1a',1]));
a.line('M167 80H180','#fff8dc',1.2,.8);
a.e(184,84,3.5,9,'#f3d27e').e(184,84,1.8,5,'#3d2a0c');
// canvas weave, fine and sparse
a.fur(disc,40,(x,y)=>Math.atan2(y-cy,x-cx)*57.3+90,4,'#fff3d2',.8,.22,{where:(x,y)=>Math.hypot(x-cx,y-cy)>22});
list.push({id:'hose-reel',label:'Rolled fire hose',finish:'paper',w:190,h:170,svg:a.out()});
}
{ // ---- fire axe: checked: broad curved blade on one side of the handle, spike on the other, handle through the eye, swelling at the grip end. Not a screwdriver: the blade is the biggest part
const a=A(220,120),d=[.93,.367],q=[-.367,.93],L=(u,v,k)=>k?[66+u*d[0]+v*q[0],37+u*d[1]+v*q[1],1]:[66+u*d[0]+v*q[0],37+u*d[1]+v*q[1]];
const h=a.limb([[...L(-19,0),12],[...L(30,0),12],[...L(80,1),11],[...L(118,3),12],[...L(140,3),16],[...L(153,2),15]]);
a.form(h,['#f3d29c','#cf9a58','#7c4e22'],{k:.6,marks(){let s='';for(let i=0;i<11;i++){const p=L(-10+i*15,R(-4,4));s+=`M${n(p[0])} ${n(p[1])}q10 3 20 8`}a.line(s,'#8a5a2a',1,.6);a.p([L(104,-14),L(108,14),L(170,14),L(170,-14)],'#2c2b2e').line([L(108,-9),L(111,12)],'#e9c13e',4)}});
let g='';for(let i=0;i<5;i++){const p=L(118+i*7,-5),r=L(119+i*7,9);g+=`M${n(p[0])} ${n(p[1])}L${n(r[0])} ${n(r[1])}`}a.line(g,'#5c5b60',1.600,.9);
const H=S([L(-12,-9,1),L(-7,-16),L(-1,-32,1),L(8,-17),L(13,-9,1),L(13,10),L(20,34),L(34,58,1),L(18,66),L(2,68),L(-15,65),L(-30,57,1),L(-19,33),L(-12,10)]);
a.form(H,['#ff8068','#d8321f','#7a130c'],{k:.16,marks(){a.p([L(-40,48),L(-16,55),L(3,57),L(20,55),L(42,48),L(40,80),L(-40,80)],a.lg(...L(-20,50),...L(10,72),'#f7f9fa','#9aa5ad')).line(S([L(-28,51),L(-14,55),L(3,57),L(19,55),L(32,51)],false),'#5c656c',1.500,.7);a.p([L(-10,-20),L(-1,-36),L(10,-20)],'#b9c2c8');a.soft(...L(-8,24),7,22,'#ffc2b2',.8,20)}});
a.line([L(-11,-8),L(12,-8)],'#7a130c',1.600,.6).line([L(-11,9),L(12,9)],'#7a130c',1.600,.6);a.e(...L(0,0),2.600,2.600,'#e8d2b0');
a.p([L(-13,-6),L(-19,-6),L(-19,6),L(-13,6)],'#b98146');
list.push({id:'fire-axe',label:'Fire axe',finish:'vinyl',w:220,h:120,svg:a.out()});
}
{ // ---- vinyl: a pair of tall black rubber boots, one behind the other. Checked: yellow turnover bands, a pull strap at the back, a sole that reaches the toe
const a=A(190,190);
const boot=(dx,dy,k)=>{
 const B=S([[32+dx,14+dy],[60+dx,8+dy],[88+dx,12+dy],[96+dx,40+dy],[96+dx,108+dy],[106+dx,132+dy],[122+dx,150+dy],[124+dx,164+dy],[116+dx,176+dy],[66+dx,180+dy],[30+dx,180+dy],[22+dx,170+dy],[26+dx,150+dy],[30+dx,118+dy],[28+dx,66+dy],[26+dx,36+dy]]);
 const rub=k?['#4a4b50','#202124','#0b0b0d']:['#2e2f33','#18191c','#0a0a0c'];
 a.p(B,a.lg(24+dx,0,124+dx,0,[rub[0],0],[rub[1],.5],[rub[2],1]));
 a.clip(B,()=>{
  a.p(S([[0,26+dy,1],[200,26+dy,1],[200,40+dy,1],[0,40+dy,1]]),'#f4c81e');
  a.line(`M0 ${26+dy}H200`,'#9c7a08',1,.7).line(`M0 ${40+dy}H200`,'#9c7a08',1,.7);
  a.p(S([[0,58+dy,1],[200,58+dy,1],[200,62+dy,1],[0,62+dy,1]]),'#f4c81e');
  a.p(S([[0,164+dy,1],[200,164+dy,1],[200,170+dy,1],[0,170+dy,1]]),'#2a2a2e');
  a.soft(50+dx,84+dy,8,36,'#9a9da4',.75,0).soft(42+dx,150+dy,22,10,'#7a7d84',.45,0).soft(110+dx,140+dy,12,20,'#050506',.6,0);
  a.line(`M30 ${170+dy}H118`,'#5a5b61',1.4,.6);
 });
 // toe cap crease, heel block and tread across the sole
  a.line(`M${100+dx} ${128+dy}Q${118+dx} ${140+dy} ${118+dx} ${156+dy}`,'#3a3d44',1.2,.6);
  a.p(S([[24+dx,150+dy],[36+dx,150+dy],[36+dx,176+dy],[24+dx,174+dy]]),'#070708');
  for(let i=0;i<5;i++)a.line(`M${52+dx+i*11} ${175+dy}l5 -4`,'#3a3d44',1.2,.7);
  a.line(`M${28+dx} ${150+dy}Q${33+dx} ${162+dy} ${28+dx} ${172+dy}`,'#505460',.9,.5);
 // pull strap at the back of the top rim
 a.line(S([[30+dx,24+dy],[18+dx,16+dy,1],[24+dx,8+dy],[38+dx,14+dy]],false),'#e8c21c',3.2,.95);
};
boot(60,0,0);
boot(-10,2,1);
list.push({id:'fire-boots',label:"Firefighter's boots",finish:'vinyl',w:190,h:190,svg:a.out()});
}
{ // ---- foil: a round brass fire bell on a wall bracket, with a clapper and a short rope. Checked: shoulders that flare to a lip, a cast iron bracket and yoke, the clapper below the rim
const a=A(160,170);
const G=['#fff3b8','#f0c65a','#c28d2e','#6e4612'],I=['#7a8189','#4a5057','#262a2f'];
// cast iron wall plate, a curved arm, and the yoke that hangs the bell
a.p(S([[6,22],[12,12],[22,12],[24,62],[20,70],[10,70],[6,60]]),a.lg(6,12,24,70,[I[0],0],[I[1],.5],[I[2],1]));
a.e(14,30,2.2,2.2,'#1e2226').e(14,58,2.2,2.2,'#1e2226');
a.limb([[20,32,6],[40,26,5],[62,26,4.5],[78,32,4]],I[1]);
a.line('M22 28Q46 22 74 27','#9ba2a9',1,.6);
a.p(S([[70,30],[78,22],[92,20],[98,28],[96,38],[84,42],[72,40]]),a.lg(70,20,98,42,[I[0],0],[I[1],.5],[I[2],1]));
// the bell: a dome with shoulders that swell and flare out to a thick lip
const body=S([[84,34],[92,38],[98,46],[103,58],[110,72],[117,88],[124,102],[132,116],[138,122,1],[120,127],[84,129],[48,127],[30,122,1],[36,116],[44,102],[51,88],[58,72],[65,58],[70,46],[76,38]]);
a.p(body,a.lg(30,0,138,0,[G[0],0],[G[1],.25],[G[2],.6],[G[3],.95]));
a.clip(body,()=>{a.soft(60,78,8,30,'#fffbe6',.95,10).soft(110,100,10,26,'#5e3a0c',.6,-12).soft(84,52,16,8,'#fff8d6',.8,0)
 .line('M36 98Q84 110 132 98','#fff1c0',1.4,.6).line('M42 112Q84 122 128 112','#6e4612',1.2,.55)
 .line('M56 62Q52 80 48 110','#fff9e0',1.6,.5)});
// the lip, lit along its upper edge, and the crown boss
a.e(84,124,56,9,'#8a5e1c').e(84,122,53,7,'#e8c36a').line('M34 120Q84 110 134 120','#fff6d0',1.2,.8);
a.p(S([[72,40],[76,34],[92,34],[96,40],[90,46],[78,46]]),a.lg(72,34,96,46,[I[0],0],[I[1],.5],[I[2],1]));
// clapper on an iron stem under the lip, with a short rope tail
a.limb([[84,128,2.5],[84,138,2.5],[84,143,2.5]],I[1]);
a.e(84,147,7,7,a.rg(81,144,8,'#8a9096','#2a2e33'));
a.line(S([[84,153],[94,157],[90,162],[100,163],[104,158]],false),'#a5773f',3.2,.95).line(S([[84,153],[94,157],[90,162],[100,163],[104,158]],false),'#d8a86a',1,.6);
// a row of rivets along the lip and a knot where the rope meets the clapper
for(let i=0;i<7;i++)a.e(44+i*11,122+(i%2),1.2,1.2,'#5e3a0c',0,.5);
a.e(92,158,2.6,2.6,'#8a5a2a').line('M90 157H96','#5e3a0c',.8,.6);
list.push({id:'fire-bell',label:'Brass fire bell',finish:'foil',w:160,h:170,svg:a.out()});
}
{ // ---- vinyl: a black hand radio with a stubby aerial. Checked: a speaker grille on the upper front, a small screen under it, the channel knob on top, the orange push-to-talk button on the side, a rubber band at the foot
const a=A(110,210);
// stubby aerial on a rubber collar, rising from the top middle
a.limb([[52,58,4.5],[54,30,3],[56,12,2.8]],'#141517');
a.p(S([[46,30],[62,30],[62,44],[46,44]]),a.lg(46,0,62,0,['#2a2c30',0],['#55595f',.4],['#1a1b1e',1]));
// the body: a flat top, a wider lower half where the battery sits
const body=S([[30,56],[42,50],[68,50],[80,56],[86,74],[88,130],[90,178],[88,194],[82,201,1],[28,201,1],[22,194],[20,178],[22,130],[24,74]]);
a.p(body,a.lg(20,0,90,0,['#4a4d52',0],['#2c2f33',.5],['#17181b',.85],['#0b0c0d',1]));
a.clip(body,()=>{a.soft(34,118,8,60,'#7a7f86',.7,0).soft(84,140,8,50,'#050506',.7,0).soft(56,56,20,6,'#8c9198',.6,0)
 .p(S([[20,180],[90,180],[90,190],[20,190]]),'#050506').line('M22 182H88','#3a3d42',1,.8)});
// channel knob on the top, right of the aerial
a.p(S([[70,46],[80,44],[84,50],[76,54],[68,52]]),a.lg(68,44,84,54,['#4a4e55',0],['#1b1d21',1]));
a.line('M72 48L80 47','#8c9198',1,.7);
// speaker grille on the upper front: staggered holes in a dark panel
a.p(S([[32,64],[78,64],[80,100],[30,100]]),'#070708');
let holes='';for(let r=0;r<5;r++)for(let c=0;c<4;c++){const x=38+c*11+(r%2)*5.5,y=70+r*7;holes+=`M${x-2.6} ${y}a2.6 2.2 0 1 0 5.2 0a2.6 2.2 0 1 0 -5.2 0`}
a.p(holes,'#2e3136');
a.line('M32 64.5H78','#3b3e44',1,.8);
// small screen under the grille, pale green-grey with a glare and one battery bar
const scr=S([[36,108],[74,108],[76,122],[34,122]]);
a.p(scr,a.lg(34,108,76,122,['#c9dcc8',0],['#8aa592',.5],['#4f6656',1]));
a.soft(48,112,12,4,'#fff',.7,-10);
a.line('M40 116H66','#2e3c33',2.2,.7);
// a bar of plain keys between screen and foot, then the orange push-to-talk button on the right side
a.e(50,140,3.5,3.5,'#2a2d32').e(60,140,3.5,3.5,'#2a2d32').e(70,140,3.5,3.5,'#2a2d32');
a.p(S([[86,110],[96,110],[98,126],[86,126]]),a.lg(86,110,98,126,['#ffc48a',0],['#f26b1d',.6],['#a8400c',1]));
a.line('M88 112H94','#ffe2c0',1.2,.8);
list.push({id:'walkie-talkie',label:'Hand radio',finish:'vinyl',w:110,h:210,svg:a.out()});
}
{ // ---- puffy: a ginger kitten wrapped in a grey knitted blanket, only its head and one paw out. Checked: a head sitting down in a folded hood of blanket, a tucked corner, knit texture, a plump paw on the blanket edge
const a=A(170,160);
// the blanket: a rounded bundle with a tucked corner on the right and a hood edge where the head rests
const blk=S([[24,100],[34,88],[52,84],[70,80],[96,80],[122,84],[142,94],[152,110],[154,130],[148,148],[130,156],[100,158],[66,158],[40,154],[24,142],[18,122]]);
a.p(blk,a.lg(20,80,154,158,['#d6dce1',0],['#aab2b9',.45],['#7d858c',.8],['#5b6168',1]));
a.clip(blk,()=>{
 a.soft(56,100,28,8,'#eef2f5',.85,-6).soft(126,126,16,22,'#3e444a',.4,0).soft(88,150,60,10,'#3e444a',.4,0);
 a.line('M32 124Q62 134 92 122','#5c636a',2,.6).line('M100 150Q120 136 150 142','#5c636a',2,.5);
 a.line('M40 96Q70 90 104 92Q122 93 140 100','#666e76',1.6,.55);
});
// the tucked corner, folded back over the right side
const tuck=S([[114,84],[140,94],[126,108],[112,98]]);
a.p(tuck,a.lg(112,84,140,108,['#e4e9ed',0],['#b3bbc2',.6],['#7d858c',1]));
a.line('M116 90Q126 96 136 98','#5b6168',1,.6);
// knit texture: short loops across the blanket
a.fur(blk,24,(x,y)=>24+(x-y)*.02,7,'#e6ebef',.9,.45,{where:(x,y)=>y>96&&x>30});
a.fur(blk,16,(x,y)=>-30,5,'#4b5258',.9,.35,{where:(x,y)=>y>100});
// ears, then the head with its cheeks and tabby forehead
const earL=S([[50,56],[44,32],[50,16,1],[68,28],[74,44]]),earR=S([[122,56],[128,32],[122,16,1],[104,28],[98,44]]);
a.p(earL,a.lg(44,16,74,56,'#f2a24e','#c96a26')).p(earR,a.lg(98,16,128,56,'#f2a24e','#c96a26'));
a.p(S([[58,46],[52,32],[55,24,1],[66,34],[68,44]]),'#f2a79a','opacity=".8"').p(S([[114,46],[120,32],[117,24,1],[106,34],[104,44]]),'#f2a79a','opacity=".8"');
const head=S([[48,64],[50,46],[62,34],[80,28],[98,30],[116,38],[126,52],[126,68],[120,84],[106,94],[86,96],[68,94],[54,84]]);
a.p(furry(head,4,2.5,.5),a.lg(60,30,116,94,['#fbbb6c',0],['#ec8e3e',.5],['#c96a26',1]));
a.clip(head,()=>{
 a.soft(84,38,22,9,'#fff6e6',.8,-10).soft(74,76,14,9,'#b35a20',.35,0).soft(118,74,8,14,'#9c4818',.4,0);
 a.line('M84 34Q86 44 86 52M92 34Q90 44 90 50M78 36Q80 42 82 48M100 36Q98 42 96 48','#a24f1b',2.4,.8);
 a.p(S([[66,74],[78,70],[86,74],[94,70],[106,74],[108,84],[96,92],[86,93],[76,92],[64,84]]),a.lg(66,70,108,94,'#fff7ea','#e6d5bf'));
});
// big round eyes with catch-lights, a small pink nose, and no mouth at all
a.eye(72,62,7,'#7fb35a');a.eye(102,62,7,'#7fb35a');
a.p(S([[83,74,1],[89,74,1],[86,78]]),'#e88a8a');
// one plump paw over the blanket edge, with its toes
const paw=S([[14,126],[22,116],[34,116],[42,124],[40,136],[30,142],[16,140]]);
a.p(paw,a.lg(14,116,42,142,['#fbbb6c',0],['#ec8e3e',.6],['#c96a26',1]));
a.line('M24 128V137M31 126V137M37 127V134','#c96a26',1,.6);
a.soft(28,124,6,4,'#fff6e6',.8,0);
list.push({id:'rescue-kitten',label:'Rescued kitten',finish:'puffy',w:170,h:160,svg:a.out()});
}
module.exports=list;
