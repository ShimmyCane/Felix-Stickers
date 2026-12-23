// Savanna sunset, part b: white rhino, hippo, lilac-breasted roller, guineafowl, flap-necked chameleon, dung beetle.
// Look: node tools/build_set.js savanna-sunset look b <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- white rhino, side view facing left. Checked: square wide lip, two horns (front one longer), shoulder hump, folded grey skin, tubular ears, pad feet
const a=A(286,176),X=u=>112+u*92,Y=v=>158-v*92,dk='#3a3a3c';
const z=a.quad({x:112,base:158,h:92,len:1.5,depth:.6,leg:.16,rump:.96,neck:[2,.34],neckW:[.62,.42],head:[30,.62],type:'cow',muzzle:1.3,foot:'pad',hump:.05,sag:.02,
 col:['#aeada9','#8f8d8a','#5d5c5e'],legCol:['#9a9894','#7d7b78','#4f4e51'],footCol:'#3b3a3d',headCol:['#a7a5a1','#8d8b88','#5c5b5d'],
 behindHead(at){a.limb([[...at(.5,.34),7],[...at(.46,.5),4.5],[...at(.42,.58),1.5]],'#2f2c2a')},
 marks(part,s,at){
  if(part==='body'){a.soft(X(.45),Y(.95),44,9,'#e6e4df',.55);
   a.line(S([[X(.2),Y(.92)],[X(.27),Y(.6)],[X(.21),Y(.34)]],false),dk,2.6,.75);
   a.line(S([[X(.62),Y(.96)],[X(.67),Y(.7)],[X(.6),Y(.46)]],false),dk,2.6,.75);
   a.line(S([[X(.4),Y(.7)],[X(.46),Y(.56)]],false),dk,1.6,.6);}
  if(part==='head'){a.soft(...at(.3,-.2),16,8,'#ffffff',.25);}
 }});
const ear=a.limb([[...z.at(.24,.22),5],[...z.at(.22,.38),4],[...z.at(.27,.44),2.4]],'#7e7c79');
a.limb([[...z.at(.84,.16),9],[...z.at(.8,.34),7],[...z.at(.7,.52),5],[...z.at(.6,.64),1.8]],'#3d3834');
a.line(S([z.at(.8,.2),z.at(.73,.4),z.at(.67,.5)],false),'#8c8178',1.4,.7);
a.eye(...z.eye,2.8,'#2a2421');
a.line(S([z.at(.98,-.07),z.at(.72,-.1)],false),'#33302e',1.4,.8);
a.e(...z.at(.97,.09),1.8,1.2,'#23201f');
const[tx,ty]=z.tail;a.limb([[tx-2,ty-2,6],[tx+2,ty+14,4],[tx+1,ty+30,2.4]],'#6d6b68');
list.push({id:'rhino',label:'White rhino',finish:'vinyl',w:286,h:176,svg:a.out()});
}
{ // ---- hippopotamus, side view standing facing left. Checked: barrel body on short stubby legs, huge wide muzzle with a pink mouth, small ears and eyes high on the skull, pink belly, folds
const a=A(256,158),c=['#b1a3ac','#8f8089','#5d4e5b'],pk='#e7a0a6';
// far legs, darker, behind the body
a.p(S([[190,118],[200,120],[202,144],[206,148],[186,150],[184,144],[186,126]]),c[2]);
a.p(S([[116,118],[128,122],[126,144],[130,148],[112,150],[110,142]]),c[2]);
// one outline: head with a wide muzzle, barrel back, rump, near hind leg, belly, near front leg, chin
const body=S([[6,100],[8,90],[18,82],[34,74],[48,64],[62,56],[78,50],[96,50],[112,54],[132,58],[156,60],[182,64],[206,68],[226,74],[240,84],[250,100],[252,116],[246,128],[236,134],[238,140],[236,148],[224,150],[216,146],[212,138],[206,128],[196,122],[176,122],[160,122],[140,122],[120,122],[112,128],[110,138],[106,146],[104,150],[92,151],[88,146],[88,136],[84,128],[74,124],[62,122],[54,118],[40,116],[26,118],[14,116],[6,110]]);
a.p(body,a.lg(0,50,0,136,[c[0],0],[c[1],.5],[c[2],1]));
a.clip(body,()=>{a.soft(120,116,80,8,pk,.8).soft(146,68,60,12,'#efe6ec',.6,6).soft(60,100,30,12,pk,.5,-10).soft(230,116,20,26,c[2],.5,0).soft(150,140,110,10,c[2],.55)
 a.line('M92 134Q112 132 130 136M180 132Q200 130 218 134','#4a3d48',1.6,.5);
 for(let i=0;i<12;i++){const x=R(20,240),y=R(70,118);a.e(x,y,1.6,1,'#4a3d48',0,.35)}});
// skin folds on neck, shoulder, thigh
a.line(S([[96,64],[104,80],[98,96]],false),c[2],2,.6).line(S([[68,88],[76,100],[70,110]],false),c[2],1.8,.55);
a.line(S([[206,94],[214,108],[208,120]],false),c[2],2,.55).line(S([[150,94],[156,108]],false),c[2],1.6,.5);
// the mouth: a pink gape behind a lip line
a.p(S([[10,106],[28,110],[46,106],[42,112],[26,116],[12,114]]),pk).line(S([[6,104],[24,108],[46,103]],false),'#2d2129',2,.9);
a.p(S([[9,96],[12,92],[18,90],[16,96]]),'#2a1f25');a.p(S([[20,90],[24,87],[28,89],[24,92]]),'#2a1f25');
// small ear and eye high on the skull, cheek blush
a.p(S([[80,54],[84,44,1],[94,44],[96,54]]),c[2]).p(S([[84,50],[86,46],[91,46],[92,52]]),'#c9a0a8');
a.soft(48,88,12,7,pk,.6,-10);
a.eye(60,70,4.2,'#3b2d37');a.e(61.5,68.5,1.2,1.2,'#fff');
// toes on each foot
a.line('M226 148v-4M231 148v-4M236 146v-5M94 150v-4M99 150v-4M104 149v-4','#2d2129',1.2,.7);
list.push({id:'hippo',label:'Hippopotamus',finish:'puffy',w:256,h:158,svg:a.out()});
}
{ // ---- lilac-breasted roller, perched upright on a dry stick. Checked: lilac breast, turquoise belly and head, brilliant blue wing, long tail, strong dark bill
const a=A(168,176);
// dry stick under the feet
const stick=S([[6,150],[60,146],[110,150],[162,144],[164,149,1],[110,155],[60,152],[6,156,1]]);
a.p(stick,a.lg(0,144,0,156,'#b59a74','#5e4a34')).line('M10 151Q60 147 108 151T160 147','#e8d6b4',.8,.7);
const b=a.bird({x:86,y:92,L:90,tilt:35,fat:.52,neck:[60,.08,.3],head:.2,bill:[.26,.08,.5],billCol:['#4a3f3a','#1f1816'],billDown:4,tail:.42,tailW:.14,legs:.24,perch:146,legCol:'#5a4636',
 col:['#a97a4c','#7d5634','#4f3420'],belly:['#6fd9d6','#2fa8b5','#11707f'],wing:['#4b97f0','#2466d4','#123a8c'],headCol:['#58c9cf','#2a9fb4','#135f72'],tailCol:['#2b8fd8','#1768b0','#0b3d7a'],wingL:.66,
 marks(part,body,q){if(part==='body'){const{T}=q;a.soft(...T(-.3,-.12),18,10,'#b9a2e0',.8,-30).p(S([T(-.46,.16),T(-.22,.32),T(.04,.24),T(.02,-.02),T(-.22,-.12),T(-.46,-.02)]),a.lg(...T(-.4,.2),...T(-.1,-.1),['#c8b2ea',0],['#9580c8',.6],['#6e5aa6',1]),'opacity=".9"');}}});
a.eye(b.eye[0],b.eye[1],2.6,'#d9a22a');
list.push({id:'lilac-roller',label:'Lilac-breasted roller',finish:'foil',w:168,h:176,svg:a.out()});
}
{ // ---- helmeted guineafowl, side view. Checked: round slate body spotted with white, breast round and full, short neck, small bare blue head with a bony casque, red wattle, strong bill
const a=A(186,168),c=['#8a95a0','#5b6572','#363e48'],W='#f7f5ee';
// far leg, darker
a.limb([[124,126,4],[122,138,3],[124,148,2.6]],'#3a3432');a.p(S([[116,148],[124,146],[132,150],[128,153],[118,153]]),'#2a2422');
// tail: short and barred, drooping behind the round body
a.p(S([[140,96],[156,100],[170,116,1],[158,122],[146,116]]),a.lg(140,96,170,120,c[1],c[2]));
a.line('M150 104L164 112M148 110L162 118','#2e3640',1.4,.7);
// body: round breast, full back, the head set on a short neck
const body=S([[24,62,1],[36,56],[46,48],[56,42],[68,42],[78,50],[84,62],[94,68],[108,66],[124,68],[138,76],[150,88],[158,104],[156,118],[144,126],[126,130],[106,130],[88,126],[76,118],[70,106],[62,96],[52,88],[42,80],[32,72]]);
a.p(body,a.lg(60,48,130,126,[c[0],0],[c[1],.55],[c[2],1]));
a.clip(body,()=>{for(let r=0;r<6;r++)for(let i=0;i<8;i++){const x=66+i*11+(r%2)*5.5+R(-1.5,1.5),y=74+r*9+R(-1.5,1.5);a.e(x,y,1.7,1.4,W,0,.92)}
 a.soft(100,96,34,12,'#a9b3bd',.45,-6).soft(108,122,40,8,'#2a323b',.6,-4)});
// wing: a folded shape with feather lines
const wing=S([[80,80],[100,78],[124,82],[144,94],[156,108,1],[136,112],[112,106],[90,98]]);a.p(wing,a.lg(80,78,156,112,c[1],c[2]));
a.line('M96 88Q120 94 150 108M100 96Q124 102 146 112','#1d242c',1,.7);
// bare head: blue skin, a red wattle under the bill, the casque over the crown
const hd=S([[40,62],[44,50],[54,46],[64,48],[70,58],[66,70],[54,74],[44,70]]);a.p(hd,a.rg(58,60,18,['#7fa8ee',0],['#3a6cc4',.7],['#1c3c86',1]));
a.p(S([[44,50],[48,40],[56,34,1],[64,40],[62,50]]),a.lg(44,34,64,50,'#d6c8a2','#7d6a48'));
a.line(S([[50,46],[54,40],[59,39]],false),'#f2ead2',1,.7);
a.limb([[60,72,3.5],[58,80,2.6],[56,86,1.8]],'#c8323a');
a.eye(56,58,2.8,'#e0a52a');
// strong bill, pale at the base
a.p(S([[24,62,1],[36,56],[42,60],[36,66]]),a.lg(24,58,42,66,'#9c8c6a','#4b4030'));
// legs and toes
a.limb([[100,126,5],[98,138,3.6],[96,148,3]],'#4e4a48');a.p(S([[86,148],[96,146],[104,150],[100,153],[88,153]]),'#2a2422');
list.push({id:'guineafowl',label:'Helmeted guineafowl',finish:'paper',w:186,h:168,svg:a.out()});
}
{ // ---- flap-necked chameleon on a branch. Checked: turret eye with a gold iris, casque crest with a row of spines, tall compressed body on long legs with pincer feet, tail rolled in a spiral
const a=A(226,128),G=['#b4e26e','#6aab3c','#2e6426'],P='#eef2a6';
a.p(S([[4,113],[60,107],[120,111],[180,105],[222,109],[222,117,1],[180,113],[120,119],[60,116],[4,120,1]]),a.lg(0,105,0,120,'#b89c74','#5e4a34')).line('M8 112Q60 107 120 111T218 110','#dcc9a6',.9,.7);
// tail: thick at the root, rolled under into a spiral that tapers
const tl=[[176,72,9],[184,82,7.6]];for(let i=0;i<=40;i++){const t=Math.PI*.6+i/40*2.4*Math.PI,r=13-i*.12;tl.push([204+Math.cos(t)*r,94+Math.sin(t)*r,6.6-i*.11])}
a.limb(tl,a.lg(176,70,212,104,G[0],G[2]));
// far legs, long and darker, behind the body
a.limb([[110,84,6],[108,96,4.4],[106,106,3.2]],G[2]);a.limb([[136,84,6],[134,96,4.4],[134,106,3.2]],G[2]);
// body: the head is set high, the casque rises above the eye, the back is deep and arched
const body=S([[12,66,1],[20,56],[30,48],[40,42],[50,36],[60,30],[72,23],[84,25],[94,33],[104,38],[120,36],[138,40],[156,48],[170,56],[180,64],[182,74],[172,80],[156,84],[138,86],[118,88],[100,88],[82,86],[64,84],[48,80],[34,76],[22,72]]);
a.p(body,a.lg(0,23,0,88,[G[0],0],[G[1],.55],[G[2],1]));
a.clip(body,()=>{a.soft(70,34,26,10,'#eefbd0',.55,-10).soft(140,62,60,10,G[2],.5,10).soft(110,84,40,6,'#24501c',.6)
 a.line(S([[52,76],[92,78],[132,76],[170,70]],false),P,2.6,.85);
 a.line(S([[60,42],[76,34],[90,40],[110,46],[140,48],[168,58]],false),'#2d6322',2,.6);
 for(let i=0;i<16;i++){const x=R(36,176),y=R(44,84);a.e(x,y,1.3,1.1,R()>.5?'#d8f29c':'#2c6020',0,.55)}});
// dorsal spines
for(const[x,y]of[[98,36],[112,35],[126,37],[140,41],[156,48]])a.p(S([[x-3.5,y+1],[x+.5,y-5,1],[x+3.5,y+1]]),G[1]);
// turret: a cone with the eye in it
const turret=S([[26,52],[32,40],[38,32,1],[46,38],[46,50],[36,56]]);a.p(turret,a.lg(32,32,46,56,G[0],G[1]));
a.eye(38,46,5.6,'#c9a52a');a.line(S([[30,54],[38,58],[46,52]],false),'#2d6322',1,.7);
// long near legs with pincer feet: two toe groups gripping the branch
a.limb([[86,84,7],[84,96,5],[82,106,3.8]],G[1]);a.limb([[82,106,3],[76,109,2.2],[72,110,1.8]],G[1]);a.limb([[82,106,3],[88,109,2.2],[92,110,1.8]],G[1]);
a.limb([[156,82,8],[154,96,5.5],[152,106,4]],G[1]);a.limb([[152,106,3],[146,109,2.2],[142,110,1.8]],G[1]);a.limb([[152,106,3],[158,109,2.2],[162,110,1.8]],G[1]);
list.push({id:'chameleon',label:'Flap-necked chameleon',finish:'vinyl',w:226,h:128,svg:a.out()});
}
{ // ---- dung beetle, pushing its ball backwards with the hind legs; head left. Checked: domed glossy black shell, ridged wing cases, spiny front legs, a round smooth ball
const a=A(168,128),K=['#3c4a5a','#1c2430','#0b0f16'],Bl=['#c08f58','#8a5a2e','#56361a'];
const C=[];for(let i=0;i<30;i++)C.push([126+Math.cos(i/30*6.283)*34,90+Math.sin(i/30*6.283)*34]);const ball=S(C);
a.p(ball,a.rg(112,70,42,[Bl[0],0],[Bl[1],.6],[Bl[2],1]));
a.clip(ball,()=>{for(let i=0;i<10;i++){const x=R(96,152),y=R(60,118);a.line(`M${n(x)} ${n(y)}q${n(R(-6,6))} ${n(R(-5,5))} ${n(R(-8,8))} ${n(R(-6,6))}`,R()>.5?'#4a2d14':'#d1a46e',1.2,.6)}a.soft(112,70,14,9,'#eccb92',.7,-20)});
// front and middle legs: thick femur, flat spiny shin, claws
a.limb([[40,92,7],[30,106,5],[24,118,3.5],[20,124,2.4]],K[1]);
a.limb([[72,98,6],[68,110,4.5],[64,120,3]],K[1]);
a.line('M34 100l-7-2M30 110l-7-1M28 118l-5 0M66 104l-6-2M64 114l-5-1','#2a1f14',1.3,.9);
// hind legs, hooked round the ball's left side
a.limb([[108,84,9],[110,98,6.5],[106,108,5],[98,114,3.8]],K[1]);a.line('M106 88Q108 98 104 106','#4a5a6c',1.2,.6);
// shell: a dome with ridges along the wing cases
const shell=S([[6,76,1],[16,66],[30,52],[48,38],[70,28],[92,26],[108,32],[118,48],[122,64],[118,80],[106,92],[88,100],[64,102],[44,98],[26,90],[14,84]]);
a.p(shell,a.lg(30,26,116,100,[K[0],0],[K[1],.55],[K[2],1]));
a.clip(shell,()=>{a.soft(70,36,28,8,'#e8f6ff',.75,-10).soft(100,70,10,24,'#6b7d92',.45,8).soft(40,88,22,8,'#000',.6,-16);
 for(let i=0;i<3;i++){const x0=52+i*16;a.line(S([[x0,30],[x0+8,58],[x0+4,94]],false),'#0a0d14',1.5,.7).line(S([[x0+3,32],[x0+10,60],[x0+7,92]],false),'#5a6c84',.8,.5)}});
// head shield with two short clypeus horns
const head=S([[6,76,1],[14,66],[22,64],[30,70],[30,82],[18,86]]);a.p(head,a.lg(6,64,30,86,K[0],K[2]));
a.limb([[16,68,4],[8,60,2.8],[4,54,1.8]],K[1]);
a.e(20,74,2,1.6,'#c24b1a');
list.push({id:'dung-beetle',label:'Dung beetle',finish:'puffy',w:168,h:128,svg:a.out()});
}
module.exports=list;
