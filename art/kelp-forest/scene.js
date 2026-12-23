const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
const rr=v=>Math.round(v*10)/10;

// one kelp leaf, drawn once: a crinkled ribbon from 0,0 up to -120, bending a little toward +x at the tip.
// every leaf is a use of it, scaled to length and rotated; left-side leaves are flipped copies
const hw=t=>9*Math.sin(Math.PI*(.02+.9*t));
const BEND=14;
{const p=[];for(let i=0;i<=6;i++){const t=i/6,c=(i%2?-1.6:1.6)*(i>0&&i<6?1:0);p.push([-hw(t)-c+BEND*t*t,-120*t])}
 for(let i=5;i>=1;i--){const t=i/6,c=(i%2?1.6:-1.6)*(i>0&&i<6?1:0);p.push([hw(t)+c+BEND*t*t,-120*t])}
 a.def('bl',S(p));}
// the light rib running down the middle of a leaf
{const p=[];for(let i=0;i<=5;i++){const t=i/5;p.push([BEND*t*t-1.3*(1-t*.5),-120*t])}for(let i=5;i>=0;i--){const t=i/5;p.push([BEND*t*t+1.3*(1-t*.5),-120*t])}a.def('rb',S(p));}
// one leaf at (x,y): length L, tilt th (degrees, positive leans right), flip for the left side
const leaf=(x,y,L,th,col,flip,op,rib)=>{a.use('bl',x,y,L/120,col,{rot:th,flip,op});if(rib)a.use('rb',x,y,L/120,rib,{rot:th,flip,op:.5})};

// a stem: centre line from yb (floor) to yt (top), S-curved with a shared current (drift) and sway (amp)
const stemAt=(s,t)=>[s.x0+s.drift*t+s.amp*Math.sin(Math.PI*1.5*t+s.ph),s.yb+(s.yt-s.yb)*t];
const stemShape=(s,w0,w1)=>{const L=[],Q=[];for(let i=0;i<=8;i++){const t=i/8,[x,y]=stemAt(s,t),h=(w0+(w1-w0)*t)/2;L.push([x-h,y]);Q.unshift([x+h,y])}return S([...L,...Q])};
// blades every o.step px, alternating sides, each with its own length and tilt
const kelp=(s,o)=>{let i=0;for(let y=s.yb-35;y>s.yt+30;y-=o.step,i++){const t=(s.yb-y)/(s.yb-s.yt),[x,yy]=stemAt(s,t),right=i%2===0;
 const th=right?R(o.thR[0],o.thR[1]):R(o.thL[0],o.thL[1]),L=R(o.Lr[0],o.Lr[1]);
 leaf(x,yy,L,th,right?o.col[0]:o.col[1],!right,o.op,o.rib);
 if(o.float){const f=o.float;a.e(x,yy,f,f*1.2,'#b9c46a',0,.95);a.e(x-f*.3,yy-f*.35,f*.35,f*.3,'#f4f8c8',0,.9)}}};
// holdfast: root-like grip where a stem meets the floor
const hold=(x,y,col)=>{a.branch([[x,y+4],[x-6,y+14],[x-18,y+22]],4,1,col).branch([[x,y+4],[x+8,y+16],[x+20,y+20]],4,1,col)};
const HOLD=['#8c7a4a','#6b5a33','#463a20'];

// 0. water: pale gold-green at the top, teal in the middle, deep blue-green at the sides and bottom
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,1200,['#e4f1cc',0],['#bfe3c9',.18],['#7cc4b5',.42],['#3a8f8e',.7],['#1c5d66',.88],['#0e3a48',1])}"/>`);
a.soft(740,40,520,300,'#fffbd6',.95);
a.soft(-40,620,300,760,'#0a3140',.5).soft(1260,620,260,700,'#0a3140',.5).soft(600,1260,900,300,'#082b38',.5);

// 1. the underside of the surface: broken wavy bright lines in y 0-90
for(const[y0,ph] of[[14,0],[44,1.7],[72,3.1]]){let x=-30,i=0;while(x<1230){const len=R(90,200),pts=[];for(let k=0;k<=4;k++)pts.push([x+k*len/4,y0+5*Math.sin(k*1.9+ph+i)]);a.line(S(pts,false),'#fff9dc',y0<30?5:3,.8);x+=len+R(25,70);i++}}

// 2. far kelp: 12 faint stems, nearly the water's colour, with small blades
[25,75,140,205,270,300,905,950,1000,1060,1110,1170].forEach(x=>{const s={x0:x,yb:945+R(-12,12),yt:R(-20,170),drift:R(-40,40),amp:R(10,22),ph:R(0,6)};
 a.p(stemShape(s,9,3),'#9fcdbb','opacity=".34"');kelp(s,{step:90,Lr:[40,60],thR:[35,55],thL:[35,55],col:['#a6d2c0','#9bc9b6'],op:.34})});

// 3. far school of 30 tiny silver fish, simple slivers in one path, at (300,330)
{let d='';for(let i=0;i<30;i++){const x=300+R(-70,70),y=330+R(-35,35),l=R(6,11),h=l*.3;d+=`M${rr(x)} ${rr(y)}q${rr(l/2)} ${rr(-h)} ${rr(l)} 0q${rr(-l/2)} ${rr(h)} ${rr(-l)} 0Z`}a.p(d,'#e3f3ee','opacity=".55"')}

// 4. middle kelp: 8 olive stems from the floor to the surface, one current, blades every 45 px with a gas float at each base.
// the left-hand stems lean their blades left, the right-hand ones right, so the middle stays open
[[125,'L'],[250,'L'],[270,'L'],[872,'R'],[935,'R'],[1000,'R'],[1065,'R'],[1150,'R']].forEach(([x,side],i)=>{
 const s={x0:x,yb:955,yt:-20,drift:40,amp:16+R(0,8),ph:.3+R(0,.3)};
 a.p(stemShape(s,11,5),a.lg(x-7,0,x+7,0,['#9aa55c',0],['#6c7a36',.55],['#46532a',1]));
 kelp(s,{step:45,Lr:[90,140],thR:side==='R'?[40,58]:[14,26],thL:side==='R'?[25,40]:[38,58],col:['#7f8f3f','#66773a'],op:.92,rib:'#c9d385',float:3});
 hold(x,952,HOLD)});

// 4b. seven long soft beams fanning down from the light at (740,-80), laid over the kelp
[-30,-18,-8,0,9,19,30].forEach(th=>{const xc=740+1080*Math.tan(th/57.3),w=R(26,60);a.p(`M737 -80L743 -80L${rr(xc+w)} 1000L${rr(xc-w)} 1000Z`,a.lg(0,-80,0,1000,['#fff7cc',0],['#f6f6d0',.45],['#e4f4e6',1]),'opacity=".3"')});

// 5. sea floor from y 930, with the sand pocket in the middle
a.p(S([[-20,950,1],[200,934],[450,944],[700,928],[950,940],[1220,950,1],[1220,1220,1],[-20,1220,1]]),a.lg(0,920,0,1220,['#2c6160',0],['#1c4c52',.5],['#0d3441',1]));
{const sand=S([[420,1080,1],[468,1050],[560,1040],[660,1048],[760,1036],[806,1064],[792,1112],[700,1140],[580,1152],[468,1138],[424,1112]]);
 a.p(sand,a.lg(0,1036,0,1152,['#eadca8',0],['#c9b276',.6],['#9d8453',1]));
 a.clip(sand,()=>{let d='';for(let i=0;i<14;i++){const x=R(440,780),y=R(1060,1140);d+=`M${rr(x)} ${rr(y)}q${rr(10)} ${rr(-3)} ${rr(20)} 0`}a.line(d,'#f4ecc4',2,.55)});
 a.soft(600,1090,140,34,'#fffbd8',.55).soft(520,1120,70,18,'#fffbd8',.4);}

// far boulders, pink crust, behind the rest
a.rock(150,962,84,46,{col:['#7ea3a3','#5f8585','#416366'],moss:'#d77c98'});
a.rock(560,956,64,36,{col:['#7ea3a3','#5f8585','#416366'],moss:'#d77c98'});
a.rock(360,950,50,30,{col:['#7ea3a3','#5f8585','#416366'],moss:'#d77c98'});

// 6. rock arch on the right, x 850-1130, y 760-1010, with a dark blue opening you can see through
{const outer=S([[850,1010,1],[858,930],[884,852],[930,790],[990,764],[1052,776],[1098,820],[1124,900],[1132,1010,1]]);
 a.p(outer,a.lg(850,760,1130,1010,['#b5cbc4',0],['#73908a',.5],['#33525c',1]));
 a.clip(outer,()=>{let d='';for(let i=0;i<12;i++){const x=R(860,1125),y=R(800,1000);d+=`M${rr(x)} ${rr(y)}q${rr(R(-4,4))} ${rr(20)} ${rr(R(-3,3))} ${rr(40)}`}a.line(d,'#2f4d55',2.5,.35)});
 const hole=S([[930,1010,1],[934,950],[952,898],[990,868],[1030,890],[1048,950],[1050,1010,1]]);
 a.p(hole,a.lg(0,868,0,1010,['#2a5a86',0],['#17365e',.5],['#0a1d3a',1]));
 a.line(S([[930,950],[952,898],[990,868],[1030,890],[1048,950]],false),'#e3fff3',4,.75);
 a.line(S([[884,852],[930,790],[990,764],[1052,776],[1098,820]],false),'#eafff6',5,.55);
 // sea fans fanned from one point on top of the arch
 for(let i=0;i<7;i++)a.frond(985,772,R(70,100),-130+i*17,i%2?'#c2587a':'#9b4a86',{bend:40});}

// 7. middle and far stems stand on the floor: stop them where the holdfasts grip, with red weed and orange cups on the rocks
[[60,1040,'#b8413f'],[300,1036,'#c9584a'],[560,936,'#b8413f'],[150,944,'#c9584a'],[1040,1180,'#b8413f'],[90,1180,'#c9584a']].forEach(([x,y,c])=>{for(let i=0;i<5;i++)a.frond(x+R(-14,14),y,R(40,60),R(-120,-60),c,{bend:40})});
[[120,1046],[240,1040],[560,930],[970,1080],[1110,1058]].forEach(([x,y])=>{a.p(S([[x-6,y],[x-4,y-8],[x,y-10],[x+4,y-8],[x+6,y]]),'#f08a3e');a.e(x,y-9,4,1.5,'#7a2e14',0,.6)});
[[230,1098],[520,1132],[1140,1110]].forEach(([x,y])=>a.p(furry(S([[x-16,y],[x-12,y-12],[x-2,y-18],[x+10,y-12],[x+16,y],[x,y+4]]),5,2.5,.3),'#e39a5c','opacity=".9"'));

// 8. near kelp: three big translucent golden stems at x 60, 190 and 1120, blades running off the edges
[[60,30,R(0,0)],[190,20],[1120,30]].forEach(([x0,drift0,i])=>{
 const s={x0,yb:1078,yt:-30,drift:drift0*(x0>600?-1:1),amp:14,ph:x0>600?0:.6};
 const sh=stemShape(s,44,24);
 a.p(sh,a.lg(x0-26,0,x0+26,0,['#5f5a22',0],['#d4c86c',.45],['#7a7230',1]),'opacity=".92"');
 a.clip(sh,()=>{let d='';for(let k=0;k<16;k++){const t=R(.05,.95),[x,y]=stemAt(s,t);d+=`M${rr(x+R(-14,14))} ${rr(y)}q${rr(R(-6,6))} 20 ${rr(R(-4,4))} 40`}a.line(d,'#4e4619',2.5,.35);a.soft(x0+6,600,12,520,'#fff3b8',.45)});
 if(x0===60)kelp(s,{step:70,Lr:[180,260],thR:[40,62],thL:[30,45],col:['#c9b55a','#a99a46'],op:.85,rib:'#f3ea9e'});
 if(x0===190)kelp(s,{step:70,Lr:[150,190],thR:[14,30],thL:[40,60],col:['#c9b55a','#a99a46'],op:.85,rib:'#f3ea9e'});
 if(x0===1120)kelp(s,{step:70,Lr:[190,240],thR:[40,60],thL:[30,45],col:['#c9b55a','#a99a46'],op:.85,rib:'#f3ea9e'});
});

// near boulders in front of the bottoms of the stems
a.rock(90,1196,210,124,{col:['#3d6469','#2d5058','#1d3d46'],moss:'#c96a8e'});
a.rock(330,1200,150,92,{col:['#3d6469','#2d5058','#1d3d46'],moss:'#c96a8e'});
a.rock(1040,1204,230,132,{col:['#3d6469','#2d5058','#1d3d46'],moss:'#c96a8e'});
a.rock(1160,1050,130,72,{col:['#4f7c7e','#3d6a6e','#2a5358'],moss:'#c96a8e'});
a.rock(40,1046,150,84,{col:['#4f7c7e','#3d6a6e','#2a5358'],moss:'#c96a8e'});
a.rock(300,1046,108,60,{col:['#4f7c7e','#3d6a6e','#2a5358'],moss:'#c96a8e'});
hold(90,1078,HOLD);hold(190,1090,HOLD);hold(1120,1092,HOLD);

// 9. fine bubbles in two loose strings with highlights, and a few drifting specks
const bub=(x,y,r)=>{a.e(x,y,r,r*.97,'#e8fbff',0,.32);a.e(x-r*.35,y-r*.38,r*.32,r*.24,'#ffffff',0,.9)};
for(let i=0;i<14;i++){const t=i/13;bub(300-40*t+6*Math.sin(i*1.7),990-790*t,R(3,9))}
for(let i=0;i<12;i++){const t=i/11;bub(1000-60*t+5*Math.sin(i*2.1),690-610*t,R(4,13))}
for(let i=0;i<22;i++)a.e(R(20,1180),R(20,1100),R(1,2.2),R(1,2.2),'#fff4cf',0,.6);

module.exports=a;
