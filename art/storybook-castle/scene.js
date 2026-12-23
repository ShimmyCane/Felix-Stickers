const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);

// helper: a flower of five petals and a dark centre, at x,y, size k
const flower=(x,y,k,c)=>{let s='';for(let i=0;i<5;i++)s+=`<ellipse cx="0" cy="-5" rx="3.6" ry="5.2" transform="rotate(${i*72})"/>`;a.raw(`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(2)})" fill="${c}">${s}<circle r="2" fill="#2a2018"/></g>`)};

// a round tower or keep turret: x = middle, top = centre of its top face, base = bottom of the wall, rx = radius, roofH = height of the cone above top
const tower=(cx,top,rx,base,roofH,roofCol=['#6d8db5','#3f5f8f','#263f66'])=>{const ry=rx*.27;
  // body: lit left, shaded right
  const body=`M${(cx-rx).toFixed(1)} ${top}V${base}A${rx} ${ry.toFixed(2)} 0 0 0 ${(cx+rx).toFixed(1)} ${base}V${top}A${rx} ${ry.toFixed(2)} 0 0 0 ${(cx-rx).toFixed(1)} ${top}Z`;
  a.p(body,a.lg(cx-rx,0,cx+rx,0,['#efe6d4',0],['#d0c3aa',.55],['#8f8270',1]));
  a.clip(body,()=>{a.courses(S([[cx-rx,top,1],[cx+rx,top,1],[cx+rx,base,1],[cx-rx,base,1]]),rx*1.5,rx*.62,['#f7f0e2','#6e6150'],{kind:'stone'})});
  // top face and battlements following its front edge
  a.e(cx,top,rx,ry,'#e2d8c4');
  for(let x=cx-rx+5;x<=cx+rx-5;x+=12){const u=(x-cx)/rx,y=top+ry*Math.sqrt(Math.max(0,1-u*u));a.p(`M${(x-4.5).toFixed(1)} ${(y+2).toFixed(1)}V${(y-14).toFixed(1)}H${(x+4.5).toFixed(1)}V${(y+2).toFixed(1)}Z`,'#ece3d0')}
  // cone roof, a little wider than the tower
  const apex=top-roofH,rr=rx+6,roof=`M${(cx-rr).toFixed(1)} ${top}L${cx} ${apex}L${(cx+rr).toFixed(1)} ${top}A${rr} ${(ry+2).toFixed(2)} 0 0 1 ${(cx-rr).toFixed(1)} ${top}Z`;
  a.p(roof,a.lg(cx-rr,0,cx+rr,0,[roofCol[0],0],[roofCol[1],.6],[roofCol[2],1]));
  a.clip(roof,()=>{let d='';for(let y=apex+8;y<top+4;y+=9)d+=`M${cx-rr-30} ${y}H${cx+rr+30}`;a.line(d,'#1f3352',1.2,.4)});
  return body};

// ---- 1. Sky: soft blue-lilac at the top, warm cream at the horizon, low sun in the upper left, long lit clouds
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,600,['#9fb4dc',0],['#c6cfe6',.45],['#eee2dc',.8],['#fbeedb',1])}"/>`);
a.soft(170,160,360,260,'#fff6d8',.95);
a.cloud(300,300,400,46,{lit:'#fffaf2',shade:'#c4c0da'});
a.cloud(900,236,300,34,{lit:'#fff6ea',shade:'#c9c3d9'});
a.streak(640,150,980,22,'#fff3e6',.8);

// ---- 2. Far: blue hills in three layers, palest at the back
a.ridge(-20,1220,560,70,'#cfdcec',{peaks:6,rough:.4});
a.ridge(-20,1220,566,50,'#a9c0dc',{peaks:5,rough:.3});
a.ridge(-20,1220,574,30,'#7f9dc6',{peaks:4,rough:.2});

// ---- 2b. A river glinting in the far left
{const river=S([[-20,600,1],[60,588],[130,592],[200,584],[260,596],[262,610],[200,604],[130,610],[60,606],[-20,616,1]]);
 a.p(river,a.lg(0,584,0,616,['#e6f2f2',0],['#a9cfd8',.5],['#7fb0c2',1]));
 a.line('M20 600q30-6 60-2M130 602q30-5 60-2','#f7fbfb',1.5,.8);}

// ---- meadow: rich green, lightest at the horizon
a.p('M-20 560H1220V1220H-20Z',a.lg(0,560,0,1220,['#bcd58a',0],['#a2c46f',.3],['#84ab55',.65],['#5f8a3d',1]));

// ---- 3 (hill). Grassy rise from (120,760) up to the rocky top at y 560 between x 420 and 1010, down to the right edge at y 740
{const hill=S([[-20,760,1],[120,758],[250,700],[340,628],[420,574],[470,558],[620,554],[800,556],[960,562],[1040,598],[1110,668],[1200,742],[1220,760,1],[1220,800,1],[-20,800,1]]);
 a.p(hill,a.lg(0,554,0,800,['#d4e29a',0],['#b5cc7a',.5],['#94b35d',1]));a.line(hill,'#6f9446',2.5,.55);
 a.soft(700,600,380,28,'#3f5a2e',.35);
 // slopes in shade on the far side, sunlit crest under the castle, so the rise reads as a hill
 a.soft(1120,640,150,110,'#5f8a3d',.55).soft(210,700,220,70,'#5f8a3d',.5).soft(700,566,300,16,'#eef6bc',.7);}

// the rocky top of the hill, under the castle, so the wall stands on stone
a.p('M400 598C404 580 420 572 440 570L520 566L700 562L900 566L1000 574L1030 598L1030 614L400 614Z',a.lg(0,562,0,614,['#e2d6bd',0],['#bcae92',.6],['#8a7e66',1]));
a.clip('M400 598C404 580 420 572 440 570L520 566L700 562L900 566L1000 574L1030 598L1030 614L400 614Z',()=>{a.line('M410 590q120-8 260-4t320 2t110-6','#7d7058',1.4,.5).line('M470 604q90-5 180-2t240 3','#fbf3e0',1.2,.5)});

// grey outcrops on the slope and bushes on the hill
a.rock(392,640,66,46,{col:['#d9d4c6','#a8a291','#6f6b62'],moss:'#7d9048'});
a.rock(1062,636,60,42,{col:['#d9d4c6','#a8a291','#6f6b62'],moss:'#7d9048'});
a.rock(1130,700,44,28,{col:['#d9d4c6','#a8a291','#6f6b62'],moss:'#7d9048'});
const bush=(x,y,w,h,c)=>{const s=S([[x-w,y+h*.2],[x-w*.8,y-h*.4],[x-w*.3,y-h],[x+w*.3,y-h*.95],[x+w*.85,y-h*.35],[x+w,y+h*.2],[x,y+h*.4]]);a.p(furry(s,8,5,.3),a.lg(x-w,y-h,x+w,y+h*.4,[mix(c,'#f2f6b0',.35),0],[c,.6],[mix(c,'#2f4a22',.3),1]));a.fur(s,30,-90,8,'#cfe39a',2,.7,{jit:40,gap:7})};
bush(330,626,44,26,'#8fb05a');bush(1010,630,38,24,'#9dbb66');bush(1160,712,36,22,'#8fb05a');

// ---- 3. Castle. Keep first (behind the wall): x 610-800, y 230-470
a.soft(705,470,120,20,'#3f5a2e',.4);
a.p('M610 230H800V470H610Z',a.lg(610,0,800,0,['#ece2cf',0],['#cdbfa6',.6],['#9d9080',1]));
a.clip('M610 230H800V470H610Z',()=>{a.courses(S([[610,230,1],[800,230,1],[800,470,1],[610,470,1]]),66,27,['#f7f0e2','#6e6150'],{kind:'stone'})});
// keep battlements along its top
for(let x=612;x<790;x+=32)a.p(`M${x} 230V212H${x+18}V230Z`,'#e3d8c4');
// four arched windows
const win=(x,y)=>{a.p(`M${x-7} ${y+24}V${y+7}A7 7 0 0 1 ${x+7} ${y+7}V${y+24}Z`,'#2b3440');a.line(`M${x} ${y+4}V${y+20}`,'#8fa2b8',1.2,.6)};
win(665,290);win(745,290);win(665,370);win(745,370);
// keep corner turrets
tower(612,236,14,470,44);
tower(798,236,14,470,44);
// flagpole on top of the keep with a long red pennon
a.line('M705 226V92','#4a3f33',3);
a.e(705,90,4,4,'#d8b35a');
a.p(S([[707,98,1],[752,90],[806,100],[866,116,1],[812,124],[772,120],[738,130],[707,134,1]]),a.lg(707,0,866,0,['#d8483a',0],['#a92a24',1]));

// curtain wall x 430-1000, y 460-590, merlons 22 wide, gaps 16, 20 high
a.p('M430 460H1000V590H430Z',a.lg(430,0,1000,0,['#ece2cf',0],['#d2c4aa',.5],['#a59a84',1]));
a.clip('M430 460H1000V590H430Z',()=>{a.courses(S([[430,460,1],[1000,460,1],[1000,590,1],[430,590,1]]),64,26,['#f7f0e2','#6e6150'],{kind:'stone'})});
for(let x=430;x+22<=1000;x+=38)a.p(`M${x} 460V440H${x+22}V460Z`,'#e6dcc8');
// ivy on the right part of the wall, hanging from the top
a.def('iv',leaves(30,16,24,7));
for(let i=0;i<26;i++){const x=868+R(0,130),y=462+Math.pow(R(),1.6)*110;a.use('iv',x,y,R(.5,.8),i%2?'#5b8542':'#79a24f',{rot:R(0,360),op:.95})}
// a little moss at the foot of the wall
a.p(furry(S([[430,580,1],[520,578],[640,586],[760,578],[880,584],[1000,578],[1000,600,1],[430,600,1]]),9,4,.3),'#7d9a4a','opacity=".85"');

// left round tower x 400-490 (lit left, shaded right), two arrow slits
tower(445,352,45,596,120);
a.p('M437 412h5v28h-5Z','#2e2820');a.p('M455 470h5v26h-5Z','#2e2820');
// right round tower x 940-1035
tower(987,330,47,610,120);
a.p('M980 396h5v28h-5Z','#2e2820');a.p('M997 452h5v26h-5Z','#2e2820');

// gatehouse in front of the wall: x 640-770, y 412-610, two slim round turrets and an arched gateway 60 wide
a.p('M655 412H755V610H655Z',a.lg(655,0,755,0,['#efe6d4',0],['#d0c3aa',.55],['#8f8270',1]));
a.clip('M655 412H755V610H655Z',()=>{a.courses(S([[655,412,1],[755,412,1],[755,610,1],[655,610,1]]),52,22,['#f7f0e2','#6e6150'],{kind:'stone'})});
for(let x=657;x<750;x+=20)a.p(`M${x} 412V396H${x+11}V412Z`,'#e6dcc8');
tower(648,404,12,610,40);
tower(762,404,12,610,40);
// the gateway: dark inside, raised iron portcullis in the top half
const gate='M675 610V552A30 30 0 0 1 735 552V610Z';
a.p(gate,a.lg(0,522,0,610,['#4a3e36',0],['#1e1816',1]));
a.clip(gate,()=>{let d='';for(const x of[680,690,699,708,717,726,733])d+=`M${x} 522V566`;d+='M672 534H738M672 550H738';a.line(d,'#7a7875',2.2,.9)});

// ---- 4. Moat: a curved band x 260-1150, y 690-770, reflecting the towers
a.pool([[250,704],[400,694],[560,690],[700,692],[860,690],[1010,686],[1150,692],[1150,770],[1000,774],[860,772],[700,776],[560,774],[400,772],[250,762]],['#b9d2d6','#8fb6bd','#5f8f98'],{bank:'#7f8a5a',reflect:[[445,70,70,'#c9c2b0'],[987,80,90,'#c9c2b0'],[705,60,80,'#b9b29e']]});

// broken reflections of the towers and gatehouse in the moat, pale and vertical
{let d='';for(const[x,w]of[[445,46],[987,50],[705,40]])for(let i=0;i<6;i++){const y=700+i*11,l=5+(i%2)*8,ox=(i%3-1)*6;d+=`M${x+ox-w/2+6} ${y}h${w-12-(i%2)*10}`}a.line(d,'#e9e2cc',3,.55);}

// ---- 5. Road: from the gate across the bridge to (600,1210), pale earth with wheel ruts
const road=[[700,700],[690,775],[640,860],[720,980],[600,1210]];
a.way([[705,606],[700,700]],560,330,'#e6d4a6',{verge:'#b39c6c'});
const rd=a.way(road,560,330,'#e6d4a6',{verge:'#b39c6c',grit:['#b59d6e','#f6eacb'],count:40});
{const cx=y=>{for(let i=0;i<road.length-1;i++){const p=road[i],q=road[i+1];if(y>=p[1]&&y<=q[1])return p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1])}return road[road.length-1][0]};
 const wid=y=>330*Math.pow((y-560)/640,.9);
 const L=[],Rr=[];for(let y=800;y<=1210;y+=25){L.push([cx(y)-.22*wid(y),y]);Rr.push([cx(y)+.22*wid(y),y])}
 a.line(S(L,false),'#a58b5d',4,.5);a.line(S(Rr,false),'#a58b5d',4,.5);}

// wooden drawbridge across the moat x 640-730, planks and two chains
a.boards([[642,612],[728,612],[746,776],[626,776]],9,['#b08a58','#9a7448','#5e4426'],{dir:'across'});
// two iron chains, drawn as links, from the gatehouse down to the bridge ends
for(const[[x0,y0],[x1,y1]]of[[[668,470],[646,612]],[[742,470],[726,612]]])for(let i=0;i<14;i++){const t=i/13,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;a.raw(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="2.6" ry="4" fill="none" stroke="#6b6a68" stroke-width="1.4" transform="rotate(${Math.round((x1-x0)*4)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`)}

// ---- 6. Meadow: long shadows to the right; an oak; a mossy ruined wall; a signpost
a.soft(860,790,300,36,'#3d6330',.35).soft(760,920,300,50,'#3d6330',.3);
a.tree(1090,900,360,['#4f7d35','#78a24a','#a8c96a','#d7e48f'],{bark:['#a58d6a','#7c6a4f','#4f4032']});

// mossy ruined wall, lower left x 0-300, y 960-1090, flat top
a.p('M-20 968H80L92 950H150L160 962H300V1090H-20Z',a.lg(0,950,0,1090,['#e6dcc6',0],['#b7ab90',.6],['#7d725f',1]));
a.clip('M-20 968H80L92 950H150L160 962H300V1090H-20Z',()=>{a.courses(S([[-20,968,1],[300,968,1],[300,1090,1],[-20,1090,1]]),72,30,['#f2ead8','#5e5443'],{kind:'stone'})});
{const moss=S([[-24,962],[80,956],[92,946],[150,944],[162,956],[300,958],[306,972],[160,970],[80,966],[-24,974]]);a.p(furry(moss,8,5,.25),'#7fa04c');a.fur(moss,40,-90,8,'#cfe49a',2,.8,{jit:40,gap:8})}

// wooden signpost at (850,1000) with two blank arms
a.soft(858,1004,46,8,'#2f4a22',.5);
a.p('M846 904H856V1004H846Z',a.lg(846,0,856,0,['#c9a878',0],['#8a6b45',1]));
a.p('M856 900H914L926 912L914 924H856Z',a.lg(0,900,0,924,['#d2b088',0],['#9a7a50',1]));
a.p('M846 928H790L778 940L790 952H846Z',a.lg(0,928,0,952,['#d2b088',0],['#9a7a50',1]));
a.line('M848 912H914M848 940H790','#6a5234',1.2,.5);

// ---- 7. Flowers: poppies and cornflowers in clusters, kept off the keep-open grass and the lower right
const avoidFlowers=[[240,820,530,960],[700,1000,1200,1200],[776,890,930,1010],[960,540,1200,910],[-20,940,310,1100],[250,680,1160,790],[400,200,1040,620],rd];
a.scatter(30,560,avoidFlowers,(x,y,k,i)=>flower(x,y,(0.9+k*0.9),i%3?'#d2452f':'#4d78c6'));

// ---- grass tufts on the ground, same avoidance
a.def('tf',tuft(13,60));
a.scatter(34,560,avoidFlowers,(x,y,k,i)=>a.use('tf',x,y,k*1.1,['#7f9f4e','#97b75e','#6c8f42'][i%3],{flip:i%2}));
module.exports=a;
