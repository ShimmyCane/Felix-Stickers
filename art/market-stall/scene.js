const {S,A,R,furry,leaves,tuft,flow,mix,n,inPoly}=require('../../tools/draw.js');
const a=A(1200,1200);
const Rc=(x0,y0,x1,y1)=>`M${x0} ${y0}H${x1}V${y1}H${x0}Z`;
const lerp=(p,q,t)=>p+(q-p)*t;

// sky: soft morning blue, paler at the roofs
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,640,['#a9d3e8',0],['#d6ebf0',.6],['#f7f3dc',1])}"/>`);
a.soft(260,120,520,200,'#fffbe6',.7);

// 1. rooftops of the old square: narrow houses in cream, ochre, faded pink, with shutters and chimneys
const HOUSES=[[-20,118,'#f1e6c8','#d9ccaa'],[118,242,'#dcb673','#bf9c5d'],[242,362,'#e6bcae','#caa090'],[362,478,'#efdcc0','#d6c3a0'],[478,598,'#e8c9a0','#cfae7c'],[598,718,'#eec7bc','#d7a797'],[718,836,'#f1e6c8','#d9ccaa'],[836,928,'#e2c994','#c6aa70'],[1012,1118,'#e6bcae','#caa090'],[1118,1220,'#dcb673','#bf9c5d']];
HOUSES.forEach(([x0,x1,c,s],i)=>{
  const t=R(120,170)+(i%3)*12,w=x1-x0;
  a.p(Rc(x0,t,x1,1000),a.lg(x0,0,x1,0,[c,0],[c,.55],[s,1]),'opacity=".92"');
  a.p(Rc(x0-5,t-10,x1+5,t+6),i%2?'#b98a6a':'#9aa3a2');
  if(i%3===1)a.p(Rc(x0+w*.65,t-34,x0+w*.65+16,t-8),'#a77a5e');
  const rows=i===0||i===9?[t+34,t+96,t+170,t+230]:[t+34,t+96];
  for(const y of rows)for(const f of[.28,.7]){const wx=x0+w*f;a.p(Rc(wx,y,wx+24,y+32),'#7f8f8c','opacity=".85"');a.p(Rc(wx-9,y,wx-2,y+32),'#8fa7a0');a.p(Rc(wx+26,y,wx+33,y+32),'#8fa7a0')}
});
// clock tower behind the awning, top at y 60
a.p(Rc(934,120,1006,330),a.lg(934,0,1006,0,['#f6eedb',0],['#e0d2b2',.6],['#b9a682',1]));
a.p('M928 126L970 60L1012 126Z','#a9856a');
a.raw('<circle cx="970" cy="170" r="24" fill="#fbf7ea" stroke="#8b7a60" stroke-width="4"/>');
a.line('M970 170V154M970 170L983 177','#5e4e3c',3,.9);
a.p(Rc(956,240,984,270),'#7f8f8c','opacity=".85"');

// 7. ground: warm grey cobbles in perspective, each row larger toward the viewer
a.p(Rc(-20,990,1220,1220),a.lg(0,990,0,1220,['#9a8c76',0],['#7d705e',1]));
// cobbles laid in rows: each row a little taller and wider than the one behind, joints staggered
{let y=996,j=0;while(y<1215){const k=(y-880)/330,h=7+k*24,w=h*1.900;const D=['','',''];let hi='';for(let x=-20-(j%2)*w*.5,i=0;x<1230;x+=w,i++){const X=600+(x-600)*(1+R(-.002,.002)),q=w*.93,z=h*.86,o=()=>R(-.05,.05)*w;D[Math.floor(R(0,3))]+=`M${n(X+q*.12)} ${n(y+o()*.4)}Q${n(X+q*.5)} ${n(y-z*.12)} ${n(X+q*.88)} ${n(y+o()*.4)}Q${n(X+q*1.030)} ${n(y+z*.45)} ${n(X+q*.9)} ${n(y+z*.9)}Q${n(X+q*.5)} ${n(y+z*1.080)} ${n(X+q*.1)} ${n(y+z*.9)}Q${n(X-q*.02)} ${n(y+z*.45)} ${n(X+q*.12)} ${n(y+o()*.4)}Z`;hi+=`M${n(X+q*.2)} ${n(y+z*.2)}Q${n(X+q*.45)} ${n(y+z*.02)} ${n(X+q*.7)} ${n(y+z*.16)}`}a.p(D[0],'#cdbfa6').p(D[1],'#b9aa92').p(D[2],'#dccfb8').line(hi,'#fff6e0',n(1+k*2),.6);y+=h;j++}}
a.soft(330,1090,320,60,'#fff6d4',.5);
a.soft(600,1060,560,36,'#5d5040',.45);

// inside of the stall: a canvas back in shade, so the shelf and the trays stand out
a.p('M212 250H988V800H212Z',a.lg(0,250,0,760,['#8f7457',0],['#c4a57a',.35],['#ead2a4',1]));{let d='',l='';for(let x=250;x<980;x+=66){d+=`M${x} 400Q${x+R(-6,6)} 520 ${x+R(-4,4)} 660`;l+=`M${x+10} 400Q${x+10+R(-6,6)} 520 ${x+10+R(-4,4)} 660`}a.line(d,'#7f6244',10,.3).line(l,'#fff0cf',7,.35)}a.soft(600,440,420,50,'#5a4330',.55);
// 3. back posts, thinner, x 220 and 980, from the back bar down to the shelf
for(const x of[220,980]){a.p(Rc(x-7,250,x+7,640),a.lg(x-7,0,x+7,0,['#f3e4c2',0],['#c7ad85',1]));a.line(`M${x} 262V630`,'#8a7050',1.5,.45)}

// 4. back shelf board x 240-960 at y 560, 16 thick, empty, with brackets
a.soft(600,584,400,14,'#4b3d2a',.35);
a.p(Rc(240,560,960,576),a.lg(240,0,960,0,['#e9d3a6',0],['#c69d68',.7],['#a77f52',1]));
a.line('M250 566H950','#8a6a44',1.6,.5);
a.p('M254 576L290 576L254 612Z','#9a7550');a.p('M946 576L910 576L946 612Z','#9a7550');

// 2. awning: 12 stripes in cream and faded red, widening toward the front; scalloped valance 46 high
const bx=i=>190+820*i/12,fx=i=>130+940*i/12;
for(let i=0;i<12;i++){
  const c=i%2?'#d98b7c':'#f6efdc';
  a.p(`M${bx(i)} 250L${bx(i+1)} 250L${fx(i+1)} 390L${fx(i)} 390Z`,c);
  a.p(`M${fx(i)} 390L${fx(i+1)} 390L${fx(i+1)} 436A${((fx(i+1)-fx(i))/2).toFixed(1)} 16 0 0 1 ${fx(i)} 436Z`,c);
}
a.p('M190 250H1010L1070 390V436H130V390Z',a.lg(0,250,0,436,['#3a2e22',0,0],['#3a2e22',1,.28]));
a.line('M200 300Q420 318 640 296T1000 304','#6f5a40',2,.22).line('M150 350Q400 372 640 352T1060 360','#6f5a40',2,.2);

// bulbs strung between the back posts, under the valance
const Q=t=>[220+760*t,440*(1-t)*(1-t)+1000*t*(1-t)+440*t*t];
a.line('M220 440Q600 500 980 440','#5b4a36',2,.8);
[.05,.17,.3,.43,.57,.7,.83,.95].forEach(t=>{const[x,y]=Q(t);a.soft(x,y+8,16,16,'#fff4c0',.7);a.raw(`<circle cx="${x.toFixed(1)}" cy="${(y+8).toFixed(1)}" r="5" fill="#fff7d0"/>`)});

// hanging scale under the valance: brass dial and pan on three chains
a.line('M300 436V446','#5e4e3c',3);
a.raw('<circle cx="300" cy="466" r="22" fill="#d7b25e" stroke="#9a7a34" stroke-width="3"/>');
a.raw('<circle cx="300" cy="466" r="15" fill="#fbf4df"/>');
a.line('M300 466L308 456','#6b4f2a',2);
a.line('M292 486L264 512M300 488V512M308 486L336 512','#7a6a55',1.5,.9);
a.p('M262 512H338Q334 540 300 540Q266 540 262 512Z','#c9a24e');
a.line('M262 512H338','#9a7a34',2);

// 5. the display: stepped stand, three tiers of slanted trays lined with green paper grass
const tier=(yb,yf,bl,br,fl,fr)=>{
  const g=yf-14,lft=y=>lerp(bl,fl,(y-yb)/(g-yb)),rgt=y=>lerp(br,fr,(y-yb)/(g-yb));
  a.p(`M${bl} ${yb}H${br}L${rgt(g)-8} ${g}H${lft(g)+8}Z`,a.lg(0,yb,0,g,['#c6e39a',0],['#a5cc78',1]));
  a.clip(`M${bl} ${yb}H${br}L${rgt(g)-8} ${g}H${lft(g)+8}Z`,()=>{for(const[c,m,w]of[['#6f9f4e',60,3],['#d9f0a8',60,2.400]]){let d='';for(let i=0;i<m;i++){const y=R(yb+4,g+6),x=R(lft(y),rgt(y));d+=`M${n(x)} ${n(y)}q${n(R(-9,9))} ${n(R(-12,-5))} ${n(R(-14,14))} ${n(R(-8,4))}`}a.line(d,c,w,.7)}a.soft((bl+br)/2,yb,(br-bl)*.6,12,'#4a5a2c',.6)});
  for(let i=1;i<4;i++){const t=i/4,x0=lerp(bl,br,t),x1=lerp(fl,fr,t);a.p(`M${n(x0-4)} ${yb-4}H${n(x0+4)}L${n(x1+6)} ${g+1}H${n(x1-6)}Z`,'#c99c5f').line(`M${n(x0-3)} ${yb-3}L${n(x1-4)} ${g}`,'#f3d9a8',2,.8);a.soft(n((x0+x1)/2+10),n((yb+g)/2),10,(g-yb)*.5,'#4a5a2c',.35)}
  a.p(Rc(bl-6,yb-6,br+6,yb+3),'#b08553');
  a.p(Rc(fl,g,fr,yf),a.lg(fl,0,fr,0,['#e5c08c',0],['#c99c5f',.6],['#9b7246',1]));
  a.p(Rc(fl,g,fr,g+3),'#f0d9a8','opacity=".7"');
  a.line(`M${fl+10} ${g+8}H${fr-10}`,'#7a5a38',1.5,.4);
  for(let x=fl+40;x<fr-20;x+=120)a.e(x,g+7,2.5,2.5,'#5d4630');
};
tier(640,720,250,950,230,970);   // tier 1
tier(720,820,220,980,200,1000);  // tier 2
tier(820,930,190,1010,170,1030); // tier 3, nearest and widest

// 3. front posts of turned wood, x 160 and 1040, 22 wide, y 400-1010
for(const x of[160,1040]){
  a.p(Rc(x-11,400,x+11,1010),a.lg(x-11,0,x+11,0,['#f6e6c4',0],['#d2b488',.55],['#9c7a52',1]));
  for(const y of[470,700,880]){a.p(Rc(x-14,y,x+14,y+10),'#efd9ae');a.line(`M${x-14} ${y+11}H${x+14}`,'#8a6a44',2,.5)}
}

// 6. front panel under the trays, y 930-1040: vertical planks, a striped cloth, two blank slate signs
a.boards([[170,930],[1030,930],[1030,1040],[170,1040]],12,['#e6c38f','#c9a06a','#86643f'],{dir:'down'});
a.line('M560 946H672','#5e4a34',4);
for(let i=0;i<6;i++)a.p(Rc(566+i*17,946,583+i*17,1028),i%2?'#d9998a':'#f5eedb');
a.soft(612,990,60,40,'#5d4a36',.25);
a.raw('<circle cx="566" cy="944" r="3" fill="#5e4a34"/><circle cx="666" cy="944" r="3" fill="#5e4a34"/>');
const sign=x=>{a.line(`M${x} 944V956`,'#5e4a34',2.5);a.raw(`<rect x="${x-36}" y="956" width="72" height="50" rx="5" fill="#56625f" stroke="#8a6a46" stroke-width="5"/>`);a.raw(`<rect x="${x-29}" y="963" width="58" height="36" rx="3" fill="#6d7a76" opacity=".5"/>`)};
sign(380);sign(820);

// 7. three empty crates at the left, stacked, and a wicker basket and potted lavender at the right
const crate=(x0,y0,x1,y1)=>{a.soft((x0+x1)/2,y1+4,(x1-x0)*.6,8,'#4b3d2a',.4);a.p(Rc(x0,y0,x1,y1),a.lg(x0,0,x1,0,['#e0b77e',0],['#c49358',.6],['#9a6e3e',1]));for(let k=1;k<=2;k++){const y=y0+(y1-y0)*k/3;a.line(`M${x0+3} ${y}H${x1-3}`,'#7d5a30',3,.7)}a.raw(`<rect x="${x0+3}" y="${y0+3}" width="${x1-x0-6}" height="${y1-y0-6}" fill="none" stroke="#7d5a30" stroke-width="2" opacity=".5"/>`)};
crate(30,1030,120,1120);crate(120,1040,200,1120);crate(55,940,175,1030);

// basket
a.soft(1082,1122,44,8,'#4b3d2a',.4);
a.p('M1050 1048L1112 1048L1104 1122L1058 1122Z',a.lg(1050,0,1112,0,['#dcb884',0],['#c09560',.7],['#9b7244',1]));
for(let y=1062;y<1122;y+=12)a.line(`M1052 ${y}Q1081 ${y+5} 1110 ${y}`,'#7d5a34',2,.5);
a.line('M1058 1046Q1081 1006 1104 1046','#7d5a34',3,.8);
a.e(1081,1048,31,7,'#d8b07a');

// potted lavender
a.soft(1146,1126,28,7,'#4b3d2a',.4);
a.p('M1124 1086H1168L1162 1124H1130Z',a.lg(1124,0,1168,0,['#e0a07a',0],['#c47a55',.7],['#9a5a40',1]));
a.p('M1120 1078H1172V1090H1120Z','#d68f68');
{let d='';for(let i=0;i<9;i++){const x=1132+i*4.5;d+=`M${x.toFixed(1)} 1080Q${(x+R(-4,4)).toFixed(1)} 1040 ${(x+R(-3,3)).toFixed(1)} ${R(1000,1014).toFixed(1)}`}a.line(d,'#7e9a62',1.6,.9)}
for(let i=0;i<9;i++){const x=1132+i*4.5,top=R(1000,1014);for(let k=0;k<4;k++)a.e(x+R(-2,2),top+k*7+R(0,3),2.6,5,R()<.5?'#8a6ab0':'#a58bc9',R(-20,20),.95)}

// light and shade: sun from the upper left, cool shade on the right edge
a.soft(170,250,420,220,'#fff8dc',.35);
a.soft(1200,700,140,400,'#4f4232',.14);
a.soft(160,1012,40,8,'#4b3d2a',.4);

module.exports=a;
