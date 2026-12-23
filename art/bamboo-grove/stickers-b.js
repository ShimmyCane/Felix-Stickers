// Part b of the Misty Bamboo Grove: a giant salamander, a paper lantern, a bonsai pine, an iron teapot, a bamboo flute and a moon moth.
// Look: node tools/build_set.js bamboo-grove look b <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
// an ellipse outline with k points
const E=(cx,cy,rx,ry,k=16)=>S(Array.from({length:k},(_,i)=>{const t=i/k*6.283;return[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]}));
// three toes fanning from a foot tip, pointing along (dx,dy)
const toes=(x,y,dx,dy)=>{let d='';for(const k of[-.55,0,.55]){const c=Math.cos(k),s=Math.sin(k),ux=dx*c-dy*s,uy=dx*s+dy*c,l=Math.hypot(ux,uy);d+=`M${n(x)} ${n(y)}L${n(x+ux/l*4.5)} ${n(y+uy/l*4.5)}`}return d};
{ // ---- giant salamander, seen from above: a broad flat head with tiny eyes on top, a thick body with shoulder and hip bulges and a waist, four short splayed legs with three toes each, a flat paddle tail. Checked: head about twice the body's width, legs in pairs at the same height each side, the tail as wide as the body
const a=A(260,106);
const skin=a.lg(40,20,170,92,['#b78b5d',0],['#8a6440',.5],['#4f3523',1]);
const tail=S([[196,40],[212,34],[228,26],[242,22],[252,24],[254,36],[254,56],[252,76],[246,88],[232,90],[218,82],[204,72]]);
a.p(tail,a.lg(200,22,254,90,['#a67a4f',0],['#7a5636',.6],['#4a331f',1]));
a.line(tail,'#3a2414',1.2,.6);
a.line('M202 56Q228 54 250 56','#d4af7c',1.2,.6);
for(const y of[34,44,68,78])a.line(`M210 ${y+(y<56?4:-4)}Q232 ${y} 248 ${y+(y<56?-6:6)}`,'#3a2414',.9,.45);
const legs=[[[104,38,24],[96,26,17],[88,17,12],[82,13,9],'u',-1,-1],[[104,74,24],[96,86,17],[88,94,12],[82,98,9],'l',-1,1],[[168,38,24],[176,26,17],[184,17,12],[190,13,9],'u',1,-1],[[168,74,24],[176,86,17],[184,94,12],[190,99,9],'l',1,1]];
for(const L of legs){const [x,y]=L[3];a.limb(L.slice(0,4),skin);a.line(toes(x,y,L[5],L[6]),'#2a1a0e',2.2,.9)}
const body=S([[8,56],[8,46],[12,36],[22,26],[36,18],[50,13],[64,11],[76,12],[86,17],[92,24],[100,22],[110,24],[122,30],[140,34],[158,32],[172,27],[186,30],[200,36],[206,46],[206,66],[200,76],[186,82],[172,85],[158,80],[140,78],[122,82],[110,88],[100,90],[92,98],[84,102],[76,103],[64,103],[50,102],[36,98],[22,90],[12,78],[8,66]]);
a.p(body,skin);
a.clip(body,()=>{
 a.soft(40,44,30,24,'#d0a570',.6,0).soft(160,46,70,6,'#d6b184',.45).soft(150,86,80,8,'#2a1a0e',.5).soft(30,30,14,8,'#e2bd8a',.5,-20);
 a.soft(84,30,14,10,'#2a1a0e',.35,0).soft(128,62,16,9,'#3a2415',.4,20).soft(176,40,12,8,'#3a2415',.35,-20);
 for(let i=0;i<16;i++){const x=R(14,200),y=R(14,98);a.e(x,y,R(2,4),R(1.4,2.8),R()<.55?'#3a2415':'#c8a070',R(0,180),.5)}
 a.line('M92 46Q140 50 200 44','#2a1a0e',1.6,.7).line('M94 49Q140 53 198 47','#e0c093',1,.45).line('M96 68Q140 64 200 68','#2a1a0e',1.6,.7).line('M96 71Q140 67 200 71','#e0c093',1,.4);
 a.line('M120 36Q126 46 120 54M142 34Q148 44 142 54M164 30Q170 40 164 50','#2a1a0e',1,.45);
 a.line('M26 40Q42 34 60 40M22 66Q40 72 58 66M50 22Q62 28 76 24M46 84Q60 90 72 86','#2a1a0e',1,.55);
});
a.line(body,'#2a1a0e',1.2,.5);
a.eye(30,30,2.2,'#3e2a18').eye(30,82,2.2,'#3e2a18');
a.e(12,50,1.2,1,'#1d120a').e(12,62,1.2,1,'#1d120a');
a.line('M10 58Q26 64 48 56','#22150b',1.6,.85);
list.push({id:'giant-salamander',label:'Giant salamander',finish:'vinyl',w:260,h:106,svg:a.out()});
}
{ // ---- paper lantern: red paper with thin curved ribs pole to pole, black caps, a warm glow inside, a gold tassel. Checked: ribs meet at the caps, glow brightest at the centre, caps narrower than the body
const a=A(134,192),cx=67,cy=94,rx=60,ry=60;
a.line('M60 26Q58 6 67 6Q76 6 74 26','#2a1d18',2.6);
const body=E(cx,cy,rx,ry,16);
a.p(body,a.rg(64,92,64,['#ffe9a2',0],['#f6a04a',.45],['#d8452c',.8],['#7e1612',1]));
a.clip(body,()=>{
 a.soft(40,72,14,30,'#ffd9a0',.55,-10).soft(94,130,40,26,'#6a0f0b',.55).soft(20,94,12,30,'#4a0a08',.5).soft(67,94,24,22,'#fff1b8',.35).soft(44,62,6,12,'#fff6dc',.9,-20);
 for(const th of[-70,-42,-15,15,42,70]){const pts=[];for(let p=-84;p<=84;p+=12){const t=th*Math.PI/180,f=p*Math.PI/180;pts.push([cx+rx*Math.sin(t)*Math.cos(f),cy+ry*Math.sin(f)])}a.line(S(pts,false),'#6e1310',1.2,.55)}
 for(const th of[-56,-28,0,28,56]){const pts=[];for(let p=-84;p<=84;p+=12){const t=(th+4)*Math.PI/180,f=p*Math.PI/180;pts.push([cx+rx*Math.sin(t)*Math.cos(f),cy+ry*Math.sin(f)])}a.line(S(pts,false),'#ffd9a0',.9,.25)}
});
a.line(body,'#6e1310',1.2,.6);
const top=S([[44,34],[47,24],[56,20],[78,20],[87,24],[90,34]]);
a.p(top,a.lg(44,20,90,34,['#4a4a4e',0],['#141416',1]));
a.line('M50 25Q67 22 84 25','#8a8a90',.8,.6);
const bot=S([[42,152],[44,162],[54,167],[80,167],[90,162],[92,152]]);
a.p(bot,a.lg(42,152,92,167,['#4a4a4e',0],['#141416',1]));
a.line('M50 160Q67 164 84 160','#8a8a90',.8,.6);
a.line('M67 166V172','#b8862b',2.6);
a.e(67,175,5,4.5,a.rg(64,173,6,['#fff0a8',0],['#c8941f',.6],['#6e4a0c',1]));
a.line('M63 179L61 186M67 180V186M71 179L73 186','#d4a22a',1.8);
list.push({id:'paper-lantern',label:'Paper lantern',finish:'glitter',w:134,h:192,svg:a.out()});
}
{ // ---- bonsai pine: a twisted trunk that is thick at the soil and tapers up, four lumpy flat pads of needles on branches that step out, mossy soil in a shallow glazed blue pot. Checked: pads sit on the ends of the branches, trunk narrows and bends, pot rim is an ellipse seen slightly from above
const a=A(192,182);
const pot=S([[16,124],[18,148],[34,164],[64,172],[96,174],[128,172],[158,164],[174,148],[176,124]]);
a.p(pot,a.lg(16,124,176,174,['#74acd6',0],['#2f6f9f',.45],['#183f63',.85],['#0f2a45',1]));
a.clip(pot,()=>{a.soft(60,146,22,7,'#dff1ff',.75,-8).soft(150,160,30,8,'#0b2238',.6);a.line('M34 140Q52 134 66 146M118 152Q132 146 150 150M90 158Q104 152 116 160','#0e2a46',1,.5)});
a.p(E(96,124,80,10),a.lg(16,114,176,134,['#9bcbe8',0],['#4f8fbf',1]));
a.p(E(96,124,70,7),'#4a3420');
for(const m of[E(56,121,12,5,12),E(132,119,14,5,12),E(108,127,8,3,10)]){a.p(furry(m,3,2,.4),'#6f9d3a');a.fur(m,5,-20,4,'#c7e08a',1,.7,{jit:20})}
const trunk=a.limb([[106,126,30],[94,108,22],[96,92,18],[108,78,15],[100,62,12],[108,46,10],[106,34,7],[102,24,4]],a.lg(80,0,126,0,['#a07a52',0],['#7a5a3a',.45],['#4b3320',.9],['#2c1e12',1]));
a.clip(trunk,()=>{a.line('M94 120Q84 102 96 90Q108 78 100 60','#2c1e12',1.6,.55).line('M104 120Q94 104 106 92','#d1ad80',1.2,.45).line('M114 100Q106 84 114 68','#2c1e12',1.2,.4).soft(88,100,7,22,'#e8c99a',.5,8)});
for(const b of[[[104,96,10],[80,88,6],[62,80,5],[52,70,4]],[[108,82,8],[126,74,6],[138,64,5],[146,60,4]],[[104,50,6],[100,40,5],[98,26,3]],[[104,104,7],[124,102,5],[146,100,4]]])a.limb(b,'#5a4128');
// a pad: 20 points, lumpy on top, flatter underneath
const pad=(cx,cy,rx,ry,sd)=>S(Array.from({length:20},(_,k)=>{const t=k/20*6.283,w=1+.07*Math.sin(k*2.7+sd)+(Math.sin(t)<0?.05:0);return[cx+Math.cos(t)*rx*w,cy+Math.sin(t)*ry*w*(Math.sin(t)>0?.8:1)]}));
for(const[cx,cy,rx,ry,sd]of[[98,22,36,9,1],[50,68,38,10,2],[146,60,36,10,3],[150,98,28,8,4]]){
 const p=pad(cx,cy,rx,ry,sd);
 a.p(p,a.lg(cx,cy-ry,cx,cy+ry,['#9fcd6c',0],['#4f8a3c',.55],['#24461f',1]));
 a.clip(p,()=>{a.soft(cx-rx*.3,cy-ry*.5,rx*.5,ry*.5,'#e2f7b8',.7).soft(cx+rx*.3,cy+ry*.7,rx*.9,ry*.5,'#173317',.6)});
 a.fur(p,12,(x,y)=>Math.atan2(y-cy,x-cx)*57.3,6,'#2f5d2a',1.1,.7,{jit:30});
 a.fur(p,6,(x,y)=>Math.atan2(y-cy,x-cx)*57.3,5,'#c4e595',1,.6,{jit:30,where:(x,y)=>y<cy});
}
list.push({id:'bonsai',label:'Bonsai pine',finish:'vinyl',w:192,h:182,svg:a.out()});
}
{ // ---- iron teapot: black cast iron, a round body, a domed lid with a knob, a hoop handle at the back, a short spout low on the body, raised dots in rows. Checked: handle joins the body at both ends, spout starts low, dots follow the belly
const a=A(202,164);
a.limb([[50,96,11],[42,66,10],[54,32,10],[80,15,10],[114,15,10],[134,34,10],[142,70,11]],a.lg(40,12,144,96,['#4a4a50',0],['#222226',.6],['#0f0f12',1]));
a.line('M58 44Q70 26 92 22','#9a9aa2',2,.55);
const sp=S([[136,112],[156,98],[172,86],[186,72],[193,66,1],[197,72],[188,84],[176,100],[160,124],[146,134]]);
a.p(sp,a.lg(136,70,196,120,['#4a4a50',0],['#222226',.6],['#0c0c0e',1]));
a.e(193,70,3.4,2.4,'#050506',-40).line('M178 88Q186 80 190 72','#8a8a92',1.4,.5);
const body=S([[50,70],[44,96],[48,122],[64,142],[96,152],[126,146],[144,124],[150,98],[146,78],[132,64],[110,58],[82,58],[62,62]]);
a.p(body,a.rg(74,92,76,['#5a5a62',0],['#2a2a30',.55],['#0d0d10',1]));
a.clip(body,()=>{a.soft(68,96,14,26,'#9a9aa4',.45,-14).soft(130,128,30,14,'#000',.5,0)});
for(let r=0;r<5;r++)for(let c=0;c<5;c++){const x=62+c*15+(r%2)*7,y=84+r*12;if([[0,0],[5,0],[-5,0],[0,4],[0,-4]].every(([dx,dy])=>inPoly(body.poly,x+dx,y+dy))){a.e(x+.6,y+.9,2.2,2,'#050507',0,.5).e(x,y,2.1,2.1,'#3c3c44').e(x-.6,y-.7,.9,.8,'#8c8c96',0,.7)}}
const lid=S([[64,64],[70,46],[84,36],[98,34],[112,36],[124,46],[130,64]]);
a.p(lid,a.lg(70,34,126,64,['#6c6c74',0],['#34343a',.6],['#17171a',1]));
a.line('M68 64Q98 72 128 64','#0a0a0c',2.4,.9);
a.soft(84,46,10,4,'#cfcfd6',.5,-12);
a.line('M97 36V40','#222226',3);
a.e(97,31,7.5,4.5,'#222226').e(96,30,3,1.8,'#7a7a82');
list.push({id:'teapot',label:'Iron teapot',finish:'vinyl',w:202,h:164,svg:a.out()});
}
{ // ---- bamboo flute: a golden-brown cut length laid across the sticker, with nodes, a blow hole, six finger holes, two bindings of dark thread, and a red tassel on the far end. Checked: nodes cross the tube, bindings wrap it, holes are dark ovals on the near face
const a=A(270,95),th=-10*Math.PI/180,c=Math.cos(th),s=Math.sin(th),deg=-10;
const T=(x,y)=>{const dx=x-135,dy=y-47;return[135+dx*c-dy*s,47+dx*s+dy*c]};
const TP=pts=>pts.map(p=>{const q=T(p[0],p[1]);return p[2]===1?[q[0],q[1],1]:q});
const body=S(TP([[12,40,1],[16,30],[60,28],[120,28],[200,28],[236,28],[250,33],[256,47],[250,61],[236,66],[200,66],[120,66],[60,66],[16,64],[10,56]]));
a.p(body,a.lg(...T(135,26),...T(135,68),['#f2c780',0],['#cf8f47',.4],['#a8662b',.75],['#6e4118',1]));
a.clip(body,()=>{
 a.soft(...T(135,34),115,3,'#fff0c8',.55,deg).soft(...T(135,62),118,4,'#5a3514',.6,deg);
 for(const x of[56,132,208]){a.line(S(TP([[x-1,26],[x,47],[x-1,68]]),false),'#4a2a10',1.8,.75);a.line(S(TP([[x+2.5,26],[x+3,47],[x+2.5,68]]),false),'#f7dba4',1,.55)}
 for(const x of[40,216]){a.p(TP([[x,28],[x+8,28],[x+8,66],[x,66]]),'#2b1a0e');let d='';for(let k=0;k<=9;k++){const p=T(x+k*.9,27),q=T(x+k*.9+4,67);d+=`M${n(p[0])} ${n(p[1])}L${n(q[0])} ${n(q[1])}`}a.line(d,'#8a5a2a',1,.8)}
});
a.line(body,'#6e4118',1.2,.6);
const p0=T(34,36);a.e(p0[0],p0[1],6,3.6,'#1d0f06',deg).e(p0[0],p0[1]+.8,6,3.6,'#e4b26d',deg,.35);
for(const x of[74,96,118,140,162,184]){const p=T(x,47);a.e(p[0],p[1],3.8,5,'#1d0f06',deg).e(p[0]+.6,p[1]+1,1.4,1.8,'#7a4a20',deg,.6)}
const q=T(246,60);
a.line(`M${n(q[0])} ${n(q[1])}Q${n(q[0]+3)} ${n(q[1]+8)} ${n(q[0]+6)} ${n(q[1]+14)}`,'#8e1620',2.4);
const K=[q[0]+6,q[1]+17];
a.p(S([[K[0]-4,K[1]+3],[K[0]+4,K[1]+3],[K[0]+8,K[1]+18],[K[0]+4,K[1]+24],[K[0]-4,K[1]+24],[K[0]-8,K[1]+18]]),'#b01c28');
a.line(`M${n(K[0]-4)} ${n(K[1]+10)}L${n(K[0]-6)} ${n(K[1]+22)}M${n(K[0])} ${n(K[1]+11)}V${n(K[1]+24)}M${n(K[0]+4)} ${n(K[1]+10)}L${n(K[0]+6)} ${n(K[1]+22)}`,'#e0606a',.8,.7);
a.e(K[0],K[1],4.5,5,'#c8202c');
list.push({id:'bamboo-flute',label:'Bamboo flute',finish:'paper',w:270,h:95,svg:a.out()});
}
{ // ---- moon moth: pale green wings with a dark-ringed eye spot on each, long curving hind tails, feathery antennae, a white furry body. Checked: left and right wings mirror each other, hind tails trail below the hind wings, eye spots sit well inside the wings
const a=A(192,202);
const mp=(s,pts)=>pts.map(p=>[96+(p[0]-96)*s,p[1],...(p.length>2?[p[2]]:[])]);
const spot=(x,y,r)=>{a.e(x,y,r,r,'#6b4a2e').e(x,y,r*.7,r*.7,'#eed7b5').e(x,y,r*.42,r*.42,'#8a6a48').e(x,y,r*.22,r*.22,'#3b2a1a').e(x-r*.2,y-r*.25,r*.12,r*.1,'#fff',0,.8)};
const vein=(s,pts)=>a.line(S(mp(s,pts),false),'#5e8a52',1.4,.7);
for(const s of[1,-1]){
 a.limb(mp(s,[[168,150,8],[180,166,6],[184,180,4],[176,194,2.5],[170,196,2]]),a.lg(168,150,184,196,['#c9e7b1',0],['#9fcb8b',.6],['#6aa16a',1]));
 const hw=S(mp(s,[[100,104],[124,108],[150,116],[172,124],[182,142],[176,160],[160,166],[146,158],[128,146],[108,134],[100,120]]));
 a.p(hw,a.lg(100,104,182,166,['#e7f5d8',0],['#bfe0a6',.5],['#8fc17a',1]));
 vein(s,[[100,118],[130,128],[160,128]]);vein(s,[[100,114],[134,118],[166,132]]);
 a.line(hw,'#b98d7a',2.2,.55);
 spot(96+(146-96)*s,136,7.5);
 const fw=S(mp(s,[[98,74],[118,56],[146,38],[172,24],[186,22],[186,36],[180,58],[168,80],[152,100],[132,112],[112,116],[100,104]]));
 a.p(fw,a.lg(100,24,186,116,['#e6f4d6',0],['#bfe0a6',.5],['#8fc17a',1]));
 a.clip(fw,()=>{a.fur(fw,16,45,4,'#f4fbe9',.8,.5,{jit:20})});
 vein(s,[[100,92],[130,74],[182,34]]);vein(s,[[104,94],[132,90],[160,96]]);vein(s,[[104,92],[128,84],[148,72]]);
 a.line(fw,'#b98d7a',2.4,.6);
 spot(96+(150-96)*s,70,11);
}
const ant=s=>{const P=(x,y)=>[n(96+(x-96)*s),n(y)];let d='';for(let i=1;i<=12;i++){const t=i/12,bx=98+18*t,by=42-36*t,L=13*(1-t)+2.5;for(const k of[-1,1]){const g=Math.atan2(-36,18)+k*1.22;const b=P(bx,by),e=P(bx+L*Math.cos(g),by+L*Math.sin(g));d+=`M${b[0]} ${b[1]}L${e[0]} ${e[1]}`}}a.line(S(mp(s,[[98,42],[104,26],[112,10],[116,6]]),false),'#6d5a40',1.4,.95).line(d,'#7d6a4f',1,.85)};
ant(1);ant(-1);
const bodyS=S([[90,46],[102,46],[107,62],[108,88],[105,118],[101,138],[96,146],[91,138],[87,118],[84,88],[85,62]]);
a.p(furry(bodyS,3,1.4,.4),a.lg(84,46,108,146,['#ffffff',0],['#ebefe4',.6],['#bfc8b4',1]));
a.clip(bodyS,()=>{a.fur(bodyS,9,90,4,'#c9d1bd',.9,.6,{jit:30})});
a.e(96,50,8,7,'#f5f7ef');
a.e(92,49,2,2,'#1d1a16').e(100,49,2,2,'#1d1a16').e(92.6,48.2,.7,.7,'#fff').e(100.6,48.2,.7,.7,'#fff');
list.push({id:'silk-moth',label:'Moon moth',finish:'vinyl',w:192,h:202,svg:a.out()});
}
module.exports=list;
