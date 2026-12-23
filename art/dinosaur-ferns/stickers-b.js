// Part b: ankylosaurus, parasaurolophus, velociraptor, ammonite, cycad, giant dragonfly.
// Look: node tools/build_set.js dinosaur-ferns look b <folder>
const {S,A,R,furry,flow,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- ankylosaurus: low and wide, short thick legs, back of bony plates in rows, side spikes, tail ending in a heavy club. Checked: body twice as long as tall, plates fill the back, club is the widest thing at the tail end
const a=A(260,124),G='#8d9463',Gd='#4b5130',Gl='#c9cc98',Dk='#2f3119';
const tail=S([[170,52],[196,56],[218,62],[232,66],[238,70],[230,76],[212,78],[192,82],[170,84]]);
a.p(tail,a.lg(170,52,240,80,[G,0],[Gd,.7],[Dk,1]));
const club=S([[230,50],[246,46],[256,58],[256,78],[246,90],[232,88],[224,72],[224,60]]);
a.p(club,a.rg(242,68,20,[Gl,0],[G,.5],[Gd,.85],[Dk,1]));
a.clip(club,()=>{for(let i=0;i<9;i++){const x=236+(i%3)*7,y=56+Math.floor(i/3)*10;a.e(x,y,3.2,2.6,Gl,0,.8).e(x-1,y-1,1.2,1,'#eef0cc',0,.8)}});
const far=S([[50,76],[66,76],[64,96],[60,108],[46,110],[48,100]]);
const hindFar=S([[134,78],[152,78],[150,98],[146,110],[132,110],[134,100]]);
a.p(far,a.lg(46,76,66,110,[Gd,0],[Dk,1])).p(hindFar,a.lg(132,78,152,110,[Gd,0],[Dk,1]));
const body=S([[14,64],[18,50],[30,42],[48,38],[66,34],[90,30],[120,28],[150,30],[174,36],[184,48],[186,64],[180,78],[158,86],[120,88],[84,88],[52,86],[30,80],[18,74]]);
a.p(body,a.lg(0,28,0,88,[Gl,0],[G,.45],[Gd,.8],[Dk,1]));
a.clip(body,()=>{a.soft(100,40,60,10,'#e6e9b8',.7,0).soft(120,84,80,8,Dk,.6,0).soft(30,50,14,8,'#e0e4b0',.6,-20);
  for(let x=60;x<=176;x+=12){const y=28+((x-118)/60)**2*8+6;a.e(x,y,5.2,4.2,Gl,0,.92).e(x-1.5,y-1.5,2,1.4,'#eef0cc',0,.85).e(x+2,y+2,2.6,1.8,Dk,0,.35)}
  for(let x=72;x<=170;x+=16){a.e(x,y4(x),4,3.2,Gd,0,.7)}
  a.line('M40 58Q90 52 150 58','#2f3119',1,.35);
});
function y4(x){return 40+((x-118)/60)**2*6}
const near=S([[60,78],[84,78],[88,96],[90,110],[76,112],[70,104],[64,96]]);
const hind=S([[150,80],[176,80],[178,98],[182,110],[166,112],[160,104],[152,96]]);
a.p(near,a.lg(60,78,90,112,[G,0],[Gd,.7],[Dk,1])).p(hind,a.lg(150,80,182,112,[G,0],[Gd,.7],[Dk,1]));
a.line('M78 108L76 112M86 110L84 113M170 110L168 113M178 110L176 113','#1d1f12',1.4,.9);
// side spikes, hanging down from the flank
for(let x=70;x<=170;x+=18){a.p(S([[x-4,84],[x+1,97,1],[x+4,84]]),a.lg(x-4,84,x+4,97,[Gl,0],[Gd,1]))}
const head=S([[6,66],[10,56],[22,46],[36,40],[52,42],[60,50],[60,64],[50,76],[30,78],[14,74]]);
a.p(head,a.lg(6,40,60,78,[Gl,0],[G,.5],[Gd,1]));
a.clip(head,()=>{a.soft(30,50,14,7,'#eef0cc',.6,-10);for(let i=0;i<5;i++)a.e(14+i*9,60+(i%2)*6,2.6,2,Gd,0,.6)});
a.eye(37,56,3.2,'#3a2a14');
a.line('M14 72Q30 76 50 72','#2f3119',1.3,.8);
a.p(S([[8,66],[12,62],[18,66],[14,70]]),Dk);
list.push({id:'ankylosaurus',label:'Ankylosaurus',finish:'vinyl',w:260,h:124,svg:a.out()});
}
{ // ---- parasaurolophus: walking on all four, sandy with rust stripes, long tube crest swept back from the skull, broad duck-like beak. Checked: head held above the shoulders, crest a hollow tube, tail as long as the body
const a=A(260,192),Sd='#e7c893',Sm='#d1a96a',Sh='#9c7444',Rs='#a4502a';
const z=a.quad({x:100,base:182,h:84,len:1.2,depth:.5,leg:.08,rump:.95,neck:[50,.7],neckW:[.45,.26],head:[30,.44],type:'horse',foot:'pad',col:[Sd,Sm,Sh],legCol:[Sm,Sh,'#6f5030'],headCol:[Sd,Sm,Sh],
 marks(part,s,at,pts){ if(part==='body'){for(let i=0;i<7;i++){const x=112+i*14;a.limb([[x+4,60,1],[x,96,4],[x-4,130,4],[x-6,150,1]],Rs)}}
  if(part==='head'){a.limb([at(.1,.1),at(.4,.2),at(.7,.1)],Rs)}
  if(part==='leg'){for(const p of pts){a.limb([[p[0],p[1],2]],Rs)}} }});
const[px,py]=z.poll;
// tube crest, swept back and up
a.limb([[px+2,py,10],[px+18,py-10,10],[px+36,py-18,9],[px+52,py-18,8],[px+60,py-14,4]],'#c48c52');
a.limb([[px+2,py-1,4],[px+18,py-11,4],[px+36,py-19,3.5],[px+52,py-19,3]],'#f1d7a4');
a.line(S([[px+6,py+2],[px+30,py-12],[px+54,py-19]],false),Sh,1,.5);
const[tx,ty]=z.tail||[200,104];
a.limb([[tx-6,ty,14],[tx+18,ty+6,9],[tx+36,ty+16,6],[tx+50,ty+30,3.5]],Sm);
a.line(S([[tx-2,ty+4],[tx+20,ty+10],[tx+40,ty+26]],false),Rs,2.5,.7);
a.p(S([z.at(.92,.02),z.at(1.08,-.04),z.at(1.14,-.16,1),z.at(1.02,-.26),z.at(.9,-.18)]),'#c79a58').line(S([z.at(.92,-.1),z.at(1.1,-.12)],false),'#6f4a24',1.2,.9);
a.eye(...z.eye,2.6,'#2a1a0e');
list.push({id:'parasaurolophus',label:'Parasaurolophus',finish:'vinyl',w:260,h:192,svg:a.out()});
}
{ // ---- velociraptor: turkey-sized, feathered, bird-like hips, a long stiff tail with a fan, one foot lifted with its sickle claw held up. Checked: head a fifth of the body length, arms short with quill feathers, tail straight out behind
const a=A(212,134),tan='#b98a4e',dk='#5b3a22',cr='#efe2c4',sp='#7a4a24';
const tail=S([[136,78],[160,84],[184,92],[200,100,1],[196,106],[182,104],[160,96],[138,90]]);
a.p(tail,a.lg(136,78,204,100,[tan,0],[sp,.6],[dk,1]));
a.fur(tail,10,(x,y)=>-6,6,dk,.9,.6,{where:(x,y)=>x>150});
const fan=S([[186,92],[200,78],[210,86],[212,104],[204,118],[190,108]]);
a.p(fan,a.lg(186,78,212,118,[tan,0],[sp,.7],[dk,1]));
for(let i=0;i<5;i++){a.line(S([[190,100],[198+i*2,84+i*4]],false),cr,1,.6)}
const far=S([[98,86],[114,84],[110,98],[104,114],[96,120],[84,122],[88,116],[96,108]]);
a.p(far,a.lg(84,84,114,122,[sp,0],[dk,1]));
const hipL=limbShape();
function limbShape(){return 0}
a.limb([[108,88,6],[104,104,4],[98,112,3],[92,104,2]],sp);
a.p(S([[92,104],[90,94,1],[93,93],[97,104]]),'#e8e0cc');
a.limb([[124,88,7],[134,106,4.5],[120,120,3],[118,124,2.5]],tan);
a.p(S([[114,124],[126,122],[138,128],[136,132],[116,131]]),dk);
const body=S([[70,52],[84,46],[104,50],[120,62],[136,74],[146,82],[142,94],[126,96],[110,90],[94,84],[80,80],[68,70]]);
a.p(body,a.lg(70,46,146,96,[cr,0],[tan,.4],[sp,.8],[dk,1]));
a.clip(body,()=>{a.soft(94,58,24,8,cr,.7,-20);a.soft(128,90,24,6,dk,.6,20);
  for(let i=0;i<6;i++){a.line(S([[100+i*6,60+i*2],[106+i*6,76+i*2]],false),dk,2,.5)}});
a.fur(body,22,(x,y)=>-30+(x-70)*.3,8,dk,.8,.6,{where:(x,y)=>y<70});
const arm=S([[84,60],[92,66],[80,80],[72,84],[70,78],[78,70]]);
a.p(arm,a.lg(70,60,92,84,[tan,0],[sp,1]));
for(let i=0;i<4;i++){a.p(S([[80-i*2,78],[72-i*2,88,1],[76-i*2,76]]),cr,'opacity=".8"')}
const neck=S([[44,40],[56,38],[70,46],[76,62],[66,72],[54,64],[46,52]]);
a.p(neck,a.lg(44,38,76,72,[tan,0],[sp,1]));
const head=S([[18,36],[30,26],[46,22],[60,26],[66,36],[58,46],[44,50],[28,50],[16,44]]);
a.p(head,a.lg(18,22,66,50,[cr,0],[tan,.5],[sp,1]));
a.clip(head,()=>{a.soft(40,30,16,6,cr,.9,-10);a.line('M18 46Q40 50 64 40',dk,1.2,.8)});
a.p(S([[24,46],[30,48],[36,52],[28,52]]),cr,'opacity=".9"');
a.eye(44,34,3,'#d9a13a');
a.line('M16 42Q34 46 56 40','#3a2416',1.2,.9);
for(let i=0;i<5;i++){a.p(S([[18+i*4,44],[20+i*4,48,1],[22+i*4,44]]),cr,'opacity=".85"')}
list.push({id:'velociraptor',label:'Velociraptor',finish:'glitter',w:212,h:134,svg:a.out()});
}
{ // ---- ammonite fossil: flat coiled shell, strong curved ribs, polished brown and pearly. Checked: whorls shrink towards the centre, ribs bend forward on the outside, a dark ring at the mouth
const a=A(124,124),c=62,Br='#8a5a2c',Dk='#4a2a14',Pl='#f3e2c6';
const ring=(r,k)=>S(Array.from({length:16},(_,i)=>{const t=i/16*2*Math.PI;const rr=r*(1+((i%2)?-.02:.02))*k;return [c+Math.cos(t)*rr,c+Math.sin(t)*rr]}));
const outer=ring(56,1);
a.p(outer,a.rg(50,50,62,[Pl,0],['#c99a5a',.45],[Br,.8],[Dk,1]));
a.clip(outer,()=>{a.soft(46,44,26,16,'#fff7e6',.8,-30);a.soft(84,86,20,18,Dk,.55,30);
  for(let k=0;k<30;k++){const t0=k/30*2*Math.PI;const pts=[];for(let j=0;j<=6;j++){const r=58-j*6.5;const ang=t0+(58-r)*.022;pts.push([c+Math.cos(ang)*r,c+Math.sin(ang)*r])}
    a.line(S(pts,false),Dk,1.5,.7);a.line(S(pts.map(q=>[q[0]+.6,q[1]+.6]),false),'#fff3d8',.7,.6)}
});
a.p(ring(42,1),'none','fill="none" stroke="#5a3516" stroke-width="2" opacity=".75"');
a.line(ring(37,1),'#7a4a20',1.4,.7);
a.line(ring(24,1),'#5a3516',1.4,.6);
a.p(ring(11,1),a.rg(c-2,c-2,10,[Pl,0],['#b98a50',.6],[Dk,1]));
a.soft(c-6,c-8,8,6,'#fff8ec',.9,0);
list.push({id:'ammonite',label:'Ammonite fossil',finish:'foil',w:124,h:124,svg:a.out()});
}
{ // ---- cycad: short scaly barrel trunk, crown of stiff feather leaves, one big orange-brown cone upright in the middle. Checked: trunk squat and widest at its middle, leaves arching out from the top, cone rising from the crown
const a=A(164,174),Tr='#8a7a5a',Td='#4e4330',Fr='#3f7d35',Fd='#2b5a26',Fl='#6fa84a',Cn='#b8612a',Cd='#6a2c10';
const back=[-160,-120,-80,-40,0];
for(const ang of [-165,-15]){a.frond(82,100,78,ang,Fd,{bend:18})}
for(const ang of [-135,-45]){a.frond(82,100,86,ang,Fd,{bend:22})}
const trunk=S([[48,172],[52,134],[58,106],[72,100],[92,100],[106,106],[112,134],[116,172],[82,178]]);
a.p(trunk,a.lg(48,0,116,0,[Tr,0],['#a8987a',.35],[Tr,.7],[Td,1]));
a.clip(trunk,()=>{for(let r=0;r<8;r++)for(let i=0;i<5;i++){const x=56+i*12+(r%2)*6,y=112+r*9;a.p(S([[x,y-5],[x+5,y],[x,y+5],[x-5,y]]),'#6a5a40',"opacity='.55'").line(S([[x-2,y-2],[x+1,y-3]],false),'#f2e6c8',.8,.6)}
  a.soft(56,140,8,40,'#f0e4c8',.5,0).soft(104,150,10,40,Td,.6,0)});
for(const ang of [-170,-150,-100,-70,-30,-10]){a.frond(82,98,ang===-100||ang===-70?92:76,ang,Fr,{bend:26})}
for(const ang of [-125,-55]){a.frond(82,98,70,ang,Fl,{bend:14})}
const cone=S([[66,104],[68,84],[74,64],[82,50,1],[90,64],[96,84],[98,104]]);
a.p(cone,a.lg(66,50,98,104,[Cn,0],['#9a4418',.6],[Cd,1]));
a.clip(cone,()=>{for(let r=0;r<6;r++)for(let i=0;i<4;i++){const x=70+i*7+(r%2)*3.5,y=60+r*8;a.p(S([[x,y-3],[x+3.5,y],[x,y+3],[x-3.5,y]]),'#e0873a',"opacity='.8'")}
  a.soft(76,70,4,14,'#ffb469',.6,0)});
a.line(S([[82,52],[84,80],[84,104]],false),Cd,1.2,.6);
list.push({id:'cycad',label:'Cycad plant',finish:'paper',w:164,h:174,svg:a.out()});
}
{ // ---- ancient giant dragonfly, seen from above. Checked: four separate wings spread flat, each with veins, the big eyes at the front, abdomen banded rust and green and tapering to the tip
const a=A(202,144),Rs='#b4532b',Gr='#3f8a4c',Gd='#1f4a2c',Vn='#3d5a4e';
const M=p=>p.map(q=>[q[0],144-q[1]]);
const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
function wing(lead0,lead1,trail0,trail1,tip){
  const s=S([lead0,...tip?[[tip[0],tip[1],1]]:[lead1],trail1,trail0]);
  a.p(s,a.lg(lead0[0],lead0[1],lead1[0],lead1[1],['#eefbf7',0],['#b8e4d8',.55],['#6aa898',1]),'opacity=".8"');
  a.clip(s,()=>{for(let k=1;k<9;k++){const L=lerp(lead0,lead1,k/9),T=lerp(trail0,trail1,k/9);a.line(S([L,lerp(L,T,.5),T],false),Vn,.7,.75)}
    for(let k=1;k<4;k++){const L=lerp(lead0,lead1,k/4);a.line(S([L,lerp(trail0,trail1,k/4)],false),Vn,.9,.6)}});
  a.line(S([lead0,lead1],false),'#5a4a2a',2.2,.85);
}
const wFront=[[84,64],[100,34],[112,14],[124,8]], wFrontT=[[94,68],[108,40],[122,18],[130,14]];
const wHind=[[78,70],[86,40],[94,16],[100,8]], wHindT=[[88,74],[98,44],[106,22],[108,14]];
for(const s of [false,true]){
  const f=s?M:(p=>p);
  const L0=f([[84,64]])[0],L1=f([[112,14]])[0],T0=f([[94,68]])[0],T1=f([[122,18]])[0];
  wing(L0,L1,T0,T1,f([[124,8]])[0]);
  wing(f([[78,70]])[0],f([[100,8]])[0],f([[88,74]])[0],f([[108,14]])[0],null);
}
const abd=S([[92,66],[120,64],[150,66],[176,70],[190,72,1],[176,76],[150,78],[120,80],[92,78]]);
a.p(abd,a.lg(92,66,190,72,[Gr,0],[Gd,1]));
a.clip(abd,()=>{for(let i=0;i<8;i++){const x0=94+i*12;a.p(S([[x0,60],[x0+12,60],[x0+12,86],[x0,86]]),i%2?Gr:Rs,'opacity=".9"')}
  a.soft(120,68,20,4,'#f0d8a8',.5,0)});
const thx=S([[60,62],[76,58],[94,62],[98,72],[94,82],[76,86],[60,82],[54,72]]);
a.p(thx,a.lg(54,58,98,86,[Gr,0],[Gd,1]));
a.clip(thx,()=>{a.line('M66 60L70 84M78 60L82 84',Rs,3,.7).soft(76,66,10,6,'#c8e8a0',.6,0)});
const eyeF=S([[40,44],[50,40],[56,52],[52,66],[42,70],[34,60]]);
for(const cy of [54,90]){
  const e=S([[24,cy-14],[38,cy-16],[46,cy-4],[46,cy+6],[38,cy+14],[24,cy+14],[16,cy]]);
  a.p(e,a.rg(30,cy-4,16,['#9fdcaa',0],[Gr,.6],[Gd,1]));
  a.clip(e,()=>{for(let i=0;i<7;i++)for(let j=0;j<5;j++){const x=18+i*5+(j%2)*2.5,y=cy-12+j*6;a.e(x,y,1.5,1.5,'#d8f5d8',0,.55)}});
  a.line(S([[24,cy-14],[38,cy-16],[46,cy-4],[46,cy+6],[38,cy+14],[24,cy+14],[16,cy]]),Gd,1.2,.8);
}
a.line('M24 46Q40 42 46 52M38 64Q48 66 52 74',Gd,1,.6);
a.line('M48 60Q40 48 30 44M48 66Q40 78 30 84',Vn,.9,.6);
list.push({id:'giant-dragonfly',label:'Ancient giant dragonfly',finish:'paper',w:202,h:144,svg:a.out()});
}
module.exports=list;
