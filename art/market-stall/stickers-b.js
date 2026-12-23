// Market stall, part b: grapes, radishes, artichoke, peppers, chilli string, honey jar.
// Look: node tools/build_set.js market-stall look b /tmp/fs-scratch/market-stall-b [id]
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
const circ=(x,y,r)=>Array.from({length:8},(_,i)=>{const t=i/8*6.2832;return[x+Math.cos(t)*r,y+Math.sin(t)*r]});
{ // ---- bunch of grapes. Five things: overlapping round grapes in a tapering bunch, a pale dusty bloom, a lit face on each grape, a curly tendril, one lobed vine leaf on a woody stalk. Could be mistaken for blackberries or plums: the bloom, tendril and leaf tell them apart.
const a=A(160,210),V=['#d9bff0','#9a63c9','#5b2b87','#2d1245'];
const lf=S([[100,36],[96,26],[104,20],[110,12,1],[116,18],[124,8,1],[134,14],[138,22],[150,18,1],[152,30],[146,36],[154,42,1],[146,50],[136,50],[130,58,1],[120,52],[110,56,1],[104,48],[96,44]]);
a.p(lf,a.lg(100,10,150,56,['#b6d982',0],['#6fa640',.55],['#3c6e22',1]));
a.line('M100 40Q112 26 124 14M100 40Q124 30 150 20M100 42Q118 44 136 46','#dcefb0',1.2,.8);
a.line('M84 46Q88 37 100 37','#6b5a2a',3.4);
a.line('M86 42C72 24 50 22 48 32C47 40 60 42 60 33','#6fa640',2.2);
const G=[[50,66],[84,66],[118,66],[34,94],[67,94],[100,94],[133,94],[50,122],[84,122],[118,122],[67,150],[101,150],[84,178]];
for(const[x,y]of G){const r=21;
 a.p(circ(x,y,r),a.rg(x-r*.35,y-r*.4,r*1.45,[V[0],0],[V[1],.42],[V[2],.82],[V[3],1]));
 a.clip(circ(x,y,r),()=>{a.soft(x+r*.35,y+r*.55,r*.95,r*.55,V[3],.6).soft(x-r*.45,y-r*.5,r*.35,r*.28,'#ffffff',.85).soft(x-r*.1,y-r*.25,r*.6,r*.4,'#e7dcf2',.35)});
}
list.push({id:'grapes',label:'Bunch of grapes',finish:'vinyl',w:160,h:210,svg:a.out()});
}
{ // ---- bunch of radishes. Five things: six round roots hung from one tie point, red shoulders paling to white tapered tails, a highlight on each shoulder, four long leaves, green string tied at the top. Could be mistaken for turnips or beetroot: the white tails and the round red bulbs tell them apart.
const a=A(170,200),T=[84,88];
const xf=(u,v,ang)=>{const c=Math.cos(ang*Math.PI/180),s=Math.sin(ang*Math.PI/180);return[T[0]+u*c+v*s,T[1]-u*s+v*c]};
// leaves first, reaching up from the tie
[[-36,78,'#4f8f2a'],[-12,84,'#5e9c33'],[12,84,'#4f8f2a'],[36,78,'#5e9c33']].forEach(([ang,L,c])=>{
 const tpl=[[0,0],[9,-L*.2],[11,-L*.6],[0,-L,1],[-11,-L*.6],[-9,-L*.2]];
 const pts=tpl.map(([u,v,f])=>{const p=xf(u,v,ang);return f?[...p,1]:p});
 const tip=xf(0,-L,ang),base=xf(0,0,ang);
 a.p(S(pts),a.lg(...base,...tip,[mix(c,'#1d3a12',.35),0],[c,.5],['#a7d06a',1]));
 a.line(`M${n(base[0])} ${n(base[1])}L${n(tip[0])} ${n(tip[1])}`,'#dcefb0',1.1,.8);
});
// six roots, each one outline: a red bulb with flat shoulders that narrows into a long white tail. Each on a neck from the tie, the outer ones first
const dirOf=d=>[Math.sin(d*Math.PI/180),Math.cos(d*Math.PI/180)];
const root=[[-8,-14],[0,-16],[8,-14],[15,-10],[19,-3],[19,5],[16,12],[10,17],[6,28],[2,42],[1.5,50,1],[-2,42],[-5,28],[-8,17],[-13,12],[-17,5],[-18,-3],[-15,-10]];
for(const ang of[-56,56,-32,32,-12,12]){
 const d=ang*.35,[dx,dy]=dirOf(ang),[tx,ty]=dirOf(d),px=Math.cos(d*Math.PI/180),py=-Math.sin(d*Math.PI/180);
 const c=[T[0]+dx*58,T[1]+dy*58],W=(u,v)=>[c[0]+px*u+tx*v,c[1]+py*u+ty*v];
 a.line(`M${T[0]} ${T[1]}L${n(c[0])} ${n(c[1])}`,'#b81a3a',6);
 const sh=S(root.map(([u,v,f])=>{const p=W(u,v);return f?[...p,1]:p}));
 a.p(sh,a.lg(...W(0,-14),...W(0,50),['#c51f3e',0],['#e0395a',.3],['#f08a9a',.5],['#fbeeee',.72],['#fff9f6',1]));
 a.clip(sh,()=>{a.soft(...W(-8,-2),5,8,'#ffd0d8',.7,ang).soft(...W(11,4),6,11,'#7a0f29',.45,ang).soft(...W(0,38),3,9,'#b8b0c4',.5,ang)});
 a.line(sh,'#7a0f29',1,.5);
}
// green string tied at the top
a.line('M70 88Q84 98 98 88','#c9a86a',2.6).line('M72 93Q84 102 96 93','#8a6a3a',1).line('M94 95q5 7 3 14','#c9a86a',2);
list.push({id:'radishes',label:'Bunch of radishes',finish:'vinyl',w:170,h:200,svg:a.out()});
}
{ // ---- globe artichoke. Five things: rows of pointed bracts shingled up a round head, a violet tinge on each tip, a pale midrib of light on each bract, a thick fleshy stalk, the cut face at its end. Could be mistaken for a green pine cone or a thistle: the violet tips and the stalk tell them apart.
const a=A(160,180);
const head=S([[80,8],[118,18],[136,48],[138,84],[124,114],[100,128],[80,131],[60,128],[36,114],[22,84],[24,48],[42,18]]);
a.p(head,a.lg(40,8,120,130,['#8fb25a',0],['#5f8a3a',.55],['#34541f',1]));
a.p(S([[70,118],[90,118],[89,146],[88,166,1],[72,166,1],[71,146]]),a.lg(70,0,90,0,['#d6e6ad',0],['#a6c374',.45],['#5f8a3a',1]));
a.line('M76 126Q73 146 76 164M84 126Q87 146 85 164','#4f7030',1,.5);
a.e(80,167,9,3.6,'#e9e6c7').line('M71 167Q80 173 89 167','#8fa070',1,.8);
// one shared gradient: green at the base of the head, violet at the tips of the bracts
const bg=a.lg(0,112,0,14,['#3f6a24',0],['#5f8a3a',.55],['#7d7aa0',.85],['#9a80b8',1]),bg2=a.lg(0,112,0,14,['#4f7d2e',0],['#74a24a',.55],['#8f8fb4',.85],['#a890c4',1]);
const rows=[[114,4],[92,5],[70,5],[50,4]];
for(const[yb,cnt]of rows){ // top row first, so each lower row lies over the bases of the one above
 const hw=58*Math.sqrt(Math.max(0,1-((yb-70)/62)**2)),w=21,s=(2*hw-w)/(cnt-1);
 for(let i=0;i<cnt;i++){const xc=80-hw+w/2+i*s,tx=xc+(xc-80)*.1,ty=yb-38,b=S([[xc-w/2,yb+8],[xc-w/2,yb],[xc-w*.42,yb-16],[xc-w*.2,yb-30],[tx,ty,1],[xc+w*.24,yb-28],[xc+w*.45,yb-14],[xc+w/2,yb],[xc+w/2,yb+8]]);
  a.p(b,(i+yb)%2?bg:bg2);a.line(b,'#2f4f1a',1.2,.6);
  a.line(`M${n(xc)} ${yb}Q${n(xc+(tx-xc)*.5)} ${yb-18} ${n(tx)} ${n(ty+4)}`,'#d9ec9c',1,.45);
 }
}
list.push({id:'artichoke',label:'Globe artichoke',finish:'paper',w:160,h:180,svg:a.out()});
}
{ // ---- three sweet peppers. Five things: lobed bell bodies with a dimple at the base, a glossy highlight on each, a crease between the lobes, a green cap and a stalk on each, three colours that overlap. Could be mistaken for tomatoes or apples: the lobes and the stalks tell them apart.
const a=A(210,170),q=p=>n(p[0])+' '+n(p[1]);
const pep=(cx,top,s,r,c,cap)=>{const P=(u,v)=>[cx+s*(u*Math.cos(r)-v*Math.sin(r)),top+s*(u*Math.sin(r)+v*Math.cos(r))];
 a.limb([[0,4,4],[3,-6,4],[9,-14,3]].map(([u,v,w])=>[...P(u,v),w*s]),cap[1]);
 // bell: a taller body, narrow at the stalk, widest two-thirds down, a flat base cut into three rounded lobes with a dimple between each
 const body=S([[-10,4],[-19,6],[-25,16],[-31,32],[-35,50],[-35,66],[-28,80],[-21,86],[-11,73],[0,84],[11,73],[21,86],[28,80],[35,66],[35,50],[31,32],[25,16],[19,6],[10,4]].map(p=>P(p[0],p[1])));
 a.p(body,a.lg(...P(-32,8),...P(30,72),[c[0],0],[c[1],.45],[c[2],.85],[c[3],1]));
 a.clip(body,()=>{a.soft(...P(-18,24),9*s,20*s,'#ffffff',.8).soft(...P(28,50),10*s,24*s,c[3],.45)
  .line(`M${q(P(-12,68))} Q${q(P(-14,50))} ${q(P(-11,34))}M${q(P(12,68))} Q${q(P(14,50))} ${q(P(11,34))}`,c[2],1.6*s,.5)
  .line(S([P(-26,18),P(-31,38),P(-27,56)],false),'#ffffff',2.4*s,.75)});
 a.p(S([P(-15,6),P(-9,-1),P(0,-3),P(9,-1),P(15,6),P(0,10)]),cap[0]);
};
// a triangle: the green one stands high at the back, so all three bells show
pep(105,24,1.05,-.08,['#b6e27a','#7fbf45','#4e8a24','#2c5a14'],['#5f9a30','#3f7a1e']);
pep(162,71,1.05,-.08,['#fff1a0','#f7cc2c','#d89a10','#8a5a06'],['#5f9a30','#3f7a1e']);
pep(48,71,1.05,.08,['#ff7a66','#e0352b','#a8141c','#6e0a14'],['#5f9a30','#3f7a1e']);
list.push({id:'peppers',label:'Three sweet peppers',finish:'vinyl',w:210,h:170,svg:a.out()});
}
{ // ---- string of red chillies. Five things: glossy red chillies that curve and taper to a point, a green cap on each, a tan twine through the caps, a light stripe down each one, shade on the tips. Could be mistaken for red peppers or cherries on a string: the slim pointed tips and the caps tell them apart.
// each chilli: a full rounded shoulder under its cap, then a long taper that curves to a point
const a=A(110,230),hw=(t,W)=>W/2*Math.pow(1-t,.7)*(1+.12*Math.sin(Math.min(1,t*5)*Math.PI))+.7;
a.line('M55 10C58 40 52 80 55 120S58 190 55 220','#c8ad7a',3.2,.95).line('M55 10C58 40 52 80 55 120S58 190 55 220','#7a5a2e',1,.5);
[[14,58,-1,40],[56,58,1,40],[98,58,-1,40],[140,58,1,40],[182,40,-1,28]].forEach(([ay,L,side,bend])=>{
 const W=20,cx=t=>55+side*bend*t*t,cy=t=>ay+L*t,h=t=>hw(t,W),ts=[0,.1,.25,.4,.55,.7,.85,.95];
 const left=ts.map(t=>[cx(t)-h(t),cy(t)]),right=ts.slice().reverse().map(t=>[cx(t)+h(t),cy(t)]);
 const body=S([...left,[cx(1),cy(1),1],...right]);
 a.p(body,a.lg(25,ay,85,ay+L,['#ff7a5c',0],['#e02a22',.5],['#8e0c14',1]));
 a.clip(body,()=>{a.soft(cx(.3)-h(.3)*.3,cy(.3),4,L*.22,'#ffffff',.5).soft(cx(.8)+h(.8)*.6,cy(.8),4,7,'#4a0408',.6).soft(cx(.05),cy(.05)+4,W*.7,6,'#7a0a10',.45)});
 a.line(S(ts.slice(2,6).map(t=>[cx(t)-h(t)*.5,cy(t)]),false),'#ffd6c8',2.4,.8);
 a.p(S([[55-9,ay+3],[55-5,ay-5],[55-1,ay-7],[55+3,ay-6],[55+9,ay+3],[55+4,ay+7],[55-4,ay+7]]),'#4f9a2a');
});
list.push({id:'chilli-string',label:'String of red chillies',finish:'glitter',w:110,h:230,svg:a.out()});
}
{ // ---- jar of honey. Five things: a glass jar with a rounded shoulder, golden honey with a level top, air bubbles, a blank cream label, a cloth cover with ruffled edge tied with string, a wooden dipper leaning out of the top. Could be mistaken for a candle or a pot of jam: the cloth cover, the honey colour and the dipper tell them apart.
const a=A(140,170);
// dipper first, so the cloth cover hides its lower end
a.limb([[118,62,6],[126,36,6],[133,10,5.5]],a.lg(118,0,134,0,['#f2cc92',0],['#c98a4b',.5],['#7a4a22',1]));
a.line('M123 44Q128 28 130 14','#f8e0b0',1.2,.7);
// glass jar
const jar=S([[24,76],[30,66],[46,60],[70,58],[94,60],[110,66],[116,76],[118,98],[118,148],[114,160],[102,164],[38,164],[26,160],[22,148],[22,98]]);
a.p(jar,a.lg(22,60,118,164,['#e7f6ef',0],['#c4e3d6',.5],['#8fbfae',1]),'opacity=".92"');
a.clip(jar,()=>{
 const honey=S([[22,96],[48,90],[70,88],[94,90],[118,96],[118,150],[114,160],[102,164],[38,164],[26,160],[22,150]]);
 a.p(honey,a.lg(22,88,118,164,['#ffe58a',0],['#f5b02a',.45],['#d9820f',.8],['#a45a08',1]));
 a.line('M22 90Q70 84 118 90','#fff0b0',2,.85);
 a.soft(44,110,10,22,'#fff3c4',.7,-8).soft(92,118,4,22,'#fff3c4',.4).soft(70,160,50,6,'#6a3204',.45);
 a.e(110,118,2.6,2.6,'#fff6d6',0,.8).e(108,132,2,2,'#fff6d6',0,.8).e(30,132,2.2,2.2,'#fff6d6',0,.8);
 a.line('M30 96Q29 120 30 146','#ffffff',3.5,.7).line('M110 98Q111 120 110 146','#5f9a88',2,.45);
});
// blank label
a.p(S([[40,108],[100,108],[102,112],[102,140],[100,144],[40,144],[38,140],[38,112]]),a.lg(38,108,102,144,['#fbf5e6',0],['#f0e6cc',.7],['#dcc99c',1]));
a.line('M42 142H98','#c9b07a',1,.6);
// cloth cover, ruffled over the neck
const cloth=S([[8,46],[14,30],[30,18],[52,13],[72,12],[94,14],[112,22],[124,34],[130,48],[128,62],[122,66],[116,61],[108,67],[100,61],[92,67],[84,62],[76,68],[68,62],[60,68],[52,62],[44,68],[36,62],[28,68],[20,62],[12,66]]);
a.p(cloth,a.lg(8,12,130,68,['#fbf1d6',0],['#e6cc92',.5],['#b08f54',1]));
a.clip(cloth,()=>{a.soft(40,26,18,7,'#ffffff',.7,-15).soft(70,62,50,6,'#8a6a3a',.4)});
a.line('M30 30Q60 26 90 30M40 40Q70 36 100 40','#b08f54',1,.4);
// string round the neck, a bow at the side
a.line('M22 70Q71 80 118 70','#b8864a',3.6).line('M22 68Q71 77 118 68','#e6c48a',1,.7);
a.line('M116 74Q120 86 112 96','#b8864a',2.6).line('M118 74Q126 84 124 94','#a8763e',2.6);
list.push({id:'honey-pot',label:'Jar of honey',finish:'puffy',w:140,h:170,svg:a.out()});
}
module.exports=list;
