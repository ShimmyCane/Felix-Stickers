const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
const r=v=>Math.round(v);
const ST='stroke-linecap="round" stroke-linejoin="round"';

// 1. Sky: turquoise at the top, cream through the middle, apricot at the horizon
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,600,['#36aab5',0],['#9bd6d0',.45],['#f6f1d8',.78],['#f6c49a',1])}"/>`);
a.soft(120,560,300,170,'#fff4d2',.55);
// three thin wispy clouds
a.streak(300,170,440,14,'#ffffff',.75).streak(860,110,360,11,'#fff9ec',.65).streak(700,300,300,9,'#fff3e4',.55);

// 2. Far: pale lilac mountain range, 60 high, behind the buttes
a.ridge(-20,1220,600,60,'#c9b7d8',{peaks:6,rough:1});

// 2a. Butte left: x 120-420, flat top at y 400. Left face orange, right face mauve, banded layers
const bandRock=(s,x0,x1,top,bot)=>{
  a.p(s,a.lg(x0,0,x1,0,['#ea8c4e',0],['#eba26c',.42],['#c27f86',.6],['#9a6b9c',1]));
  a.clip(s,()=>{let d='',e='';for(let y=top+8,i=0;y<bot;i++,y+=R(12,20)){const t=`M${x0-20} ${r(y)}Q${r((x0+x1)/2)} ${r(y+R(-6,6))} ${x1+20} ${r(y+R(-5,5))}`;i%2?d+=t:e+=t}a.line(d,'#fbe0b8',3,.5).line(e,'#6d4a72',3,.4)});
};
const bA=S([[112,600,1],[116,520],[120,440],[124,404,1],[270,398],[414,404,1],[420,440],[416,478],[434,508],[466,538],[498,568],[532,600,1]]);
bandRock(bA,112,496,404,600);
// rubble skirt at the foot of the butte
[[132,598,26,14],[178,600,34,18],[236,598,22,12],[300,600,30,16],[372,599,26,14],[440,600,24,12],[462,590,26,15],[500,596,22,13],[526,600,18,10]].forEach(([x,b,w,h])=>a.rock(x,b,w,h,{col:['#f0b48a','#d98c64','#9c6a7a']}));

// 2b. Thin spire: x 466-552, top y 440
const bB=S([[466,600,1],[482,540],[492,490],[500,452],[506,440,1],[514,452],[522,490],[534,540],[552,600,1]]);
bandRock(bB,466,552,440,600);
a.soft(470,604,120,12,'#6e5590',.4);

// 5. Three far saguaros, hazy, drawn before the ground so their feet sit at the horizon
const sag=(x,b,h,c,o)=>{const w=h*.15,t=b-h;
  a.p(S([[x-w/2,b,1],[x-w/2,b-h*.5],[x-w*.5,t+w*.6],[x,t],[x+w*.5,t+w*.6],[x+w/2,b-h*.5],[x+w/2,b,1]]),c,`opacity="${o}"`);
  a.line(`M${r(x-w*.4)} ${r(b-h*.42)}L${r(x-w*1.5)} ${r(b-h*.42)}L${r(x-w*1.5)} ${r(b-h*.74)}`,c,w*.4,o,ST);
  a.line(`M${r(x+w*.4)} ${r(b-h*.58)}L${r(x+w*1.4)} ${r(b-h*.58)}L${r(x+w*1.4)} ${r(b-h*.86)}`,c,w*.36,o,ST);
};
sag(640,604,60,'#aebfa0',.75);
sag(352,604,84,'#a9b6a6',.7);
sag(1140,606,120,'#9fb59a',.8);

// 3. Ground: rose-sand far, warm ochre near
const gnd=S([[-20,600,1],[300,597],[640,601],[1000,597],[1220,600,1],[1220,1220,1],[-20,1220,1]]);
a.p(gnd,a.lg(0,600,0,1220,['#e2a592',0],['#e4a878',.3],['#d4975a',.62],['#bf7c44',1]));
a.soft(260,700,300,34,'#f8e0b4',.55).soft(830,770,330,40,'#f3cfa0',.45).soft(1020,930,300,60,'#7a5a86',.2).soft(250,1120,320,60,'#ffe6b8',.35).soft(-20,700,220,160,'#fff2c8',.4);
// ripples and low swells
{let lit='',shd='';for(let y=640;y<1200;y+=R(26,44)+(y-600)*.04){for(let x=-20;x<1220;x+=R(200,380)){const w=R(60,140)*(.6+(y-600)/600),q=R(-6,6);lit+=`M${r(x)} ${r(y)}q${r(w/2)} ${r(-4+q)} ${r(w)} ${r(q/2)}`;shd+=`M${r(x+R(-30,30))} ${r(y+4)}q${r(w/2)} ${r(4)} ${r(w*.8)} ${r(q/2)}`}}a.line(lit,'#f5dcb4',3,.3).line(shd,'#a86a3c',2.5,.2)}
// long violet shadows fall to the right of the tall things
a.p(S([[918,956],[1040,964],[1100,976],[1010,980],[920,972]]),'#6e5590','opacity=".22"');
a.soft(246,834,74,6,'#6e5590',.22,-4);
a.soft(1000,968,110,10,'#6e5590',.3);

// dry wash winding from (640,604) to the bottom edge; pale sand with pebbles
a.way([[640,604],[626,640],[598,690],[566,760],[548,820],[500,900],[470,980],[446,1060],[420,1206]],600,170,'#f3e3c6',{verge:'#d8b48a',grit:['#b48d6a','#fff6e6']});

// 4. Giant saguaro at base (880,960), 620 high, trunk 84 wide, rounded top
// arms first; the trunk covers their roots
a.line('M842 640L750 640L750 482','#7aa35a',50,1,ST);
a.line('M842 656L756 656L756 490','#466f3f',14,.5,ST);
a.line('M836 626L752 626L752 492','#c4df92',9,.5,ST);
a.line('M920 560L1010 560L1010 402','#7aa35a',46,1,ST);
a.line('M920 574L1014 574L1014 410','#466f3f',12,.5,ST);
a.line('M918 548L1004 548L1004 414','#c4df92',8,.5,ST);
// arm ribs and spine dots, so the arms read as the same plant as the trunk
a.line('M760 500L760 630M790 500L790 630M740 634L830 634M770 596L1000 596M1000 420L1000 550','#2f5530',2.2,.35).line('M774 500L774 630M1020 420L1020 550','#e3f2b8',2,.35);
{let d='';for(const[x,y]of[[730,520],[750,560],[790,612],[820,626],[1000,440],[1030,470],[1000,530],[960,584],[940,556]])d+=`M${x} ${y}l-3 -4M${x} ${y}l3 -4M${x} ${y}l0 -5`;a.line(d,'#f6f0d6',1.6,.85)}
// flowers crowning both arm tips
for(let i=0;i<10;i++){const x=750+R(-24,24),y=472+R(-12,8);a.e(x,y,5.5,4.2,'#fffdf6').e(x,y,1.7,1.7,'#f1c03c')}
for(let i=0;i<10;i++){const x=1010+R(-22,22),y=394+R(-12,8);a.e(x,y,5.5,4.2,'#fffdf6').e(x,y,1.7,1.7,'#f1c03c')}
// trunk: planes from light left to shade right
const TR=S([[838,964,1],[839,700],[841,440],[850,372],[866,346],[880,340],[894,346],[910,372],[919,440],[921,700],[922,964,1]]);
a.soft(878,972,70,14,'#5b4a7e',.5);
a.p(TR,a.lg(838,0,922,0,['#c4df92',0],['#9ac276',.35],['#73a157',.7],['#4f7a45',1]));
a.clip(TR,()=>{
  // 11 vertical ribs: light and dark bands; spine clusters along the light ridges
  let L='',D='',Sp='';
  for(let i=0;i<11;i++){
    const x=838+(i+.5)*84/11,t=`M${r(x)} 964L${r(880+(x-880)*.9)} 350`;
    if(i%2){D+=t}else{L+=t;for(let y=390+R(0,20);y<940;y+=44+R(-6,6))Sp+=`M${r(x-3)} ${r(y)}l-2 -4M${r(x)} ${r(y)}l0 -5M${r(x+3)} ${r(y)}l2 -4M${r(x-3)} ${r(y+8)}l-2 -3M${r(x+3)} ${r(y+8)}l2 -3`}
  }
  a.line(L,'#e3f2b8',7.6,.35).line(D,'#2f5530',7.6,.3).line(Sp,'#f6f0d6',1.8,.9);
  a.soft(922,700,30,320,'#5b4a7e',.35);
  a.line('M847 380L847 950','#e6f5c4',5,.4).line('M850 420L850 900','#f2fbe0',2,.35);
});
// woodpecker hole at y 520
a.e(864,520,9,11,'#e9dcb4').e(865,521,6.5,8,'#2f2216').e(862,517,3,2,'#8a7050',0,.7);
// crown of small white flowers on the trunk top
for(let i=0;i<16;i++){const x=880+R(-30,30),y=340+R(-14,10);a.e(x,y,5.5,4.2,'#fffdf6').e(x,y,1.7,1.7,'#f1c03c')}

// 5b. Ocotillo at (180,820), 230 high: a fan of thin wands with red tips
a.soft(180,828,70,10,'#5b4a7e',.4);
[[-44,228],[-30,214],[-18,232],[-6,206],[6,226],[20,214],[34,230],[46,200]].forEach(([deg,L])=>{
  const g=deg/57.3,dx=Math.sin(g)*L,dy=-Math.cos(g)*L,x=180+dx,y=820+dy;
  a.line(`M180 820Q${r(180+dx*.25)} ${r(820+dy*.55)} ${r(x)} ${r(y)}`,'#8a8e5e',4.5,1,'stroke-linecap="round"');
  a.e(x-Math.sin(g)*6,y+Math.cos(g)*6,5,8,'#d03a3a',deg);
});
a.line('M180 828L180 790','#7a7d52',9,1,'stroke-linecap="round"');

// 6. Barrel cactus at (620,868), 80 across, with a yellow flower on top
const bar=S([[580,890],[582,856],[598,834],[620,828],[642,834],[658,856],[660,890],[640,906],[620,910],[600,906]]);
a.soft(624,912,56,10,'#5b4a7e',.45);
a.p(bar,a.lg(580,0,660,0,['#a5c482',0],['#7aa363',.45],['#4f7447',1]));
a.clip(bar,()=>{let d='';for(let i=0;i<7;i++){const x=590+i*10;d+=`M${x} 826Q${r(x+(620-x)*.12)} 868 ${x} 914`}a.line(d,'#2f4b2f',2,.45)});
a.e(620,830,7,4.5,'#f3c64c');

// Prickly pear clump at (1090,1000): nine oval pads, dotted spines, magenta fruit
const padFill=a.lg(1000,0,1200,0,['#c3dc8c',0],['#82a863',.5],['#4f7a44',1]);
const pads=[[1040,950,52,76,-.35],[1110,940,54,80,.3],[1080,1010,58,82,.05],[1150,1000,50,74,-.5],[1010,1010,48,70,.45],[1060,1070,56,78,-.15],[1125,1070,52,76,.2],[1180,1060,46,70,.6],[1090,1120,52,72,0]];
const padPts=(cx,cy,w,h,t)=>{const p=[];for(let i=0;i<8;i++){const q=i/8*6.283,x=Math.cos(q)*w/2,y=Math.sin(q)*h/2;p.push([r(cx+x*Math.cos(t)-y*Math.sin(t)),r(cy+x*Math.sin(t)+y*Math.cos(t))])}return p};
a.soft(1140,1110,130,28,'#5b4a7e',.35);
pads.forEach(([x,y,w,h,t])=>a.p(S(padPts(x,y,w,h,t)),padFill));
pads.forEach(([x,y,w,h,t])=>{let d='';for(const[u,v]of[[-.22,-.3],[.2,-.22],[0,0],[-.25,.18],[.22,.2],[0,.36],[-.1,-.1]]){const X=u*w,Y=v*h;d+=`M${r(x+X*Math.cos(t)-Y*Math.sin(t))} ${r(y+X*Math.sin(t)+Y*Math.cos(t))}h.1`}a.line(d,'#f5efcf',2.6,.85,'stroke-linecap="round"')});
a.e(1030,906,8,11,'#c93a80',-20).e(1140,966,7,10,'#d4438c',-10);

// Brittlebush mounds with gold daisies (rounded, furry)
const mound=(x,y,k)=>{const s=S([[x-40*k,y,1],[x-34*k,y-18*k],[x-14*k,y-28*k],[x+10*k,y-28*k],[x+30*k,y-18*k],[x+40*k,y,1]]);
  a.p(furry(s,7,5,.3),a.lg(x-40*k,0,x+40*k,0,['#d8dcae',0],['#aab78a',.5],['#7f8d62',1]));
  for(let i=0;i<6;i++){const dx=R(-26,26)*k,dy=R(-22,-6)*k;a.e(x+dx,y+dy,5*k,4*k,'#f4c93c').e(x+dx,y+dy,1.6,1.6,'#8a5a22')}};
mound(420,800,1);mound(760,740,.8);mound(330,1000,1.1);mound(760,1100,1.2);

// Sagebrush clumps (one drawing, reused) and dry tufts; the sand around (520,1050) stays open
a.def('sage',leaves(40,34,22,11));
[[300,700,1.1,'#9aa98a'],[420,640,.7,'#b1b996'],[560,660,.6,'#8a9c7c'],[700,630,.55,'#9aa98a'],[780,700,.9,'#b1b996'],[460,760,1,'#8a9c7c'],[880,1040,1.4,'#9aa98a'],[250,880,1.2,'#b1b996'],[1130,800,.9,'#8a9c7c'],[1000,780,1.1,'#9aa98a'],[700,1160,1.3,'#b1b996'],[980,1160,1.2,'#8a9c7c']].forEach(([x,y,k,c])=>a.use('sage',x,y,k,c,{op:.85}));
a.def('tf',tuft(9,36));
[[250,760,.9],[640,800,.8],[410,880,.9],[780,930,1],[740,1040,1.1],[870,1080,1.2],[1040,1190,1.5],[400,1190,1.4]].forEach(([x,y,k],i)=>a.use('tf',x,y,k,['#b4a46a','#9a8f5c'][i%2]));

// 7. Rock group lower left, x 0-260, y 960-1140: layered red sandstone, one flat top
const mesa=S([[-20,960,1],[236,962,1],[250,1000],[238,1040],[258,1080],[232,1112],[262,1140],[150,1150],[60,1152],[-20,1146,1]]);
a.soft(60,1160,160,18,'#5a3f5c',.4);
a.p(mesa,a.lg(0,960,250,0,['#f0ab82',0],['#d7805e',.45],['#a95a48',1]));
a.clip(mesa,()=>{let d='',e='';for(let y=972,i=0;y<1150;i++,y+=R(16,24)){const t=`M-20 ${r(y)}Q120 ${r(y+R(-5,5))} 270 ${r(y+R(-4,4))}`;i%2?d+=t:e+=t}a.line(d,'#f8cfa6',3,.5).line(e,'#7b3c36',3.5,.4);a.soft(270,1060,80,120,'#5f3f6a',.35)});
a.rock(96,1148,84,50,{col:['#f0b08a','#d08262','#8a4a40']});
a.rock(206,1150,64,38,{col:['#eda780','#c9785a','#84443c']});
// sun-bleached dead branch lying in front
a.branch([[40,1178],[110,1170],[170,1176],[236,1162]],10,4,['#eee3cc','#cdbf9f','#9f917a']);
a.line('M122 1171L104 1150','#dcd0b4',5,1,'stroke-linecap="round"').line('M188 1174L204 1152','#dcd0b4',4,1,'stroke-linecap="round"');

module.exports=a;
