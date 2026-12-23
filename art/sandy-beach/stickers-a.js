// Sandy beach, part a: sandcastle, bucket and spade, beach ball, beach parasol, ice cream cone, sanderling.
// Look: node tools/build_set.js sandy-beach look a <folder> [id]
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
// battlement top edge, left to right: k merlons of width m, rising h above the wall top yb
const crenel=(x0,x1,yb,h,m,k)=>{const g=(x1-x0-k*m)/(k-1),P=[];for(let i=0;i<k;i++){const a=x0+i*(m+g);P.push([a,yb,1],[a,yb-h,1],[a+m,yb-h,1],[a+m,yb,1])}return P};
// fan shell, hinge at (x,y), opening upward, turned by rot degrees; c = [light, own, dark]
const shell=(x,y,s,rot,c)=>{const q=rot/57.3,T=(u,v)=>[x+u*Math.cos(q)-v*Math.sin(q),y+u*Math.sin(q)+v*Math.cos(q)];
 const P=[[...T(0,0),1]];for(let i=0;i<=12;i++){const t=-Math.PI*(.1+.8*i/12),r=s*(i%2?.9:1);P.push(T(Math.cos(t)*r,Math.sin(t)*r*.92))}
 const body=S(P),ribs=[];for(let i=1;i<8;i++){const t=-Math.PI*(.1+.8*i/8);const e=T(Math.cos(t)*s*.92,Math.sin(t)*s*.86);ribs.push(`M${n(x+(e[0]-x)*.1)} ${n(y+(e[1]-y)*.1)}L${n(e[0])} ${n(e[1])}`)}
 return {body,ribs:ribs.join('')}};
{ // ---- sandcastle. Comment: four crenellated towers (two side, one keep, one curtain), a paper flag on a stick, a dark gate arch,
  // two cockle shells pressed into the wall, grainy sand with a damp dark foot. Could be mistaken for a cake or a stone fort: the merlons and flag say sandcastle.
const a=A(250,210),sand=['#fbf0d2','#eccd93','#c39c5c','#8c6a3e'];
// the heap it stands on
const mound=S([[8,204,1],[14,190],[40,172],[98,160],[150,158],[204,166],[232,184],[242,204,1]]);
a.p(mound,a.lg(20,150,230,206,[sand[0],0],[sand[1],.45],[sand[2],.8],[sand[3],1]));
a.clip(mound,()=>{a.soft(70,172,46,12,'#fff6dc',.8).soft(200,196,70,16,'#8a6234',.55).soft(120,206,140,12,'#6e4c26',.5)});
a.fur(mound,110,(x,y)=>-8,3,'#9a7242',1.2,.55,{jit:50});a.fur(mound,60,(x,y)=>-10,2.2,'#fff4d6',1,.7,{jit:50});
// curtain wall between the towers
const curtain=S([[56,184,1],...crenel(56,194,128,8,8,8),[194,184,1]]);
const wallPaint=(x0,yT,x1,yB)=>a.lg(x0,yT,x1,yB,[sand[0],0],[sand[1],.42],[sand[2],.82],[sand[3],1]);
a.p(curtain,wallPaint(56,120,194,186));
a.clip(curtain,()=>{a.soft(74,140,20,6,'#fffaec',.8).soft(186,160,10,30,'#7e5a30',.6)});
a.fur(curtain,45,(x,y)=>0,3,'#9a7242',1.1,.55,{jit:30});a.fur(curtain,18,(x,y)=>0,2.2,'#fff6e0',1,.65,{jit:30});
// two towers, each with a window slit
const tower=(x0,x1,yT)=>{const p=S([[x0,186,1],...crenel(x0,x1,yT,14,12,3),[x1,186,1]]);a.p(p,a.lg(x0,yT-14,x1,186,[sand[0],0],[sand[1],.4],[sand[2],.8],[sand[3],1]));
 a.clip(p,()=>{a.soft(x0+10,yT+12,10,8,'#fffaf0',.8).soft(x1,(yT+186)/2,8,60,'#7e5a30',.6).soft((x0+x1)/2,186,40,8,'#6e4c26',.5)});
 a.fur(p,25,(x,y)=>90,3,'#9a7242',1.1,.55,{jit:30});a.fur(p,9,(x,y)=>90,2.2,'#fff6e0',1,.65,{jit:30});
 const sl=(x)=>a.p(S([[x-1.6,104,1],[x+1.6,104,1],[x+1.6,118,1],[x-1.6,118,1]]),'#4e3620');
 sl((x0+x1)/2);return p};
const L=tower(22,74,82),Rt=tower(176,228,82);
// keep, tallest, in front of the curtain
const keep=S([[92,186,1],...crenel(92,158,44,14,11,4),[158,186,1]]);
a.p(keep,a.lg(92,30,158,186,[sand[0],0],[sand[1],.4],[sand[2],.8],[sand[3],1]));
a.clip(keep,()=>{a.soft(104,58,12,9,'#fffaf0',.85).soft(158,112,10,60,'#7e5a30',.6).soft(125,184,36,8,'#6e4c26',.5)});
a.fur(keep,35,(x,y)=>90,3,'#9a7242',1.1,.55,{jit:30});a.fur(keep,13,(x,y)=>90,2.2,'#fff6e0',1,.65,{jit:30});
a.p(S([[124,70,1],[127,70,1],[127,84,1],[124,84,1]]),'#4e3620');
// gate arch on the keep, dark inside
const gate=S([[112,186,1],[112,172],[116,164],[125,161],[134,164],[138,172],[138,186,1]]);
a.p(gate,a.lg(112,156,138,186,['#6a4a2a',0],['#43301c',.6],['#2a1d12',1])).line(S([[113,174],[116,166],[125,163],[134,166],[137,174]],false),'#fff3d6',1.4,.55);
// flag on a stick, from a merlon of the keep
a.line('M134 30V9','#b08a5a',2.2);
a.p(S([[134,10,1],[149,13],[153,16],[134,23,1]]),'#f0553a');
a.line('M135 12.5Q143 14 149 15','#ffc2ae',1.2,.8);
// cockle shells pressed into the towers
for(const[x,y,r]of[[48,160,-12],[202,160,12]]){const s=shell(x,y,11,r,['#fff6ea','#f0c9a8','#b9785a']);a.p(s.body,a.lg(x-12,y-12,x+12,y,'#fff8ee','#e9b591')).line(s.ribs,'#b9785a',1,.65);}
// grainy sand on the damp foot
a.fur(mound,30,(x,y)=>-6,2,'#6e4c26',1,.5,{where:(x,y)=>y>192});
list.push({id:'sandcastle',label:'Sandcastle',finish:'paper',w:250,h:210,svg:a.out()});
}
const E=(cx,cy,rx,ry,k=12)=>S(Array.from({length:k},(_,i)=>{const t=i/k*6.2832;return[cx+Math.cos(t)*rx,cy+Math.sin(t)*ry]}));
{ // ---- bucket and spade. Comment: red tin bucket with a wire handle, half full of sand, a blue plastic spade standing in it with a D-grip,
  // a bright tin lip. Could be mistaken for a paint pot: the wire handle, the sand and the spade say seaside.
const a=A(180,200),sand=['#fbeab8','#eccb8a','#c09554','#8a6436'];
// wire handle, behind the bucket
a.line('M14 100C12 -22 128 -22 126 100','#3d3d40',3.8).line('M15 98C13 -18 127 -18 125 98','#d6d9de',1.1,.85);
// back of the rim and the inside
a.e(70,98,62,18,'#8f2a22').e(70,98,60,16,'#6a1a15');
// spade: blue blade standing in the sand, shaft and D-grip rising out of the bucket
const blade=S([[82,96],[77,82],[79,62],[92,51],[107,57],[110,74],[104,96]]);
a.p(blade,a.lg(80,56,106,96,'#6fb4ef','#2f7fd1')).clip(blade,()=>{a.soft(88,66,6,10,'#e6f5ff',.8)});
a.line('M98 60L156 24','#2f7fd1',6.5).line('M97 58L154 22','#a9d6fb',1.6,.85);
a.p(S([[150,14,1],[166,12],[172,22],[168,30],[156,30],[148,24]]),a.lg(148,12,172,30,'#5ea8ea','#1d5fae')).e(160,20,2.5,1.6,'#c8e7ff',-30,.9);
// sand, half the bucket: a sunlit top, grains
const sd=E(70,108,56,14,14);
a.p(sd,a.lg(20,94,120,122,[sand[0],0],[sand[1],.5],[sand[2],1]));a.fur(sd,70,-10,2.2,'#a37a48',1,.55,{jit:40});a.fur(sd,26,-10,2,'#fff6dc',1,.7,{jit:40});
// bucket body, lit from the left
const body=S([[8,98,1],[12,126],[18,160],[24,182],[70,192],[116,182],[122,160],[128,126],[132,98,1],[110,111],[70,116],[30,111]]);
a.p(body,a.lg(8,98,132,192,['#ff9079',0],['#e2402f',.4],['#b3211d',.75],['#7a130f',1]));
a.clip(body,()=>{a.soft(38,150,7,28,'#ffd6c8',.8).soft(112,150,10,32,'#5d100c',.65).soft(70,190,60,8,'#4a0c09',.6)});
a.line('M12 128Q70 142 128 128','#ffb0a0',1.4,.55).line('M16 168Q70 180 124 168','#5a0f0c',1.6,.5);
// tin lip: front edge bright, rim ring
a.line('M8 98Q70 124 132 98','#ffc2b3',2.4,.85).line('M12 96Q70 84 128 96','#ffd7cb',1.2,.5);
// rim highlight and a rivet on each side
a.e(14,100,3.2,4.2,'#8d918c').e(13,99,1.4,1.6,'#eef0ee').e(126,100,3.2,4.2,'#8d918c').e(125,99,1.4,1.6,'#eef0ee');
list.push({id:'bucket-spade',label:'Bucket and spade',finish:'vinyl',w:180,h:200,svg:a.out()});
}
{ // ---- beach ball. Comment: six panels, each a lune from pole to pole, three facing us; a glossy skin; a small valve at the top pole. Could be mistaken for a globe: the panels meet at the poles and the valve says ball.
const a=A(170,170),R=76,cx=85,cy=86,tau=20*Math.PI/180;
// the outline puffs out over each of the six panels and pinches at the seams, so it does not read as a plain circle
const lobed=S(Array.from({length:36},(_,i)=>{const t=i/36*6.2832;const r=R+3.2*Math.abs(Math.cos(3*t));return[cx+r*Math.cos(t),cy+r*Math.sin(t)]}));
const P=(b,l)=>{const B=b*Math.PI/180,L=l*Math.PI/180,X=Math.cos(B)*Math.sin(L),Y=Math.sin(B),Z=Math.cos(B)*Math.cos(L),Y1=Y*Math.cos(tau)-Z*Math.sin(tau),Z1=Y*Math.sin(tau)+Z*Math.cos(tau);return[cx+R*X,cy-R*Y1,Z1]};
const bet=Array.from({length:19},(_,i)=>-90+i*10);
const panels=[[-150,-90,'#2b8fd6'],[-90,-30,'#e53b2c'],[-30,30,'#ffc932'],[30,90,'#1fa39a'],[90,150,'#7cc242'],[150,210,'#ff8a2a']];
panels.sort((p,q)=>Math.cos((p[0]+p[1])/2*Math.PI/180)-Math.cos((q[0]+q[1])/2*Math.PI/180));
a.p(lobed,'#2d4257');
for(const[l1,l2,col]of panels){const fw=bet.map(b=>P(b,l1)),bw=bet.slice().reverse().map(b=>P(b,l2));
 a.p(S([...fw,...bw]),a.lg(cx-R,cy-R,cx+R,cy+R,[mix(col,'#ffffff',.35),0],[col,.5],[mix(col,'#000000',.3),1]));
 a.line(S(fw,false),'#10253a',.9,.35);}
a.e(cx,cy,R,R,a.rg(66,60,110,['#ffffff',0,.5],['#ffffff',.3,.08],['#04243e',.78,0],['#04243e',1,.42]));
a.soft(62,50,14,10,'#ffffff',.95,-30).e(57,45,4,2.4,'#ffffff',-30,.95);
a.line(E(cx,cy,R-.5,R-.5,30),'#10253a',1.3,.35);
a.p(S([[81,6,1],[89,6,1],[88,16,1],[82,16,1]]),a.lg(81,6,89,16,'#f4f7fa','#9aa6b4')).e(85,6.5,4,2,'#ffffff').e(85,6.5,1.6,.9,'#8d98a6');
list.push({id:'beach-ball',label:'Beach ball',finish:'puffy',w:170,h:170,svg:a.out()});
}
{ // ---- beach parasol, seen from below. Comment: eight blue and white panels, scalloped rim, ribs running from the centre, a wooden pole through the middle, a metal tip. Could be mistaken for an open umbrella or a lampshade: the scallops, the stripes and the pole into sand say parasol.
const a=A(250,270),cxp=125,cyp=82,th=-12*Math.PI/180,rxp=110,ryp=66;
const Q=(t,r)=>{const dx=Math.cos(t)*rxp*r,dy=Math.sin(t)*ryp*r;return[cxp+dx*Math.cos(th)-dy*Math.sin(th),cyp+dx*Math.sin(th)+dy*Math.cos(th)]};
const K=8,blue=['#5aa8ea','#2c7fd0','#1b4f8f'],white=['#ffffff','#f4f6f8','#c3d1de'];
for(let k=0;k<K;k++){const a0=Math.PI*2*k/K,a1=Math.PI*2*(k+1)/K,am=(a0+a1)/2,c=k%2?white:blue;
 a.p(S([[cxp,cyp,1],[...Q(a0,1),1],Q(am,1.09),[...Q(a1,1),1]]),a.lg(70,20,190,170,[c[0],0],[c[1],.5],[c[2],1]));}
// underside: the dome inside is darker at the middle, lit at the upper left
a.soft(cxp+10,cyp+22,88,44,'#1d2e42',.38,-12).soft(72,38,40,16,'#ffffff',.55,-12);
for(let k=0;k<K;k++){const t=Math.PI*2*k/K,p=Q(t,1);a.line(`M${cxp} ${cyp}L${n(p[0])} ${n(p[1])}`,'#2a3a4e',1.3,.5)}
// scalloped rim, a light edge on the upper part
let rim='';for(let k=0;k<=K*4;k++){const t=Math.PI*2*k/(K*4),p=Q(t,1+(k%4===2?.07:0));rim+=(k?'L':'M')+n(p[0])+' '+n(p[1])}
a.line(rim+'Z','#ffffff',1.2,.5);
// pole through the middle, wood with light and shade
const top=[cxp,cyp],bot=[140,254];
a.line(`M${top[0]} ${top[1]}L${bot[0]} ${bot[1]}`,'#c79a5e',7);
a.line(`M${top[0]-2} ${top[1]+2}L${bot[0]-2} ${bot[1]-1}`,'#f1d29a',1.6,.85);
a.line(`M${top[0]+2.6} ${top[1]+2}L${bot[0]+2.6} ${bot[1]-1}`,'#8a5e32',1.6,.8);
a.e(cxp,cyp,5,4,'#d7aa6e').e(cxp-1.4,cyp-1.2,1.8,1.4,'#fbe7bd');
a.p(S([[136,252,1],[144,252,1],[141,262,1],[139,262,1]]),a.lg(136,252,144,262,'#eef1f4','#7f8a96'));
list.push({id:'parasol',label:'Beach parasol',finish:'vinyl',w:250,h:270,svg:a.out()});
}
{ // ---- ice cream cone. Comment: waffle cone with a real diagonal grid, a wafer rim, strawberry scoop with a scalloped skirt and a drip, vanilla scoop on top, a little glitter. Could be mistaken for a flame or a spinning top: the scoops and the grid say ice cream.
const a=A(120,220);
a.raw('<g transform="matrix(1.14 0 0 1.03 -8.4 -4.36)">'); // stretched to fill the box
const cone=S([[16,118,1],[104,118,1],[88,162],[72,196],[60,210,1],[48,196],[32,162]]);
a.p(cone,a.lg(16,118,104,210,['#f9d28a',0],['#e2a25a',.45],['#a86a30',.8],['#6e3e1a',1]));
a.clip(cone,()=>{let d1='',d2='';for(let c=-200;c<=260;c+=13){d1+=`M${c} 100L${c+160} 260`;d2+=`M${c+160} 100L${c} 260`}
 a.line(d1,'#8a4f22',2,.55).line(d2,'#8a4f22',2,.55).line(d1,'#fbe2a8',.9,.6).line(d2,'#fbe2a8',.9,.6);
 a.soft(40,150,10,36,'#fff2c8',.5,-8).soft(96,150,12,40,'#6a3a18',.6,-8)});
// wafer rim where the cone meets the scoop
const wafer=S([[12,112,1],[108,112,1],[106,124,1],[14,124,1]]);
a.p(wafer,a.lg(12,112,108,124,['#fbe3ae',0],['#f1c77e',.5],['#c58e4a',1]));
a.line('M14 118H106','#8f5a2a',1,.55).line('M24 114l-3 8M60 113l-2 9M92 114l-3 8','#8f5a2a',.8,.45);
// strawberry scoop with its scalloped skirt
const straw=S([[22,104],[24,80],[36,58],[56,48],[78,56],[92,76],[96,100],[92,116,1],[84,122],[74,116],[66,124],[56,116],[46,124],[36,116],[28,120,1],[22,110]]);
a.p(straw,a.lg(22,48,96,124,['#ffc8d7',0],['#f48aa8',.42],['#d24d78',.8],['#9c2a50',1]));
a.clip(straw,()=>{a.soft(40,70,12,10,'#fff0f5',.9,-20).soft(90,100,10,22,'#7c1f42',.55,8)});
a.line('M34 90l3 0M32 92l0 0M40 80l0 0M70 78l2 2M60 96l2 0M80 92l3 0','#ffffff',1.8,.9);
a.line('M38 98l3 2M76 108l2 2M52 100l0 0','#7c1f42',1.4,.6);
// drip down the side
const drip=S([[80,114],[90,114],[92,132],[90,144],[86,148,1],[82,144],[80,132]]);
a.p(drip,a.lg(80,114,92,148,'#f48aa8','#b8456c')).line('M86 118Q87 128 86 136','#ffd6e2',1.2,.8);
// vanilla scoop on top, pale with blue-grey shade on its lower side
const van=S([[26,58],[24,40],[32,22],[46,12],[60,10],[74,12],[88,22],[96,40],[96,58],[88,68],[78,64],[70,74],[60,68],[50,76],[40,66],[32,70]]);
a.p(van,a.lg(24,10,96,76,['#ffffff',0],['#fff6e2',.45],['#cdd6e0',.8],['#9fb0c2',1]));
a.clip(van,()=>{a.soft(44,28,11,9,'#ffffff',.95,-30).soft(84,56,12,16,'#9fb0c2',.6,-20).soft(60,72,34,5,'#a9b8c8',.5)});
a.line('M32 56Q60 60 94 56','#b7c3d1',1,.5);
a.raw('</g>');
list.push({id:'ice-cream',label:'Ice cream cone',finish:'glitter',w:120,h:220,svg:a.out()});
}
{ // ---- sanderling, running on the tide line. Comment: pale grey-white underparts with blue-grey shade, grey back, black shoulder mark, short black bill, black legs. Could be mistaken for a dunlin or a plover: the black legs, bill and shoulder mark say sanderling.
const a=A(180,140);
a.raw('<g transform="matrix(1.06 0 0 1 3 -2.5)">'); // moved and widened a touch to fill the box
const b=a.bird({x:90,y:56,L:106,tilt:6,fat:.62,neck:[40,.06,.36],head:.2,bill:[.2,.055,0],billCol:['#2c2f30','#111314'],tail:.16,tailW:.16,legs:.6,legW:.032,legCol:'#1f1f1f',perch:131,
 col:['#cfd1cc','#a7abab','#6b7173'],belly:['#fbfbf8','#eceeea','#aeb8c0'],wing:['#b8bcbc','#8e9596','#50585a'],headCol:['#d6d8d4','#b9bdbc','#7e8588'],tailCol:['#8f9596','#5e6668','#3f4648'],
 marks(part,s,{T}){if(part==='wing'){a.p(S([T(.02,.02),T(.2,.05),T(.34,0),T(.24,-.08),T(.02,-.07)]),'#1d2123');a.line(S([T(0,.08),T(.4,.1)],false),'#fbfbf8',2,.9)}}});
a.eye(b.eye[0],b.eye[1],2.6,'#1a1410');
a.raw('</g>');
list.push({id:'sanderling',label:'Sanderling',finish:'vinyl',w:180,h:140,svg:a.out()});
}
module.exports=list;
