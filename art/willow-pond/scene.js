const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
const rr=v=>Math.round(v*10)/10;
// an ellipse as points, for S() shapes
const ell=(x,y,rx,ry,n=12)=>{const p=[];for(let i=0;i<n;i++){const t=2*Math.PI*i/n;p.push([x+rx*Math.cos(t),y+ry*Math.sin(t)])}return p};

// ---- 1. Sky: pale blue-cream, warm near the sun (upper left)
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,470,['#a9d2e2',0],['#cfe6e6',.55],['#f4f4dc',1])}"/>`);
a.soft(170,120,300,230,'#fffbe0',.95);

// meadow ground under the far hedges, down to the bank
a.p(S([[-20,425,1],[1220,425,1],[1220,1220,1],[-20,1220,1]]),a.lg(0,425,0,1200,['#d3e3a2',0],['#b2cd7e',.35],['#8fb262',.75],['#6f9649',1]));

// far soft meadow: misty far trees y 380-430, then hedges along the meadow edge
a.soft(600,410,700,30,'#f3f7d8',.8);
a.farTrees(-10,1210,432,60,'#bcd6a8',.8);
const hedge=(x0,x1,base,h,c)=>{const p=[[x0,base+4,1]];for(let x=x0;x<=x1;x+=90)p.push([x,base-h*R(.6,1)]);p.push([x1,base+4,1]);a.p(furry(S(p),9,4,.3),c,'opacity=".9"')};
hedge(-20,640,432,30,'#8fb06a');
hedge(560,1220,434,34,'#7fa35e');

// 1b. two middle-distance trees, right side, bases y 470 and 490, different greens, 190 and 230 high
a.tree(1000,470,190,['#4e7a3f','#6f9b4d','#9bbd6a','#c3d98a'],{far:.25});
a.tree(1135,492,230,['#5b8a45','#7fa958','#a6c774','#cadf92'],{far:.1});

// ---- 2. Pond: far shore gently wavy, near shore curving down to 1110 and up to the right
const farShore=[[-10,522],[120,514],[260,518],[400,508],[540,514],[680,504],[820,512],[960,500],[1080,504],[1210,498]];
const nearShore=[[1210,928],[1080,948],[960,990],[840,1040],[700,1080],[560,1100],[420,1110],[300,1082],[160,1020],[-10,960]];
const water=[...farShore,...nearShore];
const waterS=S(water);
a.pool(water,['#dbe9e6','#bdd6cc','#a6c3a6','#8fa77a'],{bank:'#8f8a55',reflect:[[400,90,30,'#6f9650'],[1010,110,120,'#476f3a'],[1140,120,130,'#4f7a40']]});

// 2b. two thin ripple rings where the water is still
[[430,772,1],[300,840,.8]].forEach(([x,y,k])=>{
  a.raw(`<ellipse cx="${x}" cy="${y}" rx="${16*k}" ry="${5*k}" fill="none" stroke="#f4fbef" stroke-width="2.5" opacity=".75"/>`);
  a.raw(`<ellipse cx="${x}" cy="${y}" rx="${34*k}" ry="${10*k}" fill="none" stroke="#f4fbef" stroke-width="2" opacity=".5"/>`);
});

// grassy point on the left shore, where the willow stands
const point=S([[-20,628,1],[90,640],[190,672],[258,708],[300,748],[262,776],[180,770],[80,772],[-20,790,1]]);
a.p(point,a.lg(0,630,0,790,['#b7d27a',0],['#8fb35a',.5],['#6e9646',1]));
a.soft(230,700,80,30,'#4f7a3e',.5);

// ---- 3. Weeping willow, the landmark: limbs from y 350 up off the top, then the trunk
const bark=['#b5a383','#8c7a5f','#5f5040'];
a.branch([[190,380],[150,260],[100,140],[40,-20]],70,20,bark);
a.branch([[205,380],[240,250],[280,120],[320,-20]],60,18,bark);
a.branch([[180,370],[175,240],[185,120],[170,-20]],46,16,bark);
a.branch([[200,380],[120,300],[60,260],[-10,240]],40,12,bark);
a.trunk({x:190,base:700,top:350,w:110,lean:24,col:['#b8a585','#8a7559','#5b4b38']});

// dark crown lobes behind; the limbs show through the gaps at the top
const lobe=(x,y,r,c)=>a.p(furry(S(ell(x,y,r*1.15,r*.9,10)),10,6,.3),a.lg(x-r,y-r,x+r*.6,y+r,[mix(c,'#ffffff',.1),0],[c,1]));
lobe(-10,200,90,'#35602d');
lobe(60,70,100,'#3d6a33');
lobe(230,20,100,'#43723a');
lobe(400,60,100,'#3d6a33');
lobe(520,170,80,'#44743a');
lobe(120,190,100,'#3f6c35');
lobe(300,200,100,'#46773c');
lobe(460,260,80,'#3a6631');
lobe(240,320,60,'#3d6a33');

// the hanging branches: one strand is a thin curved line with narrow paired leaves on both sides
const strand=(sx,sy,ex,ey,bow,len,N=5)=>{
  const P=[];for(let i=0;i<=N;i++){const t=i/N;P.push([sx+(ex-sx)*t+bow*Math.sin(Math.PI*t),sy+(ey-sy)*t])}
  let line='',lv='';
  P.forEach((p,i)=>{line+=(i?'L':'M')+rr(p[0])+' '+rr(p[1])});
  // a pair of narrow leaves at each node, hanging out and down
  for(let i=1;i<=N;i++){
    const p0=P[i-1],p1=P[i],g=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]);
    for(const side of[1,-1]){
      const q=g+side*R(.14,.3),l=len*R(.9,1.15)*(1-.15*(i/N));
      lv+=`M${rr(p1[0])} ${rr(p1[1])}l${rr(Math.cos(q)*l)} ${rr(Math.sin(q)*l)}`;
    }
  }
  return{line,lv};
};
const back={l:'',v:''},mid={l:'',v:''},front={l:'',v:''};
const add=(g,s)=>{g.l+=s.line;g.v+=s.lv};
// depth 1, dark, behind the trunk
for(let i=0;i<16;i++){const sx=R(0,560),sy=R(40,160),ex=sx+R(-30,30)+(sx-190)*.06;add(back,strand(sx,sy,ex,R(420,600),R(-30,30),R(20,26),4))}
// depth 2, middle green
for(let i=0;i<16;i++){const sx=R(20,560),sy=R(60,220),ex=sx+R(-30,30)+(sx-190)*.05;add(mid,strand(sx,sy,ex,R(480,700),R(-30,30),R(24,30)))}
// depth 3, bright yellow-green in front; a few tips reach the water
for(let i=0;i<13;i++){const sx=R(60,520),sy=R(80,260),ex=sx+R(-30,30);add(front,strand(sx,sy,ex,R(560,760),R(-25,25),R(27,33)))}
a.line(back.l,'#3f6a34',1.8,.9).line(back.v,'#4f7c3c',3.2,.9,'stroke-linecap="round"');
a.line(mid.l,'#7fa04a',2,.95).line(mid.v,'#93b55a',3.4,.95,'stroke-linecap="round"');
a.line(front.l,'#9cba4e',2,1).line(front.v,'#c4dd62',3.6,1,'stroke-linecap="round"');

// ---- 4. Water lilies: eleven flat pads with a V notch, larger near; two groups; no flowers
const padS=(cx,cy,rx,ry)=>{const p=[];for(let i=0;i<11;i++){const t=(100+34*i)*Math.PI/180;p.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])}p.push([cx,cy+ry*.12,1]);return S(p)};
const pads=[[640,690,30,14],[700,712,26,12],[668,724,21,10],[722,690,17,8],[622,716,17,8],
            [820,850,46,20],[884,868,40,17],[850,892,34,15],[906,846,30,13],[796,884,26,12],[872,826,22,10]];
pads.forEach(([x,y,rx,ry])=>{
  const s=padS(x,y,rx,ry);
  a.soft(x+rx*.08,y+ry*.3,rx*1.05,ry*.5,'#2f5a40',.35);
  a.p(s,a.lg(0,y-ry,0,y+ry,['#b5d67f',0],['#7fa955',.55],['#4b7a3a',1]));
});

// ---- 5. Reeds and bulrushes on the right shore, 200-330 high, with brown velvet heads; yellow flag irises beside them
const reed=(x,base,h,lean,hd)=>{
  a.branch([[x,base],[x+lean*.4,base-h*.5],[x+lean,base-h]],6,1.2,['#a9be6e','#7f9a4a','#4f6a33']);
  if(hd){
    const tx=x+lean,ty=base-h,s=S(ell(tx,ty+14,5,19,12));
    a.p(s,a.lg(tx-5,0,tx+5,0,['#9a6b40',0],['#6b4526',.6],['#3f2716',1]));
    a.fur(s,14,90,5,'#b98a58',1.4,.55,{jit:30,gap:3});
  }
};
reed(990,990,250,-20,1);
reed(1012,978,320,14,0);
reed(1062,984,300,20,1);
reed(1098,962,330,-14,0);
reed(1124,980,250,16,1);
reed(1178,976,260,12,0);
// thinner blades between the clumps
const iris=(x,y,k)=>{
  a.branch([[x,y+60*k],[x-6*k,y+30*k],[x,y]],5*k,1,['#a6bc68','#7d9a48','#4c6a30']);
  [-50,0,50].forEach(d=>a.e(x,y-6*k,3.8*k,9*k,'#f2c631',d+20,1));
  a.e(x,y-6*k,1.6*k,2.4*k,'#8a6a10');
};
iris(958,950,1);iris(934,972,.85);iris(1040,1002,.8);

// ---- 6. Little wooden jetty from the lower right, out over the water on four posts
const deckCorners=[[800,952],[1200,1010],[1200,1110],[800,978]];
a.boards(deckCorners,7,['#c8ad86','#b39670','#8a6f52'],{dir:'across'});
const posts=[[812,982,8,30],[930,1021,8,30],[1060,1064,9,36],[1186,1105,12,44]];
posts.forEach(([x,y,w,h])=>{
  a.p(`M${x} ${y+h}h${w}v${h*.6}h${-w}Z`,'#8c9aa0','opacity=".28"');
  a.raw(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${a.lg(x,0,x+w,0,['#d9c8a6',0],['#9c8868',.5],['#5d4f3c',1])}"/>`);
});

// ---- 7. Foreground bank: rich grass, forget-me-nots, round stones, a rough flat log lower left
a.soft(260,1150,420,80,'#587d3b',.5).soft(1040,1100,200,60,'#587d3b',.35);
a.def('tf',tuft(13,60));
const deckS=S(deckCorners);
const logS=S([[118,1094],[170,1082],[260,1080],[340,1084],[404,1090],[414,1104],[400,1116],[330,1120],[250,1118],[160,1116],[116,1108]]);
a.scatter(22,1000,[waterS,deckS,logS,[440,1110,760,1200]],(x,y,k,i)=>a.use('tf',x,y,k*1.05,['#86a850','#a2bf62','#6f9645'][i%3]));
// grass on the willow point and at the foot of the trunk
[[70,680],[120,700],[160,720],[230,742],[280,760],[30,760]].forEach(([x,y],i)=>a.use('tf',x,y,.55,['#8fb35a','#a2c06a'][i%2]));
// forget-me-nots: five petals and a yellow eye, in small clusters
const petal=t=>`M0 0Q${rr(Math.cos(t-.6)*6)} ${rr(Math.sin(t-.6)*6)} ${rr(Math.cos(t)*9)} ${rr(Math.sin(t)*9)}Q${rr(Math.cos(t+.6)*6)} ${rr(Math.sin(t+.6)*6)} 0 0Z`;
let fm='';for(let i=0;i<5;i++)fm+=petal(i*1.2566);
a.def('fm',fm);
a.def('fc','M-1.8 0a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0-3.6 0Z');
[[70,1040],[330,1150],[860,1060]].forEach(([cx,cy],c)=>{
  for(let i=0;i<5;i++){
    const x=cx+R(-22,22),y=cy+R(-12,12),k=.9+R(0,.5);
    a.use('fm',x,y,k,['#7aa6e8','#8fb6ef','#6b96d8'][i%3]);
    a.use('fc',x,y,k,'#f5d65a');
  }
});
// round stones on the bank
a.rock(40,1075,46,28);
a.rock(1010,1135,46,28);

// the rough flat log, lying on the bank
a.soft(260,1122,160,16,'#2f4a22',.7);
a.p(logS,a.lg(0,1080,0,1120,['#b59a72',0],['#8c7254',.5],['#5b4632',1]));
a.clip(logS,()=>{let d='',e='';for(let i=0;i<12;i++){const x=R(130,400),y=R(1086,1114),t=`M${rr(x)} ${rr(y)}q${rr(R(20,40))} ${rr(R(-3,2))} ${rr(R(50,80))} ${rr(R(-4,2))}`;i%3?d+=t:e+=t}a.line(d,'#3f3224',2.5,.55).line(e,'#d3bb92',2,.6)});
a.p(S([[150,1082],[260,1077],[340,1081],[300,1088],[220,1086],[160,1090]]),'#8fb85a','opacity=".8"');
a.e(120,1100,11,14,'#d7bc8a');a.e(120,1100,6,8,'#b8925f');a.e(120,1100,2,3,'#8a6a42');

module.exports=a;
