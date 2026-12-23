// Part a of the bamboo grove: giant panda, red panda, red-crowned crane, golden pheasant, snow monkey, sika deer.
// Look: node tools/build_set.js bamboo-grove look a <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
// Fits each drawing inside its box with a 12 px margin. The boxes are the measured extents of the drawing (getBBox).
const FIT={"giant-panda":[12.5,57.4,222.7,158.9],"red-panda":[3.3,28,252.8,139],"red-crowned-crane":[-8.5,25.2,201.3,233.5],"golden-pheasant":[1.3,6.3,292.7,162.4],"snow-monkey":[50.6,32.6,132.7,169.2],"sika-deer":[-10.8,22.8,220,227.2]};
const place=(svg,id,w,h,m=12)=>{const [x,y,bw,bh]=FIT[id],s=Math.min((w-2*m)/bw,(h-2*m)/bh),tx=(w-bw*s)/2-x*s,ty=(h-bh*s)/2-y*s;return `<g transform="translate(${n(tx)} ${n(ty)}) scale(${n(s)})">${svg}</g>`};
{ // ---- giant panda, sitting, eating bamboo. Checked: black ears, eye patches, arms, shoulder band and legs on cream-white fur; the stalk held in one paw.
const a=A(230,222),K='#1c1917',W='#f6f1e4',G='#d9d3c3';
const z=a.sit({x:112,base:208,h:118,wide:1.25,leg:.2,shag:1,type:'bear',head:[10,.52],muzzle:.85,arms:'mouth',col:[W,'#ebe5d6','#b2aa98'],legCol:[K,'#2a2623','#0b0909'],headCol:[W,'#ece6d6','#a9a18e']});
// the head is cream with shade under the brow; black ears, eye patches and a black shoulder band
const ph=z.poll,ex=z.eye;
a.e(ph[0]-12,ph[1]+6,13,12,K).e(ph[0]+10,ph[1]+4,13,12,K).e(ph[0]-13,ph[1]+5,5,5,'#55504c',0,.6).e(ph[0]+11,ph[1]+3,5,5,'#55504c',0,.6);
a.e(ex[0]-4,ex[1]-1,10,8,K,-30,.95).e(ex[0]+12,ex[1]-3,9,7,K,-20,.95);
a.line(`M${n(ex[0]-2)} ${n(ex[1]+12)}Q${n(ex[0]+6)} ${n(ex[1]+15)} ${n(ex[0]+12)} ${n(ex[1]+11)}`,'#1c1917',1.4,.7);
const wt=[112+.1*118,208-118];
a.clip(z.body,()=>{a.e(wt[0]+6,wt[1]+24,15,40,K,20,.96).soft(wt[0]+6,wt[1]+30,10,20,'#3a3431',.5,20)});
// the bamboo stalk is held in the front paw and runs out to the left, clear of the face
const pw=z.paw;
const st=[[pw[0]+2,pw[1]-2],[pw[0]-30,pw[1]+14],[pw[0]-62,pw[1]+30]];
a.line(`M${n(st[0][0])} ${n(st[0][1])}L${n(st[1][0])} ${n(st[1][1])}L${n(st[2][0])} ${n(st[2][1])}`,'#c7d982',5.5,.95);
a.line(`M${n(st[0][0])} ${n(st[0][1])}L${n(st[1][0])} ${n(st[1][1])}L${n(st[2][0])} ${n(st[2][1])}`,'#5f8f35',3.6);
for(const q of [[-12,6],[-30,14],[-46,22]])a.line(`M${n(pw[0]+q[0])} ${n(pw[1]+q[1]-4)}l${n(-1)} ${n(-6)}`,'#3f6a22',1.4);
a.p(S([[pw[0]-52,pw[1]+30],[pw[0]-66,pw[1]+20],[pw[0]-80,pw[1]+18],[pw[0]-70,pw[1]+34]]),'#7fae3f');
a.p(S([[pw[0]-28,pw[1]+34],[pw[0]-18,pw[1]+46],[pw[0]-6,pw[1]+46],[pw[0]-14,pw[1]+34]]),'#5f9030');
a.fur(z.body,6,-80,7,'#9c9689',.8,.45,{where:(x,y)=>y>150});
list.push({id:'giant-panda',label:'Giant panda',finish:'puffy',w:230,h:222,svg:place(a.out(),'giant-panda',230,222)});
}
{ // ---- red panda, lying along a branch, long ringed tail hanging. Checked: rust back, black belly and legs, white face marks, pointed ears, bushy tail.
const a=A(260,164),Rb='#b5511f',Rd='#8c3514',K='#2a201b',W='#f6efe2';
// branch under the body, tapering to the right
a.p(S([[6,138],[90,132],[170,128],[232,124],[256,118,1],[254,130],[232,134],[170,140],[90,146],[6,148]]),a.lg(0,126,0,148,['#8a6a4a',0],['#6b4e34',.5],['#3e2b1c',1]));
a.line('M20 141Q90 137 170 134Q220 131 244 127','#b29469',1,.6);
// far hind leg and tail, then the body
const tail=S([[186,92],[208,90],[228,104],[242,124],[250,144],[252,160,1],[240,162],[230,146],[216,128],[198,118],[184,112]]);
a.p(furry(tail,5,3,.6),a.lg(186,90,252,162,[Rb,0],[Rd,.5],[K,.8],[W,1]));
a.clip(tail,()=>{a.soft(222,140,22,12,K,.6,40).soft(206,100,16,8,'#d8763a',.6,-20)});
for(let i=0;i<6;i++){const t=.2+i*.12,c=[220+i*4,100+i*9],d=[236+i*2,112+i*11];a.line(`M${n(c[0])} ${n(c[1])}L${n(d[0])} ${n(d[1])}`,i%2?K:'#f2e6d2',3,.85)}
const body=S([[62,70],[84,58],[112,54],[142,58],[170,66],[190,80],[198,98],[194,118],[178,128],[150,130],[118,128],[92,126],[70,116],[58,96]]);
a.p(furry(body,5,1.4,.5),a.lg(120,54,120,130,[Rb,0],['#c4602a',.35],['#a44a1d',.7],[K,1]));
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
  if(part==='body'){a.p(S([N(.1,11,1),N(.5,11,1),N(.95,8,1),N(.95,8,-1),N(.5,11,-1),N(.1,11,-1)]),K);a.soft(...C,hr*.8,hr*.8,'#2b2927',.5)}
  if(part==='wing'){for(let i=0;i<6;i++){const u=-.12+i*.07;a.line(S([T(u,.1),T(u+.2,-.02),T(u+.36,-.26)],false),K,2.2,.85)}}
 }});
const hd=b.head,ar=b.eye;
a.p(S([[hd[0]-hd[2]*.5,hd[1]-hd[2]*.85],[hd[0]+hd[2]*.2,hd[1]-hd[2]*1.05],[hd[0]+hd[2]*.6,hd[1]-hd[2]*.3],[hd[0]+hd[2]*.3,hd[1]-hd[2]*.15],[hd[0]-hd[2]*.5,hd[1]-hd[2]*.4]]),'#c8322a');
a.e(hd[0]-hd[2]*.2,hd[1]-hd[2]*.6,hd[2]*.4,hd[2]*.3,'#e2473a',0,.8);
a.p(S([[hd[0]-hd[2]*.7,hd[1]+hd[2]*.1],[hd[0]+hd[2]*.2,hd[1]+hd[2]*.05],[hd[0]+hd[2]*.4,hd[1]+hd[2]*.5],[hd[0]-hd[2]*.5,hd[1]+hd[2]*.4]]),'#c8322a','opacity=".5"');
a.eye(ar[0],ar[1],hd[2]*.28,'#2a2220');
// bare grey lores around the eye
a.line(`M${n(ar[0]+2)} ${n(ar[1]-1)}L${n(ar[0]+12)} ${n(ar[1]-3)}`,'#8a847a',1.2,.7);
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
a.line('M'+n(hd[0]-hd[2]*.4)+' '+n(hd[1]+hd[2]*.2)+'Q'+n(hd[0]+hd[2]*.1)+' '+n(hd[1]+hd[2]*.1),'#f8f0d8',1.2,.85);
// the long tail: mottled bars of buff and black, with a dark tip
// a long feathered tail from the rump to the tip: a tapering blade, then the mottled bars across it
const t0=b.T(.5,.09),tp=b.tailTip,dx=tp[0]-t0[0],dy=tp[1]-t0[1],ln=Math.hypot(dx,dy),px=-dy/ln,py=dx/ln,mid=[(t0[0]+tp[0])/2,(t0[1]+tp[1])/2];
const tailS=S([[t0[0]+px*7,t0[1]+py*7],[mid[0]+px*8,mid[1]+py*8],[tp[0]+px*2.5,tp[1]+py*2.5],[tp[0],tp[1],1],[tp[0]-px*2.5,tp[1]-py*2.5],[mid[0]-px*8,mid[1]-py*8],[t0[0]-px*7,t0[1]-py*7]]);
a.p(tailS,a.lg(t0[0],t0[1],tp[0],tp[1],['#c9a979',0],['#8c6f4e',.5],['#4a3a28',1]));
a.clip(tailS,()=>{for(let k=1;k<10;k++){const f=k/10,c=[t0[0]+dx*f,t0[1]+dy*f];a.line(`M${n(c[0]+px*-9)} ${n(c[1]+py*-9)}L${n(c[0]+px*9)} ${n(c[1]+py*9)}`,k%2?'#1b1614':'#e4c895',2.4,.8)}});
a.line(`M${n(mid[0]+px*-8)} ${n(mid[1]+py*-8)}L${n(mid[0]+px*8)} ${n(mid[1]+py*8)}`,'#f2b050',.8,.5);
list.push({id:'golden-pheasant',label:'Golden pheasant',finish:'foil',w:298,h:144,svg:place(a.out(),'golden-pheasant',298,144)});
}
{ // ---- snow monkey, sitting. Checked: thick grey-buff fur, bare pink-red face, hands resting on knees, short tail.
const a=A(182,202),Fg='#a79b8a',Fl='#d9cfbe',Fd='#5f554b',Pk='#d8586a';
const z=a.sit({x:86,base:194,h:112,wide:1,leg:.13,shag:1,type:'dog',head:[10,.5],muzzle:.55,arms:'down',col:['#b9ad99','#a79b8a','#6e6357'],legCol:['#a79b8a','#8a7e6e','#5a5045'],headCol:['#b9ad99','#a79b8a','#6e6357'],chest:'#d6cbb8',
 marks(part,s,at){
  if(part==='head'){const p=[at(.5,.8),at(.85,.45),at(1,.05),at(.9,-.35),at(.6,-.5),at(.35,-.2),at(.3,.4)];a.p(S(p),a.rg(...at(.6,.2),18,Pk,'#b8364c'));a.soft(...at(.6,.25),10,8,'#ffb0b8',.6);}
 }});
const eo=z.ear;a.e(eo[0],eo[1],9,10,'#8d8170').e(eo[0]+1,eo[1]+1,5,6,Pk,0,.85);
const hd=z.head;
a.e(...z.eye,2.6,2.9,'#1d1714').e(z.eye[0]+.7,z.eye[1]-1,1,1,'#fff');
a.line('M'+n(z.eye[0]-6)+' '+n(z.eye[1]-6)+'Q'+n(z.eye[0])+' '+n(z.eye[1]-9)+' '+n(z.eye[0]+6)+' '+n(z.eye[1]-6),Fd,1.4,.7);
// cheeks and brow fur, a dark mouth line

a.line('M'+n(z.eye[0]-2)+' '+n(z.eye[1]+11)+'Q'+n(z.eye[0]+4)+' '+n(z.eye[1]+14)+' '+n(z.eye[0]+10)+' '+n(z.eye[1]+11),'#5a2a30',1.1,.8);
a.fur(z.body,10,-70,8,Fd,.9,.45,{where:(x,y)=>y<172});
a.fur(z.body,8,-70,7,'#f1ebe0',.9,.7,{where:(x,y)=>y<130&&x>80});
// hands on knees, lighter tips
for(const p of [z.paw]){a.e(p[0],p[1],7,5,Pk,0,.6)}
list.push({id:'snow-monkey',label:'Snow monkey',finish:'vinyl',w:182,h:202,svg:place(a.out(),'snow-monkey',182,202)});
}
{ // ---- sika deer stag, standing. Checked: chestnut coat with white spots, white rump, small four-point antlers, dark line along the back, hooves.
const a=A(222,260),Ch='#b06a33',Dk='#5a3218',Wt='#f7efe0',Hf='#1f1612';
const z=a.quad({x:60,base:250,h:136,len:1.05,depth:.42,leg:.065,rump:1,neck:[58,.5],neckW:[.34,.18],head:[30,.34],type:'deer',foot:'hoof',col:[Ch,'#9c5828','#5e3118'],legCol:['#8a4e24','#6a3a1a','#2d1a0c'],headCol:[Ch,'#9c5828','#5e3118'],
 behindHead(at){a.p(S([at(.3,.2),[...at(-.1,.5),1],at(.2,.4)]),Dk)},
 marks(part,s,at,pts){
  if(part==='body'){for(let r=0;r<3;r++)for(let i=0;i<6;i++){const x=98+i*18+(r%2)*9,y=152+r*20;a.e(x,y,3,2.4,Wt,0,.95)}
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
