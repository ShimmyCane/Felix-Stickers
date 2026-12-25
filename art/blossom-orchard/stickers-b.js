// Spring in the Blossom Orchard, stickers part b. Six: goldfinch, apple blossom, mole, green woodpecker, tulip basket, orange-tip.
// Look: node tools/build_set.js blossom-orchard look b <folder> [id]
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
{ // ---- goldfinch on a teasel head, foil. Five things: red face, black cap and nape, white cheek, gold wing bar on black wings, buff breast and a pale horn bill.
  // Could be mistaken for a sparrow or a bullfinch: the red face and the gold bar prevent it.
  const a=A(170,150);
  // teasel head: an ovoid of dry brown bracts with spines curving out, under the bird's feet
  const T0=[[86,104],[96,105],[103,112],[106,124],[104,136],[97,143],[86,145],[76,143],[70,135],[68,123],[70,112],[77,105]];
  const spines=[[70,118,58,108],[70,128,58,122],[106,116,118,106],[106,126,120,122],[84,104,80,88],[93,104,100,90],[76,108,64,100],[99,110,112,102]];
  for(const[x0,y0,x1,y1]of spines){a.line(`M${x0} ${y0}L${x1} ${y1}`,'#6e5a3a',3.2);a.line(`M${x0} ${y0}L${x1} ${y1}`,'#b8a36e',1.2,.8)}
  const td=S(T0);a.p(td,a.lg(68,104,106,145,['#d8c58a',0],['#a58e55',.5],['#5d4a2c',1]));
  a.clip(td,()=>{a.soft(80,116,9,14,'#f3e6b4',.7,10).soft(96,134,7,12,'#33261a',.6,0);a.line('M80 108Q79 124 84 142M92 106Q94 124 90 143','#4c3b22',1.2,.7)});
  // the bird: a perched goldfinch, leaning forward
  const b=a.bird({x:86,y:73,L:100,tilt:35,fat:.5,neck:[40,.08,.3],head:.24,bill:[.2,.08,0],billCol:['#f2e4cc','#b9a58a'],billDown:4,tail:.4,tailW:.12,legs:.22,legW:.03,legCol:'#8e6d52',perch:102,toe:.12,wingL:.6,
    col:['#c9a06a','#a77d4e','#6c5030'],belly:['#f7ecd4','#e4cfa6','#b09470'],wing:['#2b2623','#1f1a18','#0d0b0a'],headCol:['#f7f3e8','#e9e1cf','#b5aa98'],tailCol:['#2b2623','#1f1a18','#0d0b0a'],
    marks(part,s,{T,C,hr,N}){
      if(part==='body'){
        // black cap and nape, red face, white cheek
        a.p(S([[C[0]-hr*1.1,C[1]-hr*.1],[C[0]-hr*.6,C[1]-hr*1.1],[C[0]+hr*.3,C[1]-hr*1.1],[C[0]+hr*1.2,C[1]-hr*.5],[C[0]+hr*.6,C[1]-hr*.3],[C[0],C[1]-hr*.4],[C[0]-hr*.6,C[1]-hr*.2]]),'#1d1a19');
        a.p(S([[C[0]+hr*.2,C[1]-hr*.5],[C[0]+hr*.9,C[1]-hr*.7],[C[0]+hr*1.2,C[1]-hr*.2],[C[0]+hr*.8,C[1]+hr*.2],[C[0]+hr*.3,C[1]+hr*.1]]),'#1d1a19');
        a.e(C[0]-hr*.72,C[1]+hr*.12,hr*.42,hr*.36,'#d7262b');
        a.e(C[0]+hr*.1,C[1]+hr*.36,hr*.5,hr*.3,'#f7f3e8');
      }
      if(part==='wing'){
        const bar=`M${T(-.08,.2).map(n).join(' ')}L${T(.22,.13).map(n).join(' ')}`;a.line(bar,'#f2c230',4.4);a.line(bar,'#fff0a0',1.4,.8);
        a.p(S([T(.42,.12),T(.6,.1),T(.6,-.06),T(.42,-.04)]),'#f7f3e8');
      }
    }});
  list.push({id:'goldfinch',label:'Goldfinch',finish:'foil',w:170,h:150,svg:a.out()});
}
{ // ---- apple blossom sprig, glitter. Five open flowers with notched pink-white petals and red-tipped stamens, three deep pink buds, fresh leaves on a dark twig.
  // Could be mistaken for cherry or plum blossom: the notch in each petal and the broad, flat opening prevent it.
  const a=A(200,170);
  const rot=(x,y,ang,cx,cy)=>[cx+x*Math.cos(ang)-y*Math.sin(ang),cy+x*Math.sin(ang)+y*Math.cos(ang)];
  const q=p=>n(p[0])+' '+n(p[1]);
  const petal=(cx,cy,R,ang,sq)=>S([[0,0],[.46,-.2],[.56,-.62],[.4,-.92],[.16,-.96],[0,-.78,1],[-.16,-.96],[-.4,-.92],[-.56,-.62],[-.46,-.2]].map(([x,y,k])=>[...rot(x*R,y*R*sq,ang,cx,cy),...(k?[k]:[])]));
  const flower=(cx,cy,R,ang,sq=1)=>{
    const g=a.rg(cx-R*.3,cy-R*.3,R*1.3,['#ffffff',0],['#fff0f3',.45],['#f7bccb',.8],['#e98aa2',1]);
    a.soft(cx+R*.2,cy+R*.45,R*.8,R*.3,'#b86a80',.35,0);
    let v='';for(let i=0;i<5;i++){const p=petal(cx,cy,R,ang+i*1.2566,sq);a.p(p,g);const t=rot(0,-R*.7,ang+i*1.2566,cx,cy),c=rot(0,-R*.12,ang+i*1.2566,cx,cy);v+=`M${q(c)}L${q(t)}`}
    a.line(v,'#e07a93',.7,.5);
    let d='',k='';for(let i=0;i<9;i++){const g2=ang+i*.698,r=rot(0,-R*.12,g2,cx,cy),s=rot(0,-R*.4,g2,cx,cy);d+=`M${q(r)}L${q(s)}`;k+=`M${q(s)}l.1 .1`}
    a.line(d,'#fbf1e4',1.1).line(k,'#b64a63',2.6);
    a.e(cx,cy,R*.13,R*.13,'#f8ecb0').e(cx-R*.04,cy-R*.04,R*.05,R*.05,'#fffbe9');
  };
  const bud=(x,y,r,ang)=>{
    const f=rot(0,r*1,ang,x,y);a.p(S([[f[0]-r*.35,f[1]-r*.1],[f[0]+r*.1,f[1]+r*.7,1],[f[0]+r*.4,f[1]-r*.1]]),'#6f9a3c');
    const b=S([[0,-1],[.58,-.4],[.62,.36],[.34,.92],[0,1.02],[-.34,.92],[-.62,.36],[-.58,-.4]].map(([u,v])=>{const X=u*r,Y=v*r*1.2;return rot(X,Y,ang,x,y)}));
    a.p(b,a.rg(x-r*.3,y-r*.4,r*1.4,['#ffd3dd',0],['#f08aa2',.5],['#b5405f',1]));
    a.line(`M${q(rot(0,-r*.9,ang,x,y))}L${q(rot(0,r*.8,ang,x,y))}`,'#a0304f',.8,.5);
  };
  const leaf=(x0,y0,x1,y1,w)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),px=-dy/L,py=dx/L,P=(t,k)=>[x0+dx*t+px*k*w,y0+dy*t+py*k*w];
    a.p(S([[...P(0,0),1],P(.25,.7),P(.6,.95),[...P(1,0),1],P(.6,-.9),P(.25,-.7)]),a.lg(x0,y0,x1,y1,'#c6e88a','#4f8a2d'));
    a.line(`M${q(P(0,0))}L${q(P(.92,0))}`,'#e5f5c0',1,.7);};
  // twig and stalks, then leaves, buds, and the flowers over them
  const twig=[[[16,160],[44,144],[76,124],[104,112]],[[104,112],[101,100],[100,92]],[[104,112],[126,96],[142,66],[150,40]],[[44,144],[36,128],[30,112]],[[104,112],[136,108],[172,102]],[[76,124],[104,130],[132,134]],[[76,124],[80,136],[84,146]],[[142,66],[168,62],[186,62]],[[104,112],[84,96],[52,48]]];
  for(const p of twig)a.line(S(p,false),'#5a4632',5.2);
  for(const p of twig)a.line(S(p,false),'#8d7656',1.6,.7);
  leaf(20,160,9,128,10);leaf(50,136,30,162,8);leaf(150,70,184,88,9);leaf(104,130,160,164,8);
  bud(132,134,9,.2);bud(84,146,8,-.3);bud(186,62,9,.5);
  flower(30,112,18,1.4,1);flower(172,102,20,.3,.9);flower(100,92,22,.5,.85);flower(150,38,30,.9,.9);flower(52,48,42,.2,1);
  list.push({id:'apple-blossom',label:'Apple blossom sprig',finish:'glitter',w:200,h:170,svg:a.out()});
}
{ // ---- mole coming up out of its molehill, seen from the front, vinyl. Five things: velvet black fur with a blue sheen, two small eyes lost in the fur, a pink snout with its nostrils, two broad pink spade paws flaring out to the sides, crumbly brown earth.
  // Could be mistaken for a seal or a bat: the spade paws held out at the heap and the pointed pink snout prevent it.
  const a=A(190,150);
  a.raw('<g transform="matrix(.947 0 0 .9454 5 -.67)">'); // fits the drawing to a 5 px margin on all sides
  // the head and shoulders, front on: a rounded dome that narrows to the snout
  const head=S([[95,8],[116,10],[134,20],[148,38],[156,58],[154,76],[146,90],[132,100],[116,106],[104,110],[95,112,1],[86,110],[74,106],[58,100],[44,90],[36,76],[34,58],[42,38],[56,20],[74,10]]);
  a.p(head,a.lg(40,6,150,110,['#646b79',0],['#363640',.5],['#141318',1]));
  a.clip(head,()=>{
    a.soft(80,28,40,14,'#a2aab9',.5,-20).soft(140,96,30,14,'#050407',.6,-20);
    a.fur(head,44,flow([[95,10,0],[60,40,-30],[40,80,-70],[95,60,0],[150,80,70],[130,40,30]]),8,'#0b0a0d',1.2,.5);
    a.fur(head,30,flow([[95,10,0],[60,40,-30],[40,80,-70],[150,80,70],[130,40,30]]),8,'#77808f',1,.35);
  });
  // two tiny eyes lost in the fur, a pink snout with nostrils at the centre
  a.e(73,56,1.8,1.6,'#0a0908').e(72.5,55.5,.6,.5,'#5a5e68').e(117,56,1.8,1.6,'#0a0908').e(116.5,55.5,.6,.5,'#5a5e68');
  a.e(95,94,8.5,6.5,a.rg(92,92,9,'#fbd0d4','#d9808d')).e(91.5,93.5,1.2,.9,'#8d4a55').e(98.5,93.5,1.2,.9,'#8d4a55');
  // the molehill: crumbs in light and dark, its top rising behind the head and sloping to each side
  const heap=S([[4,146],[6,124],[18,112],[40,108],[60,110],[78,106],[95,108],[112,106],[130,110],[150,108],[172,112],[184,124],[186,146]]);
  a.p(heap,a.lg(0,100,0,146,['#c9965f',0],['#9a6a3d',.5],['#5a3a20',1]));
  a.clip(heap,()=>{for(let i=0;i<44;i++){const x=R(4,186),y=R(100,146),r=R(2.2,4.6),cl=R()<.5?'#e2b57e':'#4a2c16';a.e(x,y,r*1.2,r,cl,R(-40,40),.85)}
    a.soft(90,102,60,7,'#e8c79a',.6,0).soft(160,140,40,8,'#2e1a0c',.6,0)});
  // the two spade paws, out to the sides and resting on the heap: broad palms, five pale claws on the outer edge (drawn first, the palm covers their roots)
  for(const[x,y,dx,dy]of[[9,128,-5,5],[11,137,-5,6],[16,144,-4,6],[24,148,-3,5]])a.line(`M${x} ${y}l${dx} ${dy}`,'#f3ead9',2.6);
  const lp=S([[50,98],[34,100],[16,108],[6,122],[6,138],[14,146],[30,146],[44,132],[56,118],[60,106]]);
  a.p(lp,a.lg(6,110,50,146,['#f4b9bf',0],['#e08f9b',.6],['#b85f6e',1])).line('M26 124Q34 120 46 112',"#a4515e",1.2,.7);
  for(const[x,y,dx,dy]of[[182,128,5,4],[180,137,5,5],[174,145,4,5],[166,149,2,4]])a.line(`M${x} ${y}l${dx} ${dy}`,'#f3ead9',2.6);
  const rp=S([[140,98],[156,100],[174,108],[184,122],[184,138],[172,146],[156,146],[146,132],[134,106]]);
  a.p(rp,a.lg(134,98,184,146,['#f4b9bf',0],['#e08f9b',.6],['#b85f6e',1])).line('M164 118Q172 124 174 136',"#a4515e",1.2,.7);
  a.raw('</g>');
  list.push({id:'mole',label:'Mole in its hill',finish:'vinyl',w:190,h:150,svg:a.out()});
}
{ // ---- green woodpecker clinging to a piece of trunk, vinyl. Five things: red crown, black mask over a grey face with a red moustache, olive-green back, yellow-green rump, stiff black-tipped tail pressed to the bark; plus a long chisel bill and grey-green underparts.
  // Could be mistaken for a green parrot or a cuckoo on a stump: the upright grip on bark and the red crown prevent it.
  const a=A(140,240);
  // the trunk: a split log piece with splintered top and bottom, bark plates standing out at the edges, furrows, lichen, and a stub on the right
  const tr=S([[40,10,1],[60,6,1],[76,12],[94,6,1],[110,10,1],[114,20],[112,40,1],[118,60],[110,80],[114,100,1],[108,120],[112,140,1],[104,160],[108,182,1],[102,206],[106,226,1],[94,234,1],[76,228],[58,234,1],[40,230],[30,234,1],[34,222],[30,200,1],[36,176],[32,150,1],[38,124],[34,100,1],[40,74],[32,52,1],[38,30]]);
  a.p(tr,a.lg(38,0,126,0,['#8f7452',0],['#6d5538',.5],['#3e2e1f',1]));
  a.clip(tr,()=>{
    a.line('M52 6V234M70 6V234M88 6V234M104 6V234','#2a1d12',1,.5);
    let d='';for(let i=0;i<40;i++){const x=R(42,124),y=R(6,234),l=R(10,30);d+=`M${n(x)} ${n(y)}q${n(R(-2,2))} ${n(l/2)} ${n(R(-1,1))} ${n(l)}`}
    a.line(d,'#2a1d12',1.5,.6);
    for(let i=0;i<8;i++)a.e(R(44,120),R(20,220),R(3,7),R(2,4),'#b8c0a4',R(-30,30),.55);
    a.soft(60,120,12,110,'#c9a878',.35,0).soft(116,120,12,110,'#261a10',.6,0);
  });
  const sub=S([[104,144],[118,140],[134,138,1],[132,146],[118,154],[104,156]]);a.p(sub,a.lg(104,138,134,156,['#7a6046',0],['#3e2e1f',1]));
  // the woodpecker: upright, head up, tail down and pressed to the bark
  const b=a.bird({x:66,y:112,L:96,tilt:70,fat:.46,neck:[62,.05,.4],head:.25,bill:[.3,.075,0],billCol:['#5e5c57','#2c2a27'],billDown:-2,tail:.46,tailW:.16,legs:.16,legW:.035,legCol:'#4b4236',perch:150,toe:.13,wingL:.7,
    col:['#8fb554','#5f8f32','#3d6020'],belly:['#d8d6b8','#b9b89a','#7e7b62'],wing:['#2b2a26','#1e1d1a','#0c0b0a'],headCol:['#a8b49a','#8c9a80','#5e6b55'],tailCol:['#2b2a26','#1e1d1a','#0c0b0a'],
    marks(part,s,{T,C,hr,N}){
      if(part==='body'){
        a.p(S([[C[0]-hr*1.1,C[1]-hr*.5],[C[0]-hr*.3,C[1]-hr*1.2],[C[0]+hr*.8,C[1]-hr*.9],[C[0]+hr*.9,C[1]-hr*.3],[C[0]+hr*.2,C[1]-hr*.3],[C[0]-hr*.8,C[1]-hr*.1]]),'#d62c2a');
        a.p(S([[C[0]-hr*1.1,C[1]+hr*.1],[C[0]-hr*.2,C[1]-hr*.1],[C[0]+hr*.5,C[1]+hr*.05],[C[0]+hr*1.1,C[1]+hr*.5],[C[0]+hr*.4,C[1]+hr*.7],[C[0]-hr*.5,C[1]+hr*.5],[C[0]-hr*1.1,C[1]+hr*.6]]),'#1d1c1a');
        a.p(S([T(.3,.22),T(.44,.2),T(.5,.02),T(.3,-.02)]),a.lg(...T(.3,.22),...T(.5,0),'#e4dc3c','#b9b52a'));
        a.p(S([[C[0]-hr*.9,C[1]+hr*.45],[C[0]-hr*.2,C[1]+hr*.25],[C[0]+hr*.2,C[1]+hr*.5],[C[0]-hr*.2,C[1]+hr*.65],[C[0]-hr*.8,C[1]+hr*.7]]),'#d62c2a');
      }
      if(part==='wing'){
        for(let i=0;i<5;i++){const u=-.2+i*.12;a.line(`M${T(u,.1).map(n).join(' ')}L${T(u+.05,-.12).map(n).join(' ')}`,'#e7e3cf',1.4,.6)}
      }
    }});
  a.e(b.eye[0],b.eye[1],3.1,3.1,'#f1efe6').e(b.eye[0],b.eye[1],2,2,'#1a1714').e(b.eye[0]-.7,b.eye[1]-.8,.7,.7,'#ffffff');
  list.push({id:'green-woodpecker',label:'Green woodpecker',finish:'vinyl',w:140,h:240,svg:a.out()});
}
{ // ---- willow basket of tulips, vinyl. Five things: a woven willow basket with a rim, a looped handle, seven tulips in red, yellow and pink with pointed three-part heads, green strap leaves at the rim, dark inside the basket.
  // Could be mistaken for a bucket of flowers or a bunch in a vase: the woven pattern and the handle arch prevent it.
  const a=A(210,200);
  a.raw('<g transform="matrix(.99 0 0 1.027 1.04 -.135)">'); // fits the drawing to a 5 px margin on all sides
  // the handle, behind everything: a thick arch with its own shade
  const hd=S([[30,114],[34,60],[60,22],[105,10],[150,22],[176,60],[180,114]],false);
  a.line(hd,'#5e4220',9).line(hd,'#b58d52',5.5).line(S([[27,106],[30,62],[55,24],[104,12]],false),'#e8cc8f',1.6,.7);
  // the inside of the basket, dark, and the stems that rise out of it
  a.e(105,112,88,8,'#3d2a12');
  const T=[[22,94,1.0,'#d7322c',30],[62,58,1.05,'#f2c230',60],[100,48,1.2,'#d7322c',100],[136,60,1.05,'#f08aa6',136],[172,44,1.05,'#f2c230',170],[190,88,.95,'#d7322c',182],[80,88,.9,'#f08aa6',84]];
  for(const[hx,hy,k,c,bx]of T)a.line(S([[bx,120],[(bx+hx)/2,(hy+100)/2],[hx,hy+4]],false),'#5f8c3a',3.4);
  // strap leaves, springing from the rim
  const leaf=(x0,y0,x1,y1,w)=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),px=-dy/L,py=dx/L,P=(t,k)=>[x0+dx*t+px*k*w,y0+dy*t+py*k*w];
    a.p(S([[...P(0,0),1],P(.3,.6),P(.7,.6),[...P(1,0),1],P(.7,-.6),P(.3,-.6)]),a.lg(x0,y0,x1,y1,'#a6d26c','#4a7e2c'));a.line(`M${P(0,0).map(n).join(' ')}L${P(.93,0).map(n).join(' ')}`,'#d9efa6',1,.6)};
  leaf(20,116,4,80,8);leaf(42,116,30,70,7);leaf(160,116,190,72,8);leaf(176,116,206,100,6);
  // the basket body: a tapering box, woven in an over-under check, shaded from the upper left
  const bk=S([[18,112,1],[192,112,1],[186,190,1],[24,190,1]]);
  a.p(bk,a.lg(18,112,192,190,['#e0c084',0],['#b68d4f',.5],['#6e4c25',1]));
  a.clip(bk,()=>{let d1='',d2='';for(let r=0;r<10;r++)for(let c=0;c<20;c++){const x=20+c*8.5,y=116+r*7.5;if((r+c)%2)d1+=`M${n(x)} ${n(y+3.5)}h8.5`;else d2+=`M${n(x+4)} ${n(y)}v7.5`}
    a.line(d1,'#f3dfa8',2.4,.85).line(d2,'#5a3c1a',2.4,.85);a.soft(70,130,60,10,'#fff3cf',.5,0).soft(170,176,40,10,'#3e2a12',.55,0)});
  // the rim: a round band at the top of the weave
  const lip='M17 112A88 8 0 0 0 193 112V120A88 9 0 0 1 17 120Z';a.p(lip,a.lg(17,104,193,122,['#f6e2aa',0],['#c49a57',.5],['#7a5628',1]));a.line('M17 112A88 8 0 0 0 193 112','#5a3c1a',1.4,.7);
  // the tulips: three petals, pointed tips, lit from the upper left
  const head=(hx,hy,k,c)=>{const P=[[-12,2],[-15,-10],[-12,-22,1],[-6,-16],[0,-28,1],[6,-16],[12,-22,1],[15,-10],[12,2],[0,8]].map(([x,y,f])=>[hx+x*k,hy+y*k,...(f?[1]:[])]);
    a.p(S(P),a.lg(hx-15*k,hy-28*k,hx+15*k,hy+8*k,[c,0],[c,.45],[c,.8],['#4a1212',1]));
    a.clip(S(P),()=>{a.soft(hx-5*k,hy-14*k,5*k,9*k,'#ffffff',.5,0).soft(hx+9*k,hy-6*k,4*k,9*k,'#3a0c0c',.45,0)});
    a.line(`M${n(hx)} ${n(hy-27*k)}Q${n(hx+1)} ${n(hy-10*k)} ${n(hx)} ${n(hy+6*k)}`,'#ffffff',1.1,.4).line(`M${n(hx-6*k)} ${n(hy-15*k)}Q${n(hx-7*k)} ${n(hy-4*k)} ${n(hx-7*k)} ${n(hy+2*k)}`,'#3a0c0c',1,.4);};
  for(const[hx,hy,k,c]of T)head(hx,hy,k,c);
  a.raw('</g>');
  list.push({id:'garden-basket',label:'Basket of tulips',finish:'vinyl',w:210,h:200,svg:a.out()});
}
{ // ---- orange-tip butterfly, vinyl, wings spread. Five things: white forewings with a bright orange tip, mossy green marbling on the hindwing edge, fine black veins, a dark furry body with a white-dusted thorax, black clubbed antennae.
  // Could be mistaken for a white cabbage butterfly or a moth: the orange tip and the green marbling prevent it.
  const a=A(170,130);
  a.mirror(85,()=>{
    // hindwing: a rounded lobe with a scalloped outer edge, white, with mossy green marbling round the rim
    const hw=S([[84,72],[66,74],[44,78],[26,86],[14,98],[10,110],[16,118],[26,124],[36,122],[46,118],[60,108],[76,94],[86,82]]);
    a.p(hw,a.lg(10,72,86,124,['#fdfcf7',0],['#f0efe7',.5],['#c6cbc8',1]));
    a.clip(hw,()=>{for(let i=0;i<40;i++){const t=R(0,1),x=R(8,84),y=R(74,126),r=R(2.2,4.4),edge=(x<30||y>112)?1:.25;if(R()<edge)a.e(x,y,r*1.3,r,i%3?'#7f8f52':'#b4bd8c',R(-40,40),.6)}
      a.soft(30,120,30,8,'#56683a',.35,0)});
    // forewing: a long wing, the apex square, the outer edge gently scalloped; white with blue-grey shade at the base
    const fw=S([[84,58],[74,40],[62,26],[46,16],[30,8],[14,6,1],[6,14],[6,26],[10,38],[20,48],[34,58],[50,66],[68,70],[80,70],[86,66]]);
    a.p(fw,a.lg(6,6,86,70,['#ffffff',0],['#f4f2ea',.55],['#c4c8d0',1]));
    a.clip(fw,()=>{a.p(S([[6,6],[32,4],[60,18],[48,34],[32,28],[16,26],[8,16]]),a.lg(6,6,60,34,['#ffb640',0],['#f08a1e',.7],['#d9641a',1]));
      a.soft(72,60,20,6,'#aab0bd',.45,-20).soft(10,14,6,6,'#fff3c4',.5,0)});
    // veins: fine black lines from the body out to the edges
    a.line('M84 62L42 24M84 62L24 40M84 62L40 56M84 74L40 90M84 80L24 102M84 82L36 116',"#2b2a28",.9,.7);
    a.line('M84 64L14 14M84 66L10 28',"#2b2a28",.7,.5);
  });
  // body and head, on the axis: a dark furry body, the thorax dusted with white, clubbed antennae
  a.p(S([[83,56],[87,56],[89,96],[88,118],[85,126,1],[82,118],[81,96]]),a.lg(78,56,92,126,['#4a4744',0],['#1e1c1b',1]));
  a.e(85,60,6,5,'#2b2927').e(83,58,2,1.5,'#d8d6d0',0,.8);
  a.e(85,42,5,5,'#1e1c1b').e(83.300,40.300,1.6,1.4,'#8a8784');
  a.line('M83 37Q76 28 74 18M87 37Q94 28 96 18','#1e1c1b',1.2,.9);a.e(74,18,2,2,'#1e1c1b').e(96,18,2,2,'#1e1c1b');
  list.push({id:'orange-tip',label:'Orange-tip butterfly',finish:'vinyl',w:170,h:130,svg:a.out()});
}
module.exports=list;
