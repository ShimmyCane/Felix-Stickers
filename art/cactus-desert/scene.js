const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200);
const r=v=>Math.round(v);
const ST='stroke-linecap="round" stroke-linejoin="round"';

// 1. Sky: turquoise at the top, cream through the middle, apricot at the horizon
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,600,['#36aab5',0],['#9bd6d0',.45],['#f6f1d8',.78],['#f6c49a',1])}"/>`);
a.soft(120,560,300,170,'#fff4d2',.55);
// three thin wispy clouds
a.streak(300,170,440,14,'#ffffff',.75).streak(860,110,360,11,'#fff9ec',.65).streak(700,300,300,9,'#fff3e4',.55);

// 2. Far: pale lilac mountain range, 60 high, behind the buttes
a.ridge(-20,1220,600,60,'#c9b7d8',{peaks:6,rough:1});

// 2a, 2b. Butte and spire: a hard cap, a wall of columns, a ledge, then a long skirt of rubble. Left faces lit, right faces mauve
const butte=(cap,sk,x0,x1,y0)=>{const k=S(sk);a.p(k,a.lg(x0-90,0,x1+90,0,['#f6b585',0],['#d98b69',.5],['#94698f',1]));a.clip(k,()=>{let d='',l='';for(let i=0;i<34;i++){const x=R(x0-80,x1+80),y=R(520,590),q=(x-(x0+x1)/2)*.12;d+=`M${r(x)} ${r(y)}l${r(q)} ${r(R(12,34))}`;l+=`M${r(x-5)} ${r(y)}l${r(q)} ${r(R(10,26))}`}a.line(d,'#8a5672',3,.45).line(l,'#ffd9ae',2.500,.5)});
 const s=S(cap);a.p(s,a.lg(x0,0,x1,0,['#ffb06e',0],['#e98a55',.45],['#b56a72',.68],['#7f5a8c',1]));a.clip(s,()=>{let d='',l='',b='';for(let x=x0+6;x<x1;x+=R(12,24)){d+=`M${r(x)} ${r(y0+R(10,24))}l${r(R(-3,3))} ${r(R(60,130))}`;l+=`M${r(x+6)} ${r(y0+R(10,20))}l${r(R(-3,3))} ${r(R(50,110))}`}a.line(d,'#7a4560',5,.42).line(l,'#ffd0a0',4,.42);for(const[y,h,c]of[[y0+4,9,'#ffd9ae'],[y0+40,7,'#7a4560'],[y0+84,11,'#ffd0a0'],[y0+116,6,'#7a4560']])a.line(`M${x0-10} ${y}Q${(x0+x1)/2} ${y+R(-6,6)} ${x1+10} ${y+R(-4,4)}`,c,h,.35)})};
butte([[116,540,1],[122,470],[118,424],[126,404,1],[180,398],[196,404,1],[270,396],[350,400],[362,410,1],[410,406,1],[420,440],[414,480],[424,540,1],[270,552]],[[20,604,1],[70,576],[108,532],[270,536],[430,530],[466,566],[540,604,1]],118,422,400);
butte([[486,548,1],[490,500],[496,462],[506,440,1],[516,436],[524,446,1],[530,490],[540,548,1]],[[430,604,1],[466,576],[486,536],[540,538],[566,580],[610,604,1]],486,540,438);
a.soft(300,600,360,16,'#fbd9b8',.6);

// 5. Three far saguaros, hazy, drawn before the ground so their feet sit at the horizon
const sag=(x,b,h,c,o)=>{const w=h*.15,t=b-h;
  a.p(S([[x-w/2,b,1],[x-w/2,b-h*.5],[x-w*.5,t+w*.6],[x,t],[x+w*.5,t+w*.6],[x+w/2,b-h*.5],[x+w/2,b,1]]),c,`opacity="${o}"`);
  a.line(`M${r(x-w*.4)} ${r(b-h*.42)}L${r(x-w*1.5)} ${r(b-h*.42)}L${r(x-w*1.5)} ${r(b-h*.74)}`,c,w*.4,o,ST);
  a.line(`M${r(x+w*.4)} ${r(b-h*.58)}L${r(x+w*1.4)} ${r(b-h*.58)}L${r(x+w*1.4)} ${r(b-h*.86)}`,c,w*.36,o,ST);
};
sag(640,604,60,'#aebfa0',.75);
sag(352,604,84,'#a9b6a6',.7);
sag(1140,606,120,'#9fb59a',.8);

// 3. Ground: rose-sand far, warm ochre near
a.land([[-20,600],[300,597],[640,601],[1000,597],[1220,600]],['#f3bfa0','#e2a37c','#cf8a5c'],{blades:0,bottom:800,mottle:7,horizon:570});
a.land([[-20,668],[180,654],[420,664],[640,656],[900,668],[1220,652]],['#f6c596','#dd9c66','#c07c48'],{blades:0,bottom:1000,mottle:8,horizon:570});
a.land([[-20,790],[140,776],[380,800],[620,792],[820,806],[1010,788],[1220,800]],['#f8cb92','#dc9a5c','#b06a3a'],{blades:0,bottom:1215,mottle:10,horizon:570});
{let lit='',shd='',g='';for(let i=0;i<70;i++){const y=R(626,1195),k=(y-590)/610,x=R(-40,1160),w=R(50,130)*(.4+k);shd+=`M${r(x)} ${r(y)}q${r(w/2)} ${n(-2-4*k)} ${r(w)} 0`;lit+=`M${r(x+4)} ${r(y+3+3*k)}q${r(w/2)} ${n(-2-4*k)} ${r(w*.9)} 0`;g+=`M${r(R(0,1200))} ${r(y)}h.1M${r(R(0,1200))} ${r(y+6)}h.1`}a.line(shd,'#9a5a34',2.200,.35).line(lit,'#ffe3b8',2.200,.45).line(g,'#8a4e30',3.500,.4)}
// long violet shadows fall to the right of the tall things
a.p(S([[918,956],[1040,964],[1100,976],[1010,980],[920,972]]),'#6e5590','opacity=".22"');
a.soft(246,834,74,6,'#6e5590',.22,-4);
a.soft(1000,968,110,10,'#6e5590',.3);

// dry wash winding from (640,604) to the bottom edge; pale sand with pebbles
a.way([[640,604],[626,640],[598,690],[566,760],[548,820],[500,900],[470,980],[446,1060],[420,1206]],600,170,'#f3e3c6',{verge:'#d8b48a',grit:['#b48d6a','#fff6e6']});

// 4. Giant saguaro at base (880,960), 620 high, trunk 84 wide, rounded top
// every limb is a stack of thinner and thinner strokes, dark and light by turns: that gives ribs that bend with the limb
const C1=['#3f6a3c','#5f8f4c','#8ab764','#c9e08c'];
const ribs=(d,w,sh)=>{a.line(d,'#2f5530',w+3,1,ST).line(d,C1[1],w,1,ST);for(let i=1,q=w;i<5;i++){q=w*(1-i*.2);a.line(d,'#38623a',n(q),.6,ST).line(d,i<3?'#76a557':'#9cc572',n(q-w*.075),1,ST)}a.line(d,'#dff0a6',n(w*.07),.8,`${ST} transform="translate(${n(-w*.27)} -2)"`).line(d,'#274a35',n(w*.26),.3,`${ST} transform="translate(${n(w*.33)} 3)"`);a.line(d,'#fff8dc',5,.85,'stroke-dasharray="1.500 15"').line(d,'#fff8dc',5,.7,`stroke-dasharray="1.500 17" transform="translate(${n(-w*.3)} 5)"`).line(d,'#fff8dc',5,.6,`stroke-dasharray="1.500 16" transform="translate(${n(w*.3)} 8)"`)};
a.p(S([[848,960,1],[940,950],[1090,976],[1216,1000,1],[1216,1026,1],[1080,1000],[930,984]]),'#6a3f62','opacity=".4"');
a.soft(890,966,96,14,'#5b3a50',.55);
ribs('M880 716C800 716 752 708 748 640Q746 560 750 500',48);ribs('M880 622C960 624 1010 612 1012 546Q1012 470 1008 420',44);ribs('M886 790C930 792 960 780 962 744V716',34);
a.clip('M780 300H980V958Q880 978 780 958Z',()=>ribs('M880 1010Q882 640 880 384',82));
const crown=(x,y,w)=>{for(let i=0;i<9;i++){const g=-160+i*17.500,q=g/57.3,X=x+Math.cos(q)*w*.52,Y=y+Math.sin(q)*w*.42;a.e(X,Y+6,5,8,'#7ea55a',g+90);a.p([0,72,144,216,288].map(t=>{const z=t/57.3;return`M${n(X+Math.cos(z)*5-4)} ${n(Y+Math.sin(z)*4)}a4 3.500 0 1 0 8 0a4 3.500 0 1 0-8 0`}).join(''),'#fffdf2');a.e(X,Y,3,2.500,'#f3b93a')}};
crown(750,491,46);crown(1008,411,42);crown(880,366,78);
// woodpecker hole at y 520
a.e(864,520,9,11,'#e9dcb4').e(865,521,6.5,8,'#2f2216').e(862,517,3,2,'#8a7050',0,.7);
// 5b. Ocotillo at (180,820), 230 high: a fan of thin wands with red tips
a.soft(180,828,70,10,'#5b4a7e',.4);
[[-44,228],[-30,214],[-18,232],[-6,206],[6,226],[20,214],[34,230],[46,200]].forEach(([deg,L])=>{
  const g=deg/57.3,dx=Math.sin(g)*L,dy=-Math.cos(g)*L,x=180+dx,y=820+dy;
  a.line(`M180 820Q${r(180+dx*.25)} ${r(820+dy*.55)} ${r(x)} ${r(y)}`,'#8a8e5e',4.5,1,'stroke-linecap="round"');
  a.e(x-Math.sin(g)*6,y+Math.cos(g)*6,5,8,'#d03a3a',deg);
});
a.line('M180 828L180 790','#7a7d52',9,1,'stroke-linecap="round"');

// 6. Barrel cactus at (620,868), 80 across, with a yellow flower on top
const bar=S([[580,890],[582,856],[598,834],[620,828],[642,834],[658,856],[660,890],[640,906],[620,910],[600,906]]);
a.soft(624,912,56,10,'#5b4a7e',.45);
a.p(bar,a.lg(580,0,660,0,['#a5c482',0],['#7aa363',.45],['#4f7447',1]));
a.clip(bar,()=>{let d='';for(let i=0;i<7;i++){const x=590+i*10;d+=`M${x} 826Q${r(x+(620-x)*.12)} 868 ${x} 914`}a.line(d,'#2f4b2f',2,.45)});
a.e(620,830,7,4.5,'#f3c64c');

// Prickly pear clump at (1090,1000): nine oval pads, dotted spines, magenta fruit
const padFill=a.lg(1000,0,1200,0,['#c3dc8c',0],['#82a863',.5],['#4f7a44',1]);
const pads=[[1040,950,52,76,-.35],[1110,940,54,80,.3],[1080,1010,58,82,.05],[1150,1000,50,74,-.5],[1010,1010,48,70,.45],[1060,1070,56,78,-.15],[1125,1070,52,76,.2],[1180,1060,46,70,.6],[1090,1120,52,72,0]];
const padPts=(cx,cy,w,h,t)=>{const p=[];for(let i=0;i<8;i++){const q=i/8*6.283,x=Math.cos(q)*w/2,y=Math.sin(q)*h/2;p.push([r(cx+x*Math.cos(t)-y*Math.sin(t)),r(cy+x*Math.sin(t)+y*Math.cos(t))])}return p};
a.soft(1140,1110,130,28,'#5b4a7e',.35);
pads.forEach(([x,y,w,h,t])=>{const q=S(padPts(x,y,w,h,t));a.p(q,a.lg(x-w*.5,y-h*.4,x+w*.5,y+h*.4,['#d3ea96',0],['#86b062',.5],['#456f42',1])).line(q,'#eaf6b8',2.500,.55)});
pads.forEach(([x,y,w,h,t])=>{let d='';for(const[u,v]of[[-.22,-.3],[.2,-.22],[0,0],[-.25,.18],[.22,.2],[0,.36],[-.1,-.1]]){const X=u*w,Y=v*h;d+=`M${r(x+X*Math.cos(t)-Y*Math.sin(t))} ${r(y+X*Math.sin(t)+Y*Math.cos(t))}h.1`}a.line(d,'#f5efcf',2.6,.85,'stroke-linecap="round"')});
a.e(1030,906,8,11,'#c93a80',-20).e(1140,966,7,10,'#d4438c',-10);

// Brittlebush mounds with gold daisies (rounded, furry)
const mound=(x,y,k)=>{const s=S([[x-40*k,y,1],[x-34*k,y-18*k],[x-14*k,y-28*k],[x+10*k,y-28*k],[x+30*k,y-18*k],[x+40*k,y,1]]);
  a.p(furry(s,7,5,.3),a.lg(x-40*k,0,x+40*k,0,['#d8dcae',0],['#aab78a',.5],['#7f8d62',1]));
  for(let i=0;i<6;i++){const dx=R(-26,26)*k,dy=R(-22,-6)*k;a.e(x+dx,y+dy,5*k,4*k,'#f4c93c').e(x+dx,y+dy,1.6,1.6,'#8a5a22')}};
mound(420,800,1);mound(760,740,.8);mound(330,1000,1.1);mound(760,1100,1.2);

// Sagebrush clumps (one drawing, reused) and dry tufts; the sand around (520,1050) stays open
a.def('sage',leaves(40,34,22,11));
[[300,700,1.1,'#9aa98a'],[420,640,.7,'#b1b996'],[560,660,.6,'#8a9c7c'],[700,630,.55,'#9aa98a'],[780,700,.9,'#b1b996'],[460,760,1,'#8a9c7c'],[880,1040,1.4,'#9aa98a'],[250,880,1.2,'#b1b996'],[1130,800,.9,'#8a9c7c'],[1000,780,1.1,'#9aa98a'],[700,1160,1.3,'#b1b996'],[980,1160,1.2,'#8a9c7c']].forEach(([x,y,k,c])=>a.use('sage',x,y,k,c,{op:.85}));
a.def('tf',tuft(9,36));
[[250,760,.9],[640,800,.8],[410,880,.9],[780,930,1],[740,1040,1.1],[870,1080,1.2],[1040,1190,1.5],[400,1190,1.4]].forEach(([x,y,k],i)=>a.use('tf',x,y,k,['#b4a46a','#9a8f5c'][i%2]));

// 7. Rock group lower left, x 0-260, y 960-1140: layered red sandstone, one flat top
a.soft(130,1150,220,24,'#5a3040',.5);
for(const[x,y,w,h]of[[40,1090,190,150],[176,1110,150,96],[70,1156,170,92],[214,1158,110,58],[270,1164,56,30]]){a.p(S([[x-w*.2,y,1],[x+w*.4,y-h*.4,1],[x+w*.95,y+6],[x+w*.4,y+12,1]]),'#6a3f62','opacity=".4"');a.rock(x,y,w,h,{col:['#ffc191','#cf7a55','#84424a'],noShadow:1})}
// sun-bleached dead branch lying in front
a.branch([[40,1178],[110,1170],[170,1176],[236,1162]],10,4,['#eee3cc','#cdbf9f','#9f917a']);
a.line('M122 1171L104 1150','#dcd0b4',5,1,'stroke-linecap="round"').line('M188 1174L204 1152','#dcd0b4',4,1,'stroke-linecap="round"');

module.exports=a;
