// Saturday at the Market Stall, part a: watermelon, pineapple, aubergine, sweetcorn, cauliflower, cherries.
// Look: node tools/build_set.js market-stall look a <folder> [id]
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
const ring=(cx,cy,rx,ry,k=16,a0=0)=>{const o=[];for(let i=0;i<k;i++){const t=a0+i/k*6.2832;o.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])}return o};
{ // ---- watermelon: a whole oval striped melon with a stalk nub, and a wedge of red flesh standing on its tip against the right side. Rind dark green, pale band, black seeds.
const a=A(230,170);
const cx=80,cy=96,rx=70,ry=66;
const MP=ring(cx,cy,rx,ry,24);
const M=S(MP);
a.p(M,a.lg(20,40,140,160,['#8fcf62',0],['#2f8a3c',.5],['#1a4f25',1]));
a.clip(M,()=>{
 for(const s of[-.78,-.5,-.22,.06,.34,.62]){const x=cx+rx*s,dx=rx*s*.35;a.line(`M${n(x)} ${cy-ry-6}Q${n(x+dx*2.2)} ${cy} ${n(x)} ${cy+ry+6}`,'#13401d',9,.7);a.line(`M${n(x+6)} ${cy-ry-6}Q${n(x+dx*2.2+6)} ${cy} ${n(x+6)} ${cy+ry+6}`,'#a6dc7e',2,.4)}
 a.soft(44,64,18,11,'#e8fbc9',.75,-35).soft(120,140,30,24,'#0e3416',.6).soft(70,40,30,8,'#e6f8c2',.3,-10);
});
a.line(S(MP),'#14401e',2.2,.8);
a.p(S([[cx-4,cy-ry+2],[cx-2,cy-ry-8,1],[cx+5,cy-ry-10,1],[cx+4,cy-ry+2]]),'#5b7f2e');
// wedge: flesh with a pale band; the rind arc is the outside edge
const wedge=[[118,126],[158,14,1],[184,12],[208,30],[220,70],[220,110],[206,144],[186,160,1]];
const sc=(p,k)=>[118+(p[0]-118)*k,126+(p[1]-126)*k];
a.p(S(wedge),'#d5f2b8');
const F=S(wedge.map(p=>p.length===3?[...sc(p,.9),1]:sc(p,.9)));
a.p(F,a.lg(120,30,214,150,['#ff8a7a',0],['#ea3a4e',.5],['#b5162f',1]));
a.clip(F,()=>{a.soft(152,60,22,12,'#ffd0c4',.8,-30).soft(204,126,20,16,'#7a0c1e',.7).soft(136,120,10,18,'#ff9a88',.4)});
for(const[x,y]of[[160,64],[180,52],[192,80],[170,96],[196,108],[180,126],[200,70],[162,114]])a.e(x,y,1.8,3.6,'#1a0c0e',Math.round(R(-40,40)));
a.line(S(wedge.slice(1,8),false),'#14401e',3.6,.9);
a.line('M170 18Q200 26 210 64',"#b9e49a",1.6,.7);
list.push({id:'watermelon',label:'Watermelon',finish:'vinyl',w:230,h:170,svg:a.out()});
}
{ // ---- pineapple: a tall golden barrel with diamond eyes in spiral lattice, a stiff blue-green crown. Shoulder wider than the foot.
const a=A(140,260);
const leaf=(bx,by,deg,L,W,c)=>{const t=deg/57.3,d=[Math.sin(t),-Math.cos(t)],pp=[Math.cos(t),Math.sin(t)];const P=(f,s)=>[bx+d[0]*L*f+pp[0]*W*s,by+d[1]*L*f+pp[1]*W*s];
 const tip=P(1,0),sh=S([[bx-5,by],P(.3,.6),P(.7,.7),[...tip,1],P(.7,-.7),P(.3,-.6),[bx+5,by]]);
 a.p(sh,a.lg(bx,by,tip[0],tip[1],[c[0],0],[c[1],.6],[c[2],1]));
 a.line(S([[bx,by],P(.5,0),P(.9,0)],false),c[3],1.2,.7)};
const cr=[['#8fd0b0','#3c8c6c','#1d5a44','#d8f2e4']];const C=cr[0];
leaf(70,108,-40,84,14,C);leaf(70,108,40,84,14,C);leaf(70,108,-20,100,15,C);leaf(70,108,20,100,15,C);leaf(70,108,0,108,14,C);leaf(70,108,-58,60,11,C);leaf(70,108,58,60,11,C);
const B=S([[70,80],[100,88],[118,124],[126,170],[122,214],[104,242],[70,254],[36,242],[18,214],[14,170],[22,124],[40,88]]);
a.p(B,a.lg(30,80,112,254,['#ffe68a',0],['#f2b22e',.42],['#d37d14',.8],['#8a4a10',1]));
a.clip(B,()=>{
 let L='',D='',K='';for(let c=-300;c<=300;c+=18)L+=`M${n(c)} 0L${n(c+400)} 400M${n(c)} 0L${n(c-400)} 400`;
 a.line(L,'#a4621c',2,.7);
 for(let i=-20;i<=20;i++)for(let j=-20;j<=20;j++){const c1v=i*18+9,c2v=j*18+9,x=(c1v+c2v)/2,y=(c2v-c1v)/2;if(!inPoly(B.poly,x,y))continue;D+=`M${n(x)} ${n(y)}l.1.1`;K+=`M${n(x-.4)} ${n(y-1.2)}l.1.1`}
 a.line(D,'#7a4010',4.4,.85).line(K,'#f7c35a',1.6,.6);
 a.soft(44,130,14,28,'#fff6c2',.6,10).soft(114,190,24,60,'#6a3a0c',.5).soft(70,248,40,10,'#6a3a0c',.5);
});
a.line(S([[70,80],[100,88],[118,124],[126,170],[122,214],[104,242],[70,254],[36,242],[18,214],[14,170],[22,124],[40,88]]),'#8a4a10',1.6,.5);
list.push({id:'pineapple',label:'Pineapple',finish:'vinyl',w:140,h:260,svg:a.out()});
}
{ // ---- aubergine: glossy deep purple, fat base tapering to a green calyx with five spiky sepals and a short curved stalk. Foil finish.
const a=A(140,200);
const A1=S([[70,36],[92,44],[108,70],[120,110],[124,150],[112,186],[88,198],[62,198],[38,186],[26,150],[22,110],[36,64],[50,42]].map(p=>[p[0],36+(p[1]-36)*.95,p[2]]));
a.p(A1,a.lg(30,40,112,200,['#9b5cc4',0],['#6a2b96',.42],['#43135f',.78],['#1f0730',1]));
a.clip(A1,()=>{a.soft(104,120,22,44,'#2c0a44',.7,-8).soft(44,170,30,14,'#8c4fbf',.35,-20).soft(46,70,14,18,'#c49af0',.5,-20)});
a.line('M52 78Q46 104 54 134','#f6ecff',4.2,.85).line('M55 84Q52 104 58 124','#ffffff',1.6,.9);
a.line('M116 150Q112 176 96 190','#b59bff',2,.55);
a.line('M70 46Q72 28 76 12','#4f7f2a',7.5).line('M68 42Q70 26 74 12','#b9e27a',1.6,.8);
const cen=[72,46];
for(const[d,L]of[[-72,.9],[-36,1],[0,1.06],[36,1],[72,.9]]){const t=d/57.3,dx=Math.sin(t),dy=Math.cos(t);const tip=[cen[0]+dx*38*L,cen[1]+dy*38*L];
 const sp=S([cen,[cen[0]+dx*20-dy*6,cen[1]+dy*20+dx*6],[...tip,1],[cen[0]+dx*20+dy*6,cen[1]+dy*20-dx*6],cen]);a.p(sp,a.lg(cen[0],cen[1],tip[0],tip[1],['#b6df72',0],['#5b8f2c',.6],['#2f5a19',1]))}
a.e(72,46,15,9,a.lg(60,38,84,54,['#7fb548',0],['#3f6e22',1]));
list.push({id:'aubergine',label:'Aubergine',finish:'foil',w:140,h:200,svg:a.out()});
}
{ // ---- sweetcorn: a golden cob in even rows of kernels, green husk peeled back on both sides, silk on top. Husk leaves sit behind the cob.
const a=A(130,230);
a.line('M61 30Q57 18 50 9M66 26Q66 14 70 7M69 28Q79 18 84 10','#e7c35b',3,.95);
const HL=S([[70,222],[52,222],[36,212],[24,194],[17,172],[13,150,1],[16,134],[24,140,1],[27,160],[34,180],[46,198],[62,208]]);
const HR=S([[60,222],[78,222],[94,212],[106,194],[113,172],[117,150,1],[114,134],[106,140,1],[103,160],[96,180],[84,198],[68,208]]);
a.p(HL,a.lg(12,130,66,222,['#b2dc76',0],['#63a02e',.4],['#2e5a18',1]));
a.p(HR,a.lg(64,130,118,222,['#b2dc76',0],['#63a02e',.4],['#2e5a18',1]));
a.line('M60 200Q40 176 22 146M24 196Q20 176 16 152M70 200Q88 176 108 146M104 196Q110 176 114 152','#d4ecab',1.4,.6);
a.line('M46 210Q30 180 20 160M84 210Q100 180 110 160','#1f4a18',1.2,.5);
const C=S([[66,24],[88,40],[100,90],[102,146],[96,184],[82,204],[66,210],[50,204],[34,184],[28,146],[30,90],[44,40]]);
a.p(C,a.lg(28,24,102,210,['#ffe76a',0],['#f6c52f',.45],['#d78f14',.82],['#9e5a0c',1]));
a.clip(C,()=>{let D='',K='';for(let r=0;r<17;r++)for(let c=-1;c<9;c++){const x=34+c*11+(r%2)*5.5,y=34+r*11.5;D+=`M${n(x)} ${n(y)}l.1.1`;K+=`M${n(x-1.8)} ${n(y-1.8)}l.1.1`}
 a.line(D,'#e39a14',9,1).line(K,'#fff2a6',3,.75);
 a.soft(104,140,18,60,'#7a3e08',.55).soft(46,96,9,40,'#fff6c8',.5);});
list.push({id:'sweetcorn',label:'Corn on the cob',finish:'vinyl',w:130,h:230,svg:a.out()});
}
{ // ---- cauliflower: a domed head of creamy curds, its edge made of round florets, with big blue-green ribbed leaves folded round the base. Blue-grey shade on the curd.
const a=A(190,170);
const mx=p=>[190-p[0],p[1],p[2]];
const LF=[[98,166],[70,160],[30,146],[8,112],[10,56,1],[30,70],[46,108],[76,150]].map(p=>[95+(p[0]-95)*.94,p[1]-6,p[2]]);
const lg=a.lg(10,70,100,168,['#9fd2c2',0],['#4f8f88',.5],['#2c5f5c',1]);
a.p(S(LF),lg).p(S(LF.map(mx)),lg);
a.line('M98 156Q70 120 22 80M98 156Q76 116 30 62',"#c8ebe0",2.4,.75).line('M88 158Q62 140 30 110',"#1f4a48",1.6,.6);
a.line('M92 156Q120 120 168 80M92 156Q114 116 160 62',"#c8ebe0",2.4,.75).line('M102 158Q128 140 160 110',"#1f4a48",1.6,.6);
const DOME=S(ring(95,94,58,50,22));
const G=a.rg(72,60,122,['#ffffff',0],['#f6f1e4',.5],['#aebfcc',1]);
a.p(DOME,G);
for(let k=0;k<22;k++){const t=k/22*6.2832+.1,r=k%2?11:14;const x=95+54*Math.cos(t),y=92+46*Math.sin(t);a.e(x,y,r,r,G)}
for(let k=0;k<7;k++){const x=R(78,122),y=R(70,118);a.line(`M${n(x-5)} ${n(y)}L${n(x+5)} ${n(y+2)}`,'#c6d0d8',1.2,.35)}
for(let k=0;k<16;k++){const t=k/16*6.2832;const x=95+44*Math.cos(t),y=94+36*Math.sin(t);a.e(x,y,8,7,G)}
a.clip(DOME,()=>{a.soft(70,60,16,9,'#ffffff',.9,-20).soft(132,128,30,14,'#8fa3b3',.45,-20)});
list.push({id:'cauliflower',label:'Cauliflower',finish:'puffy',w:190,h:170,svg:a.out()});
}
{ // ---- pair of cherries: glossy dark red, stalks joined at the top, one serrated leaf. Two cherries are not copies: different sizes and positions.
const a=A(150,160);
a.line('M50 72Q54 36 84 14','#5a4a2c',3.6).line('M110 84Q100 44 84 14','#5a4a2c',3.6).line('M48 66Q52 40 76 22','#9c8a5c',1,.7);
const LEAF=[[86,30],[96,22],[102,14,1],[106,22],[116,12,1],[120,22],[130,14,1],[134,24],[128,30],[118,34],[106,40],[96,40]];
a.p(S(LEAF),a.lg(86,12,136,40,['#8fd066',0],['#4f9a30',.55],['#2a5e1c',1])).line('M90 34Q112 26 132 16','#d4f0a0',1.4,.8);
const CH=(cx,cy,r,id)=>{const O=S(ring(cx,cy,r,r*.96,18));a.p(O,a.lg(cx-r*.7,cy-r*.8,cx+r*.8,cy+r*.9,['#ff6e66',0],['#d82a2a',.4],['#a0141f',.8],['#4e0710',1]));
 a.clip(O,()=>{a.soft(cx+r*.2,cy+r*.5,r*.6,r*.5,'#3a0508',.7).soft(cx-r*.5,cy-r*.3,r*.2,r*.14,'#ffe0d8',.9,-30)});
 a.e(cx-r*.42,cy-r*.42,r*.2,r*.13,'#fff4ef',-30,.95);a.line(S(ring(cx,cy,r,r*.96,18)),'#3c0508',1.2,.5)};
CH(52,108,36);CH(110,116,33);
list.push({id:'cherries',label:'Pair of cherries',finish:'vinyl',w:150,h:160,svg:a.out()});
}
module.exports=list;
