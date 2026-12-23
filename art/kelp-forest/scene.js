// Inside a kelp forest, looking slightly up. Light falls from the surface, right of centre; every stem and blade streams the same way, as one current would push them.
const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200),r=Math.round;
// 1. water
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,1200,['#dcefb8',0],['#9fdcc0',.16],['#58b7ae',.42],['#2b8590',.7],['#17566a',1])}"/>`);
a.soft(740,20,560,330,'#fffbd0',.95).soft(700,420,420,420,'#a9e6c8',.5).soft(-20,700,340,620,'#0f4a5c',.65).soft(1220,700,330,620,'#0f4a5c',.65);
// surface seen from below
{let d='',e='';for(let i=0;i<44;i++){const y=R(-6,92),k=1-y/120,x=R(-60,1160),w=R(60,170)*(.5+k);const t=`M${r(x)} ${r(y)}q${r(w*.25)} ${n(-9*k-3)} ${r(w*.5)} ${n(R(-3,3))}t${r(w*.5)} ${n(R(-3,3))}q${r(-w*.3)} ${n(10*k+3)} ${r(-w*.5)} ${n(4*k+2)}t${r(-w*.5)} ${n(-3*k)}`;i%3?d+=t:e+=t}a.p(d,'#fffde4','opacity=".7"').p(e,'#7fcfb4','opacity=".55"')}
// beams: narrow, uneven, gone before they reach the floor
{const g=a.lg(740,0,700,900,['#fffde0',0,.42],['#eafbd2',.45,.15],['#d8f5d0',1,0]);for(const[x0,w0,x1,w1]of[[610,18,230,90],[650,30,360,60],[690,20,470,120],[735,34,610,70],[770,16,700,110],[806,30,850,60],[846,20,960,110],[880,14,1080,50]])a.p(`M${x0} -10h${w0}L${x1+w1} 930H${x1}Z`,g)}
// 2. far kelp, nearly water, and a far shoal
const stem=(x,y0,y1,A0,ph)=>{const p=[];for(let i=0;i<=12;i++){const t=i/12;p.push([x+Math.sin(t*5.2+ph)*A0*(.35+t*.9)+t*A0*.7,y0+(y1-y0)*t])}return p};
a.def('b0','M0 0C12-9 26-15 44-14Q50-18 58-16Q66-20 76-18Q86-22 96-18Q106-19 116-12Q126-12 136-4Q150 0 178 22Q150 14 136 14Q126 18 114 13Q104 17 92 12Q80 17 70 11Q58 15 46 9C30 10 14 8 0 0Z');
a.def('b1','M0 0C10-6 22-9 40-10Q48-15 58-11Q70-17 82-12Q94-16 104-10Q118-13 128-5Q144-6 154 4Q170 10 182 34Q164 24 148 22Q136 24 126 17Q112 20 100 14Q86 19 74 12Q60 16 46 10C28 10 12 7 0 0Z');
a.def('m0','M4 0Q70-8 120 2T170 20M34-8q16 6 30-1M70-10q16 7 30 0M60 8q18-6 34-1M104-6q12 6 22 3');
const kelp=(x,y0,y1,am,w,col,o)=>{const p=stem(x,y0,y1,am,o.ph||0),c=S(p,false).poly;a.line(S(p,false),mix(col[2],'#0f3a3c',.25),w*1.5).line(S(p,false),col[1],w).line(S(p,false),col[0],w*.35,.7);let acc=0,k=0;for(let i=1;i<c.length;i++){acc+=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);if(acc<o.gap)continue;acc=0;k++;const t=i/c.length,sd=k%2?1:-1,g=(sd>0?-34:-112)+R(-16,16)+(o.lean||0),z=o.len/175*(1-.35*t)*R(.85,1.15),[X,Y]=c[i],T=`transform="translate(${r(X)} ${r(Y)})rotate(${r(g)})scale(${z.toFixed(2)} ${(z*(sd>0?1:-1)*(o.fat||1)).toFixed(2)})"`;
 a.raw(`<use href="#b${k%2}" fill="${col[k%3?1:(k%2?0:2)]}" ${T}/>`);if(o.vein)a.raw(`<g ${T}><use href="#m0" stroke="${mix(col[0],'#ffffff',.35)}" stroke-width="1.800" opacity=".45"/></g>`);if(o.float){const q=g/57.3;a.e(X+Math.cos(q)*o.float*1.1,Y+Math.sin(q)*o.float*1.1,o.float*1.15,o.float*.8,col[0],g)}}};
for(const[x,ph]of[[70,0],[180,1],[290,.4],[352,2],[850,.7],[930,1.6],[1010,.2],[1090,1.2],[1160,2.2]])kelp(x,960,-30,40,3.5,['#8fd3b4','#6fbfae','#5cb0a6'],{gap:58,len:62,ph});
{let d='';for(let i=0;i<34;i++){const t=R(0,6.28),q=Math.sqrt(R()),x=420+Math.cos(t)*q*130,y=360+Math.sin(t)*q*46;d+=`M${r(x)} ${r(y)}q8-5 17 0l6-4v8l-6-4q-9 5-17 0`}a.p(d,'#e3f7e6','opacity=".62"')}
// far floor and rocks
a.land([[-20,952],[160,930],[340,956],[560,942],[780,960],[980,936],[1220,950]],['#4f9f9c','#2f7780','#1d5364'],{blades:0,bottom:1215,mottle:6});
for(const[x,y,w,h]of[[250,962,90,46],[330,968,60,28],[760,966,84,40],[560,956,50,22]])a.p(furry(S([[x-w/2,y,1],[x-w*.42,y-h*.6],[x-w*.1,y-h],[x+w*.25,y-h*.86],[x+w/2,y,1]]),7,3,.2),a.lg(0,y-h,0,y,'#6fb0a6','#2f7079'));
// 3. middle kelp
const mid=['#b5b04a','#7f8a38','#53682f'];
for(const[x,ph,l]of[[128,.3,120],[262,1.1,112],[318,.1,92],[888,.9,96],[960,.2,116],[1052,1.4,124]])kelp(x,1000,-40,56,5,mid,{gap:44,len:l*1.25,ph,float:5});
// 6. the arch: one weathered mass with a crooked opening you see through
const ar=S([[812,1040,1],[826,980],[818,930],[846,876],[850,832],[892,790],[930,776],[978,752],[1040,760],[1078,780],[1126,784],[1166,832],[1180,890],[1206,940],[1222,1050,1]]);
const hole=S([[912,1042,1],[906,990],[922,946],[916,914],[950,880],[986,870],[1022,884],[1052,912],[1056,956],[1078,996],[1076,1042,1]]);
a.soft(1010,1040,260,30,'#0c3442',.7);
a.form(ar,['#8fb0a4','#4f7a80','#1f4552'],{k:.26,marks(){let d='',l='';for(let i=0;i<30;i++){const x=R(830,1190),y=R(780,1020);d+=`M${r(x)} ${r(y)}l${r(R(8,18))} ${r(R(-8,4))}l${r(R(4,14))} ${r(R(6,20))}`;l+=`M${r(x+3)} ${r(y-5)}l${r(R(8,16))} ${r(R(-8,3))}`}a.line(d,'#1a3a46',2.600,.55).line(l,'#c5dccb',2,.5);for(let i=0;i<9;i++)a.soft(R(840,1180),R(790,1000),40,22,i%2?'#a9c6b4':'#1f4552',.45)}});
a.p(hole,a.lg(0,870,0,1040,['#4fa6ac',0],['#2b7f8c',.6],['#226a78',1]));a.clip(hole,()=>{a.soft(990,900,60,60,'#8fdcc8',.6);a.p('M900 1010q50-14 100-6t90-4v50H900z','#2f7780');a.line(hole,'#10303c',30,.55,'transform="translate(9 11)"');a.p(furry(S([[930,1012],[950,990],[976,1012]]),5,3,.2),'#3f8a90')});a.line(S([[912,1042],[906,990],[922,946],[916,914],[950,880],[986,870]],false),'#b9d8c6',3,.5);
// pink crust and sea fans on it
a.p(furry(S([[846,876],[852,834],[892,792],[930,778],[978,754],[1040,762],[1078,782],[1124,786],[1160,826],[1120,816],[1070,812],[1030,790],[980,790],[930,812],[890,836],[868,880]]),8,5,.2),a.lg(0,756,0,880,'#f3a9b4','#b7607c'));
a.sym('fan',()=>{const br=(x,y,g,l,w)=>{if(l<9)return'';const q=g/57.3,X=x+Math.cos(q)*l,Y=y+Math.sin(q)*l;F[w>3?0:1]+=`M${n(x)} ${n(y)}Q${n((x+X)/2+R(-3,3))} ${n((y+Y)/2)} ${n(X)} ${n(Y)}`;br(X,Y,g-R(12,26),l*.78,w*.7);br(X,Y,g+R(12,26),l*.78,w*.7)},F=['',''];br(0,0,-90,30,7);a.line(F[0],'#a33a5e',5).line(F[1],'#d9688a',2.200)});
a.place('fan',1000,768,.95);a.place('fan',1096,792,.75,{rot:14});a.place('fan',900,800,.6,{rot:-16});
// 5. sand pocket: scooped between the rocks, lit, rippled
a.land([[-20,1046],[140,1030],[300,1050],[430,1040],[640,1034],[820,1042],[980,1050],[1220,1036]],['#5b9c94','#2c6a74','#15404f'],{blades:0,mottle:6});
const sand=a.land([[-20,1100],[140,1084],[290,1090],[420,1064],[560,1050],[700,1046],[830,1058],[950,1086],[1090,1080],[1220,1098]],['#ece5b4','#bfc495','#5f9088'],{blades:0,mottle:5,horizon:900});a.soft(0,1160,300,130,'#15404f',.75).soft(1200,1160,300,130,'#15404f',.75);
a.clip(sand,()=>{let d='',l='';for(let i=0;i<9;i++){const y=1056+i*15,w=5+i*.8;let p=`M-20 ${y}`;for(let x=-20;x<1200;x+=62)p+=`q15 ${n(-w)} 31 0t31 0`;d+=p;l+=p.replace(`M-20 ${y}`,`M-14 ${y-4}`)}a.line(d,'#7d8a68',3,.4).line(l,'#fbf6cf',2.500,.5);a.soft(640,1080,220,40,'#fffbd0',.6)});a.net([[300,1110],[560,1056],[860,1070],[960,1130],[800,1196],[400,1196]],96,'#fffff0',4,.24,{flat:.4});
// boulders, crusts, corals
const BC=['#7fa3a0','#456e78','#1a3b49'];for(const i of[0,1])a.sym('kb'+i,()=>a.rock(0,0,200,[130,100][i],{col:BC,moss:'#d5748c',noShadow:1}));
for(const[x,y,w,i,f]of[[60,1100,210,0],[236,1076,130,1,1],[1130,1112,240,0,1],[968,1092,110,1],[190,1190,230,1],[1010,1204,190,1,1],[330,1204,120,0]]){a.soft(x+8,y+3,w*.62,14,'#0b2c3a',.6);a.place('kb'+i,x,y,w/200,{flip:f})}
a.sym('cup',()=>{for(const[x,y,k]of[[-16,0,1],[2,-6,1.2],[18,2,.9]]){a.p(`M${x-7*k} ${y-14*k}Q${x-5*k} ${y} ${x-4*k} ${y+6}H${x+4*k}Q${x+5*k} ${y} ${x+7*k} ${y-14*k}Z`,a.lg(x-7,0,x+7,0,'#ffb35c','#c9541c'));a.e(x,y-14*k,7.500*k,3.600*k,'#ffd08a').e(x,y-14*k,4.500*k,2*k,'#a8401a')}});
for(const[x,y,k]of[[36,1010,1.200],[150,1128,1.300],[256,1018,.9],[1092,1012,1.100],[1168,1030,1],[980,1034,.8],[1040,1150,1.200],[330,1128,.9]])a.place('cup',x,y,k);
a.def('rw',tuft(11,58));for(const[x,y,k,c]of[[104,1024,1.200,'#a8385a'],[214,1132,1.100,'#c74f6c'],[1130,1000,1,'#a8385a'],[1030,1128,.9,'#c74f6c'],[300,1140,.9,'#8f2f52'],[930,1050,.8,'#a8385a'],[1186,1150,1.300,'#c74f6c']])a.use('rw',x,y,k,c);
a.place('fan',60,1010,1.050,{rot:-8});a.place('fan',1180,1022,1.100,{rot:10});
// 4. near kelp at the frame, glowing where the light is behind it
const nearK=['#e6cf5c','#b3982f','#7a6a22'];
const hold=(x,y,k)=>{let d='';for(let i=0;i<9;i++){const g=(20+i*17.500)/57.3;d+=`M${x} ${y-26*k}Q${n(x+Math.cos(g)*30*k)} ${n(y-16*k)} ${n(x+Math.cos(g)*54*k)} ${n(y+Math.sin(g)*16*k)}`}a.line(d,'#5b4d1a',9*k).line(d,'#a88f34',4*k)};
hold(70,1120,1.200);hold(196,1160,1.100);hold(1140,1140,1.200);
kelp(70,1110,-60,60,10,nearK,{gap:80,len:270,ph:.2,float:10,vein:1,fat:1.1});
kelp(1150,1130,-60,-52,10,nearK,{gap:80,len:255,ph:.6,float:10,vein:1,fat:1.1});
kelp(196,1150,-60,-56,9,['#d6c24e','#9c8c2c','#65601f'],{gap:92,len:200,ph:1.5,float:9,vein:1});
// 7. bubbles and drifting specks
{let i=0;for(const[x0,y0,m]of[[390,900,12],[820,740,11]])for(let j=0;j<m;j++){const x=x0+Math.sin(j*1.3)*15+R(-6,6),y=y0-j*46+R(-9,9),q=3+j*.75+R(-1,1.5);a.e(x,y,q,q,'#eafff4',0,.32);a.raw(`<circle cx="${n(x)}" cy="${n(y)}" r="${n(q)}" stroke="#f3fff8" stroke-width="1.400" opacity=".85"/>`);a.e(x-q*.35,y-q*.4,q*.28,q*.22,'#ffffff')}let d='';for(;i<70;i++)d+=`M${r(R(0,1200))} ${r(R(100,1000))}h.1`;a.line(d,'#f3ffe6',2.600,.5)}
module.exports=a;
