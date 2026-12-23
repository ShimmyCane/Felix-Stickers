// Moon walk, sticker set, part b: six stickers (Saturn, moon rock, telescope, capsule, comet, Mars rover).
// Look: node tools/build_set.js moon-walk look b <folder> [stickerId]
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- Saturn. Five things: a slightly flattened butter-gold globe, soft cloud bands that curve with it, very wide flat rings tilted toward us, the dark Cassini gap, rings that pass behind above and in front below, each casting a shadow on the other.
  // Could be mistaken for a ball in a hoop: the broad banded rings with the gap prevent it
  const a=A(258,144);a.raw('<g transform="translate(129 72) rotate(-11)">');const T=.24;
  const half=(r1,r0,f)=>`M${-r1} 0A${r1} ${n(r1*T)} 0 0 ${f?0:1} ${r1} 0L${r0} 0A${r0} ${n(r0*T)} 0 0 ${f?1:0} ${-r0} 0Z`;
  const RG=[[121,107,['#a98a5c','#e9d6ae','#b0905f']],[103,80,['#c9a062','#fff0c9','#d1a866']],[80,68,['#7d6a52','#b7a07c','#857055']]];
  const rings=f=>{a.p(half(121,68,f),'#4a3a28');for(const[r1,r0,c]of RG){a.p(half(r1,r0,f),a.lg(-r1,0,r1,0,[c[0],0],[c[1],.3],[c[1],.6],[c[2],1]))}
   for(const[r,c,o]of[[117,'#8a6c42',.5],[112,'#fff4d8',.6],[100,'#fffdf0',.8],[96,'#c08f4c',.55],[91,'#fff8e2',.7],[86,'#b88545',.5],[76,'#d6c19c',.5]])a.line(`M${-r} 0A${r} ${n(r*T)} 0 0 ${f?0:1} ${r} 0`,c,1.5,o)};
  rings(0);a.clip(half(121,68,0),()=>a.p('M44 -30L96 -30L108 0H56Z','#2b2016','opacity=".5"'));
  const g='M-62 0A62 57 0 0 1 62 0A62 57 0 0 1 -62 0Z';a.p(g,a.rg(-22,-24,92,['#fff4cd',0],['#f3d489',.4],['#cf9a4a',.75],['#7c4d1f',1]));
  a.clip(g,()=>{for(const[y,h,c,o]of[[-50,9,'#c9a05a',.5],[-38,6,'#fffbe6',.6],[-29,8,'#d9a552',.55],[-18,7,'#fff6d6',.65],[-9,6,'#c98f45',.5],[14,7,'#fff2c8',.5],[26,8,'#c0823a',.5],[38,6,'#f9dfa2',.5],[47,9,'#a66a2c',.5]]){const b=16*(1+y/110);a.p(`M-70 ${y}Q0 ${n(y+b)} 70 ${y}V${y+h}Q0 ${n(y+h+b)} -70 ${y+h}Z`,c,`opacity="${o}"`)}
   let d='';for(let i=0;i<16;i++){const y=R(-46,44),x=R(-54,20);d+=`M${n(x)} ${n(y+9)}q${n(R(8,18))} 4 ${n(R(20,40))} 1`}a.line(d,'#8f5c26',1.1,.35);
   a.p('M-70 -4Q0 26 70 -4V6Q0 38 -70 6Z','#4a2c10','opacity=".45"').soft(42,24,34,46,'#4a2810',.55).soft(-26,-28,22,14,'#ffffff',.65)});
  rings(1);let e='';for(let i=0;i<34;i++){const t=R(.12,3),r=R(82,102);e+=`M${n(-r*Math.cos(t))} ${n(r*T*Math.sin(t))}h.1`}a.line(e,'#ffffff',1.8,.9);
  a.raw('</g>');
  list.push({id:'saturn',label:'Planet Saturn',finish:'glitter',w:258,h:144,svg:a.out()});
}

{ // ---- Moon rock. Five things: angular faces with sharp edges, tiny pits round the rim of each crater, a few sparkle flecks of glass, one white vein running across, a dark shadow on the lower right face. Could be mistaken for a grey potato: the sharp corners and flat faces prevent that.
const a=A(134,104);
const rk=S([[28,20,1],[50,8,1],[74,7],[98,10,1],[116,22,1],[126,40],[127,58,1],[120,80,1],[104,94,1],[80,98],[58,100,1],[34,96,1],[14,82,1],[7,62],[10,38,1]]);
const pits=[[40,40],[62,30],[96,36],[112,58],[100,76],[70,70],[46,66],[30,56],[84,50],[58,84],[104,88],[26,72],[78,60]];
a.form(rk,['#d6d6d0','#8f8f8a','#4a4a4d'],{k:.26,marks(){
 a.soft(40,26,30,14,'#ffffff',.5,-20);
 a.p(S([[60,30,1],[98,22,1],[122,40],[100,40],[72,44]]),'#b7b7b1','opacity=".55"');
 pits.forEach(([x,y],i)=>{const r=1.8+(i%3)*.4;a.e(x,y,r*1.2,r*.8,'#3b3b3e',0,.85).e(x+.5,y+.9,r*.9,r*.5,'#e7e7e1',0,.55)});
 for(let i=0;i<7;i++){const x=R(20,112),y=R(18,88);if(inPoly(rk.poly,x,y))a.e(x,y,1.1,1.1,'#ffffff',0,.95)}
 a.line('M30 40Q50 52 46 66T68 90','#f7f7f2',2.2,.9).line('M46 66Q52 80 60 88','#ffffff',1,.7);
 // faces meet in creases; a shadow chip and fine pits along the lower right
 a.line('M22 34L58 52L104 46M58 52L70 92M58 52L30 84','#3d3d40',1,.3).line('M24 36L58 54L104 47','#f2f2ee',.9,.4);
 a.p(S([[96,70,1],[118,66],[124,78],[110,92,1],[90,86]]),'#2f2f32','opacity=".4"');
 for(let i=0;i<10;i++){const x=R(20,118),y=R(16,92);if(inPoly(rk.poly,x,y))a.e(x,y,.7+R(0,.6),.5+R(0,.4),'#2e2e31',0,.8)}
}});
list.push({id:'moon-rock',label:'Moon rock',finish:'paper',w:134,h:104,svg:a.out()});
}
{ // ---- refracting telescope on a wooden tripod, pointing up and left. Five things: a long white tube, wider brass dew cap with a blue lens at the high end, brass focuser with a side knob and a bent eyepiece at the low end, a small finder scope on two brackets, three-legged wooden stand with a brass spreader.
  // Could be mistaken for a cannon: the finder, thin legs and bent eyepiece prevent it
  const a=A(210,240),BR=h=>a.lg(0,-h,0,h,['#fff0b4',0],['#f0c75c',.28],['#b97f22',.7],['#6b420d',1]),WH=h=>a.lg(0,-h,0,h,['#ffffff',0],['#eef2f5',.35],['#b3bfcb',.72],['#6c7a8b',1]);
  const leg=(x0,y0,x1,y1,c)=>{a.p(S([[x0-6,y0,1],[x0+6,y0,1],[x1+4,y1,1],[x1-4,y1,1]]),a.lg(x0-6,0,x0+7,0,...c)).line(`M${x0-1} ${y0+8}L${x1-1} ${y1-6}`,'#f8d5a0',1.5,.7);a.p(`M${x1-6} ${y1-7}H${x1+6}L${x1+4} ${y1+4}H${x1-4}Z`,'#5a3a14')};
  const WD=['#e3a866','#7d4a1e'];
  leg(108,134,122,226,['#8a5526','#4e2c10']);a.line('M72 184L118 192L160 182','#6b420d',5).line('M72 183L118 191L160 181','#f0c75c',2.4);
  leg(98,134,32,228,WD);leg(114,134,188,228,WD);a.e(118,191,6,4.500,'#c9942f');
  a.p('M88 128H124L120 144H92Z',a.lg(88,0,124,0,'#f6d06a','#7d5012')).p('M98 100H114V130H98Z',a.lg(98,0,114,0,['#fff0b4',0],['#c9942f',.5],['#6b420d',1]));
  a.raw('<g transform="translate(100 88) rotate(41)">');
  // finder scope above the tube
  a.line('M-32 -36V-16M10 -36V-16','#8a5f1a',6).line('M-33 -36V-16M9 -36V-16','#f0c75c',2.4);
  a.raw('<g transform="translate(0 -38)">');a.p('M-48 -7H26V7H-48Z',WH(7)).p('M-58 -9H-44V9H-58Z',BR(9)).p('M22 -5H36V5H22Z','#2b3138').e(-58,0,3,9,'#2f5f8f');a.raw('</g>');
  // main tube
  a.p('M52 -9H84V9H52Z',BR(9)).p('M80 -11H88V11H80Z',BR(11));
  a.p('M-64 -18H44L54 -12V12L44 18H-64Z',WH(18)).line('M-60 -9H42','#ffffff',3,.9);
  a.p('M-36 -20H-28V20H-36ZM6 -20H16V20H6Z',BR(20)).p('M40 -18.500H48L55 -12V12L48 18.5H40Z',BR(18));
  a.p('M-94 -23H-62V23H-94Z',BR(23)).line('M-68 -23V23M-73 -23V23','#6b420d',1.5,.6);
  a.e(-94,0,8,23,a.lg(0,-23,0,23,'#fff0b4','#6b420d')).e(-94,0,5.800,18.5,a.lg(0,-18,0,18,['#a9dcf2',0],['#3b7fb4',.45],['#122f52',1])).e(-95.500,-8,1.8,5.500,'#ffffff',8,.9);
  // focus knob, bent eyepiece
  a.line('M66 9V18','#6b420d',5).e(66,19,8,4.500,BR(20)).line('M60 19h12','#fff0b4',1.4,.8);
  a.p('M86 -9L100 -12L104 2L88 9Z','#59636e').p('M94 -14L100 -34L114 -30L106 -6Z',a.lg(94,0,114,0,['#59636e',0],['#2b3138',.5],['#12161b',1])).line('M98 -28L111 -24M97 -22L109 -18','#8b96a2',1.5,.8);
  a.raw('</g>');
  list.push({id:'telescope',label:'Refracting telescope',finish:'vinyl',w:210,h:240,svg:a.out()});
}

{ // ---- returning space capsule under three parachutes. Five things: three big striped domes crowded together, scalloped hems, many cords running to one point, a blunt truncated cone with small windows and a hatch, a dark rounded heat shield with scorch marks licking up the sides.
  // Could be mistaken for a bell or a hot-air balloon: three canopies and the scorched cone prevent it
  const a=A(192,240),AP=[96,140];
  const hem=(cx,y,w,h)=>{const N=8,P=[];for(let i=0;i<=N;i++)P.push([cx-w*Math.cos(Math.PI*i/N),y+h-5*Math.sin(Math.PI*i/N)+2]);return P};
  const C=[[44,24,37,54],[148,24,37,54],[96,7,48,66]];
  let far='',near='';for(const[cx,y,w,h]of C){hem(cx,y,w,h).forEach((q,i)=>{if(i%2==0)far+=`M${n(q[0])} ${n(q[1])}L${AP[0]} ${AP[1]}`})}
  a.line(far,'#8b8272',2.6).line(far,'#f1ead9',1.1);
  for(const[cx,y,w,h]of C){const H=hem(cx,y,w,h),N=8;
   // dark inside, then the gores from the crown to the hem
   a.e(cx,y+h-1,w*.97,7,'#7a2f10');
   for(let i=0;i<N;i++){const p=H[i],q=H[i+1],k=v=>`${n(cx+(v[0]-cx)*1.06)} ${n(y+h*.16)}`,m=[(p[0]+q[0])/2,(p[1]+q[1])/2+6],t=i/(N-1),o=i%2==0;
    a.p(`M${cx} ${y}C${n(cx+(p[0]-cx)*.55)} ${y} ${k(p)} ${n(p[0])} ${n(p[1])}Q${n(m[0])} ${n(m[1])} ${n(q[0])} ${n(q[1])}C${k(q)} ${n(cx+(q[0]-cx)*.55)} ${y} ${cx} ${y}Z`,a.lg(cx-w,y,cx+w,y+h,...(o?[['#ffab5c',0],['#f0761f',.45],['#a8420f',1]]:[['#ffffff',0],['#f6efe2',.45],['#b3a892',1]])));
    a.line(`M${n(p[0])} ${n(p[1])}Q${n(m[0])} ${n(m[1])} ${n(q[0])} ${n(q[1])}`,o?'#7f310b':'#8f8570',1.5,.7)}
   a.soft(cx-w*.35,y+h*.3,w*.35,h*.22,'#ffffff',.6,-25).soft(cx+w*.5,y+h*.65,w*.35,h*.4,'#5e2408',.4);a.e(cx,y+3,5,2.6,'#6b2a0c')}
  // capsule
  const o=S([[76,140,1],[116,140,1],[124,150],[162,212,1],[158,222],[130,232],[96,235],[62,232],[34,222],[30,212,1],[68,150]]);
  a.p(o,a.lg(30,0,162,0,['#c3cad2',0],['#ffffff',.25],['#d6dce3',.52],['#8793a1',.85],['#5c6776',1]));
  a.clip(o,()=>{a.p('M20 208Q96 226 172 208V240H20Z',a.lg(30,0,162,0,['#5a3d2a',0],['#8a6446',.28],['#4a2f1f',.6],['#1f130c',1]));
   let d='M20 214';for(let x=26;x<=168;x+=9)d+=`Q${x-6} ${n(R(196,206))} ${x-3} ${n(R(168,196))}Q${x} ${n(R(196,206))} ${x+3} 214`;a.p(d+'Z','#4a3324','opacity=".55"');
   for(let i=0;i<9;i++)a.soft(34+i*15.500,206,7,R(16,34),'#3a2415',.45);
   a.line('M68 152Q96 158 124 152M52 178Q96 188 140 178','#5c6776',1.6,.7).line('M80 156L64 214M112 156L128 214','#5c6776',1.4,.55);
   a.line('M30 211Q96 229 162 211','#e8c79a',1.8,.6);let h='';for(let i=0;i<40;i++)h+=`M${n(R(34,158))} ${n(R(222,234))}h${n(R(2,6))}`;a.line(h,'#c08a5c',1.4,.5)});
  // hatch with its window, side windows, docking ring
  a.p('M84 164Q96 161 108 164L112 192Q96 197 80 192Z',a.lg(80,162,112,196,'#ffffff','#a3aebb')).line('M84 164Q96 161 108 164L112 192Q96 197 80 192Z','#5c6776',1.8,.8);
  a.p('M89 169Q96 167 103 169L105 181Q96 184 87 181Z',a.lg(88,168,104,183,['#a9dcf2',0],['#2f6b94',.5],['#0f2338',1])).p('M91 171L96 170L93 179L90 180Z','#ffffff','opacity=".85"');
  for(const f of[-1,1])a.p(`M${96+f*28} 168L${96+f*36} 169L${96+f*41} 181L${96+f*31} 180Z`,'#17304a').line(`M${96+f*28} 168L${96+f*36} 169L${96+f*41} 181L${96+f*31} 180Z`,'#eef2f5',1.6,.9);
  a.p('M80 132H112L117 143Q96 149 75 143Z',a.lg(75,0,117,0,['#8b96a2',0],['#f3f5f7',.3],['#6a7683',.7],['#39424c',1]));a.e(96,133,16,4,'#48525d').e(96,132,8,3,'#c9d0d7');
  list.push({id:'space-capsule',label:'Returning space capsule',finish:'vinyl',w:192,h:240,svg:a.out()});
}

{ // ---- comet. Five things: a small lumpy ice core, a round glowing head brightest at the front, a broad creamy dust tail that curves away, a narrow straight blue gas tail, both streaming from the head and fading.
  // Could be mistaken for a shooting star or a bird: two different tails and the round glow prevent it
  const a=A(250,124);
  const dust=S([[34,44,1],[70,40],[120,38],[176,44],[242,64,1],[222,70,1],[244,84,1],[214,84,1],[234,102,1],[198,97,1],[206,116,1],[150,109],[96,106],[40,108,1]]);
  a.p(dust,a.lg(40,0,240,0,['#fffdf2',0],['#ffeebc',.35],['#f8c877',.72],['#e09a4a',1]));
  a.clip(dust,()=>{let d='',e='';for(let i=0;i<34;i++){const t=R(-1,1),x=R(50,130),l=R(40,110),y=74+t*24+(x-40)*.1*t,g=t*l*.12+l*.06;(i%2?d+=`M${n(x)} ${n(y)}q${n(l*.5)} ${n(g*.3)} ${n(l)} ${n(g+6)}`:e+=`M${n(x)} ${n(y)}q${n(l*.5)} ${n(g*.3)} ${n(l)} ${n(g+6)}`)}a.line(d,'#ffffff',2.4,.65).line(e,'#d98c3c',1.6,.4);a.soft(150,104,90,12,'#c9762c',.35)});
  const gas=S([[30,36,1],[84,28],[150,18],[244,5,1],[228,16,1],[242,26,1],[216,30,1],[224,41,1],[150,48],[90,60],[44,78,1]]);
  a.p(gas,a.lg(40,0,240,0,['#f2fdff',0],['#a8e4fb',.3],['#4fa6e8',.7],['#2a62bd',1]));
  a.clip(gas,()=>{let d='',e='';for(let i=0;i<20;i++){const x=R(50,130),l=R(50,110),y=62-(x-30)*.16+R(-13,11);(i%2?d+=`M${n(x)} ${n(y)}l${n(l)} ${n(-l*.16)}`:e+=`M${n(x)} ${n(y)}l${n(l)} ${n(-l*.16)}`)}a.line(d,'#ffffff',2,.75).line(e,'#1f56b0',1.5,.4)});
  // glowing head
  a.e(48,70,42,42,a.rg(42,70,42,['#ffffff',0],['#e9fbff',.45],['#a5e2f7',.78],['#5cb3e4',1]));a.soft(38,62,30,30,'#ffffff',.95).soft(92,74,46,30,'#fffbe8',.85);
  // ice core
  const c=S([[28,64],[34,54],[45,52],[56,55],[63,64],[62,76],[55,86],[43,88],[32,83],[27,74]]);a.form(c,['#ffffff','#b9d6e4','#54788f'],{k:.3,marks(){for(const[x,y,r]of[[40,64,4],[52,70,5],[42,78,3.4],[54,60,2.4]])a.e(x,y,r,r*.8,'#6d92a8').e(x+.8,y+1,r*.7,r*.5,'#cfe6f0');a.line('M30 72Q40 68 46 73','#7d9fb3',1.4,.7)}});a.line(c,'#4f7892',1.6,.6);
  // sparkles inside the tails
  for(const[x,y,r]of[[112,82,5],[152,66,4],[178,88,5],[138,34,4.500],[190,24,4],[206,74,3.5]])a.p(`M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z`,'#ffffff');
  list.push({id:'comet',label:'Comet',finish:'glitter',w:250,h:124,svg:a.out()});
}

{ // ---- Mars rover, side view facing left. Five things: six ribbed metal wheels, three each side, a jointed rocker arm linking the wheels of one side, a boxy white body with a flat top deck, a tall mast with a square camera head, a folded robot arm with a round tool turret in front, a finned power unit at the back.
  // Could be mistaken for a truck or a toy robot: rocker arms, mast and turret prevent it; the camera has lenses, not eyes
  const a=A(250,182),AL=['#f6f8fa','#b9c2cc','#5f6a77'];
  const wh=(x,y,far)=>{const r=25;a.e(x,y,r,r,far?'#4b525b':a.lg(x-r,y-r,x+r,y+r,['#e3e7ec',0],['#8e98a4',.5],['#434b55',1]));let d='';for(let i=0;i<22;i++){const g=i*.2856;d+=`M${n(x+Math.cos(g)*r*.8)} ${n(y+Math.sin(g)*r*.8)}L${n(x+Math.cos(g+.07)*r)} ${n(y+Math.sin(g+.07)*r)}`}a.line(d,far?'#767e88':'#f6f8fa',1.8,.85);
   a.e(x,y,r*.76,r*.76,far?'#2d3238':'#30363e');for(let i=0;i<6;i++){const g=i*1.0472+.3,c=Math.cos(g),s=Math.sin(g);a.line(`M${n(x+c*5)} ${n(y+s*5)}Q${n(x+c*12-s*5)} ${n(y+s*12+c*5)} ${n(x+c*19)} ${n(y+s*19)}`,far?'#6d757f':'#d3d9df',3)}a.e(x,y,7,7,far?'#5b636c':a.lg(x-7,y-7,x+7,y+7,AL[0],AL[2])).e(x,y,2.6,2.6,'#2d3238')};
  // far side
  a.line('M62 142L92 112L136 140M92 112L200 110L222 142','#4b525b',5);wh(60,142,1);wh(140,142,1);wh(220,142,1);
  // power unit at the back, with cooling fins
  a.p('M196 74L236 58L243 84L204 102Z',a.lg(196,60,240,100,['#dfe4e9',0],['#8f9aa6',.6],['#4d5762',1])).line('M204 71L211 99M212 68L219 95M220 65L227 92M228 61L235 88','#39424c',2.4,.7).line('M206 70L213 98M214 67L221 94M222 64L229 91','#ffffff',1.1,.8);
  // body and deck
  a.p('M64 80H206L200 116H72Z',a.lg(64,80,206,116,['#ffffff',0],['#dfe4ea',.45],['#8d99a6',1]));a.p('M72 104H203L200 116H72Z',a.lg(0,104,0,116,'#a77b3e','#6d4a1c'));
  a.line('M104 82V104M142 82V104M178 82V104','#8d99a6',1.6,.8);a.p('M110 87H136V99H110Z','#c9d1d9').line('M113 91H133M113 95H133','#717d8a',1.6);a.e(160,93,7,7,'#d5a648').e(160,93,4,4,'#8a6420');for(const x of[70,99,147,173,198])a.e(x,86,1.4,1.4,'#717d8a');
  a.p('M56 72L74 64H214L210 80H60Z',a.lg(56,64,212,80,['#f6f8fa',0],['#c3ccd5',.5],['#7b8794',1])).line('M60 79H209','#5f6a77',1.6,.7).line('M76 66H212','#ffffff',1.6,.9);
  // dish and small aerial on the deck
  a.line('M176 66V52','#5f6a77',4).e(176,48,15,8,a.lg(161,40,191,56,'#ffffff','#8d99a6'),-14).e(175,47,10,4.500,'#a9b4bf',-14);a.line('M198 66V38','#5f6a77',3.4).e(198,37,3,3,'#dfe4e9');
  // mast and camera head
  a.p('M88 32H98V68H86Z',a.lg(86,0,99,0,['#ffffff',0],['#c3ccd5',.5],['#6d7885',1])).line('M87 50H98','#5f6a77',1.6).p('M82 62H103V70H82Z','#8d99a6');
  a.p(S([[62,10,1],[110,7,1],[113,32,1],[64,35,1]]),a.lg(62,8,112,34,['#ffffff',0],['#e1e6eb',.5],['#98a4b0',1])).line('M62 10L110 7L113 32L64 35Z','#5f6a77',1.7,.8);
  a.p('M66 14L86 13L87 30L67 31Z','#2b3138').e(76.500,22,7.5,7.5,a.rg(74,19,9,['#7fb2cf',0],['#1f4a66',.5],['#0b151f',1])).e(74,19,1.8,1.8,'#ffffff');a.p('M92 13L106 12L107 20L93 21Z','#2b3138').e(99.500,16.500,3,3,'#4d86a8').p('M93 24L107 23V29L94 30Z','#59636e');
  // robot arm folded in front, with its turret
  const arm='M74 94L30 84L22 116';a.line(arm,'#5f6a77',9).line(arm,'#dfe4ea',5).line('M74 92L31 82','#ffffff',1.5,.9);for(const[x,y]of[[72,94],[30,84]])a.e(x,y,7,7,a.lg(x-7,y-7,x+7,y+7,AL[0],AL[2])).e(x,y,2.6,2.6,'#3a434d');
  a.e(22,118,13,13,a.rg(18,113,18,['#ffffff',0],['#b3bdc7',.55],['#5f6a77',1]));a.p('M12 114H6V122H12Z','#59636e').p('M17 128H27V138H17Z','#c99536').line('M22 107V112M12 118H17M28 118H33','#3a434d',2.4).e(22,118,4.500,4.5,'#3a434d');
  // near rocker arm and wheels
  const rk='M44 154L96 106L190 112L206 154M96 106L124 154';a.line(rk,'#4d5762',9).line(rk,'#cbd3da',5.500).line('M46 150L95 105L188 110','#ffffff',1.5,.8);
  a.e(96,106,8,8,a.lg(88,98,104,114,AL[0],AL[2])).e(96,106,3,3,'#3a434d');wh(44,152);wh(124,152);wh(206,152);
  list.push({id:'mars-rover',label:'Mars rover',finish:'vinyl',w:250,h:182,svg:a.out()});
}
module.exports=list;
