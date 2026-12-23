const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
const r=v=>Math.round(v);

// 1. Sky: dusty rose-blue at the top, peach, pale gold at the horizon (y 620)
a.raw(`<rect width="1200" height="620" fill="${a.lg(0,0,0,620,['#a9a6c0',0],['#d9b9b4',.35],['#f1cfa6',.7],['#f7e6b6',1])}"/>`);
// sun: pale disc 90 across at (380,560) with a wide glow
a.soft(380,560,380,250,'#fff3cf',.9);
a.e(380,560,45,45,a.rg(380,560,46,'#fffdf2','#fbeab8'));
// three long flat cloud streaks, lit from below, y 180-380
a.streak(560,196,560,14,'#b48f9e',.35).streak(560,190,560,8,'#fff1dc',.8);
a.streak(760,286,480,12,'#b48f9e',.3).streak(760,281,480,7,'#fde9cf',.75);
a.streak(420,380,640,14,'#b48f9e',.3).streak(420,374,640,7,'#fbe0c2',.7);

// 2a. Far flat-topped mountain, blue-mauve, x 640-1100, 90 high
const mt=S([[636,622,1],[656,596],[678,562],[700,538,1],[1040,538,1],[1064,558],[1086,590],[1104,622,1]]);
a.p(mt,a.lg(0,538,0,622,['#9c96b4',0],['#8b86a8',.6],['#7a7597',1]),'opacity=".9"');
a.p(S([[820,538,1],[1040,538,1],[1064,558],[1086,590],[1104,622,1],[900,622,1]]),'#6f6a92','opacity=".35"');
a.soft(860,600,260,30,'#fbe7c4',.5);

// 2b. Two rows of tiny flat-crowned trees along the horizon, 20-35 high. Each row is one drawn tree, reused at different sizes.
const tree=(id,tones)=>{const b0=a.b.length;a.umbrella(0,0,30,40,tones,{bark:['#c4b59a','#a89a84','#8e8272']});const t=a.b.slice(b0);a.b=a.b.slice(0,b0);a.defs+=`<g id="${id}">${t}</g>`};
tree('tfar',['#a9a58c','#b6b093','#c3b99a','#9d9c85']);
tree('tnear',['#8f9470','#9ea276','#b0b184','#7f8562']);
for(let x=-10;x<1230;x+=R(78,104))a.raw(`<use href="#tfar" transform="translate(${r(x)} 624) scale(${(R(26,34)/30).toFixed(2)})"/>`);
for(let x=40;x<1230;x+=R(150,200))a.raw(`<use href="#tnear" transform="translate(${r(x)} 640) scale(${(R(20,26)/30).toFixed(2)})"/>`);

// haze band over the far row and the low sun: the sun sits half behind it
a.p('M-20 562H1220V630H-20Z','#f3e0c0','opacity=".4"');

// 3. Ground: gold-straw at the horizon to deep ochre and olive at the bottom
a.p(S([[-20,620,1],[1220,620,1],[1220,1220,1],[-20,1220,1]]),a.lg(0,620,0,1200,['#e9d595',0],['#d3b467',.3],['#b58f4a',.62],['#8a7237',.85],['#5f6230',1]));
a.soft(560,650,520,60,'#fff4c8',.8);
// five long flat bands of light and shade across the plain
for(const[y,h,c,o]of[[648,12,'#f6e7b0',.45],[700,20,'#9b7b3e',.16],[806,28,'#f4e3a6',.35],[914,38,'#8c6b35',.18],[1052,50,'#e8d08a',.3]]){
  const top=[],bot=[];for(let x=-20;x<=1260;x+=160){top.push([x,y+R(-4,4)+Math.sin(x/170)*3]);bot.push([x,y+h+R(-4,4)+Math.sin(x/170)*3])}
  a.p(S([...top,...bot.reverse()]),c,`opacity="${o}"`);
}

// 7a. Well-trodden animal track from (520,1200) to the waterhole.
// Drawn before the water so its far end sits under the shore.
a.way([[520,1200],[556,1080],[596,960],[626,860],[646,792]],620,118,'#d2b080',{verge:'#9a7a4a',grit:['#8a6a3c','#e6cc96']});

// 4. Waterhole, middle distance: wide flat shore with 16 uneven points, mud rim, peach reflection
const shore=[[420,762],[446,744],[494,732],[556,726],[620,722],[684,725],[746,721],[806,728],[850,740],[864,760],[838,776],[790,786],[728,792],[660,790],[590,796],[500,786]];
a.pool(shore,['#fbe2bc','#eabb8e','#b98a66'],{bank:'#3e2f20',reflect:[[600,60,26,'#fbe2b6'],[700,50,18,'#f6d7a6']]});
// a few reeds at its left end
const reed=(x,base,top,lean)=>{a.line(`M${x} ${base}Q${x+lean*.3} ${r((base+top)/2)} ${x+lean} ${top}`,'#7b8a46',3,.95);a.e(x+lean,top+10,2.6,9,'#7a5a34',lean*.2,1)};
reed(428,758,696,-8);reed(440,752,704,-3);reed(452,756,688,4);reed(464,748,712,8);

// 5. One big umbrella-thorn acacia, right: base (960,800), 520 high, flat layered crown
a.soft(1080,818,300,22,'#4f3a1c',.35,-2);
a.soft(960,806,160,16,'#3e2e18',.6);
a.umbrella(960,800,520,330,['#5f6a34','#84883f','#b0a24e','#d8c77a'],{shadow:'#4a3418'});

// 6a. Termite mound at x 200, base y 850, 130 high: a domed body, two shoulder lumps and a lumpy spire
const litClay=a.lg(140,0,270,0,['#d9946a',0],['#b56a44',.5],['#6e3a22',1]);
const dome=S([[130,852,1],[134,822],[160,792],[190,772],[220,778],[248,798],[268,826],[276,852,1]]);
const lumpL=S([[146,850],[148,824],[162,808],[176,814],[180,848]]);
const lumpR=S([[226,852],[230,822],[246,806],[262,816],[266,852]]);
const spire=S([[180,790],[186,756],[192,730],[198,712],[204,706],[212,722],[218,748],[226,772],[230,796]]);
a.soft(200,852,80,12,'#3d2a1a',.6);
for(const sh of[dome,lumpL,lumpR,spire]){a.p(sh,litClay);a.fur(sh,26,-70,9,'#4a2a18',2,.4,{jit:40,gap:8});a.fur(sh,10,-80,7,'#f0b585',2,.5,{jit:40,gap:8})}

// 6b. Three granite boulders, lower right (x 1040-1190, y 960-1080), rounded, lit from the left
const granite=['#d9d1c2','#a59d8f','#6d665c'];
a.rock(1068,1080,64,52,{col:granite});
a.rock(1130,1082,62,66,{col:granite});
a.rock(1178,1070,40,36,{col:granite});

// 7b. Foreground: tall dry grass along the bottom edge in clumps 90-170 high, seed heads, gold with dark roots
a.def('dg',tuft(15,150));
const clump=(x,k,c)=>{a.soft(x,1196,70*k,14*k,'#4a3a1c',.5);a.use('dg',x,1200,k,c);for(let i=0;i<4;i++){const tx=x+R(-30,30)*k,ty=1200-R(100,150)*k;a.line(`M${r(x+R(-10,10)*k)} 1200Q${r(x)} ${r((1200+ty)/2)} ${r(tx)} ${r(ty)}`,'#8a6b3a',2*k,.6);a.e(tx,ty+8*k,3*k,9*k,'#7b5a2e',R(-12,12),.95)}};
clump(40,.9,'#b89648');clump(150,1.1,'#c4a35a');clump(262,.7,'#a4863f');clump(380,.95,'#b99a4e');
clump(700,.8,'#c9a85a');clump(806,1,'#b58f48');clump(918,.7,'#c4a35a');clump(1010,1.05,'#a7843f');clump(1126,.9,'#bf9f52');clump(1190,.75,'#9f7d3e');

module.exports=a;
