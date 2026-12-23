// Spring morning in a blossom orchard: five rows of flowering trees lead up a mown lane to a far farmhouse; a wooden ladder leans into the near right tree, two white hives stand on the left; a flowering bough frames the top. Sun from the upper left.
const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200);
const TONE=['#d99aa8','#f0bcc6','#fbe0e4','#fff6f4'],TONE2=['#e0a0b0','#f3c3cc','#fde3e8','#fff8f5'];
const BARK=['#b0a18a','#8a7a66','#615447'],BARK2=['#a79a84','#7d6d5b','#554739'];
// 1. sky, sun and two feathery clouds
a.raw(`<rect width="1200" height="600" fill="${a.lg(0,0,0,600,['#9fcde6',0],['#c6e3ee',.45],['#eef6f0',.8],['#fbf3e2',1])}"/>`);
a.soft(150,120,620,480,'#fff8dc',.55).soft(150,120,260,210,'#fffbe8',.8);
a.streak(660,150,520,30,'#ffffff',.6).streak(760,210,360,18,'#ffffff',.5);a.cloud(690,300,230,48,{lit:'#ffffff',shade:'#d3dfe6',op:.9});a.cloud(500,372,130,22,{lit:'#ffffff',shade:'#dbe6e8',op:.8});
// 2. far hills, hedges and a band of mist
a.ridge(-20,1220,470,62,'#d4e8bd',{peaks:6,rough:0});
a.ridge(-20,1220,500,44,'#b9d89c',{peaks:7,rough:0});
a.farTrees(-20,1220,500,26,'#9cc27e',.75);
a.soft(600,482,720,26,'#f7fbea',.85);
// 4. grass: four rolls, each starting lower than the last
a.land([[-20,500],[300,492],[620,498],[900,490],[1220,500]],['#c9e696','#a8d070','#86b458'],{blades:40,bottom:1215,mottle:8,horizon:480});
// 3. the far stone farmhouse, at the end of the lane where the rows open: lit gable, shaded long side, clay-tile roof
a.soft(590,516,80,7,'#5f7a48',.5);a.p('M536 516V478L556 458L576 478V516Z',a.lg(536,0,576,0,'#fbf4e2','#eadfc6')).p('M576 516V480H650V514Z',a.lg(576,0,650,0,'#d3c7ab','#bdb193')).p('M552 456H630L656 482H578Z',a.lg(0,456,0,482,'#e6a27c','#b9674a')).p('M530 482L555 455L560 456L580 482L575 484L556 462L536 484Z','#a5563c').p('M622 462V444H634V470Z','#c9b795');a.p('M551 490h10v12h-10zM592 490h10v11h-10zM632 490h9v11h-9z','#5d6a6c').p('M611 490h11v25h-11z','#7a5a3c');a.line('M560 462H636M566 469H643M572 476H650','#9a4c36',1,.5);
for(const[x,y,w,h]of[[512,518,60,18],[668,517,66,20],[690,520,40,12]]){const q=S([[x-w/2,y,1],[x-w*.4,y-h*.7],[x,y-h],[x+w*.4,y-h*.7],[x+w/2,y,1]]);a.p(furry(q,5,3,.3),a.lg(0,y-h,0,y,'#a9cc78','#6f9a52'))}
a.land([[-20,560],[260,548],[560,556],[860,545],[1220,556]],['#b6dc78','#93c35c','#73a448'],{blades:80,bottom:1215,mottle:8,horizon:500});
a.land([[-20,690],[220,676],[520,684],[820,672],[1220,688]],['#97c858','#7fb04a','#5a9038'],{blades:110,bottom:1215,mottle:8,horizon:560});
a.land([[-20,880],[400,866],[800,874],[1220,870]],['#98c656','#6fa23e','#4c8230'],{blades:120,bottom:1215,mottle:6,horizon:700});
// 5. the mown lane: it bends a little, keeps the colour of short grass, and carries two mowing stripes and drifts of petals
const LN=[[588,520],[578,560],[566,620],[572,720],[600,860],[604,1000],[570,1215]],lane=a.way(LN,500,470,a.lg(0,520,0,1210,['#e3f0b4',0],['#bfe07c',.4],['#93c458',1]),{verge:'#7fae48'});
const mid=S(LN,false).poly,LX=y=>mid.reduce((m,q)=>Math.abs(q[1]-y)<Math.abs(m[1]-y)?q:m)[0],LW=y=>470*Math.pow(Math.max(0,y-500)/700,.9)/2;
a.clip(lane,()=>{for(const[u,v,c]of[[-.96,-.5,'#d9ee98'],[-.02,.46,'#d9ee98']]){const A=[],B=[];for(let y=520;y<=1215;y+=40){A.push([LX(y)+LW(y)*u,y]);B.unshift([LX(y)+LW(y)*v,y])}a.p(S([...A,...B]),c,'opacity=".5"')}
 for(const[c,o]of[['#5f9438',.45],['#eef8c0',.6]]){let d='';for(let i=0;i<150;i++){const y=R(540,1210),k=(y-500)/700;d+=`M${n(LX(y)+R(-1,1)*LW(y))} ${n(y)}l${n(R(-2,2)*k)} ${n(-3-9*k)}`}a.line(d,c,2,o)}
 for(const[y,w,s]of[[620,130,-1],[700,190,1],[820,250,-1],[960,330,1]])a.soft(LX(y)+s*LW(y)*.6,y,w,w*.09,'#3f7a48',.32)});
// petals: single and flat, thickest under the trees
{const T=[[80,810,210,30],[1090,810,210,30],[230,690,140,20],[910,690,140,20],[340,610,90,12],[790,610,90,12]];for(let i=0;i<170;i++){let x,y;if(i<90){const t=T[i%6],g=R(0,6.28),u=Math.sqrt(R());x=t[0]+Math.cos(g)*u*t[2];y=t[1]+8+Math.sin(g)*u*t[3]}else{y=R(560,1195);x=LX(y)+R(-1.15,1.15)*LW(y)}a.leaf(x,y,3+(y-500)/700*13,['#fde3e9','#f5bccb','#fff6f6'][i%3],{flat:.5})}}
// symbols: a tree in blossom (full, lighter, and far), daisy, dandelion clock, cowslip, violet, tuft, fern, blossom, bud, leaves
a.sym('tA',()=>a.tree(0,0,100,TONE,{bark:BARK}));
a.sym('tB',()=>a.tree(0,0,100,TONE2,{bark:BARK2}));
a.sym('tF',()=>a.tree(0,0,100,TONE,{far:.4,bark:BARK}));
a.sym('ds',()=>{for(let i=0;i<10;i++){const g=i*36,c=Math.cos(g*Math.PI/180),s=Math.sin(g*Math.PI/180);a.e(c*7,s*7,5,2.6,'#ffffff',g)}a.e(0,0,3.4,3.4,'#f5c93a')});
a.sym('dc',()=>{let d='';for(let i=0;i<46;i++){const g=R(0,6.28),l=R(14,26),c=Math.cos(g),s=Math.sin(g);d+=`M0 -60L${n(c*l)} ${n(-60+s*l)}`}a.line('M0 0Q2 -30 0 -60','#8fb048',2);a.line(d,'#f7f7ee',.9,.85);for(let i=0;i<22;i++){const g=R(0,6.28),l=R(18,27);a.e(Math.cos(g)*l,-60+Math.sin(g)*l,2,2,'#ffffff',0,.95)}});
a.sym('cw',()=>{a.frond(0,0,58,-118,'#6e9a48',{bend:30});a.frond(0,0,52,-62,'#7fae52',{bend:26});a.line('M0 0Q6 -40 4 -80M0 0Q-8 -50 -14 -92M0 0Q2 -30 14 -70','#7c9d4e',2.4);for(const[x,y,k]of[[4,-80,1],[-14,-92,.9],[14,-70,.85],[-2,-106,.8]]){a.p(`M${n(x-5*k)} ${n(y)}Q${n(x-6*k)} ${n(y+8*k)} ${n(x-3*k)} ${n(y+10*k)}Q${n(x)} ${n(y+12*k)} ${n(x+3*k)} ${n(y+10*k)}Q${n(x+6*k)} ${n(y+8*k)} ${n(x+5*k)} ${n(y)}Q${n(x)} ${n(y-4*k)} ${n(x-5*k)} ${n(y)}Z`,'#f6cf2e');a.e(x,y+8*k,1.6*k,1.2*k,'#e07a1a')}});
a.sym('vi',()=>{for(let i=0;i<5;i++){const g=i*72;a.e(Math.cos(g*Math.PI/180)*4,Math.sin(g*Math.PI/180)*4,3.6,2.4,'#7b5ca6',g)}a.e(0,0,1.6,1.6,'#f8e27a')});
a.sym('tf',()=>a.p(tuft(13,60),'#5f8f3a'));
a.sym('fn',()=>{for(const[g,l,c]of[[-160,150,'#4f7f38'],[-130,180,'#5f8f42'],[-100,190,'#6f9c46'],[-72,170,'#4f7f38'],[-44,150,'#5f8f42'],[-18,120,'#8fb85a'],[-190,120,'#8fb85a']])a.frond(0,0,l,g,c,{bend:55})});
a.sym('bl',()=>{for(let i=0;i<5;i++){const g=i*72-90;a.e(Math.cos(g*Math.PI/180)*9,Math.sin(g*Math.PI/180)*9,9,7.6,'#f29fb3',g)}for(let i=0;i<5;i++){const g=i*72-90;a.e(Math.cos(g*Math.PI/180)*9,Math.sin(g*Math.PI/180)*9,7.4,5.8,'#fff6f8',g)}a.e(0,0,3.2,3.2,'#f7e7a0');let d='';for(let i=0;i<5;i++){const g=(i*72-54)*Math.PI/180;d+=`M0 0L${n(Math.cos(g)*7)} ${n(Math.sin(g)*7)}`}a.line(d,'#e9e2b0',1);for(let i=0;i<5;i++){const g=(i*72-54)*Math.PI/180;a.e(Math.cos(g)*7,Math.sin(g)*7,1.5,1.5,'#c0304a')}});
a.sym('bd',()=>{a.e(0,0,4,6,'#e88ea2',20);a.e(-1,-1,1.6,2.6,'#f7b8c6',20)});
a.sym('lv',()=>a.p(leaves(16,14,9,9),'#7d8a3a'));
// 6. the rows: each tree stands taller than the last, so the tops run down to the farmhouse; blue-green shade falls to the right
for(const[x,y,k]of[[60,538,.4],[120,575,.45],[1020,548,.4],[1120,590,.5],[180,640,.5],[1150,650,.55],[1030,730,.6],[430,700,.55],[440,730,.5],[150,850,.75],[185,872,.8],[860,800,.6],[770,860,.7],[800,884,.8],[380,930,.85],[330,960,.9],[1130,950,.9]])a.place('ds',x,y,k,{flat:.6});
const TR=(id,x,y,k,f)=>{a.soft(x+k*22,y+k*1.5,k*58,k*6,'#2f6a48',.42);a.place(id,x,y,k,{flip:f})};
TR('tF',486,530,.8,1);TR('tF',676,530,.85);TR('tF',428,560,1.45);TR('tF',728,560,1.4,1);TR('tA',340,610,2.25,1);TR('tB',806,610,2.35);TR('tB',206,690,3.3);TR('tA',934,690,3.4,1);
// 7. two white beehives on y=760, three boxes, flat roof, entrance slit, short legs
for(const cx of[235,325]){const L=a.lg(cx-35,0,cx+35,0,['#ffffff',0],['#f1efe6',.5],['#c9cbc0',1]);a.soft(cx+12,763,56,8,'#3f5a2a',.5);
 a.p(`M${cx-34} 750H${cx+34}V760H${cx-34}Z`,'#7d6a4e');
 for(let k=0;k<3;k++){const y1=750-k*26,y0=y1-26;a.p(`M${cx-35} ${y0}H${cx+35}V${y1}H${cx-35}Z`,L);a.line(`M${cx-35} ${y0}H${cx+35}`,'#9a9a8c',1.5,.7)}
 a.p(`M${cx-9} 746h18v-5h-18z`,'#3a3026');
 a.p(S([[cx-43,672,1],[cx-40,661],[cx+40,661],[cx+43,672,1]]),a.lg(cx-43,0,cx+43,0,'#f6f5ee','#c9cbc0'));a.p(`M${cx-44} 672H${cx+44}V668H${cx-44}Z`,'#b8b5a6')}
// 9. the two nearest trees, with single blossoms picked out on the sunlit side
const near=(id,x,y,k,f)=>{TR(id,x,y,k,f);for(let i=0;i<26;i++){const g=R(2.6,5.6),u=R(.25,.98);a.place('bl',x+Math.cos(g)*u*k*36,y-k*63+Math.sin(g)*u*k*27,R(.42,.66),{rot:R(0,360),flat:R(.7,1)})}};
near('tB',56,812,5.3,1);near('tA',1118,812,5.4);
// 8. the orchard ladder: wide feet, narrow top, its head pushed up into the blossom; each rail has a lit face and a shaded edge
{a.soft(1010,912,150,13,'#2f6a48',.5);const rail=(x0,y0,x1,y1)=>{a.p(S([[x0-7,y0,1],[x0+7,y0,1],[x1+4,y1,1],[x1-4,y1,1]]),a.lg(x0-7,0,x0+8,0,'#f7d79c','#d39a52')).p(S([[x0+7,y0,1],[x0+13,y0-3,1],[x1+8,y1,1],[x1+4,y1,1]]),'#8f5c2a')};
 for(let i=0;i<9;i++){const t=.07+i*.098,y=904-354*t,xl=884+98*t,xr=976+38*t;a.line(`M${n(xl)} ${n(y+2)}L${n(xr)} ${n(y+3)}`,'#8f5c2a',n(8-3*t)).line(`M${n(xl)} ${n(y)}L${n(xr)} ${n(y+1)}`,'#efc583',n(5-2*t))}
 rail(884,904,982,550);rail(976,908,1014,552);
 // blossom closes over its top
 a.p(furry(S([[944,560],[958,528],[990,512],[1030,514],[1062,532],[1070,566],[1048,592],[1018,584],[994,598],[964,588]]),9,7,.3),a.lg(944,0,1070,0,'#fbdde4','#eeb4c2'));
 a.p(furry(S([[956,548],[976,526],[1008,522],[1030,538],[1012,558],[982,566]]),8,6,.3),'#fdeaee');
 for(let i=0;i<13;i++)a.place('bl',R(958,1056),R(526,582),R(.42,.66),{rot:R(0,360)});for(let i=0;i<5;i++)a.leaf(R(955,1055),R(575,596),R(10,14),'#93a052',{rot:R(20,160)})}
// 10. stone trough, empty, lower right: a box with a visible front face, rim and dry inside
a.soft(1046,1146,130,14,'#3f5a2a',.55);
a.p('M930 1084L1046 1098V1140L930 1126Z',a.lg(930,0,1046,0,'#d9d5c0','#8f8c78'));
a.p('M1046 1098L1162 1084V1126L1046 1140Z',a.lg(1046,0,1162,0,'#8c8a76','#4f5146'));
a.p('M930 1084L1046 1060L1162 1084L1046 1098Z',a.lg(930,0,1162,0,'#ecead8','#c8c5ae'));
a.p('M944 1085L1046 1068L1148 1085L1046 1094Z','#5f5d4e');
a.p('M950 1086L1046 1072L1046 1076L950 1089Z','#8c8a78',"opacity=\".6\"");
{let d='';for(let i=0;i<30;i++)d+=`M${n(R(936,1156))} ${n(R(1098,1134))}h.1`;a.line(d,'#5a5c4e',3,.45)}
a.p(furry(S([[934,1104],[958,1114],[980,1122],[946,1126]]),6,4,.2),'#8fb04c');
// 11. near edge: one mixed clump of long grass drawn well, with cowslips, dandelion clocks and violets growing out of it; low in the middle, so the lane stays open
a.sym('lg',()=>{for(const[c,m,h0,h1]of[['#3f7a32',16,60,120],['#6fa544',16,50,110],['#b9d968',10,40,96]]){let d='';for(let i=0;i<m;i++){const x=R(-46,46),h=R(h0,h1),b=x*.7+R(-22,22),f=n(12-x*x/150+R(-5,5));d+=`M${n(x-2.4)} ${f}Q${n(x+b*.15-1)} ${n(-h*.6)} ${n(x+b)} ${n(-h)}Q${n(x+b*.15+3)} ${n(-h*.55)} ${n(x+2.4)} ${f}Z`}a.p(d,c)}});
a.sym('vp',()=>{for(const[x,y]of[[-22,-4],[-8,-14],[8,-4],[20,-12],[2,4]]){a.e(x-4,y+6,9,6,'#4f8a3c',-20);a.p(`M${x} ${y}c-8-2-10-10-4-12q5-1 5 7q1-8 6-7c6 2 3 11-4 12q7 1 5 7q-5 5-7-4q-4 7-8 2q-2-5 7-5Z`,'#7a58b8').e(x,y,1.8,1.5,'#ffe98a')}});
for(const[x,y,k]of[[40,1010,.6],[250,1030,.55],[330,1090,.65],[1180,1010,.7],[900,1040,.55],[820,1100,.65],[20,1120,1],[130,1150,1],[250,1190,1.05],[370,1206,.85],[790,1206,.9],[890,1190,1],[1190,1110,.8]]){a.soft(x,y,60*k,9*k,'#2f5f2c',.45);a.place('lg',x,y,k,{flip:(x/10|0)%2})}
for(const[x,y,k]of[[70,1130,1.1],[190,1176,1.2],[850,1186,1.1],[960,1204,1],[300,1106,.8]])a.place('cw',x,y,k);
for(const[x,y,k]of[[120,1120,1],[26,1160,1.25],[290,1196,1.2],[910,1150,1],[1168,1070,.8]])a.place('dc',x,y,k);
for(const[x,y,k]of[[100,1196,1.2],[220,1204,1.1],[420,1200,1.2],[740,1196,1.2],[1010,1190,1.1],[340,1150,.9],[830,1140,.9]])a.place('vp',x,y,k);
a.place('fn',-30,1214,.9);for(const[x,y,k]of[[960,1214,.8],[1060,1216,.9],[1170,1216,1.1],[60,1216,1.1],[470,1220,.6],[700,1220,.6]])a.place('lg',x,y,k);
a.rock(1196,1200,130,80,{col:['#dcd7c0','#9a957f','#5f5c50'],moss:'#8fb04c'});
// 12. the near flowering bough across the top left, with buds and leaves
const B1=[[-20,180],[120,160],[260,130],[400,108],[520,90]];
a.branch(B1,40,10,['#7b6a5a','#4f4238','#2d2620']);
a.branch([[300,118],[340,70],[376,40]],8,3,['#7b6a5a','#4f4238','#2d2620']);
for(let i=0;i<40;i++){const t=R(0,1),x=-20+540*t,w=40-30*t,y=180-90*t+R(-1,1)*(w/2+8),k=R(.85,1.15)*(1.15-.35*t);a.place('bl',x,y,k,{rot:R(0,360)})}
for(let i=0;i<9;i++){const t=R(.1,1),x=-20+540*t,y=180-90*t+R(-1,1)*(10+14*(1-t));a.place('bd',x,y,R(.8,1.1),{rot:R(-30,30)})}
for(let i=0;i<10;i++){const t=R(0,1),x=-20+540*t,y=180-90*t+R(-1,1)*(24+6*(1-t));a.place('lv',x,y,R(.7,1.1),{rot:R(-80,80)})}
// the short bough, top right
a.branch([[1230,40],[1130,70],[1020,108]],22,8,['#7b6a5a','#4f4238','#2d2620']);
for(let i=0;i<12;i++){const t=R(0,1),x=1230-210*t,y=40+68*t+R(-1,1)*(9+4*(1-t));a.place('bl',x,y,R(.8,1.05),{rot:R(0,360)})}
for(let i=0;i<4;i++){const t=R(.2,1),x=1230-210*t,y=40+68*t+R(-1,1)*12;a.place('bd',x,y,R(.8,1),{rot:R(-30,30)})}
module.exports=a;
