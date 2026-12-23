// A real medieval castle on its rock, golden late afternoon, sun from the upper left. Seen from a little below and to the left, so every tower has a lit side, a shaded side and a roof we look up at.
const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200),r=Math.round;
const ST=['#f3e4c6','#c9b596','#8b7a70'],SL=['#8ea6c4','#546f95','#2d4160'];
// 1. sky
a.raw(`<rect width="1200" height="700" fill="${a.lg(0,0,0,600,['#7f9fd0',0],['#b9c4e0',.42],['#f2dccb',.76],['#fce6bd',1])}"/>`);a.soft(150,330,460,300,'#fff0c4',.9);
a.cloud(170,250,300,62,{lit:'#fff6e4',shade:'#d3bfcb'}).cloud(1050,220,320,66,{lit:'#fff1dc',shade:'#c9b9cc'}).cloud(380,140,200,34,{lit:'#fff6e6',shade:'#cfc3d8',op:.9}).streak(620,70,800,22,'#fff1e0',.7);
// 2. far hills, valley and river
a.ridge(-20,1220,556,128,'#b3c0dd',{peaks:5,rough:.5});a.ridge(-20,1220,572,86,'#9db0cf',{peaks:6,rough:.4});a.soft(200,560,420,40,'#fdeccb',.8);
a.farTrees(-30,1240,596,44,'#93b08f',.9);
a.land([[-20,588],[200,580],[420,592],[760,580],[1000,592],[1220,580]],['#d9dd9c','#aac477','#85a859'],{blades:0,bottom:960,depth:220,mottle:8,horizon:540});
{const v=S([[-20,628,1],[70,618],[170,626],[260,612],[330,604],[352,609],[290,622],[190,640],[70,634],[-20,646,1]]);a.p(v,a.lg(0,604,0,646,'#fdf0cf','#b9cfd6'));a.line(v,'#7f9a5a',2.500,.6)}
for(const[x,y,w]of[[60,662,120],[210,656,90],[1130,650,130],[330,640,60]]){a.farTrees(x-w/2,x+w/2,y,24,'#6f9455',1)}
// 3. castle rock: crag faces lit from the left
const crag=S([[250,800,1],[300,742],[352,720],[380,664,1],[430,640],[470,600,1],[620,592],[800,590],[960,596,1],[1040,618],[1070,660,1],[1108,690],[1130,742],[1200,800,1]]);
a.land([[-20,836],[60,806],[200,768],[320,736],[700,720],[1060,734],[1160,764],[1240,800]],['#cfd98a','#93b25c','#5f8641'],{blades:0,bottom:960,mottle:5,horizon:560});
a.p(crag,a.lg(300,600,1120,800,['#ddcba9',0],['#a8967f',.5],['#6f6360',1]));
a.clip(crag,()=>{const F=['#eadabb','#8a7a6c','#c6b498','#6f625c'];for(let i=0;i<26;i++){const x=R(280,1160),y=R(604,770),w=R(26,64),h=R(26,60),c=F[(i+(x>800?1:0))%4];a.p(S([[x,y,1],[x+w*.6,y-h*.3,1],[x+w,y+h*.2,1],[x+w*.8,y+h,1],[x+w*.2,y+h*.8,1]]),a.lg(x,y,x+w,y+h,mix(c,'#fff4da',.18),mix(c,'#5a5058',.25)),'opacity=".8"')}let d='';for(let i=0;i<40;i++){const x=R(280,1160),y=R(600,770);d+=`M${r(x)} ${r(y)}l${r(R(-8,10))} ${r(R(14,30))}l${r(R(-8,12))} ${r(R(10,24))}`}a.line(d,'#4f4648',2.200,.5)});
// ---- masonry
const wall=(q,cw,ch)=>{const s=S(q.map(p=>[...p,1]));a.p(s,a.lg(q[0][0],0,q[1][0],0,[ST[0],0],[mix(ST[0],ST[1],.8),.6],[mix(ST[1],ST[2],.35),1]));a.clip(s,()=>a.courses(s,cw,ch,['#fff3d8','#9a866c'],{kind:'stone'}));return s};
const mer=(x0,y0,x1,y1,w,g,h)=>{let L='',D='';const k=(y1-y0)/(x1-x0);for(let x=x0;x+w<=x1+1;x+=w+g){const y=y0+(x-x0)*k;L+=`M${n(x)} ${n(y+1)}v${-h}h${w}v${h}Z`;D+=`M${n(x+w)} ${n(y+1)}v${-h}l4-3v${h}ZM${n(x)} ${n(y-h)}l4-3h${w}l-4 3Z`}a.p(D,'#a08c74').p(L,'#eddcbd');a.line(`M${x0} ${y0+3}L${x1} ${y1+3}`,'#7a6a5c',4,.45)};
// round tower: cx, top of wall, radius, base, roof height. The top flares out on corbels, then battlements, then the slate cone behind them
const tower=(cx,top,rx,base,roof,o={})=>{const k=.24,ry=rx*k,b=`M${cx-rx} ${top}V${base}A${rx} ${n(ry)} 0 0 0 ${cx+rx} ${base}V${top}Z`,R2=rx*1.16,hh=rx*.62;
 a.p(b,a.lg(cx-rx,0,cx+rx,0,['#d9c6a4',0],['#f6e8ca',.22],['#cbb797',.55],['#85756e',.92],['#94847c',1]));
 a.clip(b,()=>{let d='',l='',v='';for(let y=top+hh*.6,j=0;y<base+ry;y+=Math.max(9,rx*.26),j++){d+=`M${cx-rx} ${n(y)}Q${cx} ${n(y+ry*2)} ${cx+rx} ${n(y)}`;for(let i=0;i<4;i++){const u=-.92+i*.5+(j%2)*.25,x=cx+Math.sin(u*1.45)*rx,yy=y+ry*Math.sqrt(Math.max(0,1-((x-cx)/rx)**2));if(R()<.7)v+=`M${n(x)} ${n(yy)}v${n(rx*.24)}`}}a.line(d+v,'#7d6c5a',1.300,.38);a.soft(cx+rx*.9,(top+base)/2,rx*.35,(base-top)*.6,'#5f5260',.45)});
 // corbelled head
 const hd=`M${n(cx-R2)} ${top-hh}V${top}L${cx-rx} ${n(top+hh*.55)}A${rx} ${n(ry)} 0 0 0 ${cx+rx} ${n(top+hh*.55)}L${n(cx+R2)} ${top}V${top-hh}A${n(R2)} ${n(R2*k)} 0 0 1 ${n(cx-R2)} ${top-hh}Z`;
 a.p(hd,a.lg(cx-R2,0,cx+R2,0,['#dfcdaa',0],['#fbeed2',.22],['#d3c09f',.55],['#8d7d74',.93],['#9a8a80',1]));let c='';for(let i=0;i<9;i++){const u=(i/8*2-1)*.95,x=cx+Math.sin(u*1.4)*rx*1.06;c+=`M${n(x)} ${n(top+R2*k*Math.sqrt(1-u*u)*.9+1)}v${n(hh*.4)}`}a.line(c,'#6f5f55',n(rx*.09),.6);
 if(roof){const by=top-hh*1.05,rr=rx*1.08,rf=`M${n(cx-rr)} ${n(by)}C${n(cx-rr*.55)} ${n(by-roof*.3)} ${n(cx-rr*.12)} ${n(by-roof*.8)} ${cx} ${n(by-roof)}C${n(cx+rr*.12)} ${n(by-roof*.8)} ${n(cx+rr*.55)} ${n(by-roof*.3)} ${n(cx+rr)} ${n(by)}A${n(rr)} ${n(rr*k)} 0 0 1 ${n(cx-rr)} ${n(by)}Z`;
  a.p(rf,a.lg(cx-rr,0,cx+rr,0,[mix(SL[0],'#f6dcc0',.25),0],[mix(SL[0],'#ffe9cf',.4),.24],[SL[1],.58],[SL[2],1]));a.clip(rf,()=>{let d='',e='';for(let j=1;j<roof/9;j++){const y=by-roof+j*9,w=rr*Math.min(1,j*9/roof+.05);d+=`M${n(cx-w)} ${n(y)}Q${cx} ${n(y+w*k*2)} ${n(cx+w)} ${n(y)}`;for(let i=0;i<5;i++){const u=R(-.9,.9);e+=`M${n(cx+u*w)} ${n(y+w*k*(1-u*u))}v8`}}a.line(d,'#22334f',1.300,.42).line(e,'#22334f',1,.32)});a.line(`M${cx} ${n(by-roof+3)}v-16`,'#5a4a3a',2.500);a.e(cx,by-roof-13,3,3,'#e2b95a')}
 // battlements round the front rim
 let m='',e='';const N=o.m||7;for(let i=0;i<N;i++){const u0=-1.42+i*2.84/N+.06,u1=u0+2.84/N*.58,x0=cx+Math.sin(u0)*R2,x1=cx+Math.sin(u1)*R2,y0=top-hh+R2*k*Math.cos(u0),y1=top-hh+R2*k*Math.cos(u1),h=hh*.72;m+=`M${n(x0)} ${n(y0+1)}V${n(y0-h)}L${n(x1)} ${n(y1-h)}V${n(y1+1)}Z`}a.p(m,a.lg(cx-R2,0,cx+R2,0,['#e6d5b3',0],['#fff3d9',.25],['#d3c09f',.6],['#94847a',1]));a.line(`M${n(cx-R2)} ${top-hh}A${n(R2)} ${n(R2*k)} 0 0 0 ${n(cx+R2)} ${top-hh}`,'#75645a',2,.5)};
const slit=(x,y,h)=>{a.p(`M${x-2.500} ${y}h5v${h}h-5ZM${x-6} ${y+h*.4}h12v4h-12Z`,'#33292a').line(`M${x+3.500} ${y}v${h}`,'#fff3d9',1.300,.6)};
const win=(x,y,w,h)=>{a.p(`M${x-w-3} ${y+h+3}V${y+w}A${w+3} ${w+4} 0 0 1 ${x+w+3} ${y+w}V${y+h+3}Z`,'#f6e8cc').p(`M${x-w} ${y+h}V${y+w}A${w} ${w} 0 0 1 ${x+w} ${y+w}V${y+h}Z`,a.lg(0,y,0,y+h,'#2f2a3a','#4f4350')).line(`M${x} ${y+2}V${y+h}M${x-w} ${y+h*.55}H${x+w}`,'#c9a35a',1.500,.8)};
// keep, behind
{wall([[612,300],[766,300],[766,500],[612,500]],38,18);const sd=S([[766,300,1],[822,288,1],[822,490,1],[766,500,1]]);a.p(sd,a.lg(766,0,822,0,'#a08f82','#7a6b6a'));a.clip(sd,()=>{let d='';for(let y=310;y<500;y+=18)d+=`M766 ${y}L822 ${y-12}`;a.line(d,'#5a4d50',1.300,.45)});
 // hipped slate roof with a dormer
 a.p(S([[606,292,1],[650,206,1],[742,204,1],[772,292,1]]),a.lg(606,206,760,292,mix(SL[0],'#ffe9cf',.4),SL[1]));a.p(S([[772,292,1],[742,204,1],[776,206,1],[828,282,1]]),a.lg(0,204,0,292,SL[1],SL[2]));{let d='';for(let y=216;y<292;y+=10){const t=(y-206)/86;d+=`M${n(650-44*t)} ${y}H${n(742+30*t)}`}for(let i=0;i<34;i++){const y=216+Math.floor(R(0,7))*10,t=(y-206)/86;d+=`M${n(R(652-44*t,740+28*t))} ${y}v10`}a.line(d,'#22334f',1.200,.4)}a.line('M650 206H776','#c9d6e6',3,.8);mer(612,300,766,300,13,9,15);a.p('M766 301v-15l12-3v15zM786 297v-15l12-3v15zM806 292v-15l12-3v15z','#97867c');
 for(const[x,y]of[[656,336],[724,336],[656,408],[724,408]])win(x,y,10,40);
 a.line('M700 206V96','#5a4a3a',4);a.e(700,94,5,5,'#e8bf5e');const f=S([[702,104,1],[752,98],[800,112],[852,108],[900,122,1],[848,134],[800,134],[752,142],[702,146,1]]);a.p(f,a.lg(702,0,900,0,['#e2543f',0],['#b8322c',.35],['#dd4a38',.6],['#97262a',1]));a.line('M704 124Q756 116 802 124T880 122','#f3c25c',4,.9)}
tower(596,330,26,520,84);tower(826,300,24,520,86);
// chapel gable and hall roofs inside the wall
wall([[850,410],[938,410],[938,500],[850,500]],30,16);a.p(S([[842,414,1],[866,352,1],[946,352,1],[950,414,1]]),a.lg(842,352,946,414,'#d98d68','#a5533f'));{let d='';for(let y=362;y<414;y+=9)d+=`M842 ${y}H950`;a.line(d,'#7a382c',1.400,.45)}
wall([[486,440],[560,440],[560,510],[486,510]],30,16);a.p(S([[478,444,1],[500,394,1],[566,394,1],[572,444,1]]),a.lg(478,394,566,444,'#e09a72','#b0604a'));{let d='';for(let y=403;y<444;y+=9)d+=`M478 ${y}H572`;a.line(d,'#7a382c',1.400,.45)}
// curtain wall in two lengths that meet at the gatehouse
wall([[446,478],[660,488],[660,636],[446,612]],34,17);mer(450,478,658,488,15,10,17);
wall([[760,488],[980,472],[980,616],[760,640]],34,17);mer(764,488,978,472,15,10,17);
a.soft(560,622,120,14,'#4f4648',.5).soft(880,630,120,14,'#4f4648',.5);
for(const[x,y]of[[520,530],[590,534],[840,532],[910,526]])slit(x,y,26);
// ivy on the right wall
a.def('iv',leaves(18,20,16,7));for(let i=0;i<34;i++){const t=R(),x=868+t*108,y=500+R()*R(20,110);a.use('iv',x,y,R(.5,.85),['#456b32','#6b9242','#9cbb5c'][i%3],{rot:R(0,360)})}
tower(438,424,42,634,150);tower(1000,408,46,640,168);slit(430,470,28);slit(446,548,28);slit(990,462,28);slit(1006,548,28);
// gatehouse: two towers and the gate between, nearest of all
wall([[672,470],[750,470],[750,654],[672,654]],26,15);mer(676,470,748,470,13,8,16);
{const g=(w,h)=>`M${711-w} 660V${h+w}Q${711-w*.8} ${h+4} 711 ${h}Q${711+w*.8} ${h+4} ${711+w} ${h+w}V660Z`;a.p(g(33,546),'#f6e8cc').p(g(27,553),a.lg(0,553,0,660,['#2a2028',0],['#4a3a36',.6],['#9a7a56',1]));a.clip(g(27,553),()=>{a.soft(711,640,16,30,'#ffdf9a',.75);let d='';for(let x=688;x<738;x+=8)d+=`M${x} 550V${588+(x%16?0:5)}`;a.line(d+'M684 562H738M684 575H738','#8f8580',2.600)});a.p('M694 498h34v16q0 16-17 22q-17-6-17-22Z','#b8322c').line('M694 498h34v16q0 16-17 22q-17-6-17-22Z','#f3c25c',2.500);a.line('M711 500v34M696 514h30','#f3c25c',3)}
tower(660,462,25,664,0,{m:5});tower(764,462,25,664,0,{m:5});slit(654,520,26);slit(758,520,26);
// 4. slope, moat, bridge
a.land([[180,812],[300,758],[430,716],[560,690],[640,676],[790,676],[900,694],[1030,722],[1130,760],[1240,800]],['#dfe08e','#9dbb5c','#618a40'],{blades:70,fringe:7,step:14,bottom:900,mottle:7,horizon:560});
for(const[x,y,w,h]of[[400,742,60,30],[520,712,40,20],[960,724,70,36],[1080,762,56,28]])a.rock(x,y,w,h,{col:['#e2d2b2','#a8967f','#6f6360'],moss:'#9ab85a'});
for(const[x,y,w,h]of[[330,768,80,44],[470,730,56,30],[1020,744,80,46],[880,706,50,28]]){a.soft(x+w*.3,y+2,w*.7,7,'#3f5a2e',.5);const s=S([[x-w/2,y,1],[x-w*.48,y-h*.5],[x-w*.2,y-h*.95],[x+w*.1,y-h],[x+w*.42,y-h*.62],[x+w/2,y,1]]);a.p(furry(s,6,5,.4),a.lg(x-w/2,y-h,x+w/2,y,'#c3d472','#6f9444','#45682f'));a.fur(s,34,-90,6,'#dfe79c',2,.7,{jit:60,gap:7})}
const moat=S([[-20,858,1],[140,842],[330,812],[540,794],[720,790],[900,796],[1060,816],[1220,842,1],[1220,912,1],[1080,884],[900,866],[720,862],[540,868],[340,890],[150,924],[-20,942,1]]);
a.line(moat,'#6b5a3a',9,.6);a.p(moat,a.lg(0,790,0,930,['#dfe3cf',0],['#9fbfc6',.45],['#5f8fa0',1]));
a.clip(moat,()=>{a.p('M388 780h96l-6 60-14 40h-50l-18-46ZM944 780h110l-8 60-20 34h-50l-22-40ZM610 780h200l-10 50-30 30H650l-30-30Z','#e6d3b0','opacity=".55"').p('M560 780h50v40h-50ZM820 780h110v36h-110Z','#cdb898','opacity=".4"').soft(560,798,700,16,'#4f6a3a',.5).soft(170,890,160,30,'#fff3d2',.7);let l='',d='';for(let i=0;i<44;i++){const x=R(-20,1190),y=R(796,926),w=R(24,80);const t=`M${r(x)} ${r(y)}q${r(w/2)} -3 ${r(w)} 0q${r(-w/2)} 3 ${r(-w)} 0`;i%3?l+=t:d+=t}a.p(l,'#fbf6e2','opacity=".6"').p(d,'#3f6a7a','opacity=".45"')});
// near bank and road
a.land([[-20,936],[150,918],[340,886],[540,866],[720,860],[900,866],[1080,884],[1220,908]],['#dbe08a','#8db253','#4c7a34'],{blades:96,fringe:12,step:11,mottle:10,horizon:600});
const road=[[712,862],[690,920],[640,980],[640,1050],[560,1130],[480,1215]];
const rd=a.way(road,760,420,a.lg(0,860,0,1210,'#f0dcae','#cfae78'),{verge:'#8f9a4f',grit:['#a8875a','#fbeccb'],count:30});
{const c=S(road,false).poly,L=[[],[]];c.forEach((p,i)=>{if(i%5)return;const w=420*Math.pow(Math.max(0,p[1]-760)/440,.9);L[0].push([p[0]-w*.2,p[1]]);L[1].push([p[0]+w*.2,p[1]])});for(const q of L){a.line(S(q,false),'#8f6f45',9,.35);a.line(S(q.map(p=>[p[0]+5,p[1]]),false),'#fbeccb',2.500,.5)}}
a.way([[711,656],[712,700],[711,790]],600,86,'#e6cf9f',{verge:'#8f9a4f'});
// wooden bridge
a.soft(716,840,80,26,'#2f4a52',.6);for(const[x,y]of[[664,800],[758,800],[650,840],[772,840]])a.p(`M${x-5} ${y}h10v34h-10z`,a.lg(x-5,0,x+5,0,'#b08c5e','#4f3a26'));
a.boards([[676,776],[748,776],[776,872],[646,872]],13,['#e6c896','#b8935f','#6a4c2e'],{dir:'across',grain:2,gap:.07});
for(const[x0,x1]of[[676,646],[748,776]]){let d='';for(let i=0;i<=3;i++){const t=i/3,x=x0+(x1-x0)*t,y=776+96*t,h=26+18*t;d+=`M${n(x)} ${n(y)}v${n(-h)}`}a.line(d,'#6a4c2e',6).line(d,'#c9a26c',2.500);a.line(`M${x0} 752L${x1} 830M${x0} 764L${x1} 850`,'#8a683f',5).line(`M${x0} 751L${x1} 829`,'#e6c896',1.800,.8)}
a.line('M686 560Q664 680 654 800M738 560Q760 680 770 800','#4f464a',3.500,.9,'stroke-dasharray="7 4"');
// 6. meadow furniture
a.soft(1150,1010,170,24,'#35552a',.55);a.tree(1080,1010,430,['#4a7434','#79a246','#afca64','#ebe794'],{bark:['#c4a47a','#86694a','#4a3a2e']});
{const w=S([[-20,1000,1],[60,996,1],[66,978,1],[132,982,1],[140,1002,1],[214,1010,1],[226,1036,1],[300,1050,1],[312,1090,1],[340,1100,1],[336,1128,1],[-20,1140,1]]);a.soft(200,1130,220,20,'#35552a',.6);a.p(w,a.lg(0,980,0,1140,['#f0dfbd',0],['#b7a285',.55],['#7a6a5e',1]));a.clip(w,()=>a.courses(w,56,29,['#fff3d8','#6f5f50'],{kind:'stone'}));a.line('M-20 1002L60 998L66 980L132 984L140 1004L214 1012L226 1038L300 1052','#fff6de',5,.6);a.p(furry(S([[-20,992],[40,990],[64,972],[110,972],[136,986],[180,1002],[214,1002],[210,1018],[150,1012],[120,994],[70,994],[40,1008],[-20,1012]]),7,6,.3),a.lg(0,972,0,1016,'#c3d472','#7f9a3e'));for(let i=0;i<12;i++)a.use('iv',R(250,330),R(1050,1110),R(.6,1),['#456b32','#6b9242','#9cbb5c'][i%3],{rot:R(0,360)})}
// signpost
a.soft(884,1066,56,9,'#35552a',.55);a.p('M846 938l7-8 7 8V1068h-14Z',a.lg(846,0,860,0,'#d9b888','#6f5232'));a.p('M838 950l70-6 16 14-14 16-72 4Z',a.lg(0,944,0,978,'#edcf9c','#a98052')).p('M868 988l-72-2-16 14 14 14 74 2Z',a.lg(0,986,0,1016,'#e6c590','#9a7348'));a.line('M844 962l62-4M862 1001l-64-1','#7a5834',1.600,.6);
// meadow flowers in drifts, grass, long shadows
a.soft(330,1150,240,18,'#35552a',.35).soft(1010,1100,260,26,'#35552a',.4);
a.sym('pp',()=>{a.line('M0 0Q-3-16 1-34','#5c8238',2.500);a.p('M1-34C-12-32-14-46-6-48C-2-54 8-53 9-47C17-44 13-31 1-34Z','#dc4a30').p('M-6-47C0-42 6-42 9-47C6-53-2-54-6-47Z','#f47a55').e(1.500,-42,2.600,1.800,'#2f2226')});
a.sym('cf',()=>{a.line('M0 0Q3-14 0-28','#6f9444',2.200);let d='';for(let i=0;i<9;i++){const q=(i*40)/57.3;d+=`M0-30L${n(Math.cos(q)*9)} ${n(-30+Math.sin(q)*6)}`}a.line(d,'#4f78cc',4).e(0,-30,2.500,2,'#30457f')});
a.sym('dy',()=>{a.line('M0 0v-20','#7fa04c',2);let d='';for(let i=0;i<8;i++){const q=(i*45)/57.3;d+=`M0-22L${n(Math.cos(q)*7)} ${n(-22+Math.sin(q)*4.500)}`}a.line(d,'#fffdf2',3.400).e(0,-22,2.800,2,'#f0bc34')});
a.def('tf',tuft(13,60));const av=[rd,[-20,960,350,1140],[770,930,930,1070],[1040,900,1200,1030],[250,930,520,1010]];
a.scatter(20,700,av,(x,y,k,i)=>y>905&&a.use('tf',x,y,k*1.150,['#4c7a34','#8fb04c','#c3d06a'][i%3],{flip:i%2}));
for(const[cx,cy,m,s]of[[180,1180,9,'pp'],[330,1190,6,'cf'],[780,1130,9,'pp'],[950,1160,8,'cf'],[1120,1120,8,'dy'],[1060,1190,7,'pp'],[420,1040,6,'dy'],[960,950,6,'dy'],[90,955,5,'dy'],[800,1195,5,'dy']])for(let i=0;i<m;i++){const y=cy+R(-26,20),x=cx+R(-72,72);if(inPoly(rd.poly,x,y))continue;a.place(s,x,y,(.35+(y-860)/330)*R(.9,1.15),{flip:i%2,rot:R(-8,8)})}
module.exports=a;
