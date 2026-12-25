const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // Alpine ibex, male, standing on a small rock, side view facing left.
  // Five things: huge ridged horns that sweep back over the shoulders; a short dark beard under the chin; stocky brown-grey body with a dark dorsal stripe; paler rump and belly; dark front knees, hooves on rock.
  // Could be mistaken for a goat or a sheep: the horns are scimitar-shaped and sweep back in one arc from the poll, and the body is barrel-deep with a pale rump.
  const a=A(250,260); a.raw('<g transform="translate(-4.2 -1.2) scale(1.022 .988)">');
  const D='#2d251e',M='#7d6e5e',L='#b9ab94',K='#e7dcc8',Dk='#4a3e33';
  // small rock under the hooves
  a.rock(124,252,222,54,{col:['#c9c1b3','#8f877b','#4f4a44']});
  const hornAt=(bx,by,k)=>[[bx-2,by+4,13*k],[bx+10,by-14,12*k],[bx+30,by-27,10.5*k],[bx+56,by-36,9*k],[bx+80,by-29,7*k],[bx+95,by-15,5*k],[bx+100,by+2,3*k]];
  const z=a.quad({x:88,base:206,h:124,len:1.2,depth:.58,leg:.11,hump:.05,rump:1,neck:[46,.52],neckW:[.42,.24],head:[35,.37],type:'deer',foot:'hoof',
    col:[L,M,D],legCol:[M,'#5c5044',D],headCol:[M,'#6a5b4c',D],footCol:'#2a221c',
    marks(part,s,at,pts){
      if(part==='body'){
        // dark dorsal stripe along the spine, pale rump and belly
        a.soft(120,96,80,10,D,.55,-4).soft(218,130,28,36,K,.55,-20).soft(140,176,70,14,D,.5,4);
      }
      if(part==='leg'){const p=pts[2];a.soft(p[0],p[1],p[2]*.9,24,Dk,.8)}
      if(part==='head'){a.soft(...at(.6,.35),14,8,K,.35)}
    }});
  // beard: short dark tuft under the chin, drawn outside the head so it shows
  { const[bx,by]=z.at(.42,-.5);a.limb([[bx,by-4,9],[bx-2,by+8,6],[bx-4,by+17,2.5]],D);a.limb([[bx+1,by-5,4],[bx-1,by+7,2.5]],M); }
  // coat: short hair lying back and down over the body
  a.fur(z.body,12,22,9,D,1,.4,{where:(x,y)=>y<190}).fur(z.body,8,22,8,'#d6cab6',.9,.35,{where:(x,y)=>y>150||x>210});
  // horn, near side: a long, ridged scimitar sweeping back from the poll
  const[px,py0]=z.poll,py=py0+13;
  // far horn, a little higher and paler, peeking behind the near one
  a.limb(hornAt(px+7,py-9,.9),a.lg(px,py-44,px+110,py,[K,0],[L,.6],[M,1]));
  const horn=hornAt(px,py,1);
  a.limb(horn,a.lg(px,py-36,px+100,py,[K,0],[L,.45],[M,.8],[D,1]));
  // ridges across the horn, its front edge lit
  let rd='';for(let i=1;i<horn.length-1;i++){const[x0,y0]=horn[i];for(let k=0;k<3;k++){const t=k*.25-.2;rd+=`M${n(x0-6+t*6)} ${n(y0+6)}L${n(x0+4+t*2)} ${n(y0-5)}`}}
  a.line(rd,Dk,1.4,.8);
  a.line(`M${px+2} ${py-4}Q${px+30} ${py-30} ${px+80} ${py-25}`,K,1.4,.7);
  // eye, nostril, mouth line
  a.eye(...z.eye,3,'#2b1d13');
  a.e(...z.at(.96,.02),1.6,1.1,'#0d0a09');
  a.line(S([z.at(.97,-.1),z.at(.86,-.11)],false),Dk,1.2,.85);
  a.raw("</g>");
  list.push({id:'ibex',label:'Alpine ibex',finish:'vinyl',w:250,h:260,svg:a.out()});
}
{ // Marmot, standing up on its hind legs, seen from the front: a long plump body that tapers to the head, small ears set low, flat broad face with a dark nose mask, pale cheeks, two buff incisors just showing, small paws held to the chest.
  // Five things: small ears on a flat head; dark nose and eye mask on a pale face; buff incisors; grizzled grey-brown back; paler chest and belly with small paws.
  // Could be mistaken for a bear cub or a groundhog: the bear cub has big round ears and a long muzzle, so here the ears are tiny and the face is flat and short.
  const a=A(150,200);
  const C=['#cbbb9d','#8d7859','#4b3b2c'],D='#2a2019',B='#f3e6c0';
  // small ears, set low at the sides of a flat head
  a.e(42,13,5,6,C[2]).e(108,13,5,6,C[2]).e(42,13,2.6,3.2,"#6b5846").e(108,13,2.6,3.2,"#6b5846");
  // body: tapering from broad shoulders to the head, feet at the bottom
  const body=S([[52,78],[64,72],[86,72],[98,78],[118,100],[134,130],[142,158],[138,176],[124,188],[92,194],[58,194],[30,188],[12,176],[8,156],[14,130],[34,100]]);
  a.p(body,a.lg(20,72,130,194,[C[0],0],[C[1],.55],[C[2],1]));
  a.clip(body,()=>{
    a.soft(62,126,26,30,'#eadfc6',.8,0).soft(124,150,18,40,C[2],.6,0).soft(30,140,12,30,'#e6d9bd',.55,0).soft(75,190,70,10,C[2],.5,0);
    a.fur(body,18,flow([[60,100,70],[90,100,110],[75,160,90]]),8,C[2],1.1,.5).fur(body,12,flow([[60,100,70],[90,100,110]]),6,'#e6d9bd',.9,.5,{where:(x,y)=>y<140});
  });
  // paws held at the chest, claws
  for(const x of[58,92]){a.e(x,106,9,7.5,a.lg(x-8,100,x+8,114,[C[0],0],[C[1],1]));a.line(`M${x-5} 111l-1 3M${x} 112l0 3M${x+5} 111l1 3`,D,1.1,.75)}
  // head: flat and broad, the top grizzled
  const head=S([[36,40],[48,24],[75,18],[102,24],[114,40],[116,62],[106,82],[90,88],[60,88],[44,82],[34,62]]);
  a.p(head,a.lg(40,18,112,88,[C[0],0],[C[1],.6],[C[2],1]));
  a.clip(head,()=>{
    a.soft(56,30,22,8,'#f3e8cf',.7,-12).soft(108,64,10,16,C[2],.6,0);
    a.fur(head,12,(x,y)=>Math.atan2(y-50,x-75)*57.3,6,C[2],1,.45,{where:(x,y)=>y<36||x<44||x>106});
    // pale cheeks, dark mask over the eyes and nose
    a.soft(50,70,10,8,'#efe3c8',.7,0).soft(100,70,10,8,'#efe3c8',.7,0);
    a.p(S([[56,56],[75,50],[94,56],[90,70],[75,74],[60,70]]),D).soft(75,64,10,5,'#5a4636',.5,0);
  });
  a.eye(63,60,3,'#3b2a1e');a.eye(87,60,3,'#3b2a1e');
  a.e(75,65,4.4,3,'#120c09').e(73.8,63.8,1.2,.8,'#8d8582');
  // mouth line and two buff incisors just below the nose
  a.line('M66 78Q75 81 84 78',D,1.3,.85);
  a.p('M71.5 79h3.2v6.5h-3.2Z',B).p('M75.4 79h3.2v6.5h-3.2Z',B).line('M71 79h8.2',C[2],.9,.7);
  list.push({id:'marmot',label:'Marmot',finish:'puffy',w:150,h:200,svg:a.out()});
}
{ // Edelweiss: three woolly star flowers (the white bracts, pointed and felted, round a yellow button of florets) and grey-green felted leaves at the foot.
  // Five things: six pointed woolly bracts per head; a yellow button of florets in the middle; three heads at different sizes; grey-green felted leaves; a short stalk.
  // Could be mistaken for a white daisy or a star-shaped snowflake: the bracts are pointed and furred, the leaves are grey-green and felted, and the centre is a dense yellow button.
  const a=A(160,190);
  const W=['#ffffff','#f1efe6','#c3ccc7'],Y=['#ffe27a','#e0ac26','#c58a1c'],G=['#b4c2a6','#7b8d6c','#43533c'];
  const P=(cx,cy,r,t)=>[cx+Math.cos(t)*r,cy+Math.sin(t)*r];
  const bract=(cx,cy,R,t,w)=>S([[...P(cx,cy,9,t-w)],P(cx,cy,R*.5,t-w*.6),[...P(cx,cy,R,t),1],P(cx,cy,R*.5,t+w*.6),P(cx,cy,9,t+w)]);
  const leaf=(x0,y0,ang,L,Wd)=>{const c=Math.cos(ang),s2=Math.sin(ang),T=(u,v,k)=>{const q=[x0+u*L*c-v*s2,y0+u*L*s2+v*c];return k?[...q,1]:q};
    return S([T(0,0,1),...[[.12,-.42],[.38,-.9],[.66,-.7],[.9,-.25]].map(([u,v])=>T(u,v*Wd)),T(1,0,1),...[[.9,.25],[.66,.7],[.38,.9],[.12,.42]].map(([u,v])=>T(u,v*Wd))])};
  // leaves and stalk
  a.line('M80 180Q82 156 80 120','#6d7d5e',3.2);
  for(const[ang,L,Wd]of[[-150,70,15],[-30,66,14],[-112,58,12],[-70,56,12]]){const sh=leaf(80,180,ang*Math.PI/180,L,Wd);a.p(sh,a.lg(80,180,80+Math.cos(ang*Math.PI/180)*L,180+Math.sin(ang*Math.PI/180)*L,[G[0],0],[G[1],.55],[G[2],1]));a.clip(sh,()=>{a.fur(sh,6,ang,6,'#e8eee2',1,.55)});a.line(sh,G[2],1,.6)}
  // one flower head: six bracts, the back ones first, then the yellow button
  const head=(cx,cy,R,rot)=>{for(const i of[0,2,4,1,3,5]){const t=rot+i*Math.PI/3,bs=bract(cx,cy,R,t,.4);a.p(bs,a.lg(cx-R,cy-R,cx+R,cy+R,[W[0],0],[W[1],.55],[W[2],1]));a.clip(bs,()=>{a.fur(bs,4,t*57.3,R*.2,'#e9eee9',1.2,.7);const bi=bract(cx,cy,R*.6,t,.3);a.p(bi,'#fbfaf4','opacity=".75"')});a.line(bs,'#9aa89c',.8,.5)}
    a.e(cx,cy,R*.19,R*.17,a.rg(cx-2,cy-2,R*.3,Y[0],Y[1]));
    for(let k=0;k<7;k++){const q=P(cx,cy,R*.1,k*.9);a.e(q[0],q[1],R*.04,R*.04,Y[2])}};
  head(36,118,30,.3);head(126,112,32,-.5);
  head(80,58,52,-Math.PI/2+.1);
  list.push({id:'edelweiss',label:'Edelweiss',finish:'paper',w:160,h:190,svg:a.out()});
}
{ // Golden eagle, soaring, seen from below and to the side: near wing spread to the right with five splayed primaries at the tip, far wing narrowing to the left, short broad head with a hooked bill, fanned tail.
  // Five things: broad wing chord at the body and long fingered primaries; a golden nape on a dark head; a hooked bill; dark brown body and wings with pale wing-bars on the tail; the fan tail.
  // Could be mistaken for a vulture or a buzzard: the golden nape, the splayed fingers at the tips, and the head held low on a thick neck show it is an eagle.
  const a=A(330,170);
  const B=['#8f7150','#5b4329','#2b2017'],Gd=['#f2c45c','#c98d2c','#7a4e18'],Pl=['#9c8259','#6a5234','#3a2c1c'];
  // far wing, behind the body
  const fw=S([[150,80],[118,60],[84,46],[50,32],[22,22],[8,22,1],[14,38],[24,52],[52,66],[88,82],[120,96],[148,100]]);
  a.p(fw,a.lg(8,22,150,100,[Pl[0],0],[Pl[1],.5],[Pl[2],1]));
  a.clip(fw,()=>{a.fur(fw,8,(x,y)=>-18,9,Pl[2],1.2,.5);a.soft(120,70,30,10,'#d9c39a',.45,-18)});
  // tail fan, pale barred feathers
  const tl=S([[178,98],[212,114],[230,150,1],[214,164],[194,156],[180,120]]);
  a.p(tl,a.lg(178,98,230,164,[B[1],0],[B[2],1]));
  a.clip(tl,()=>{a.line('M196 118L226 146M192 128L220 156M200 112L228 136','#c9b58e',1.3,.6)});
  // body: dark brown, lit from above
  const body=S([[138,74],[156,62],[178,66],[196,84],[202,100],[190,114],[168,116],[146,110],[132,94],[130,82]]);
  a.p(body,a.lg(130,62,202,116,[B[0],0],[B[1],.5],[B[2],1]));
  a.clip(body,()=>{a.soft(158,74,26,8,'#c9a878',.55,-8).soft(176,108,26,6,'#241a10',.7,-6)});
  // near wing: broad at the body, tapering to the tip
  const nw=S([[168,76],[212,52],[262,30],[306,14],[324,8,1],[318,26],[302,42],[276,60],[244,82],[212,100],[186,108],[170,100]]);
  a.p(nw,a.lg(168,8,324,108,[B[0],0],[B[1],.45],[B[2],1]));
  a.clip(nw,()=>{a.fur(nw,10,(x,y)=>-22,9,B[2],1.2,.5);a.soft(214,62,36,9,'#c9a878',.45,-22);a.soft(300,26,18,6,'#e0c890',.35,-30)});
  // five splayed primaries at the tip, each its own feather with a dark edge
  for(const[x,y,L]of[[300,14,24],[302,26,22],[292,40,20],[280,54,16],[266,66,12]]){const f=S([[x-3,y],[x+6,y-4],[x+L,y-2,1],[x+L-2,y+6],[x+L*.45,y+8],[x,y+6]]);a.p(f,a.lg(x,y-6,x+L,y+6,[B[0],0],[B[2],1])).line(f,B[2],1.1,.7)}
  a.line('M172 100Q236 92 300 40',B[2],1.4,.5);
  // head: short and broad, golden nape on the back of it, hooked bill
  const hd=S([[112,58],[126,48],[142,48],[152,58],[152,72],[142,82],[126,84],[112,76],[108,66]]);
  a.p(hd,a.lg(108,48,152,84,[B[0],0],[B[2],1]));
  a.clip(hd,()=>{a.p(S([[138,48],[152,56],[152,74],[142,72],[136,58]]),a.lg(136,48,152,74,[Gd[0],0],[Gd[1],.6],[Gd[2],1]));a.soft(120,56,10,8,'#c9a878',.4,-10)});
  a.p(S([[112,64],[100,66],[96,70,1],[102,78],[112,74]]),a.lg(96,64,112,78,['#5f6266',0],['#1d1f22',1])).line('M101 69Q106 73 112 70','#0e0f10',1,.8);
  a.eye(128,64,3,'#e0a52c').e(128,64,1.5,1.5,'#0c0805');
  list.push({id:'golden-eagle',label:'Golden eagle',finish:'vinyl',w:330,h:170,svg:a.out()});
}
{ // Brown alpine cow, standing side view facing left: mouse-brown coat, pale muzzle ring, short horns, a big bell on a leather collar, udder under the belly.
  // Five things: a deep barrel body with a level back; short curved horns; pale muzzle ring; the leather collar with the bell; the udder with teats between the hind legs.
  // Could be mistaken for a horse or a deer: the cow has a deep barrel, a broad head with a wide muzzle, and the udder and bell.
  const a=A(280,190); a.raw('<g transform="translate(2 -22.4) scale(1.03 1.135)">');
  const C=['#a88a6e','#7a5e46','#4a3728'],D='#2b2019';
  const z=a.quad({x:92,base:180,h:128,len:1.3,depth:.52,leg:.1,rump:1,neck:[16,.38],neckW:[.5,.36],head:[42,.44],type:'cow',foot:'hoof',
    col:C,legCol:[C[1],'#5f4a37',C[2]],headCol:[C[0],C[1],C[2]],footCol:'#2b211b',
    marks(part,s,at,pts){
      if(part==='body'){a.soft(120,110,70,12,C[2],.5,-4).soft(190,96,40,10,'#c9ad90',.45,-6)}
      if(part==='head'){a.soft(...at(.6,.3),30,14,'#c9ad90',.35,-10)}
    }});
  // pale muzzle ring
  const[mx,my]=z.at(.9,-.15);a.p(S([z.at(.72,-.3),z.at(.9,-.3),z.at(1.05,-.1),z.at(1.02,.14),z.at(.82,.16),z.at(.7,-.04)]),'#e6d2b8','opacity=".9"');
  // horns
  const[px,py]=z.poll;a.limb([[px-2,py+2,5],[px-6,py-8,4],[px-14,py-16,3],[px-20,py-18,1.6]],a.lg(px,py-18,px,py,'#f3ead2','#b9a58a'));
  // eye and nostril
  a.eye(...z.eye,3,'#2b1d13');a.e(mx-2,my+2,2.2,1.6,D);
  // udder with teats, under the belly between the hind legs
  const ux=92+1.02*128*1.3*.42,uy=180-.42*128;
  a.p(S([[ux-22,uy-2],[ux+22,uy-2],[ux+22,uy+14],[ux,uy+22],[ux-22,uy+14]]),a.lg(ux-22,uy,ux+22,uy+22,'#e7b8aa','#a56f62'));
  for(const dx of[-12,-4,4,12])a.line(`M${ux+dx} ${uy+20}v4`,'#8b5a50',2.4,.9);
  // leather collar and bell across the base of the neck
  a.line('M70 84Q62 92 66 104',  '#5b3a1f',7).line('M70 84Q62 92 66 104','#a06a35',3.6);
  a.e(70,114,9,9,a.rg(67,111,11,'#f0d07a','#8a6420'));a.e(70,116,1.8,1.8,'#4a3210');
  a.raw('</g>');
  list.push({id:'alpine-cow',label:'Brown alpine cow',finish:'vinyl',w:280,h:190,svg:a.out()});
}
{ // Apollo butterfly, wings open, seen from above: white forewings with black spots, a translucent tip, hindwings with red eye spots ringed in black; furry dark body.
  // Five things: white wings with black spots; red eye spots on the hindwings; translucent wing tips; furry grey-black body; clubbed antennae.
  // Could be mistaken for a cabbage white or a moth: the apollo has a broad white wing with heavy black spots, red eyes with black rings, and the fat furry body.
  const a=A(190,150);
  const W=['#ffffff','#f3efe6','#c8cdd1'],K='#1d1b1a',R='#d8282e';
  a.raw('<g transform="translate(0 -6) translate(95 0) scale(1.1 1) translate(-95 0)">');
  // antennae, behind the body
  a.line('M93 44Q86 30 76 22','#2a2623',3).line('M97 44Q104 30 114 22','#2a2623',3).e(75,21,2.4,2.4,K).e(115,21,2.4,2.4,K);
  a.mirror(95,()=>{
    // hindwing: rounded, white, with two red eye spots ringed in black
    const hw=S([[92,88],[66,92],[36,104],[24,124],[32,144],[52,146],[70,132],[92,116]]);
    a.p(hw,a.lg(24,88,92,146,[W[0],0],[W[1],.6],[W[2],1]));
    a.clip(hw,()=>{a.soft(60,100,26,10,'#ffffff',.8,-10).soft(36,134,22,10,W[2],.5,-10);
      a.line('M92 106Q70 112 50 124',K,1.4,.4);
      for(const[x,y,r]of[[42,126,7],[62,132,5.5]]){a.e(x,y,r+1.8,r+1.8,K).e(x,y,r,r,R).e(x,y,r*.5,r*.5,K).e(x-r*.3,y-r*.3,r*.22,r*.22,'#fff')}});
    a.line(hw,'#8b9196',1,.6);
    // forewing: white, black spots, a translucent tip
    const fw=S([[92,62],[68,30],[38,14],[18,15,1],[13,36],[28,62],[58,80],[92,84]]);
    a.p(fw,a.lg(14,14,92,84,[W[0],0],[W[1],.6],[W[2],1]));
    a.clip(fw,()=>{a.soft(54,40,30,14,'#ffffff',.8,-30).soft(40,64,26,10,W[2],.5,10);
      a.p(S([[30,16],[18,16],[14,28],[22,30],[34,22]]),'#e7f1f5','opacity=".75"');
      for(const[x,y,r]of[[58,40,5.5],[42,34,4],[72,56,4.5],[46,58,4],[32,44,3.5],[60,68,3.2]])a.e(x,y,r,r*1.05,K)});
    a.line(fw,'#8b9196',1,.6);
  });
  // body: furry, dark grey-black, a row of pale hairs down the back
  const body=S([[95,50],[101,60],[103,82],[101,108],[97,126],[93,126],[89,108],[87,82],[89,60]]);
  a.p(furry(body,5,1.2,.8),a.lg(86,50,104,126,['#6b6763',0],['#2e2b29',.6],['#171514',1]));
  a.fur(body,14,90,4,'#a19a92',.9,.55,{where:(x,y)=>x>92});
  a.raw('</g>');
  list.push({id:'apollo',label:'Apollo butterfly',finish:'vinyl',w:190,h:150,svg:a.out()});
}
module.exports=list;
