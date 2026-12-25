const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- spring lamb, standing, head up. Five things: curly white fleece, black face, black legs and ears, short tail, a short blunt face.
  // Could be mistaken for a goat or a poodle; the short legs, the blunt face and the curly fleece prevent it.
  const a=A(190,180);a.raw('<g transform="translate(-30 -26.6) scale(1.15)">');const W=['#fffdf7','#efe9dc','#bfb6a5'],K=['#3a322d','#231d1a','#0f0c0b'];
  const z=a.quad({x:82,base:172,h:98,len:.92,depth:.6,leg:.08,rump:.94,neck:[58,.38],neckW:[.6,.42],head:[22,.36],type:'cow',muzzle:.9,foot:'hoof',shag:1.6,
    col:W,legCol:K,headCol:K,footCol:'#231d1a',
    marks(part,s,at,pts){
      if(part==='body'){a.fur(s,130,(x,y)=>-70,5,'#cfc5b2',1.5,.6);a.fur(s,80,(x,y)=>-60,4,'#ffffff',1.6,.9);a.fur(s,50,(x,y)=>-110,4,'#a79c8c',1.2,.4)}
      if(part==='head'){a.soft(...at(.4,-.2),10,6,'#5a4c44',.5,0)}
    }});
  // near ear: short, sideways, from the back of the head
  const ear=S([z.at(.34,.26),z.at(.12,.46),z.at(-.1,.5),z.at(-.38,.46,1),z.at(-.14,.32),z.at(.06,.18)]);
  a.p(ear,a.lg(...z.at(.1,.8),...z.at(-.4,.4),['#4a413b',0],['#231d1a',.6],['#0f0c0b',1]));
  a.line(S([z.at(.22,.36),z.at(-.04,.52),z.at(-.34,.6)],false),'#6b5f58',1.6,.7);
  a.eye(...z.eye,3.2,'#2b2019');
  a.e(...z.at(.97,.02),1.8,1.4,'#0c0908');
  // tail: a small tuft of curls
  const[tx,ty]=z.tail;a.p(furry(S([[tx-2,ty-6],[tx+7,ty-9],[tx+12,ty-2],[tx+8,ty+5],[tx,ty+4]]),3,2.6,.8),W[0]);
  a.fur(S([[tx-2,ty-6],[tx+7,ty-9],[tx+12,ty-2],[tx+8,ty+5],[tx,ty+4]]),8,40,3,W[2],1,.8);
  a.clip(z.body,()=>{a.soft(z.withers[0]+20,z.withers[1]+30,40,14,W[2],.45,-10).soft(z.withers[0]-20,z.withers[1]+60,20,10,W[2],.35,0)});
  a.raw('</g>');
  list.push({id:'lamb',label:'Spring lamb',finish:'puffy',w:190,h:180,svg:a.out()});
}
{ // ---- bullfinch, male, perched on a blossom twig. Five things: rose-red breast, black cap and bib, grey back, stubby black bill, white rump.
  // Could be mistaken for a robin or a bunting; the black cap and stubby bill prevent it.
  const a=A(160,160);
  // twig behind the feet, with three blossoms and a bud
  const tw=S([[6,146],[40,143],[90,142],[130,136],[152,130],[154,135],[130,142],[90,147],[40,149],[6,152]]);
  a.p(tw,a.lg(0,134,0,156,['#8a6a52',0],['#5b4330',.6],['#3a2a1e',1]));
  a.line('M10 145Q60 143 120 137M70 142Q100 141 130 134','#c9a98c',1,.7);
  const bl=(x,y,r)=>{ for(let i=0;i<5;i++){const t=i*72+10;a.e(x+Math.cos(t/57.3)*r*.9,y+Math.sin(t/57.3)*r*.9,r*.62,r*.5,'#f6b8c2',t,.95)} a.e(x,y,r*.28,r*.28,'#c0304a')};
  bl(130,116,6.5); bl(143,124,5.5); bl(30,135,4.5);
  const z=a.bird({x:78,y:72,L:84,tilt:28,fat:.6,neck:[64,.2,.34],head:.23,bill:[.13,.1,0],billCol:['#3e3d3c','#161514'],tail:.4,tailW:.14,legs:.26,legW:.03,legCol:'#5a4636',perch:138,wingL:.6,
    col:['#b9bdc0','#8e9598','#5b6266'],belly:['#f7b3a6','#dd5f58','#9d2a27'],wing:['#6c7377','#464c51','#262a2d'],headCol:['#3b3e42','#1f2124','#0c0d0e'],tailCol:['#4a4f54','#2c3135','#17191b'],
    marks(part,s,o){
      if(part==='body'){a.fur(s,50,(x,y)=>-30,4,'#ffffff',1.2,.5);a.fur(s,40,(x,y)=>-30,4,'#7d1f1d',1.2,.5)}
      if(part==='wing'){a.line('M96 74Q104 84 116 92','#f4f2ea',2.4,.95)}
    }});
  a.eye(z.eye[0],z.eye[1],2.8,'#14100d');
  list.push({id:'bullfinch',label:'Bullfinch',finish:'vinyl',w:160,h:160,svg:a.out()});
}
{ // ---- bumblebee, side view, fat and furry. Five things: black fur body, two gold bands, white tail tuft, two pairs of see-through wings, six legs.
  // Could be mistaken for a fly or a beetle; the gold bands, fur and the white tail prevent it.
  const a=A(150,130);a.raw('<g transform="translate(-6 1)">');const K=['#4a4541','#1d1a18','#060505'],G=['#ffe27a','#f2b51c','#a46d0a'];
  const wing=(s,op)=>{a.p(s,a.lg(60,8,110,46,['#ffffff',0],['#e3f3fb',.6],['#9cc7dc',1]),'opacity="'+op+'"');a.line(s,'#6f9fb4',1.2,op*.8)};
  // far wings, then near wings, both over the back
  wing(S([[88,44],[88,22],[100,10],[118,14],[120,40],[110,48]]),.8);
  wing(S([[64,46],[60,22],[70,8],[92,10],[98,30],[96,48]]),.9);
  a.line('M74 34Q84 22 92 30M82 46Q92 32 104 30','#8fb9cb',1,.6);
  // legs: three pairs under the thorax, bent at the knee
  for(const [x,y,k] of [[56,92,0],[74,98,1],[92,100,2]]){
    const L=[[x,y,5-k*.5],[x-8+k*4,y+10,3.6],[x-12+k*6,y+20,2.6]];
    a.p(a.limb(L),'#1d1a18');
    a.line(S([[x-2,y+2],[x-8+k*4,y+10]],false),'#6b645e',1,.7);
  }
  // tail tuft, white and fluffy, then the body and head
  const tail=S([[122,58],[136,50],[145,58],[146,72],[141,86],[130,90],[120,80]]);
  a.p(furry(tail,4,3,.7),a.lg(122,50,146,90,['#ffffff',0],['#f1f4f6',.6],['#b8c6cf',1]));
  const body=S([[48,64],[58,46],[80,38],[102,40],[120,50],[130,64],[128,82],[116,96],[92,102],[66,100],[52,90],[46,76]]);
  a.p(furry(body,5,3.4,.9),a.lg(48,38,128,100,[K[0],0],[K[1],.55],[K[2],1]));
  a.clip(body,()=>{
    a.p(S([[82,36],[90,34],[96,104],[84,104]]),a.lg(82,36,96,104,[G[0],0],[G[1],.5],[G[2],1])).line('M86 38L90 104','#fff3b0',1.2,.5);
    a.p(S([[104,42],[112,44],[120,92],[110,94]]),a.lg(104,42,120,92,[G[0],0],[G[1],.5],[G[2],1])).line('M108 44L114 94','#fff3b0',1.2,.5);
    a.soft(72,52,14,8,'#8d8580',.5,-20).soft(106,62,8,14,'#000000',.4,0);
    let d='';for(let i=0;i<40;i++){const x=54+(i%8)*9,y=50+Math.floor(i/8)*11;d+=`M${x} ${y}l2 -4`}a.line(d,'#615a54',1.2,.5);
  });
  // head: a black round head, two big eyes with catch-light, short antennae
  const head=S([[16,64],[22,50],[36,44],[50,50],[54,64],[50,80],[36,86],[20,80]]);
  a.p(furry(head,4,2.6,.8),a.rg(30,56,26,K[0],K[2]));
  a.clip(head,()=>{a.soft(30,52,12,8,'#8d8580',.6,-20)});
  a.e(32,62,7,8,'#2a2a2c').e(30,60,2.2,2.2,'#ffffff');
  a.line('M28 46Q24 34 18 30M36 46Q40 36 46 30','#1d1a18',1.6);
  a.line(body,'#050404',1.2,.6);
  a.raw('</g>');
  list.push({id:'bumblebee',label:'Bumblebee',finish:'puffy',w:150,h:130,svg:a.out()});
}
{ // ---- brown hare, sitting alert on its haunches. Five things: very long ears with black tips, amber eye, russet fur, pale belly, long hind foot.
  // Could be mistaken for a rabbit; the long black-tipped ears, larger size and the long hind foot prevent it.
  const a=A(180,240),R1=['#e9bd92','#b87a42','#6e4220'];
  const z=a.sit({x:40,base:231,h:126,wide:1.05,leg:.095,head:[24,.5],neck:[72,.2],neckW:[.46,.34],type:'deer',arms:'belly',
    tail:[[140,202,10],[156,200,9],[170,197,7]],
    col:R1,legCol:R1,headCol:R1,
    marks(part,s,at){
      if(part==='body'){a.soft(84,150,22,40,'#fbf1e2',.85,0);a.fur(s,70,(x,y)=>-75,8,R1[2],1.4,.6)}
      if(part==='thigh'){a.fur(s,36,(x,y)=>-40,6,R1[2],1.2,.5)}
      if(part==='head'){a.soft(...at(.3,-.15),14,7,'#f6e7d4',.9,0)}
    }});
  // far ear behind the near one, then the near ear: long, tapering, black tip
  const ear=(k,dark)=>{const p=[z.at(.3+k,.2),z.at(.06+k,.6),z.at(-.02+k,1.0),z.at(-.06+k,1.24,1),z.at(.1+k,1.1),z.at(.22+k,.6),z.at(.38+k,.3)];
    a.p(S(p),dark?'#8f5a2c':a.lg(...z.at(.1+k,1.2),...z.at(.3+k,.3),[R1[0],0],[R1[1],.6],[R1[2],1]));
    a.line(S([z.at(.22+k,.4),z.at(.1+k,.7),z.at(.04+k,1.0)],false),'#f5dcc0',1.2,.7)};
  ear(-.22,true);
  ear(0,false);
  a.p(S([z.at(-.04,1.0),z.at(-.06,1.24,1),z.at(.04,1.2),z.at(.02,1.0)]),'#1d1816');
  a.eye(z.eye[0],z.eye[1],3.2,'#d9962a');
  a.e(z.eye[0]+.2,z.eye[1]+.3,1.4,1.6,'#2a1a0e');
  a.e(...z.at(.98,.02),2,1.4,'#2b2222');
  list.push({id:'hare',label:'Brown hare',finish:'vinyl',w:180,h:240,svg:a.out()});
}
{ // ---- cowslips: a spray of eight nodding yellow bells on two bent stalks, over a rosette of crinkled oval leaves with visible veins. Five things: five-lobed yellow bells hanging in clusters, orange spots deep in each throat, crinkled oval leaves with veins, a pale green calyx at each bell's top, bells on both sides of the stalks.
  // Could be mistaken for a daffodil or a primrose; the hanging tubular bells in clusters and the crinkled, veined rosette prevent it.
  const a=A(150,210),Y=['#fff6b0','#ffe045','#c9980f'],G=['#9ccc5e','#6e9d3a','#3e6322'];
  const P=(cx,cy,r,s,u,v)=>{const c=Math.cos(r/57.3),sn=Math.sin(r/57.3);return [cx+s*(u*c-v*sn),cy+s*(u*sn+v*c)]};
  // a bell hangs from its attach point (0,0): narrow top, flared mouth with five shallow lobes
  const bellP=(ax,ay,r,s)=>S([[-2.5,0],[2.5,0],[5,5],[9,11],[13,17],[12.5,22],[7.5,25],[3.5,22.5],[0,26],[-3.5,22.5],[-7.5,25],[-12.5,22],[-13,17],[-9,11],[-5,5]].map(([u,v])=>P(ax,ay,r,s,u,v)));
  // a crinkled oval leaf from base (bx,by) to tip (tx,ty): wavy edge, half-width w, k wrinkles a side
  const leaf=(bx,by,tx,ty,w,k)=>{const dx=tx-bx,dy=ty-by,ux=dx/Math.hypot(dx,dy),uy=dy/Math.hypot(dx,dy),nx=-uy,ny=ux;
    const at=(t,o)=>[bx+dx*t+nx*o,by+dy*t+ny*o];
    const env=t=>Math.pow(Math.sin(Math.PI*t),.75);
    const side=sg=>{const q=[];for(let i=0;i<=k;i++){const t=i/k,wr=i>0&&i<k?(i%2?2.4:-1.8):0;q.push(at(t,sg*(w*env(t)+wr*env(t))))}return q};
    const right=side(1),left=side(-1).reverse();
    return {s:S([...right,...left.slice(1,-1)]),ang:Math.atan2(dy,dx)*57.3,at};
  };
  const lf=(bx,by,tx,ty,w,k,light)=>{const z=leaf(bx,by,tx,ty,w,k);a.p(z.s,a.lg(tx,ty,bx,by,[light,0],[G[1],.55],[G[2],1]));
    a.line(`M${bx} ${by}L${tx} ${ty}`,'#c9e88a',1.1,.65);
    for(const t of [.3,.56])for(const sg of[-1,1]){const s0=z.at(t,0),e=z.at(t+.1,sg*w*.5),c=z.at(t+.05,sg*w*.2);a.line(`M${n(s0[0])} ${n(s0[1])}Q${n(c[0])} ${n(c[1])} ${n(e[0])} ${n(e[1])}`,'#c9e88a',.8,.55)}
    return z;};
  // stalks rise from the rosette, then the leaves cover their foot
  const sA='M78 166Q74 110 86 66Q96 36 98 7',sB='M84 160Q104 124 112 96Q120 70 120 46';
  a.line(sA,'#5f8a2c',3.2).line(sB,'#5f8a2c',2.8).line(sA,'#c9e88a',.9,.8).line(sB,'#c9e88a',.8,.8);
  // rosette: back leaves, spreading outer leaves, then the upright centre leaf in front
  lf(74,200,30,110,16,8,G[0]);lf(80,200,118,108,16,8,G[0]);
  lf(72,200,6,150,19,8,G[0]);lf(80,200,140,148,19,8,G[0]);
  lf(76,200,80,94,15,7,G[1]);
  // bells, far ones first; stalk A hangs them left, stalk B right
  const bells=[[120,46,-20,1.12],[118,58,-45,1.1],[98,7,12,1.2],[96,22,40,1.3],[92,36,52,1.3],[88,50,62,1.25],[83,64,74,1.2]];
  for(const [ax,ay,r,s] of bells){
    const b=bellP(ax,ay,r,s);
    a.p(b,a.lg(...P(ax,ay,r,s,-8,8),...P(ax,ay,r,s,8,22),[Y[0],0],[Y[1],.55],[Y[2],1]));
    a.clip(b,()=>{a.e(...P(ax,ay,r,s,-5,8),4*s,2.6*s,'#fffbe0',r,.85);
      a.e(...P(ax,ay,r,s,3,16),6.5*s,5*s,'#c97a12',r,.45);
      for(const [u,v] of [[-5,15],[5,15],[0,20]]){a.e(...P(ax,ay,r,s,u,v),1.6*s,2*s,'#e0701e',r,.95)}
});
    a.e(...P(ax,ay,r,s,0,1),3*s,2*s,G[1],r);
  }
  list.push({id:'cowslip',label:'Cowslips',finish:'vinyl',w:150,h:210,svg:a.out()});
}
{ // ---- nest with four blue eggs: a cup of woven twigs and moss, seen from a little above. Five things: woven twigs in rows, moss on the outside, a dark cup inside, four sky-blue eggs with dark specks, a rim.
  // Could be mistaken for a bowl or a basket; the eggs, the dark cup and the twigs prevent it.
  const a=A(210,130);a.raw('<g transform="translate(105 66) scale(1.08 1.12) translate(-105 -66)">');const T=['#c9a57a','#9b7650','#5e4128'],M='#6f8a3c';
  const cup=S([[14,48],[30,26],[70,15],[105,14],[140,15],[180,26],[196,48],[186,72],[160,98],[105,118],[50,98],[24,72]]);
  a.p(cup,a.lg(14,14,196,118,[T[0],0],[T[1],.5],[T[2],1]));
  a.clip(cup,()=>{
    // woven rows: short strokes that dip and cross, dark and light
    let d='',l='';for(let r=0;r<6;r++)for(let i=0;i<14;i++){const x=20+i*13+(r%2)*6,y=34+r*11;d+=`M${n(x)} ${n(y)}q6 -3 12 1`;l+=`M${n(x+3)} ${n(y+5)}q6 -3 12 1`}
    a.line(d,T[2],1.6,.55).line(l,'#e8d2ae',1.2,.45);
    a.soft(70,110,70,12,M,.8,0).soft(150,100,40,10,M,.7,-10).soft(30,80,16,12,M,.8,0);
    a.soft(105,20,50,6,'#f5e2bf',.7,0);
  });
  a.line(cup,T[2],2,.8);
  // inside the cup: a dark hollow, then the eggs sitting in it
  const hole=S([[30,48],[48,35],[105,27],[162,35],[180,48],[162,60],[105,67],[48,60]]);
  a.p(hole,a.lg(30,27,180,67,['#2a1a0e',0],['#4a2f18',.6],['#1d120a',1]));
  a.soft(105,58,55,6,'#7a5230',.4,0);
  const eggs=[[64,46,0],[90,44,1],[118,44,2],[144,46,3]];
  for(const [x,y,k] of eggs){
    const e=S([[x-11,y+2],[x-9,y-10],[x-3,y-16],[x+4,y-16],[x+9,y-10],[x+11,y+2],[x+8,y+13],[x,y+17],[x-8,y+13]]);
    a.p(e,a.lg(x-8,y-14,x+8,y+14,['#d7f0fa',0],['#8fd0ea',.45],['#3f8fb8',.85],['#2a6a8e',1]));
    a.clip(e,()=>{a.soft(x-5,y-8,4,6,'#ffffff',.85,0).soft(x+7,y+8,5,7,'#1e4f6e',.5,0);
      let d='';for(let i=0;i<7;i++){const sx=x-7+((i*5+k*3)%14),sy=y-10+((i*7+k*4)%20);d+=`M${sx} ${sy}l.8 .6`}a.line(d,'#1d3346',2.6,.8)});
  }
  // front wall of the cup in front of the eggs: its near rim
  const front=S([[24,72],[50,60],[105,67],[162,60],[186,72],[160,98],[105,118],[50,98]]);
  a.p(front,a.lg(24,60,186,118,[T[0],0],[T[1],.45],[T[2],1]),'opacity=".0"');
  a.line(S([[30,70],[60,64],[105,68],[150,64],[180,70]],false),T[2],1.6,.8).line(S([[34,76],[60,70],[105,74],[150,70],[176,76]],false),'#e8d2ae',1,.5);
  a.line(S([[48,60],[105,67],[162,60]],false),'#3a2514',2,.9);
  a.line(S([[22,62],[40,40],[105,20],[170,40],[188,62]],false),'#e8d2ae',1.6,.55);
  a.raw('</g>');
  list.push({id:'bird-nest',label:'Nest with blue eggs',finish:'paper',w:210,h:130,svg:a.out()});
}
module.exports=list;
