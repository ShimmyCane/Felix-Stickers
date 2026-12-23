const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
const r=v=>Math.round(v);
// a wavy row of strokes along y, for ripples and surf
const rip=(y,x0,x1,amp)=>{let d=`M${x0} ${y}q10 ${-amp} 20 0`;for(let x=x0+20;x<x1;x+=20)d+=`t20 0`;return d};
// a small pebble with its soft shadow
const pb=(x,y,q,c)=>{a.soft(x+q*.25,y+q*.5,q*1.3,q*.55,'#1f4c4c',.35);a.e(x,y,q,q*.7,c,R(-20,20),.95);a.e(x-q*.3,y-q*.3,q*.4,q*.22,'#ffffff',-20,.45)};
// one thick bladder-wrack bunch: stems with olive bladders
const wrack=(x,y,h,lean,c)=>{for(let i=0;i<5;i++){const tx=x+R(-16,16)+lean,ty=y-h*R(.75,1);a.line(`M${x} ${y}Q${r(x+(tx-x)*.2+R(-10,10))} ${r(y-h*.5)} ${r(tx)} ${r(ty)}`,'#56562a',2.6,.9);for(let j=1;j<=4;j++){const t=j/5,bx=x+(tx-x)*t+R(-9,9),by=y+(ty-y)*t;a.e(bx,by,3.6,5.6,c,R(-40,40),.95)}}};
// a blob of lichen on rock
const lichen=(x,y,rx,ry,c)=>a.p(furry(S([[x-rx,y],[x-rx*.4,y-ry],[x+rx*.5,y-ry*.9],[x+rx,y+ry*.2],[x,y+ry]]),5,3,.3),c,'opacity=".85"');
// a mussel with a pointed top, blue-black
const mussel=(x,y,w,h)=>{const s=S([[x-w,y+2],[x-w*.7,y-h*.55],[x,y-h,1],[x+w*.7,y-h*.55],[x+w,y+2],[x,y+h*.35]]);a.p(s,a.lg(x,y-h,x,y+h*.35,['#4d5673',0],['#27304a',.6],['#131827',1]));a.line(`M${r(x-w*.2)} ${r(y-h*.7)}Q${r(x-w*.45)} ${r(y-h*.1)} ${r(x-w*.15)} ${r(y+h*.2)}`,'#8a95b2',1.4,.6)};

// the pool's shore line, one closed outline
const W=[[130,800],[300,690],[560,650],[850,680],[1050,760],[1110,900],[1010,1050],[760,1120],[450,1110],[220,1000]];

// 1. sky, soft blue with a bright sun upper left and thin high clouds
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,380,['#8ec6e0',0],['#c6e6ef',.6],['#eaf6f2',1])}"/>`);
a.soft(170,120,280,200,'#fffbe6',.9).soft(170,120,110,90,'#fffdf2',.8);
a.streak(640,212,380,26,'#ffffff',.7).streak(1010,136,260,20,'#ffffff',.6).streak(120,300,240,18,'#ffffff',.5);
a.cloud(420,250,190,40,{lit:'#ffffff',shade:'#c9dbe6',op:.85});

// sea, blue-green, and three thin lines of far surf
a.p(S([[-20,360,1],[792,360,1],[814,470,1],[-20,472,1]]),a.lg(0,360,0,470,['#a8d9dc',0],['#6fb9bd',.45],['#3e8f97',1]));
a.line(rip(394,-20,300,2),'#f4fcfc',2.2,.85).line(rip(420,40,460,2),'#f4fcfc',2.2,.8).line(rip(446,200,520,2),'#f4fcfc',2,.7);

// 1b. headland at the right: grey-brown cliff with a grassy top, 100 high
a.rock(1012,472,396,114,{col:['#a79f8f','#877d6c','#5b5347']});
const cap=S([[818,434],[846,412],[884,386],[940,374],[1010,368],[1080,370],[1150,364],[1222,360],[1224,392],[1150,392],[1080,394],[1010,392],[940,396],[884,406],[846,428]]);
a.p(furry(cap,7,5,.3),a.lg(0,360,0,420,['#b8cc6e',0],['#8aa852',.6],['#627f3c',1]));
a.def('gt',tuft(11,22));for(const[x,y,k]of[[860,408,.9],[920,396,1],[1000,388,.8],[1090,390,.9],[1160,388,1],[1200,392,1.1]])a.use('gt',x,y,k,['#6f9440','#8fb058'][x%2]);

// 1c. the wet rock platform around the pool, from the sand down to the bottom edge
const plat=S([[-20,640,1],[1220,640,1],[1220,1200,1],[-20,1200,1]]);
a.p(plat,a.lg(0,640,0,1200,['#c2b08c',0],['#a09274',.35],['#8a7d68',.7],['#6f6557',1]));
a.clip(plat,()=>{let d='';for(let i=0;i<8;i++){const x=R(-20,1220),y=R(700,1200);d+=`M${r(x)} ${r(y)}q${r(R(30,70))} ${r(R(-6,6))} ${r(R(60,120))} ${r(R(-4,4))}`}a.line(d,'#4e463b',2,.4);a.soft(300,760,300,30,'#f5eed8',.35).soft(900,700,260,26,'#f5eed8',.3).soft(560,1200,520,60,'#3f3a31',.35)});
// 2. wet sand, y 470-650: pale, mirror-like wet patches, ripple ridges
const sand=S([[-20,472,1],[240,468],[520,474],[818,471,1],[1224,470,1],[1224,650,1],[-20,650,1]]);
a.p(sand,a.lg(0,470,0,650,['#c9b48a',0],['#e9dcb8',.5],['#f4ebd0',1]));
a.soft(290,522,80,12,'#ffffff',.55,-3).soft(640,500,40,8,'#ffffff',.5).soft(470,580,110,14,'#ffffff',.45).soft(820,556,70,12,'#ffffff',.55).soft(1040,612,90,14,'#ffffff',.5);
for(let y=490,i=0;y<650;y+=26+(i%3)*3,i++){a.line(rip(y,-20+R(0,30),1220,R(1.5,3)),'#c3ae82',1.6,.5)}

// scattered sand rocks with green weed on top, bigger as they come nearer
[[262,552,34,22],[612,512,22,14],[716,546,40,26],[188,616,64,42],[912,600,90,56],[1100,552,46,30]].forEach(([x,y,w,h])=>a.rock(x,y,w,h,{col:['#9b9b8c','#77776a','#4f4f46'],moss:'#6f8f3a'}));

// 5a. rock rim behind the pool: boulders standing on the bank, above the waterline
[[150,786,100,74],[290,688,120,88],[450,652,96,104],[600,646,110,70],[760,668,104,122],[940,708,130,90],[1078,812,110,84],[1150,930,110,120]].forEach(([x,y,w,h])=>a.rock(x,y,w,h,{col:['#8d857a','#6f675d','#4b453f'],moss:'#5f7f35'}));
// lower-left rim, where the mussels cluster
a.rock(40,880,120,90,{col:['#7b736a','#5e5850','#3d3933']});
a.rock(110,1010,160,100,{col:['#7b736a','#5e5850','#3d3933']});
// 5b. mussels: twelve pointed blue-black shells, top to bottom
[[138,922],[78,944],[158,946],[100,930],[118,952],[136,960],[92,968],[165,972],[114,986],[150,990],[104,1008],[126,1010]].sort((p,q)=>p[1]-q[1]).forEach(([x,y],i)=>mussel(x,y,11+(i%3)*2,24+(i%4)*2));

// 3. the big pool: clear water, pale sky at the back, blue-green towards the front
const pool=a.pool(W,['#d4eaf0','#9ccfcf','#62b0b0','#4a9a9c','#5ea5a0'],{bank:'#8b7a5a',reflect:[[560,160,22,'#f0fbff'],[700,120,18,'#f5fcff'],[300,130,16,'#eaf7fb']]});
a.clip(pool,()=>{
  // bright net of light on the floor
  let d='';for(let i=0;i<20;i++){const x=R(140,1100),y=R(660,1110),w=R(22,46),h=R(6,12);d+=`M${r(x)} ${r(y)}q${r(w*.5)} ${r(-h)} ${r(w)} 0q${r(-w*.5)} ${r(h)} ${r(-w)} 0Z`}
  a.line(d,'#f2fffd',1.5,.35);
  // a sunken ledge at the left
  const ledge=S([[140,824],[200,792],[280,774],[360,782],[384,822],[322,852],[222,860],[152,848]]);
  a.p(ledge,'#7fb0a4','opacity=".45"').line('M160 818Q230 790 300 778T376 806','#d6f0e4',3,.6);
  // round pebbles in six colours, with soft shadows
  const pc=['#c7b08a','#9a9a94','#d8c9a8','#7d8f8a','#b58f6a','#e0d9c6'];
  [[200,820,7],[232,810,9],[262,830,6],[300,806,8],[332,824,7],[362,800,6],[212,854,8],[250,860,7],[296,852,9],[342,862,6],[606,1062,10],[648,1078,8],[694,1050,9],[540,1040,7],[582,1092,8],[744,1080,6],[430,1050,8],[470,1084,10],[806,1042,9],[872,1082,7]].forEach(([x,y,q],i)=>pb(x,y,q,pc[i%6]));
  // patch of pink coralline crust
  a.p(furry(S([[690,728],[706,714],[730,708],[752,716],[760,732],[742,738],[712,740]]),6,4,.3),'#d94f7c',"opacity=\".9\"");
  a.p(S([[704,724],[722,716,0],[740,720],[748,730],[724,732]]),'#f58fb0','opacity=".55"');
  // two bunches of olive bladder wrack, swaying
  wrack(252,992,150,26,'#8c8a3c');
  wrack(432,1072,120,-20,'#7f8038');
  // sea lettuce, bright green, at (880,800)
  const sl=S([[872,770],[888,778],[898,795],[890,812],[900,826],[884,842],[870,828],[862,812],[858,792]]);
  a.p(sl,a.lg(860,770,900,840,['#b8ec6a',0],['#8fd14f',.5],['#4fa03a',1]));a.line('M874 778Q880 806 880 836M866 800Q876 806 888 812',"#3f8f33",1.2,.6);
  // sand and pebbles showing through the blue-green water at the front
  a.soft(600,690,420,48,'#3c7f85',.4);
  a.p(W,a.lg(0,650,0,1120,['#e9dcb0',0,0],['#e3d3a4',.5,.22],['#dccb9a',1,.5]));
  a.soft(560,1040,220,50,'#e9dcb0',.35);
});
// the shoreline's barnacle band: hundreds of tiny ring dots in one path
{let d='';const cx=580,cy=880;for(let i=0;i<W.length;i++){const p=W[i],q=W[(i+1)%W.length];const L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(L/7);for(let k=0;k<n;k++){const t=k/n,x=p[0]+(q[0]-p[0])*t,y=p[1]+(q[1]-p[1])*t;if(y>1080||R()<.15)continue;const dx=x-cx,dy=y-cy,m=Math.hypot(dx,dy),ox=x+dx/m*3.5,oy=y+dy/m*3.5;d+=`M${r(ox)} ${r(oy)}h.1`}}a.line(d,'#f4f1e6',3.4,.9)}

// 5c. rock rim along the right and the dripping brown weed over it
a.rock(1140,1000,120,110,{col:['#7d756b','#60584e','#403a34']});
[[1066,800,48,'#4e3b1f'],[1088,786,64,'#5b4420'],[1112,800,44,'#6b5226'],[1138,792,70,'#4e3b1f'],[1162,800,52,'#7d6030'],[1184,806,40,'#5b4420']].forEach(([x,y,l,c])=>a.strand(x,y,l,c));

// 6. foreground rock at the bottom edge: bigger, warmer, with orange lichen
a.rock(200,1190,200,120,{col:['#8b7d6c','#67594a','#4a4035']});
a.rock(560,1230,430,170,{col:['#d9a77a','#b07a52','#7d4f35'],moss:'#8d8f3c'});
lichen(420,1140,30,14,'#e08a3c');lichen(650,1160,40,16,'#f0b257');lichen(520,1196,26,12,'#c9c75a');lichen(730,1120,22,10,'#e08a3c');
// a small second pool at (1080,1130) mirroring the sky
a.rock(1100,1200,240,130,{col:['#c4936a','#9c6d4b','#6a4a34']});
a.pool([[1000,1134],[1040,1112],[1100,1106],[1150,1118],[1172,1140],[1130,1162],[1060,1162]],['#d6eef6','#9bd1d6','#5eaab0'],{bank:'#5b4a33',reflect:[[1080,50,12,'#f4fcff']]});
// a rock-pool rim line of light
a.line('M1000 1134Q1080 1104 1170 1140','#fbfdff',1.6,.55);

module.exports=a;
