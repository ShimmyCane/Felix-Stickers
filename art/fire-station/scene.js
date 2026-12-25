const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
// helpers: sharp rectangles, circles, and the shared brick and stone paints
const rect=(x0,y0,x1,y1)=>[[x0,y0,1],[x1,y0,1],[x1,y1,1],[x0,y1,1]];
const C=(cx,cy,r,k=8)=>Array.from({length:k},(_,i)=>{const g=i/k*6.2832;return[cx+Math.cos(g)*r,cy+Math.sin(g)*r]});
const BRICK=(x0,x1)=>a.lg(x0,0,x1,0,['#d27a5b',0],['#b65a44',.5],['#93463a',1]);
const CREAM=(y0,y1)=>a.lg(0,y0,0,y1,['#f6efdc',0],['#e6d9b8',.7],['#cbbb94',1]);
const BRICKCOL=['#e9a385','#6e2c20'];

// 1. sky: soft blue, clear morning, sun glow upper left (no object there)
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,600,['#9ccfe6',0],['#cfe8ee',.6],['#f6f3dc',1])}"/>`);
a.soft(160,150,240,190,'#fffbe4',.9);
// two small clouds
a.cloud(560,236,190,50,{lit:'#ffffff',shade:'#c4d5e0',op:.95});
a.cloud(800,160,150,36,{lit:'#ffffff',shade:'#c9d9e2',op:.9});
// misty trees along the horizon, and the pale ground behind the street
a.farTrees(-20,1220,370,120,'#d3e2c2',.7);
a.farTrees(-20,1220,400,70,'#bcd6a6',.8);
a.land([[-20,528],[160,520],[420,526],[700,516],[960,524],[1220,518]],['#d4e2b6','#b2cc90','#8fb06a'],{blades:40,mottle:7,fringe:8,horizon:520,bottom:832});
// pale town roofs at both sides, y 420-530
const house=(x0,x1,top,apex,wall,roof)=>{a.p(rect(x0,top,x1,528),wall,'opacity=".9"');a.p([[x0-5,top,1],[(x0+x1)/2,apex,1],[x1+5,top,1]],roof,'opacity=".9"');for(let x=x0+8;x<x1-8;x+=16)a.p(rect(x,top+12,x+6,top+20),'#a9b8b4','opacity=".5"')};
house(-10,48,478,446,'#efe6d3','#d7a48c');
house(48,120,466,432,'#e6dac4','#c58d78');
house(1080,1132,470,440,'#efe6d3','#d7a48c');
house(1132,1210,452,420,'#e6dac4','#c58d78');
// trees either side of the station, far and paler
a.tree(70,520,250,['#5d8c4f','#7fa864','#a5c985','#d2e8ae'],{far:.5});
a.tree(1130,520,240,['#5d8c4f','#7fa864','#a5c985','#d2e8ae'],{far:.5});
// low clipped hedges at the foot of both sides
a.p(furry(S([[-10,832,1],[-10,772],[34,744],[84,748],[128,770],[138,832,1]]),8,6,.3),'#8cb06a');
a.p(furry(S([[1062,832,1],[1072,770],[1116,748],[1166,744],[1210,772],[1210,832,1]]),8,6,.3),'#8cb06a');

// 4. watch tower at the right, behind the block: brick, open belfry with a brass bell, green copper roof
a.p(rect(960,130,1090,820),BRICK(960,1090));
a.courses(rect(960,130,1090,820),52,22,BRICKCOL,{op:.3});
a.p(rect(952,126,1098,142),CREAM(126,142));
a.p('M994 204V170A31 26 0 0 1 1056 170V204Z','#3b3733');
a.p('M1010 190C1010 176 1016 172 1025 172C1034 172 1040 176 1040 190L1046 197H1004Z','#d8a64b');
a.e(1025,200,3,3,'#8a6a2c');
a.p('M948 130C976 116 1000 100 1025 84C1050 100 1074 116 1102 130Z',a.lg(0,84,0,130,['#9fd3bd',0],['#5f9d86',.6],['#3e7b68',1]));
a.e(1025,84,4,4,'#dfb35a');

// 2. the station, front view, standing on y=820: brick wall, parapet, cream bands, gable and badge
a.p(rect(130,300,1070,820),BRICK(130,1070));
a.courses(rect(130,300,1070,820),62,22,BRICKCOL,{op:.3});
a.p(rect(130,300,1070,330),CREAM(300,330));
a.line('M130 301H1070','#fbf7ea',2,.9);
a.p(rect(130,330,1070,346),CREAM(330,346));   // cream band at y=330
a.p(rect(130,470,1070,484),CREAM(470,484));   // cream band at y=470
a.p('M546 302C558 290 578 280 600 260C622 280 642 290 654 302Z',CREAM(260,302));
a.e(600,284,15,15,'#b9ab8a');                  // blank round stone badge
a.e(600,284,12,12,'#f5eedb');
// three upstairs sash windows between y 370 and 450
const win=(x0,x1)=>{const y0=370,y1=450;
  a.p(rect(x0-12,y0-20,x1+12,y0-8),CREAM(y0-20,y0-8));
  a.p(rect(x0-7,y0-7,x1+7,y1+7),'#f3ecd9');
  a.p(rect(x0,y0,x1,y1),a.lg(0,y0,0,y1,['#a9c8cf',0],['#6d8f99',.55],['#476670',1]));
  a.p([[x0+4,y0+4,1],[x0+(x1-x0)*.48,y0+4,1],[x0+(x1-x0)*.18,y1-4,1],[x0+4,y1-4,1]],'#ffffff','opacity=".18"');
  a.line(`M${x0} ${(y0+y1)/2}H${x1}M${(x0+x1)/2} ${y0}V${y1}`,'#efe6cf',5);
  a.p(rect(x0-12,y1+7,x1+12,y1+16),CREAM(y1+7,y1+16));};
win(265,335);win(565,635);win(865,935);

// 3. two tall arched doorways, x 220-560 and 620-960, from y=820 up to arches at y=510
const bay=(L,pole)=>{const R_=L+340,M=L+140,open=`M${L} 820V620A170 110 0 0 1 ${R_} 620V820Z`;
  // stone surround and keystone
  a.line(`M${L-6} 820V620A176 116 0 0 1 ${R_+6} 620V820`,'#f4ecd8',12);
  a.p([[L+160,500,1],[L+180,500,1],[L+184,528,1],[L+156,528,1]],CREAM(500,528));
  a.clip(open,()=>{
    // interior: base, pale tiled back wall, ceiling band, polished grey floor
    a.p(rect(L,500,R_,822),'#cfd6cf');
    a.p(rect(L,510,R_,700),a.lg(0,510,0,700,['#f2f5ee',0],['#dfe6dc',1]));
    a.courses(rect(L,552,R_,700),30,22,['#fbfdf9','#a4b4a8'],{op:.45});
    a.p(rect(L,510,R_,552),'#c9d1c7','opacity=".95"');
    a.p([[L,820,1],[R_,820,1],[R_-30,700,1],[L+30,700,1]],a.lg(0,700,0,820,['#aeb6b2',0],['#d9dfdb',.55],['#f2f5f1',1]));
    // yellow lines on the floor
    a.line(`M${L+18} 790H${R_-18}`,'#f2c230',6,.85);
    a.line(`M${L+16} 820L${L+46} 700`,'#f2c230',6,.85).line(`M${R_-16} 820L${R_-46} 700`,'#f2c230',6,.85);
    // a row of empty pegs on a rail
    let pd='';for(let x=L+16;x<R_-10;x+=28)pd+=`M${x} 636V652`;
    a.line(`M${L+10} 636H${R_-10}`,'#8d9790',5).line(pd,'#6f7873',4.5);
    // wall lamps
    for(const x of [L+42,R_-42]){a.soft(x,600,30,30,'#fff7d6',.85);a.p(rect(x-7,590,x+7,612),'#fff3cf');a.p(rect(x-10,584,x+10,591),'#8f9a92')}
    if(pole){
      // brass sliding pole from a round hole in the ceiling
      a.e(M,531,20,7,'#d9b462');a.e(M,531,13,4.5,'#2b2e2c');
      a.line(`M${M} 533V744`,'#b98d37',9).line(`M${M-3} 540V740`,'#f7dd8a',2.5,.8);
    } else {
      // two coiled hoses on the wall
      const coil=(x,y,r)=>{let d='';for(let k=0;k<5;k++){const rx=r*(1-k*.16),cy=y+k*4;d+=`M${(x-rx).toFixed(1)} ${cy}a${rx.toFixed(1)} ${(rx*.42).toFixed(1)} 0 1 0 ${(2*rx).toFixed(1)} 0a${rx.toFixed(1)} ${(rx*.42).toFixed(1)} 0 1 0 ${(-2*rx).toFixed(1)} 0`}a.line(d,'#b8352a',3.5,.95).line(d,'#f2b09a',1.2,.7)};
      coil(M-52,664,36);coil(M+64,668,28);
    }
  });
  // thin red folding doors opened outward, one at each side
  a.p(`M${L} 820V620L${L+16} 574V814Z`,'#b5402f');
  a.p(`M${L+4} 800V636L${L+12} 606V792Z`,'#cfe5e8','opacity=".75"');
  a.p(`M${R_} 820V620L${R_-16} 574V814Z`,'#b5402f');
  a.p(`M${R_-4} 800V636L${R_-12} 606V792Z`,'#cfe5e8','opacity=".75"');
};
bay(220,true);
bay(620,false);

// 5. front yard: pale concrete slabs in perspective, shadows, hopscotch of sunlight
a.land([[-10,820],[1210,820]],['#ede8d8','#d8d0b8','#bcb39a'],{blades:0,mottle:7,horizon:820,bottom:1122});
a.line('M0 862H1200M0 908H1200M0 966H1200M0 1036H1200','#b5ad94',2,.5);
{let sl='';for(let k=-4;k<=4;k++){const xb=600+k*170,x8=600+(xb-600)*260/640;sl+=`M${x8.toFixed(1)} 820L${xb} 1122`}a.line(sl,'#b5ad94',2,.5)}
a.soft(600,826,520,16,'#50503a',.32);
a.soft(1120,850,110,30,'#50503a',.2);
// worn paving in front of each door, cracks, weeds in the joints by the tower
a.soft(330,834,190,12,'#9b927c',.3);a.soft(860,834,190,12,'#9b927c',.3);
a.line('M410 900L430 930L418 958M870 1040L894 1058L880 1084M180 980L200 1000L186 1024','#9d957f',1.6,.55);
a.def('w',tuft(7,26));a.use('w',1008,846,1,'#7f9a4a');a.use('w',1024,842,.8,'#9fb35e');a.use('w',1000,1050,1.2,'#7f9a4a');
// two wide driveways from the doors, yellow edged
a.p([[250,820,1],[530,820,1],[580,1122,1],[150,1122,1]],a.lg(0,820,0,1122,['#efe9d6',0],['#d9d1b6',1]));
a.p([[650,820,1],[930,820,1],[1000,1122,1],[620,1122,1]],a.lg(0,820,0,1122,['#efe9d6',0],['#d9d1b6',1]));
a.line('M250 820L150 1122M530 820L580 1122M650 820L620 1122M930 820L1000 1122','#ecc23e',7,.9);
{const sq=(x,y,w,h)=>[[x-w/2,y-h/2,1],[x+w/2,y-h/2,1],[x+w/2+3,y+h/2,1],[x-w/2-3,y+h/2,1]];
 // hopscotch: one, two, one, two, in sun squares that grow nearer the viewer
 [[722,872,30,18],[700,918,34,22],[746,918,34,22],[722,966,40,26],[700,1018,46,30],[746,1018,46,30]].forEach(([x,y,w,h])=>a.p(sq(x,y,w,h),a.lg(0,y-h/2,0,y+h/2,['#fff9d8',0],['#fff1b0',1]),'opacity=".8"'));}
// the station's stone plinth and threshold, in front of the wall
a.p(rect(130,820,1070,832),a.lg(0,820,0,832,['#f6f0de',0],['#ddd3b8',1]));
a.line('M130 820H1070','#fbf7ea',2,.9);

// light and shade: sun upper left, so the right-hand edges sit in shade and the left lit
a.soft(190,420,150,220,'#fff1c8',.22);
a.soft(120,900,160,40,'#fff8dc',.25);
a.p(rect(1040,130,1090,820),a.lg(1040,0,1090,0,['#5a2418',0,0],['#5a2418',1,.3]));
a.line('M130 478H1070','#7a4a38',3,.3);

// 6. left: small lawn with a round clipped tree in a tub, and a red bench
a.p([[-10,846,1],[70,832],[150,840],[205,858],[212,900],[196,950],[168,996],[90,1006],[-10,1002,1]],a.lg(0,832,0,1006,['#bcd787',0],['#94bb69',1]));
const ball=C(110,862,42,10);
a.soft(112,956,62,10,'#3d4a2c',.45);
a.p([[70,906,1],[152,906,1],[146,952,1],[76,952,1]],a.lg(0,906,0,952,['#c98a64',0],['#a0603f',1]));
a.e(111,906,41,8,'#4a3828');
a.p(furry(S(ball),5,3,.25),a.rg(96,846,50,'#b7de86','#4d7f3e'));
a.fur(S(ball),45,-70,9,'#e7f7b6',2.2,.55,{jit:40,gap:8});
// red bench: backrest slats, seat planks, iron legs
a.soft(112,1008,86,9,'#2f3d22',.5);
a.p(rect(46,958,178,968),'#c24a36');
a.p(rect(46,972,178,980),'#b2402f');
a.line('M52 956V1004M172 956V1004','#3a3834',5);
a.p(rect(40,986,184,994),'#d35d46');
a.p(rect(40,994,184,1004),'#a33b2b');
a.line('M40 994H184','#7d2b20',1.5,.7);
a.line('M52 1004L48 1014M172 1004L176 1014','#3a3834',4);

// 6b. drain cover between the driveways, and a wet patch with a reflection
a.e(592,906,34,11,'#b8b5aa');a.e(592,906,28,8.5,'#4f5356');
a.line('M570 904H614M572 908H612','#8c8f90',2);
a.pool([[340,1010],[356,996],[390,990],[430,992],[468,996],[494,1006],[500,1016],[480,1026],[440,1032],[398,1030],[362,1024],[344,1017]],['#cfe6ea','#8fb4bc'],{bank:'#a39b86',reflect:[[420,64,26,'#c8604a'],[446,26,16,'#f3ead2']]});

// 6c. right: flower bed with a street lamp at x=1140, base y=960, 330 high
a.p([[975,905,1],[1115,905,1],[1115,960,1],[975,960,1]],'#d3ccb6');
a.p([[982,912,1],[1108,912,1],[1108,954,1],[982,954,1]],'#5f4d3b');
{const cols=['#f2a7b8','#f7e07a','#ffffff','#e98a5e','#c79de8'];for(let i=0;i<30;i++){const x=R(988,1102),y=R(918,950);a.e(x+R(-6,6),y+R(-3,3),6,3.2,'#7aa552',R(-30,30),.9);a.e(x,y,R(3,5.5),R(3,5.5),cols[i%cols.length])}}
a.soft(1152,958,60,10,'#3d4a2c',.45);
a.line('M1140 960V630','#2f4a3b',8).line('M1137 948V636','#5f7e6a',2,.7);
a.p([[1124,636,1],[1156,636,1],[1140,618,1]],'#2f4a3b');
a.p(rect(1131,638,1149,662),'#fff4cc');
a.soft(1140,650,34,34,'#fff8d8',.8);

// 7. bottom edge: kerb and a strip of road with a dashed centre line
a.p(rect(-10,1122,1210,1140),a.lg(0,1122,0,1140,['#f1ecdc',0],['#cfc8b2',1]));
a.land([[-10,1140],[1210,1140]],['#70757b','#555a60','#3d4247'],{blades:0,mottle:5,horizon:1100,bottom:1215});
a.line('M-10 1172H1210','#f3eedb',6,.9,'stroke-dasharray="46 34"');

// 8. yard detail: sun from the left, the station's shadow across the slabs, painted bay ends, a raised kerb, bollards and a second drain grate
// sunlit patch on the left slabs, and the station's shadow falling right and toward us (kept off the plinth, bench and flower bed)
a.soft(70,930,130,70,'#fff6d6',.35);
a.soft(250,880,90,30,'#fff6d6',.22);
a.p([[120,834],[1070,834],[985,862],[700,902],[360,914],[120,872]],a.lg(0,834,0,914,['#50503a',0,.19],['#50503a',.55,.1],['#50503a',1,0]));
// painted bay ends in white across the two driveways, near the kerb and a little further back
a.line('M150 1098H580M620 1098H1000','#f7f3e4',4,.85);
a.line('M186 1060H540M660 1060H986','#f7f3e4',3,.5);
// bollards: a row of four on the right, in front of the flower bed, with shade on their right side
const bollard=(x,y,r,h)=>{a.soft(x+r*.7,y,r*2.4,r*.55,'#3d3a2c',.4);a.p(rect(x-r,y-h,x+r,y),a.lg(x-r,0,x+r,0,['#f4efe0',0],['#d6cfb8',.6],['#8f8870',1]));a.e(x,y-h,r,r*.45,'#fbf7ea');a.line(`M${x-r} ${y-h*.45}H${x+r}`,'#c0352a',3,.8);};
bollard(1030,1088,7,26);bollard(1072,1094,8,28);bollard(1116,1100,9,30);bollard(1162,1106,10,32);
// second drain grate on the lower left slabs
a.e(70,1080,28,9,'#b8b5aa');a.e(70,1080,22,6.5,'#4f5356');a.line('M52 1079H88M54 1083H86','#8c8f90',1.8);
// raised kerb along the road: lit top edge, shaded face
a.p(rect(-10,1114,1210,1122),a.lg(0,1114,0,1122,['#fbf7ea',0],['#f1ecdc',1]));
a.p(rect(-10,1122,1210,1128),a.lg(0,1122,0,1128,['#cfc7ae',0],['#9d957f',1]));
a.line('M-10 1114H1210','#ffffff',1.5,.8);

module.exports=a;
