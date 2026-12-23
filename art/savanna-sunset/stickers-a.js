// Part a: elephant, giraffe, plains zebra, lion, meerkat, weaver bird and nest. Plan: art/savanna-sunset/plan.md
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- African elephant: checked: huge ear shaped like Africa, domed head higher than the shoulder dip, back dips then rises over the hips, ringed trunk to the ground, short tusk, pillar legs with toenails, thin tufted tail. Not a bear: ear and trunk are the largest marks
const a=A(286,226),G=['#c9bfb4','#938980','#4a4340'],K=['#8a8079','#665d58','#332e2c'];
const leg=(p,c,nx,y)=>{a.form(p,c,{k:.3,marks(){let d='';for(let i=0;i<5;i++)d+=`M${nx-2} ${y-86+i*15}q18 5 38 0`;a.line(d,'#4a4340',1.200,.4)}});let q='';for(let i=0;i<4;i++)a.p([[nx+i*9,y,1],[nx+1+i*9,y-6],[nx+6+i*9,y-6],[nx+7+i*9,y,1]],c===G?'#e6dccd':'#a89e92')};
leg([[84,120],[118,120],[118,160],[112,190],[116,212],[80,214],[80,190],[78,150]],K,80,213);leg([[188,120],[228,120],[232,150],[224,186],[228,212],[190,214],[190,188],[186,160]],K,191,213);
a.line(S([[260,72],[272,96],[272,128],[268,146]],false),'#665d58',5);a.p(furry(S([[264,142],[272,142],[275,162],[268,174],[262,160]]),4,3,.8),'#2e2826');
const b=S([[84,46],[108,42],[134,50],[162,52],[194,40],[226,38],[252,52],[267,80],[270,116],[262,146],[232,160],[190,166],[146,164],[108,154],[84,136],[74,100],[74,66]]);
a.form(b,G,{k:.34,marks(){let d='';for(let i=0;i<36;i++){const x=R(90,258),y=R(52,156);d+=`M${n(x)} ${n(y)}q${n(R(-4,4))} ${n(R(5,9))} ${n(R(-3,3))} ${n(R(11,18))}`}a.line(d,'#4a4340',1.100,.42);a.line('M196 60q16 24 8 60M176 150q14-8 20-24','#4a4340',2,.4)}});
leg([[92,108],[136,108],[140,146],[134,182],[138,214],[96,217],[96,186],[88,150]],G,98,217);leg([[202,94],[250,82],[270,108],[266,146],[254,176],[258,214],[214,217],[214,184],[210,156],[198,126]],G,216,217);
// trunk and head: one outline
a.form(a.limb([[66,96,11],[50,116,10],[28,128,8],[12,128,2.500]]),['#fffdf0','#efe4c4','#a8956a'],{k:.5});
const h=S([[98,34],[84,18],[64,12],[44,20],[34,38],[30,60],[24,84],[18,112],[18,142],[22,168],[18,188],[8,196],[5,206],[14,213],[28,208],[36,192],[38,168],[38,142],[44,120],[56,108],[76,108],[96,100],[108,78],[108,52]]);
a.form(h,G,{k:.22,marks(){let d='';for(let i=0;i<13;i++){const y=88+i*8.500;d+=`M${n(24-i*.6+(i>8?(i-8)*.6:0))} ${n(y)}q10 5 ${n(24-i*.6)} 1`}a.line(d,'#4a4340',1.500,.55);a.soft(70,26,24,10,'#f0e8de',.7,-10);a.line('M44 40q8 6 18 4M50 88q10 2 16-4','#4a4340',1.500,.5)}});
a.form(a.limb([[58,94,12],[48,112,11],[34,130,9],[22,136,2.500]]),['#fffdf0','#f4ead0','#b09c70'],{k:.5});a.form([[48,88],[60,82],[70,90],[66,102],[54,102],[48,96]],G,{k:.3});
const er=S([[84,36],[106,26],[134,28],[154,44],[160,68],[152,90],[140,106],[132,128],[122,140],[112,130],[106,110],[92,98],[84,76],[80,54]]);a.clip(b,()=>a.soft(136,100,40,46,'#2c2624',.5));
a.form(er,['#d6cbc0','#a0958b','#544b47'],{k:.2,marks(){a.soft(118,70,26,40,'#b79a90',.5,-10);a.line('M88 52q30 4 58 24M90 62q26 14 42 50M92 74q14 20 24 54M90 46q30-8 56 4','#544b47',1.500,.45)}});a.line(S([[86,42],[84,60],[90,84],[102,100]],false),'#efe6dc',2,.6);
a.soft(56,56,10,8,'#4a4340',.6);a.eye(56,56,4,'#6a4320');a.line('M47 51q9-7 19-1M49 63q8 4 14 0','#3c3532',1.600,.75);
list.push({id:'elephant',label:'African elephant',finish:'vinyl',w:286,h:226,svg:a.out()});
}
{ // ---- giraffe: checked: neck as long as the legs, back sloping down to the rump, close-set angular patches with cream lines between that shrink toward head and knees, two furred horns, short brush mane, plain lower legs. Not a deer with spots: patches nearly touch
const a=A(168,316),C=['#fff3d6','#f0d8a6','#b98e54'],P='#a45f28';
const net=(s,sz)=>{for(const[c,k]of[['#6e3a14',1],[P,.86]]){let d='';kitSeed(3);for(let r=0;r<40;r++)for(let i=-1;i<16;i++){const x=6+(i+(r%2)*.5)*sz*1.05,y=30+r*sz*.92;if(!inPoly(s.poly,x,y)&&!inPoly(s.poly,x+sz*.4,y)&&!inPoly(s.poly,x-sz*.4,y))continue;const q=[];for(let j=0;j<6;j++){const g=j/6*6.283+.5,u=sz*.47*k*R(.86,1.12);q.push(`${n(x+Math.cos(g)*u)} ${n(y+Math.sin(g)*u)}`)}d+='M'+q.join('L')+'Z'}a.p(d,c)}};let sd=0;function kitSeed(){require('../../tools/draw.js').reseed(21)}
const z=a.quad({x:66,base:309,h:134,len:.7,depth:.42,leg:.078,rump:.88,sag:.0,neck:[78,1.22],neckW:[.5,.19],head:[24,.29],type:'deer',walk:.6,col:C,legCol:['#fbe9c4','#e4c68e','#a87c46'],footCol:'#4a3524',
 marks(p,s,at,pts){if(p==='body'){net({poly:s.poly.filter(q=>1)},15)}if(p==='leg'){let d='';for(let i=1;i<4;i++){const q=pts[i];d+=`M${n(q[0]-5)} ${n(q[1]-5)}l9 -2l2 9l-8 3z`}a.p(d,P)}if(p==='head'){a.soft(...at(.4,.2),10,5,'#b07a40',.7);a.soft(...at(1,-.02),9,8,'#8a6a4c',.7)}},behindHead(at){a.limb([[...at(.12,.2),5],[...at(.02,.66),4.500]],'#8a5a30');a.e(...at(.02,.68),3.500,3.500,'#2e1c12')}});
const b=z.body;a.clip(b,()=>{for(const[w,o]of[[34,.1],[22,.1],[12,.12]])a.line(b,'#6b4218',w,o,`transform="translate(${-w*.36} ${-w*.3})"`)});
// mane
const[px,py]=z.poll,[wx,wy]=z.withers;const mn=S([[px+2,py],[px+9,py+4],[px+17,py+50],[wx-16,wy-60],[wx-2,wy-18],[wx+2,wy-4],[wx-10,wy-20],[wx-24,wy-62],[px+10,py+52]]);a.p(furry(mn,4,2.500,.4),'#8a4a1c');
a.limb([[...z.at(.2,.22),5.500],[...z.at(.13,.72),5]],'#c08a4c');a.e(...z.at(.13,.74),4,4,'#2e1c12');
const e=S([z.at(.02,.12),z.at(-.2,.3),[...z.at(-.42,.28),1],z.at(-.24,.08),z.at(-.04,-.02)]);a.form(e,['#fff0d0','#d9b27a','#8a5a30'],{k:.3});
a.eye(...z.at(.38,.09),3,'#3a2214');a.line(S([z.at(.3,.2),z.at(.4,.22),z.at(.48,.14)],false),'#5c3a1c',1.500,.8);a.e(...z.at(.93,.03),1.500,1,'#3a2418');a.line(S([z.at(.99,-.08),z.at(.84,-.08)],false),'#6b4a30',1.300,.8);
const[tx,ty]=z.tail;a.line(S([[tx-2,ty+2],[tx+5,ty+22],[tx+2,ty+50]],false),'#c99a5c',4);a.p(furry(S([[tx-1,ty+46],[tx+5,ty+46],[tx+6,ty+68],[tx+1,ty+80],[tx-3,ty+64]]),4,2,.7),'#2e1c12');
list.push({id:'giraffe',label:'Giraffe',finish:'vinyl',w:168,h:316,svg:a.out()});
}
{ // ---- plains zebra, taken from the example and fitted to 246 x 196
const a=A(250,200),D='#2a2422';
a.raw('<g transform="scale(.984 .98)">');
const z=a.quad({x:86,base:192,h:128,len:1.15,depth:.46,neck:[50,.5],neckW:[.46,.27],head:[42,.42],type:'horse',col:['#fffdf6','#efe8da','#b9ad9b'],
 behindHead(at){const e=S([at(.02,.18),[...at(-.1,.52),1],at(.16,.3)]);a.p(e,D)},
 marks(part,s,at,pts){const st=(...q)=>a.limb(q,D);
  if(part==='body'){for(let i=0;i<7;i++){const x=76+i*13;st([x+3,60,1],[x+5,84,6.500],[x+2,112,6],[x-3,136,1])}
   for(let i=0;i<4;i++)st([183+i*2,112-i*9,1],[204,103-i*9.500,6],[236,107-i*10,3]);
   for(let i=0;i<3;i++)st([34+i*7,28+i*6,1],[44+i*7,36+i*9,5.500],[43+i*6,52+i*10,1])}
  if(part==='leg'){const p=pts[3],q=pts[4]||p;st([p[0]-p[2]*.6,p[1]+1,2.5],[(p[0]+q[0])/2+p[2]*.6,(p[1]+q[1])/2-1,1.5])}
  if(part==='head'){a.soft(...at(1,-.04),13,11,'#1d1716',1);for(let i=0;i<3;i++)st([...at(.12+i*.13,.24),1],[...at(.2+i*.12,.02),3],[...at(.1+i*.12,-.24),1])}}});
const m=S([[29,20],[38,14],[52,18],[66,32],[80,50],[88,64],[74,56],[60,42],[46,30],[36,26]]);a.p(furry(m,6,3,.2),'#f4ecdc');a.clip(m,()=>{for(let i=0;i<3;i++)a.limb([[34+i*12,8+i*10,5],[44+i*10,34+i*8,5]],D)});
const ear=S([z.at(.02,.2),z.at(-.1,.42),[...z.at(-.02,.62),1],z.at(.12,.46),z.at(.16,.26)]);a.p(ear,'#f7f0e2').line(ear,D,1.300);
a.eye(...z.eye,3.300,'#3a2417');a.e(...z.at(.94,.02),1.500,1,'#0d0a09');
const[tx,ty]=z.tail;a.limb([[tx-3,ty,6],[tx+5,ty+18,4],[tx+3,ty+42,4]],'#d9cfbd');a.p(furry(S([[tx,ty+36],[tx+7,ty+36],[tx+8,ty+58],[tx+3,ty+70],[tx-2,ty+56]]),4,3,.8),D);
a.raw('</g>');
list.push({id:'zebra',label:'Plains zebra',finish:'vinyl',w:246,h:196,svg:a.out()});
}
{ // ---- male lion lying: checked: full mane gold round the face to dark brown at the chest, broad square muzzle, pale chin, amber eyes with round pupils, forepaws stretched forward, lean hindquarter, tufted tail. Not a sunflower: mane falls longer below the jaw
const a=A(266,176),L=['#f2c684','#cf934c','#754720'];
a.form(a.limb([[222,140,11],[246,146,9],[257,124,8],[248,100,7],[254,84,6]]),L,{k:.4});a.form(furry(S([[248,90],[244,72],[250,54],[258,48,1],[262,66],[262,84]]),4,3,.6),['#8a5a34','#54301a','#28140a'],{k:.3});
const b=S([[96,72],[132,58],[168,58],[204,66],[230,86],[242,114],[240,146],[222,162],[170,166],[110,166],[84,150]]);
a.form(b,L,{k:.34,marks(){a.fur(b,34,flow([[140,70,10],[230,120,80],[140,150,10]]),9,'#8a5626',1.100,.5,{gap:9});a.line('M150 74q10 20 4 44M166 70q10 22 6 40','#8a5626',2,.25)}});
const h=S([[166,104],[190,86],[218,92],[236,116],[234,146],[214,162],[182,164],[160,152],[156,128]]);a.clip(b,()=>a.soft(164,128,18,34,'#5c3414',.5));a.form(h,L,{k:.3});
a.form([[146,154],[170,148],[200,150],[210,160],[204,169],[160,170],[142,165]],L,{k:.3});a.line('M147 168v-5M156 169v-6','#5c3414',1.800,.7);
// forelegs
a.form([[60,132],[92,136],[104,150],[96,160],[60,162],[32,163],[22,156],[30,148],[44,144]],['#d9a663','#b27a3a','#5f3916'],{k:.3});
a.form([[72,140],[112,132],[132,146],[126,162],[94,169],[52,171],[22,171],[10,163],[14,153],[34,150],[56,150]],L,{k:.3});a.line('M16 170v-6M25 171v-7M35 171v-6','#5c3414',2,.7);
// mane, three tones
const m=S([[72,8],[98,8],[120,20],[134,42],[138,70],[134,98],[126,124],[108,146],[86,154],[62,148],[40,134],[22,112],[12,84],[12,56],[24,30],[46,14]]);
a.form(furry(m,8,6,.4),['#a8602a','#7c4019','#381a0a'],{k:.24,marks(){const f=(x,y)=>Math.atan2(y-58,x-68)*57.3;a.fur(m,70,f,20,'#381a0a',1.800,.6,{gap:7,jit:14});a.fur(m,44,f,18,'#cf8038',1.800,.7,{gap:9,jit:14})}});
const m2=S([[70,20],[92,22],[108,36],[114,58],[110,82],[98,102],[78,112],[56,108],[36,96],[25,74],[26,48],[42,28]]);a.form(furry(m2,7,6,.4),['#f4bd62','#d38d34','#8a4f1a'],{k:.16,marks(){a.fur(m2,44,(x,y)=>Math.atan2(y-60,x-68)*57.3,13,'#9a5a20',1.500,.7,{gap:7,jit:14})}});
for(const g of[-1,1])a.form(furry(S([[68+g*24,40],[68+g*26,24],[68+g*36,18],[68+g*44,26],[68+g*42,40],[68+g*33,46]]),4,2,.4),['#e8b46a','#a86c30','#5c3414'],{k:.3});
// face
const f=S([[68,30],[84,33],[95,44],[98,60],[93,74],[88,88],[80,99],[68,103],[56,99],[48,88],[43,74],[38,60],[41,44],[52,33]]);a.form(f,['#f8d79c','#dca35a','#8f5a28'],{k:.24,marks(){a.p([[60,30],[76,30],[80,58],[78,78],[58,78],[56,58]],'#f6d49a','opacity=".7"');a.line('M58 40l-3 14M78 40l3 14M68 34v10','#8f5a28',1.800,.45)}});
a.form([[68,88],[78,86],[82,96],[76,106],[68,109],[60,106],[54,96],[58,86]],['#fffaf0','#f0e2c8','#b59a72'],{k:.3});
for(const g of[-1,1]){a.form([[68,74],[68+g*10,71],[68+g*20,77],[68+g*20,88],[68+g*11,94],[68,89]],['#fff9ec','#f3e3c6','#b8996c'],{k:.3});let d='';for(let i=0;i<6;i++)d+=`M${68+g*(8+i%3*4)} ${79+(i/3|0)*5}h.1`;a.line(d,'#6b4522',1.700,.8);const x=68+g*17;a.soft(x,56,11,8,'#8f5a28',.5);a.eye(x,56,4.600,'#dd9a26');a.line(`M${x-g*8} 60q${g*5} -9 ${g*15} -7`,'#3c2010',2,.85)}
a.form([[57,68],[68,65],[79,68],[76,75],[68,80],[60,75]],['#a5695c','#6b3a32','#3a1a16'],{k:.3});a.line('M68 79v9','#4a2a20',1.800,.9);
list.push({id:'lion',label:'Lion',finish:'vinyl',w:266,h:176,svg:a.out()});
}
{ // ---- meerkat on guard: checked: slim upright body, wedge head with dark eye patches and small low black ears, long-clawed forepaws folded on the belly, reddish belly skin, tail as a third leg. Not a rat: eye patches, upright prop pose
const a=A(108,206),F=['#f0d6a4','#c79f68','#74532e'];
a.form(a.limb([[66,164,15],[84,180,11],[95,194,8],[102,200,4]]),F,{k:.4});
for(const g of[-1,1])a.form([[54+g*4,150],[54+g*22,150],[54+g*26,172],[54+g*18,188],[54+g*22,198],[54+g*8,201],[54+g*2,196],[54+g*6,180]],F,{k:.3});
const b=S([[42,58],[66,58],[74,76],[80,102],[84,132],[80,160],[68,176],[54,179],[40,176],[28,160],[24,132],[28,102],[34,76]]);
a.form(furry(b,7,2.200,.6),F,{k:.34,marks(){a.soft(54,130,19,44,'#f7e3c0',.95);a.soft(54,150,12,20,'#d99a78',.5);a.fur(b,38,flow([[34,100,100],[74,100,80],[54,160,90]]),9,'#8a6538',1.100,.55,{gap:8})}});
for(const g of[-1,1]){a.form(furry(S([[54+g*18,72],[54+g*27,86],[54+g*29,106],[54+g*20,120],[54+g*4,124],[54+g*2,116],[54+g*13,108],[54+g*14,92]]),7,1.500,.5),F,{k:.28});a.form([[54+g*10,113],[54+g*2,114],[54+g*1,126],[54+g*7,130],[54+g*13,124]],['#e8c890','#b98f56','#6b4a26'],{k:.3});a.line(`M${54+g*3} 127v8M${54+g*6.500} 129v8M${54+g*10} 127v7`,'#3c2a18',2)}
let d='';for(const g of[-1,1])for(let i=0;i<3;i++)d+=`M${54+g*(7+i*5)} 200v5`;a.line(d,'#3c2a18',2.200);
// head
for(const g of[-1,1])a.form([[54+g*20,36],[54+g*25,27],[54+g*32,28],[54+g*33,38],[54+g*27,45],[54+g*21,43]],['#6a5140','#33251c','#140d09'],{k:.3});
const h=S([[54,6],[70,9],[80,22],[82,38],[76,50],[67,60],[60,68],[54,70],[48,68],[41,60],[32,50],[26,38],[28,22],[38,9]]);a.form(furry(h,6,1.600,.4),['#f6e0b4','#d4b07a','#80602f'],{k:.26,marks(){a.fur(h,20,flow([[54,12,-90],[30,40,170],[80,40,10]]),7,'#8a6538',1.100,.55,{gap:7})}});
for(const g of[-1,1]){a.p([[54+g*7,30],[54+g*16,26],[54+g*24,33],[54+g*23,43],[54+g*13,45],[54+g*7,39]],'#33251c');a.eye(54+g*14.500,36,4.300,'#b9812e')}
a.form([[54,40],[61,46],[63,58],[59,66],[54,69],[49,66],[45,58],[47,46]],['#fff2d6','#ecd3a4','#9c7a48'],{k:.3});a.p([[48,58],[54,55.500],[60,58],[58,63],[54,65.500],[50,63]],'#2a1a14').e(52,58.500,2,1,'#a08a80');a.line('M54 65v3','#4a3020',1.200);
list.push({id:'meerkat',label:'Meerkat',finish:'vinyl',w:108,h:206,svg:a.out()});
}
{ // ---- masked weaver at its nest: checked: hanging ball woven from green and straw grass, entrance spout underneath, tied to a thorny twig, yellow bird with black mask and orange-red eye clinging to the side with wings half open. Not a fruit: strands cross over each other all round
const a=A(168,206);
const N=S([[88,38],[112,42],[136,58],[151,84],[153,112],[142,136],[126,150],[124,168],[122,190],[108,196],[92,194],[84,186],[84,164],[66,150],[50,128],[44,102],[50,74],[66,50]]);
a.form(a.limb([[4,26,9],[50,18,9],[104,22,8],[162,12,6]]),['#c9a57e','#8a6442','#46301c'],{k:.4});for(const[x,y,h]of[[22,20,-12],[62,14,-10],[124,16,-11],[140,20,11],[36,26,11]])a.p([[x-3,y,1],[x+2,y+h,1],[x+4,y,1]],'#8a6442');
a.line('M88 42q-6-14 2-26M96 42q2-16-2-24M104 44q8-14 2-24M92 16q8 8 12 6M86 20q10 8 20 2','#a88a3e',3.500).line('M88 42q-6-14 2-26M104 44q8-14 2-24','#d8c070',1.300);
a.form(furry(N,6,2.500,.5),['#ecd58c','#b8984c','#5c4620'],{k:.34,marks(){for(const[c,w,k,s]of[['#6b5426',2.600,46,1],['#8aa04a',2.200,30,2],['#f3e2a4',1.800,46,3]]){let d='';for(let i=0;i<k;i++){const x=R(44,146),y=R(38,190),g=(i%2?1:-1)*R(.35,.9)+(y>150?1.4:0),l=R(22,40),u=Math.cos(g)*l,v=Math.sin(g)*l;d+=`M${n(x-u/2)} ${n(y-v/2)}q${n(u/2-v*.18)} ${n(v/2+u*.22)} ${n(u)} ${n(v)}`}a.line(d,c,w,.7)}}});
a.e(104,190,16,6.500,'#33240f');a.line('M84 162q20 10 40 0M85 168q20 10 38 0','#6b5426',2.200,.7);
let q='';for(const[x,y,u,v]of[[150,84,9,-6],[152,112,10,3],[134,150,8,7],[118,44,8,-9],[48,128,-9,6]])q+=`M${x-u} ${y-v}l${u*1.9} ${v*1.9}`;a.line(q,'#b8984c',3);
// bird on the left side
const Y=['#fff08a','#f2c322','#a0700c'];
a.p([[56,142],[66,146],[64,176],[52,184,1],[50,162]],'#a0842c');a.line('M58 146l-2 32M62 148v24','#5c4a14',1.300,.8);
a.line('M56 112l16-6M58 128l16-2','#7a4a34',4).line('M70 104l6-3M70 107l7 2M72 124l6-3M72 127l6 2','#7a4a34',2.200);
const b=S([[30,66],[44,62],[57,70],[62,86],[68,106],[68,130],[60,148],[48,150],[36,138],[27,118],[24,98],[24,80]]);a.form(furry(b,6,1.500,.6),Y,{k:.32});
const w=S([[48,92],[62,92],[72,108],[73,130],[66,156,1],[56,144],[48,126],[44,106]]);a.form(w,['#c9b24a','#77662a','#352c10'],{k:.2,marks(){a.line('M52 104q8 18 12 46M58 100q8 18 9 44M64 100q6 14 5 34','#f7e48a',1.800,.8);a.line('M47 102q12 6 24 0','#f7e48a',2.500,.8)}});
const h=S([[22,78],[24,64],[34,54],[48,54],[58,62],[60,76],[54,88],[40,94],[28,90]]);a.form(h,Y,{k:.3,marks(){a.p(furry(S([[14,56],[34,58],[46,62],[50,74],[46,88],[34,96],[16,92]]),4,1.500,.4),'#1d1a18')}});
a.form([[28,68],[16,72],[5,81,1],[18,83],[30,82]],['#5b5652','#2a2624','#0c0a09'],{k:.3});a.line('M8 80l20-4','#0c0a09',1.200);a.e(40,72,4.600,4.600,'#e2562a');a.eye(40,72,3,null);
list.push({id:'weaver-nest',label:'Weaver bird and its nest',finish:'glitter',w:168,h:206,svg:a.out()});
}
module.exports=list;
