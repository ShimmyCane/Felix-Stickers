// Part a of the bamboo grove: giant panda, red panda, red-crowned crane, golden pheasant, snow monkey, sika deer.
// Look: node tools/build_set.js bamboo-grove look a <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
// Fits each drawing inside its box with a 12 px margin. The boxes are the measured extents of the drawing (getBBox).
const FIT={"giant-panda":[76.5,16.5,158.7,199.8],"red-panda":[3.3,28,252.8,139],"red-crowned-crane":[-8.5,25.2,201.3,233.5],"golden-pheasant":[1.3,6.3,292.7,162.4],"snow-monkey":[50.8,50,132.6,151.8],"sika-deer":[-10.8,22.8,220,227.2]};
const place=(svg,id,w,h,m=12)=>{const [x,y,bw,bh]=FIT[id],s=Math.min((w-2*m)/bw,(h-2*m)/bh),tx=(w-bw*s)/2-x*s,ty=(h-bh*s)/2-y*s;return `<g transform="translate(${n(tx)} ${n(ty)}) scale(${n(s)})">${svg}</g>`};
{ // ---- giant panda sitting to eat: checked: huge round cheeks, small round black ears, eye patches sloping down and out, black arms joined by a shoulder band, black legs with pale soles forward, cream-white coat. One paw grips a leafy bamboo stalk
const a=A(230,222),W=['#ffffff','#f1ebdc','#a89f8c'],K=['#6b6764','#2c2a2a','#0e0d0e'];
const fur=(s,c,k,st)=>{a.form(furry(S(s),st||8,3,.6),c,{k})};
fur([[72,92],[110,82],[150,90],[180,116],[196,152],[192,190],[168,210],[110,214],[54,210],[32,188],[32,150],[46,116]],W,.34);
fur([[54,104],[84,90],[114,96],[146,90],[172,106],[178,124],[150,120],[114,126],[78,120],[50,126]],K,.3);
// legs with soles
for(const g of[-1,1]){const X=v=>113+g*v;fur([[X(30),172],[X(56),158],[X(84),166],[X(96),188],[X(90),208],[X(66),216],[X(38),212],[X(24),196]],K,.28);a.form([[X(52),184],[X(68),176],[X(82),184],[X(84),200],[X(72),210],[X(56),208],[X(48),197]],['#8d8580','#5a5350','#2c2827'],{k:.3});for(const[u,v]of[[54,184],[63,178],[73,178],[81,184]])a.e(X(u),v,4,4.500,'#cbb5a6');a.e(X(67),197,9,7,'#cbb5a6')}
// far arm resting
fur([[158,112],[182,122],[194,146],[188,168],[172,178],[154,172],[156,152],[148,132]],K,.3);
// head
for(const g of[-1,1])fur([[112+g*32,30],[112+g*36,12],[112+g*50,8],[112+g*62,18],[112+g*62,34],[112+g*50,44]],K,.3,6);
const H=S([[112,12],[142,16],[164,34],[174,60],[172,86],[154,104],[130,113],[112,115],[94,113],[70,104],[52,86],[50,60],[60,34],[82,16]]);a.form(furry(H,8,3,.4),W,{k:.24,marks(){a.fur(H,26,(x,y)=>Math.atan2(y-64,x-112)*57.3,10,'#b9b09c',1.200,.6,{gap:12})}});
for(const g of[-1,1]){const X=v=>112+g*v;a.form(furry(S([[X(12),52],[X(24),46],[X(36),54],[X(42),68],[X(38),80],[X(26),80],[X(15),68]]),5,1.500,.4),K,{k:.2});a.eye(X(23),62,4.600,'#6b4322')}
a.form([[112,70],[126,74],[134,86],[128,100],[112,106],[96,100],[90,86],[98,74]],['#ffffff','#f3ecdc','#b3a892'],{k:.3});a.form([[102,75],[112,72],[122,75],[119,83],[112,87],[105,83]],['#6a605c','#2a2422','#0c0a09'],{k:.3});a.line('M112 86v6M104 94q8-3 16 0','#5a5048',1.700,.8);
// bamboo across, near arm and paw in front
a.form(a.limb([[20,196,9],[44,136,9],[66,82,8],[82,40,6]]),['#d3e88a','#7fae3c','#3c6a1c'],{k:.4});for(const[x,y]of[[33,164],[51,120],[68,77]])a.line(`M${x-5} ${y-2}l10 4`,'#3c6a1c',2.200);
for(const[x,y,g,l]of[[80,44,-115,34],[80,44,-60,30],[70,72,-160,38],[68,78,-200,34],[52,118,-170,38],[46,130,-215,30],[30,168,-165,24]]){const r=g/57.3,c=Math.cos(r),s=Math.sin(r);a.form([[x,y,1],[x+c*l*.4-s*6,y+s*l*.4+c*6],[x+c*l,y+s*l,1],[x+c*l*.4+s*6,y+s*l*.4-c*6]],['#c2e07a','#6d9f35','#335f1c'],{k:.3})}
fur([[68,108],[84,118],[86,142],[74,160],[56,162],[36,154],[30,140],[40,128],[52,122]],K,.3);for(const i of[0,1,2,3])a.form([[34+i*7,134+i*1.500],[40+i*7,131+i*1.500],[44+i*7,142+i*2],[41+i*7,156+i],[34+i*7,154+i]],K,{k:.3});
list.push({id:'giant-panda',label:'Giant panda',finish:'puffy',w:230,h:222,svg:a.out()});
}
{ // ---- red panda, lying along a branch, long ringed tail hanging. Checked: rust back, black belly and legs, white face marks, pointed ears, bushy tail.
const a=A(260,164),Rb='#b5511f',Rd='#8c3514',K='#2a201b',W='#f6efe2';
// branch under the body, tapering to the right
a.p(S([[6,138],[90,132],[170,128],[232,124],[256,118,1],[254,130],[232,134],[170,140],[90,146],[6,148]]),a.lg(0,126,0,148,['#8a6a4a',0],['#6b4e34',.5],['#3e2b1c',1]));
// far hind leg and tail, then the body
const tail=S([[186,92],[208,90],[228,104],[242,124],[250,144],[252,160,1],[240,162],[230,146],[216,128],[198,118],[184,112]]);
a.p(tail,a.lg(186,90,252,162,[Rb,0],[Rd,.5],[K,.8],[W,1]));
a.clip(tail,()=>{a.soft(222,140,22,12,K,.6,40)});
for(let i=0;i<5;i++){const t=.2+i*.12,c=[220+i*4,100+i*9],d=[236+i*2,112+i*11];a.line(`M${n(c[0])} ${n(c[1])}L${n(d[0])} ${n(d[1])}`,i%2?K:'#f2e6d2',3,.85)}
const body=S([[62,70],[84,58],[112,54],[142,58],[170,66],[190,80],[198,98],[194,118],[178,128],[150,130],[118,128],[92,126],[70,116],[58,96]]);
a.p(body,a.lg(120,54,120,130,[Rb,0],['#c4602a',.35],['#a44a1d',.7],[K,1]));
a.clip(body,()=>{a.soft(120,70,56,14,'#e1904f',.7,-4).soft(160,118,40,16,K,.85,-4).soft(102,108,30,12,K,.7,0).soft(74,92,14,18,'#7d3210',.5,-10);
 a.p(S([[150,96],[170,92],[184,104],[180,124],[160,128],[146,118]]),K,'opacity=".92"');
 a.fur(body,22,-18,6,'#5e2510',.8,.5,{where:(x,y)=>y<112}).fur(body,12,-18,6,'#f0a060',.8,.5,{where:(x,y)=>y<90});});
// head: rust with white face and black cheek band, pointed ears
const ear=S([[30,52],[30,30,1],[47,44]]),ear2=S([[60,50],[62,28,1],[72,58]]);
a.p(ear,K).p(ear2,K);a.p(S([[36,48],[33,38,1],[42,46]]),'#d7a987').p(S([[64,50],[63,36,1],[68,54]]),'#d7a987');
const head=S([[12,68],[18,54],[36,46],[58,50],[72,66],[72,88],[60,102],[36,106],[18,98],[10,84]]);
a.p(furry(head,4,1.2,.4),a.lg(14,50,70,104,[Rb,0],['#c4602a',.5],['#8a3614',1]));
a.clip(head,()=>{a.p(S([[14,88],[28,80],[48,78],[64,82],[74,94],[62,104],[34,108],[16,100]]),a.lg(20,78,60,108,W,'#e6d6bf'));
 a.p(S([[40,62],[46,60],[47,68],[41,72]]),K).p(S([[16,76],[20,72],[28,72],[24,80],[18,84]]),K);a.soft(44,58,12,6,'#e18a4c',.7,-10)});
a.e(33,74,4,3.2,'#0e0a08').e(32,73,1.4,1.2,'#fff');
a.p(S([[10,76,1],[15,76],[13,84],[8,84]]),K).e(9,80,2,2,'#7b6f68');
a.line('M18 96Q30 102 44 99','#2b1d17',1,.85);
// front leg hanging over the branch, black, with a light sheen; hind foot gripping
const fl=S([[84,116],[106,114],[112,132],[110,142],[98,144],[92,138],[86,128]]);
a.p(fl,a.lg(88,114,108,144,[K,0],['#372c27',.6],['#0f0c0b',1]));a.line('M96 128Q102 134 102 140','#5b4d45',1,.6);
const hf=S([[164,116],[186,112],[194,126],[190,134],[172,136],[160,128]]);
a.p(hf,a.lg(160,112,192,136,[K,0],['#372c27',.6],['#0f0c0b',1]));
a.line('M96 146l-1 4M103 146l0 4M172 136l1 4M180 136l1 4','#120e0c',1.4,.9);
list.push({id:'red-panda',label:'Red panda',finish:'vinyl',w:260,h:164,svg:place(a.out(),'red-panda',260,164)});
}
{ // ---- red-crowned crane, standing. Checked: white body, black neck and head, black wing plumes curving over the tail, red crown patch, long dark legs.
const a=A(202,280),K='#1d1b1a',W='#fbfaf4';
const b=a.bird({x:104,y:124,L:112,tilt:14,fat:.5,neck:[66,.62,.2],head:.085,bill:[.34,.07,0],billCol:['#6e6862','#3b3632'],billDown:0,tail:.3,tailW:.14,legs:.95,legW:.034,legCol:'#2a2624',col:[W,'#eeece4','#b9b5aa'],belly:['#fbfaf4','#eeeae0','#c4bfb2'],wing:['#f6f5ef','#dedbd0','#a7a296'],headCol:['#f1efe9','#d6d2c8','#7d7970'],tailCol:['#1d1b1a','#151413','#080707'],
 marks(part,s,{T,C,hr,N}){
  if(part==='body'){a.p(S([N(.1,11,1),N(.5,11,1),N(.95,8,1),N(.95,8,-1),N(.5,11,-1),N(.1,11,-1)]),K);}
  if(part==='wing'){for(let i=0;i<6;i++){const u=-.12+i*.07;a.line(S([T(u,.1),T(u+.2,-.02),T(u+.36,-.26)],false),K,2.2,.85)}}
 }});
const hd=b.head,ar=b.eye;
a.p(S([[hd[0]-hd[2]*.5,hd[1]-hd[2]*.85],[hd[0]+hd[2]*.2,hd[1]-hd[2]*1.05],[hd[0]+hd[2]*.6,hd[1]-hd[2]*.3],[hd[0]+hd[2]*.3,hd[1]-hd[2]*.15],[hd[0]-hd[2]*.5,hd[1]-hd[2]*.4]]),'#c8322a');
a.e(hd[0]-hd[2]*.2,hd[1]-hd[2]*.6,hd[2]*.4,hd[2]*.3,'#e2473a',0,.8);
a.p(S([[hd[0]-hd[2]*.7,hd[1]+hd[2]*.1],[hd[0]+hd[2]*.2,hd[1]+hd[2]*.05],[hd[0]+hd[2]*.4,hd[1]+hd[2]*.5],[hd[0]-hd[2]*.5,hd[1]+hd[2]*.4]]),'#c8322a','opacity=".5"');
a.eye(ar[0],ar[1],hd[2]*.28,'#2a2220');
list.push({id:'red-crowned-crane',label:'Red-crowned crane',finish:'vinyl',w:202,h:280,svg:place(a.out(),'red-crowned-crane',202,280)});
}
{ // ---- golden pheasant, perched on a branch, very long mottled tail. Checked: gold crest, orange and black barred cape, scarlet body, mottled tail.
const a=A(298,144),Sc='#d8242c',Gd='#f2c02a',Or='#e0712a',K='#1b1614';
a.p(S([[4,118],[80,112],[160,110],[240,106],[294,104,1],[292,112],[240,118],[160,120],[80,124],[4,128]]),a.lg(0,104,0,128,['#8e7150',0],['#5f4a34',.5],['#372a1e',1]));
const b=a.bird({x:120,y:72,L:110,tilt:32,fat:.5,neck:[60,.14,.16],head:.14,bill:[.2,.08,0],billCol:['#d9c79a','#8a7a58'],tail:1.05,tailW:.16,perch:110,legs:1,legW:.03,legCol:'#8b7a66',col:[Sc,'#b81e26','#6e1014'],belly:[Sc,'#c0202a','#6e1014'],wing:[Or,'#b4501c','#4e1d0a'],headCol:[Gd,'#d9a420','#8a5a10'],tailCol:['#c9a979','#8c6f4e','#4a3a28'],
 marks(part,s,{T,C,hr,N}){
  if(part==='body'){for(let i=0;i<7;i++){const u=-.42+i*.11;a.line(S([T(u,.2),T(u+.02,-.1),T(u-.04,-.28)],false),K,2.4,.85)}}
  if(part==='wing'){for(let i=0;i<5;i++){const u=-.3+i*.12;a.line(S([T(u,.12),T(u+.05,-.12)],false),'#140e0b',2.6,.9)}}
 }});
// golden crest and white-ringed face
const hd=b.head,ar=b.eye;
a.p(S([[hd[0]-hd[2]*.6,hd[1]-hd[2]*.6],[hd[0]-hd[2]*1.9,hd[1]-hd[2]*.9],[hd[0]-hd[2]*1.2,hd[1]-hd[2]*.1],[hd[0]-hd[2]*.2,hd[1]-hd[2]*.5]]),Gd).line('M'+n(hd[0]-hd[2]*.4)+' '+n(hd[1]-hd[2]*.6)+'Q'+n(hd[0]-hd[2]*1.3)+' '+n(hd[1]-hd[2]*.5),'#9a6d12',.8,.6);
a.eye(ar[0],ar[1],hd[2]*.28,'#1c1412');
a.p(S([[hd[0]-hd[2]*.2,hd[1]+hd[2]*.4],[hd[0]+hd[2]*.5,hd[1]+hd[2]*.3],[hd[0]+hd[2]*.6,hd[1]+hd[2]*.7],[hd[0]+hd[2]*.2,hd[1]+hd[2]*.9]]),'#2b2623');
// the long tail: mottled bars of buff and black, with a dark tip
// a long feathered tail from the rump to the tip: a tapering blade, then the mottled bars across it
const t0=b.T(.5,.09),tp=b.tailTip,dx=tp[0]-t0[0],dy=tp[1]-t0[1],ln=Math.hypot(dx,dy),px=-dy/ln,py=dx/ln,mid=[(t0[0]+tp[0])/2,(t0[1]+tp[1])/2];
const tailS=S([[t0[0]+px*7,t0[1]+py*7],[mid[0]+px*8,mid[1]+py*8],[tp[0]+px*2.5,tp[1]+py*2.5],[tp[0],tp[1],1],[tp[0]-px*2.5,tp[1]-py*2.5],[mid[0]-px*8,mid[1]-py*8],[t0[0]-px*7,t0[1]-py*7]]);
a.p(tailS,a.lg(t0[0],t0[1],tp[0],tp[1],['#c9a979',0],['#8c6f4e',.5],['#4a3a28',1]));
a.clip(tailS,()=>{for(let k=1;k<8;k++){const f=k/8,c=[t0[0]+dx*f,t0[1]+dy*f];a.line(`M${n(c[0]+px*-9)} ${n(c[1]+py*-9)}L${n(c[0]+px*9)} ${n(c[1]+py*9)}`,k%2?'#1b1614':'#e4c895',2.4,.8)}});
list.push({id:'golden-pheasant',label:'Golden pheasant',finish:'foil',w:298,h:144,svg:place(a.out(),'golden-pheasant',298,144)});
}
{ // ---- Japanese macaque sitting: checked: thick straw-grey fur with a hood round a bare pink-red face, close-set amber eyes under a brow ridge, short muzzle, hands resting on raised knees, hand-like feet. Not a rat or teddy: flat bare face, long fingers
const a=A(182,202),F=['#ece2cf','#b3a48d','#5f5444'],Sk=['#f7b6a2','#dd806c','#8e3f34'];
const ff=(s,c,k,cn)=>{const sh=S(s);a.form(furry(sh,7,4,.7),c,{k,marks(){a.fur(sh,cn,92,11,'#6e6250',1.300,.55,{gap:8});a.fur(sh,cn*.6|0,92,10,'#fff8e8',1.300,.6,{gap:9})}})};
ff([[60,78],[91,70],[122,78],[146,102],[160,136],[162,168],[148,190],[91,194],[34,190],[20,168],[22,136],[36,102]],F,.34,40);
a.clip(S([[91,96],[116,116],[118,160],[91,184],[64,160],[66,116]]),()=>a.soft(91,138,28,44,'#f4ead8',.9));
for(const g of[-1,1]){const X=v=>91+g*v;
 ff([[X(24),134],[X(44),118],[X(64),126],[X(74),150],[X(70),178],[X(52),192],[X(34),188],[X(28),166]],F,.3,14);
 a.form([[X(30),182],[X(46),180],[X(60),184],[X(66),191],[X(54),197],[X(30),198],[X(18),194],[X(20),187]],Sk,{k:.3});a.line(`M${X(24)} 197v-6M${X(33)} 198v-7M${X(42)} 198v-7`,'#8e3f34',1.600,.7);
 ff([[X(38),84],[X(56),94],[X(68),116],[X(66),134],[X(52),140],[X(44),124],[X(36),108]],F,.3,12);
 a.form([[X(40),128],[X(58),124],[X(66),132],[X(64),146],[X(58),158],[X(50),150],[X(44),158],[X(40),146]],Sk,{k:.26});a.line(`M${X(59)} 140l${g*1} 14M${X(52)} 140l${-g*1} 12M${X(46)} 140l${-g*2} 13`,'#8e3f34',1.500,.7)}
for(const g of[-1,1])a.form([[91+g*42,52],[91+g*52,46],[91+g*57,56],[91+g*52,68],[91+g*43,68]],Sk,{k:.3});
const H=S([[91,6],[116,10],[135,28],[142,52],[138,76],[124,94],[104,104],[91,106],[78,104],[58,94],[44,76],[40,52],[47,28],[66,10]]);a.form(furry(H,7,5,.4),F,{k:.22,marks(){const f=(x,y)=>Math.atan2(y-56,x-91)*57.3;a.fur(H,40,f,12,'#6e6250',1.300,.55,{gap:8});a.fur(H,26,f,11,'#fff8e8',1.400,.7,{gap:9})}});
const f=S([[91,38],[102,32],[115,38],[119,52],[114,66],[109,82],[101,93],[91,97],[81,93],[73,82],[68,66],[63,52],[67,38],[80,32]]);a.form(f,Sk,{k:.24,marks(){a.soft(91,48,8,14,'#ffd2c2',.7)}});
a.line(S([[69,45],[80,40],[91,45],[102,40],[113,45]],false),'#8e3f34',3,.55);
for(const g of[-1,1]){const x=91+g*11.500;a.soft(x,53,9,7,'#8e3f34',.55);a.eye(x,53,4.400,'#c78a30');a.line(`M${x-6} 49q6-4 12 0`,'#5c221a',1.600,.8)}
a.form([[91,64],[104,68],[107,80],[101,90],[91,94],[81,90],[75,80],[78,68]],['#ffcbb8','#e8937e','#a04c3e'],{k:.3});a.line('M85 70q3-3 5 1M97 70q-3-3-5 1','#5c221a',2.400,.85);a.line(S([[80,83],[91,81],[102,83]],false),'#7a2f25',1.700,.8);
list.push({id:'snow-monkey',label:'Snow monkey',finish:'vinyl',w:182,h:202,svg:a.out()});
}
{ // ---- sika deer stag, standing. Checked: chestnut coat with white spots, white rump, small four-point antlers, dark line along the back, hooves.
const a=A(222,260),Ch='#b06a33',Dk='#5a3218',Wt='#f7efe0',Hf='#1f1612';
const z=a.quad({x:60,base:250,h:136,len:1.05,depth:.42,leg:.065,rump:1,neck:[58,.5],neckW:[.34,.18],head:[30,.34],type:'deer',foot:'hoof',col:[Ch,'#9c5828','#5e3118'],legCol:['#8a4e24','#6a3a1a','#2d1a0c'],headCol:[Ch,'#9c5828','#5e3118'],
 marks(part,s,at,pts){
  if(part==='body'){for(let r=0;r<2;r++)for(let i=0;i<6;i++){const x=98+i*18+(r%2)*9,y=156+r*20;a.e(x,y,3,2.4,Wt,0,.95)}
   a.p(S([[150,130],[196,128],[204,150],[200,176],[176,182],[152,166]]),Wt,'opacity=".92"')
   a.line('M76 96Q120 90 196 102','#3e2212',2.2,.75)}
  if(part==='head'){a.p(S([at(.18,-.1),at(.5,-.2),at(.6,-.5),at(.2,-.4)]),Wt,'opacity=".8"')}
  if(part==='leg'){a.line(S([[pts[0][0],pts[0][1]],[pts[pts.length-1][0],pts[pts.length-1][1]]],false),Dk,1,.4)}
 }});
// four-point antlers from the poll, one beam each side
const p=z.poll;
a.limb([[p[0]-2,p[1]+2,3.4],[p[0]+4,p[1]-14,2.6],[p[0]+8,p[1]-30,2]],'#cdb58c');
a.limb([[p[0]+5,p[1]-8,1.8],[p[0]-10,p[1]-14,1.4]],'#cdb58c');
a.limb([[p[0]+6,p[1]-22,1.8],[p[0]+20,p[1]-24,1.6]],'#cdb58c');
a.limb([[p[0]+8,p[1]-32,1.6],[p[0]+18,p[1]-42,1.3]],'#cdb58c');
// near ear, eye, nose, dark tail
const ear=S([z.at(.04,.2),z.at(-.1,.44),[...z.at(-.02,.64),1],z.at(.12,.46),z.at(.16,.24)]);a.p(ear,'#8a5028').line(ear,Dk,1.2);
a.eye(...z.eye,2.8,'#2d1a0c');a.e(...z.at(.96,.02),1.6,1.2,Hf);
const tl=z.tail;a.p(S([[tl[0]-2,tl[1]],[tl[0]+6,tl[1]+4],[tl[0]+8,tl[1]+26],[tl[0]+2,tl[1]+36],[tl[0]-4,tl[1]+24]]),'#ffffff');
list.push({id:'sika-deer',label:'Sika deer',finish:'vinyl',w:222,h:260,svg:place(a.out(),'sika-deer',222,260)});
}
module.exports=list;
