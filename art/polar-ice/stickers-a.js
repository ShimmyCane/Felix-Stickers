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
{ // ---- walrus: resting on its belly, chest raised. Checked: long ivory tusks from the upper lip, dense whisker pad, cinnamon-brown wrinkled skin, flippers folded at the front and back
const a=A(268,178),sk=['#c48a5a','#9a6640','#5a3a24'];
const body=S([[22,92],[28,70],[44,52],[72,42],[104,40],[140,44],[178,52],[212,66],[238,94],[250,124],[246,148],[230,164],[196,170],[140,172],[92,170],[64,162],[44,144],[28,122]]);
a.p(body,a.lg(60,40,180,170,[sk[0],0],[sk[1],.5],[sk[2],1]));
a.clip(body,()=>{
 a.soft(120,56,70,14,'#e0ad7c',.6,-6).soft(210,140,50,20,'#3d2415',.55,0).soft(100,160,110,12,'#2e1a10',.7,0);
 // wrinkles, folds across the neck and back, shaded dark
 a.line('M70 100Q96 92 120 98M150 84Q178 78 206 88M80 124Q110 118 136 126M170 118Q196 112 222 124M182 146Q204 140 226 146M58 140Q76 136 90 142','#3d2415',1.6,.7);
 a.line('M70 104Q96 96 120 102M150 88Q178 82 206 92M80 128Q110 122 136 130M170 122Q196 116 222 128','#e0ad7c',1,.55);
 // short sparse bristles
 a.fur(body,30,flow([[120,80,-30],[200,120,0],[40,120,-60]]),6,'#f0c79a',.7,.35,{where:(x,y)=>y<130});
});
// whisker pad: a field of small dots on the snout, lit from above
a.clip(body,()=>{a.soft(30,104,14,12,'#d9a36c',.55,0)});
for(let r=0;r<4;r++)for(let i=0;i<5;i++){const x=20+i*5+(r%2)*2.5,y=96+r*5;a.e(x,y,1.5,1.5,'#3b2415',0,.75).e(x-.5,y-.5,.6,.6,'#f2d6b0',0,.45)}
// the eye: small and dark, set into the wrinkles
a.eye(56,72,3,'#241710');
// the tusks: long, ivory, from the upper lip, curving down and forward
const tusk=S([[46,104],[40,118],[34,136],[26,156,1],[32,158,1],[40,138],[46,120],[54,108]]);
a.p(tusk,a.lg(26,104,54,158,['#fffaf0',0],['#eadcb8',.5],['#b29d70',1]));
a.line('M42 118Q37 136 33 150M46 116Q42 130 38 146','#9a8456',.9,.6);
const tusk2=S([[60,106],[58,122],[56,138],[54,150,1],[58,150,1],[62,132],[64,116]]);
a.p(tusk2,a.lg(54,106,64,150,['#fff8ea',0],['#e0d0a6',.5],['#a28e5e',1]));
// flippers: a folded one at the front, a paddle at the back
const fl=S([[118,134],[98,136],[78,146],[62,160,1],[76,162],[100,160],[122,156]]);
a.p(fl,a.lg(60,134,122,162,['#8c5a36',0],['#5e3a22',.6],['#3a2416',1])).line('M74 152Q96 146 118 146','#2a1a10',1.2,.7);
const bk=S([[226,138],[242,144],[256,158,1],[244,166],[226,162],[214,152]]);
a.p(bk,a.lg(214,138,256,166,['#8c5a36',0],['#5e3a22',.6],['#3a2416',1])).line('M224 150Q238 150 250 158','#2a1a10',1.2,.7);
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
{ // ---- harp seal pup: lying, white fluffy fur. Checked: large dark eyes, black nose, small foreflipper with claws, fluffy outline
const a=A(198,128),W=['#fbfbf7','#e4eaec','#b5c3c9'];
const body=S([[16,88],[22,68],[40,50],[64,44],[90,50],[118,52],[150,50],[176,62],[190,84],[188,104],[168,116],[120,118],[70,118],[36,114],[18,104]]);
const bs=furry(body,4,3,.7);
a.p(bs,a.lg(40,44,50,118,[W[0],0],[W[0],.36],[W[1],.7],[W[2],1]));
a.clip(body,()=>{a.soft(94,70,50,12,'#ffffff',.9,-4).soft(120,110,60,10,W[2],.7,0).soft(40,76,18,10,'#ffffff',.9,-20);});
a.fur(body,40,flow([[40,60,-40],[120,70,0],[180,90,10]]),7,'#c7d3d8',.8,.6,{where:(x,y)=>y>80});
a.fur(body,24,flow([[40,60,-40],[120,70,0]]),6,'#ffffff',.9,.8,{where:(x,y)=>y<76});
// large dark eye, catch-light, black nose
a.e(50,80,10.5,11,'#1c1615').e(50,80,8.4,9,'#2b2220').e(47.6,76.4,2.8,2.6,'#ffffff',0,.95).e(53,84,1.2,1.2,'#fff',0,.6);
a.e(24,88,4.2,3.6,'#17110f',-20);
a.line('M22 96Q28 100 36 98','#6a5e5a',1.1,.8);
// foreflipper with claws at the front bottom
const fp=S([[72,106],[80,112],[94,120],[104,124,1],[98,126],[84,124],[70,118]]);
a.p(fp,a.lg(70,106,104,126,['#fbfbf6',0],['#d7dee1',.6],['#9fb0b6',1]));
a.line('M96 122l5 2M100 120l5 3M104 118l4 3','#5c4d48',1.2,.85);
// a hind flipper at the far end
const hf=S([[168,104],[184,98],[196,104,1],[186,110],[170,114]]);
a.p(hf,a.lg(168,98,196,114,['#fbfbf6',0],['#c5d0d4',1]));
list.push({id:'seal-pup',label:'Harp seal pup',finish:'puffy',w:198,h:128,svg:a.out()});
}
{ // ---- arctic fox: seated and curled, all white in winter. Checked: short rounded ears, short muzzle, front paws under the chest, thick plumed tail wrapped round the feet with a white tip, grey-blue shade under the coat
const a=A(228,168),W=['#fbfcfb','#e0e6e8','#b4c1c8'];
const body=S([[62,88],[72,78],[90,72],[112,68],[132,68],[150,72],[168,80],[182,94],[190,110],[192,126],[190,140],[182,150],[166,156],[140,158],[112,158],[90,156],[74,150],[62,142],[58,130],[56,116],[56,102]]);
a.p(body,a.lg(56,68,192,158,[W[0],0],[W[0],.5],[W[1],.82],[W[2],1]));
a.clip(body,()=>{a.soft(120,92,40,16,'#ffffff',.9,0).soft(172,134,24,22,W[2],.7,0).soft(72,136,22,10,W[2],.6,-20).soft(110,146,70,8,W[2],.5,0)});
a.fur(body,30,flow([[120,80,20],[170,120,50],[80,120,-60]]),7,'#b9c6cc',.8,.5,{where:(x,y)=>y>110||x>160});
// front paws under the chest, small and dark-clawed
const pw=S([[72,144],[62,152],[52,156,1],[52,162,1],[74,160],[86,152]]);
a.p(pw,a.lg(50,144,86,162,[W[0],0],[W[1],.6],[W[2],1])).line('M56 158l-2 3M62 160l-1 3','#5c4d48',1,.8);
// tail, wrapped round in front of the feet, with its white tip at the far end
const tail=S([[178,122],[200,118],[216,128],[220,144],[210,156],[186,160],[150,160],[114,160],[94,158],[90,152],[108,150],[146,150],[178,146],[194,136],[190,128]]);
a.p(furry(tail,5,3,.6),a.lg(90,118,220,160,[W[0],0],[W[0],.5],[W[1],.8],[W[2],1]));
a.clip(tail,()=>{a.soft(160,154,50,6,W[2],.5,0)});
a.fur(tail,20,flow([[120,156,0],[200,130,-40]]),8,'#c9d3d8',.8,.6,{where:(x,y)=>y>146});
a.p(S([[90,156],[92,148],[104,146],[106,154],[98,160]]),'#ffffff');
// far ear, near ear: short and rounded
const far=S([[88,38],[96,16,1],[108,44]]),near=S([[66,40],[70,16,1],[92,34],[90,44]]);
a.p(far,'#c6d0d5').p(near,a.lg(66,16,92,40,[W[0],0],[W[1],1]));
a.p(S([[72,38],[74,24,1],[84,36]]),'#d2dadf');
// head: short muzzle, a black nose tip, dark eye
const head=S([[24,62],[34,50],[50,40],[70,34],[90,38],[104,52],[106,70],[92,84],[70,88],[50,82],[34,74]]);
a.p(head,a.lg(24,36,106,88,[W[0],0],[W[0],.55],[W[1],.85],[W[2],1]));
a.clip(head,()=>{a.soft(70,70,30,12,'#ffffff',.8,0)});
a.fur(head,14,flow([[70,60,-30],[40,60,20]]),6,'#c9d3d8',.7,.45,{where:(x,y)=>y>70});
a.e(34,60,4.2,3.4,'#17110f',-20).e(33,59,1.3,.9,'#6c6664',-20,.8);
a.line('M34 66Q46 72 58 66','#7c7070',1.2,.8);
a.eye(62,56,2.8,'#3a3430');
a.line('M54 50Q60 47 68 50','#8d9da4',1,.6);
list.push({id:'arctic-fox',label:'Arctic fox',finish:'vinyl',w:228,h:168,svg:a.out()});
}
{ // ---- beluga whale: all white, glitter. Checked: rounded melon forehead that bulges over a short snout, a bendy neck that dips behind the head, broad paddle flipper under the front, no back fin, two-lobed fluke, soft grey shade along the belly
const a=A(288,128),W=['#fbfdff','#e9f2f6','#b5cad4'];
const body=S([[18,76],[18,60],[30,38],[52,20],[84,10],[120,10],[150,22],[176,38],[196,50],[210,60],[212,72],[204,84],[184,94],[156,102],[124,110],[92,112],[62,110],[40,104],[26,94]]);
a.p(body,a.lg(20,10,20,112,[W[0],0],[W[0],.42],[W[1],.74],[W[2],1]));
a.clip(body,()=>{
 a.soft(70,38,30,14,'#ffffff',.9,-10).soft(150,44,44,10,'#ffffff',.85,8).soft(120,96,90,12,W[2],.75,0).soft(40,84,16,10,W[2],.5,-20).soft(190,76,20,6,W[2],.5,0);
 a.line('M22 80Q44 86 70 84Q96 82 120 88','#9fb7c2',1.2,.6);
 a.fur(body,18,flow([[60,40,-30],[140,50,20],[200,70,0]]),5,'#dfeaf0',.9,.45,{where:(x,y)=>y>60});
});
// broad flipper, paddle-shaped, below the front
const fl=S([[106,98],[98,114],[84,122],[66,122,1],[56,114],[64,104],[82,98]]);
a.p(fl,a.lg(56,98,106,122,['#fbfdff',0],['#e3edf2',.6],['#a9c3cf',1])).line('M96 108Q80 112 66 114','#9fb7c2',1,.6);
// fluke: two lobes, grey shade underneath
const fk=S([[210,64],[230,48],[252,36,1],[244,60],[256,86,1],[232,76],[214,76]]);
a.p(fk,a.lg(210,36,256,86,[W[0],0],[W[1],.6],[W[2],1])).line('M222 62Q236 60 246 56','#9fb7c2',1,.5);
// eye: a small dark bead set well back from the snout, under a soft brow
a.soft(54,52,14,6,'#ffffff',.9,-20);
a.eye(52,62,2.6,'#1c2a31');
list.push({id:'beluga',label:'Beluga whale',finish:'glitter',w:288,h:128,svg:a.out()});
}
module.exports=list;
