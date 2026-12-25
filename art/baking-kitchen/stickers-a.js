// Baking kitchen, part a: stand mixer, rolling pin, crusty loaf, bowl of batter, layer cake, gingerbread house.
// Look: node tools/build_set.js baking-kitchen look a <folder> [id]
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
{ // ---- stand mixer, side view facing left. Five things: a long bullet-shaped head that overhangs the bowl, a curved neck on a flat foot, a deep steel bowl with a rolled rim, a wire whisk hanging from the head into it, one chrome dial and a chrome band.
  // Could be mistaken for a bottle or a coffee machine: the overhanging head with the whisk under it prevents it
  const a=A(230,220),G=['#e4f3dc','#a9cfa6','#4f8464'],dk='#3e6d53',CH=x=>a.lg(x[0],x[1],x[2],x[3],['#ffffff',0],['#c9d2d8',.35],['#7d8991',.6],['#eef2f4',.8],['#69757d',1]);
  // foot and neck in one flowing outline
  a.form(S([[142,92,1],[208,88,1],[212,120],[204,160],[208,186],[218,196],[219,209],[210,214,1],[20,214,1],[10,207],[14,196],[40,190],[120,190],[146,180],[152,150],[148,118]]),G,{k:.16,marks(){a.soft(150,150,16,46,'#2f5a45',.5).soft(110,194,90,7,'#ffffff',.6).line('M12 206H218',dk,1.6,.5)}});
  // whisk under the head, then the bowl in front of it
  a.p('M70 82H88V96H70Z',CH([70,0,88,0]));for(const w of[6,14,21]){const d=`M79 94C${79-w*1.5} 112 ${79-w*1.3} 146 79 150C${79+w*1.3} 146 ${79+w*1.5} 112 79 94`;a.line(d,'#56626b',3).line(d,'#eef2f4',1.3)}
  a.e(80,124,60,11,a.lg(20,0,140,0,['#6f7c85',0],['#aab5bc',.5],['#dfe5e9',1]));a.clip('M20 113H140V136H20Z',()=>{for(const w of[6,14,21]){const d=`M79 94C${79-w*1.5} 112 ${79-w*1.3} 146 79 150C${79+w*1.3} 146 ${79+w*1.5} 112 79 94`;a.clip('M20 100H140V130Q80 140 20 130Z',()=>a.line(d,'#56626b',3).line(d,'#eef2f4',1.3))}});
  const bowl=S([[20,124,1],[24,152],[38,178],[58,192],[80,195],[102,192],[122,178],[136,152],[140,124,1],[112,133],[80,135.5],[48,133]]);
  a.p(bowl,a.lg(20,0,140,0,['#7e8a93',0],['#f3f6f8',.2],['#c4cdd4',.42],['#7b8790',.7],['#cfd7dc',.88],['#5d6972',1]));
  a.clip(bowl,()=>{a.p('M36 126Q36 166 60 192L68 193Q48 166 48 130Z','#ffffff','opacity=".8"').soft(80,194,52,14,'#3e4a53',.55).soft(118,156,12,30,'#a9cfa6',.55).line('M26 158Q80 176 134 158','#67737c',1.6,.6)});
  a.line('M20 124A60 11.5 0 0 0 140 124','#5d6972',5).line('M20 123.5A60 11.5 0 0 0 140 123.5','#f4f7f8',2.6);
  a.p('M60 190H100L104 200H56Z',CH([56,0,104,0]));
  // head: a bullet, blunt hub at the front, rounded back
  const hd=S([[18,44],[26,30],[50,20],[96,11],[146,9],[188,16],[212,34],[219,58],[212,80],[194,91],[150,93],[96,91],[52,86],[26,76],[18,62]]);
  a.form(hd,G,{k:.24,marks(){a.soft(110,82,96,12,'#2f5a45',.5).p('M48 32Q110 14 180 24Q120 24 54 42Z','#ffffff','opacity=".85"')}});
  a.line('M24 66Q110 76 217 66',dk,6.5,.55).line('M24 64Q110 74 217 64','#f3f6f7',4).line('M24 65.5Q110 75.500 217 65.5','#8b979f',1.2);
  a.e(18,53,8,13,CH([10,40,26,66])).e(16,53,3.4,6.5,'#5d6972');
  a.line('M150 12Q143 50 150 92',dk,1.8,.5);
  a.e(182,46,14,14,'#4c5860').e(182,46,12,12,CH([170,34,194,58])).e(182,46,6.5,6.5,'#dfe5e8').line('M182 46L175 39','#3b464d',2.6);
  a.p('M66 78H92Q94 88 88 92H70Q64 88 66 78Z',CH([64,0,94,0]));
  list.push({id:'stand-mixer',label:'Stand mixer',finish:'vinyl',w:230,h:220,svg:a.out()});
}
{ // ---- rolling pin, lying at a slight angle. Five things: a true straight barrel with rounded shoulders, turned handles with a bead and a bulb, a thin axle showing in the gap, long beech grain with small flecks, flour on top.
  // Could be mistaken for a wrapped sweet: straight barrel and waisted handles prevent it
  const a=A(290,95),L=y=>a.lg(0,-y,0,y,['#fbe3b8',0],['#eec48a',.3],['#d39a58',.65],['#8d5a2b',1]);
  a.raw('<g transform="translate(145 47.5) rotate(-6.5)">');
  for(const f of[-1,1]){const X=x=>f*x;a.p(`M${X(78)} -6H${X(100)}V6H${X(78)}Z`,a.lg(0,-6,0,6,['#eef1f3',0],['#8b959c',1]));
   const h=S([[X(94),-11,1],[X(100),-13],[X(105),-9],[X(112),-10],[X(124),-15],[X(134),-14],[X(139),-6],[X(139),6],[X(134),14],[X(124),15],[X(112),10],[X(105),9],[X(100),13],[X(94),11,1]]);
   a.p(h,L(15));a.clip(h,()=>a.line(`M${X(105)} -12V12M${X(110)} -12V12`,'#7a4a22',1.4,.6).line(`M${X(112)} -4H${X(138)}M${X(114)} 4H${X(136)}`,'#a86f36',1.1,.6).soft(X(126),-9,9,3,'#ffffff',.8))}
  const b=S([[-82,-26],[-74,-32,1],[74,-32,1],[82,-26],[86,0],[82,26],[74,32,1],[-74,32,1],[-82,26],[-86,0]]);a.p(b,L(32));
  a.clip(b,()=>{let d='',e='';for(let i=0;i<20;i++){const y=R(-28,28),x=R(-88,20),l=R(40,110);d+=`M${n(x)} ${n(y)}q${n(l/2)} ${n(R(-3,3))} ${n(l)} 0`}a.line(d,'#9c6430',1.1,.5);for(let i=0;i<60;i++)e+=`M${n(R(-82,80))} ${n(R(-26,28))}h${n(R(2,6))}`;a.line(e,'#8a5526',1.3,.5);
   a.p('M-8 4Q12 -8 34 3Q14 14 -8 4ZM-2 4Q12 -3 26 3Q12 9 -2 4Z','#a86f36','opacity=".4"').soft(-78,0,8,36,'#8a5526',.35).soft(80,0,9,36,'#6d4119',.5).soft(0,-20,80,5,'#ffffff',.75);
   for(let i=0;i<8;i++)a.soft(R(-60,64),R(-26,2),R(10,22),R(4,8),'#ffffff',.85);let f='';for(let i=0;i<70;i++)f+=`M${n(R(-78,78))} ${n(R(-30,14))}h.1`;a.line(f,'#ffffff',2.2,.9)});
  a.raw('</g>');
  list.push({id:'rolling-pin',label:'Rolling pin',finish:'vinyl',w:290,h:95,svg:a.out()});
}
{ // ---- crusty loaf. Five things: a plump oval that sits flat, three deep slanting scores that gape open, pale ragged crumb inside them, a lifted dark ear along each score, blistered crust with flour left in stripes.
  // Could be mistaken for a potato: the scores run right over the top and break the outline
  const a=A(230,140),o=S([[8,92],[12,68],[28,48],[50,36],[66,26],[80,30],[98,20],[116,14],[128,20],[146,16],[162,18],[174,26],[196,36],[214,56],[222,82],[216,106],[200,122],[170,131],[116,134],[60,131],[26,120],[12,108]]);
  a.form(o,['#e9ad62','#b9692a','#5c2a10'],{k:.26,marks(){
   for(let i=0;i<13;i++)a.soft(R(24,206),R(44,120),R(8,20),R(4,9),i%3?'#7d3d16':'#f0be78',.4);
   let d='',e='';for(let i=0;i<70;i++){const x=R(16,212),y=R(40,128);d+=`M${n(x)} ${n(y)}h.1`;e+=`M${n(x-1)} ${n(y-1.2)}h.1`}a.line(d,'#4a1f0a',4,.5).line(e,'#ffd99c',1.8,.8);
   a.soft(116,130,96,10,'#3a1607',.6)}});
  // scores: each a leaf-shaped opening, crumb inside, dark ear along the upper edge
  a.clip(o,()=>{for(const[x,y,k]of[[52,72,.92],[110,62,1.08],[168,64,.95]]){const P=q=>S(q.map(p=>[x+p[0]*k,y+p[1]*k,p[2]])),m=P([[-30,42,1],[-26,16],[-10,-12],[12,-36],[30,-50,1],[32,-24],[20,4],[0,26]]);
   a.p(P([[-33,45,1],[-31,14],[-14,-16],[8,-42],[31,-54,1],[36,-24],[23,8],[2,30]]),'#5c2a10','opacity=".55"');
   a.p(m,a.lg(x-26*k,y-20*k,x+26*k,y+14*k,['#d9a868',0],['#fbeccb',.35],['#fff8e6',.6],['#e9c48c',1]));
   a.clip(m,()=>{let h='';for(let i=0;i<26;i++){const t=R(-1,1);h+=`M${n(x+t*26*k+R(-8,8))} ${n(y-t*38*k+R(-8,8))}h${n(R(.1,2.5))}`}a.line(h,'#c99a5c',3,.6);a.line(`M${n(x-24*k)} ${n(y+30*k)}Q${n(x-4*k)} ${n(y-10*k)} ${n(x+26*k)} ${n(y-40*k)}`,'#d9ae72',1.6,.6)});
   a.limb([[x-31*k,y+42*k,2],[x-29*k,y+14*k,6*k],[x-12*k,y-15*k,9*k],[x+9*k,y-39*k,7*k],[x+30*k,y-52*k,2]],a.lg(x-20*k,y-20*k,x-6*k,y-6*k,'#c97a34','#5a2609'));a.line(`M${n(x-31*k)} ${n(y+14*k)}Q${n(x-14*k)} ${n(y-18*k)} ${n(x+6*k)} ${n(y-41*k)}`,'#ffd18a',1.6,.8)}
   for(const[x,y]of[[84,84],[142,78],[202,82],[28,84]])a.soft(x,y,12,26,'#ffffff',.55,36);let f='';for(let i=0;i<120;i++)f+=`M${n(R(16,214))} ${n(R(30,108))}h.1`;a.line(f,'#ffffff',1.7,.75)});
  list.push({id:'bread-loaf',label:'Crusty loaf',finish:'puffy',w:230,h:140,svg:a.out()});
}
{ // ---- mixing bowl of cake batter. Five things: a wide oval mouth seen from above, thick rolled rim, a raised diamond pattern round the wall, glossy yellow batter with folded ribbons, a wooden spoon standing in it with batter running off.
  // Could be mistaken for a soup bowl: the raised pattern, thick rim and spoon prevent it
  const a=A(210,180),w=S([[10,50,1],[16,84],[34,124],[58,154],[62,172,1],[128,172,1],[132,154],[156,124],[174,84],[180,50,1]]);
  a.p(w,a.lg(10,0,180,0,['#e5d3ac',0],['#fffaf0',.24],['#f1e4c8',.55],['#bfa678',.88],['#94794d',1]));
  a.clip(w,()=>{a.soft(95,172,50,12,'#7d6238',.6).soft(95,72,84,10,'#8d7446',.45);
   // diamonds: tall in the middle, narrow toward the sides as the wall turns away
   const N=9,at=(i,y)=>{const g=Math.PI*i/N,r=80-Math.max(0,y-84)*.5;return[95-r*Math.cos(g),y+13*Math.sin(g)]};for(let i=0;i<N;i++){const Z=[at(i+.5,91),at(i+.94,110),at(i+.5,129),at(i+.06,110)],d='M'+Z.map(v=>n(v[0])+' '+n(v[1])).join('L')+'Z';
    a.p(d,a.lg(Z[3][0],Z[0][1],Z[1][0],Z[2][1],['#fffdf6',0],['#f3e7cb',.5],['#c9ae7c',1])).line(d,'#a88d5c',1.4,.55).line(`M${n(Z[3][0])} ${n(Z[3][1])}L${n(Z[0][0])} ${n(Z[0][1])}`,'#ffffff',1.6,.9)}
   a.line('M12 78Q95 104 178 78M48 146Q95 162 142 146','#a88d5c',2,.6).line('M12 75.5Q95 101 178 75.5','#fffdf4',1.5,.9)});
  a.e(95,48,88,25,a.lg(7,0,183,0,['#fff9ea',0],['#f3e7cb',.5],['#b99f70',1])).e(95,47,77,19,a.lg(18,30,172,60,['#a98f60',0],['#d9c69c',.6],['#efe0bd',1]));
  a.clip('M18 47A77 19 0 0 1 172 47A77 19 0 0 1 18 47Z',()=>{a.e(95,54,72,17,a.lg(30,38,160,70,['#ffeb9a',0],['#f8cf4f',.45],['#d99a1f',1]));a.line('M40 54Q70 42 104 48T152 52M52 62Q84 52 112 58T146 60','#fff6c4',3,.85).line('M40 57Q70 45 104 51T152 55M52 65Q84 55 112 61','#c98a1a',1.6,.6).soft(62,50,20,4,'#ffffff',.9)});
  // spoon: the bowl half sunk, handle out to the right
  a.limb([[120,45,9],[160,24,8],[196,9,9]],a.lg(150,14,160,36,['#eebf85',0],['#c07f42',.55],['#7a4820',1]));a.line('M122 42L194 7','#ffe2b6',1.6,.8);
  a.p(S([[84,56],[90,46],[106,40],[122,41],[126,49],[116,57],[100,62],[88,62]]),a.lg(90,40,116,62,['#eebf85',0],['#b9763a',1]));a.p(S([[80,58],[90,52],[104,54],[116,52],[128,46],[134,52],[122,60],[104,66],[86,65]]),a.lg(84,48,128,66,['#fff0a8',0],['#f3c23f',1])).line('M90 56Q104 57 118 54','#ffffff',1.8,.8);
  // batter over the near rim
  a.p('M44 66Q50 63 60 68Q66 70 66 78C66 90 64 98 59 98C54 98 55 88 53 82C51 76 44 76 44 66Z',a.lg(44,64,66,98,['#ffe88c',0],['#edb52f',1])).line('M50 70Q57 74 58 88','#fffbe0',2,.9);
  list.push({id:'mixing-bowl',label:'Bowl of cake batter',finish:'vinyl',w:210,h:180,svg:a.out()});
}
{ // ---- strawberry cream cake on a glass stand, one wedge taken out on the right. Five things: a round cake with a flat top, the open cut showing sponge, cream, sponge, sliced berries in the cream, whole strawberries on piped cream, a clear foot and plate.
  // Could be mistaken for a cheese or a pie: the layered cut and the berries prevent it
  const a=A(230,200),X0=37,X1=193,T=58,B=142,P='#f3c678';
  // glass stand
  a.p('M100 158H130L126 178Q150 182 158 190Q115 200 72 190Q80 182 104 178Z',a.lg(72,0,158,0,['#8dbccb',0],['#f0fafc',.3],['#a9d0db',.6],['#5d93a5',1]));a.line('M74 189Q115 198 156 189','#ffffff',1.8,.9);
  a.e(115,151,109,22,a.lg(6,0,224,0,['#8fc0cf',0],['#e9f7fa',.3],['#b4d9e3',.65],['#6097a9',1])).e(115,148,104,19,a.lg(20,130,210,168,'#e6f5f9','#9fcad6')).line('M7 153A109 22 0 0 0 223 153','#4f8496',1.8,.7).line('M20 154Q60 168 106 169','#ffffff',2.4,.9);
  a.soft(122,158,84,9,'#3f6d7c',.45);
  // the cut face that looks at us: from the middle of the cake to its right edge
  const lay=(l,r,sk)=>{const b=(y0,y1,c)=>a.p(`M${l} ${y0}L${r} ${y0+sk}V${y1+sk}L${l} ${y1}Z`,c);b(T,B,a.lg(l,0,r,0,sk?['#e2ad5e',0]:['#ffe6ac',0],sk?['#b87c34',1]:['#efc277',1]));b(T,T+11,sk?'#e8dccb':'#fffaf0');b(96,108,sk?'#e8dccb':'#fffaf0')};
  lay(115,X1,0);{let d='',e='';for(let i=0;i<70;i++){const y=i%2?R(72,93):R(111,139),x=R(118,190);d+=`M${n(x)} ${n(y)}h${n(R(.1,2))}`;e+=`M${n(x+1)} ${n(y+1.5)}h.1`}a.line(d,'#c98d40',2,.65).line(e,'#fff3cf',1.6,.8)}
  for(const x of[126,143,160,177]){a.p(S([[x-7,97],[x,94.500],[x+7,97],[x+5,106],[x,110],[x-5,106]]),a.rg(x,101,8,['#ffc9bd',0],['#e4483f',.6],['#b81f26',1]))}
  a.line('M116 72H192M116 95H192M116 109H192M116 141H192','#b87c34',1.4,.4);
  lay(115,136,19.500);a.line('M115 60V141','#8d5c22',2,.5);
  // round outside wall, left of the cut, in bands that follow the curve
  const wall=(y0,y1,c)=>a.p(`M${X0} ${y0}A78 20 0 0 0 135 ${y0+19.3}V${y1+19.3}A78 20 0 0 1 ${X0} ${y1}Z`,c);
  wall(T,B,a.lg(X0,0,135,0,['#d99a4a',0],['#fbdc9c',.32],['#efbf73',.7],['#c68a3e',1]));
  {let d='',e='';for(let i=0;i<90;i++){const x=R(40,133),q=20*Math.sqrt(Math.max(0,1-((x-115)/78)**2)),y=(i%2?R(72,94):R(112,140))+q;d+=`M${n(x)} ${n(y)}h${n(R(.1,2.4))}`;e+=`M${n(x+1)} ${n(y+1.5)}h.1`}a.line(d,'#b8752c',2,.6).line(e,'#fff0c8',1.7,.8)}
  wall(95,109,a.lg(X0,0,135,0,['#dccdb6',0],['#ffffff',.32],['#fbf1df',.7],['#d8c7ab',1]));
  for(const[x,y]of[[52,114],[74,119],[97,122],[121,122.500]])a.e(x,y,7,5,a.rg(x-1,y-1,7,['#ff8d7a',0],['#c4242b',1]));
  // top of cream, dripping a little down the side
  let dr=`M${X0} ${T}`;const E=[];for(let i=0;i<=8;i++){const g=Math.PI-(Math.PI-1.31)*i/8;E.push([115+78*Math.cos(g),T+20*Math.sin(g)])}for(let i=0;i<8;i++){const p=E[i],q=E[i+1],m=(p[0]+q[0])/2,h=[14,21,12,18,23,13,20,12][i];dr+=`C${n(p[0])} ${n(p[1]+h)} ${n(m)} ${n((p[1]+q[1])/2+h+4)} ${n(q[0])} ${n(q[1]+4)}`}
  a.p(dr+`L135 ${T}Z`,a.lg(X0,0,135,0,['#dccdb8',0],['#ffffff',.3],['#fdf5e8',.7],['#e0d0b6',1]));
  a.p(`M115 ${T}H${X1}A78 20 0 1 0 135 ${T+19.3}Z`,a.lg(50,T-20,180,T+20,['#ffffff',0],['#fdf4e6',.5],['#e6d6bf',1]));a.line(`M135 ${T+19}L115 ${T}H${X1}`,'#cbb591',1.5,.7);
  // piped cream and strawberries round the top
  const berry=(x,y,k,r)=>{for(const[u,v]of[[-10,3],[0,6],[10,3]])a.e(x+u*k,y+v*k,8*k,5.500*k,a.rg(x+u*k-2,y+v*k-2,9*k,['#ffffff',0],['#e6d8c4',1]));
   a.raw(`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">`);const s=S([[0,-26],[8,-20],[12,-9],[9,1],[0,4],[-9,1],[-12,-9],[-8,-20]]);a.p(s,a.rg(-4,-16,24,['#ff9c86',0],['#e23a36',.4],['#a1141f',1]));let d='';for(const[u,v]of[[-6,-14],[0,-18],[5,-13],[-7,-5],[-1,-9],[6,-5],[0,-1]])d+=`M${u} ${v}v1.8`;a.line(d,'#ffe08a',1.7).soft(-5,-16,3,5,'#ffffff',.8,20);a.raw('</g>')};
  for(const[x,y,k,r]of[[86,47,.95,-6],[122,43,.95,5],[157,47,.95,10],[58,57,1.05,-10],[178,53,.8,14],[88,68,1.12,-4],[117,60,1.1,6]])berry(x,y,k,r);
  a.p('M120 34Q112 28 113 20Q121 21 122 32Q124 20 133 18Q133 28 124 35Z',a.lg(112,18,134,36,'#9ccf6a','#3f7d34'));
  list.push({id:'layer-cake',label:'Strawberry cream cake',finish:'puffy',w:230,h:200,svg:a.out()});
}
{ // ---- gingerbread house, seen from its front corner. Five things: slabs of brown biscuit with a baked edge, thick white icing along every join, scalloped icing tiles on the roof, round sweets pressed in, a small arched door.
  // Could be mistaken for a log cabin: the icing piping, scallops and sweets prevent it
  const a=A(190,210),IC=(d,w=6)=>a.line(d,'#c3cfdb',w+1.6).line(d,'#ffffff',w).line(d,'#e6edf4',1.2,.9,'transform="translate(1 1.6)"');
  const sweet=(x,y,r,c)=>a.e(x,y+1,r+1.2,r+1.2,'#dbe3ec').e(x,y,r,r,a.rg(x-r*.35,y-r*.4,r*1.5,[mix(c,'#ffffff',.55),0],[c,.45],[mix(c,'#200810',.45),1])).e(x-r*.35,y-r*.4,r*.26,r*.2,'#ffffff');
  // side wall and front wall
  const crumbs=(o,k)=>a.clip(o,()=>{let d='',e='';for(let i=0;i<k;i++){const x=R(18,178),y=R(40,204);d+=`M${n(x)} ${n(y)}h.1`;e+=`M${n(x+1.500)} ${n(y+1.6)}h.1`}a.line(d,'#6d3a14',2.6,.5).line(e,'#f0bd80',1.8,.6)});
  const side=S([[112,104,1],[176,98,1],[176,188,1],[112,203,1]]),front=S([[20,104,1],[66,40,1],[112,104,1],[112,203,1],[20,196,1]]);
  a.p(side,a.lg(112,0,176,0,['#a8652c',0],['#7a4419',1]));crumbs(side,40);a.p(front,a.lg(20,60,112,200,['#e2a35c',0],['#c27d3a',.5],['#a4622a',1]));crumbs(front,70);a.clip(front,()=>a.soft(48,96,30,40,'#ffd79a',.5));
  // window on the side, round window in the gable
  a.p('M130 128L160 125V156L130 161Z',a.lg(130,125,160,160,'#fff0a8','#eaa93a'));IC('M130 128L160 125V156L130 161Z',4);IC('M145 127V158M130 144L160 140',2.6);
  a.e(66,82,10,10,a.rg(63,78,14,['#fff6c8',0],['#eaa93a',1]));IC('M56 82a10 10 0 1 0 20 0a10 10 0 1 0 -20 0',3.6);
  // arched door with a striped cane round it
  const door='M50 199V152Q50 134 66 134Q82 134 82 152V201Z';a.p(door,a.lg(50,134,82,200,['#8a4c1e',0],['#5a2c0e',1])).line('M61 138V199M71 138V200','#3d1c07',1.4,.6);const cane='M46 199V152Q46 129 66 129Q86 129 86 152V201';a.line(cane,'#c3cfdb',8.500).line(cane,'#ffffff',7).line(cane,'#d8362f',7,1,'stroke-dasharray="5 6"');a.e(76,170,2.6,2.6,'#ffd35c');
  // roof: the long slope on the right, then the thick front edges
  const roof=S([[66,24,1],[134,20,1],[186,96,1],[118,114,1]]);a.p(roof,a.lg(70,20,170,110,['#d89650',0],['#a8652c',.6],['#7a4419',1]));
  a.clip(roof,()=>{for(let r=4;r>=0;r--){const t=(r+1)/5,x0=66+52*t,y0=24+90*t,x1=134+52*t,y1=20+76*t;let d=`M${n(x0-10)} ${n(y0-19)}L${n(x0)} ${n(y0-3)}`;for(let i=0;i<5;i++){const u=i/5,v=(i+1)/5,px=x0+(x1-x0)*v,py=y0-3+(y1-y0)*v,mx=x0+(x1-x0)*(u+.1),my=y0-3+(y1-y0)*(u+.1);d+=`Q${n(mx+3)} ${n(my+11)} ${n(px)} ${n(py)}`}d+=`L${n(x1-10)} ${n(y1-17)}Z`;a.p(d,a.lg(x0,y0-18,x0+4,y0+4,['#c98544',0],['#a4622a',1])).line(d.slice(d.indexOf('L')).replace('L','M').replace(/L[^L]*Z$/,''),'#ffffff',3.4)}});
  IC('M66 24L134 20',7);
  let ic='M118 114';for(let i=0;i<6;i++){const x=118+68*(i+1)/6,y=114-18*(i+1)/6;ic+=`Q${n(x-6)} ${n(y+[15,9,17,10,15,8][i])} ${n(x)} ${n(y)}`}a.p(ic+'L186 94L118 110Z','#ffffff').line(ic,'#c3cfdb',1.4);
  a.line('M12 112L66 28L120 112','#7a4419',13).line('M12 110L66 26L120 110','#d89650',9);IC('M11 108L66 22L121 109',6.500);
  // icing on the corners and foot
  IC('M112 118V203',5);IC('M20 116V196',5);IC('M176 104V188',4);IC('M14 199Q28 192 40 200M90 203Q102 197 114 205Q132 198 146 198Q164 188 180 190',7);
  for(const[x,y,c]of[[66,24,'#d8362f'],[48,51,'#3f9e5a'],[84,51,'#3f9e5a'],[30,79,'#f0b429'],[102,79,'#f0b429'],[13,106,'#d8362f'],[118,107,'#d8362f']])sweet(x,y,6.5,c);
  for(const[x,y,c]of[[33,122,'#d8362f'],[33,142,'#f0b429'],[33,162,'#4a86cf'],[33,182,'#3f9e5a'],[99,124,'#3f9e5a'],[99,144,'#4a86cf'],[99,164,'#f0b429'],[99,184,'#d8362f'],[66,110,'#d8362f']])sweet(x,y,5,c);
  for(const[x,y,c]of[[124,178,'#f0b429'],[145,173,'#d8362f'],[165,168,'#3f9e5a']])sweet(x,y,5,c);
  list.push({id:'gingerbread',label:'Gingerbread house',finish:'vinyl',w:190,h:210,svg:a.out()});
}
module.exports=list;
