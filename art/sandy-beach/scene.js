const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200);
const r=v=>Math.round(v);
const at=(P,Q,v)=>[P[0]+(Q[0]-P[0])*v,P[1]+(Q[1]-P[1])*v];
a.def('mg',tuft(15,70));
a.def('gt',tuft(13,40));
a.def('mm',tuft(15,110));

// sky: clear blue to pale at the horizon, sun glow upper right
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,400,['#5aaee0',0],['#9fd5ef',.5],['#e8f5f4',1])}"/>`);
a.soft(1010,130,330,250,'#fffbe0',.9).soft(1010,130,130,110,'#fffdf2',.7);
// (sky) a few small puffs near the horizon
a.cloud(170,384,240,42,{lit:'#ffffff',shade:'#d4e6ee',op:.92});
a.cloud(560,366,150,26,{lit:'#ffffff',shade:'#d4e6ee',op:.85});
a.cloud(930,380,210,34,{lit:'#ffffff',shade:'#d4e6ee',op:.9});

// 2. Sea, y 400-650 and into the shallows: deep blue at the horizon, turquoise, clear pale green at the shore
a.p(S([[-20,400,1],[1220,400,1],[1220,700,1],[980,688],[700,672],[420,690],[160,676],[-20,684,1]]),
  a.lg(0,400,0,700,['#2a6aab',0],['#2f93bf',.3],['#4cbfc6',.6],['#9fe2cf',.88],['#c6f0d2',1]));
// 2. two gentle rolling waves at y 540 and 600: translucent green face, curling white crest, nearly full width
// 2. rollers: a line that swells and dies away, a green face under it, foam that breaks unevenly, and a lace of foam behind
const wave=(y,amp,seed,w0)=>{const P=[];for(let x=-20;x<=1240;x+=60)P.push([x,y+6*Math.sin(x/170+seed)+4*Math.sin(x/61+seed*2)]);const H=x=>Math.max(.12,.55+.45*Math.sin(x/210+seed));
  a.p(S([...P.map(p=>[p[0],p[1]-amp*.5*H(p[0])]),...P.slice().reverse().map(p=>[p[0],p[1]+amp*.8*H(p[0])])]),a.lg(0,y-amp*.5,0,y+amp*.8,['#8fe6d6',0],['#35aeb0',.6],['#2590a5',1]));
  const lo=[];for(let x=1240;x>-20;x-=26)lo.push([x+R(-7,7),y+6*Math.sin(x/170+seed)+4*Math.sin(x/61+seed*2)+w0*H(x)*R(.35,1.4)]);a.p(S([...P.map(p=>[p[0],p[1]-amp*.12*H(p[0])]),...lo]),'#ffffff');
  let d='';for(let i=0;i<60;i++){const x=R(-10,1200);d+=`M${r(x)} ${n(y+w0*1.200+R(4,30))}q${r(R(8,16))} ${r(R(-5,-2))} ${r(R(20,40))} 0`}a.line(d,'#f3fffa',2.200,.65)};
wave(478,14,1.200,5);wave(532,30,2.700,12);wave(604,44,.4,20);
{let d='';for(let i=0;i<60;i++){const y=R(412,470),k=(y-400)/70;d+=`M${r(R(-10,1190))} ${r(y)}h${r(R(8,34)*(.4+k))}`}a.line(d,'#a9dcea',1.800,.6)}

// 3. Headland at the left, x 0-330, y 300-420: chalk cliff with vertical shading under a green top
const cliff=S([[-20,360,1],[100,372],[200,384],[280,394],[340,404,1],[300,418],[200,416],[90,420],[-20,424,1]]);
a.p(cliff,a.lg(0,370,0,425,['#f7f5ec',0],['#e6e4d2',.5],['#b5b7a2',1]));
a.clip(cliff,()=>{let d='';for(let i=0;i<28;i++){const x=R(-20,340),y=R(372,410);d+=`M${r(x)} ${r(y)}q${R(-3,3).toFixed(1)} ${r(R(14,30))} ${R(-4,4).toFixed(1)} ${r(R(30,50))}`}a.line(d,'#9c9e8a',2.5,.45);});
a.p(S([[-20,292,1],[80,300],[170,314],[260,334],[322,360],[340,382,1],[250,384],[120,382],[-20,382,1]]),a.lg(0,290,0,410,['#bfdc86',0],['#9ac064',.6],['#6f9d45',1]));
[[40,300,.7],[120,310,.6],[200,330,.6],[260,352,.55],[300,374,.5],[60,292,.8],[170,318,.55]].forEach(([x,y,k],i)=>a.use('gt',x,y,k,['#7aa450','#8fb85c','#6a963f'][i%3],{op:.9}));
// far haze at the horizon
a.soft(640,404,700,16,'#eef9f4',.7);

// 6. Dunes behind and to the right of the huts, y 470-720, marram grass in long bending tufts
const dune=S([[1220,500,1],[1130,486],[1050,474],[960,484],[880,508],[818,546],[782,604],[764,672],[780,706],[860,716],[1000,718],[1220,716,1]]);
a.p(dune,a.lg(0,470,0,720,['#f7ebc0',0],['#ecd496',.5],['#d6b56f',1]));
a.soft(1000,520,260,40,'#fff6d8',.6).soft(880,690,220,40,'#b89a5e',.35);
a.clip(dune,()=>{let d='';for(let i=0;i<30;i++){const x=R(780,1220),y=R(500,700);d+=`M${r(x)} ${r(y)}q${r(20)} ${r(-6)} ${r(44)} ${r(R(-4,4))}`}a.line(d,'#c6a862',2.5,.35);});
[[800,650],[830,620],[860,664],[905,600],[940,640],[980,575],[1010,622],[1050,560],[1090,600],[1130,552],[1170,596],[1205,540],[850,676],[930,684],[1060,676],[1150,676],[1000,660],[880,580],[1120,640],[1200,676]]
  .forEach(([x,y],i)=>a.use('mg',x,y,.35+.55*(y-520)/170,['#9ea552','#b7b866','#8a9a4c'][i%3],{op:.9}));

// 4. Sand, from y 700 to the bottom: pale gold, wind ripples, fine grain
const sand=S([[-20,686,1],[160,678],[420,692],[700,676],[980,692],[1220,702,1],[1220,1220,1],[-20,1220,1]]);
a.p(sand,a.lg(0,680,0,1220,['#f7eec9',0],['#f3e2ab',.4],['#ebd293',.8],['#e2c581',1]));
a.clip(sand,()=>{let d='',e='',g='';for(let i=0;i<48;i++){const y=R(712,1200),s=(y-700)/500,x=R(-40,1200),l=60+s*150,t=`M${r(x)} ${r(y)}q${r(l*.5)} ${r(-3-s*6)} ${r(l)} ${r(R(-2,2))}`;i%2?d+=t:e+=t}
  a.line(d,'#d4b06c',2.5,.4).line(e,'#fff6d8',3,.6);
  for(let i=0;i<120;i++){const y=R(712,1200),s=(y-700)/500;g+=`M${r(R(0,1200))} ${r(y)}h${r(1+s*2)}`}a.line(g,'#d9b878',1.6,.5);});
a.soft(960,760,240,60,'#fff9e4',.6);

// 4. Wet mirror strip y 660-720, and the white lace of foam along the shore
a.p(S([[-20,676,1],[300,672],[700,680],[1000,690],[1220,700,1],[1220,722,1],[700,728],[300,726],[-20,722,1]]),a.lg(0,670,0,730,['#f4fbf6',0],['#d4ece6',.5],['#f0f7e8',1]),'opacity=".55"');
{let f='',g='';for(let x=-10;x<1220;x+=20){const y=684+5*Math.sin(x/70);f+=`M${r(x)} ${r(y)}q5 -6 10 0t10 0`}
for(let x=0;x<1220;x+=26){const y=696+4*Math.sin(x/53+1);g+=`M${r(x)} ${r(y)}q6 5 12 0t12 0`}
a.line(f,'#ffffff',2.5,.85).line(g,'#ffffff',2,.6);}

// 4. Tide line at y about 760: pebbles, weed scraps and small pale flecks of shell
for(let i=0;i<18;i++){const x=R(0,1200),y=R(754,772),w=R(6,12)*(0.7+(y-700)/200);a.rock(x,y,w,w*.6,{col:['#f1ece0','#cfc9b8','#9c9789']});}
{let d='';for(let i=0;i<12;i++){const x=R(0,1150),y=R(752,768);d+=`M${r(x)} ${r(y)}q${r(R(6,12))} ${r(R(-6,-2))} ${r(R(14,22))} ${r(R(-2,2))}t${r(R(8,14))} ${r(R(-2,2))}`}a.line(d,'#6c7b3c',3,.7);}
for(let i=0;i<14;i++){a.e(R(0,1200),R(752,770),4,2.2,i%3?'#fbf1e4':'#e8cbb8',R(-30,30),.9);}

// 4. Footprints: a wandering pair-line from (900,1200) to (650,740), shrinking with distance
for(let i=0;i<16;i++){const t=i/15,x=900-250*t+22*Math.sin(t*7),y=1200-460*t,s=1-.65*t,side=i%2?1:-1,px=x+side*14*s,py=y+(i%2?3:-3)*s,rot=-28.5+side*4;
  a.e(px+1.5*s,py+1.5*s,11*s+1,19*s+1,'#fff4d6',rot,.35);a.e(px,py,11*s+1,19*s+1,'#c8a66a',rot,.55);a.e(px,py-6*s,6*s+1,4*s+1,'#c8a66a',rot,.55);}

// 6. Slatted wooden sand fence, leaning, at the dune foot
a.line('M696 676L776 668','#d2b07a',6);
a.line('M698 694L776 686','#d2b07a',5);
a.line('M700 648L700 706M712 644L714 704M724 646L728 706M736 646L740 706M748 646L752 706M760 646L764 706M773 647L776 706','#e8cc96',2.5,.9);
a.line('M692 708L700 646M735 708L740 650M772 706L776 648','#a98a5a',7);

// 5. Four beach huts, x 800-1150, walls y 560-700, pitched roofs to y 500, standing on the sand at y 700, front-on
[[800,'#a9d4e8','#fbfdfb','#2f6f8e'],[890,'#f2907a','#fdf4ec','#9a4a3a'],[980,'#a8e0c8','#f7fdf9','#2e6e5a'],[1070,'#f8df7e','#fffaf0','#8a6d2a']]
  .forEach(([x0,c1,c2,dk])=>{
    const roof=mix(c1,'#4b5e66',.45);
    a.soft(x0+40,706,58,9,'#6f5c34',.45);
    a.p(S([[x0+26,700,1],[x0+54,700,1],[x0+54,706,1],[x0+26,706,1]]),'#eee8d6');
    a.p(S([[x0+21,706,1],[x0+59,706,1],[x0+59,712,1],[x0+21,712,1]]),'#cfc6a8');
    for(let i=0;i<8;i++)a.p(S([[x0+10*i,562,1],[x0+10*i+10,562,1],[x0+10*i+10,700,1],[x0+10*i,700,1]]),i%2?c2:c1);
    a.p(S([[x0,562,1],[x0+14,562,1],[x0+14,700,1],[x0,700,1]]),a.lg(x0,0,x0+14,0,['#5b4d3a',0,.25],['#5b4d3a',1,0]));
    a.p(S([[x0+30,622,1],[x0+50,622,1],[x0+50,700,1],[x0+30,700,1]]),dk);
    a.line(`M${x0+40} 622V700`,'#1f3a3e',1.5,.7);
    a.e(x0+37,664,1.6,1.6,'#f5efd9').e(x0+43,664,1.6,1.6,'#f5efd9');
    a.p(`M${x0+27} 700V616H${x0+53}V700H${x0+50}V619H${x0+30}V700Z`,'#fbf7ea');a.p(`M${x0+33} 588h14v12h-14z`,'#fbf7ea').p(`M${x0+35} 590h10v8h-10z`,'#5f93ab');
    a.p(S([[x0-4,556,1],[x0+84,556,1],[x0+84,566,1],[x0-4,566,1]]),'#fbf7ea');
    a.p(S([[x0-4,566,1],[x0+40,500,1],[x0+84,566,1]]),roof);
    a.p(S([[x0-4,566,1],[x0+40,500,1],[x0+40,566,1]]),mix(roof,'#000000',.22));
    a.soft(x0+88,650,6,70,'#6e5d3c',.3);
  });

// 7. A half-built sand mound at (330,960), 260 wide and 90 high, with a shallow moat round it
a.soft(350,1040,240,30,'#8a6a34',.45);
{const dg=S([[150,1010],[200,986],[290,1000],[370,990],[470,996],[540,1022],[500,1052],[410,1062],[320,1056],[230,1064],[170,1046]]);a.p(furry(dg,9,4,.2),a.lg(0,986,0,1064,'#c49a58','#e3c081'));
 const m=S([[196,1034,1],[214,990],[232,966],[246,930],[262,922,1],[330,918],[352,924,1],[364,948],[392,956],[404,944,1],[446,942],[460,950,1],[474,990],[506,1030,1],[420,1046],[300,1048]]);
 a.form(m,['#fff0c4','#e6c27e','#a57f45'],{k:.24,marks(){let d='',l='';for(let i=0;i<70;i++){d+=`M${r(R(200,500))} ${r(R(930,1040))}h.1`;l+=`M${r(R(200,440))} ${r(R(925,1036))}h.1`}a.line(d,'#a57f45',3.500,.55).line(l,'#fff8dc',3,.7)}});
 a.p('M246 930Q300 940 358 930L352 922Q300 912 256 922Z','#fff6d6').p('M396 954Q430 960 464 954L456 946Q430 940 404 945Z','#fff6d6');a.p('M286 1040V1004Q300 984 314 1004V1042Z',a.lg(0,990,0,1042,'#7d5a2e','#b98d50'));a.line('M250 960Q300 974 366 960M222 992Q300 1010 380 994','#b38c4c',2.500,.6);
 for(const[x,y,k]of[[180,1052,1],[530,1046,1],[250,1068,.8],[470,1070,.8]])a.p(`M${x-20*k} ${y}Q${x-8*k} ${y-20*k} ${x+2} ${y-20*k}Q${x+12*k} ${y-14*k} ${x+22*k} ${y}Q${x} ${y+7*k} ${x-20*k} ${y}Z`,a.lg(x-20,0,x+20,0,'#fff0c4','#c49a58'))}

// 7. Striped towel laid flat in perspective, lower right (820-1120, y 960-1090), cream and blue
const TL=[830,962],TR=[1100,958],BR=[1130,1090],BL=[800,1086];
for(let k=0;k<8;k++){const v0=k/8,v1=(k+1)/8,p0=at(TL,BL,v0),p1=at(TR,BR,v0),p2=at(TR,BR,v1),p3=at(TL,BL,v1);
  a.p(S([[...p0,1],[...p1,1],[...p2,1],[...p3,1]]),k%2?'#fbf1d8':'#4f8fc4');}
{let d='';for(let i=0;i<=16;i++){const p=at(BL,BR,i/16);d+=`M${r(p[0])} ${r(p[1])}l${R(-1,1).toFixed(1)} ${R(7,10).toFixed(1)}`}a.line(d,'#fbf6e8',2,.9);}
a.soft(965,1100,190,16,'#6f5c34',.35);

// 8. Foreground: marram grass in the bottom left corner, large clean sand with fine grains
[[30,1212,1.1,'#b3b46c'],[110,1226,.95,'#9ca657'],[200,1222,.8,'#c8c383'],[5,1150,.8,'#9ca657'],[70,1128,.65,'#c8c383'],[150,1180,.6,'#b3b46c']]
  .forEach(([x,y,k,c])=>a.use('mm',x,y,k,c,{op:.95}));

module.exports=a;
