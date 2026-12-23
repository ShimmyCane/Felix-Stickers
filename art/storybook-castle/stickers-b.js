// Storybook castle, part b: six siege, treasure and light objects. Made things: straight, true, joined at both ends, pegged or riveted.
// Look: node tools/build_set.js storybook-castle look b <folder>
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
{ // ---- wooden trebuchet. Checked: long arm pivots on an axle set in an A-frame, short end carries a box weight, sling at the long end, wheels level on a beam, pegs at every joint
const a=A(260,222),dk='#3f2614',iron=a.lg(0,0,0,20,['#9b9aa3',0],['#4a4850',.6],['#24222a',1]);
const wood=a.lg(0,40,0,160,['#e6bb7a',0],['#c28a4f',.45],['#84522a',1]);
const beam=S([[22,136],[248,134],[254,146],[248,157],[22,155],[16,146]]);
a.p(beam,wood);a.clip(beam,()=>{a.soft(120,132,120,6,'#fff1d6',.55).soft(120,160,120,8,dk,.45)});a.fur(beam,26,0,3,dk,.7,.35);
// A-frame posts, diagonal braces
a.limb([[88,156,1],[97,112,8],[108,64,7],[112,40,2]],wood);
a.limb([[150,156,1],[141,112,8],[130,64,7],[126,40,2]],wood);
a.limb([[96,122,4],[70,140,3]],wood);a.limb([[140,122,4],[166,140,3]],wood);
a.line('M97 110V60M141 110V60',dk,1,.35);
// throwing arm: short end (counterweight) to long end (sling)
const arm=a.limb([[60,86,5],[118,58,9],[210,36,8],[246,26,3]],wood);
a.clip(arm,()=>{a.soft(170,40,70,3,'#fff3dc',.6,-14).soft(170,56,70,4,dk,.45,-14)});
a.line('M76 76L236 32',dk,1,.35);
// axle, pegs
a.e(118,56,7,7,iron).e(116,53.5,2.4,1.8,'#e6e6ea',0,.8);
// counterweight: rope and a banded wooden box
a.line('M60 88V98',dk,2);
const box=S([[36,98,1],[84,98,1],[86,134,1],[34,134,1]]);
a.p(box,a.lg(34,0,86,0,['#d2a064',0],['#9a6230',.6],['#5e3816',1]));
a.clip(box,()=>{a.fur(box,18,0,4,dk,.7,.35);a.soft(50,104,8,30,'#fff0d0',.45,0)});
a.line('M34 110H86M34 124H86',iron,3.200).line('M36 112H84M36 126H84','#c9c8d0',.8,.7);
for(const[x,y]of[[40,104],[80,104],[40,128],[80,128]])a.e(x,y,2.200,2.200,'#1d1c22');
// sling: rope to a stone in a cloth pouch
a.line('M246 28Q238 70 222 96',dk,1.800);
a.p(S([[204,96],[236,96],[239,108],[224,118],[210,118],[202,106]]),a.lg(200,96,240,118,['#d8bd8a',0],['#b08e58',.7],['#6f5230',1]));
a.p(S([[206,102],[232,102],[226,110],[212,110]]),'#4a3420','opacity=".5"');
a.e(220,100,6.500,6.500,a.rg(217,97,8,'#d8d4cc','#5e5b57'));
// wheels, axle hubs, pegs
a.wheel(70,176,38,{spokes:8,rim:['#d9a25e','#6e4222'],tyre:'#4a2e16',tyreW:.2});
a.wheel(200,176,38,{spokes:8,rim:['#d9a25e','#6e4222'],tyre:'#4a2e16',tyreW:.2});
for(const[x,y]of[[90,156],[150,156],[106,42],[130,42],[60,86],[246,28],[96,124],[140,124]])a.e(x,y,2.100,2.100,'#24170c');
list.push({id:'trebuchet',label:'Wooden siege engine',finish:'vinyl',w:260,h:222,svg:a.out()});
}
{ // ---- treasure chest: oak, iron bands, open arched lid, gold coins, goblet, pearls. Checked: lid rides on the back, coins heaped above the front rim, bands and lock on the front
const a=A(212,164),iron='#2e2d33';a.raw('<g transform="translate(106 82) scale(.9) translate(-106 -82)">');
const oak=a.lg(0,80,0,160,['#c2894a',0],['#93582a',.5],['#5b3217',1]);
const gold=a.lg(0,50,0,100,['#fff0a0',0],['#e0a526',.5],['#8a5a0c',1]);
const lid=S([[8,98],[12,62],[40,28],[106,12],[172,28],[200,62],[204,98],[192,98],[186,70],[160,46],[106,36],[52,46],[26,70],[20,98]]);
a.p(lid,a.lg(0,12,0,98,['#d59a58',0],['#93582a',.6],['#5b3217',1]));
a.clip(lid,()=>{a.fur(lid,34,0,4,'#3c2010',.7,.35);a.line('M58 10L56 100M106 6V100M154 10L156 100',iron,5);a.soft(106,26,70,7,'#ffe7b8',.6,0)});
a.line('M60 14L58 100M106 12V100M154 14L156 100','#6b6e76',1,.6);
const inner=S([[28,96],[30,66],[56,40],[106,30],[156,40],[182,66],[184,96]]);
a.p(inner,a.lg(0,30,0,96,['#4a2412',0],['#2a1208',1]));
for(const[x,y]of[[52,80],[66,74],[82,70],[98,68],[114,70],[130,72],[146,76],[160,82],[74,86],[92,84],[110,84],[128,86],[144,88],[60,90],[168,90],[88,62],[120,60],[104,56]]){
  a.e(x,y,8.500,6,'#7a4d0c');a.e(x,y-1,8,5.500,gold);a.e(x-2,y-2.500,3,1.600,'#fff7c4',0,.9)}
// goblet heaped on the coins
const cup=S([[116,24],[150,24],[147,42],[139,54],[127,54],[119,42]]);
a.p(cup,gold);a.p(S([[128,53],[138,53],[136,66],[144,72],[120,72],[128,66]]),gold);
a.line('M122 28Q133 33 146 28','#fff6c8',1.200,.8);a.e(133,42,3,3,'#b3223a');a.e(133,42,1.200,1.200,'#ffd0d6',0,.8);
// the body, front face with planks, bands, rivets and a lock plate
const body=S([[10,94],[202,94],[205,148],[197,158],[16,158],[8,148]]);
a.p(body,oak);
a.clip(body,()=>{a.line('M10 118H202M10 138H202','#3c2010',1,.4);a.line('M52 92V160M160 92V160',iron,6);a.soft(70,100,80,4,'#ffe2a6',.5,0);a.soft(105,150,100,8,'#2a1408',.5,0);a.fur(body,30,0,4,'#3c2010',.7,.3)});
for(const[x,y]of[[20,110],[20,146],[192,110],[192,146],[52,110],[52,146],[160,110],[160,146]])a.e(x,y,2.400,2.400,'#c4c0b6');
const plate=S([[97,104],[117,104],[120,126],[94,126]],true);a.p(plate,gold);a.line(plate,'#6a4608',1,.8);
a.e(107,113,2.600,2.600,'#2a1a08').line('M107 115V123',"#2a1a08",3);
// pearls spilling over the front
for(const[x,y]of[[46,94],[53,99],[61,103],[70,105],[79,105],[88,104]])a.e(x,y,3.100,3.100,a.rg(x-1,y-1,4,'#ffffff','#b9c2c9'));
a.line('M42 90Q56 106 92 102','#e9e3d6',.8,.9);
a.raw('</g>');list.push({id:'treasure-chest',label:'Treasure chest',finish:'glitter',w:212,h:164,svg:a.out()});
}
{ // ---- jester's hat: velvet points in red, yellow and green, each with a gold bell, on a blue velvet band. Checked: points curl out and droop at the tips, folds run along each point, bells hang from the tips
const a=A(192,154);
const red=a.lg(0,20,0,120,['#f5707a',0],['#d62a3a',.6],['#8a1020',1]);
const yel=a.lg(0,10,0,120,['#fff09a',0],['#f2c12c',.6],['#a77a10',1]);
const grn=a.lg(0,20,0,120,['#9fe07a',0],['#3fae3c',.6],['#1d5c22',1]);
const band=a.lg(0,96,0,150,['#4a63c8',0],['#2c3f96',.6],['#17225a',1]);
const gold=a.lg(0,80,0,108,['#fff3b0',0],['#e4aa2a',.5],['#7e5a0e',1]);
const L=S([[36,122],[28,96],[22,72],[16,54],[14,44,1],[26,48],[40,62],[52,82],[62,108],[66,122]]);
const R=S([[156,122],[164,96],[170,72],[176,54],[178,44,1],[166,48],[152,62],[140,82],[130,108],[126,122]]);
a.p(L,red);a.p(R,grn);
a.clip(L,()=>{a.soft(30,90,10,30,'#ffb0b6',.5,-20).soft(56,100,8,24,'#5a0812',.6,20)});
a.clip(R,()=>{a.soft(162,90,10,30,'#c6f5b0',.5,20).soft(136,100,8,24,'#0e3414',.6,-20)});
a.line('M38 118Q30 90 20 60M52 116Q44 92 40 70',"#5a0812",1.600,.5).line('M30 112Q24 86 18 58','#ffb0b6',1.200,.6);
a.line('M154 118Q162 90 172 60M140 116Q148 92 152 70','#0e3414',1.600,.5).line('M162 112Q168 86 174 58','#c6f5b0',1.200,.6);
const C=S([[68,122],[64,94],[70,62],[82,32],[96,10,1],[108,32],[120,62],[126,94],[124,122]]);
a.p(C,yel);
a.clip(C,()=>{a.soft(88,80,8,40,'#fffbe0',.7,8).soft(114,90,10,40,'#a77a10',.45,-8)});
a.line('M80 116Q76 84 86 40M104 116Q110 84 106 40','#a77a10',1.600,.5).line('M90 118Q88 90 92 52','#fffbe0',1,.6);
// velvet band and gold trim
const B=S([[26,116],[96,108],[166,116],[172,130],[164,144],[96,150],[28,144],[20,130]]);
a.p(B,band);
a.clip(B,()=>{a.soft(96,122,70,6,'#9fb0ff',.45,0).soft(96,142,80,6,'#0b1238',.6,0)});
a.line('M30 122Q96 112 162 122',gold,3).line('M26 140Q96 150 166 140','#e4aa2a',2);
for(const[x,y]of[[44,130],[96,128],[148,130]])a.e(x,y,2.600,2.600,gold);
// gold bells on the tips
const bell=(x,y,r)=>{a.line(`M${x} ${y-r-7}V${y-r}`,'#7e5a0e',1.500);a.e(x,y,r,r,gold);a.e(x-r*.3,y-r*.3,r*.3,r*.25,'#fff8d0',0,.9);a.line(`M${x-r*.7} ${y+r*.25}H${x+r*.7}`,'#5a3f08',1.200)};
bell(15,58,7);bell(96,22,6.500);bell(177,58,7);
list.push({id:'jester-hat',label:"Jester's hat",finish:'puffy',w:192,h:154,svg:a.out()});
}
{ // ---- lute: pear-shaped body with radiating ribs of maple and walnut, carved rose, bent-back peg head, four strings. Checked: waist, neck in line with body, pegs on both sides, strings run bridge to nut
const a=A(124,260);
const body=S([[62,124],[78,130],[86,146],[80,156],[98,180],[110,210],[108,232],[92,248],[62,252],[32,248],[16,232],[14,210],[26,180],[44,156],[38,146],[46,130]]);
a.p(body,a.lg(14,0,110,0,['#c98a4a',0],['#a8642c',.5],['#6a3a1a',1]));
a.clip(body,()=>{for(let i=0;i<7;i++){const x=10+i*17;a.line(`M62 126Q${(x+62)/2+4} 190 ${x} 258`,i%2?'#f0d3a0':'#5a2e12',9,.75)};a.soft(40,180,10,50,'#fff1d2',.7,8).soft(86,200,10,50,'#3d1d0a',.6,-8)});
a.line(body,'#3d1d0a',2,.8);
// carved rose
const rose=a.rg(62,198,18,'#4a2412','#1d0c05');
a.e(62,198,18,18,rose).e(62,198,13,13,'#2a1408').e(62,198,10,10,'#7b4a22').e(62,198,6,6,'#2a1408');
let d='';for(let i=0;i<12;i++){const t=i/12*6.283;d+=`M${n(62+Math.cos(t)*8)} ${n(198+Math.sin(t)*8)}L${n(62+Math.cos(t)*16)} ${n(198+Math.sin(t)*16)}`}
a.line(d,'#e9c28a',1.200,.8);
// bridge
a.p(S([[48,236,1],[76,236,1],[78,242,1],[46,242,1]]),'#1b120c');
// neck, fingerboard, frets
const neck=S([[46,130],[50,94],[52,58],[54,40],[70,40],[72,58],[74,94],[78,130]]);
a.p(neck,a.lg(50,0,74,0,['#b87a3e',0],['#8d5426',.6],['#5a2f12',1]));
a.p(S([[55,128],[54,58],[55,46],[69,46],[70,58],[71,128]]),'#2a1a10');
a.line('M55 62H70M55 76H71M55 90H71M55 104H71M55 118H71','#b99a52',1,.8);
// peg head bent back, pegs both sides
const head=S([[46,50],[48,30],[56,14],[66,8],[76,12],[74,28],[74,46],[66,52]]);
a.p(head,a.lg(46,8,76,52,['#c08246',0],['#6a3a1a',1]));
a.line('M56 16Q60 30 56 46','#3d1d0a',1,.5);
for(const y of[22,34]){a.line(`M44 ${y}H52`,'#8a7a5a',2);a.e(41,y,5,3.500,'#e9dcc0');a.line(`M78 ${y-2}H70`,'#8a7a5a',2);a.e(81,y-2,5,3.500,'#e9dcc0')}
// strings
a.line('M56 238L56 47M60 238L60 47M64 238L64 47M68 238L68 47','#e6e0cf',.8,.95);
a.soft(76,150,10,20,'#fff',.4,0);
list.push({id:'lute',label:'Lute',finish:'vinyl',w:124,h:260,svg:a.out()});
}
{ // ---- iron candelabra: three wax candles with drips and flames on a curled iron stand. Checked: arms spring from the stem, sockets level, candles stand in their cups, flames match the wicks
const a=A(164,212),iron=a.lg(0,0,164,0,['#5a5c63',0],['#2b2d33',.5],['#7c7f88',.7],['#1d1f24',1]);
const foot=S([[14,198],[30,188],[58,184],[82,182],[106,184],[134,188],[150,198],[148,204],[110,205],[82,206],[54,205],[16,204]]);
a.p(foot,iron);
a.line('M26 196Q40 190 56 192M108 192Q124 190 138 196','#cfd2d8',1.400,.7);
a.line('M36 200q-6-8 4-12M128 200q6-8-4-12','#2b2d33',2);
const stem=S([[76,200],[76,122],[74,104],[82,94],[90,104],[88,122],[88,200]]);
a.p(stem,iron);
a.e(82,150,9,7,iron).e(80,147,3,2,'#e8eaef',0,.8);a.e(82,172,6,4.500,iron);
a.limb([[82,120,6],[64,108,5],[44,100,4.500],[24,92,4.500]],iron);
a.limb([[82,120,6],[100,108,5],[120,100,4.500],[140,92,4.500]],iron);
a.line('M52 104q-6-8 2-12M112 104q6-8-2-12','#2b2d33',1.600);
const cups=[[22,90],[142,90],[82,92]];
// candles
const cand=(x,t,b,w)=>{
  a.p(S([[x-w,t,1],[x+w,t,1],[x+w,b,1],[x-w,b,1]]),a.lg(x-w,0,x+w,0,['#fff6e0',0],['#e9d7b0',.6],['#b8a27c',1]));
  a.p(S([[x-w*.7,t+2,1],[x+w*.7,t+2,1],[x+w*.6,t+4],[x,t+5],[x-w*.6,t+4]]),'#fbf1da','opacity=".9"');
  a.p(S([[x+w*.35,t+1],[x+w*.6,t+1],[x+w*.6,t+12,1],[x+w*.45,t+16,1],[x+w*.3,t+9]]),'#f7edd6');
  a.p(S([[x-w*.5,t+1],[x-w*.25,t+1],[x-w*.25,t+8,1],[x-w*.4,t+10,1],[x-w*.55,t+6]]),'#f7edd6');
  a.line(`M${x} ${t}V${t-4}`,'#2a2a2a',1.200);
  a.e(x,b-1,w,3.500,'#c7b48d');
};
const flame=(x,ty)=>{
  a.soft(x,ty-8,14,16,'#ffd36a',.45,0);
  a.p(S([[x,ty-26,1],[x+7,ty-12],[x+6,ty-2],[x,ty+2],[x-6,ty-2],[x-7,ty-12]]),a.lg(x,ty-26,x,ty+2,['#fff3a8',0],['#ffb13a',.6],['#e2551a',1]));
  a.p(S([[x,ty-14,1],[x+3,ty-4],[x,ty],[x-3,ty-4]]),'#fff8d8','opacity=".9"');
};
cand(22,62,90,8);cand(142,62,90,8);cand(82,44,92,9);
flame(22,58);flame(142,58);flame(82,40);
for(const[x,y]of cups)a.p(S([[x-9,y-2,1],[x+9,y-2,1],[x+7,y+8],[x-7,y+8]]),iron);
a.p(S([[72,90,1],[92,90,1],[90,98],[74,98]]),iron);
a.line('M74 90H90','#8c909a',1);
list.push({id:'candelabra',label:'Iron candle holder',finish:'vinyl',w:164,h:212,svg:a.out()});
}
{ // ---- peregrine falcon on a turned perch: slate back, barred pale breast, dark moustache, jesses with small bells. Checked: upright posture, hooked bill, tail reaches the perch, talons grip the top of the perch
const a=A(144,232);
const perch=S([[4,204,1],[12,198],[134,198],[141,204,1],[141,210],[134,215],[12,215],[4,210]]);
a.p(perch,a.lg(0,196,0,216,['#e5c08a',0],['#a86a34',.6],['#6e3c18',1]));
a.line('M30 199V214M112 199V214','#6e3c18',1.600,.7);
a.line('M8 203H136','#fff0d0',1,.5);
const b=a.bird({x:72,y:112,L:124,tilt:68,fat:.5,head:.16,bill:[.14,.075,.7],billCol:['#3a3d44','#1a1c21'],tail:.34,tailW:.3,perch:200,
 col:['#6e7785','#4d5664','#2c323c'],belly:['#f4f1ea','#dcd6c9','#9f988b'],wing:['#5a6370','#3f4854','#232a33'],headCol:['#3c4450','#262c35','#14181e'],tailCol:['#56606d','#3a434f','#222831'],
 marks(part,s,{T,C,hr,N}){
   if(part==='body'){for(let i=0;i<7;i++){const v=-.1+i*.11;const[x1,y1]=T(-.42,v),[x2,y2]=T(-.14,v+.02);a.line(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`,'#3c3f44',1.600,.6)}}
   if(part==='head'){a.line(`M${n(C[0]-hr*.1)} ${n(C[1]+hr*.5)}q${n(hr*.6)} ${n(hr*.35)} ${n(hr*1.1)} ${n(-hr*.05)}`,'#1e2228',2.600)}
 }});
for(const[fx,fy]of b.feet){a.line(`M${n(fx-4)} ${n(fy-8)}H${n(fx+4)}`,'#6b3e1c',2.400);a.line(`M${n(fx+4)} ${n(fy-8)}V${n(fy-2)}`,'#6b3e1c',1.400);a.e(fx+5,fy-1,3,3,'#e9b93a');a.e(fx+4.200,fy-1.600,1,1,'#fff6c8',0,.9)}
a.eye(...b.eye,3,'#5a3a18');
a.e(b.eye[0]+1,b.eye[1]-1,1,1,'#fff',0,.8);
// wing barring and pale tips to the primaries
a.line('M104 150L120 176M100 164L116 190','#1e2228',1.200,.6);
list.push({id:'falcon',label:'Falcon on a perch',finish:'vinyl',w:144,h:232,svg:a.out()});
}
module.exports=list;
