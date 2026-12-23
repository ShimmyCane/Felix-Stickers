// Willow pond, part a: six stickers. Mallard taken over from the example, fitted to 240x150.
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- bird: mallard drake, swimming. Checked: bottle-green head, white collar, chestnut breast, pale grey sides, black curled tail feathers, yellow bill
const a=A(240,150);
const b=a.bird({x:138,y:88,L:150,tilt:2,fat:.5,neck:[64,.26,.32],head:.155,bill:[.2,.085,-.1],billCol:['#ecd05a','#a98a1e'],tail:.14,legs:0,col:['#d9d8d2','#b9b7b0','#8b8880'],belly:['#efeeea','#d2d0c8','#8f8b82'],wing:['#b3a48d','#8a7a64','#5a4d3e'],headCol:['#4db080','#1d6a48','#0d3626'],
 marks(part,s,{T,C,hr,N}){if(part==='body'){a.p(furry(S([N(.6,26,1),N(.6,26,-1),T(-.62,-.05),T(-.5,-.42),T(-.24,-.34),T(-.2,.1),T(-.2,.34)]),5,2,.5),a.lg(70,40,90,120,'#8a4a2c','#4f2617'));a.p(S([N(.62,24,1),N(.78,24,1),N(.78,24,-1),N(.62,24,-1)]),'#fbf8ef');a.p(S([T(.3,.3),T(.6,.2),T(.6,-.2),T(.36,-.3)]),'#1f2322');
   a.fur(s,50,8,7,'#6f6c66',.7,.5,{where:(x,y)=>x>112&&y>84})}
  if(part==='wing'){a.p(S([T(.12,-.02),T(.3,.02),T(.3,-.09),T(.13,-.12)]),a.lg(150,80,180,100,'#3f63b8','#6a4aa8')).line(S([T(.11,.0),T(.31,.03)],false),'#f7f4ea',2)}}});
a.line('M208 74q12-8 9-17q-3-5-8-1','#1f2322',4).line('M206 74q10-7 8-14','#4f6660',1.200,.8);a.e(...b.eye,3.200,3.200,'#120d0a').e(b.eye[0]-1,b.eye[1]-1.200,1,1,'#fff');a.soft(b.head[0]-4,b.head[1]-12,13,6,'#a7f0c4',.7);
a.p(S([[72,119],[110,124],[170,124],[214,112],[222,118],[176,132],[110,132],[62,125]]),a.lg(0,112,0,132,'#cfe6ea','#7fb0be'),'opacity=".9"').line('M80 126Q140 132 206 120','#f4fbfb',1.600,.8);
list.push({id:'mallard',label:'Mallard drake',finish:'vinyl',w:240,h:150,svg:a.out()});
}
{ // ---- kingfisher, perched on a twig. Checked: electric-blue back and head, orange breast, white throat and neck spot, long straight black bill, short tail
const a=A(180,150);
a.line('M6 131Q90 125 176 129','#6b4a2e',7).line('M10 128Q90 122 172 126','#b08a5e',1.6,.8).line('M120 127l14-9','#6b4a2e',3).line('M140 127l10 4','#6b4a2e',2.2);
const b=a.bird({x:104,y:77,L:92,tilt:24,fat:.6,neck:[70,.05,.36],head:.3,bill:[.5,.075,0],billCol:['#2b2b2e','#0b0b0d'],billDown:-6,tail:.34,tailW:.14,legs:.27,perch:128,legCol:'#e0682e',legW:.035,toe:.12,col:['#2e9fe6','#1768bd','#0a3a78'],belly:['#ffd08a','#f4862e','#b4521a'],wing:['#2b8fe0','#1b64b8','#0a3a78'],tailCol:['#2b8fe0','#1768bd','#0a3a78'],headCol:['#3aaef0','#1a6fc4','#0b3f82']});
const [hx,hy,hr]=b.head;
a.p(S([[hx-hr*.62,hy+hr*.2],[hx-hr*.1,hy+hr*.46],[hx+hr*.3,hy+hr*.82],[hx-hr*.2,hy+hr*.98],[hx-hr*.75,hy+hr*.66]]),'#ffffff','opacity=".95"');
a.soft(hx+hr*.2,hy+hr*.5,hr*.42,hr*.26,'#f4862e',.9,-20);
a.e(hx+hr*1.02,hy+hr*.36,hr*.2,hr*.14,'#ffffff',-30,.95);
a.e(...b.eye,3.4,3.4,'#120d0a').e(b.eye[0]-1,b.eye[1]-1.2,1.1,1.1,'#ffffff').soft(hx-hr*.05,hy-hr*.42,hr*.5,hr*.14,'#a7f0ff',.7,-20);
list.push({id:'kingfisher',label:'Kingfisher',finish:'foil',w:180,h:150,svg:a.out()});
}
{ // ---- grey heron, standing. Checked: long neck with a bend, black eye stripe with a plume, dagger bill, long shaggy breast feathers, thin legs, yellow eye
const a=A(180,320);
const b=a.bird({x:110,y:160,L:86,tilt:8,fat:.6,neck:[74,1.35,.09],head:.17,bill:[.42,.05,0],billCol:['#e2c35c','#8a6a1e'],billDown:-3,tail:.2,tailW:.12,legs:1.5,legW:.024,toe:.1,legCol:'#8d8a5c',col:['#a9b3b9','#84909a','#4f5a62'],belly:['#e5eaec','#bcc6cb','#7f8991'],wing:['#8e9aa2','#6b7882','#3b464e'],tailCol:['#8e9aa2','#6b7882','#3b464e'],headCol:['#f3f5f2','#d6dbd7','#8c938f']});
const [hx,hy,hr]=b.head;
a.fur(b.body,46,100,9,'#5f6b74',.8,.5,{where:(x,y)=>x<112&&y>160});
a.fur(b.body,30,100,7,'#eef2f2',.9,.6,{where:(x,y)=>x<104&&y>168});
a.line(`M${n(hx-hr*.75)} ${n(hy-hr*.05)}Q${n(hx)} ${n(hy-hr*.25)} ${n(hx+hr*.95)} ${n(hy-hr*.52)}`,'#161a1b',hr*.42,.95);
a.line(`M${n(hx+hr*.7)} ${n(hy-hr*.4)}Q${n(hx+hr*1.6)} ${n(hy-hr*.6)} ${n(hx+hr*2.3)} ${n(hy-hr*.95)}M${n(hx+hr*.8)} ${n(hy-hr*.2)}Q${n(hx+hr*1.7)} ${n(hy-hr*.36)} ${n(hx+hr*2.4)} ${n(hy-hr*.7)}`,'#1b2020',1.3,.9);
a.e(...b.eye,2.8,2.8,'#e0b64a').e(b.eye[0],b.eye[1],1.3,1.3,'#0b0b0b').e(b.eye[0]-.8,b.eye[1]-.9,.5,.5,'#ffffff');
list.push({id:'heron',label:'Grey heron',finish:'vinyl',w:180,h:320,svg:a.out()});
}
{ // ---- great crested newt, male. Checked: dark warty back with white specks, low jagged crest, orange belly with black blotches, flat tail with a silver stripe, four short legs with toes
const a=A(250,110);
const dk=['#4b4a36','#2f2d22','#16150f'],or=['#f5a13a','#e07d1c'];
const cr=[[62,44]];for(let x=68,i=0;x<=196;x+=11,i++)cr.push(i%2?[x,38]:[x,26+(i%3)*2,1]);cr.push([200,44]);
a.p(S(cr),a.lg(0,24,0,44,['#3a3828',0],[dk[1],1]));
for(const p of[[[98,62,8],[104,74,6],[98,86,5]],[[72,60,9],[76,74,7],[68,88,5]],[[128,62,10],[132,74,8],[124,88,6]]])a.limb(p,dk[1]);
for(const [x,y] of[[66,90],[120,90]])a.line(`M${x} ${y}l-6 2M${x} ${y}l-2 5M${x} ${y}l3 4`,'#2f2d22',1.2);
const tail=S([[140,44],[170,40],[200,40],[226,44],[240,50,1],[224,58],[196,62],[168,64],[140,62]]);
a.p(tail,a.lg(140,40,140,64,[dk[0],0],[dk[1],.5],[dk[2],1]));
a.line('M142 53Q190 50 236 51','#d7e1e6',1.6,.9);
const body=S([[8,58],[14,48],[30,42],[56,38],[90,37],[120,39],[150,44],[164,52],[168,62],[150,70],[120,72],[90,72],[60,70],[36,68],[18,64]]);
a.p(body,a.lg(0,38,0,72,[dk[0],0],['#3a3828',.4],[dk[1],.8],[dk[2],1]));
a.clip(body,()=>{
 a.p(S([[6,60],[50,58],[100,58],[150,60],[172,60],[172,80],[6,80]]),a.lg(0,56,0,72,['#f0a040',0],[or[0],.5],[or[1],1]));
 for(const x of[70,96,122,146])a.e(x,66,4.4,3,'#1a1712',0,.9);
 for(let x=50,j=0;x<=150;x+=12,j++)a.e(x+(j%2)*6,46+(j%3)*3,1.3,1.1,'#e9e6da',0,.85);
});
a.e(30,52,4.2,4,'#d9a53a').e(30,52,2.8,2.8,'#0f0d08').e(29,50.8,1,1,'#ffffff');
list.push({id:'newt',label:'Great crested newt',finish:'vinyl',w:250,h:110,svg:a.out()});
}
{ // ---- river otter: checked: broad flat head with tiny low ears, thick neck as wide as the head, long arched back, short legs with webbed toes, heavy tail tapering from the rump, pale throat, stiff whiskers. Not a dog: no waist, tail as thick as the neck
const a=A(290,140),B=['#c08a5c','#7f5231','#38200f'];
const far=['#6a4327','#4c2d18','#24130a'];
a.form([[84,70],[104,76],[102,96],[92,112],[88,126],[60,128],[58,121],[74,114],[82,96]],far,{k:.25});a.form([[166,66],[194,70],[196,94],[180,106],[174,124],[146,126],[146,119],[162,112],[164,94]],far,{k:.25});
const b=S([[16,58],[22,46],[38,34],[58,29],[78,34],[98,42],[128,34],[162,28],[196,34],[224,52],[246,74],[266,94],[284,116,1],[260,112],[236,102],[212,98],[182,98],[142,100],[112,98],[88,92],[68,86],[46,82],[26,78],[14,70]]);
a.form(b,B,{k:.34,marks(){a.p(furry(S([[10,66],[28,68],[46,64],[66,74],[90,82],[118,92],[100,106],[40,96],[8,86]]),5,3,.6),'#e2c6a0');const f=flow([[40,40,10],[90,60,25],[160,50,6],[240,90,45],[150,90,4]]);a.fur(b,64,f,12,'#432711',1.200,.55,{gap:8,where:(x,y)=>y<x*.25+58});a.fur(b,30,f,11,'#dba878',1.200,.6,{gap:10,where:(x,y)=>y<66&&x>60})}});
const P=['#a8744a','#6d4427','#2f1a0c'];
const toes=(x,y)=>a.line(`M${x} ${y}l-5 3M${x+7} ${y+1}l-4 3.500M${x+15} ${y+1}l-3 3.500`,'#24130a',1.800,.8);
a.form(furry(S([[92,62],[114,66],[122,86],[116,106],[108,120],[108,131],[74,133],[68,127],[74,121],[90,114],[92,98],[86,80]]),6,1.500,.5),P,{k:.26});toes(76,128);
a.form(furry(S([[176,54],[204,52],[224,70],[222,94],[204,108],[200,120],[202,131],[164,133],[158,127],[164,121],[182,114],[180,102],[168,86],[166,68]]),6,1.500,.5),P,{k:.26});toes(166,128);
// head
a.form([[62,36],[70,30],[77,36],[74,46],[65,46]],['#9a6a42','#5f3a20','#2a170a'],{k:.3});
a.form([[8,58],[14,52],[21,52],[24,58],[19,65],[11,65]],['#5a4a44','#241b18','#0c0807'],{k:.3});a.line(S([[17,66],[24,71],[36,71]],false),'#432711',1.800,.8);
a.soft(42,48,9,6,'#38200f',.5);a.eye(42,48,3.700,'#2c1a10');a.line('M35 43q6-4 13 0','#38200f',1.500,.6);
let w='',d='';for(let i=0;i<7;i++){const x=24+i%4*4,y=60+(i/4|0)*5;d+=`M${x} ${y}h.1`;w+=`M${x} ${y}q9 ${2+i} 20 ${8+i*2}`}a.line(w,'#fff4dc',1,.9).line(d,'#432711',1.600,.8);
list.push({id:'otter',label:'River otter',finish:'vinyl',w:290,h:140,svg:a.out()});
}
{ // ---- water lily on a round notched pad. Checked: seven broad white petals in a ring, a ring of paler petals behind, a pink heart, golden stamens, notch to the centre
const a=A(210,130),cx=105,cy=96,fx=105,fy=92;
const pp=[];for(let d=18;d<=342;d+=18){const t=d/57.3;pp.push([cx+92*Math.cos(t),cy+26*Math.sin(t)])}
a.p(S([...pp,[cx+3,cy,1]]),a.lg(cx-90,cy-20,cx+90,cy+26,['#8fc27a',0],['#4f9a4a',.5],['#2c6a3a',1]));
a.soft(cx,cy+18,80,8,'#1f4f2a',.5,0);
const ow=a.lg(0,8,0,96,['#ffffff',0],['#fff4f7',.6],['#f1c3d2',1]), mw=a.lg(0,40,0,96,['#fff8fa',0],['#fbdbe6',1]), pr=a.rg(fx,fy-6,38,'#e27f9f','#fbd2df');
const pet=(deg,L,W,paint,edge)=>{const r=deg/57.3,co=Math.cos(r),si=Math.sin(r),T=(u,v)=>[fx+(u*co-v*si)*L,fy+(u*si+v*co)*L];
 a.p(S([T(0,-.05),T(.18,-.5*W),T(.5,-W),T(.82,-.62*W),[...T(1,0),1],T(.82,.62*W),T(.5,W),T(.18,.5*W),T(0,.05)]),paint,edge);
 const p0=T(.12,0),p1=T(.8,0);a.line(`M${n(p0[0])} ${n(p0[1])}L${n(p1[0])} ${n(p1[1])}`,'#e0a3b8',.9,.6);};
const ed='stroke="#dfa2b7" stroke-width=".9"';
for(let d=180;d<=360;d+=30){const k=(d-270)/90;pet(d,46+38*(1-k*k),.42,ow,ed)}
for(let d=195;d<=345;d+=30){const k=(d-270)/90;pet(d,30+14*(1-k*k),.4,mw,ed)}
for(let d=200;d<=340;d+=35){const k=(d-270)/90;pet(d,18+8*(1-k*k),.4,pr,'')}
a.e(fx,fy-6,8,5.5,'#f5c74e');
for(let i=0;i<14;i++){const t=i/14*6.283,r=6+(i%2)*2.5;a.e(fx+Math.cos(t)*r,fy-6+Math.sin(t)*r*.7,1.5,1.5,i%3?'#f6c53a':'#c98a1e')}
list.push({id:'water-lily',label:'Water lily',finish:'glitter',w:210,h:130,svg:a.out()});
}
module.exports=list;
