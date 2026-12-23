// Under the willow: early summer, sun from the upper left. The far bank and its trees are really mirrored in the water; the willow is a dome of hanging curtains in three depths.
const {S,A,R,furry,leaves,tuft,flow,mix,n}=require('../../tools/draw.js');
const a=A(1200,1200),r=Math.round;
// 1. sky, sun glow, far country
a.raw(`<rect width="1200" height="620" fill="${a.lg(0,0,0,520,['#a9d3e6',0],['#cfe6e6',.5],['#f4f1d8',1])}"/>`);
a.soft(620,150,620,330,'#fffbe6',.85);a.cloud(840,196,300,62,{shade:'#cfdde2'}).cloud(1100,120,210,40,{shade:'#d3dfe4',op:.8}).cloud(640,268,170,26,{shade:'#dbe4e2',op:.75});
const WY=512;
a.sym('tr',()=>a.tree(0,0,236,['#4f7f42','#78a452','#a6c86c','#d9e795'],{far:.08}));
const far=()=>{a.ridge(-20,1220,452,74,'#bcd3cf',{peaks:4});a.ridge(-20,1220,462,48,'#a9c7ae',{peaks:6});
 a.farTrees(-30,1240,470,56,'#a8c698',.85);a.farTrees(-30,1240,484,42,'#8bb077',.9);
 a.land([[-20,474],[260,466],[560,478],[860,466],[1220,478]],['#e3ecab','#bcd384','#93b661'],{bottom:WY+4,blades:36,mottle:5,horizon:440});
 a.place('tr',806,500,.74,{flip:1,op:.82});a.place('tr',1010,504,1);
 for(const[x,w,h]of[[560,60,26],[640,44,20],[905,54,24],[1130,70,34],[470,46,18]]){const s=S([[x-w,WY,1],[x-w*.8,WY-h*.7],[x-w*.3,WY-h],[x+w*.3,WY-h*.92],[x+w*.85,WY-h*.55],[x+w,WY,1]]);a.p(furry(s,7,4,.3),a.lg(0,WY-h,0,WY,'#b4cf7c','#6f9a52'))}};
// 2. water: mirror first, then the colour of depth over it
a.raw(`<rect y="${WY}" width="1200" height="700" fill="${a.lg(0,WY,0,1150,['#e9efda',0],['#c5ddd3',.22],['#94bcab',.55],['#5f8f7c',1])}"/>`);
a.reflect(WY,far,{op:.62,squash:.95});
a.p(`M-20 ${WY}H1220V1220H-20Z`,a.lg(0,WY,0,1100,['#dbe8d8',0,.05],['#8fb9a8',.45,.6],['#4f8270',1,.95]));
a.soft(720,640,420,70,'#fdfbe2',.55).soft(640,850,330,90,'#d9ecdf',.5).soft(1080,900,240,120,'#3f6f58',.45).soft(180,860,420,170,'#2f5f48',.6);
a.line(S([[-20,WY],[240,WY-2],[520,WY+2],[860,WY-1],[1220,WY+1]],false),'#6f8a52',3.500,.7);a.line(`M-20 ${WY+4}H1220`,'#f6f5dc',2,.7);
{let l='',d='';for(let i=0;i<50;i++){const y=R(530,1080),k=(y-500)/600,x=R(240,1180),w=R(24,110)*(.4+k),h=.7+k*2;const t=`M${r(x)} ${r(y)}q${r(w/2)} ${n(-h)} ${r(w)} 0q${r(-w/2)} ${n(h)} ${r(-w)} 0`;i%3?l+=t:d+=t}a.p(l,'#f7faea','opacity=".6"').p(d,'#3c6a58','opacity=".4"')}
const ring=(x,y,k)=>{for(const[q,o]of[[1,.8],[.62,.7],[.3,.8]])a.raw(`<ellipse cx="${x}" cy="${y}" rx="${n(64*k*q)}" ry="${n(13*k*q)}" stroke="#f4f9ec" stroke-width="${n(1.4+k)}" opacity="${o}"/>`);a.raw(`<ellipse cx="${x}" cy="${y+3}" rx="${n(64*k)}" ry="${n(13*k)}" stroke="#3f6f5c" stroke-width="1.500" opacity=".4"/>`)};
ring(470,846,.9);ring(560,700,.55);
// 3. grassy point with the willow
a.soft(230,800,420,40,'#1f4a36',.6);
a.land([[-20,694],[90,682],[210,690],[320,714],[396,742],[452,782]],['#cfe08a','#8fb557','#4f7d38'],{bottom:800,blades:50,mottle:4,horizon:500});
a.p(furry(S([[-20,790,1],[120,798],[260,798],[380,792],[456,780,1],[400,802],[260,812],[100,810],[-20,804,1]]),9,5,.3),'#6b5a3a');
const dome=(cx,cy,rx,ry,x)=>{const u=(x-cx)/rx;return cy-ry*Math.sqrt(Math.max(0,1-u*u))};
// curtains: soft hanging masses behind the single strands
const curtain=(x,top,w,len,c,op)=>{const p=[[x-w*.5,top+len*.12]],m=7;p.push([x-w*.28,top],[x+w*.28,top],[x+w*.5,top+len*.12],[x+w*.54,top+len*.6]);for(let i=0;i<=m;i++)p.push([x+w*.5-w*i/m,top+len*(i%2?.82:1)*R(.9,1.05),1]);p.push([x-w*.54,top+len*.6]);a.p(S(p),a.lg(0,top,0,top+len,[c,0,1],[c,.55,.9],[c,1,.1]),`opacity="${op}"`)};
for(const[x,l]of[[-20,560],[70,600],[160,560],[250,600],[330,520]])curtain(x,dome(210,240,470,330,x)+40,140,l,'#3f6f38',.75);
for(let i=0;i<34;i++){const x=-30+i*19+R(-6,6),t=Math.max(-10,dome(210,250,460,330,x)+30);a.strand(x,t,R(480,640)*(x>480?.72:1),i%2?'#356233':'#4a7a3b',{op:.9,wide:1.15})}
const bk=['#c3ab84','#86704f','#46382a'];
a.trunk({x:196,base:716,top:250,w:112,lean:16,col:bk});
a.branch([[200,470],[110,320],[10,190],[-60,150]],56,18,bk);a.branch([[196,420],[180,260],[120,110],[100,-20]],52,18,bk);a.branch([[216,450],[270,290],[360,170],[470,110]],54,12,bk);a.branch([[232,470],[330,350],[440,290],[540,280]],38,8,bk);a.branch([[206,400],[236,220],[260,60],[262,-20]],46,16,bk);
a.p(furry(S([[96,712],[140,700],[200,712],[262,700],[320,716],[300,730],[190,736],[110,730]]),8,9,.4),'#7fa84c');
// crown: broken masses of leaf, then middle and bright strands
a.foliage([[0,60,1.25],[130,20,1.2],[260,20,1.2],[390,60,1.1],[480,130,.9],[90,140,1],[220,130,1],[340,170,.9],[-20,190,1]],['#39683a','#5c8f43','#86b451','#b9d66c'],{dense:1});
for(let i=0;i<40;i++){const x=-24+i*14.400+R(-7,7),t=Math.max(-10,dome(210,260,450,330,x)+R(20,130));if(x>150&&x<262&&i%3)continue;a.strand(x,t,R(380,600)*(x>450?.7:1),i%2?'#6a9c43':'#82b04c',{op:.96,wide:1.2})}
for(let i=0;i<30;i++){const x=-10+i*19+R(-8,8),t=Math.max(-10,dome(210,270,430,330,x)+R(20,170));if(x>140&&x<270&&i%4)continue;a.strand(x,t,R(300,520)*(x>440?.72:1),i%2?'#b3d35f':'#cfe47d',{wide:1.05})}
// 4. lily pads
const pad=(x,y,k,g)=>{const w=54*k,h=17*k,p=[];for(let i=0;i<=14;i++){const t=(g+18+i*(324/14))/57.3;p.push([x+Math.cos(t)*w,y+Math.sin(t)*h])}const s=S([[x,y,1],...p.map((q,i)=>i===0||i===14?[...q,1]:q)]);a.soft(x+4*k,y+8*k,w*1.1,h*.9,'#264f3c',.6);a.p(s,a.lg(x-w,y-h,x+w,y+h,'#c0dc84','#7fae55','#4b7f40'));let d='';for(let i=1;i<14;i+=2)d+=`M${n(x)} ${n(y)}L${n(x+(p[i][0]-x)*.86)} ${n(y+(p[i][1]-y)*.86)}`;a.line(d,'#4b7f40',n(1.100*k),.5);a.line(S(p.slice(6,13),false),'#e9f3b6',n(1.800*k),.8)};
for(const q of[[640,676,.55,30],[706,690,.62,200],[668,706,.6,100],[752,712,.66,330],[600,700,.5,160],[828,820,.95,20],[930,836,1.05,190],[866,862,1.15,120],[760,858,1,300],[980,884,1.200,60],[900,908,1.150,240]])pad(...q);
// 5. reeds and bulrushes at the right shore, with their reflection of dark
a.soft(1120,960,210,60,'#234a38',.6);
const blade=(x,y,h,b,w)=>`M${n(x-w)} ${n(y)}Q${n(x+b*.2-w)} ${n(y-h*.6)} ${n(x+b)} ${n(y-h)}Q${n(x+b*.2+w)} ${n(y-h*.55)} ${n(x+w)} ${n(y)}Z`;
for(const[c,m,h0,h1]of[['#3f6f3c',26,200,380],['#6a9a48',26,170,350],['#a4c864',20,120,300]]){let d='';for(let i=0;i<m;i++){const x=R(985,1210);d+=blade(x,R(930,975)+(x-985)*-.05,R(h0,h1)*(.62+.38*Math.min(1,(x-985)/90)),R(-46,40),R(3,6))}a.p(d,c)}
for(const[x,h,b]of[[1030,300,-10],[1078,370,8],[1118,330,-6],[1160,400,10],[1192,340,4]]){a.line(`M${x} 955Q${x} ${955-h*.6} ${x+b} ${955-h}`,'#6f8f48',5);a.p(S([[x+b-9,955-h+60],[x+b-9,955-h+8],[x+b,955-h-2],[x+b+9,955-h+8],[x+b+9,955-h+60],[x+b,955-h+68]]),a.lg(x+b-9,0,x+b+9,0,'#b07a48','#7a4826','#472413'));a.line(`M${x+b} ${955-h-2}v-26`,'#8fae5c',3)}
// yellow flag irises
a.sym('ir',()=>{a.p('M0 0C-4-10-16-14-24-6C-20 6-8 10 0 2C8 10 20 6 24-6C16-14 4-10 0 0Z','#f0c22e').p('M0 0C-10-8-10-24 0-30C10-24 10-8 0 0Z','#ffe06a').p('M0 2C-8 8-8 22 0 26C8 22 8 8 0 2Z','#f7d145').line('M0 6v12','#a8701a',2.500)});
for(const[x,y,k]of[[1002,800,.8],[1048,770,.9],[1016,858,.95],[1096,806,.9]]){a.line(`M${x} ${y+16}Q${x-4} ${y+90} ${x+6} 960`,'#5c8c42',4.500);a.place('ir',x,y,k)}
// 6. jetty
for(const[x,y,h]of[[812,966,70],[900,1000,70],[1010,1050,76],[1120,1100,80]]){a.p(`M${x-9} ${y}h18v${h}h-18z`,a.lg(x-9,0,x+9,0,'#c9b89a','#8a785c','#54462f'));a.soft(x,y+h,26,7,'#1f4434',.7);a.line(`M${x-12} ${y+h+2}h24`,'#e6efdc',2,.6)}
a.soft(980,1100,260,34,'#1f4434',.5);
a.boards([[790,948],[842,930],[1230,1012],[1230,1118]],17,['#e6d6b6','#bfa680','#7f6847'],{dir:'down',gap:.09,grain:0});
{const q=[[790,948],[842,930],[1230,1012],[1230,1118]];const L=(p,z,t)=>[p[0]+(z[0]-p[0])*t,p[1]+(z[1]-p[1])*t];a.b=a.b;const B=(m)=>{};let u=0;const cuts=[0];for(let i=1;i<=13;i++)cuts.push(Math.pow(i/13,1.35));
 for(let i=0;i<13;i++){const t0=cuts[i],t1=cuts[i+1]-.004,p=[L(q[0],q[3],t0),L(q[1],q[2],t0),L(q[1],q[2],t1),L(q[0],q[3],t1)],k=R(-.15,.15),c=k>0?mix('#c9b28c','#ead9b8',k*4):mix('#c9b28c','#8f7654',-k*3);a.p(S(p.map(z=>[...z,1])),a.lg(...p[0],...p[1],mix(c,'#6f5a3c',.12),mix(c,'#fff2d2',.35)));let d='';for(let j=0;j<4;j++){const v=R(.1,.9),A=L(p[0],p[3],v),Z=L(p[1],p[2],v);d+=`M${n(A[0]+4)} ${n(A[1]-1)}L${n(Z[0]-4)} ${n(Z[1]+1)}`}a.line(d,'#7f6847',1.200,.45);a.line([[...p[3]],[...p[2]]].reduce((o,z,j)=>o+(j?'L':'M')+n(z[0])+' '+n(z[1]),''),'#4a3a26',n(1.500+2.500*t1),.8);for(const v of[.1,.9]){const A=L(L(p[0],p[1],v),L(p[3],p[2],v),.5);a.e(A[0],A[1],1.200+2*t1,1+1.200*t1,'#5a4a34')}}
 a.p('M790 948L1230 1118V1134L790 958Z',a.lg(0,950,0,1130,'#8a7150','#54432c'))}
// 7. near bank
a.land([[-20,986],[90,1010],[210,1060],[340,1096],[470,1112],[620,1108],[780,1096],[940,1110],[1080,1140],[1220,1136]],['#d2e288','#8bb552','#3f6f2e'],{blades:120,fringe:26,step:7,horizon:760,mottle:7});
a.p(S([[60,1118],[120,1096],[260,1088],[372,1096],[398,1112],[392,1140],[360,1152],[200,1156],[90,1150],[62,1138]]),a.lg(0,1088,0,1156,'#c4ab82','#8a7150','#4a3a28'));{let d='',l='';for(let i=0;i<22;i++){const y=R(1098,1148),x=R(84,330);d+=`M${r(x)} ${r(y)}q${r(R(14,30))} ${r(R(-4,3))} ${r(R(34,64))} 0`;l+=`M${r(x+6)} ${r(y-4)}q14-3 30 0`}a.line(d,'#4a3a28',2.200,.6).line(l,'#ead3a6',1.600,.6)}
a.e(386,1124,17,26,a.lg(370,1100,400,1150,'#efdcb4','#c4a474'),8);a.raw('<g stroke="#8a6b42" stroke-width="1.500" opacity=".7"><ellipse cx="386" cy="1124" rx="11" ry="18"/><ellipse cx="386" cy="1124" rx="5" ry="9"/></g>');a.p(furry(S([[96,1104],[160,1090],[250,1086],[300,1094],[250,1104],[160,1106]]),7,5,.3),'#8fb54e');
a.rock(560,1166,74,40,{moss:'#9ab85a'});a.rock(622,1176,46,26);a.rock(1130,1186,96,52,{moss:'#9ab85a'});
a.sym('fg',()=>{for(let i=0;i<13;i++){const x=R(-30,30),y=R(-14,14);a.p([0,72,144,216,288].map(g=>`M${n(x)} ${n(y)}m${n(Math.cos(g/57.3)*3.6)} ${n(Math.sin(g/57.3)*3.2)}m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`).join(''),i%3?'#7fa6e0':'#a9c4f0');a.e(x,y,1.600,1.600,'#ffe680')}});
a.def('tf',tuft(15,74));for(const[x,y,k,f]of[[30,1120,1.200],[450,1196,1.300],[700,1190,1.100],[830,1200,1.400],[960,1190,1.100],[1040,1204,1.300],[250,1204,1.200],[20,1210,1.500]]){a.use('tf',x,y,k,'#4f8238').use('tf',x+8,y+4,k*.8,'#a9cc62')}
for(const[x,y,k]of[[480,1150,1],[728,1150,1.100],[900,1160,1.200],[150,1190,1.200],[330,1186,1],[660,1136,.8],[1010,1172,1]])a.place('fg',x,y,k);
// a few near strands across the top corner, brightest of all
for(const[x,l]of[[20,470],[62,390],[330,360],[372,420],[418,340]])a.strand(x,-10,l,'#dcec90',{wide:1.4});
module.exports=a;
