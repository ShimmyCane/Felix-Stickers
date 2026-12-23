const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
const r=Math.round;

// 1. sky: deep dusk blue, violet-rose, apricot glow at the left horizon; stars and crescent moon
a.raw(`<rect width="1200" height="520" fill="${a.lg(0,0,0,505,['#394a7e',0],['#5a679e',.28],['#8f83b0',.56],['#c497aa',.78],['#e8b4a0',.92],['#eec3a6',1])}"/>`);
a.soft(260,492,520,190,'#ffc184',.95).soft(250,500,260,80,'#ffe0a8',.95).soft(1100,480,420,200,'#6f75aa',.55);
a.streak(330,372,520,30,'#f3b3a0',.6).streak(150,426,360,20,'#ffd7ae',.7).streak(790,318,440,24,'#c9a2bd',.45);
{let small='',big='';for(let i=0;i<40;i++){const x=r(20+(i*197)%1160+R(-14,14)),y=r(R(14,228));if(Math.hypot(x-880,y-140)<70)continue;const s=i%7===0?3.4:R(1.4,2.4);const t=`M${x} ${y-s}q0 ${s} ${s} ${s}q${-s} 0 ${-s} ${s}q0 ${-s} ${-s} ${-s}q${s} 0 ${s} ${-s}Z`;i%7===0?big+=t:small+=t}
 a.p(small,'#e8ecff','opacity=".75"').p(big,'#fff8e4');for(const[x,y]of[[214,66],[604,104],[1042,58]])a.soft(x,y,7,7,'#dfe4ff',.7)}
a.soft(880,140,92,92,'#e9e3ff',.45).soft(880,140,46,46,'#fff3d8',.4);
a.p('M884 111C908 114 920 136 912 154C904 172 880 176 862 164C882 164 896 154 897 141C898 128 893 119 884 111Z',a.lg(862,111,912,170,'#fff9e6','#f6dcb4'));

// 2. far: two layers of rounded mountains and a dark line of narrow spruces (drawn again upside down in the lake)
const far1=S([[-20,500,1],[-20,420],[70,388],[170,404],[270,436],[380,396],[470,356],[545,366],[640,414],[720,396],[830,342],[905,352],[1000,402],[1100,372],[1220,388],[1220,500,1]]);
const far2=S([[-20,500,1],[-20,446],[90,434],[190,466],[300,476],[400,450],[500,412],[590,432],[680,468],[780,446],[880,404],[980,424],[1070,456],[1150,436],[1220,440],[1220,500,1]]);
let trees='';
for(let x=-16;x<1220;x+=R(10,19)){const h=R(17,40)*(x>150&&x<360?.7:1),w=h*R(.17,.24);let d=`M${r(x)} ${r(500-h)}`;for(let k=1;k<=3;k++){const y=500-h+h*k/3.2,b=w*(.35+.3*k);d+=`L${r(x+b)} ${r(y)}L${r(x+b*.4)} ${r(y-2)}`}d+=`L${r(x+w)} 501L${r(x-w)} 501`;for(let k=3;k>=1;k--){const y=500-h+h*k/3.2,b=w*(.35+.3*k);d+=`L${r(x-b*.4)} ${r(y-2)}L${r(x-b)} ${r(y)}`}trees+=d+'Z'}
const g1=a.lg(0,340,0,500,['#7c76ab',0],['#9c86ac',.6],['#c9a0a8',1]),g2=a.lg(0,400,0,500,['#545a8c',0],['#6d6593',.65],['#8f7694',1]);
const hills=()=>{a.p(far1,g1);a.clip(far1,()=>{a.soft(240,450,240,70,'#f0b8a0',.6).soft(470,372,90,26,'#b59cc2',.6).soft(830,358,100,26,'#b59cc2',.55)});
 a.p(far2,g2);a.clip(far2,()=>{a.soft(230,480,220,40,'#c98f98',.55).soft(880,420,110,26,'#7f7cb0',.7).soft(500,428,100,24,'#7f7cb0',.7)});
 a.p(trees,'#2f3d5c');a.p(`M-20 494H1220V502H-20Z`,'#2f3d5c')};
hills();

// 3. lake: a still mirror of sky and mountains, mist, long ripples
const lake=S([[-20,501,1],[1220,501,1],[1220,880,1],[-20,880,1]]);
a.p(lake,a.lg(0,500,0,830,['#e2b4a6',0],['#c29db0',.14],['#948bb4',.38],['#69719f',.68],['#46527c',1]));
a.clip(lake,()=>{a.soft(260,510,460,130,'#ffc690',.9).soft(250,540,150,120,'#ffdcaa',.7);
 a.raw('<g transform="matrix(1 0 0 -0.94 0 970)" opacity=".72">');hills();a.raw('</g>');
 a.soft(600,660,800,90,'#8d8ab8',.28).soft(880,790,520,110,'#2f3a62',.6).soft(160,780,300,80,'#4a4f7c',.45);
 let lit='',dk='';for(let i=0;i<46;i++){const y=R(528,800),k=(y-500)/300,x=R(-20,1100),l=R(40,150)*(.4+k),h=1+k*2.2;const t=`M${r(x)} ${r(y)}q${r(l/2)} ${-r(h)} ${r(l)} 0q${-r(l/2)} ${r(h)} ${-r(l)} 0`;i%3?lit+=t:dk+=t}
 a.p(lit,'#e6cfe0','opacity=".42"').p(dk,'#313b66','opacity=".4"');
 let gl='';for(let i=0;i<22;i++){const y=r(R(516,690)),x=r(260+R(-150,150)*(y-470)/200),l=r(R(14,46));gl+=`M${x} ${y}h${l}`}a.line(gl,'#ffe2b8',2.5,.75);
 a.soft(880,742,30,8,'#fff0d0',.7);let m='';for(let i=0;i<9;i++){const y=r(706+i*9+R(-3,3)),l=r(34-i*2.4+R(-5,5));m+=`M${r(880-l/2+R(-7,7))} ${y}h${l}`}a.line(m,'#f7e4c8',2,.5);
 a.soft(330,505,420,9,'#f6e2e6',.85).soft(820,508,480,10,'#d3c6e4',.75).soft(620,516,240,5,'#f2e4ee',.7)});

// 3b. small island with five spruces, and its reflection
{const isle=S([[742,531,1],[756,522],[786,515],[820,517],[852,513],[884,521],[902,531,1],[860,535],[806,536]]);
 a.raw('<defs><g id="isp">');a.spruce(0,0,100,['#1f2c43','#2c3d52','#435368'],{width:.19});a.raw('</g></defs><g id="isle">');
 [[776,44],[798,66],[822,82],[846,58],[868,38]].forEach(([x,h])=>a.raw(`<use href="#isp" transform="translate(${x} 522)scale(${h/100})"/>`));
 a.p(isle,a.lg(0,514,0,536,['#5d5a6c',0],['#2b3148',1]));a.raw('</g><use href="#isle" transform="matrix(1 0 0 -0.9 0 1012)" opacity=".55"/>');
 a.line('M752 537h60M830 540h66M780 552h40M824 566h24M812 596h30','#b8a6c8',2,.6).line('M748 533Q820 540 896 533','#e8c9c8',1.5,.6)}

// 4. shore: damp sand, pebbles, stones in the water, drift logs
const edgeP=[[-20,802],[60,786],[130,800],[215,792],[300,772],[380,780],[470,766],[545,778],[640,774],[715,797],[800,796],[870,818],[945,812],[1030,830],[1110,826],[1220,846]];
const beach=S([[-20,802,1],...edgeP.slice(1,-1),[1220,846,1],[1220,1220,1],[-20,1220,1]]);
a.line(S(edgeP.map(([x,y])=>[x,y-2]),false),'#d8c0cc',2,.55,'stroke-dasharray="90 14 40 22 150 30"');
a.p(beach,a.lg(0,770,0,900,['#655c6c',0],['#86767a',.3],['#a18d85',.7],['#8c8378',1]));
a.clip(beach,()=>{a.line(S(edgeP.map(([x,y])=>[x,y+6]),false),'#4f4a62',16,.3);a.soft(230,815,330,30,'#c8a596',.55).soft(820,858,260,26,'#b49a98',.45);
 const c=['','','',''];for(let i=0;i<80;i++){const x=R(-10,1210),y=802+R(0,86)+(x>600?(x-600)*.07:x<250?16-x*.06:-14),w=R(3,8)*(.7+(y-780)/180);c[i%4]+=`M${r(x-w)} ${r(y)}q0 ${-r(w*.8)} ${r(w)} ${-r(w*.7)}t${r(w)} ${r(w*.7)}q${-r(w)} ${r(w*.5)} ${-r(w*2)} 0`}
 ['#bba9a8','#6a6070','#a4918c','#7b7484'].forEach((col,i)=>a.p(c[i],col,'opacity=".85"'))});
const stoneCol={col:['#b7a9b4','#7d7288','#4d4763']};
['rk0','rk1'].forEach(id=>{a.raw(`<defs><g id="${id}">`);a.rock(0,0,100,50,{...stoneCol,noShadow:1});a.raw('</g></defs>')});
[[36,776,36,18],[78,782,22,11],[520,756,42,20],[552,764,22,11],[600,742,20,9],[972,790,54,28],[1018,800,30,15],[930,796,24,11],[1150,816,40,18]].forEach(([x,y,w,h],i)=>{a.soft(x,y+9,w*.7,7,'#2c3358',.55);a.raw(`<use href="#rk${i%2}" transform="translate(${x} ${y})scale(${(i%3?1:-1)*w/100} ${h/50})"/>`);a.line(`M${x-w*.7} ${y+3}h${w*1.35}M${x-w*.4} ${y+9}h${w*.7}`,'#cdb6cc',1.5,.6)});
const drift=(pts,x0,y0,x1,y1)=>{const s=S(pts);a.soft((x0+x1)/2,Math.max(y0,y1)+10,Math.abs(x1-x0)*.55,11,'#2e2b3c',.55);a.p(s,a.lg(0,Math.min(y0,y1)-12,0,Math.max(y0,y1)+12,['#c6b4aa',0],['#968480',.5],['#5d5060',1]));
 a.clip(s,()=>{let d='',e='';for(let i=0;i<22;i++){const t=R(0,.85),x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+R(-10,10),t2=`M${r(x)} ${r(y)}q18 ${r(R(-3,3))} ${r(R(28,48))} ${r((y1-y0)*.16)}`;i%3?d+=t2:e+=t2}a.line(d,'#54465a',2,.5).line(e,'#e2d2c4',1.6,.6)})};
drift([[520,838],[540,826],[610,822],[668,812],[708,816],[714,830],[680,834],[612,842],[548,852],[524,850]],522,840,712,822);
a.line('M640 822Q652 798 676 790M660 800q-2-12 4-18','#9a8a86',7);
a.e(525,843,7,11,'#cdb9a4',14);
drift([[960,860],[984,852],[1050,864],[1120,872],[1140,884],[1124,894],[1048,886],[976,878]],962,862,1138,884);
a.line('M1052 866Q1070 846 1096 842','#9a8a86',6);

// 6a. clearing: dusky grass and pine needles
const grass=S([[-20,866,1],[70,858],[130,846],[215,850],[300,834],[390,852],[460,844],[560,860],[640,848],[720,872],[800,870],[890,894],[980,890],[1090,912],[1220,900,1],[1220,1220,1],[-20,1220,1]]);
a.soft(300,848,200,20,'#7c806f',.7).soft(640,862,220,22,'#7c806f',.7).soft(960,900,230,22,'#7c806f',.7);
a.p(grass,a.lg(0,840,0,1200,['#8a8f7c',0],['#6f7c68',.3],['#566858',.7],['#3f5049',1]));
a.clip(grass,()=>{a.soft(220,1040,260,120,'#8b9a7a',.6).soft(1040,1080,230,110,'#7d8c78',.55).soft(560,880,340,40,'#a39a82',.55).soft(620,1190,520,90,'#2c3a40',.6).soft(30,950,160,90,'#35464a',.6);
 let d='',e='';for(let i=0;i<190;i++){const x=R(0,1200),y=R(860,1200),l=4+(y-840)/30,g=R(-.5,.5)+(i%2?0:3.14);const t=`M${r(x)} ${r(y)}l${r(Math.cos(g)*l*1.3)} ${r(Math.sin(g)*l*.6)}`;i%3?d+=t:e+=t}a.line(d,'#9b8263',2,.55).line(e,'#b6bd96',1.6,.45)});
a.def('t1',tuft(11,44)).def('t2',tuft(9,34));
for(const[x,y,k]of[[140,852,.45],[232,856,.3],[318,842,.42],[336,846,.28],[452,852,.35],[545,866,.5],[566,864,.3],[668,858,.4],[756,880,.32],[815,878,.46],[905,902,.34],[1004,900,.3]])a.use('t2',x,y,k*1.3,'#808a70');
a.scatter(34,500,[[40,780,330,880],[440,900,810,1090],[290,975,510,1075],[740,985,965,1085],[100,935,335,1130],[915,1000,1155,1150],[0,0,1200,870]],(x,y,k,i)=>a.use(i%2?'t1':'t2',x,y,k*.95,['#7d8d6a','#95a076','#5f7460'][i%3]),{near:.9});
for(const[x,y,k]of[[120,956,.6],[300,952,.55],[210,1126,.7],[950,1012,.55],[1120,1060,.65],[780,912,.55],[500,872,.5],[900,934,.6]])a.use('t1',x,y,k,'#8f9a70');

// 5. wooden dock: posts and reflections, planks in perspective, mooring post with rope
{const q=[[376,636],[434,642],[276,866],[78,842]];
 const L=t=>[376+(78-376)*t,636+(842-636)*t],Rt=t=>[434+(276-434)*t,642+(866-642)*t];
 a.p(S([[376,646,1],[434,652,1],[278,892,1],[82,868,1]]),'#252b4a','opacity=".32"');
 const post=(x,y,w,h)=>{a.line(`M${r(x)} ${r(y+h+4)}v${r(h*.4)}M${r(x+2)} ${r(y+h*1.5+8)}v${r(h*.25)}`,'#2b2e4c',w*.85,.5);a.p(S([[x-w/2,y-4,1],[x+w/2,y-4,1],[x+w*.54,y+h,1],[x,y+h+3],[x-w*.54,y+h,1]]),a.lg(x-w/2,0,x+w/2,0,'#a58a80','#453a4c'));a.line(`M${r(x-w)} ${r(y+h+2)}h${r(w*2)}`,'#e4c6c8',1.5,.6)};
 for(const t of[.03,.36,.66]){const[x,y]=L(t),[X,Y]=Rt(t);post(x+3,y+6,9+t*12,24+t*32);post(X-3,Y+6,9+t*12,24+t*32)}
 const edge=S([[78,842,1],[276,866,1],[434,642,1],[434,650,1],[276,884,1],[78,858,1]]);
 a.p(edge,'#4e3f4b');
 a.boards(q,14,['#c4a692','#94787a','#4d3f50'],{dir:'across',grain:1});
 a.line('M376 636L78 842','#dcc0b0',3,.8).line('M434 642L276 866','#5a4754',4,.8);
 a.clip(q.map(p=>[p[0],p[1],1]),()=>{a.soft(390,650,90,60,'#e8b9ac',.45).soft(230,850,130,50,'#ffb873',.3)});
 let nl='';for(let i=1;i<9;i++){const t=i/9,[x,y]=L(t),[X,Y]=Rt(t);nl+=`M${r(x+(X-x)*.12)} ${r(y+(Y-y)*.12)}h1M${r(x+(X-x)*.88)} ${r(y+(Y-y)*.88)}h1`}a.line(nl,'#3a2e3c',4,.8);
 // mooring post and coil of rope
 const[mx,my]=Rt(.4);const x=mx-7,y=my+2;a.soft(x+8,y+3,30,9,'#2a2232',.65);
 const mp=S([[x-10,y,1],[x-9,y-52],[x,y-56],[x+10,y-52],[x+11,y,1],[x,y+4]]);a.p(mp,a.lg(x-10,0,x+11,0,'#bd9c88','#54424e'));a.e(x,y-52,10,4.5,'#d2b49a');a.e(x,y-52,5,2.2,'none');a.line(`M${x-4} ${y-52}q4-3 8 0`,'#8a6c60',1.2).line(`M${x-4} ${y-40}v30M${x+4} ${y-30}v22`,'#4e3d46',1.2,.7);
 for(let i=0;i<4;i++){const yy=r(y-30+i*6);a.line(`M${r(x-11)} ${yy}Q${r(x)} ${yy+7} ${r(x+11)} ${yy}`,'#8c7152',6).line(`M${r(x-11)} ${yy-1}Q${r(x)} ${yy+6} ${r(x+11)} ${yy-1}`,'#dcc08e',3.5)}
 a.line(`M${r(x-10)} ${r(y-13)}C${r(x-30)} ${r(y-4)} ${r(x-26)} ${r(y+14)} ${r(x-2)} ${r(y+12)}C${r(x+16)} ${r(y+8)} ${r(x+2)} ${r(y-2)} ${r(x-14)} ${r(y+5)}C${r(x-22)} ${r(y+10)} ${r(x-12)} ${r(y+19)} ${r(x+8)} ${r(y+17)}`,'#c8a976',4.5)}

// 7a. smaller spruce at the far left edge
a.spruce(12,928,640,['#1d2a3c','#2b4049','#48606a','#6d8288'],{width:.17,layers:8});

// 7b. tall spruce at the right: straight trunk running off the top
{const tr=a.trunk({x:1090,base:930,top:-10,w:60,flare:.7,col:['#8d6c66','#5a4652','#332c3f']});
 a.clip(tr,()=>{a.soft(1062,860,30,150,'#ffa466',.55)});}
// drooping layered boughs: dark blue-green, warm rim on the low ones
{const bough=(id,warm,dy)=>{const dx=-200,P=(u,v)=>[dx*u,dy*u*u+v-Math.sin(u*3.14)*14],t=36;
  const top=[P(0,-8),P(.3,-t*.45),P(.62,-t*.35),P(.86,-6),[...P(1,-9),1]],bot=[];for(let i=6;i>=0;i--){const u=i/7+.07;bot.push([...P(u,t*(1.15-u*.75)*(i%2?R(1,1.4):R(.3,.55))),1])}
  a.raw(`<defs><g id="${id}">`);a.p(S([...top,...bot]),a.lg(0,-t,0,dy+t,[warm?'#3e5c62':'#35546a',0],['#263d4e',.5],['#172738',1]));
  let n1='',n2='';for(let i=0;i<44;i++){const u=R(.03,.97),[x,y]=P(u,R(-t*.35,t*.5*(1-u*.5))),l=R(12,25),sx=-R(.1,.8)*l;const q=`M${r(x)} ${r(y)}q${r(sx*.5)} ${r(l*.3)} ${r(sx)} ${r(l)}`;i%3===0?n2+=q:n1+=q}
  a.line(n1,'#14222f',2.6,.75).line(n2,'#5d8287',2,.65);
  if(warm){let w='';for(let i=1;i<7;i++){const u=i/7.5,[x,y]=P(u,t*(1.05-u*.75));w+=`M${r(x)} ${r(y)}q-7 3 -15 -1`}a.line(w,'#d99a72',2.6,.8)}
  a.line(S([P(0,-6),P(.35,-t*.22),P(.7,-t*.12),P(.95,-6)],false),'#4a3b46',3.5,.7);a.raw('</g></defs>')};
 bough('bc0',0,52);bough('bc1',0,66);bough('bw0',1,52);bough('bw1',1,66);
 const put=(x,y,dx,dy,i,warm)=>a.raw(`<use href="#b${warm?'w':'c'}${i%2}" transform="translate(${x} ${y})scale(${(-dx/200).toFixed(2)} ${(Math.max(.55,Math.abs(dx)/170)*(dy<40?.7:1)).toFixed(2)})"/>`);
 [[-16,-124],[40,-158],[88,-140],[158,-196],[206,-176],[290,-208],[340,-168],[420,-184]].forEach(([y,dx],i)=>{put(1090,y+18,100+i*4+(i%2)*14,50,i+1,i>4);put(1090,y,dx,50,i,i>4)});
 [[4,-58],[70,48],[124,-72],[188,62],[252,-52],[318,56],[392,-62],[452,46]].forEach(([y,dx],i)=>put(1090,y,dx,26,i,y>250));
 put(1090,478,-92,30,0,1);put(1090,492,70,28,1,1)}

// ferns: forest floor at the foot of the two spruces and in the corners
{['#47675a','#567a63','#668a69'].forEach((c,i)=>{a.raw(`<defs><g id="fr${i}">`);a.frond(0,0,100,-60,c,{bend:60,pairs:12});a.raw('</g></defs>')});
 const fern=(x,y,len,angs)=>{a.soft(x,y,len*.8,len*.16,'#1f2c34',.6);angs.forEach((g,i)=>{const right=Math.cos(g/57.3)>=0,k=len*R(.82,1.1)/100;a.raw(`<use href="#fr${i%3}" transform="translate(${x} ${y})scale(${right?'':'-'}${k.toFixed(2)} ${k.toFixed(2)})rotate(${r((right?g:-180-g)+60)})"/>`)})};
 fern(1048,940,82,[-150,-30,-120,-62,-92,-168,-10]);fern(1150,948,96,[-135,-45,-100,-70,-162]);
 fern(34,946,92,[-40,-140,-72,-108,-12]);fern(12,1196,190,[-85,-60,-30,-105,-12]);fern(1192,1200,200,[-95,-125,-150,-70,-168])}

// 6b. warm light pool, fire ring, crossed logs, embers, flame, smoke, sparks
a.soft(620,985,262,96,'#ffa552',.8).soft(620,985,170,62,'#ffc372',.85).soft(620,960,330,190,'#ff9f5a',.2);
a.e(620,982,78,23,'#4a3940');a.soft(620,982,70,20,'#ff7a2a',.95);
const ring=[];for(let i=0;i<11;i++){const g=i/11*6.283+.14;ring.push([620+Math.cos(g)*78,982+Math.sin(g)*24])}
ring.sort((p,q)=>p[1]-q[1]);
const stone=([x,y])=>{const near=y>982,w=(38+(y-958)*.22)*R(.82,1.2),h=(20+(y-958)*.22)*R(.8,1.3),j=()=>R(-.08,.08)*w;const s=S([[x-w*.5,y+h*.2],[x-w*.4+j(),y-h*.45+j()],[x-w*.08+j(),y-h*.66+j(),R()<.5?1:0],[x+w*.3+j(),y-h*.56+j()],[x+w*.5,y-h*.1+j()],[x+w*.42,y+h*.32],[x,y+h*.45],[x-w*.36,y+h*.4]]);
 a.soft(x,y+h*.4,w*.65,h*.3,'#2a1d26',.6);a.p(s,a.lg(0,y-h*.66,0,y+h*.45,near?['#f4b274',0]:['#c8b4ae',0],near?['#94707a',.4]:['#c98e72',.55],near?['#544a5e',1]:['#f09a58',1]));
 a.clip(s,()=>{a.soft(x+(620-x)*.3,near?y-h*.6:y+h*.3,w*.45,h*.4,'#ffc98a',.7);a.line(`M${r(x-w*.2)} ${r(y-h*.2)}l${r(w*.2)} ${r(h*.1)}l${r(w*.14)} ${r(h*.22)}`,'#4d3c4c',1.3,.6)})};
ring.filter(p=>p[1]<=982).forEach(stone);
{const lg=(x0,y0,x1,y1)=>{const ang=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(ang)*9,ny=Math.cos(ang)*9;const s=S([[x0+nx,y0+ny,1],[(x0+x1)/2+nx*1.1,(y0+y1)/2+ny*1.1],[x1+nx*.8,y1+ny*.8,1],[x1-nx*.8,y1-ny*.8,1],[(x0+x1)/2-nx,(y0+y1)/2-ny],[x0-nx,y0-ny,1]]);a.p(s,a.lg(0,Math.min(y0,y1),0,Math.max(y0,y1)+10,'#6a4438','#2b1d24'));a.clip(s,()=>{let d='';for(let i=0;i<9;i++){const t=R(.1,.9);d+=`M${r(x0+(x1-x0)*t)} ${r(y0+(y1-y0)*t+R(-7,7))}l${r((x1-x0)*.08)} ${r((y1-y0)*.08)}`}a.line(d,'#ff9a3c',2.5,.85)});a.e(x0,y0,7,9.5,'#d99a62',ang*57.3);a.e(x0,y0,3,4.5,'#9a5c40',ang*57.3)};
 lg(556,990,648,962);lg(684,992,592,960);
 let em='';for(let i=0;i<26;i++){em+=`M${r(620+R(-44,44))} ${r(984+R(-9,9))}h${r(R(2,6))}`}a.line(em,'#ffd06a',4,.95)}
a.soft(620,940,70,66,'#ffb04a',.75);
a.p(S([[584,980],[578,956],[590,936],[592,948],[601,930],[600,912],[618,891,1],[622,914],[634,928],[642,918,1],[646,940],[660,956],[654,978],[622,990]]),a.lg(0,892,0,990,['#f2702c',0],['#ff8f2e',.5],['#ffb03a',1]));
a.p(S([[596,980],[595,958],[606,940],[608,952],[619,918,1],[625,942],[636,950],[643,964],[636,982],[618,988]]),a.lg(0,920,0,988,'#ffc948','#ffe27a'));
a.p(S([[606,982],[608,966],[620,944,1],[626,964],[632,972],[626,984],[616,986]]),'#fff6c8');
for(const[x0,y0,x1,y1]of[[566,996,648,969],[678,998,592,971]]){a.line(`M${x0} ${y0}L${x1} ${y1}`,'#3b262c',12).line(`M${x0} ${y0-4}L${x1} ${y1-3}`,'#e9853f',3,.85).line(`M${x0+(x1-x0)*.45} ${y0+(y1-y0)*.45+2}l${(x1-x0)*.12} ${(y1-y0)*.12}`,'#ffd06a',3);a.e(x0,y0,6,7,'#c98a58');a.e(x0,y0,2.6,3,'#8a5238')}
ring.filter(p=>p[1]>982).forEach(stone);
a.line('M622 884C604 852 640 830 622 796C606 764 648 744 634 704','#d8cce0',9,.17).line('M628 870C648 840 614 818 638 786C660 756 626 730 652 690','#e8dcea',5,.2);
a.soft(626,830,26,44,'#d9cde2',.3).soft(636,756,34,48,'#d4c8e0',.22).soft(646,690,44,50,'#d4c8e0',.16);
[[596,872,3.4],[650,882,2.8],[608,838,2.6],[662,846,3],[586,806,2],[648,790,2.4],[624,748,1.8]].forEach(([x,y,s])=>{a.soft(x,y,s*4,s*4,'#ff9a40',.75);a.line(`M${x} ${y}l${s*.8} ${-s*2.2}`,'#ffd58a',s*1.1)});

// 6c. two log seats, cut ends with rings, warm on the side facing the fire
const seat=(cx,cy,side)=>{const X=u=>cx+u*side,len=95,h=30,tilt=10;
 // u runs from the fire end (-) to the outer cut end (+)
 const s=S([[X(-len),cy-h-tilt,1],[X(-40),cy-h-6],[X(30),cy-h+2],[X(len-14),cy-h+tilt-2],[X(len),cy-h+tilt,1],[X(len),cy+h+tilt-2,1],[X(30),cy+h+3],[X(-45),cy+h-7],[X(-len),cy+h-tilt,1],[X(-len-9),cy-tilt]]);
 a.soft(cx+side*14,cy+h+4,len*1.25,18,'#231a2a',.7);
 a.p(s,a.lg(0,cy-h-8,0,cy+h+8,['#a98573',0],['#705460',.45],['#3a2d40',1]));
 a.clip(s,()=>{a.soft(X(-len+10),cy-tilt-8,110,46,'#ffa252',.85);let d='',e='';for(let i=0;i<30;i++){const u=R(-len,len-20),y=cy+R(-h,h)+u/len*tilt,l=R(20,52);const t=`M${r(X(u))} ${r(y)}q${r(side*l/2)} ${r(R(-4,2))} ${r(side*l)} ${r(l*.08)}`;i%3?d+=t:e+=t}a.line(d,'#33222e',3,.6).line(e,'#e4ab80',2.2,.55)});
 const ex=X(len),ey=cy+tilt-1;a.e(ex,ey,21,h+1,'#4d3642',-side*3);a.e(ex,ey,17,h-4,a.rg(ex-4,ey-4,h+4,'#d9b592','#a5806c'),-side*3);
 let rg='';for(const k of[.74,.5,.27]){const w=r(17*k),v=r((h-4)*k);rg+=`M${r(ex-w)} ${r(ey)}c0 ${-r(v*1.33)} ${2*w} ${-r(v*1.33)} ${2*w} 0c0 ${r(v*1.33)} ${-2*w} ${r(v*1.33)} ${-2*w} 0`}a.line(rg,'#7b5648',1.6,.75).line(`M${r(ex)} ${r(ey)}l${r(side*11)} ${r(-15)}`,'#6a463e',1.5,.7);
 a.line(`M${r(X(-len))} ${r(cy-h-tilt+2)}Q${r(X(-8))} ${r(cy-h-3)} ${r(X(34))} ${r(cy-h+3)}`,'#ffc48a',3,.8);
 a.e(X(12),cy+2,7,5,'#3a2833',side*12);a.e(X(12),cy+2,3.5,2.4,'#a87862',side*12)};
seat(400,1030,-1);
seat(850,1040,1);

// front grass along the bottom edge
a.def('t3',tuft(13,62));
[[70,1204,1.3],[150,1208,1],[330,1206,1.1],[420,1210,.9],[540,1208,1.2],[690,1212,1],[800,1206,1.25],[920,1210,.9],[1040,1208,1.2]].forEach(([x,y,k],i)=>a.use('t3',x,y,k,['#44594d','#566d55','#384a46'][i%3]));
a.soft(1100,500,200,300,'#3a4778',.14);
module.exports=a;
