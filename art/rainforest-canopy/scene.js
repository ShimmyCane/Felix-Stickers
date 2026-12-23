// High in the treetops, warm wet morning, light from the upper right. Four ranks of crowns fade into mist; a rope bridge sags from the platform on the left to the right edge; near limbs and leaves frame it.
const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200),r=Math.round;
// 1. sky and mist
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,760,['#a9d6dc',0],['#d9ecd9',.45],['#fbf4d3',.8],['#dfe9bd',1])}"/>`);a.soft(870,190,560,360,'#fffbe0',.95);a.streak(420,150,620,34,'#ffffff',.6).streak(980,330,520,26,'#fffdf0',.7).streak(300,300,500,26,'#ffffff',.5);
// 2. blue ridge with a thin fall
{const g=S([[300,560,1],[330,470],[400,440],[470,404],[560,392],[620,380],[700,384],[760,412],[850,424],[920,462],[1010,476],[1100,560,1]]);a.p(furry(g,10,4,.3),a.lg(0,380,0,540,'#9fc3c0','#cfe0c6'));a.clip(g,()=>{let d='',l='';for(let i=0;i<16;i++){const x=380+i*40;d+=`M${x} ${r(R(400,440))}l${r(R(-20,6))} ${r(R(50,90))}`;l+=`M${x+12} ${r(R(400,440))}l${r(R(-12,10))} ${r(R(40,80))}`}a.line(d,'#7fa9aa',6,.35).line(l,'#e6f0d6',5,.4)});a.p('M640 388Q648 384 656 388Q654 440 662 512H636Q644 440 640 388Z',a.lg(0,386,0,512,'#ffffff','#f3fbf4'));a.line('M645 400q-1 50-4 100M652 404q0 50 5 96','#b9d9dc',1.500,.8);a.soft(650,508,60,22,'#ffffff',.95)}
// one crown, drawn as heaped boughs lit from the upper right, in four distances
const crown=(id,c,lob,st)=>a.sym(id,()=>{const L=[[-62,-6,46],[60,-2,48],[-30,-36,48],[34,-40,50],[2,-62,44],[-4,-10,58]].slice(0,lob);const base=S([[-116,30,1],[-108,-10],[-80,-48],[-40,-84],[4,-104],[50,-88],[90,-54],[112,-10],[116,30,1]]);a.p(furry(base,st,st*.6,.4),a.lg(-90,20,70,-90,c[3],c[2],c[1]));for(const[x,y,q]of L){const p=[];for(let i=0;i<9;i++){const g=i*.698,u=R(.86,1.12);p.push([x+Math.cos(g)*q*u,y+Math.sin(g)*q*.74*u])}const s=S(p);a.p(furry(s,st,st*.6,.3),a.lg(x-q*.6,y+q*.7,x+q*.6,y-q*.7,[c[3],0],[c[2],.35],[c[1],.7],[c[0],1]));for(let i=0;i<(st<9?5:0);i++)a.use('cl'+i%2,x+R(-.1,.5)*q,y-R(.05,.5)*q,q/62*R(.7,1),mix(c[0],c[1],R(0,.7)),{rot:R(0,360),op:.8})}});
a.def('cl0',leaves(16,22,13,5));a.def('cl1',leaves(16,22,13,5));
crown('ca',['#dcebc6','#c9deb8','#b3d0ae','#a0c3a8'],4,13);crown('cb',['#d6e79c','#a9cb82','#86b173','#6d9d6c'],5,8);crown('cc',['#dcea86','#92be5a','#5f9648','#40753f'],6,7);
const row=(id,y,k,m,j,o={})=>{for(let i=0;i<m;i++){const x=(i+.5+R(-.22,.22))*1260/m-30;a.place(id,x,y+R(-j,j),k*R(.85,1.200),{flip:0,op:o.op})}};
row('ca',540,.52,12,12);a.soft(600,556,760,36,'#fbf8e0',.85);
row('ca',590,.76,9,12);a.soft(500,606,620,30,'#fbf8e0',.7);
// emergents: bare pale trunks, wide flat crowns
const em=(x,base,h,k,id,c)=>{a.trunk({x,base,top:base-h,w:15*k,flare:.4,lean:8,col:c});for(const[dx,dy]of[[-70,-34],[62,-40],[-28,-52],[30,-56]])a.branch([[x+4,base-h+30*k],[x+dx*k*.5,base-h+8*k],[x+dx*k,base-h+dy*k*.7]],8*k,3*k,c);for(const[dx,dy,q]of[[-66,-20,.62],[64,-26,.62],[0,-34,.8]])a.place(id,x+dx*k,base-h+dy*k,q*k,{flat:.55})};
em(400,650,250,1,'cb',['#efe6cf','#cfc4a9','#a39a84']);em(1010,640,215,.85,'cb',['#efe6cf','#cfc4a9','#a39a84']);
row('cb',668,.98,8,16);a.soft(720,690,640,34,'#f6f6d6',.75).soft(180,676,300,30,'#f6f6d6',.6);
row('cc',800,1.250,6,16,{op:.92});a.soft(520,800,520,44,'#eef3cc',.6).soft(1040,770,280,40,'#eef3cc',.55);
row('cc',950,1.650,5,20);a.soft(620,930,460,50,'#dcebb8',.4);row('cc',1130,2.100,4,20);
a.p('M-20 700H1220V1220H-20Z',a.lg(0,760,0,1200,['#1f4a38',0,0],['#1f4a38',1,.62]));
// far birds of mist: two slanting beams
{const g=a.lg(1100,0,560,900,['#fffbe0',0,.55],['#fffbe0',.6,.16],['#fffbe0',1,0]);a.p('M1010-10h70L640 960H430Z',g).p('M880-10h36L330 880H240Z',g).p('M1130-10h40L900 960H790Z',g)}
// 4. platform tree
const bk=['#7f7058','#a5906c','#d8c194'];
a.p(S([[24,-20,1],[30,300],[18,620],[26,900],[6,1220,1],[232,1220,1],[206,900],[200,620],[208,300],[198,-20,1]]),a.lg(16,0,208,0,['#4a3f33',0],['#7f6a4e',.45],['#c4a878',.85],['#a88f66',1]));
{let d='',l='';for(let i=0;i<34;i++){const x=R(30,196),y=R(-10,1150),h=R(50,150);d+=`M${r(x)} ${r(y)}q${r(R(-9,9))} ${r(h/2)} ${r(R(-4,4))} ${r(h)}`;if(i%2)l+=`M${r(x+5)} ${r(y+8)}q${r(R(-9,9))} ${r(h/3)} ${r(R(-4,4))} ${r(h*.7)}`}a.line(d,'#3a2f26',3,.5).line(l,'#ecd6a6',2.200,.4)}
const moss=['#dbe67a','#8fb548','#4a7a34'];
const mossy=(pts,st=8)=>{const s=S(pts),ys=pts.map(p=>p[1]);a.p(furry(s,st,st*.8,.4),a.lg(0,Math.min(...ys),0,Math.max(...ys),...moss))};
mossy([[24,40],[60,30],[92,90],[84,180],[100,280],[70,350],[40,310],[26,200]]);mossy([[186,420],[202,410],[206,520],[196,640],[176,600],[170,500]]);mossy([[22,880],[80,890],[110,960],[90,1080],[110,1200],[10,1210]]);
// spiral vine
for(const[y0]of[[640],[430],[220],[10]])a.branch([[204,y0-36],[150,y0+18],[80,y0+50],[24,y0+66]],18,17,['#c3c46a','#7f8a3e','#4a5528']);
// platform: back half, then front; planks run front to back, each board shaded on its own
const PX=120,PY=772,PR=236,PK=.2;
a.soft(PX,PY+80,PR*1.050,40,'#173426',.6);
a.p(`M${PX-PR} ${PY}A${PR} ${PR*PK} 0 0 1 ${PX+PR} ${PY}V${PY+24}A${PR} ${PR*PK} 0 0 1 ${PX-PR} ${PY+24}Z`,a.lg(PX-PR,0,PX+PR,0,'#5a432c','#a67c4e','#c99a62'));
{const t=S([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>[PX+Math.cos(i*.3927)*PR,PY+Math.sin(i*.3927)*PR*PK]));a.p(t,'#8a683f');a.clip(t,()=>{for(let i=0;i<15;i++){const u0=-1+i*2/15,u1=u0+2/15-.012,k=.9,c=mix('#c49a66','#edd0a0',R(0,1));a.p(`M${n(PX+u0*PR*k)} ${PY-52}H${n(PX+u1*PR*k)}L${n(PX+u1*PR*1.08)} ${PY+52}H${n(PX+u0*PR*1.08)}Z`,a.lg(0,PY-50,0,PY+50,mix(c,'#6a4c2e',.3),c))}a.soft(PX-30,PY+4,120,18,'#3a2a1c',.6)})}
// trunk again, in front of the far half of the deck
a.p(S([[24,560,1],[20,700],[26,770],[60,782],[120,786],[180,780],[204,768],[202,700],[201,560,1]]),a.lg(16,0,208,0,['#4a3f33',0],['#7f6a4e',.45],['#c4a878',.85],['#a88f66',1]));a.line('M52 580q-6 90 0 190M90 566q8 110 0 214M130 580q-4 100 4 200M170 570q6 100 0 206','#3a2f26',3,.5).line('M60 590q-6 80 0 180M140 590q-4 90 4 180M178 580q6 80 0 180','#ecd6a6',2.200,.45);mossy([[186,560],[203,556],[205,640],[196,690],[178,650],[174,600]]);a.branch([[204,604],[150,658],[80,690],[24,706]],18,17,['#c3c46a','#7f8a3e','#4a5528']);a.p(furry(S([[14,772],[60,764],[120,776],[200,762],[214,776],[150,794],[60,792]]),7,5,.3),'#7fa544');
// deck edge
a.p(`M${PX-PR} ${PY}A${PR} ${PR*PK} 0 0 0 ${PX+PR} ${PY}V${PY+24}A${PR} ${PR*PK} 0 0 1 ${PX-PR} ${PY+24}Z`,a.lg(PX-PR,0,PX+PR,0,'#5a432c','#a67c4e','#d9ab70'));{let d='';for(let i=1;i<18;i++){const u=-1+i/9,x=PX+u*PR,y=PY+PR*PK*Math.sqrt(1-u*u);d+=`M${n(x)} ${n(y)}v24`}a.line(d,'#4a3622',2,.7)}
for(const[x0,y0,x1,y1]of[[200,818,150,940],[60,820,90,940]])a.branch([[x0,y0],[x1,y1]],20,16,['#d9b07a','#9a7348','#5a4029']);
// 3. the bridge: one curve; far rail, boards, near rail. t runs from the deck to the right edge
const N=30,X0=330,X1=1225,BY=x=>{const t=(x-X0)/(X1-X0);return 782+(702-782)*t+4*92*t*(1-t)},DX=20,DY=-34;
const rope=(p,w,o=1)=>{const s=S(p,false);a.line(s,'#5a4526',w+2,o).line(s,'#d3b478',w*.75,o)};
const xs=[];for(let i=0;i<=N;i++)xs.push(X0+(X1-X0)*i/N);
const rail=(dx,dy,h,w,op,c)=>{const top=xs.map(x=>[x+dx,BY(x)+dy-h]),bot=xs.map(x=>[x+dx,BY(x)+dy]);let d='';for(let i=0;i<N;i++){d+=`M${n(top[i][0])} ${n(top[i][1])}L${n(bot[i+1][0])} ${n(bot[i+1][1])}M${n(bot[i][0])} ${n(bot[i][1])}L${n(top[i+1][0])} ${n(top[i+1][1])}`}a.line(d,c[0],w*.5+1,op).line(d,c[1],w*.42,op);rope(top.filter((_,i)=>i%2===0),w,1)};
rail(DX,DY,104,5,.8,['#5a4a2c','#b39a64']);
{const s=S([...xs.map(x=>[x,BY(x)+10]),...xs.slice().reverse().map(x=>[x+DX,BY(x)+DY+8])]);a.p(s,'#2f3a24','opacity=".5"')}
for(let i=0;i<N;i++){const xa=xs[i]+2.500,xb=xs[i+1]-2.500,k=R(0,1),c=mix('#b98f5c','#ecd0a0',k),q=[[xa+DX,BY(xa)+DY],[xb+DX,BY(xb)+DY],[xb,BY(xb)],[xa,BY(xa)]];a.p(`M${n(xa)} ${n(BY(xa))}L${n(xb)} ${n(BY(xb))}v9L${n(xa)} ${n(BY(xa)+9)}Z`,'#6a4c2e').p(S(q.map(p=>[...p,1])),a.lg(q[3][0],q[3][1],q[1][0],q[1][1],mix(c,'#7f5f3a',.25),mix(c,'#fff0cc',.25)));if(i%2)a.line(`M${n(xa+8)} ${n(BY(xa)-3)}l${DX*.8} ${DY*.8}M${n(xb-8)} ${n(BY(xb)-4)}l${DX*.7} ${DY*.7}`,'#7f5f3a',1.300,.6)}
rope(xs.filter((_,i)=>i%2===0).map(x=>[x,BY(x)+5]),5);
rail(0,0,116,7,.95,['#5a4526','#d9bd84']);
{let d='';for(let i=0;i<=N;i+=3)d+=`M${n(xs[i])} ${n(BY(xs[i])-116)}V${n(BY(xs[i])+4)}`;a.line(d,'#5a4526',6).line(d,'#d3b478',3.200)}
// posts where it is tied to the deck
for(const[x,y,h]of[[318,792,150],[344,744,136],[-6,800,140],[150,822,140],[236,812,142]]){a.p(`M${x-9} ${y}V${y-h}H${x+9}V${y}Z`,a.lg(x-9,0,x+9,0,'#6a4c2e','#a67c4e','#e6c08a'));a.e(x,y-h,9,3.500,'#f3d9a8');a.line(`M${x-10} ${y-h+18}h20M${x-10} ${y-h+24}h20M${x-10} ${y-h+30}h20`,'#d9bd84',4)}
rope([[-20,694],[60,712],[150,700],[190,706],[236,686],[280,684],[318,660],[340,664]],6);rope([[-20,744],[60,760],[150,752],[236,738],[318,716]],5);
// ferns, bromeliads, orchids
a.sym('fc',()=>{for(const[g,l]of[[-172,92],[-150,108],[-30,108],[-8,92],[-122,104],[-58,104]])a.frond(0,0,l,g,'#4f8238',{bend:64,pairs:9});for(const[g,l]of[[-136,96],[-44,96],[-102,92],[-76,92]])a.frond(0,0,l,g,'#9cc452',{bend:56,pairs:9})});
a.sym('br',()=>{const bl=(g,l,w,c)=>{const q=g/57.3,X=Math.cos(q)*l,Y=Math.sin(q)*l,m=[X*.55,Y*.55-l*.12];return a.p(`M${n(-Math.sin(q)*w)} ${n(Math.cos(q)*w)}Q${n(m[0]-w*.8)} ${n(m[1])} ${n(X)} ${n(Y+l*.12)}Q${n(m[0]+w*.8)} ${n(m[1]+w)} ${n(Math.sin(q)*w)} ${n(-Math.cos(q)*w)}Z`,c)};for(const g of[-176,-150,-122,-58,-30,-4])bl(g,64,9,a.lg(0,0,Math.cos(g/57.3)*64,Math.sin(g/57.3)*64,'#2f6a3a','#7fb04a'));for(const g of[-160,-134,-104,-76,-46,-20])bl(g,50,8,a.lg(0,0,Math.cos(g/57.3)*50,Math.sin(g/57.3)*50,'#d13f4a','#8fc054'));for(const g of[-140,-112,-90,-68,-40])bl(g,30,6.500,'#ee5a4e');a.e(0,-7,7,5,'#ffd36a')});
a.sym('or',()=>{a.line('M0 0Q14-22 44-24T92 2','#6f9444',3);for(const[x,y,k]of[[36,-24,1],[60,-20,.95],[82,-6,.85]]){for(const g of[-90,-18,54,126,198]){const q=g/57.3;a.e(x+Math.cos(q)*9*k,y+Math.sin(q)*9*k,8.500*k,5.500*k,g%4?'#f3b6dc':'#fbdcf0',g)}a.e(x,y+4*k,4.500*k,5.500*k,'#c43a8f').e(x,y+1,2*k,2*k,'#ffe07a')}});
a.place('br',196,330,1.100,{rot:28});a.place('br',34,470,1,{rot:-16});a.place('fc',200,470,.8,{rot:30});a.place('or',196,200,1.100);a.place('fc',20,240,.9,{rot:-20});a.place('br',150,1010,1.150);a.place('fc',70,850,.8);
// 5. big limb, upper right
const LB=['#c9ab7c','#7f684a','#3f3426'];
const limb=(pts,w0,w1)=>{a.branch(pts,w0,w1,LB);const c=S(pts,false).poly;let d='',l='';for(let i=0;i<c.length-8;i+=3){const t=i/c.length,w=w0+(w1-w0)*t;for(let j=0;j<2;j++){const v=R(-.1,.42)*w,p=c[i],q=c[i+7];d+=`M${n(p[0])} ${n(p[1]+v)}L${n(q[0])} ${n(q[1]+v+R(-3,3))}`;if(j)l+=`M${n(p[0])} ${n(p[1]+v-4)}L${n(c[i+5][0])} ${n(c[i+5][1]+v-4)}`}}a.line(d,'#2f261c',2.400,.5).line(l,'#e9cf9c',1.800,.4);
 const u=[],b=[];c.forEach((p,i)=>{if(i%5)return;const w=w0+(w1-w0)*i/c.length;u.push([p[0],p[1]-w*.56-R(0,4)]);b.unshift([p[0],p[1]-w*(i%2?.08:.26)])});const m=S([...u,...b]);a.p(furry(m,8,7,.4),a.lg(0,Math.min(...u.map(p=>p[1])),0,Math.max(...b.map(p=>p[1])),...moss));a.fur(m,60,-80,8,'#eef2a0',2,.55,{jit:50,gap:9})};
a.branch([[960,300],[900,220],[850,120],[840,20]],34,14,LB);a.branch([[840,268],[780,320],[730,336]],22,8,LB);
limb([[1230,346],[1100,322],[960,292],[820,268],[690,252]],100,13);
// lianas
const li=(p,w)=>a.branch(p,w,w*.8,['#a9ad5c','#6f7a3a','#3f4a26']);
li([[1120,330],[1090,440],[1130,560],[1100,640],[1120,760]],9);li([[900,286],[830,400],[700,410],[560,300],[430,60],[400,-30]],7);li([[1010,310],[1030,420],[990,500],[1010,590]],6);li([[204,120],[330,230],[480,190],[560,-20]],6);li([[760,262],[752,330],[764,400]],5);
a.def('lv',leaves(9,0,120,14));
{const hang=(x,y,m,k)=>{for(let i=0;i<m;i++){const g=i%2?35:145;a.raw(`<path d="M0 0C8-9 20-9 28 0C20 7 8 8 0 0Z" fill="${['#6f9f40','#a5cc5a','#4f8238'][i%3]}" transform="translate(${n(x+Math.sin(i)*4)} ${n(y+i*24*k)})rotate(${g})scale(${n(k)})"/>`)}};hang(1102,420,9,1.100);hang(1016,350,9,.9);hang(756,290,5,.8);hang(1212,380,10,1.100)}
a.place('fc',1010,268,.95);a.place('fc',1150,300,1.100,{flip:1});a.place('br',900,254,.95);a.place('or',800,240,1);a.place('fc',846,100,.55);a.place('fc',742,240,.45);
// lower limb, near
limb([[1230,1030],[1100,1050],[960,1066],[850,1076],[730,1070]],112,20);a.place('fc',1010,1016,1);a.place('br',890,1040,1.050);a.place('fc',780,1060,.6,{flip:1});
// 7. near leaves
a.sym('mo',()=>{const T=S([[0,0,1],[-40,-34],[-92,-30],[-128,10],[-126,40,1],[-84,34,1],[-132,58],[-126,96,1],[-76,76,1],[-118,112],[-100,146,1],[-56,112,1],[-78,158],[-50,186,1],[-26,142,1],[-26,196],[0,226,1],[26,196],[26,142,1],[50,186,1],[78,158],[56,112,1],[100,146,1],[118,112],[76,76,1],[126,96,1],[132,58],[84,34,1],[126,40,1],[128,10],[92,-30],[40,-34]]);a.p(T,a.lg(-110,150,110,-20,['#1f5a34',0],['#3f8a42',.5],['#9cc852',1]));a.line('M0 2Q4 110 0 216','#d9ea9a',5,.85).line('M0 20Q-50 0-108 8M0 20Q50 0 108 8M0 52Q-50 50-108 66M0 52Q50 50 108 66M0 88Q-44 90-94 122M0 88Q44 90 94 122M0 124Q-26 134-50 166M0 124Q26 134 50 166','#cfe48c',2.600,.6).line('M-30-26Q-86-22-120 14M30-26Q86-22 120 14','#e9f3b0',2.500,.6)});
a.sym('pd',()=>{const T=S([[0,0,1],[-34,-60],[-44,-150],[-34,-250],[0,-330,1],[34,-250],[44,-150],[34,-60]]);a.p(T,a.lg(-44,0,44,0,['#2f6f38',0],['#5fa044',.48],['#b9da66',.52],['#7fb84a',1]));let d='';for(let i=1;i<15;i++){const y=-i*20,w=42*Math.sin(Math.PI*Math.min(1,.12+i/16));d+=`M0 ${y}Q${n(-w*.5)} ${y-12} ${n(-w)} ${y-26}M0 ${y}Q${n(w*.5)} ${y-12} ${n(w)} ${y-26}`}a.line(d,'#e3f0a0',1.500,.45).line('M0 10V-322','#e9f3b0',5,.9)});
a.sym('ht',()=>{a.p('M0 0C-30-34-86-26-84 26C-80 82-28 110 6 160C30 108 88 76 84 22C80-28 28-34 0 0Z',a.lg(-70,110,70,-20,['#1f5a34',0],['#4f9440',.5],['#b3d65c',1]));a.line('M0 2Q8 80 6 150','#e3f0a8',4,.9).line('M2 24Q-30 14-66 26M2 24Q34 10 68 20M6 56Q-26 54-56 72M6 56Q36 48 62 62M8 90Q-14 92-30 108M8 90Q28 84 40 98','#d9ea9a',2.200,.6)});
for(const[id,x,y,k,g,f]of[['pd',-20,1230,1.050,14],['pd',300,1260,.9,-14],['pd',210,1250,1,8],['mo',60,1050,1.100,-24],['mo',330,1120,.85,18],['pd',1190,1260,.95,-22],['pd',1080,1280,.8,-4],['mo',1160,1090,1,24],['mo',980,1150,.7,-14],['ht',60,-30,1.050,18],['ht',230,-60,.95,-12],['mo',-10,60,.95,-40],['ht',330,-70,.75,-26],['ht',1180,-40,.9,22],['ht',1090,-70,.7,8]]){a.soft(x,y+60*k,60*k,40*k,'#12301f',.25);a.place(id,x,y,k,{rot:g,flip:f})}
{let i=0;for(const[x,y]of[[40,1130],[104,1180],[352,1200],[1140,1180],[1190,1130],[60,60],[230,20],[1160,40],[150,1140]]){a.e(x,y,5,6.500,'#e9fbf0',0,.75).e(x-1.500,y-2,1.600,2,'#ffffff')}}
module.exports=a;
