// Part b: ankylosaurus, parasaurolophus, velociraptor, ammonite, cycad, giant dragonfly.
// Look: node tools/build_set.js dinosaur-ferns look b <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- ankylosaurus: low and wide, short thick legs, back of bony plates in rows, side spikes, tail ending in a heavy club. Checked: body twice as long as tall, plates fill the back, club is the widest thing at the tail end
const a=A(260,124),G='#8d9463',Gd='#4b5130',Gl='#c9cc98',Dk='#2f3119';
const tail=S([[170,52],[196,56],[218,62],[232,66],[238,70],[230,76],[212,78],[192,82],[170,84]]);
a.p(tail,a.lg(170,52,240,80,[G,0],[Gd,.7],[Dk,1]));
const club=S([[230,50],[246,46],[256,58],[256,78],[246,90],[232,88],[224,72],[224,60]]);
a.p(club,a.rg(242,68,20,[Gl,0],[G,.5],[Gd,.85],[Dk,1]));
a.clip(club,()=>{for(let i=0;i<4;i++){const x=238+(i%2)*9,y=58+Math.floor(i/2)*16;a.e(x,y,3.4,2.8,Gl,0,.8)}});
const far=S([[50,76],[66,76],[64,96],[60,108],[46,110],[48,100]]);
const hindFar=S([[134,78],[152,78],[150,98],[146,110],[132,110],[134,100]]);
a.p(far,a.lg(46,76,66,110,[Gd,0],[Dk,1])).p(hindFar,a.lg(132,78,152,110,[Gd,0],[Dk,1]));
const body=S([[14,64],[18,50],[30,42],[48,38],[66,34],[90,30],[120,28],[150,30],[174,36],[184,48],[186,64],[180,78],[158,86],[120,88],[84,88],[52,86],[30,80],[18,74]]);
a.p(body,a.lg(0,28,0,88,[Gl,0],[G,.45],[Gd,.8],[Dk,1]));
a.clip(body,()=>{a.soft(100,40,60,10,'#e6e9b8',.7,0).soft(120,84,80,8,Dk,.6,0).soft(30,50,14,8,'#e0e4b0',.6,-20);
  for(let x=64;x<=176;x+=16){const y=28+((x-118)/60)**2*8+6;a.e(x,y,5.2,4.2,Gl,0,.92).e(x-1.5,y-1.5,2,1.4,'#eef0cc',0,.85).e(x+2,y+2,2.6,1.8,Dk,0,.35)}
  a.line('M40 58Q90 52 150 58','#2f3119',1,.35);
});
const near=S([[60,78],[84,78],[88,96],[90,110],[76,112],[70,104],[64,96]]);
const hind=S([[150,80],[176,80],[178,98],[182,110],[166,112],[160,104],[152,96]]);
a.p(near,a.lg(60,78,90,112,[G,0],[Gd,.7],[Dk,1])).p(hind,a.lg(150,80,182,112,[G,0],[Gd,.7],[Dk,1]));
a.line('M78 108L76 112M86 110L84 113M170 110L168 113M178 110L176 113','#1d1f12',1.4,.9);
// side spikes, hanging down from the flank
for(let x=74;x<=170;x+=24){a.p(S([[x-4,84],[x+1,97,1],[x+4,84]]),Gd)}
const head=S([[6,66],[10,56],[22,46],[36,40],[52,42],[60,50],[60,64],[50,76],[30,78],[14,74]]);
a.p(head,a.lg(6,40,60,78,[Gl,0],[G,.5],[Gd,1]));
a.clip(head,()=>{a.soft(30,50,14,7,'#eef0cc',.6,-10);for(let i=0;i<5;i++)a.e(14+i*9,60+(i%2)*6,2.6,2,Gd,0,.6)});
a.eye(37,56,3.2,'#3a2a14');
a.line('M14 72Q30 76 50 72','#2f3119',1.3,.8);
a.p(S([[8,66],[12,62],[18,66],[14,70]]),Dk);
list.push({id:'ankylosaurus',label:'Ankylosaurus',finish:'vinyl',w:260,h:124,svg:a.out()});
}
{ // ---- parasaurolophus: checked: long tube crest sweeping back from the snout, broad duck bill, deep body highest over the hips, thick tail held level, heavy hind legs with three toes, slim forelegs. Not a goat: tail and hind legs are the bulk of it
const a=A(260,192),C=['#f0d090','#cc9850','#745022'],K=C.map(v=>mix(v,'#3a2814',.35));
const fore=(d,c)=>a.form([[90+d,104],[112+d,106],[112+d,128],[105+d,148],[104+d,168],[110+d,180],[108+d,186],[88+d,186],[86+d,180],[92+d,168],[90+d,148],[86+d,128]],c,{k:.3});
const hind=(d,c)=>a.form([[136+d,88],[166+d,78],[190+d,94],[190+d,120],[176+d,140],[172+d,150],[180+d,164],[176+d,176],[180+d,186],[142+d,187],[138+d,181],[152+d,174],[156+d,162],[146+d,148],[134+d,130],[128+d,108]],c,{k:.28});
fore(-14,K);hind(-22,K);
const b=S([[50,42],[66,42],[80,56],[96,70],[118,68],[146,58],[172,60],[198,74],[226,86],[254,90,1],[232,104],[204,112],[180,124],[156,136],[126,138],[104,132],[88,118],[76,98],[62,80],[50,66]]);
a.form(b,C,{k:.34,marks(){a.p(S([[44,64],[60,76],[80,104],[104,124],[150,126],[190,112],[252,92],[250,130],[120,160],[60,120]]),'#f8e8c0','opacity=".75"');let d='';for(const[x,y,h]of[[84,50,34],[102,60,40],[122,58,44],[142,50,46],[162,50,44],[182,60,34],[201,68,26],[219,78,18]])d+=`M${x} ${y}q9 ${h*.5} 1 ${h}`;a.line(d,'#a5452a',6,.7);let s='';for(let i=0;i<60;i++){const x=R(60,240),y=R(50,130);if(inPoly(b.poly,x,y))s+=`M${n(x)} ${n(y)}q2 2 4 0`}a.line(s,'#745022',1.100,.5)}});
hind(0,C);fore(0,C);a.line('M143 186v-6M153 187v-6M163 187v-6M91 186v-5M98 186v-5','#4a3216',2.200,.7);a.soft(162,100,18,22,'#fbe6b4',.5);
a.line(S([[132,104],[138,128],[150,146]],false),'#745022',1.800,.5);
// crest
const cr=a.limb([[40,46,13],[58,32,17],[82,18,15],[104,13,13],[120,18,9]]);a.form(cr,['#f39a6a','#c4522f','#6a2413'],{k:.4});a.line(S([[48,40],[62,30],[84,17],[104,12]],false),'#ffd0a8',2.500,.7);
const h=S([[5,66],[10,57],[22,52],[34,42],[48,36],[62,42],[66,56],[58,68],[44,73],[30,74],[16,80],[6,76]]);a.form(h,C,{k:.3,marks(){a.p([[0,54],[18,52],[24,62],[22,82],[0,84]],'#8d7350');a.soft(12,58,9,4,'#d8bd8c',.8)}});
a.line(S([[7,71],[20,69],[34,67],[44,62]],false),'#4a3216',1.800,.8);a.e(20,58,2,1.300,'#4a3216',-30);a.soft(46,52,8,6,'#745022',.5);a.eye(46,51,3.600,'#a8641e');a.line('M39 47q6-4 13 0','#745022',1.500,.7);
list.push({id:'parasaurolophus',label:'Parasaurolophus',finish:'vinyl',w:260,h:192,svg:a.out()});
}
{ // ---- velociraptor: checked: turkey-sized feathered hunter, long low snout, S neck, feathered arms like small wings with three claws, level body, long stiff tail ending in a fan, sickle claw held off the ground. Not a lizard: feathers everywhere but snout and shins
const a=A(212,134),F=['#e3a86a','#a9612f','#4e2612'],Sk=['#d9c29a','#a5865a','#5a4427'];
const leg=(q,f)=>{const c=f?Sk.map(v=>mix(v,'#2a1c12',.35)):Sk;a.form(a.limb(q.slice(2)),c,{k:.4});const[x,y]=q[q.length-1];a.form([[x+4,y-4],[x+3,y+3],[x-8,y+4],[x-22,y+5,1],[x-13,y-1],[x-4,y-4]],c,{k:.3});a.line(`M${x-14} ${y+3}l-9 2M${x-9} ${y+3.5}l-6 1.500`,'#2a1c12',2);a.p([[x-3,y-5],[x-9,y-12],[x-16,y-9,1],[x-11,y-6],[x-7,y-1]],'#2a1c12');const s=a.limb(q.slice(0,3));a.form(furry(s,5,2,.7),f?F.map(v=>mix(v,'#2a1c12',.4)):F,{k:.35})};
// tail fan
const tf=S([[158,60],[176,44],[194,28],[207,24,1],[204,36],[209,44,1],[204,54],[206,64,1],[190,66],[172,70]]);a.form(tf,F,{k:.2,marks(){a.line('M168 62L206 26M170 64L208 44M172 66L206 63','#4e2612',1.500,.6);a.line('M184 34q10 14 8 34M197 26q9 18 4 42','#f8e3bd',4.500,.8)}});
leg([[92,70,22],[80,86,16],[92,100,8],[80,116,6]],1);
const b=S([[36,24],[52,20],[62,32],[70,44],[92,46],[116,46],[138,52],[170,54],[182,58],[170,66],[142,70],[126,80],[104,88],[82,86],[62,76],[48,60],[42,44]]);
a.form(furry(b,5,2.600,.8),F,{k:.36,marks(){a.p(furry(S([[34,40],[46,46],[58,62],[80,74],[108,76],[124,74],[110,96],[70,94],[40,70]]),5,3,.6),'#f4dfba');const f=flow([[45,35,60],[80,55,20],[150,60,4]]);a.fur(b,36,f,9,'#4e2612',1.200,.6,{gap:7,where:(x,y)=>y<x*.2+44});a.line('M104 44q4 10 1 20M118 44q4 10 1 20M132 48q3 9 1 18M146 50q3 8 1 16M160 52q2 6 1 12','#5a2c14',4,.55)}});
leg([[108,68,28],[100,92,18],[114,106,9],[100,125,7]]);
// feathered arm
const w=S([[62,56],[76,54],[90,60],[106,76],[122,96,1],[108,92],[112,104,1],[98,96],[98,108,1],[86,94],[82,102,1],[74,84],[64,70]]);a.form(w,['#c9833f','#7e4320','#36190b'],{k:.2,marks(){a.line('M72 62L118 94M70 66L109 101M68 68L96 105M66 70L81 99','#f0c890',1.200,.7)}});a.line('M64 66q-8 6-10 16M65 68q-6 8-4 18M67 70q-4 8 0 16','#a5865a',3).line('M54 82l-1 4M61 86l1 4M67 86l2 4','#2a1c12',2);
// head
const h=S([[4,36],[10,28],[24,22],[36,14],[50,12],[60,20],[60,32],[48,40],[34,42],[18,43],[8,42]]);a.form(h,['#efd6a4','#c0935a','#6b431f'],{k:.3,marks(){a.p(furry(S([[34,8],[70,8],[70,44],[52,44],[46,30],[36,22]]),4,2.500,.5),F[1]);a.soft(18,40,18,5,'#fff0d0',.7)}});
a.line(S([[5,38],[18,37],[34,36],[42,33]],false),'#4e2612',1.700,.85);a.e(11,31,1.600,1.100,'#4e2612');a.line('M33 20q6-4 14 0','#4e2612',2.200,.7);a.eye(41,25,3.700,'#d99a2c',undefined,{pupil:[.42,.62]});
let c='';for(const[x,y,g]of[[46,12,-70],[52,13,-55],[58,18,-35]]){const r=g/57.3;c+=`M${x} ${y}l${n(Math.cos(r)*13)} ${n(Math.sin(r)*9)}`}a.line(c,'#7e4320',4);
list.push({id:'velociraptor',label:'Velociraptor',finish:'glitter',w:212,h:134,svg:a.out()});
}
{ // ---- ammonite fossil: flat coiled shell, strong curved ribs, polished brown and pearly. Checked: whorls shrink towards the centre, ribs bend forward on the outside, a dark ring at the mouth
const a=A(124,124),c=62,Br='#8a5a2c',Dk='#4a2a14',Pl='#f3e2c6';
const ring=(r,k)=>S(Array.from({length:16},(_,i)=>{const t=i/16*2*Math.PI;const rr=r*(1+((i%2)?-.02:.02))*k;return [c+Math.cos(t)*rr,c+Math.sin(t)*rr]}));
const outer=ring(56,1);
a.p(outer,a.rg(50,50,62,[Pl,0],['#c99a5a',.45],[Br,.8],[Dk,1]));
a.clip(outer,()=>{a.soft(46,44,26,16,'#fff7e6',.8,-30);a.soft(84,86,20,18,Dk,.55,30);
  for(let k=0;k<18;k++){const t0=k/18*2*Math.PI;const pts=[];for(let j=0;j<=4;j++){const r=58-j*9;const ang=t0+(58-r)*.022;pts.push([c+Math.cos(ang)*r,c+Math.sin(ang)*r])}
    a.line(S(pts,false),Dk,1.5,.7)}
});
a.line(ring(42,1),'#5a3516',2,.75);
a.line(ring(37,1),'#7a4a20',1.4,.7);
a.line(ring(24,1),'#5a3516',1.4,.6);
a.p(ring(11,1),a.rg(c-2,c-2,10,[Pl,0],['#b98a50',.6],[Dk,1]));
a.soft(c-6,c-8,8,6,'#fff8ec',.9,0);
list.push({id:'ammonite',label:'Ammonite fossil',finish:'foil',w:124,h:124,svg:a.out()});
}
{ // ---- cycad: short scaly barrel trunk, crown of stiff feather leaves, one big orange-brown cone upright in the middle. Checked: trunk squat and widest at its middle, leaves arching out from the top, cone rising from the crown
const a=A(164,174),Tr='#8a7a5a',Td='#4e4330',Fr='#3f7d35',Fd='#2b5a26',Fl='#6fa84a',Cn='#b8612a',Cd='#6a2c10';
a.frond(82,100,86,-135,Fd,{bend:22});
const trunk=S([[50,164],[53,132],[59,106],[72,100],[92,100],[105,106],[111,132],[114,164],[82,169]]);
a.p(trunk,a.lg(48,0,116,0,[Tr,0],['#a8987a',.35],[Tr,.7],[Td,1]));
a.clip(trunk,()=>{for(let r=0;r<3;r++)for(let i=0;i<3;i++){const x=62+i*16+(r%2)*8,y=124+r*16;a.p(S([[x,y-5],[x+5,y],[x,y+5],[x-5,y]]),'#6a5a40',"opacity='.55'").line(S([[x-2,y-2],[x+1,y-3]],false),'#f2e6c8',.8,.6)}
  a.soft(56,140,8,40,'#f0e4c8',.5,0).soft(104,150,10,40,Td,.6,0)});
for(const ang of [-100,-70]){a.frond(82,98,86,ang,Fr,{bend:26})}
const cone=S([[66,104],[68,84],[74,64],[82,50,1],[90,64],[96,84],[98,104]]);
a.p(cone,a.lg(66,50,98,104,[Cn,0],['#9a4418',.6],[Cd,1]));
a.clip(cone,()=>{for(let r=0;r<4;r++)for(let i=0;i<3;i++){const x=72+i*8+(r%2)*4,y=62+r*10;a.p(S([[x,y-3],[x+3.5,y],[x,y+3],[x-3.5,y]]),'#e0873a',"opacity='.8'")}
  a.soft(76,70,4,14,'#ffb469',.6,0)});
a.line(S([[82,52],[84,80],[84,104]],false),Cd,1.2,.6);
list.push({id:'cycad',label:'Cycad plant',finish:'paper',w:164,h:174,svg:a.out()});
}
{ // ---- Meganeura from above: checked: two big eyes meeting on a small head, thick thorax, four separate long glassy wings with dark front edge and fine veins, abdomen in ringed segments with two claspers, six legs forward
const a=A(202,144);
for(const g of[1,-1]){const Y=v=>72-g*v;for(const[p,q]of[[[[82,8],[90,24],[108,48],[122,64],[134,66],[132,52],[118,32],[100,12],[90,5]],[86,8,131,63]],[[[62,8],[58,28],[52,50],[50,66],[60,67],[72,54],[78,32],[76,10]],[66,8,53,64]]]){const s=S(p.map(([x,v])=>[x,Y(v)]));a.p(s,a.lg(q[0],Y(q[1]),q[2],Y(q[3]),['#d8f0ea',0,.96],['#a9d6d2',.55,.92],['#7fb8b4',1,.95])).line(s,'#5c4326',1.700,.9);a.clip(s,()=>{let d='';const[x0,y0,x1,y1]=q;for(let i=-3;i<=3;i++)d+=`M${n(x0+i*1.6)} ${n(Y(y0))}Q${n((x0+x1)/2+i*4)} ${n(Y((y0+y1)/2))} ${n(x1+i*4.500)} ${n(Y(y1))}`;for(let i=1;i<9;i++){const t=i/9,x=x0+(x1-x0)*t,v=y0+(y1-y0)*t;d+=`M${n(x-14)} ${n(Y(v-3))}L${n(x+14)} ${n(Y(v+3))}`}a.line(d,'#4e8078',.9,.7);a.line(`M${x0-4} ${Y(y0)}L${x1-6} ${Y(y1-6)}`,'#fff',3,.5)});const e=[q[2]-1,Y(q[3]-6)];a.e(...e,4,2,'#8a4a22',g*50)}}
a.line('M46 64q-10-4-14-12M46 80q-10 4-14 12M52 62q-6-6-6-14M52 82q-6 6-6 14','#2c3a22',2.800);
const ab=S([[84,64],[98,62],[116,65],[146,66],[176,67],[190,69],[190,75],[176,77],[146,78],[116,79],[98,82],[84,80]]);a.p([[186,69],[198,64,1],[192,72],[198,80,1],[186,75]],'#33502c');a.form(ab,['#d0884a','#a04c22','#4e1f0c'],{k:.7,marks(){let d='',l='';for(let i=0;i<8;i++){d+=`M${98+i*12} 58v28`;l+=`M${92+i*12} 58v28`}a.line(l,'#3c7a44',5,.9).line(d,'#2c1608',1.700,.8)}});
a.form([[48,60],[62,54],[78,56],[90,64],[90,80],[78,88],[62,90],[48,84],[43,72]],['#a9d878','#4c8c44','#1c4426'],{k:.36,marks(){a.line('M58 54q6 18 0 36M72 54q6 18 0 36','#1c4426',2.500,.55);a.line('M48 72h40','#d8f0a8',2,.5)}});
a.form([[26,62],[40,60],[46,72],[40,84],[26,82],[22,72]],['#e0b060','#a06a2c','#50300f'],{k:.3});
for(const g of[-1,1]){a.form([[14,72+g*2],[14,72+g*12],[24,72+g*19],[35,72+g*15],[37,72+g*6],[28,72+g*.5]],['#ffd08a','#c7622a','#5a1e0c'],{k:.4});a.e(20,72+g*8-2,3.500,2.500,'#fff',-30,.75)}
list.push({id:'giant-dragonfly',label:'Ancient giant dragonfly',finish:'paper',w:202,h:144,svg:a.out()});
}
module.exports=list;
