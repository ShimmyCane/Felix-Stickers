// Arctic bay, pale low sun outside the picture on the right: warm cream on right faces, blue on left faces, shadows fall to the left. The far shore and the bergs are really mirrored in the calm water.
const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200),r=Math.round;
// 1. sky
a.raw(`<rect width="1200" height="500" fill="${a.lg(0,0,0,470,['#6fa6d3',0],['#aacfe6',.42],['#e3e9e6',.76],['#fce3c6',1])}"/>`);a.soft(1230,420,520,260,'#fff0cd',1);
a.streak(620,354,1300,34,'#fff4e6',.9).streak(340,338,760,18,'#fffdf7',.75).streak(900,372,680,12,'#e3c3bd',.45).streak(260,150,520,22,'#ffffff',.4).streak(840,90,420,14,'#ffffff',.35);
// 2. sea first, then everything that stands in it is drawn with its mirror image
a.raw(`<rect y="470" width="1200" height="740" fill="${a.lg(0,470,0,1100,['#e6d9cc',0],['#a9c9d3',.14],['#5f9cab',.42],['#256a7a',.75],['#17505f',1])}"/>`);
a.reflect(470,()=>{const pk=(x0,x1,px,py,c)=>{const s=S([[x0,470,1],[x0+(px-x0)*.4,470-(470-py)*.45],[px-8,py+6],[px,py,1],[px+(x1-px)*.35,470-(470-py)*.55],[x1,470,1]]);a.p(s,a.lg(0,py,0,470,c[0],c[1]));a.clip(s,()=>{a.p(S([[px,py,1],[px-6,py+22],[px+6,py+44],[px-8,py+70],[px+4,472,1],[x1,472,1],[x1,py,1]]),'#fdf0db','opacity=".9"');let d='',l='';for(let i=0;i<7;i++){const x=R(x0+20,px),y=R(py+30,460);d+=`M${r(x)} ${r(y)}l-12 16l3 14`;const X=R(px,x1-10),Y=R(py+36,460);l+=`M${r(X)} ${r(Y)}l10 14l-3 14`}a.line(d,'#8fb0cf',4,.6).line(l,'#d9c9c3',4,.6)})};
 a.ridge(-20,1220,472,40,'#c6d8e6',{peaks:9,rough:.8});for(const q of[[-60,150,40,366],[110,330,226,350],[290,470,372,384],[420,640,520,362],[600,760,680,404]])pk(...q,['#c3d9ea','#a5c3dc']);a.soft(330,468,420,14,'#fdeedd',.85)},{op:.5,squash:.55});
{const L=['','',''];for(let i=0;i<90;i++){const u=R(),y=484+520*u*u,k=(y-470)/520,x=R(-20,1180),w=R(16,60)*(.3+k),h=.6+2.500*k;L[i%3]+=`M${r(x)} ${r(y)}q${r(w/2)} ${n(-h)} ${r(w)} 0q${r(-w/2)} ${n(h)} ${r(-w)} 0`}a.p(L[0]+L[1],'#f3fbf9','opacity=".55"').p(L[2],'#174f5e','opacity=".45"');a.soft(1120,560,260,60,'#fff0cf',.75)}
// a berg is planes of ice: a warm sunlit side, a pale top, a blue shaded side, then cracks and a wet notch at the water
const face=(p,c0,c1,x)=>{const s=S(p.map(q=>[q[0],q[1],1]));const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);a.p(s,a.lg(Math.min(...xs),Math.min(...ys),x?Math.max(...xs):Math.min(...xs),Math.max(...ys),c0,c1));return s};
// 5. arch berg, far left
a.soft(228,574,150,18,'#3f97a5',.5);
a.reflect(560,()=>{const o='M150 560L158 516L176 486L196 474L214 446L250 438L278 452L306 462L322 494L338 520L346 560H298L294 534L280 512L256 502L232 510L216 530L210 560Z';a.p(o,a.lg(150,0,346,0,['#8fc3db',0],['#c9e4ee',.4],['#fbf6ea',.72],['#fff0d6',1]));a.p('M214 446L250 438L278 452L306 462L270 470L232 466L196 474Z','#ffffff').p('M210 560L216 530L232 510L256 502L280 512L294 534L298 560L286 560L280 536L262 520L240 526L230 542L228 560Z','#6fb6c9');a.line('M176 486l10 26l-8 30M306 462l-6 24l12 20M322 494l-10 22','#a9cfdd',2.500,.8);a.line('M150 557H212M296 557H346','#4f9fae',5,.7)},{op:.42,squash:.5});
// 4. great berg
a.soft(880,640,260,54,'#5fe0d3',.7);
a.reflect(604,()=>{
 face([[676,604],[700,520],[724,500],[748,420],[786,366],[806,300],[826,330],[820,410],[838,500],[826,604]],'#9ccbe2','#5fa9c4');
 face([[806,300],[846,322],[874,376],[918,400],[930,470],[906,540],[914,604],[826,604],[838,500],[820,410],[826,330]],'#fffaf0','#f0dcc3',1);
 face([[914,604],[906,540],[930,470],[964,424],[996,404],[1000,470],[984,540],[992,604]],'#b9dcea','#79bace');
 face([[996,404],[1040,424],[1064,486],[1092,520],[1108,604],[992,604],[984,540],[1000,470]],'#fff9ec','#f3dfc6',1);
 face([[676,604],[700,520],[724,500],[742,540],[738,604]],'#c6e3ee','#7fbdd2');face([[724,500],[748,420],[768,470],[742,540]],'#d6ecf3','#9ccbe0');face([[846,322],[874,376],[918,400],[884,430],[856,390]],'#ffffff','#fff6e4');face([[838,500],[884,430],[906,540],[870,570]],'#f6e3cb','#e9cfb6');face([[1040,424],[1064,486],[1034,520],[1016,456]],'#ffffff','#fdf0dc');face([[786,366],[806,300],[820,410],[800,440]],'#bfdfec','#8fc3d9');
 a.line('M748 420l20 50l-26 70M786 366l14 74l-12 60l14 60M700 520l24 24M874 376l-18 54l28 40l-14 60M930 470l-24 70M1016 456l18 64l-14 50M964 424l8 50l-16 60','#7fb3c9',2.200,.55).line('M808 304l20 30l-4 70M848 324l26 52l42 24M998 406l42 18l24 62','#ffffff',4,.9);
 a.p('M676 604L680 590L738 586L826 592L914 586L992 592L1104 588L1108 604Z','#4fb0ba','opacity=".8"');a.line('M680 589L738 585L826 591L914 585L992 591L1104 587','#eafcf8',3,.9)},{op:.45,squash:.62});
a.line('M664 610h470M690 622h120M900 618h150','#eafcf8',3,.6);
{let d='';for(let i=0;i<22;i++){const y=R(626,780),x=R(690,1060);d+=`M${r(x)} ${r(y)}q${r(R(20,44))} -3 ${r(R(50,96))} 0`}a.line(d,'#4f9fae',4,.5)}
// 6. floes: broken plates, angular, snow on top, a thick wet edge below, a few with a hummock
const floe=(cx,cy,w,t,sd)=>{const h=w*.27,m=11,P=[];for(let i=0;i<m;i++){const g=i/m*6.283+R(-.16,.16),u=R(.84,1.1);P.push([cx+Math.cos(g)*w/2*u,cy+Math.sin(g)*h/2*u,i%3?1:0])}const dn=k=>P.map(p=>[p[0]*1,p[1]+k,p[2]]);
 a.soft(cx-w*.06,cy+t*2.200+h*.3,w*.56,h*.5,'#7fe3da',.45);a.p(S(dn(t*1.900)),'#8fe6de','opacity=".5"');a.p(S(dn(t)),a.lg(cx-w/2,0,cx+w/2,0,['#2f7f95',0],['#4fb0ba',.5],['#b9ecdf',1]));a.line(S(dn(t*.5)),'#eafcf8',n(t*.14),.35);
 const s=S(P);a.p(s,a.lg(cx-w/2,cy-h/2,cx+w/2,cy+h/2,['#d3e6f1',0],['#f6fafb',.45],['#fff6e6',1]));a.clip(s,()=>{for(let i=0;i<4;i++)a.soft(cx+R(-.35,.2)*w,cy+R(-.3,.3)*h,w*.2,h*.12,i%2?'#ffffff':'#b3d0e2',.7,-3);let d='';for(let i=0;i<Math.round(w/40);i++){const x=cx+R(-.4,.2)*w,y=cy+R(-.35,.4)*h;d+=`M${r(x)} ${r(y)}q${r(w*.08)} ${n(-h*.06)} ${r(w*.18)} ${n(R(-.02,.05)*h)}`}a.line(d,'#a9c9dc',n(1+w/200),.7)});a.line(s,'#ffffff',n(1+w/190),.8);
 if(sd){const X=cx+sd*w*.24,Y=cy-h*.12,q=w*.12;face([[X-q,Y],[X-q*.5,Y-q*.7],[X+q*.1,Y-q],[X+q*.1,Y+q*.12]],'#b3d6e8','#8fc0d8');face([[X+q*.1,Y-q],[X+q*.7,Y-q*.5],[X+q,Y],[X+q*.1,Y+q*.12]],'#fffdf6','#f6e3cb')}};
floe(470,622,96,6,0);floe(80,650,130,8,1);floe(610,690,180,10,-1);floe(1130,716,190,11,0);floe(196,742,250,14,1);floe(930,768,250,14,0);floe(660,838,250,16,1);floe(330,872,410,22,-1);floe(1080,880,220,17,0);
for(let i=0;i<22;i++){const y=R(620,900),x=R(20,1180),q=(y-540)/360*R(6,14);a.p(`M${n(x-q)} ${n(y)}l${n(q*.6)} ${n(-q*.5)}l${n(q)} ${n(q*.1)}l${n(q*.5)} ${n(q*.45)}l${n(-q*1.200)} ${n(q*.35)}Z`,i%3?'#f3faf9':'#b9dcea')}
// 7. ice shelf: lip, turquoise cut, sculpted snow
const top=[[-20,934,1],[70,928],[160,944,1],[260,938],[380,960,1],[500,956],[610,976,1],[740,972],[850,994,1],[980,990],[1090,1012,1],[1220,1006,1]];
const cut=S([...top,[1220,1070,1],[1090,1066,1],[850,1046,1],[610,1026,1],[380,1006,1],[160,988,1],[-20,976,1]]);
a.soft(560,962,700,24,'#0f4a5c',.45,3);a.p(cut,a.lg(0,930,0,1060,['#e3f6f3',0],['#7fd6d3',.4],['#2f95a5',1]));a.clip(cut,()=>{let d='',l='';for(let i=0;i<50;i++){const x=R(-10,1200),y=930+x*.07+R(8,40);d+=`M${r(x)} ${r(y)}l${r(R(-6,6))} ${r(R(10,30))}`;if(i%2)l+=`M${r(x+5)} ${r(y)}l${r(R(-6,6))} ${r(R(8,22))}`}a.line(d,'#1f7f92',2.500,.5).line(l,'#f3fffc',2.500,.6)});
const lip=top.map(p=>[p[0],p[1]+22+R(-3,8),p[2]]);
a.land(lip.map(p=>[p[0],p[1]]),['#ffffff','#eaf2f8','#bcd4e6'],{blades:0,mottle:0,horizon:860});a.line(S(lip,false),'#ffffff',9,.95);
// drifts: long low forms, blue on the left side, cream on the right
for(const[x,y,w,h]of[[170,1040,230,24],[520,1060,210,20],[1010,1070,190,22],[330,1130,330,34],[760,1176,360,34],[1150,1150,200,34],[60,1180,240,34]]){const s=S([[x-w/2,y,1],[x-w*.2,y-h*.7],[x+w*.1,y-h],[x+w*.32,y-h*.5],[x+w/2,y,1],[x,y+h*.35]]);a.p(s,a.lg(x-w/2,0,x+w/2,0,['#a9c8e0',0],['#dbe8f2',.45],['#fffaf0',.7],['#fdf0dc',1]),'opacity=".85"');a.line(`M${n(x-w*.2)} ${n(y-h*.7)}Q${x} ${n(y-h*1.050)} ${n(x+w*.32)} ${n(y-h*.5)}`,'#ffffff',3,.9)}
{let d='',l='';for(let i=0;i<44;i++){const x=R(-20,1160),y=R(1030,1195),w=R(50,150);d+=`M${r(x)} ${r(y)}q${r(w/2)} ${r(R(-9,-3))} ${r(w)} ${r(R(-2,4))}`;l+=`M${r(x+5)} ${r(y+4)}q${r(w/2)} ${r(R(-9,-3))} ${r(w*.9)} ${r(R(-2,4))}`}a.line(d,'#a9c6dd',2.200,.55).line(l,'#ffffff',2.500,.8)}
// breathing hole: thick broken rim, dark water, slush
{const e=(q,k,j,dy=0)=>S([0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>{const g=i/13*6.283,u=q*(1+R(-j,j));return[866+Math.cos(g)*u,1106+dy+Math.sin(g)*u*k]}));a.soft(850,1114,130,44,'#8fb8d3',.55);a.p(e(102,.37,.06),a.lg(764,0,968,0,'#b9d6e8','#ffffff','#fff6e6'));a.p(e(80,.33,.05),a.lg(0,1078,0,1136,['#3f97a5',0],['#a9e6e0',1]));const h=e(73,.3,.05,5);a.p(h,a.lg(0,1086,0,1134,['#0c2c3c',0],['#1f6272',1]));a.clip(h,()=>a.line('M806 1112q30-7 62 0M860 1124q30-6 60 0M850 1100q20-4 40 0','#b9ecea',3,.7));for(let i=0;i<9;i++){const g=R(0,6.28);a.e(866+Math.cos(g)*92,1108+Math.sin(g)*36,R(4,8),R(3,5),'#ffffff')}}
{let d='';for(const[x,y,q]of[[640,1100,8],[960,1180,9],[1100,1104,8],[430,1186,7],[230,1080,7],[1050,1040,6]])d+=`M${x} ${y-q}Q${x+1} ${y-1} ${x+q} ${y}Q${x+1} ${y+1} ${x} ${y+q}Q${x-1} ${y+1} ${x-q} ${y}Q${x-1} ${y-1} ${x} ${y-q}Z`;a.p(d,'#ffffff')}
module.exports=a;
