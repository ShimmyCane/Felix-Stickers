// Polar-ice stickers, part a: six Arctic animals, drawn with the frames of tools/draw_life.js
// (quad for the bear, fish for the narwhal and beluga) and hand outlines for the rest.
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // ---- polar bear: walking left, head low on a long neck. Checked: long neck from the high shoulder, small round ears on the top of the head, black nose, big furry paws, creamy fur shaded under the belly
const a=A(308,198),K='#2a2420',cr=['#fffbe9','#f1e5c0','#bfae84'];
const z=a.quad({x:126,base:184,h:112,len:1.3,depth:.52,leg:.15,rump:1,neck:[-8,.55],neckW:[.6,.36],head:[24,.5],type:'bear',foot:'paw',shag:1,walk:.6,col:cr,legCol:cr,headCol:cr,footCol:['#e8dcb7','#b9a77c','#7f7050']});
 // fur lying back from the head, and a warm shade where the belly meets the legs
 a.clip(z.body,()=>{a.soft(190,160,70,14,'#9c8c63',.45,-4).soft(120,140,40,22,'#a89a70',.4,0).soft(246,104,20,30,'#fffdf4',.6,0)});
 a.fur(z.body,34,flow([[60,100,-70],[200,120,0],[250,100,10]]),8,'#9e8f66',.8,.42,{where:(x,y)=>y>104});
 a.fur(z.body,22,flow([[60,100,-70],[200,120,0]]),8,'#fffefa',.9,.7,{where:(x,y)=>y<124});
 // small round ear on the top of the head, pink-grey inside
 a.e(z.ear[0],z.ear[1],6.5,6,'#e8dcb3').e(z.ear[0]+1,z.ear[1]+1,3.2,3,'#a8926a');
 // the eye, black nose, a short mouth line under it
 a.eye(z.eye[0],z.eye[1],2.6,'#17110e');
 a.e(z.nose[0],z.nose[1],4.6,3.6,K,-20,.96).e(z.nose[0]-1.2,z.nose[1]-1.2,1.4,1,'#6d6661',-20,.8);
 a.line(S(z.mouth,false),'#5b4a40',1.2,.8);
 // fur on the head and neck, combed back
 a.clip(z.head,()=>{a.soft(z.at(.2,.5)[0],z.at(.2,.5)[1],14,8,'#fffdf4',.8,-10)});
 a.fur(z.head,14,flow([[40,40,-40],[70,60,-100]]),6,'#b3a37a',.8,.45,{where:(x,y)=>y<130});
 // big paws, toes split with a few curved lines
  list.push({id:'polar-bear',label:'Polar bear',finish:'vinyl',w:308,h:198,svg:a.out()});
}
{ // ---- walrus: checked: chest raised, thick folded neck, broad whisker pad, two ivory tusks hanging from it, body tapering to fan-shaped hind flippers. Not a slug: shoulder, flipper and tail leave the outline
const a=A(268,178),C=['#d9a27a','#a66a45','#5b3322'];
const hf=S([[214,136],[236,138],[250,126],[262,122,1],[256,138],[264,144,1],[256,152],[263,164,1],[242,170],[214,168]]);a.form(hf,['#a87352','#7d4c33','#452718'],{k:.25}).line;a.line('M224 150L254 131M224 154L257 146M224 160L255 161','#3b2015',1.6,.6);
const b=S([[58,12],[78,12],[94,24],[106,44],[128,54],[158,66],[188,84],[214,108],[232,134],[238,154],[228,166],[200,170],[160,171],[116,171],[84,169],[66,158],[56,138],[50,116],[46,96],[42,82],[30,72],[28,50],[38,26]]);
a.form(b,C,{k:.34,marks(){let d='',l='';for(const[x,y,w,h]of[[92,30,-44,46],[104,46,-54,46],[116,58,-58,56],[132,64,-58,76],[152,72,-44,58]]){d+=`M${x} ${y}q${w*.15} ${h*.75} ${w} ${h}`;l+=`M${x+4} ${y+3}q${w*.15} ${h*.75} ${w} ${h}`}a.line(l,'#e6b590',3,.55).line(d,'#4a281a',2.2,.6);
 a.line('M170 92q18 20 14 46M190 104q14 16 12 34M208 122q10 12 8 26M120 150q26 8 60 2','#4a281a',1.7,.4);a.fur(b,34,40,6,'#4f2c1c',1,.4,{gap:9,where:(x,y)=>x>100})}});
// near flipper, five long digits
const f=S([[90,122],[112,120],[124,136],[120,154],[104,166],[80,173],[54,174],[46,168],[62,160],[76,148],[84,134]]);a.form(f,['#b97e59','#8a5438','#4b2919'],{k:.22});a.line('M94 146q-14 16-42 23M102 148q-10 16-32 24M110 148q-6 14-20 22','#3b2015',1.6,.65);
a.line('M88 124q-2 12-13 24','#3b2015',2.2,.5);
// tusks, then the pad over their roots
for(const t of[[[52,76,9],[57,104,8],[66,134,2.5]],[[31,76,9],[28,104,8],[34,136,2.5]]]){const s=a.limb(t);a.form(s,['#fffdf2','#f1e6c8','#b59f74'],{k:.5})}
const m=S([[17,60],[22,48],[34,43],[48,46],[60,56],[63,70],[56,82],[44,86],[30,86],[18,78]]);a.form(m,['#f0c9a4','#cb946b','#7f5037'],{k:.3});a.line('M40 58q2 12-1 26','#5b3322',1.6,.6);
let w='',q='';for(let r=0;r<4;r++)for(let i=0;i<4;i++)for(const g of[-1,1]){const x=40+g*(5+i*4.6),y=59+r*5.6+i*.8;w+=`M${x} ${y}l${g*2.4} 6.500`;q+=`M${x} ${y}h.1`}a.line(w,'#fff2d8',1,.9).line(q,'#5b3322',1.8,.8);
a.p([[29,48],[36,44],[45,46],[46,52],[38,55],[30,53]],'#3a2017').e(34,50,1.8,1.3,'#120a07').e(41.500,50,1.800,1.300,'#120a07');
a.soft(60,38,12,8,'#5b3322',.5);a.eye(59,37,4.200,'#4a2a18');a.line('M52 32q6-5 13-1M53 43q6 3 12 0','#4a281a',1.600,.7);
list.push({id:'walrus',label:'Walrus',finish:'puffy',w:268,h:178,svg:a.out()});
}
{ // ---- narwhal: side view, drawn from its own outline. Checked: blunt round head, a long straight tusk from the upper lip, mottled grey-white back, pale belly, no back fin, a flat curved fluke, one small flipper
const a=A(328,138),G=['#3f4e58','#7d8b94','#dfe6e4','#f4f6f3'];
const body=S([[118,66],[122,52],[138,42],[162,36],[190,33],[214,37],[236,47],[252,57],[264,66],[268,74],[276,60],[290,48],[304,40,1],[310,46],[300,62],[296,72],[310,94,1],[300,100],[288,86],[272,88],[256,92],[236,98],[212,102],[186,104],[160,103],[136,98],[122,88],[116,78]]);
a.p(body,a.lg(0,32,0,104,[G[0],0],[G[1],.42],[G[2],.78],[G[3],1]));
a.clip(body,()=>{
 // mottled back: darker blotches along the top, tapering toward the fluke
 for(let i=0;i<18;i++){const u=122+i*8,v=40+((i*29)%11)*1.6+(i>9?6:0);a.e(u,v,4+(i%3)*1.4,2+(i%2)*.8,'#2c3941',(i*23)%40-20,.38+(i%4)*.06)}
 a.soft(190,46,40,8,'#ffffff',.5,0).soft(160,96,60,10,'#ffffff',.8,0).soft(220,94,50,8,'#ffffff',.6,0);
 a.soft(140,70,22,10,G[0],.4,0).soft(272,70,12,16,G[0],.35,0);
 // the belly seam and a faint lip line near the head
 a.line('M124 82Q150 92 214 96','#b9c5c8',1.1,.6);
 a.line('M128 62Q132 72 122 84','#2c3941',1.2,.55);
 a.fur(body,24,flow([[200,60,0],[260,70,0]]),5,'#c9d5d8',.8,.32,{where:(x,y)=>y>68});
});
// eye: small and dark, above the lip line
a.eye(152,58,3,'#15191c');
// one small flipper below the front
const fl=S([[168,94],[162,106],[150,112,1],[152,104],[164,92]]);a.p(fl,a.lg(150,92,168,112,G[1],G[0]));
// the tusk: long, straight, tapering to a point; the spiral shows as fine lines across it
const tk=[[124,66,4.6],[90,63,4.2],[56,61,3.4],[30,59,2.6],[12,57.5,1.4]];
a.limb(tk,'#efe5c6');a.line(S([[124,62],[60,58],[10,56]],false),'#b5a57c',1,.5);
for(let x=16;x<118;x+=8){const y=59.5+(x-16)*.04;a.line(`M${x} ${y-2.6}l-5 5`,'#9a8a62',1,.65)}
a.line(S([[120,63],[60,58]],false),'#ffffff',1,.5);
list.push({id:'narwhal',label:'Narwhal',finish:'foil',w:328,h:138,svg:a.out()});
}
{ // ---- harp seal pup: checked: round head turned to us, huge wet eyes, black nose over two whisker pads, plump body narrowing to hind flippers, clawed foreflipper. White on white: shaded blue-grey
const a=A(198,128),W=['#ffffff','#e9edee','#98a8b2'];
const hf=S([[166,98],[178,94],[186,82],[193,78,1],[191,94],[193,106,1],[186,117],[166,119]]);a.form(furry(hf,4,2,.5),['#dfe5e7','#b9c4ca','#74838d'],{k:.25});a.line('M172 104L189 86M172 109L189 104','#6a7882',1.300,.7);
const b=S([[84,38],[106,36],[134,44],[160,62],[178,86],[182,106],[170,119],[130,121],[84,122],[46,121],[26,116],[20,100],[28,82],[50,60]]);
a.form(furry(b,5,3.200,.7),W,{k:.36,marks(){const f=flow([[100,40,20],[160,70,45],[120,100,8],[50,100,20]]);a.fur(b,46,f,10,'#a9b7bf',1.100,.7,{gap:8});a.fur(b,30,f,9,'#ffffff',1.300,.9,{gap:9})}});
a.soft(66,92,42,15,'#7f909b',.55);
const fl=S([[96,86],[112,90],[118,104],[108,117],[90,123],[72,123],[70,117],[82,110],[90,100]]);a.form(furry(fl,5,2,.6),['#f7f9f9','#d5dcdf','#8797a2'],{k:.25});a.line('M75 122l-5 1.500M82 122l-4 2M90 121l-3 2.500','#39434a',2.200);
const f2=S([[30,104],[44,106],[48,116],[38,123],[20,123],[14,118],[22,112]]);a.form(furry(f2,5,2,.6),['#f2f5f5','#cfd7db','#8797a2'],{k:.25});a.line('M18 122l-5 0M24 123l-4 1','#39434a',2);
const h=S([[56,8],[76,12],[91,26],[97,46],[94,66],[82,82],[66,89],[50,90],[33,84],[21,70],[17,50],[22,30],[36,14]]);
a.form(furry(h,5,2.600,.4),W,{k:.24,marks(){a.fur(h,26,flow([[56,20,-90],[25,50,170],[90,50,10],[56,85,90]]),8,'#b3c0c7',1,.7,{gap:9})}});
for(const g of[-1,1]){const x=57+g*18.500;a.soft(x,49,14,14,'#8d9ca6',.55).e(x,49,9,9.800,'#14100f').e(x-3,45,3,3,'#fff').e(x+3.200,53,1.600,1.600,'#fff',0,.7);a.line(`M${x-7} ${34}q7-4 14 0`,'#a4b2ba',2,.7)}
for(const g of[-1,1]){const s=S([[57,62],[57+g*9,60],[57+g*17,67],[57+g*15,77],[57+g*7,80],[57,76]]);a.form(s,['#ffffff','#eef1f1','#a5b3bb'],{k:.3});let d='';for(let i=0;i<6;i++)d+=`M${57+g*(6+i%3*3.500)} ${67+(i/3|0)*4.500}h.1`;a.line(d,'#59656d',1.500,.8);a.line(`M${57+g*8} 69q${g*10} -1 ${g*18} 4M${57+g*8} 73q${g*9} 2 ${g*16} 8`,'#8c9aa3',.9,.9)}
a.p([[49,57],[57,55],[65,57],[63,63],[57,67],[51,63]],'#1b1716').e(54,59,2.400,1.200,'#8c8784',-15).line('M57 67v6','#4c4a4a',1.500);
list.push({id:'seal-pup',label:'Harp seal pup',finish:'puffy',w:198,h:128,svg:a.out()});
}
{ // ---- arctic fox: checked: short rounded ears, short muzzle, small dark eyes, body curled low with the brush wrapped round the front, all white shaded blue-grey. Not a cat: cheek ruff and tapering muzzle
const a=A(228,168),W=['#ffffff','#e8edf0','#8b9dab'];
const b=S([[88,54],[118,40],[152,42],[184,58],[206,86],[214,118],[206,146],[178,160],[120,162],[70,160],[42,146],[36,122],[46,96],[64,74]]);
a.form(furry(b,8,4.5,.7),W,{k:.36,marks(){const f=flow([[90,60,30],[150,46,10],[205,100,70],[120,120,20]]);a.fur(b,40,f,13,'#a3b2bd',1.200,.7,{gap:9});a.fur(b,34,f,12,'#fff',1.500,.9,{gap:11})}});
a.line(S([[196,84],[168,86],[148,102],[142,126]],false),'#8b9dab',2.400,.6);a.soft(166,96,22,20,'#fff',.8);
const t=S([[186,96],[208,96],[221,116],[220,142],[202,158],[166,164],[120,164],[76,163],[40,160],[16,150],[10,142],[28,134],[60,132],[100,134],[140,132],[166,120]]);
a.clip(b,()=>a.soft(100,132,78,12,'#6f8290',.6));
a.form(furry(t,8,5.5,.8),W,{k:.4,marks(){const f=flow([[210,110,110],[200,150,170],[120,150,182],[30,146,190]]);a.fur(t,50,f,15,'#9fafba',1.200,.8,{gap:8});a.fur(t,28,f,14,'#fff',1.600,.9,{gap:10})}});
// paws peep out over the tail
// head, turned to us
for(const g of[-1,1]){const e=S([[78+g*20,44],[78+g*33,34],[78+g*37,14],[78+g*29,7],[78+g*17,16],[78+g*8,34]]);a.form(furry(e,4,1.600,.4),['#fbfcfc','#dde4e8','#8496a4'],{k:.2});a.p([[78+g*21,38],[78+g*30,30],[78+g*31.500,16],[78+g*27,14],[78+g*19,24],[78+g*14,36]],'#a7a3a8','opacity=".75"')}
const h=S([[78,24],[96,27],[108,38],[114,54],[126,70],[120,82],[106,92],[96,100],[89,110],[78,114],[67,110],[60,100],[50,92],[36,82],[30,70],[42,54],[48,38],[60,27]]);
a.clip(b,()=>a.soft(80,104,50,18,'#6f8290',.6));
a.form(furry(h,5,3.600,.3),W,{k:.24,marks(){a.fur(h,38,flow([[78,30,-90],[40,70,160],[116,70,20],[60,95,130],[96,95,50]]),10,'#a6b5bf',1.100,.75,{gap:8})}});
a.form([[78,74],[85,78],[90,92],[86,105],[78,110],[70,105],[66,92],[71,78]],['#ffffff','#eef2f4','#a3b3bd'],{k:.3});
for(const g of[-1,1]){const x=78+g*18;a.soft(x,64,12,9,'#8296a4',.55);a.eye(x,64,4.600,'#7a5426');a.line(`M${x-g*8} 69q${g*6} -10 ${g*15} -7`,'#3a3535',1.900,.85)}
a.p([[70,93],[78,90],[86,93],[84,100],[78,104],[72,100]],'#1c1818').e(75,94.500,2.600,1.300,'#8c8a8c',-12).line('M78 104v4','#4c4a4c',1.500);
let d='';for(const g of[-1,1])for(const[y,k]of[[97,4],[101,7]])d+=`M${78+g*8} ${y}q${g*11} -1 ${g*20} ${k}`;a.line(d,'#8798a4',.9,.8);
list.push({id:'arctic-fox',label:'Arctic fox',finish:'vinyl',w:228,h:168,svg:a.out()});
}
{ // ---- beluga: checked: bulging melon over a short beak, creased bendy neck, low ridge instead of a fin, broad curled flippers, notched fluke. White: shaded blue-grey underneath. Not a balloon: neck dip and ridge
const a=A(288,128),W=['#ffffff','#e3ecf0','#7f9aab'];
const fk=S([[236,56],[252,48],[262,30],[274,12],[283,8,1],[282,30],[272,50],[274,58],[283,76],[284,98,1],[272,96],[258,82],[238,74]]);a.form(fk,['#f8fbfc','#cfdce3','#7390a1'],{k:.3});a.line('M246 62q16-6 30-42M248 66q14 4 28 24','#7390a1',1.400,.6);
const ff=S([[118,92],[138,92],[150,104],[146,116],[132,120],[118,110]]);a.form(ff,['#cad8df','#a6bbc6','#6b8798'],{k:.3});
const b=S([[14,62],[17,40],[30,22],[50,14],[68,18],[80,28],[94,30],[118,20],[152,14],[186,20],[216,34],[240,50],[250,62],[240,72],[214,80],[182,96],[146,108],[112,109],[84,100],[66,92],[48,92],[28,90],[14,86],[7,78],[8,70]]);
a.form(b,W,{k:.42,marks(){a.soft(56,34,34,16,'#fff',.9).soft(150,30,70,14,'#fff',.8);a.line('M80 30q-9 18-2 40M90 34q-8 22 2 52M100 34q-6 24 6 58','#7f9aab',2,.5).line('M83 32q-8 18-2 38M93 36q-7 22 3 50','#fff',2,.8);a.line('M128 20q30-9 62 5','#a9bdc8',2.500,.7).line('M120 98q40 6 84-14','#7f9aab',2,.35)}});
a.line(S([[7,76],[20,74],[34,76],[46,73]],false),'#5a7484',2.200,.9);a.line(S([[10,80],[24,79],[38,81]],false),'#fff',1.600,.8);a.line('M46 73q3 3 2 7','#5a7484',1.600,.6);
a.soft(52,60,9,7,'#7f9aab',.5);a.eye(52,60,3.300,'#2b2422');a.line('M45 54q7-4 14 0','#7f9aab',1.600,.7);
const nf=S([[82,86],[102,84],[114,96],[116,112],[106,122],[90,123],[74,116],[70,108],[80,104]]);a.soft(98,96,20,16,'#6b8798',.45);a.form(nf,['#ffffff','#dce7ec','#7893a3'],{k:.3});a.line('M94 98q-4 12-14 13M101 100q-2 12-10 18','#8ba3b1',1.300,.7);
list.push({id:'beluga',label:'Beluga whale',finish:'glitter',w:288,h:128,svg:a.out()});
}
module.exports=list;
