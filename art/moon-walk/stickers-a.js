// Moon walk, part a. Look: node tools/build_set.js moon-walk look a <folder>
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
// a padded tube of suit: an outline round a centre line, [x,y,width] each, shaded as a solid
const tube=(a,P,col,marks,k=.3)=>{const L=[],Q=[];P.forEach(([x,y,w],i)=>{const p=P[Math.max(0,i-1)],q=P[Math.min(P.length-1,i+1)],d=Math.hypot(q[0]-p[0],q[1]-p[1]),u=-(q[1]-p[1])/d*w/2,v=(q[0]-p[0])/d*w/2;L.push([x+u,y+v]);Q.unshift([x-u,y-v])});const o=S([...L,...Q]);a.form(o,col,{k,marks});return o};
{ // ---- astronaut, front view, one arm raised in a wave. Five things: tall backpack that stands behind the head, gold visor with the grey ground and black sky in it, ribbed joints at elbow, wrist and knee,
  // chest control box with two hoses, thick ribbed overshoes. Could be mistaken for a robot or a snowman: the free arms, hoses and visor prevent it
  const a=A(172,268),W=['#ffffff','#e3e8ee','#8d9bae'],K=['#a9b2bc','#6b7580','#363e47'],ln='#7f8da1';
  const ribs=(P,w,c=ln)=>a.line(P.map(([x,y,g])=>{const t=g*Math.PI/180,u=Math.cos(t)*w/2,v=Math.sin(t)*w/2;return`M${n(x-u)} ${n(y-v)}Q${n(x-Math.sin(t)*-3)} ${n(y+Math.cos(t)*3)} ${n(x+u)} ${n(y+v)}`}).join(''),c,1.7,.75);
  // backpack: a square white box, its top as high as the ears, panel lines and a small aerial block
  const bp=S([[43,44,1],[50,36],[122,36],[129,44,1],[132,100],[130,158,1],[42,158,1],[40,100]]);
  a.form(bp,['#f4f6f9','#cbd3dd','#77859a'],{k:.14,marks(){a.line('M42 62H130M42 128H130',ln,1.6,.6).soft(124,100,12,60,'#5d6b80',.5)}});
  // legs, a gap between them; ribbed knees
  for(const f of[-1,1]){const X=x=>86+f*x;
   tube(a,[[X(14),150,34],[X(17),176,33],[X(19),200,28],[X(20),222,30],[X(21),244,30]],W,null,.32);
   ribs([[X(18.5),194,0],[X(19),201,0],[X(19.5),208,0]],28);a.line(`M${X(21)-14} 232Q${X(21)} 237 ${X(21)+14} 232`,ln,1.6,.7);
   // overshoe: grey-blue, round toe, thick ribbed sole
   const b=S([[X(21)-15,236],[X(21)+15,236],[X(21)+18,248],[X(21)+19,258,1],[X(21)-19,258,1],[X(21)-18,248]]);a.form(b,['#dfe5ec','#a9b5c3','#5c6a7c'],{k:.3});
   a.line(`M${X(21)-13} 243Q${X(21)} 238 ${X(21)+13} 243`,'#5c6a7c',2,.7);a.p(`M${X(21)-20} 254H${X(21)+20}V262H${X(21)-20}Z`,a.lg(X(21)-20,0,X(21)+20,0,'#77828f','#343c46'));a.line([-15,-9,-3,3,9,15].map(q=>`M${X(21)+q} 256V262`).join(''),'#c3ccd6',1.5,.7)}
  // thigh pocket
  a.p('M58 172L78 172L78 188L60 188Z',a.lg(58,172,78,188,'#ffffff','#c0cad6')).line('M58 172L78 172L78 188L60 188ZM58 177H78',ln,1.3,.8);
  // arm hanging, on the right: ribbed elbow, wrist ring, glove with a thumb and curled fingers
  tube(a,[[116,98,30],[130,116,28],[138,136,25],[141,158,23],[141,172,20]],W);ribs([[134,124,-22],[136,131,-18],[138,138,-14]],25);
  a.form(S([[131,176],[152,176],[156,188],[154,200],[146,207],[136,205],[131,198],[124,194],[125,185]]),['#eef1f5','#aeb9c7','#5f6d80'],{k:.3});a.line('M133 186Q130 192 133 198M141 192V204M148 191V203',ln,1.5,.8);
  a.p('M129 169L153 169L153 177L129 177Z',a.lg(129,0,153,0,'#c9503f','#7f261c'));
  // body: straight-sided, broad shoulders, waist belt
  const t=S([[62,86],[110,86],[122,96],[122,120],[117,146],[116,162],[100,170],[86,166],[72,170],[56,162],[55,146],[50,120],[50,96]]);
  a.form(t,W,{k:.2,marks(){a.line('M52 146Q86 154 120 146M86 154V168',ln,1.7,.7).soft(108,130,14,40,'#8d9bae',.45).soft(64,100,12,14,'#ffffff',.9)}});
  // raised arm on the left, over the shoulder
  tube(a,[[60,102,30],[42,106,29],[27,98,27],[22,80,24],[22,64,21]],W);ribs([[34,104,62],[28,99,40],[24,91,18]],27);
  // open hand: four fingers and a thumb, all fat
  for(const[x0,y0,x1,y1]of[[15,46,10,28],[20,43,18,20],[26,43,27,21],[31,46,35,28]])a.limb([[x0,y0,8.5],[x1,y1,8]],a.lg(x0-5,0,x0+5,0,'#eef1f5','#94a2b5'));a.limb([[30,54,9],[42,44,8]],'#a9b5c4');
  a.form(S([[12,44],[34,43],[36,54],[32,62],[14,62],[10,54]]),['#f4f6f9','#bcc7d4','#6c7a8d'],{k:.25});a.p('M10 59L35 59L35 67L10 67Z',a.lg(10,0,35,0,'#d9604e','#8f2c20'));
  // chest box with two hoses
  a.line('M64 122C54 130 58 146 70 146M108 122C118 130 114 146 102 146','#4c5661',6).line('M64 122C54 130 58 146 70 146M108 122C118 130 114 146 102 146','#a7b1bc',2.2);
  a.p('M66 108Q66 104 70 104H102Q106 104 106 108V138Q106 142 102 142H70Q66 142 66 138Z',a.lg(66,104,106,142,K[0],K[2])).p('M70 108H102V122H70Z','#262c33').line('M67 106H104','#dfe5eb',1.8,.9);
  a.e(77,115,3.4,3.4,'#e4604c').e(86,115,3.4,3.4,'#f0c44e').e(95,115,3.4,3.4,'#6cc79c').e(75,131,4.500,4.5,'#c7d0d9').e(97,131,4.5,4.5,'#c7d0d9').line('M75 131V127M97 131L100 128M84 128H90M84 134H90','#2b3239',1.7);
  // neck ring, helmet, visor
  a.e(86,86,30,8,a.lg(56,0,116,0,['#d7dee6',0],['#8a96a4',.6],['#4b5663',1])).line('M57 87Q86 97 115 87','#39424c',1.6,.7);
  a.form(S([[86,8],[108,14],[121,32],[121,56],[112,76],[98,85],[74,85],[60,76],[51,56],[51,32],[64,14]]),W,{k:.2});
  const v=S([[86,24],[104,27],[113,40],[112,58],[102,71],[86,74],[70,71],[60,58],[59,40],[68,27]]);
  a.p(v,a.lg(62,24,108,74,['#ffe9a0',0],['#e2a62e',.42],['#8f5714',1]));
  a.clip(v,()=>{a.p('M50 56Q70 50 90 54T122 53V80H50Z',a.lg(0,52,0,74,'#c9b48a','#6b5128'),'opacity=".85"').p('M50 20H122V38Q86 46 50 40Z','#4a2c0a','opacity=".28"').e(92,60,5,2,'#5a431f',0,.7).e(74,64,7,2.4,'#5a431f',0,.6);a.p('M66 46Q66 33 78 29Q73 38 73 50Z','#fffbe6','opacity=".9"').soft(100,34,8,5,'#fff3c4',.9)});
  a.line(v,'#5b6675',2.6,.9);
  list.push({id:'astronaut',label:'Astronaut',finish:'vinyl',w:172,h:268,svg:a.out()});
}
{ // ---- spidery lunar lander, foil. Five things: gold foil descent stage with crinkles and facets, grey angular cabin, two triangular windows, ladder down the left side,
  // four splayed legs with round footpads. Could be mistaken for a satellite on legs: the stage and footpads answer that.
  const a=A(250,240);
  const SL=['#d3d8df','#8c95a0','#4a525c'], GO=['#fff4b8','#e8b43e','#a87218','#5e3c0c'];
  const K=pts=>({d:'M'+pts.map(p=>n(p[0])+' '+n(p[1])).join('L')+'Z',poly:pts}); // straight-edged shape: sharp corners, no smoothing
  // far legs (darker), then near legs
  a.limb([[106,180,6],[98,204,5],[92,226,4]],a.lg(90,180,110,226,['#8a919b',0],['#5b626c',.6],['#333a42',1]));
  a.limb([[148,180,6],[156,204,5],[162,226,4]],a.lg(140,180,162,226,['#8a919b',0],['#5b626c',.6],['#333a42',1]));
  a.e(92,229,9,4.5,'#4a525c').e(162,229,9,4.5,'#4a525c');
  a.limb([[80,170,9],[52,194,7],[24,220,5]],a.lg(22,170,84,226,[SL[0],0],[SL[1],.55],[SL[2],1]));
  a.limb([[170,170,9],[198,194,7],[226,220,5]],a.lg(166,170,228,226,[SL[0],0],[SL[1],.55],[SL[2],1]));
  a.line('M50 198L100 206M150 206L198 198',SL[2],1.6,.7);
  a.e(24,225,12,5.5,a.lg(14,220,36,230,[SL[0],0],[SL[1],.5],[SL[2],1])).e(226,225,12,5.5,a.lg(216,220,238,230,[SL[0],0],[SL[1],.5],[SL[2],1]));
  // descent stage: gold foil, flared at the foot, faceted
  const st=K([[84,126],[166,126],[180,148],[188,176],[170,190],[80,190],[62,176],[70,148]]);
  a.p(st,a.lg(62,126,188,190,[GO[0],0],[GO[1],.4],[GO[2],.8],[GO[3],1]));
  a.clip(st,()=>{a.soft(88,140,18,28,'#fffbe0',.9,-10).soft(172,170,28,22,GO[3],.6,0);
    a.line('M96 130L86 188M124 130L120 190M154 130L160 190',GO[2],1.6,.6).line('M104 130L100 190M138 130L140 190',GO[0],1,.45);
    let d='';for(let i=0;i<10;i++){const x=72+i*11;d+=`M${x} 180L${x+5} 150L${x+9} 136`;}a.line(d,GO[2],.8,.4)});
  a.p(K([[72,118],[178,118],[184,130],[68,130]]),a.lg(68,118,184,130,[GO[1],0],[GO[2],1]));
  a.line('M66 182Q124 192 184 180',GO[3],1.6,.7);
  // grey angular cabin, sitting on the flange
  const cab=K([[106,58],[146,58],[166,80],[160,118],[90,118],[82,86]]);
  a.p(cab,a.lg(82,58,166,118,[SL[0],0],[SL[1],.5],[SL[2],1]));
  a.clip(cab,()=>{a.soft(104,70,16,10,'#ffffff',.9,0).soft(150,100,18,22,'#2e353e',.6,0).line('M84 92H162',SL[2],1,.5).line('M120 60L124 116',SL[2],1,.35)});
  a.p(K([[100,58],[152,58],[146,52],[106,52]]),a.lg(100,52,152,58,[SL[0],0],[SL[2],1]));
  // two triangular windows, glass with a glint
  const win=q=>{a.p(K(q),a.lg(98,76,150,104,['#7fb8c8',0],['#2c5566',.6],['#0f2630',1]));a.p(K([[q[0][0]+3,q[0][1]-2],[q[0][0]+7,q[0][1]-2],[q[0][0]+5,q[0][1]-9]]),'#ffffff','opacity=".85"')};
  win([[96,104],[116,76],[126,104]]);win([[130,104],[140,76],[158,104]]);
  a.line('M124 52V26',SL[2],3);a.e(124,24,4,4,SL[0]);
  // ladder down the left side of the stage
  a.line('M74 150L62 212M82 150L70 212',SL[2],3.2).line('M74 150L62 212M82 150L70 212','#dfe4ea',1,.6);
  let rungs='';for(let i=0;i<5;i++){const t=.18+i*.17;rungs+=`M${n(74-12*t)} ${n(150+62*t)}L${n(82-12*t)} ${n(150+62*t)}`}a.line(rungs,SL[2],2.2);
  list.push({id:'lunar-lander',label:'Moon lander',finish:'foil',w:250,h:240,svg:a.out()});
}
{ // ---- moon buggy, side view facing left. Five things: four woven-wire wheels with tan fenders, a low flat aluminium frame, two webbed seats side by side, a hand controller on a post between them, an umbrella-shaped mesh dish on a mast at the front.
  // Could be mistaken for a motorbike or golf cart: the far pair of wheels, the side-by-side seats and the dish prevent it
  const a=A(258,162),AL=['#f6f8fa','#b5bec8','#5d6772'];
  const wh=(x,y,r,far)=>{a.e(x,y,r,r,far?'#565b63':a.lg(x-r,y-r,x+r,y+r,'#c4c9cf','#4c525a'));a.e(x,y,r*.8,r*.8,far?'#3d4249':'#2f343a');
   let d='';for(let i=0;i<20;i++){const g=i*Math.PI/10;for(const k of[-1,1])d+=`M${n(x+Math.cos(g)*r*.97)} ${n(y+Math.sin(g)*r*.97)}L${n(x+Math.cos(g+k*.42)*r*.62)} ${n(y+Math.sin(g+k*.42)*r*.62)}`}a.line(d,far?'#7e858e':'#dfe4e9',1.3,.9);
   if(!far){let t='';for(let i=0;i<14;i++){const g=i*Math.PI/7+.1;t+=`M${n(x+Math.cos(g)*r*.86)} ${n(y+Math.sin(g)*r*.86)}L${n(x+Math.cos(g+.2)*r*.98)} ${n(y+Math.sin(g+.2)*r*.98)}`}a.line(t,'#f3f5f7',2.6,.8)}
   a.e(x,y,r*.6,r*.6,far?'#6d747d':a.lg(x-r*.6,y-r*.6,x+r*.6,y+r*.6,['#ffffff',0],['#b1bac4',.5],['#5b6570',1]));a.e(x,y,r*.26,r*.26,far?'#4d545c':'#6a747f').e(x-1,y-1,r*.12,r*.12,'#e9edf1');if(!far)for(let i=0;i<6;i++)a.e(x+Math.cos(i*1.047)*r*.43,y+Math.sin(i*1.047)*r*.43,1.6,1.6,'#4a535d')};
  const fend=(x,y,r,c)=>a.p(S([[x-r-5,y-6,1],[x-r*.8,y-r*.8-4],[x,y-r-8],[x+r*.8,y-r*.8-4],[x+r+5,y-6,1],[x+r-1,y-8,1],[x+r*.66,y-r*.7],[x,y-r-2],[x-r*.66,y-r*.7],[x-r+1,y-8,1]]),c);
  // far side: wheels, seat, all darker
  wh(76,116,27,1);wh(222,116,27,1);
  // mast and dish at the front: a shallow bowl of mesh tipped to the sky
  a.line('M44 104L56 44','#59636e',5).line('M43 104L55 44','#dbe1e7',2);
  const bowl=S([[8,37,1],[18,46],[40,52],[64,46],[84,30],[92,14,1],[60,16],[30,25]]);
  a.p(bowl,a.lg(20,20,80,52,['#dfe5eb',0],['#a0abb7',.6],['#5f6b78',1])).line('M56 50Q34 44 20 36M56 50Q46 38 36 28M56 50Q58 34 56 22M56 50Q74 36 78 20','#eef2f5',1.3,.7);
  a.e(50,25.500,43.5,10,a.lg(10,20,90,34,['#f5c56c',0],['#d8963a',.55],['#93591c',1]),-15.500);let m='';for(let i=0;i<12;i++){const g=i*.5236,c=Math.cos(-.27),s=Math.sin(-.27),u=Math.cos(g)*42,w=Math.sin(g)*9.5;m+=`M50 25.5L${n(50+u*c-w*s)} ${n(25.5+u*s+w*c)}`}a.line(m,'#fff0c8',1.2,.8);
  a.line('M50 25L44 9','#5f6b78',3);a.e(44,9,4.500,3.4,'#eef2f5',-15);
  // seats: tube frame, webbing in a weave; the far one first
  const seat=(x,y,f)=>{const c=f?['#8f8369','#6f644d']:['#efe3c4','#b59f70'];a.p(S([[x,y-2,1],[x+40,y-6,1],[x+52,y-46,1],[x+62,y-44,1],[x+50,y+4,1],[x+2,y+8,1]]),a.lg(x,y-46,x+60,y+8,...c));
   let d='';for(let i=1;i<5;i++)d+=`M${x+i*9} ${n(y-2-i*.9)}l1 9M${n(x+41+i*2.6)} ${n(y-6-i*8.6)}l9.6 2.6`;a.line(d,f?'#5b513d':'#8d774a',1.6,.8);
   a.line(`M${x} ${y-2}L${x+40} ${y-6}L${x+52} ${y-46}M${x+2} ${y+8}L${x+50} ${y+4}L${x+62} ${y-44}L${x+52} ${y-46}M${x+8} ${y+8}V${y+22}M${x+42} ${y+6}V${y+22}`,f?'#59616a':'#7b8692',3.4);if(!f)a.line(`M${x} ${y-3}L${x+40} ${y-7}L${x+52} ${y-46}`,'#ffffff',1.2,.9)};
  seat(136,78,1);
  // hand controller on its post, with the instrument box
  a.line('M112 104L108 64','#4f5963',5).line('M111 104L107 64','#cfd6dd',1.8);a.p('M92 50L118 46L122 64L96 68Z',a.lg(92,46,122,68,AL[0],AL[2])).p('M96 53L114 50L116 58L98 61Z','#262c33').e(102,56.500,2.2,2.2,'#f0c44e').e(109,55.5,2.2,2.2,'#6cc79c');
  a.line('M118 74H136M127 74V88','#3a424b',5).line('M118 73H135','#aab4be',1.6);
  seat(124,86,0);
  // frame: a flat deck with a folded edge; battery boxes in front, tool bag behind
  a.p('M20 96L60 92L62 78L30 82Z',a.lg(20,78,62,96,['#ffffff',0],['#ccd4dc',.5],['#828e9b',1])).line('M42 81L41 94M22 92L60 88','#7b8692',1.4,.8);
  a.form(S([[196,64],[232,62],[242,70],[242,96],[196,98]]),['#efe6cf','#c6b48a','#7a6843'],{k:.25});a.line('M197 74Q220 78 242 73M212 64V97M228 63V96','#7a6843',1.8,.7);
  const ch=S([[14,96,1],[120,98],[246,94,1],[248,104,1],[232,110],[120,113],[26,110],[14,105,1]]);a.p(ch,a.lg(0,94,0,113,['#ffffff',0],['#c0c9d2',.4],['#66717d',1]));
  a.line([84,98,112,126,140,154,168].map(x=>`M${x} 105h6`).join(''),'#4e5863',3,.8).line('M16 98Q120 100 245 96','#ffffff',1.4,.9);
  a.line('M52 128L84 108M196 128L168 108','#59636e',6).line('M52 126L84 106M196 126L168 106','#c8d0d8',1.8);
  wh(48,126,30,0);wh(200,126,30,0);
  for(const x of[48,200])fend(x,126,30,a.lg(x-34,88,x+34,122,['#f3c07c',0],['#d08c42',.5],['#80501f',1]));
  list.push({id:'moon-rover',label:'Moon buggy',finish:'vinyl',w:258,h:162,svg:a.out()});
}
{ // ---- moon rocket, front view. Five things: three stages, each narrower than the one below, joined by cones; black blocks painted round white cylinders; a tiny crew cone with a lattice escape tower; four short fins at the very foot; five engine bells below.
  // Could be mistaken for a pencil or a toy with a skirt: straight sides, the steps and small fins prevent it
  const a=A(114,316),cyl=(l,r)=>a.lg(l,0,r,0,['#c9d2dc',0],['#ffffff',.26],['#eef1f5',.5],['#aeb9c6',.8],['#76849a',1]),blk=(l,r)=>a.lg(l,0,r,0,['#2a2f37',0],['#5b636f',.26],['#2b3038',.55],['#12151a',1]);
  // a band wraps the cylinder: blocks get narrower toward its edges and sag at the lower edge
  const band=(l,r,y,h,N,o)=>{const c=(l+r)/2,R0=(r-l)/2,X=i=>c-R0*Math.cos(Math.PI*i/N);let d='';for(let i=o;i<N;i+=2){const x0=X(i),x1=X(i+1),q=x=>3.5*Math.sqrt(Math.max(0,1-((x-c)/R0)**2));d+=`M${n(x0)} ${n(y+q(x0))}L${n(x1)} ${n(y+q(x1))}V${n(y+h+q(x1))}L${n(x0)} ${n(y+h+q(x0))}Z`}a.p(d,blk(l,r))};
  const ring=(l,r,y,c='#8592a4')=>a.line(`M${l} ${y}Q${(l+r)/2} ${y+7} ${r} ${y}`,c,1.7,.85);
  // engine bells: two behind, then two, then the middle one
  const bell=(x,y,w,h)=>{a.p(`M${x-w*.42} ${y}H${x+w*.42}Q${x+w*.5} ${y+h*.5} ${x+w} ${y+h}Q${x} ${y+h+7} ${x-w} ${y+h}Q${x-w*.5} ${y+h*.5} ${x-w*.42} ${y}Z`,a.lg(x-w,0,x+w,0,['#8e98a4',0],['#e8ecf0',.3],['#7d8793',.62],['#3b434d',1])).e(x,y+h,w,3.6,'#23282f').e(x,y+h+.8,w*.7,2,'#8a5a34');a.line(`M${n(x-w*.62)} ${n(y+h*.62)}Q${x} ${n(y+h*.62+4)} ${n(x+w*.62)} ${n(y+h*.62)}`,'#49525d',1.3,.7)};
  bell(42,276,9,22);bell(72,276,9,22);bell(29,276,10,27);bell(85,276,10,27);bell(57,276,11,29);
  // side fins: short, swept, only at the foot
  a.p('M28 236L28 280L9 288L8 274Z',a.lg(8,0,28,0,['#ffffff',0],['#c3ccd7',1])).p('M86 236L86 280L105 288L106 274Z',a.lg(86,0,106,0,['#93a0b2',0],['#5d6a7d',1])).line('M27 238L9 274M88 238L105 274','#eef2f6',1.6,.8);
  // first stage
  a.p('M25 172Q57 180 89 172V276Q57 286 25 276Z',cyl(25,89));band(25,89,176,26,6,0);band(25,89,226,22,6,1);
  a.line([33,42,57,72,81].map(x=>`M${x} 206V226`).join(''),'#93a0b2',1.2,.6);ring(25,89,204);ring(25,89,225);ring(25,89,250);
  a.p('M23 262Q57 272 91 262V277Q57 287 23 277Z',a.lg(23,0,91,0,['#aab5c2',0],['#f1f4f7',.26],['#9aa6b5',.7],['#5f6d80',1])).line('M34 266V280M46 268V282M68 268V282M80 266V280','#5f6d80',1.3,.7);
  // front fin, edge on
  a.p('M57 238L63 270L62 290L52 290L51 270Z',a.lg(51,0,63,0,'#ffffff','#7d8b9f')).line('M57 240V289','#66748a',1.4,.7);
  // second stage
  a.p('M25 108Q57 116 89 108V172Q57 180 25 172Z',cyl(25,89));band(25,89,158,13,6,1);ring(25,89,124);ring(25,89,157);ring(25,89,172,'#4e5a6b');
  a.line([33,42,57,72,81].map(x=>`M${x} 126V157`).join(''),'#93a0b2',1.1,.5);a.p('M44 134h9v9h-9z','#c8402f').p('M53 134h9v9h-9z','#ffffff').p('M62 134h9v9h-9z','#2f62ae');
  // cone, third stage, cone, service part, crew cone
  a.p('M37 90Q57 95 77 90L89 108Q57 117 25 108Z',cyl(26,88));ring(25,89,108);a.p('M37 60Q57 65 77 60V90Q57 96 37 90Z',cyl(37,77));band(37,77,76,12,5,0);ring(37,77,75);ring(37,77,90);
  a.p('M46 47Q57 50 68 47L77 60Q57 66 37 60Z',a.lg(37,0,77,0,['#8b96a4',0],['#e3e8ed',.3],['#7f8b9a',.7],['#4d5867',1]));ring(37,77,60);
  a.p('M46 38Q57 41 68 38V47Q57 51 46 47Z',cyl(46,68));a.p('M54 27H60L68 38Q57 42 46 38Z',a.lg(46,0,68,0,['#dfe5eb',0],['#ffffff',.3],['#6f7d90',1])).line('M51 34h3M60 34h3','#2a2f37',2.4);
  // escape tower: three legs with cross bars, a slim pointed motor on top
  a.line('M52.5 29L55.5 17M61.500 29L58.500 17M53 26L60 21M61 26L54 21','#b83a2b',1.9);a.p('M57 5L60 10V19H54V10Z',a.lg(54,0,60,0,'#ffffff','#7f8c9d'));a.line('M54 13H60','#b83a2b',2);
  list.push({id:'rocket',label:'Moon rocket',finish:'vinyl',w:114,h:316,svg:a.out()});
}
{ // ---- satellite, foil. Five things: gold box body with a crinkled finish, two wide blue solar wings with grid lines, a white dish on a feed arm, struts joining the wings.
  // Could be mistaken for a window or a kite: the dish and the wing grid answer that.
  const a=A(278,134);
  const K=pts=>({d:'M'+pts.map(p=>n(p[0])+' '+n(p[1])).join('L')+'Z',poly:pts});
  const L=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
  const BL=['#9cc4f2','#4c7fd0','#1c3f86','#0c1f4a'], GO=['#fff4b8','#e8b43e','#a87218','#5e3c0c'], WH=['#ffffff','#dfe6ef','#8f9bb0'];
  // solar wings: blue panels with a grid, seen in perspective
  const wing=(tl,tr,br,bl)=>{const w=K([tl,tr,br,bl]);a.p(w,a.lg(tl[0],tl[1],br[0],br[1],[BL[0],0],[BL[1],.4],[BL[2],.8],[BL[3],1]));
    a.clip(w,()=>{let d='';for(let i=1;i<8;i++){const t=i/8;const p=L(tl,tr,t),q=L(bl,br,t);d+=`M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`}
      for(let j=1;j<4;j++){const s=j/4;const p=L(tl,bl,s),q=L(tr,br,s);d+=`M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`}
      a.line(d,'#d8e8ff',.9,.55);a.soft((tl[0]+br[0])/2-10,(tl[1]+br[1])/2-8,30,12,'#ffffff',.5,0)});
    a.line(`M${tl[0]} ${tl[1]}L${tr[0]} ${tr[1]}L${br[0]} ${br[1]}L${bl[0]} ${bl[1]}Z`,'#0c1f4a',1.4,.7)};
  // struts first, then the wings
  a.line('M104 66H114M104 74H114M168 66H176M168 74H176',WH[2],3);
  wing([10,22],[102,40],[102,104],[10,126]);
  wing([268,22],[176,40],[176,104],[268,126]);
  // gold box body with a crinkled foil finish
  const box=K([[112,44],[166,44],[172,54],[172,92],[160,100],[118,100],[106,92],[106,54]]);
  a.p(box,a.lg(106,44,172,100,[GO[0],0],[GO[1],.4],[GO[2],.8],[GO[3],1]));
  a.clip(box,()=>{a.soft(120,58,14,18,'#fffbe0',.9,-10).soft(160,84,14,20,GO[3],.6,0);
    let d='';for(let i=0;i<9;i++){const x=110+i*7;d+=`M${x} 46L${x+6} 98`}a.line(d,GO[2],.8,.45);
    a.line('M106 74H172',GO[3],1.4,.6)});
  // sensor pod and bolts
  a.e(139,78,6,6,a.rg(136,74,8,[ '#fff8d6',0],[GO[1],.6],[GO[3],1]));
  a.e(118,52,2,2,GO[3]).e(160,52,2,2,GO[3]).e(118,92,2,2,GO[3]).e(160,92,2,2,GO[3]);
  // the dish: a white disc tilted up and to the right, with a feed arm
  a.line('M139 44L142 30',WH[2],3);
  a.e(142,24,26,12,a.lg(118,16,166,32,[WH[0],0],[WH[1],.6],[WH[2],1]),-14);
  a.e(146,26,20,8,'#c3cfdd',-14,.5);
  a.line('M120 22Q142 30 164 18',WH[2],1.2,.8);
  a.e(142,24,3,2,'#6d7887',-14);
  list.push({id:'satellite',label:'Satellite',finish:'foil',w:278,h:134,svg:a.out()});
}
{ // ---- space helmet, front view, puffy. Five things: a thick white shell, a wide face opening with a clear bubble inside it, a gold visor half way down over the opening with a curved lower edge, round hinges at both temples, a metal neck ring with coloured latches.
  // Could be mistaken for a motorbike helmet or a fish bowl: no chin bar, the neck ring and the gold half-visor prevent it
  const a=A(162,162),W=['#ffffff','#e4e9ef','#8a98ab'];
  // neck ring: three steps, the far edge hidden by the shell
  a.p('M34 124H128L134 146Q81 166 28 146Z',a.lg(28,0,134,0,['#99a5b3',0],['#f7f9fb',.28],['#a5b0bd',.62],['#4d5967',1])).line('M31 136Q81 154 131 136','#4d5967',2,.8).line('M32 130Q81 147 130 130','#ffffff',1.6,.8);
  for(const[x,y,c]of[[46,142,'#cf4636'],[81,147,'#3c78c2'],[116,142,'#cf4636']])a.p(`M${x-8} ${y-6}H${x+8}V${y+5}Q${x} ${y+8} ${x-8} ${y+5}Z`,a.lg(x-8,y-6,x+8,y+7,mix(c,'#ffffff',.35),mix(c,'#1a1014',.3))).line(`M${x-5} ${y-2}H${x+5}`,'#ffffff',1.6,.8);
  // shell
  a.form(S([[81,7],[112,12],[138,32],[149,62],[146,94],[132,120],[108,133],[81,136],[54,133],[30,120],[16,94],[13,62],[24,32],[50,12]]),W,{k:.17,marks(){a.line('M81 6V34M32 28Q44 40 44 40M130 28L118 40','#a4b0bf',1.6,.7)}});
  // opening: dark seal, then the clear bubble with the padded inside showing through
  const op=S([[81,33],[108,36],[126,50],[131,74],[125,98],[107,115],[81,119],[55,115],[37,98],[31,74],[36,50],[54,36]]);
  a.line(op,'#5a6677',7).p(op,a.lg(40,36,120,118,['#dff1f8',0],['#93bfd3',.5],['#3f6c86',1]));
  a.clip(op,()=>{a.p('M40 120Q48 96 81 96T122 120Z','#e9e2d2','opacity=".55"').line('M52 118Q56 104 66 100M110 118Q106 104 96 100M81 97V119','#7f98a6',1.8,.6).soft(112,94,18,22,'#24485e',.55);a.p('M44 82Q46 100 60 109Q51 97 51 82Z','#ffffff','opacity=".9"').e(66,112,4,2.4,'#ffffff',20,.8);
   // the visor's shadow on the bubble, then the visor
   a.soft(81,84,52,11,'#17394d',.6);
   const v=S([[20,28,1],[142,28,1],[138,70,1],[112,79],[81,82],[50,79],[24,70,1]]);a.p(v,a.lg(36,34,122,82,['#fff0b0',0],['#eab53f',.4],['#b87420',.75],['#7a4511',1]));
   a.clip(v,()=>{a.p('M30 62Q56 54 81 58T134 55V84H30Z','#7a4f1a','opacity=".38"').p('M46 66Q44 46 62 39Q56 50 57 68Z','#fffdf0','opacity=".92"').p('M63 67Q61 48 72 40Q68 52 69 67Z','#fffdf0','opacity=".6"').soft(112,46,12,7,'#fff4c8',.85)});
   a.line('M24 70Q50 79 81 82Q112 79 138 70','#6b3f10',3.4).line('M26 68Q52 76.500 81 79.5Q110 76.500 136 68','#fff0b4',1.5,.9)});
  // temple hinges
  for(const x of[25,137])a.e(x,70,10,12,a.lg(x-10,58,x+10,82,'#f4f7f9','#66727f')).e(x,70,5.500,6.5,'#4e5a67').e(x-1,68.500,2,2.4,'#e6ebf0');
  a.soft(56,22,18,7,'#ffffff',1,-18);
  list.push({id:'space-helmet',label:'Space helmet',finish:'puffy',w:162,h:162,svg:a.out()});
}
module.exports=list;
