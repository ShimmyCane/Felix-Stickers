const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
const rr=v=>Math.round(v);
// path centre line and half width (near width 380, horizon 520)
const P=[[700,540],[620,640],[700,780],[560,960],[480,1210]];
const cx=y=>{for(let i=0;i<P.length-1;i++){const[x0,y0]=P[i],[x1,y1]=P[i+1];if(y<=y1||i===P.length-2){const t=Math.min(1,Math.max(0,(y-y0)/(y1-y0)));return x0+(x1-x0)*t}}};
const hw=y=>190*Math.pow(Math.max(0,y-520)/680,.9);
const ell=(x,y,rx,ry,n)=>{const p=[];for(let i=0;i<n;i++){const t=i/n*6.2832;p.push([x+rx*Math.cos(t),y+ry*Math.sin(t)])}return p};

// 0. sky and ground: pale jade mist at the horizon, brightest behind (720,330)
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,1200,['#e3ecc8',0],['#f2f6dc',.4],['#dbe9c4',.45],['#a6c282',.6],['#7ea45a',1])}"/>`);
a.soft(720,330,420,300,'#fbfbe0',.95);

// 1. back layer: 35 slim stems, nearly the mist colour, some leaning
const far=(n,wr,tops,base,col,op,step)=>{for(let i=0;i<n;i++){const x=-20+i*step+R(-step*.4,step*.4),w=R(wr[0],wr[1]),top=R(tops[0],tops[1]),L=(base-top)*Math.tan(R(-4,4)/57.3);a.p(S([[x-w/2,top,1],[x+w/2,top,1],[x+w/2+L,base],[x-w/2+L,base]]),col,`opacity="${op}"`);}};
far(35,[8,14],[40,200],530,'#dfe9c4',.8,1240/35);
// mist between the layers
a.soft(600,470,900,60,'#eef3d6',.9);
// 2. second layer: 16 stems, 18-26 wide, a little darker
far(16,[18,26],[120,260],560,'#a9c890',.85,1240/16);
// 3. ground from the horizon down, hides the stem bases
a.p(S([[-20,528,1],[300,520],[700,522],[1000,518],[1220,526,1],[1220,1220,1],[-20,1220,1]]),a.lg(0,520,0,1220,['#cfe2a8',0],['#b3cd86',.3],['#8fb36a',.7],['#6f9a4f',1]));
a.soft(600,540,1000,50,'#e6efd2',.9);
a.soft(800,600,420,140,'#f4f7c8',.5);

// 4. the path: packed earth with a grass verge, far to near
const path=a.way(P,520,380,a.lg(0,540,0,1200,['#dfd4a9',0],['#c8b88a',.5],['#a99a70',1]),{verge:'#8fa860',grit:['#8a7c58','#ece2b8']});
// large irregular stepping stones, wide and flat near
a.rock(650,662,26,12,{col:['#e4e0d0','#b9b4a2','#8a8576'],moss:'#7d9048'});
a.rock(690,772,40,15,{col:['#e4e0d0','#b9b4a2','#8a8576'],moss:'#7d9048'});
a.rock(606,872,50,20,{col:['#e4e0d0','#b9b4a2','#8a8576'],moss:'#7d9048'});
a.rock(560,978,64,25,{col:['#e4e0d0','#b9b4a2','#8a8576'],moss:'#7d9048'});
a.rock(586,1110,86,34,{col:['#e4e0d0','#b9b4a2','#8a8576'],moss:'#7d9048'});
// fallen narrow leaves on the path
{for(let i=0;i<10;i++){const y=R(600,1180),c=cx(y),h=hw(y)*.8;a.leaf(c+R(-h,h),y,R(9,14),i%2?'#b8a25e':'#8fa552',{flat:.5})}}

// 5. bamboo fence both sides, 50-90 high, following the path; stops above the open mossy ground
const ys=[];for(let y=560;y<=935;y+=22+(y-520)*.07)ys.push(y);
const fence=s=>{let tops='',bots='',posts='',canes='',cords='',base='';const pts=ys.map(y=>{const h=50+40*Math.min(1,Math.max(0,(y-560)/370));return{x:rr(cx(y)+s*(hw(y)+34)),b:rr(y),t:rr(y-h)}});
 pts.forEach((p,i)=>{tops+=`${i?'L':'M'}${p.x} ${p.t}`;bots+=`${i?'L':'M'}${p.x} ${p.b}`;posts+=`M${p.x} ${p.b}L${p.x} ${p.t}`;
  cords+=`M${p.x-4} ${p.t+8}L${p.x+4} ${p.t+8}M${p.x-4} ${p.b-14}L${p.x+4} ${p.b-14}`;
  if(i<pts.length-1){const q=pts[i+1];canes+=`M${p.x} ${p.b}L${q.x} ${q.t}M${p.x} ${p.t}L${q.x} ${q.b}`;cords+=`M${rr((p.x+q.x)/2-3)} ${rr((p.t+q.b)/2)}L${rr((p.x+q.x)/2+3)} ${rr((p.t+q.b)/2)}`}});
 a.line(bots,'#2f4a26',6,.25).line(posts,'#6f9050',5,.95).line(canes,'#7fa65a',3,.95).line(tops,'#9bc37a',3.5).line(cords,'#243520',2.2);};
fence(-1);fence(1);

// 6. stone lantern right of the path, base (880,820), 230 high
a.soft(880,824,95,24,'#2c4426',.5);
a.p(S([[836,820,1],[924,820,1],[918,800,1],[842,800,1]]),a.lg(836,0,924,0,['#d2cfbe',0],['#aaa795',.5],['#7d7b6c',1]));
a.p(S([[846,800,1],[914,800,1],[908,784,1],[852,784,1]]),a.lg(846,0,914,0,['#d8d5c4',0],['#a9a694',1]));
a.p(S([[868,784,1],[892,784,1],[890,740],[889,700],[891,672,1],[869,672,1],[870,700],[869,740]]),a.lg(868,0,892,0,['#f0eee2',0],['#bdb9a6',.45],['#7a776a',1]));
// square firebox with a warm glow in its window
a.p(S([[850,700,1],[910,700,1],[906,650,1],[854,650,1]]),a.lg(850,0,910,0,['#d9d6c6',0],['#8f8c7c',1]));
a.p(S([[862,690,1],[898,690,1],[898,662,1],[862,662,1]]),a.rg(880,676,24,'#fff6c8','#e9a84e'));
a.soft(880,676,70,60,'#ffd98a',.6);
// wide curved stone roof with upturned corners, then the eave
a.p(S([[786,648,1],[880,636],[974,648,1],[930,656],[880,660],[830,656]]),a.lg(786,0,974,0,['#c4c3b0',0],['#7d7c6c',1]));
a.p(S([[778,626,1],[822,624],[850,604],[880,594],[910,604],[938,624],[982,626,1],[940,650],[880,654],[820,650]]),a.lg(780,0,980,0,['#b9b9a6',0],['#dcdccb',.4],['#8c8c78',1]));
a.line('M860 602Q880 596 900 602','#6a6a5a',2);
a.line('M880 594L880 574','#6e6a58',3);
a.p(S(ell(880,568,9,9,10)),a.rg(876,564,9,'#f6f1c4','#9a8f5a'));
// moss on the left side of the roof and base
a.p(furry(S([[778,626,1],[800,640],[832,648],[846,664],[836,676],[818,668],[796,650]]),5,4,.3),a.lg(778,620,840,680,['#b8cf6a',0],['#86a949',.6],['#5f8235',1]));
a.fur(S([[778,626,1],[800,640],[832,648],[846,664],[836,676],[818,668],[796,650]]),30,-90,8,'#d6e592',2.2,.7,{jit:40,gap:8});

// 7. stream spout and basin, left: round stone basin at (250,900), 170 wide
a.soft(250,912,100,24,'#2c4426',.5);
a.p(S(ell(250,904,88,30,12)),a.lg(162,0,338,0,['#cfd3c0',0],['#a9ae9b',.5],['#7f8472',1]));
a.pool(ell(250,899,72,21,12),['#b5dcdc','#6ea9ae','#3f7f86'],{bank:'#7f8472',reflect:[[236,40,16,'#e9f6f2']]});
// cut bamboo pipe on a forked support, pouring into the basin
a.line('M142 772L236 846','#a9c265',17);
a.line('M172 800L186 812','#5b7a35',3);
a.e(238,848,9,4.5,'#6a8a3e',40);
a.line('M160 800L144 782','#7e6a48',5).line('M160 800L178 790','#7e6a48',5).line('M160 800L152 922','#7e6a48',6);
a.line('M237 856Q243 872 241 888','#cfe8ea',3,.85);
a.line('M222 902q20 6 40 0','#e8f6f4',2.2,.8).line('M204 908q38 9 76 0','#e8f6f4',2,.6);
// mossy stones round the basin
a.rock(150,944,34,16,{col:['#d3cbbb','#a39a8b','#6d665e'],moss:'#7d9048'});
a.rock(338,938,42,18,{col:['#d3cbbb','#a39a8b','#6d665e'],moss:'#7d9048'});
a.rock(262,968,30,14,{col:['#d3cbbb','#a39a8b','#6d665e'],moss:'#7d9048'});
// ferns at the water's edge
[[-135,110],[-108,120],[-85,100],[-60,105],[-40,80]].forEach(([g,l])=>a.frond(214,986,l,g,'#5f8f45',{bend:50,leaf:.3,pairs:7}));
[[-130,90],[-100,110],[-72,95]].forEach(([g,l])=>a.frond(350,968,l,g,'#7aa857',{bend:45,leaf:.3,pairs:6}));

// 8. canopy at the top, dark layers behind, leaving the middle open
[-20,60,150,240,330,410,800,880,960,1040,1120,1200].forEach(x=>a.frond(x,R(-40,-5),R(150,200),R(70,115),'#3b6a2e',{bend:30,leaf:.3,pairs:6}));

// 9. near bamboo: five thick stems, light down the right side, ringed joints
const near=(x,w)=>{const x0=x-w/2,x1=x+w/2,sw=R(-8,8);
 const sh=S([[x0,-10,1],[x1,-10,1],[x1+sw*.4,300],[x1+sw*.6,640],[x1,1000],[x1+sw*.4,1220,1],[x0+sw*.4,1220,1],[x0,1000],[x0+sw*.6,640],[x0+sw*.4,300]]);
 const joints=[];for(let y=R(60,140);y<1200;y+=R(170,200))joints.push(rr(y));
 a.p(sh,a.lg(x0,0,x1,0,['#4f8a35',0],['#7fb24a',.5],['#b8dd6c',.85],['#e6f2a0',1]));
 a.clip(sh,()=>{let d='',e='';for(let i=0;i<14;i++){const x=R(x0-10,x1+10),y=R(-10,1210),l=R(60,160);const t=`M${rr(x)} ${rr(y)}q${R(-3,3).toFixed(1)} ${rr(l/2)} ${R(-2,2).toFixed(1)} ${rr(l)}`;i%3?d+=t:e+=t}
  a.line(d,'#3c6428',2.5,.35).line(e,'#f1f8c8',3,.5);
  a.soft(x0+6,600,20,700,'#2a4a1c',.35);
  joints.forEach(y=>a.line(`M${x0-10} ${y}L${x1+10} ${y}`,'#355c22',3.5,.8).line(`M${x0-10} ${y+9}L${x1+10} ${y+9}`,'#eef6c4',7,.6));});
 // side twigs with drooping sprays of narrow leaves
 joints.forEach(y=>{if(R()<.55){const dir=x<100?-1:(x>600?(y>500&&y<900?1:-1):1);const xe=dir>0?x1-2:x0+2;a.frond(xe,y-6,R(120,160),dir>0?-30:-150,'#5a8f3c',{bend:70,leaf:.34,pairs:5});0}});
};
near(40,66);near(150,70);near(1010,84);near(1110,74);near(1180,80);

// 10. canopy in front: bright narrow leaves
[-20,70,160,250,340,800,890,970,1050,1130,1200].forEach(x=>a.frond(x,R(-20,10),R(120,170),R(75,110),'#a7d466',{bend:35,leaf:.3,pairs:5}));

// 11. forest floor: moss cushions, fallen leaves, three young shoots in brown sheaths
a.def('mo',furry(S([[-16,3],[-12,-6],[-2,-11],[9,-8],[16,1],[0,6]]),4,3,.3).d);
a.scatter(26,560,[path,[330,1030,480,1150],[820,560,940,830],[150,850,350,960],[-20,0,200,1220],[950,0,1220,1220]],(x,y,k,i)=>a.use('mo',x,y,k*1.2,['#7fa24e','#94b35c','#6f954a'][i%3],{op:.8}));
a.scatter(18,560,[[330,1030,480,1150]],(x,y,k,i)=>a.leaf(x,y,10*k+4,i%2?'#c7a95e':'#8fa552',{flat:.5}));
const shoot=(x,base,h,w)=>{const sh=S([[x-w/2,base,1],[x-w*.35,base-h*.5],[x-w*.12,base-h*.9],[x,base-h,1],[x+w*.12,base-h*.9],[x+w*.35,base-h*.5],[x+w/2,base,1]]);
 a.p(sh,a.lg(x-w/2,0,x+w/2,0,['#7c4f2c',0],['#b07c48',.5],['#5e3a1f',1]));
 a.clip(sh,()=>{for(let k=1;k<=5;k++){const y=base-h*k/6;a.line(`M${rr(x-w)} ${rr(y+4)}Q${rr(x)} ${rr(y-6)} ${rr(x+w)} ${rr(y+4)}`,'#4f2f18',2,.55)}});
 a.p(S([[x-w*.2,base-h*.8,1],[x,base-h,1],[x+w*.2,base-h*.8,1],[x,base-h*.7]]),'#8fb55a');};
shoot(872,1204,130,30);shoot(918,1196,110,26);shoot(942,1210,150,34);

// light flecks drifting from the upper right
a.soft(1000,80,300,200,'#fffbd8',.45);

module.exports=a;
