const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);

// 1. Sky: soft blue at the top to pale peach-cream at the horizon (y 470); one long thin cloud bank y 330-380
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,470,['#7fb2d6',0],['#b9d6e6',.45],['#e4eee9',.78],['#fbe6cf',1])}"/>`);
a.soft(1260,440,420,230,'#fff3da',1);
a.streak(600,356,1240,30,'#fff8f0',.95).streak(420,344,760,16,'#fffdf7',.8).streak(900,368,640,12,'#e9d3c8',.45);

// 2. Far: a row of low snowy mountains, 60-110 high, x 0-700, pale blue with cream sunlit right faces
a.ridge(-20,720,470,62,'#c9dde9',{peaks:7,rough:1});
a.peak([110,372],470,-30,250,{col:['#b3cde0','#fbeedb'],snow:.5,air:'#e6eff4'});
a.peak([300,394],470,170,420,{col:['#b9d2e2','#fbf0de'],snow:.5,air:'#e6eff4'});
a.peak([470,360],470,330,620,{col:['#b0c9de','#fbeedb'],snow:.6,air:'#e6eff4'});
a.peak([640,386],470,520,760,{col:['#bcd3e3','#fcf2e2'],snow:.5,air:'#e6eff4'});

// 3. Sea: calm, from y 470 down; blue-grey far, deep green-blue near, with thin flat horizontal glints
const sea=S([[-20,470,1],[1220,470,1],[1220,1220,1],[-20,1220,1]]);
a.p(sea,a.lg(0,470,0,1200,['#b4cbd3',0],['#8fb4bf',.2],['#4f8d97',.55],['#23636d',1]));
{let lit='',dark='';for(let i=0;i<70;i++){const u=R(),y=470+730*u*u,k=(y-470)/730,x=R(-20,1200),w=10+46*k*R(.6,1.2);const t=`M${Math.round(x)} ${Math.round(y)}h${Math.round(w)}`;i%3?lit+=t:dark+=t}
 a.clip(sea,()=>{a.line(lit,'#eef9fb',2.5,.7);a.line(dark,'#1b5661',2.5,.5)})}

// 5. Small arch berg, x 160-330, waterline y 560, 90 high (drawn before the big berg: it is further off in the same sea)
{const out=S([[160,560],[166,520],[186,490],[220,472],[258,474],[292,492],[316,520],[330,560],[246,566]]);
 const hole=S([[204,574],[206,532],[222,512],[245,504],[268,512],[284,532],[286,574]]);
 a.soft(140,566,90,12,'#3d6f84',.45);
 a.p(out.d+' '+hole.d,a.lg(160,0,330,0,['#c2e9ee',0],['#f7fcfa',.45],['#e4f5f4',.7],['#8fcad2',1]),'fill-rule="evenodd"');
 a.clip(out,()=>{a.soft(176,540,26,60,'#5fb1bd',.6).soft(318,540,22,50,'#fbfdf8',.8);a.line('M212 500L222 522L214 540','#8fc7d0',2,.8).line('M296 520L290 540','#8fc7d0',2,.7)});
 a.soft(245,564,110,14,'#2f8f97',.6);}

// 4. Large iceberg, middle distance: waterline y 600, top peak (820,300), second lower peak (1000,410)
// Eight to ten flat facets, fanned from one inner point: cream where they face right, blue to turquoise where they face left
const RIM=[[690,600],[748,430],[820,300],[900,372],[1000,410],[1064,510],[1090,600],[990,604],[870,602],[760,602]];
const berg=S(RIM.map(p=>[p[0],p[1],1]));
const C=[860,520];
// glow under the water and the shadow the berg throws to the left
a.soft(640,650,120,42,'#3f6f8c',.4);
a.soft(900,650,230,62,'#6ff0e0',.75).soft(750,640,120,36,'#8ff3e6',.6);
a.p(S([[700,606,1],[1090,606,1],[1100,640],[1010,668],[880,668],[760,652],[700,630]]),a.lg(0,600,0,680,['#5fd0c8',0],['#4fbfc0',.55],['#2f8f9a',1]),'opacity=".55"');
// facet colours, left to right, lightly varied
const FC=['#8ed2d4','#b3e3e6','#dff1ee','#fbf3dc','#fdf6e4','#f4e6c6','#f9efd6','#f2eddb','#c9ebeb','#9ad9da'];
for(let i=0;i<RIM.length;i++){const p=RIM[i],q=RIM[(i+1)%RIM.length];
 a.p(S([[C[0],C[1],1],[p[0],p[1],1],[q[0],q[1],1]]),mix(FC[i],'#ffffff',R(0,.12)))}
// wave-cut notch along the waterline, clipped inside the berg
a.clip(berg,()=>{const top=[[690,596],[760,592],[830,598],[900,590],[980,596],[1040,590],[1090,596]],bot=[[1090,612],[1040,606],[980,614],[900,606],[830,616],[760,606],[690,612]];
 a.p(S(top.concat(bot)),'#5fb0bb','opacity=".7"');a.line('M690 614Q760 608 830 618T980 616T1090 612','#ffffff',3,.6)});
// broken reflection under the berg
{let c='',d='';for(let i=0;i<14;i++){const x=R(730,1060),y=R(618,690),w=R(20,70),t=`M${Math.round(x)} ${Math.round(y)}h${Math.round(w)}`;i%2?c+=t:d+=t}a.line(c,'#fff1d2',3.5,.6).line(d,'#7fe0d6',3,.6)}

// 6. Ice floes: flat plates with a blue-green side edge 8-25 thick, bigger as they come nearer (far to near)
const floe=(cx,cy,w,t)=>{const h=w*.3,P=[];for(let i=0;i<11;i++){const q=i/11*6.2832;P.push([cx+w/2*Math.cos(q)*(1+R(-.1,.06)),cy+h/2*Math.sin(q)*(1+R(-.16,.16))])}
 a.soft(cx-w*.42,cy+t+h*.35,w*.36,h*.4,'#2f5f73',.35);
 a.p(S(P.map(p=>[p[0],p[1]+t])),a.lg(cx-w/2,0,cx+w/2,0,['#2f7f88',0],['#5cb7b7',1]));
 a.p(S(P),a.lg(cx-w/2,0,cx+w/2,0,['#d7ecef',0],['#ffffff',.55],['#fbf4e4',1]));
 a.line(`M${Math.round(cx-w*.2)} ${Math.round(cy-h*.12)}q${Math.round(w*.1)} ${Math.round(-h*.12)} ${Math.round(w*.22)} ${Math.round(-h*.04)}`,'#9fcfd6',2,.7);};
floe(470,612,90,8);
floe(590,690,170,12);
floe(180,715,230,16);
floe(960,735,270,18);
floe(700,800,300,22);
floe(330,850,420,25);

// 7. Foreground: big snow-covered ice shelf from y 930 (left) to 1010 (right) down, front edge with a turquoise cut 30 high
const top=[[-20,934],[120,940],[260,948],[420,958],[600,970],[780,984],[940,996],[1080,1004],[1220,1014]];
a.p(S(top.concat([[1220,1220,1],[-20,1220,1]])),a.lg(0,930,0,1220,['#ffffff',0],['#f1f7fa',.4],['#d4e5ee',1]));
const cutTop=top.map((p,i)=>i===0||i===top.length-1?[p[0],p[1],1]:p),cutBot=top.slice().reverse().map((p,i,arr)=>{const q=[p[0],p[1]+30];return i===0||i===arr.length-1?[q[0],q[1],1]:q});
a.p(S(cutTop.concat(cutBot)),a.lg(0,926,0,960,['#8fdcd5',0],['#55b9b8',1]));
a.line(S(top,false),'#ffffff',2,.8);
const shelf=S(top.concat([[1220,1220,1],[-20,1220,1]]));a.clip(shelf,()=>{a.fur(shelf,70,-4,26,'#c3d7e2',2,.35,{jit:8,gap:14});a.fur(shelf,14,-2,34,'#ffffff',2.5,.7,{jit:6,gap:30})});
// wind ridges in the snow (right and bottom, kept off the middle), and sparkling points
{const rd=['M760 1050Q930 1028 1200 1058','M820 1150Q1000 1126 1200 1160','M640 1192Q860 1178 1100 1200','M1000 1010Q1100 1002 1200 1020'];
 a.line(rd.join(''),'#c3d7e2',4,.8);a.line('M600 1080Q700 1066 800 1084M660 1020Q760 1008 880 1024M940 1210Q1050 1194 1200 1200','#c9dbe5',3,.7);a.line(rd.map(s=>s.replace(/(\d+) (\d+)/g,(m,x,y)=>`${x} ${+y-3}`)).join(''),'#ffffff',2,.8);}
for(let i=0;i<22;i++){const x=i<16?R(780,1190):R(560,760),y=i<16?R(1030,1190):R(1150,1200);a.e(x,y,2.6,1.6,'#ffffff',0,.9)}
for(const[x,y]of[[900,1040],[1140,1080],[1040,1170],[600,1196]])a.line(`M${x-7} ${y}h14M${x} ${y-7}v14`,'#ffffff',1.6,.85);
// seal breathing hole at (860,1100), 150 wide: dark water inside a wet rim
{const rim=[],hole=[];for(let i=0;i<10;i++){const q=i/10*6.2832;rim.push([860+80*Math.cos(q),1100+31*Math.sin(q)]);hole.push([860+75*Math.cos(q),1100+25*Math.sin(q)])}
 a.soft(860,1104,96,40,'#fbfffd',.6);
 a.p(S(rim),'#a9e6e2','opacity=".95"');
 a.p(S(hole),a.rg(850,1094,90,'#2a6b7a','#0d2e3d'));
 a.line('M790 1090Q860 1066 934 1088','#ffffff',3,.7);
 a.line('M800 1110Q860 1126 926 1108','#7fd4d0',3,.8);}

module.exports=a;
