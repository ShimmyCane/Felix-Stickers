// Sandy beach, part b: deckchair, diamond kite, swimming ring, surfboard, straw sun hat, cockle shells.
// Look: node tools/build_set.js sandy-beach look b <folder> [id]
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
{ // ---- deckchair, reclined, seen three-quarters. Real: two wooden side rails, a crossed X frame under the seat, red and cream striped canvas that sags.
  // Five things: wooden side rails, the X legs with their pivot, the striped back, the seat hung between the rails, the footrest.
  // Could be mistaken for a folding step ladder or a sun lounger: the canvas hangs in stripes between the rails, which says deckchair.
  const a=A(210,220);
  const wood=a.lg(20,10,140,200,['#e8b67e',0],['#c48650',.45],['#8a5530',.8],['#5b3519',1]);
  const woodFar=a.lg(40,0,150,160,['#8f5a30',0],['#5e3619',1]);
  const RED='#d8472f',CREAM='#f7ecd3';
  // far rail and far leg, behind the canvas
  a.limb([[54,4,4],[100,74,3.5],[142,134,3]],woodFar);
  a.limb([[168,150,4],[136,182,3.5],[98,212,3.5]],woodFar);
  // the back: canvas band with stripes along its length, sagging on the right edge
  const back=S([[30,20],[56,10],[92,44],[118,86],[138,128],[116,148],[96,116],[66,72],[38,40]]);
  const P=t=>lerp([30,20],[56,10],t), Q=t=>lerp([116,148],[138,128],t);
  a.p(back,CREAM);
  a.clip(back,()=>{
    for(let k=0;k<8;k++){const t0=-.2+k*.2,t1=t0+.2;a.p(S([P(t0),P(t1),Q(t1),Q(t0)]),k%2?CREAM:RED)}
    a.soft(50,30,14,18,'#fff7e6',.7,30).soft(118,112,18,44,'#6a2615',.45,40).soft(96,80,12,40,'#7c2a1a',.3,30);
  });
  a.fur(back,20,56,7,'#b96a3c',.8,.3);
  // the seat: canvas between the rails, stripes running front to back, sagging at the front
  const seat=S([[114,120],[160,112],[188,108],[192,126],[184,144],[156,156],[126,156],[118,140]]);
  a.p(seat,CREAM);
  a.clip(seat,()=>{
    // stripes run from the back rail (left) to the front edge (right)
    for(let k=0;k<6;k++){const t0=-.1+k*.2,t1=t0+.2;a.p(S([lerp([112,118],[190,108],t0),lerp([112,118],[190,108],t1),lerp([118,150],[184,146],t1),lerp([118,150],[184,146],t0)]),k%2?CREAM:RED)}
    a.soft(150,112,30,8,'#fff7e6',.6,-8).soft(152,150,36,10,'#6a2615',.45,-6);
  });
  // the near rail, outside the back on the left, and the footrest
  a.limb([[20,14,5],[60,66,4.5],[106,150,4],[116,158,3]],wood);
  a.line('M24 20L108 150','#f5d7a6',1.2,.6);
  // footrest: a canvas strip hung from the seat front, with red stripes and a wooden end bar
  a.p('M184 112L200 144L193 156L178 126Z',CREAM);
  a.line('M187 116L197 140','#d8472f',3,.9);
  a.limb([[184,110,2.6],[196,150,2.4]],wood);
  // X legs: far one under, near one over, pivot in the middle
  a.limb([[120,150,4.5],[152,182,4],[196,212,3.5]],wood);
  a.limb([[108,184,2.8],[178,184,2.8]],woodFar);
  a.e(146,176,4.5,4.5,'#3e2412').e(145,175,2,2,'#c9955a');
  list.push({id:'deckchair',label:'Deckchair',finish:'vinyl',w:210,h:220,svg:a.out()});
}
{ // ---- diamond kite, foil. Real: four panels split by two crossed spars, a diamond sail, a ribbon tail with bows.
  // Five things: four bright panels, the crossed spars, the diamond outline, the ribbon tail, the bows along it.
  // Could be mistaken for a playing card or a paper sail (a pennant): the spars and the long tail with bows say kite.
  const a=A(220,280);
  const KC=[110,128];
  // straight edges: plain path strings, so the corners stay sharp
  const dia='M110 8L212 128L110 206L8 128Z';
  const panel=(c)=>a.lg(20,8,200,206,[c[0],0],[c[1],.5],[c[2],1]);
  const RED=['#ff9a88','#e8343a','#8e1020'],YEL=['#fff6b0','#ffd21f','#b88a00'],TUR=['#a6f4ea','#18b6c0','#0b5f6e'],ORA=['#ffcf9e','#ff7a2a','#a8400c'];
  a.p('M110 128L110 8L8 128Z',panel(RED));
  a.p('M110 128L110 8L212 128Z',panel(YEL));
  a.p('M110 128L212 128L110 206Z',panel(TUR));
  a.p('M110 128L110 206L8 128Z',panel(ORA));
  a.clip(dia,()=>{
    a.soft(56,52,30,22,'#ffffff',.6,-40).soft(170,196,44,30,'#0a2f36',.35,-30).soft(160,60,20,14,'#ffffff',.5,-30);
  });
  // spars, crossed at the middle, with a small light line on each
  a.limb([[110,8,1.8],[110,128,1.8],[110,206,1.8]],'#6b4a2c');
  a.limb([[8,128,1.8],[110,128,1.8],[212,128,1.8]],'#6b4a2c');
  a.line('M110 12 L110 202M12 128 L208 128','#f7e4c0',.8,.6);
  // the outline, darker at the edges
  a.line(dia,'#4a1a10',2.2,.7);
  a.e(110,8,3,3,'#6b4a2c');
  // tail: ribbon from the bottom point, curling close to the kite
  const tail=a.limb([[110,206,1.4],[98,226,2.8],[114,248,2.8],[100,270,2.2]],'#e8343a');
  a.line(tail,'#8e1020',.8,.6);
  // bows on the tail
  const bow=(x,y,c)=>{const g=a.rg(x-4,y-3,12,c[0],c[1],c[2]);a.e(x-8,y,7,4.5,g,-35).e(x+8,y,7,4.5,g,35).e(x,y,3,3,'#7a1a1a');};
  bow(96,228,YEL);
  bow(108,252,TUR);
  list.push({id:'kite',label:'Diamond kite',finish:'foil',w:220,h:280,svg:a.out()});
}
{ // ---- swimming ring, puffy. Real: a round inflatable tube lying at an angle, pink and white panels with seams, a valve on the front, a shiny top, the far inner wall through the hole.
  // Five things: the round tube with its hole, pink and white panels, seams between them, the valve, the shine along the top.
  // Could be mistaken for a tyre or a lifebuoy: the valve and the panels say inflatable ring; a lifebuoy is red and white with no panels.
  const a=A(200,160);
  const C=[100,80],PHI=-12*Math.PI/180,RO=[92,72],RI=[44,36];
  const rot=(x,y)=>{const c=Math.cos(PHI),s=Math.sin(PHI);return [C[0]+x*c-y*s,C[1]+x*s+y*c]};
  const pt=(r,t)=>rot(r[0]*Math.cos(t),r[1]*Math.sin(t));
  // one panel of the tube, between angles t0 and t1: outer edge out, inner edge back
  const seg=(t0,t1)=>{let d='';for(let i=0;i<=12;i++){const p=pt(RO,t0+(t1-t0)*i/12);d+=(i?'L':'M')+n(p[0])+' '+n(p[1])}for(let i=12;i>=0;i--){const p=pt(RI,t0+(t1-t0)*i/12);d+='L'+n(p[0])+' '+n(p[1])}return d+'Z'};
  const pinkG=a.lg(40,20,170,140,['#ffb3c4',0],['#f2587a',.5],['#a52742',1]);
  const whiteG=a.lg(40,20,170,140,['#ffffff',0],['#fbf3ee',.55],['#c9c3cf',1]);
  // far inner wall: a crescent at the top of the hole, bounded below by the hole's edge shifted down (no straight cut)
  const ptS=(r,t,dy)=>rot(r[0]*Math.cos(t),r[1]*Math.sin(t)+dy);
  let cr='M'+pt(RI,Math.PI).map(n).join(' ');
  for(let i=1;i<=12;i++){const p=pt(RI,Math.PI+Math.PI*i/12);cr+='L'+n(p[0])+' '+n(p[1])}
  for(let i=12;i>=0;i--){const p=ptS(RI,Math.PI+Math.PI*i/12,13);cr+='L'+n(p[0])+' '+n(p[1])}
  a.p(cr+'Z',a.lg(100,40,100,78,['#7d2440',0],['#c9708a',.6],['#f0b9c7',1]));
  // eight panels, alternating pink and white
  for(let i=0;i<8;i++)a.p(seg(i*Math.PI/4,(i+1)*Math.PI/4),i%2?whiteG:pinkG);
  // seams where the panels meet
  let sm='';for(let i=0;i<8;i++){const p=pt(RI,i*Math.PI/4),q=pt(RO,i*Math.PI/4);sm+=`M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`}
  a.line(sm,'#9a3a58',1.2,.8);
  // shade on the lower right of the tube, shine on the top left
  for(let i=0;i<8;i++){const m=pt([68,54],(i+.5)*Math.PI/4);if(i>=1&&i<=3)a.soft(m[0],m[1],18,9,'#6b1b33',.22,-30)}
  const sh=pt([68,54],-2.36);a.soft(sh[0],sh[1],18,6,'#ffffff',.9,-30);
  const sh2=pt([68,54],-1.9);a.soft(sh2[0],sh2[1],10,3,'#ffffff',.8,-30);
  // outline of both edges
  let oo='',ii='';for(let i=0;i<=32;i++){const p=pt(RO,i*Math.PI/16),q=pt(RI,i*Math.PI/16);oo+=(i?'L':'M')+n(p[0])+' '+n(p[1]);ii+=(i?'L':'M')+n(q[0])+' '+n(q[1])}
  a.line(oo+'Z','#6d1d36',1.8,.6).line(ii+'Z','#6d1d36',1.4,.6);
  // valve on the front of the tube
  const v=pt([68,54],Math.PI/2);a.e(v[0],v[1]+3,6,4,'#8c857e').e(v[0],v[1]-1,6,4.5,'#e7e2db').e(v[0],v[1]-1,2.6,2,'#6c6660');
  list.push({id:'swim-ring',label:'Swimming ring',finish:'puffy',w:200,h:160,svg:a.out()});
}
{ // ---- surfboard, vinyl. Longboard: rounded nose, wide middle, rounded square tail, a wooden stringer down the middle, coral rail stripes, the fin at the tail.
  // Five things: the rounded nose, the stringer, the coral rail stripes, the fin, the cream deck.
  // Could be mistaken for a paddle or a long plank: the coral rails and the fin at the tail say surfboard.
  const a=A(110,310),CORAL='#ff7a66';
  const R=[[55,8],[70,12],[82,36],[92,80],[99,140],[101,200],[99,250],[94,282],[80,300],[55,304]];
  const mir=P=>P.slice().reverse().map(p=>[110-p[0],p[1]]);
  const outline=S(R.concat(mir(R).slice(1,-1)));
  a.p(outline,a.lg(20,0,96,300,['#fffaf0',0],['#f3e4c4',.5],['#cba77c',1]));
  a.clip(outline,()=>{
    // coral rail stripes, each side, following the outline inward
    const side=R.map(p=>[55+(p[0]-55)*.8,p[1]]);
    a.line(S(side,false),CORAL,7).line(S(mir(side).reverse(),false),CORAL,7);
    a.soft(30,120,10,120,'#ffffff',.6,0).soft(90,220,12,70,'#a77a4c',.4,0);
    // grain on the deck
    a.line('M40 60Q42 150 38 250M70 80Q68 180 72 260','#d7bd92',.8,.5);
  });
  a.line(outline,'#b58a5a',2,.6);
  // wooden stringer down the middle
  const wood=a.lg(50,0,60,300,['#f3d28f',0],['#c98a4f',.5],['#8d5530',1]);
  a.limb([[55,18,2.2],[55,150,2],[55,296,1.8]],wood);
  a.line('M53.6 22V290','#fff0c8',.8,.6);
  // the fin at the tail
  const fin=S([[55,250],[62,272],[64,296],[55,290],[46,296],[48,272]]);
  a.p(fin,a.lg(46,250,64,296,['#6fa9b3',0],['#2f6a76',.6],['#1d4850',1]));
  a.line('M53 258Q55 270 55 288','#9cc7cc',1,.7);
  list.push({id:'surfboard',label:'Surfboard',finish:'vinyl',w:110,h:310,svg:a.out()});
}
{ // ---- straw sun hat, paper. Real: a wide brim with its edge drooping, a round crown, a woven straw texture, a blue ribbon with a tie at one side.
  // Five things: the wide brim, the crown, the woven straw, the blue band, the ribbon tails and bow.
  // Could be mistaken for a flying saucer or a lampshade: the woven weave and the ribbon with its tails say hat.
  const a=A(210,130);
  const STRAW=a.lg(20,30,190,110,['#fbe6a6',0],['#e2b766',.5],['#b07a36',1]);
  const CROWN=S([[60,96],[64,48],[80,20],[105,8],[130,20],[146,48],[150,96]]);
  // the back of the brim, then the crown on it
  a.e(105,92,100,30,STRAW);
  a.p(CROWN,a.lg(60,8,150,96,['#fff0c4',0],['#e3b96b',.5],['#9a6a2e',1]));
  a.clip(CROWN,()=>{
    let g1='',g2='';
    for(let y=14;y<100;y+=6)for(let x=56;x<156;x+=6){const o=((y/6|0)%2)*3;g1+=`M${x+o} ${y}l4 0`;g2+=`M${x+o+2} ${y+2}l0 2`}
    a.line(g1,'#a97a3a',1,.45).line(g2,'#fff1c4',1,.45);
    a.soft(80,36,18,18,'#fff7dd',.7,0).soft(138,70,18,40,'#7a4a1c',.5,0);
  });
  // the brim top: weave, light on the top, shade near the crown
  a.clip('M5 92A100 30 0 1 0 205 92A100 30 0 1 0 5 92Z',()=>{
    let g1='';for(let y=64;y<124;y+=6)for(let x=8+(y/6|0)%2*3;x<204;x+=6){g1+=`M${x} ${y}l4 0`}
    a.line(g1,'#a97a3a',1,.35);
    a.soft(70,76,40,8,'#fff7dd',.6,-4).soft(170,110,30,10,'#8a5a22',.5,-6);
  });
  // the front edge of the brim droops: a darker lower edge
  a.line('M5 92Q105 130 205 92','#8a5a22',2.2,.7);
  a.line('M5 92Q105 56 205 92','#fff0c4',1.2,.6);
  // the blue band round the crown, a tie and bow at the right
  const band=S([[60,72],[105,62],[150,72],[151,86],[105,76],[60,86]]);
  a.p(band,a.lg(60,62,150,86,['#6fa8e6',0],['#2f6fb8',.6],['#1d4a84',1]));
  a.line('M64 79Q105 70 147 79','#bfe0ff',1,.6);
  const tail=(pts,c)=>a.limb(pts,c);
  tail([[136,80,3],[146,98,3.2],[150,116,2.6]],'#2f6fb8');
  tail([[138,82,3],[154,96,3],[160,112,2.4]],'#1d4a84');
  a.e(140,76,8,5,a.rg(138,74,10,'#8fc2f2','#1d4a84'),-30).e(150,74,7,4.5,a.rg(148,72,9,'#8fc2f2','#1d4a84'),30).e(145,76,2.6,2.6,'#163a68');
  list.push({id:'sunhat',label:'Straw sun hat',finish:'paper',w:210,h:130,svg:a.out()});
}
{ // ---- three cockle shells, vinyl. Real: round fan shells with a hinge (the umbo) at the narrow end and radiating ribs; one turned to show its pale inside.
  // Five things: the umbo at the top, the radiating ribs, the rounded fan, the growth rings, the pale inside of the third shell with its rim.
  // Could be mistaken for a scallop or a fan-shaped leaf: a cockle is nearly round with a hinge and no ear wings, and the ribs run from the hinge.
  const a=A(180,120);
  // a shell: apex (ax,ay) is the hinge; r is the radius of the fan; rot in degrees
  const shell=(ax,ay,r,rot,cols,inside)=>{
    const c=Math.cos(rot/57.3),s=Math.sin(rot/57.3);
    const T=(x,y)=>[ax+x*c-y*s,ay+x*s+y*c];
    // a cockle is a little wider than it is tall: the fan spreads to 1.1 r on each side
    const E=(f,k=1)=>T(Math.sin(f)*r*1.1*k,(r+Math.cos(f)*r*.92)*k);
    // the crenulated rim: one bump per rib, the ribs' ends stand out
    const rim=f=>1+.07*Math.pow(Math.abs(Math.sin(f*7.2)),3);
    const F=[];for(let i=0;i<=72;i++)F.push(-2.62+5.24*i/72);
    let o='M'+n(ax)+' '+n(ay);for(const f of F){const p=E(f,rim(f));o+=`L${n(p[0])} ${n(p[1])}`}
    o+='Z';
    const g=a.lg(ax-r*.7,ay,ax+r*.6,ay+2*r,[cols[0],0],[cols[1],.5],[cols[2],1]);
    a.p(o,inside?a.lg(ax-r*.6,ay,ax+r*.6,ay+2*r,['#ffffff',0],['#f8ecec',.5],['#d9b4bc',1]):g);
    // ribs from the hinge to the edge, and growth rings
    let ribs='',rings='';
    for(let k=0;k<13;k++){const f=-2.62+5.24*k/12;const p=E(f),q=E(f,.25);ribs+=`M${n(q[0])} ${n(q[1])}L${n(p[0])} ${n(p[1])}`}
    for(const kk of[.5,.75]){let d='';for(const f of F){const p=E(f,kk);d+=(d?'L':'M')+n(p[0])+' '+n(p[1])}rings+=d}
    a.clip(o,()=>{a.soft(ax-r*.4,ay+r*.8,r*.35,r*.6,'#ffffff',.5,-10).soft(ax+r*.5,ay+r*1.5,r*.5,r*.35,inside?'#b98a96':cols[2],.5,-20)});
    if(!inside)a.line(ribs,cols[2],1.4,.55);
    a.line(rings,inside?'#c99aa4':cols[2],1,.45);
    // the edge
    a.line(o,inside?'#a8687a':cols[2],1.8,.7);
    // the hinge
    const h=T(0,0);a.e(h[0],h[1]+2,3.5,3,inside?'#8a5566':cols[2]).e(h[0]-.6,h[1]+1,1.6,1.4,'#fff',0,.7);
  };
  const CREAM=['#fffaf0','#f1e4cc','#b9a58a'],APR=['#ffd9b5','#f5a56c','#b35f2e'],ROSE=['#ffe3e8','#f0a3b0','#a5505f'];
  shell(68,6,42,25,CREAM,false);
  shell(106,6,44,-25,APR,false);
  shell(136,56,28,-12,ROSE,true);
  list.push({id:'cockle-shells',label:'Cockle shells',finish:'vinyl',w:180,h:120,svg:a.out()});
}
module.exports=list;
