const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);

// 1 Sky: hazy blue to warm cream, big soft glow at (260,240)
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,540,['#8ec2da',0],['#bfe0e4',.45],['#f6eed0',.9],['#fbf4d6',1])}"/>`);
a.soft(260,240,430,300,'#fffbe0',.95).soft(260,240,200,150,'#fffdf0',.7);

// 2 Far: broad volcano x 560-1060, top (800,250), flat crater 90 across, thin smoke drifting right
const volc=S([[548,524,1],[606,468],[664,396],[714,316],[744,264],[760,250,1],[842,250,1],[860,262],[886,312],[934,394],[992,468],[1072,524,1]]);
a.p(volc,a.lg(560,250,1060,520,['#d6e8de',0],['#b2d0c4',.5],['#8fb3a6',1]),'opacity=".92"');
a.soft(801,256,52,11,'#557f78',.7);
a.line(S([[762,256],[800,262],[838,256]],false),'#eaf4e4',2,.6);
a.line(S([[812,240],[870,214],[940,206],[1010,172],[1090,160],[1180,126]],false),'#c4dcd6',22,.3);
a.line(S([[830,250],[900,236],[980,232],[1060,200],[1150,194]],false),'#dfeee9',12,.35);
// 2b Far jungle hills in two layers, 60-100 high, full width
a.ridge(-20,1220,524,78,'#a7c8b0',{peaks:7,rough:.15,op:.92});
a.ridge(-20,1220,530,46,'#86ad92',{peaks:11,rough:.25,op:.95});

// 4 Ground: moss green and warm brown earth, pools of light (drawn before the river)
const ground=S([[-20,520,1],[300,512],[640,518],[1000,508],[1220,516,1],[1220,1220,1],[-20,1220,1]]);
a.p(ground,a.lg(0,510,0,1200,['#cdd58e',0],['#a9bb6e',.3],['#8aa45a',.7],['#6f8d4b',1]));
a.soft(200,600,260,90,'#fbf3c8',.7).soft(980,640,240,60,'#f4eeb0',.45);
const earth=[S([[-20,760],[120,742],[300,770],[380,820],[300,866],[120,850],[-20,838]]),S([[820,700],[960,690],[1080,716],[1040,742],[900,748],[810,728]])];
earth.forEach(e=>a.p(furry(e,10,5,.3),'#a58b5d','opacity=".45"'));
a.soft(120,790,150,40,'#5b7f3a',.5).soft(1030,760,160,40,'#5b7f3a',.4);

// 3 River: from (640,540) through (560,640),(700,760),(560,920) to (380,1210), near width 420
const river=a.way([[640,540],[560,640],[700,760],[560,920],[380,1210]],520,420,a.lg(0,540,0,1210,['#e9efd2',0],['#cfe3da',.35],['#a9cdcb',.75],['#8fbab9',1]),{verge:'#6d7e4a'});
a.line(river,'#6f7d4c',10,.35);
a.clip(river,()=>{a.soft(640,600,40,30,'#f6d9a0',.5).soft(560,840,50,90,'#f3dcaa',.35,-20).soft(470,1100,90,40,'#f3e6c0',.5);
  let d='';for(let i=0;i<18;i++){const y=R(560,1200),t=(y-540)/660,x=R(500,700)+t*R(-60,120);d+=`M${Math.round(x)} ${Math.round(y)}q${Math.round(14+t*26)} ${Math.round(R(-4,4))} ${Math.round(28+t*50)} 0`}a.line(d,'#f6fbf2',3,.55)});
// mud flats: exposed banks on the inside of the bends, with ripple lines
const mudR=S([[628,604],[676,600],[706,630],[690,672],[650,676],[622,646]]);
a.p(mudR,a.lg(620,600,700,680,['#c9ad7e',0],['#a58a5f',1]),'opacity=".9"');
a.line(S([[634,640],[668,636],[690,648]],false),'#eddcb5',2,.6);
// sandbar in the river on the inside of the lower bend; the footprints sit here
const bar=S([[610,880],[650,866],[690,900],[716,960],[724,1040],[690,1110],[610,1118],[568,1060],[572,990],[590,930]]);
a.p(bar,a.lg(0,870,0,1120,['#d2b987',0],['#c2a673',.5],['#9d8358',1]));
a.clip(bar,()=>{a.soft(640,1000,90,60,'#8d7650',.4)});
a.line(S([[598,950],[640,942],[690,960]],false),'#f2e6c2',2,.6).line(S([[600,1010],[650,1000],[700,1020]],false),'#f2e6c2',2,.6).line(S([[590,1080],[640,1072],[700,1086]],false),'#f2e6c2',2,.55);

// moss patches on the ground by the trees
[[70,700,50,18],[210,650,44,16],[1000,880,60,20],[620,600,20,8]].forEach(([x,y,w,h])=>{const m=S([[x-w,y],[x-w*.4,y-h],[x+w*.3,y-h*.9],[x+w,y+h*.1],[x+w*.2,y+h],[x-w*.7,y+h*.8]]);a.p(furry(m,8,4,.3),'#6f9a48','opacity=".8"')});

// 5 Middle: four monkey-puzzle conifers, straight bare trunks with drooping whorls; far ones paler
const monkey=(x,base,H,w,far)=>{
  const air='#e2eadf',f=c=>far?mix(c,air,.42):c;
  a.soft(x+H*.08,base,H*.22,H*.035,f('#3b4f2c'),.5);
  a.trunk({x,base,top:base-H*.98,w,flare:.8,col:[f('#b9a886'),f('#8b7b62'),f('#5f5242')]});
  const cols=[f('#2f5a3a'),f('#3f6b44'),f('#56804c')];
  [[.95,.22],[.75,.34],[.55,.4],[.36,.3]].forEach(([k,L],j)=>{
    const y=base-H*k;
    for(let i=0;i<6;i++){const ang=-165+i*30+R(-6,6);a.frond(x,y,H*L*R(.9,1.08),ang,cols[(i+j)%3],{bend:40,leaf:.16,pairs:7})}
  });
};
monkey(230,640,230,13,true);
monkey(930,640,190,11,true);
monkey(120,700,300,16,false);
monkey(1110,690,260,15,false);

// 6 Two tree ferns: fibrous brown trunks with arching crowns, hanging leaflets
const treeFern=(x,base,H,w,lean,n,len,c0,c1)=>{
  a.soft(x+w,base,w*2.2,w*.22,'#3f5a2c',.55);
  const top=base-H;
  a.trunk({x,base,top,w,lean,flare:1.1,col:['#c9a77a','#8f6c44','#5b4029']});
  for(let i=0;i<n;i++){const ang=-178+i*(176/(n-1));a.frond(x+lean,top,len*R(.92,1.06),ang,i%2?c1:c0,{bend:55,leaf:.3,pairs:9})}
};
treeFern(150,820,230,30,-10,8,170,'#4a7a45','#7aa862');
treeFern(1040,900,330,40,-15,11,230,'#3f7040','#6a9a58');

// 7 Fallen mossy log at (820-1100, y 1010), 60 thick, broken end showing rings
const logS=S([[820,1000],[900,984],[1000,980],[1074,986],[1100,1000,1],[1096,1030,1],[1070,1040],[980,1042],[880,1040],[822,1030]]);
a.soft(960,1046,160,18,'#3f5a2c',.6);
a.p(logS,a.lg(820,980,820,1042,['#b59a72',0],['#8c7354',.5],['#5e4b36',1]));
a.clip(logS,()=>{let d='',e='';for(let i=0;i<22;i++){const x=R(830,1090),y=R(990,1036),t=`M${Math.round(x)} ${Math.round(y)}q${Math.round(R(20,40))} ${Math.round(R(-4,2))} ${Math.round(R(50,90))} ${Math.round(R(-6,0))}`;i%3?d+=t:e+=t}a.line(d,'#4a3c2c',3,.5).line(e,'#d6c29e',2.5,.55)});
const logMoss=S([[824,1000],[900,986],[1000,982],[1074,988],[1090,1000],[1000,1000],[900,1004],[826,1016]]);
a.p(furry(logMoss,10,4,.3),a.lg(0,980,0,1010,['#9dbb5c',0],['#6f9447',1]));
a.p(S([[1094,990],[1108,1000],[1106,1028],[1092,1036]]),'#e2c596');
a.raw('<ellipse cx="1100" cy="1012" rx="8" ry="20" fill="none" stroke="#8a6a46" stroke-width="1.5"/>');
a.raw('<ellipse cx="1100" cy="1012" rx="4" ry="10" fill="none" stroke="#8a6a46" stroke-width="1.2"/>');
// three-toed footprints pressed into the sandbar
const TRACK=[[0,44],[16,38],[26,16],[40,-8],[46,-20,1],[28,-24],[18,-14],[10,-40],[2,-54,1],[-8,-40],[-14,-14],[-30,-22],[-44,-20,1],[-28,4],[-24,30],[-10,40]];
const track=(x,y,s,rot)=>{const c=Math.cos(rot/57.3),sn=Math.sin(rot/57.3),T=(P,k)=>S(P.map(p=>{const X=p[0]*s*k,Y=p[1]*s*k;return[x+X*c-Y*sn,y+X*sn+Y*c,p[2]||0]}));
  const o=T(TRACK,1);a.p(o,'#6d5233','opacity=".6"');a.p(T(TRACK,.78),'#4f3b25','opacity=".35"');a.line(o,'#e4cf9e',2,.5);return o};
track(600,1060,1.2,8);track(690,970,1.05,-10);track(640,880,.95,4);

// 8 Foreground: big dark fern fronds and cycad leaves arching in from both bottom corners; horsetails at the left water's edge
const horse=(x,base,h,lean)=>{let d='',n='';d+=`M${x} ${base}Q${Math.round(x+lean*.5)} ${Math.round(base-h*.5)} ${x+lean} ${base-h}`;for(let k=1;k<10;k++){const y=base-h*k/10,xx=Math.round(x+lean*Math.pow(k/10,1.5));n+=`M${xx-7} ${y}h14`}a.line(d,'#7d9a5c',5,.95).line(n,'#e4edb8',1.6,.75)};
horse(236,1200,250,10);horse(272,1196,210,-8);horse(206,1206,180,6);
a.frond(-10,1230,420,-64,'#3f6e38',{bend:50,leaf:.3,pairs:10});
a.frond(-10,1230,360,-38,'#55834a',{bend:50,leaf:.3,pairs:10});
a.frond(40,1240,330,-86,'#2f5c33',{bend:35,leaf:.28,pairs:9});
a.frond(60,1240,300,-100,'#4b7a3a',{bend:22,leaf:.22,pairs:8});
a.frond(1210,1230,440,-116,'#3f6e38',{bend:50,leaf:.3,pairs:10});
a.frond(1210,1230,380,-142,'#55834a',{bend:50,leaf:.3,pairs:10});
a.frond(1160,1240,320,-94,'#2f5c33',{bend:35,leaf:.28,pairs:9});
a.frond(1120,1245,320,-78,'#5b8640',{bend:18,leaf:.2,pairs:8});

// ground cover: small ferns and moss, never grass
const avoid=[river,logS,bar,[1000,560,1100,910],[80,580,230,830]];
a.scatter(22,520,avoid,(x,y,k,i)=>a.frond(x,y,70*k,-90+R(-40,40),['#6f9a48','#557f3c','#86ad5a'][i%3],{bend:30,leaf:.3,pairs:6}),{x0:0,x1:1200});

// soft light from the upper left over everything
a.soft(260,240,420,260,'#fffbe0',.18);
module.exports=a;
