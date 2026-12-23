// Early morning in a bamboo grove, light filtering from the upper right through mist. Depth comes from five ranks of stems, each darker, thicker and starting lower than the last.
const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200),r=Math.round;
// 1. mist and ranks of stems that run off the top
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,700,['#c3dfa0',0],['#e9f3c9',.45],['#f8f8dc',.75],['#dfeabd',1])}"/>`);a.soft(760,330,380,380,'#fffde8',.95);
const cane=(x,w,base,lean,c,o={})=>{const X=y=>x+lean*(base-y)/base,L=[mix(c[1],c[2],.45),c[1],c[0],c[1]],N=[];const s=S([[X(base)-w/2,base,1],[X(-10)-w*.44,-10,1],[X(-10)+w*.44,-10,1],[X(base)+w/2,base,1]]);a.p(s,a.lg(x-w/2+lean/2,0,x+w/2+lean/2,0,[c[2],0],[c[1],.38],[c[0],.74],[mix(c[0],c[1],.6),1]),o.op?`opacity="${o.op}"`:'');let y=base-R(.3,.9)*o.seg,d='',e='',p='';while(y>-10){const q=X(y),h=w*.5*(.9+.1*y/base);d+=`M${n(q-h-w*.02)} ${n(y)}Q${n(q)} ${n(y+w*.14)} ${n(q+h+w*.02)} ${n(y)}`;e+=`M${n(q-h)} ${n(y-w*.1)}Q${n(q)} ${n(y+w*.04)} ${n(q+h)} ${n(y-w*.1)}`;p+=`M${n(q-h)} ${n(y+w*.12)}Q${n(q)} ${n(y+w*.26)} ${n(q+h)} ${n(y+w*.12)}`;N.push([q,y]);y-=o.seg*R(.92,1.12)}a.line(p,mix(c[0],'#ffffff',.55),n(w*.13),.6).line(d,mix(c[2],'#26391c',.4),n(Math.max(1.200,w*.06)),.75);if(w>19)a.line(e,mix(c[0],'#ffffff',.35),n(Math.max(1,w*.06)),.7);
 if(w>40){let g='';for(let i=0;i<w/5;i++){const u=R(-.42,.42)*w,y0=R(0,base-80);g+=`M${n(X(y0)+u)} ${n(y0)}v${n(R(30,110))}`}a.line(g,mix(c[2],'#26391c',.2),1.300,.35).line(`M${n(X(base)+w*.26)} ${base}L${n(X(0)+w*.23)} 0`,'#f7fbd0',n(w*.07),.5)}return N};
const rank=(m,w0,w1,base,c,seg,skip,op)=>{for(let i=0;i<m;i++){const x=(i+R(.1,.9))*1240/m-20;if(skip&&x>skip[0]&&x<skip[1])continue;cane(x,R(w0,w1),base+R(-10,14),R(-26,26),c,{seg,op})}};
rank(30,7,12,560,['#e3eec2','#d3e4b4','#c6daa8'],70,0,.9);a.soft(660,520,760,90,'#fbfae2',.85);
rank(17,13,19,592,['#d0e3a4','#b6d190','#9fc080'],92,[660,790],.95);a.soft(620,570,760,60,'#f8f8dc',.8);
// 2. ground
a.land([[-20,574],[220,584],[460,572],[720,578],[960,570],[1220,582]],['#eef0bd','#c6d98c','#9dbd66'],{blades:0,bottom:800,mottle:6,horizon:540});
rank(9,22,31,636,['#c3dc86','#94bb62','#6d9950'],118,[500,820]);
a.land([[-20,640],[180,628],[420,644],[640,636],[860,646],[1060,630],[1220,642]],['#d9e49c','#a5c267','#6b9444'],{blades:40,bottom:1215,mottle:12,horizon:540});
// path with set stones
const pth=[[790,588],[720,634],[610,700],[590,760],[660,850],[640,950],[540,1060],[470,1215]];
const pa=a.way(pth,560,400,a.lg(0,610,0,1210,'#efe4bf','#b89e70'),{verge:'#7fa04c',grit:['#8f7850','#f3e8c6'],count:60});
a.clip(pa,()=>{for(let i=0;i<9;i++)a.soft(R(480,760),R(700,1200),R(60,130),R(10,24),i%2?'#fff6d2':'#7d6a45',.45)});
{const c=S(pth,false).poly;for(let y=640,j=0;y<1215;j++){const k=(y-560)/640,p=c.reduce((m,q)=>Math.abs(q[1]-y)<Math.abs(m[1]-y)?q:m),W=400*Math.pow(k,.9)*.25,H=W*.36,X=p[0]+(j%2?1:-1)*W*.34,s=S([0,1,2,3,4,5,6,7].map(i=>{const g=i*.785+R(-.15,.15),u=R(.88,1.08);return[X+Math.cos(g)*W*u,y+Math.sin(g)*H*u]}));a.soft(X+W*.06,y+H*.5,W*1.08,H*.75,'#5a4a2e',.55);a.line(s,'#6f6454',n(H*.42),1,`transform="translate(0 ${n(H*.2)})"`);a.p(s,a.lg(X-W,y-H,X+W,y+H,'#c9c4b2','#e9e4cf','#f6f1da'));let d='';for(let i=0;i<4;i++)d+=`M${n(X+R(-.7,.2)*W)} ${n(y+R(-.6,.6)*H)}q${n(W*.2)} ${n(-H*.1)} ${n(W*.4)} ${n(R(-.1,.1)*H)}`;a.line(d,'#9a917c',n(1+k*1.500),.6);y+=H*2.700+6}}
// 3. fence: short posts and two slanting layers of canes, tied with cord, following each side of the path
{const c=S(pth,false).poly;for(const sd of[-1,1]){const P=[];for(let y=668;y<=(sd<0?990:1010);y+=2){const p=c.reduce((m,q)=>Math.abs(q[1]-y)<Math.abs(m[1]-y)?q:m),k=(y-560)/640;P.push([p[0]+sd*400*Math.pow(k,.9)*.66,y,k])}
 let g=0,q=[];for(let i=0;i<P.length;i++){if(P[i][1]>=g){q.push(P[i]);g=P[i][1]+20+P[i][2]*66}}const h=k=>18+k*112;let bk='',fr='',ty='';
 for(let i=0;i<q.length-1;i++){const[x0,y0,k0]=q[i],[x1,y1,k1]=q[i+1];for(let j=0;j<3;j++){const t=j/3,u=(j+1.500)/3,A=[x0+(x1-x0)*t,y0+(y1-y0)*t,k0+(k1-k0)*t],B=[x0+(x1-x0)*Math.min(1,u),y0+(y1-y0)*Math.min(1,u),k0+(k1-k0)*Math.min(1,u)];bk+=`M${n(A[0])} ${n(A[1])}L${n(B[0])} ${n(B[1]-h(B[2])*.82)}`;fr+=`M${n(B[0])} ${n(B[1])}L${n(A[0])} ${n(A[1]-h(A[2])*.82)}`}}
 const km=q[q.length>>1][2],w=2.500+km*5;a.line(bk,'#6f7a3c',n(w)).line(bk,'#a3ab5c',n(w*.4)).line(fr,'#7f8a44',n(w)).line(fr,'#d3d488',n(w*.45));
 const rail=S(q.map(p=>[p[0],p[1]-h(p[2])*.84]),false);a.line(rail,'#5f6a34',n(w*1.700)).line(rail,'#dfe09a',n(w*.7));const lo=S(q.map(p=>[p[0],p[1]-h(p[2])*.16]),false);a.line(lo,'#5f6a34',n(w*1.300)).line(lo,'#c3c878',n(w*.5));
 for(const[x,y,k]of q){const W=4+k*13,H=h(k);a.soft(x+W,y,W*2,W*.4,'#3f5a2a',.5);a.p(`M${n(x-W/2)} ${n(y)}V${n(y-H)}Q${n(x)} ${n(y-H-W*.3)} ${n(x+W/2)} ${n(y-H)}V${n(y)}Z`,a.lg(x-W/2,0,x+W/2,0,'#6f7a3c','#e3e29c'));a.e(x,y-H,W/2,W*.17,'#f3efc0');ty+=`M${n(x-W*.6)} ${n(y-H*.88)}l${n(W*1.200)} ${n(H*.09)}M${n(x+W*.6)} ${n(y-H*.88)}l${n(-W*1.200)} ${n(H*.09)}`}a.line(ty,'#3a2f28',n(1.200+km*2.500))}}
// 5. stone basin and spout, left
a.soft(262,930,170,26,'#3f5a2a',.6);for(const[x,y,w,h]of[[170,900,90,54],[356,908,74,44],[262,866,70,36]])a.rock(x,y,w,h,{col:['#d6d3bf','#94937f','#55584c'],moss:'#8fb04c'});
{const b=S([[172,880],[178,932],[212,958],[262,966],[314,958],[346,932],[352,880],[262,860]]);a.form(b,['#d9d5c0','#98957f','#4f5146'],{k:.22,marks(){let d='';for(let i=0;i<40;i++)d+=`M${r(R(180,346))} ${r(R(890,960))}h.1`;a.line(d,'#5a5c4e',3.500,.45)}});a.e(262,880,90,25,'#c9c6b0').e(262,881,75,19,a.lg(0,862,0,900,'#5f8f78','#d6ecd2'));a.raw('<g stroke="#f7fff0" stroke-width="2" opacity=".85"><ellipse cx="272" cy="884" rx="14" ry="4"/><ellipse cx="272" cy="884" rx="30" ry="8"/><ellipse cx="270" cy="883" rx="50" ry="13"/></g>');a.p(furry(S([[176,886],[214,900],[240,904],[236,926],[204,930],[180,914]]),6,5,.2),'#8fb04c')}
a.branch([[180,890],[178,820],[172,770]],14,11,['#c9cf86','#8f9a4f','#55602f']);a.branch([[196,892],[190,830],[196,778]],9,8,['#c9cf86','#8f9a4f','#55602f']);
a.branch([[84,742],[180,772],[262,798]],27,25,['#e9efa8','#a5c05c','#5f7f38']);a.e(262,798,7,12.500,'#3f4a26',18);a.raw('<ellipse cx="262" cy="798" rx="7" ry="12.500" transform="rotate(18 262 798)" stroke="#e9e6b0" stroke-width="3"/>');a.line('M128 743q-6 12-2 26M196 764q-6 12-2 26','#55702f',3,.7);a.line('M172 762l20 22M192 762l-20 22','#3a2f28',4);
a.p('M266 802Q276 806 276 884H267Q268 820 262 806Z',a.lg(0,800,0,884,'#ffffff','#d3eee0'),'opacity=".9"');
// 4. stone lantern, right
const LG=(x0,x1)=>a.lg(x0,0,x1,0,['#77786a',0],['#a5a591',.4],['#e3e0c8',.8],['#c3c1aa',1]),lx=884;
a.soft(lx-20,846,110,15,'#3f5a2a',.6);
a.p(S([[lx-62,842,1],[lx-58,820,1],[lx+58,820,1],[lx+62,842,1],[lx,850]]),LG(lx-62,lx+62));a.p(S([[lx-46,820,1],[lx-34,802],[lx+34,802],[lx+46,820,1]]),LG(lx-46,lx+46));
a.p(`M${lx-19} 804Q${lx-15} 770 ${lx-19} 734H${lx+19}Q${lx+15} 770 ${lx+19} 804Z`,LG(lx-19,lx+19));a.p(`M${lx-21} 776h42v-9h-42z`,LG(lx-21,lx+21));
a.p(S([[lx-24,736,1],[lx-50,716,1],[lx-50,706,1],[lx+50,706,1],[lx+50,716,1],[lx+24,736,1]]),LG(lx-50,lx+50));
a.p(`M${lx-36} 707V652H${lx+36}V707Z`,LG(lx-36,lx+36));a.soft(lx,680,60,50,'#ffdf8a',.7);a.p(`M${lx-20} 702V660H${lx+20}V702Z`,a.lg(0,660,0,702,'#ffc95e','#fff3c4'));a.line(`M${lx} 660v42M${lx-20} 681h40`,'#6a624e',4);
{const rf=S([[lx-92,640,1],[lx-78,646],[lx-40,630],[lx-22,598],[lx,588],[lx+22,598],[lx+40,630],[lx+78,646],[lx+92,640,1],[lx+84,658],[lx+44,662],[lx,664],[lx-44,662],[lx-84,658]]);a.p(rf,a.lg(lx-90,600,lx+90,660,['#8a8b7a',0],['#b9b7a0',.45],['#f0edd4',.85],['#c9c6ae',1]));a.line(S([[lx-84,656],[lx-44,660],[lx,662],[lx+44,660],[lx+84,656]],false),'#5a5c4e',4,.5);a.line(`M${lx-14} 602Q${lx-24} 634 ${lx-50} 652M${lx+14} 602Q${lx+24} 634 ${lx+50} 652`,'#6f705f',2,.5);a.p(furry(S([[lx-84,648],[lx-46,634],[lx-24,602],[lx-6,594],[lx-14,618],[lx-34,644],[lx-60,656]]),6,5,.3),a.lg(0,594,0,656,'#b9cf62','#6f9440'));a.p(`M${lx-11} 592Q${lx-14} 574 ${lx} 556Q${lx+14} 574 ${lx+11} 592Z`,LG(lx-13,lx+13));a.p(furry(S([[lx-58,840],[lx-54,824],[lx-20,826],[lx-28,840]]),5,4,.2),'#8fb04c')}
// ferns, moss, low plants
a.sym('fc',()=>{for(const[g,l]of[[-168,84],[-146,100],[-34,100],[-12,84],[-118,100],[-62,100]])a.frond(0,0,l,g,'#5c8a3e',{bend:60,pairs:9});for(const[g,l]of[[-134,88],[-46,88],[-100,86],[-78,86]])a.frond(0,0,l,g,'#a3c45a',{bend:52,pairs:8})});
for(const[x,y,k]of[[112,944,.95],[400,940,.7],[340,980,.6],[990,868,.7],[800,828,.45],[60,820,.55],[1080,1000,.8],[900,1120,.7],[430,700,.3],[330,710,.36],[1000,716,.4]])a.place('fc',x,y,k);
a.sym('ms',()=>{const s=S([[-40,4],[-34,-12],[-12,-24],[14,-22],[36,-10],[42,4],[0,12]]);a.p(furry(s,5,5,.3),a.lg(-30,-24,30,12,'#7fa344','#c3d868','#8fb04c'));let d='';for(let i=0;i<26;i++)d+=`M${n(R(-30,32))} ${n(R(-14,4))}q2-4 5-5`;a.line(d,'#eef2a4',2,.6)});
for(const[x,y,k]of[[180,1060,1.200],[250,1086,.9],[380,1180,1],[820,1080,1],[890,1050,.7],[960,1180,1.300],[720,1190,.7],[300,800,.5],[960,900,.7],[790,900,.45]]){a.soft(x+4*k,y+8*k,48*k,9*k,'#3f5a2a',.4);a.place('ms',x,y,k)}
// near stems, with shade at the foot
const NC=['#d6ec84','#86b944','#3f7a30'],NB=['#c3df74','#6fa83e','#33692c'];const nd=[];for(const[x,w,l,c]of[[160,56,-20,NB],[1020,58,14,NB],[44,84,14,NC],[1112,78,-16,NC],[1190,70,8,NB]]){a.soft(x-w*.5,1204,w*1.600,22,'#2f4a22',.6);nd.push(...cane(x,w,1208,l,c,{seg:w*2.500}).map(p=>[...p,w]))}
for(const[x,y]of[[8,1206],[84,1210],[150,1212],[1030,1210],[1090,1212],[1160,1210]])a.place('fc',x,y,.75);
// leaf sprays: long, narrow, drooping, in fans on thin twigs
a.sym('sp',()=>{a.line('M0 0Q50-8 96 14','#7f9a44',3);});
const lf='M0 0C10-7 34-9 78 3C40 9 14 8 0 0Z';a.def('bl',lf);a.def('sp0',[[96,14,20],[96,14,52],[92,12,-10],[62,1,64],[60,0,-22],[34,-4,72]].map(([x,y,g])=>{const q=g/57.3,c=Math.cos(q),s=Math.sin(q),T=(u,v)=>`${n(x+u*c-v*s)} ${n(y+u*s+v*c)}`;return`M${T(0,0)}C${T(10,-7)} ${T(34,-9)} ${T(78,3)}C${T(40,9)} ${T(14,8)} ${T(0,0)}Z`}).join('')+'M0-1Q50-9 96 13L96 15Q50-6 0 2Z');
for(const[m,c,y0,y1,k]of[[34,'#5c8a3c',-20,120,1.050],[34,'#7fae44',-30,130,1],[26,'#b3d45a',-30,110,.9],[14,'#e3ee94',-30,90,.8]])for(let i=0;i<m;i++){let x=R(-60,1260);const f=x>600;const gap=Math.abs(x-720);if(gap<230&&R()<.75)continue;const y=R(y0,y1)*(.4+Math.min(1,gap/560));a.use('sp0',x,y,k*R(.8,1.150),c,{rot:f?R(-10,30):R(-20,28),flip:f?0:1})}
for(const[x,y,w]of nd.filter((p,i)=>i%3===1&&p[1]>200&&p[1]<1000)){const f=x>600;a.use('sp0',x+(f?-w*.4:w*.4),y,.95,'#6f9f40',{flip:f?1:0,rot:f?8:-8}).use('sp0',x+(f?-w*.4:w*.4),y,.8,'#c3dc68',{flip:f?1:0,rot:f?-18:18})}
// light through the canopy
{const g=a.lg(1100,0,700,900,['#fffde0',0,.4],['#fffde0',.6,.14],['#fffde0',1,0]);a.p('M1000-10h60L640 1000H470Z',g).p('M870-10h34L360 900H270Z',g).p('M1110-10h46L900 1000H800Z',g)}
// 7. young shoots, lower right, and fallen leaves
for(const[x,y,h]of[[930,1146,104],[986,1164,140],[1030,1180,86]]){const w=h*.3,s=S([[x-w/2,y,1],[x-w*.46,y-h*.45],[x-w*.14,y-h*.88],[x+2,y-h,1],[x+w*.18,y-h*.86],[x+w*.46,y-h*.45],[x+w/2,y,1]]);a.soft(x-8,y,w*.9,9,'#3f5a2a',.6);a.p(s,a.lg(x-w/2,0,x+w/2,0,'#5a3d28','#96683f','#d9ab6c'));a.clip(s,()=>{let d='',e='';for(let j=0;j<6;j++){const yy=y-h*j*.17;d+=`M${n(x-w*.6)} ${n(yy-6)}L${n(x+(j%2?-1:1)*w*.16)} ${n(yy-h*.2)}L${n(x+w*.6)} ${n(yy-4)}`}a.line(d,'#3f2a1c',2.600,.7).line(d,'#f0cf94',1.400,.6,'transform="translate(0 4)"')});a.line(`M${x+2} ${n(y-h)}l-6-12M${x+2} ${n(y-h)}l7-10`,'#9fc04c',4)}
a.scatter(46,560,[[150,850,370,970],[0,600,1200,700]],(x,y,k,i)=>a.use('bl',x,y,k*.36,['#d9c266','#b98f42','#c3cf6a'][i%3],{rot:R(0,360),op:.9}));
module.exports=a;
