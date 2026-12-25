const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);

// Shared shapes for the ground and the objects, so the scatter below can keep clear of them
const runway=S([[500,570,1],[540,570,1],[760,1200,1],[150,1200,1]]);
const hangarBox=[790,440,1190,760];
const fenceBox=[955,995,1205,1135];
const hutBox=[96,540,276,706];

// ---- 1. Sky: clear blue at the top to pale cream-blue at the horizon (y 560)
a.raw(`<rect width="1200" height="560" fill="${a.lg(0,0,0,560,['#6fb0e2',0],['#a6d2ec',.5],['#d4eaf2',.85],['#eef4ec',1])}"/>`);
// sun upper left: warm glow, light falls from there
a.soft(170,150,300,220,'#fff8de',1);
a.soft(170,150,120,100,'#fffdf0',.9);
// five cumulus clouds: flat bases, rounded lit tops. Largest first, then smaller and flatter toward the horizon
a.cloud(820,250,340,110,{lit:'#ffffff',shade:'#c3d6e4',op:.96});
a.cloud(330,300,230,78,{lit:'#ffffff',shade:'#c8d9e4',op:.94});
a.cloud(1110,396,190,46,{lit:'#fbfdfb',shade:'#c9d8e0',op:.9});
a.cloud(520,414,150,34,{lit:'#fdfefd',shade:'#d0dde4',op:.85});
a.cloud(96,440,130,26,{lit:'#fdfefd',shade:'#d4e0e4',op:.8});

// ---- 2. Far: three layers of patchwork hills, 40 to 90 high, palest at the back. Hedges as dark thin lines
a.ridge(-20,1220,560,88,'#c4dcd0',{peaks:7,rough:0});
a.line('M-20 540Q180 524 360 540T700 534T1000 542T1220 532','#4f7a62',3.2,.7);
a.line('M-20 512Q240 500 470 514T930 506T1220 518','#5f8c70',2.6,.55);
a.ridge(-20,1220,556,62,'#a9cbb8',{peaks:5,rough:0.2});
a.line('M-20 536Q260 524 520 538T1000 530T1220 540','#43705a',3,.7);
a.ridge(-20,1220,553,42,'#93bca6',{peaks:4,rough:0.3});
a.line('M-20 546Q300 538 600 548T1220 544','#3b6b52',3.4,.7);
// far trees along the hill line, small and misty
a.farTrees(-20,1220,556,34,'#9cc3ab',.7);
a.farTrees(-20,1220,552,22,'#8fb9a0',.6);

// ---- 3. Ground: mown airfield, pale at the horizon to rich green at the bottom
// four rolls of mown ground, far to near, each lit from the upper left
a.land([[-20,562],[260,556],[560,566],[860,558],[1220,562]],['#eef7cc','#d6eba0','#bcdc84'],{blades:30,mottle:5,horizon:560,bottom:700,fringe:4,step:12});
a.land([[-20,640],[200,630],[480,646],[760,634],[1000,644],[1220,632]],['#e2f1b0','#c3e086','#a6cf6c'],{blades:60,mottle:7,horizon:560,bottom:880,fringe:6,step:12});
a.land([[-20,840],[220,822],[520,846],[820,828],[1220,842]],['#d2e994','#b0d46f','#8fbc55'],{blades:90,mottle:8,horizon:560,bottom:1040,fringe:8,step:11});
a.land([[-20,1000],[300,988],[640,1010],[960,992],[1220,1004]],['#bfe07c','#97c255','#6ea23e'],{blades:110,mottle:9,horizon:560,bottom:1200,fringe:10,step:11});
// soft light across the near field from the sun side
a.soft(200,640,520,120,'#fffbe0',.5);
// mowing stripes in perspective, all running to the point (520,560). Alternate light and dark
for(let i=0;i<14;i++){const bx=-420+i*125,c=i%2?'#8ab85e':'#d9ecaa',o=i%2?.12:.2;a.p(`M520 560L${bx} 1200L${bx+125} 1200Z`,c,`opacity="${o}"`)}
// wash the far stripes back towards the haze so they fade with distance
a.raw(`<rect y="560" width="1200" height="120" fill="${a.lg(0,560,0,680,['#eef6d0',0,.55],['#eef6d0',1,0])}"/>`);

// ---- 4. Grass runway: paler strip from (500-540, 570) widening to (150-760, 1200), with white marker boards
a.p(runway,a.lg(0,570,0,1200,['#eef7cb',0],['#dcefaa',.5],['#cbe394',1]),'opacity=".95"');
a.soft(330,980,260,60,'#f6fbe0',.35);
// worn grass on the strip: short strokes, two tyre tracks running back to the vanishing point, a trodden patch near the bottom
a.clip(runway,()=>{
 a.fur(runway,170,82,12,'#b5d686',1.1,.35,{jit:40,gap:8});
 a.line('M514 574L318 1200','#9cc46a',9,.22).line('M528 574L636 1200','#9cc46a',9,.22);
 a.soft(600,1100,150,40,'#8fbc55',.3);
 a.soft(300,760,160,30,'#fffbe0',.35);
});
// marker boards on both edges, every so often, larger near
{let d='';for(const t of[.1,.27,.46,.66,.85]){const k=.6+1.7*t,yy=570+630*t,xl=500-350*t-10*k,xr=540+220*t+10*k;
 a.soft(xl+2*k,yy+4*k,6*k,3*k,'#3d6b33',.5);a.soft(xr+2*k,yy+4*k,6*k,3*k,'#3d6b33',.5);
 a.raw(`<rect x="${(xl-3*k).toFixed(1)}" y="${(yy-12*k).toFixed(1)}" width="${(6*k).toFixed(1)}" height="${(12*k).toFixed(1)}" fill="#fbfbf6" stroke="#b9b8a8" stroke-width="${(.8*k).toFixed(2)}"/>`);
 a.raw(`<rect x="${(xr-3*k).toFixed(1)}" y="${(yy-12*k).toFixed(1)}" width="${(6*k).toFixed(1)}" height="${(12*k).toFixed(1)}" fill="#fbfbf6" stroke="#b9b8a8" stroke-width="${(.8*k).toFixed(2)}"/>`);}}

// ---- 5. Hangar, right, standing on y=760: x 800-1180. Curved roof, cream boarded front, door opening x 850-1120, y 580-760
// ground shadow and base
a.soft(985,768,240,30,'#3f5c36',.6);
a.raw(`<rect x="788" y="754" width="404" height="8" fill="#8f9a7e"/>`);
// roof band between the outer arc (790,560 over 985,440 to 1190,560) and an inner arc
const roofD='M790 560Q980 320 1190 560L1174 560Q980 366 806 560Z';
a.p(roofD,a.lg(0,320,0,560,['#fbfdf7',0],['#e6ede2',.5],['#aab6a6',1]));
// corrugation: thin parallel arcs running across the roof
for(const f of[.15,.3,.45,.6,.75,.9]){const x0=790+16*f,x1=1190-16*f,yc=320+46*f;a.line(`M${x0.toFixed(1)} 560Q980 ${yc.toFixed(1)} ${x1.toFixed(1)} 560`,'#6f7e70',2.4,.7)}
// cream boarded front wall under the roof
const wallD='M806 560Q980 366 1174 560L1190 560L1190 760L790 760L790 560Z';
a.p(wallD,a.lg(0,560,0,760,['#f8f2df',0],['#efe5c8',.6],['#d9ccaa',1]));
a.clip(wallD,()=>{let d='';for(let dy=18;dy<200;dy+=20)d+=`M780 ${560+dy}Q980 ${366+dy} 1200 ${560+dy}`;a.line(d,'#b5a47c',1.5,.5);
 // panel seams, one soft light on the sun side (left) and one soft shade on the far right, a scuffed kick-plate at the foot
 let p='';for(let x=840;x<1190;x+=50)p+=`M${x} 570L${x} 760`;a.line(p,'#c2b48e',1.6,.5);
 a.soft(806,660,50,120,'#fffdf2',.7);
 a.soft(1178,680,70,140,'#7a6a4a',.35);
 a.p('M790 728L1190 728L1190 760L790 760Z','#c2b48a','opacity=".45"');
 a.soft(900,758,200,8,'#5e5234',.4);
 a.line('M822 700L836 740M1012 712L1026 744M1140 690L1150 722','#9c8a62',2,.5)});
// curved wall: a lit left side and a shaded right side, and the roof's shade lying on the wall below its arc
a.clip(wallD,()=>{
 a.p(wallD,a.lg(790,0,1190,0,['#fffdf2',0,.4],['#fffdf2',.35,0],['#6f6248',1,.35]));
 a.line('M780 560Q980 366 1200 560','#5f5438',30,.1);
 a.line('M780 560Q980 366 1200 560','#5f5438',14,.14);
});
// sliding-door track on the wall above the opening: a dark rail, lit on top, with a shadow under it
a.raw('<rect x="828" y="570" width="312" height="5" fill="#6d7470"/>');
a.line('M828 570.5L1140 570.5','#dfe3da',1,.8);
a.soft(985,580,160,5,'#3f4a3a',.35);
// small sign plate on the wall above the door: dark green, cream lettering, lit from the upper left
a.soft(986,530,70,6,'#55604f',.35);
a.raw('<rect x="936" y="500" width="100" height="24" rx="2" fill="#2f5a48"/>');
a.raw('<rect x="940" y="504" width="92" height="16" fill="none" stroke="#e9e3c9" stroke-width="1.2" opacity=".8"/>');
a.line('M950 512L1012 512M950 518L1000 518','#f4f1e6',2.2,.9);
a.raw('<circle cx="944" cy="512" r="1.4" fill="#d9d2b4"/><circle cx="1020" cy="512" r="1.4" fill="#d9d2b4"/>');
a.soft(950,505,40,8,'#ffffff',.3);
// roof: a soft shade under the eave and a soft light on the crown
a.clip(roofD,()=>{a.soft(985,566,220,20,'#55604f',.4);a.soft(930,380,130,34,'#ffffff',.55)});
// concrete kerb along the foot of the hangar, with its own shadow line
a.p('M762 758L1200 758L1200 790L752 796Z',a.lg(0,758,0,796,['#e8e4d2',0],['#cbc7b1',1]),'opacity=".9"');
a.line('M752 758L1200 758','#7c7a68',1.6,.6);
// door opening, dark warm brown inside, clipped to the opening
const openD='M850 580L1120 580L1120 760L850 760Z';
a.p(openD,a.lg(0,580,0,760,['#5b3e29',0],['#33220f',.7],['#22160b',1]));
a.clip(openD,()=>{
 // workbench against the back wall
 a.raw('<rect x="940" y="684" width="110" height="10" fill="#9c7650"/>');
 a.raw('<rect x="946" y="694" width="5" height="66" fill="#6e5036"/><rect x="1038" y="694" width="5" height="66" fill="#6e5036"/>');
 a.raw('<rect x="958" y="650" width="26" height="34" fill="#4a3424"/>');
 // ladder leaning at the right
 a.line('M1094 600L1112 760','#8c6b48',4,.9).line('M1110 600L1128 760','#8c6b48',4,.9);
 let r1='';for(let y=628;y<760;y+=18)r1+=`M1098 ${y}L1116 ${y-4}`;a.line(r1,'#a88660',2.5,.9);
 // hanging lamp from the roof
 a.line('M985 580L985 612','#2a1d12',2,.9);
 a.soft(985,640,60,46,'#ffd27a',.75);
 a.raw('<ellipse cx="985" cy="616" rx="10" ry="6" fill="#ffe7a0"/>');
});
// sliding door, half open at the left: a cream leaf across the left part of the opening, with cross bracing
a.raw('<rect x="850" y="580" width="126" height="180" fill="#f3ead2"/>');
a.raw('<rect x="850" y="578" width="126" height="6" fill="#d8ccaa"/>');
a.line('M850 580L976 760M976 580L850 760','#8c7c5e',4,.75);
a.line('M850 668L976 668','#a89a78',2,.6);

// ---- 6. Small control hut on the left, base y=700: x 110-260, white boards, 90 high, pitched roof, windows on the upper half, balcony rail, short outside stair
a.soft(185,708,130,18,'#3f5c36',.6);
a.raw('<rect x="110" y="610" width="150" height="90" fill="#fbfaf4"/>');
a.clip('M110 610L260 610L260 700L110 700Z',()=>{let d='';for(let y=618;y<700;y+=9)d+=`M110 ${y}L260 ${y}`;a.line(d,'#c4bfab',1.2,.6);
 // shade under the eave, and a soft light on the sun side (left) of the wall
 a.soft(185,616,90,10,'#6d5a48',.35);a.soft(118,660,22,50,'#fffdf4',.6)});
// pitched roof with an overhang, two planes
a.p('M96 616L185 538L185 616Z','#b0644b');
a.p('M185 538L274 616L185 616Z','#7d3f2f');
a.raw('<rect x="96" y="612" width="178" height="6" fill="#5d4b3e"/>');
// windows on the upper half
for(const wx of[126,210]){a.raw(`<rect x="${wx-2}" y="620" width="38" height="30" fill="#ffffff"/>`);a.raw(`<rect x="${wx}" y="622" width="34" height="26" fill="${a.lg(0,622,0,648,['#b7d7e0',0],['#4f7f90',1])}"/>`);a.line(`M${wx+17} 622L${wx+17} 648`,'#ffffff',2,.9)}
// door and a small balcony rail in front of it
a.raw('<rect x="172" y="650" width="26" height="50" fill="#8a6a4f"/>');
a.raw('<rect x="163" y="698" width="44" height="5" fill="#cfc7b0"/>');
a.line('M164 684L212 684','#e8e4d6',2.5,.95);
a.line('M164 684L164 698M212 684L212 698','#e8e4d6',2.5,.95);
// short outside stair on the right side: two blocks
a.raw('<rect x="262" y="694" width="40" height="6" fill="#d9d2bd"/>');
a.raw('<rect x="268" y="688" width="34" height="6" fill="#cfc7b0"/>');
a.raw('<rect x="274" y="682" width="28" height="6" fill="#bdb59c"/>');
a.line('M300 694L300 660','#f4f1e6',3,.95).line('M300 660L318 660','#f4f1e6',3,.95).line('M300 678L316 678','#f4f1e6',2,.9);

// ---- 7. Windsock: pole at x=380, from y=720 up to 470, orange and white striped sock blowing right, a tapering tube with an open ring mouth
a.soft(380,724,40,8,'#3f5c36',.5);
a.raw('<rect x="378" y="470" width="4" height="250" fill="#8e9694"/>');
a.line('M380 720L380 470','#a8aeac',1.5,.8);
const sock=S([[380,462,1],[430,454],[472,446,1],[474,492,1],[430,484],[380,478,1]]);
a.p(sock,a.lg(380,0,474,0,['#ffffff',0],['#f2f0ea',.6],['#d9d5ca',1]));
a.clip(sock,()=>{a.p('M392 440L414 440L414 500L392 500Z','#ee6a1f','opacity=".95"');a.p('M436 440L456 440L456 500L436 500Z','#ee6a1f','opacity=".95"');a.soft(430,458,40,8,'#ffffff',.5);a.soft(440,478,30,6,'#a54b12',.35)});
a.raw('<ellipse cx="474" cy="469" rx="5" ry="23" fill="#f4f1e6" stroke="#9c9a8c" stroke-width="2"/>');

// ---- 8. Foreground: longer grass, clover, daisies and buttercups along the bottom edge. A wooden post-and-rail fence end at lower right. Two fuel drums beside the hangar
a.def('tf',tuft(15,80));
a.def('tg',tuft(13,110));
// a fuel drum each side of the hangar corner
const drum=(x,y,w,h,c)=>{a.soft(x+w/2,y+h+2,w*.8,6,'#2e4a2c',.55);a.raw(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${a.lg(x,0,x+w,0,[c,0],[c,.4],['#5e1d14',1])}"/>`);a.raw(`<ellipse cx="${x+w/2}" cy="${y}" rx="${w/2}" ry="${(w*.22).toFixed(1)}" fill="#d9a489"/>`);a.raw(`<rect x="${x}" y="${(y+h*.35).toFixed(1)}" width="${w}" height="2.5" fill="#3a1610" opacity=".55"/><rect x="${x}" y="${(y+h*.7).toFixed(1)}" width="${w}" height="2.5" fill="#3a1610" opacity=".55"/>`)};
drum(728,716,22,44,'#c4493a');
drum(754,730,24,46,'#b43f2f');
// sun-side glint on each drum
a.soft(731,738,3,26,'#ffd8c4',.7);a.soft(758,752,3,28,'#ffd8c4',.6);
// wooden post-and-rail fence end at lower right, x 960-1200, y 1000-1130
a.soft(1080,1134,240,14,'#3e5a2e',.6);
a.raw('<rect x="960" y="1024" width="240" height="12" fill="#b08858"/><rect x="960" y="1076" width="240" height="12" fill="#a07a50"/>');
a.line('M960 1030L1200 1030','#e2c49a',2,.6).line('M960 1082L1200 1082','#e2c49a',2,.6);
for(const px of[962,1060,1158]){a.raw(`<rect x="${px}" y="1000" width="14" height="130" fill="${a.lg(px,0,px+14,0,['#d4af80',0],['#a57b4f',.6],['#6f4f30',1])}"/>`);a.line(`M${px+3} 1006L${px+3} 1126`,'#6f4f30',1.2,.5)}
// near grass, taller tufts along the lower edge (left side kept open)
for(let x=-20;x<1230;x+=58){const y=1206+R(-6,6),k=1.2+R(0,.8);a.use('tg',x+R(-8,8),y,k,['#4f8a34','#6a9e40','#7fb24c'][Math.floor(R(0,3))])}
for(let x=-10;x<1230;x+=40){if(x<420&&x>-20)continue;a.use('tf',x+R(-6,6),1180+R(0,20),.9+R(0,.5),['#5d9440','#78ae4f'][Math.floor(R(0,2))])}
// clover, daisies and buttercups scattered in the near grass, kept off the fence, runway and open lower left
a.scatter(70,985,[fenceBox,runway,[-20,880,420,1220]],(x,y,k,i)=>{
 const t=i%3;
 if(t===0){const q=3.2*k+1;let d='';for(const[dx,dy]of[[0,0],[q*.9,-q*.4],[-q*.9,-q*.4]])a.raw(`<circle cx="${(x+dx).toFixed(1)}" cy="${(y+dy-q*.5).toFixed(1)}" r="${q.toFixed(1)}" fill="#3f8a3a" opacity=".85"/>`)}
 else if(t===1){const q=3.5*k+1.2;a.raw(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${q.toFixed(1)}" fill="#fbfbf3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(q*.42).toFixed(1)}" fill="#f2c332"/>`)}
 else{const q=3*k+1;a.raw(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${q.toFixed(1)}" fill="#f5d33e"/>`)}
},{near:.5});

// ---- Mid field: small grass tufts and a few light tufts in the mowing, kept off the hangar, hut and runway
a.scatter(40,600,[runway,hangarBox,hutBox,[700,700,800,770]],(x,y,k,i)=>a.use('tf',x,y,k*.55,i%2?'#8fbc5c':'#a6cb6e'));

module.exports=a;
