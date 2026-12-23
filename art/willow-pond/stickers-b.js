// Beside the Willow Pond, part b: ducklings, mute swan, water vole, damselfly, tadpoles, toy boat.
// Look: node tools/build_set.js willow-pond look b <folder>
const {S,A,furry,n}=require('../../tools/draw.js');
const list=[];
{ // ---- ducklings: three in a row, facing left. Each is one plump outline: a round head, a short flat bill, a yellow breast and belly, a brown mantle over the back that ends in a small tail, orange feet. The two behind touch the one in front. Checked: head about as wide as the body is deep, bill flat and about a sixth of the head
const a=A(230,130),Br=['#9a7040','#5e4024','#3a2716'];
const duck=(x0,y0,k)=>{
 const t=p=>[x0+p[0]*k,y0+p[1]*k], g=(x,y)=>t([x,y]);
 const T=(pts,closed=true)=>S(pts.map(q=>[...t(q),...(q[2]?[1]:[])]),closed);
 const feet=T([[24,112],[38,112],[42,122],[26,124],[20,120]]), feet2=T([[46,112],[60,112],[64,122],[48,124],[42,120]]);
 const body=T([[12,30],[14,16],[24,6],[38,3],[49,8],[54,18],[55,30],[53,44],[60,54],[68,68],[73,84],[79,92,1],[74,104],[68,114],[56,122],[38,124],[22,120],[12,110],[9,94],[10,72],[11,52],[9,40]]);
 const bill=T([[12,24],[0,28,1],[0,33,1],[12,36]]);
 const mantle=T([[44,46],[54,52],[64,64],[72,80],[79,92,1],[70,95],[62,84],[52,72],[42,60],[36,52]]);
 const crown=T([[16,20],[24,10],[38,6],[48,10],[52,18],[44,16],[30,18]]);
 a.p(body,a.lg(...g(20,44),...g(62,118),['#fff7c6',0],['#f7d44a',.5],['#dea636',.86],['#b07a1c',1]));
 a.clip(body,()=>{a.soft(...g(24,104),14*k,10*k,'#b87a1c',.5,0).soft(...g(40,60),10*k,8*k,'#fffbe6',.9,0).soft(...g(18,44),6*k,6*k,'#fffbe6',.8,0)});
 a.p(feet,'#e8731e').p(feet2,'#e8731e');
 a.fur(body,18,-70,5*k,'#c98f22',.8,.4);
 a.p(mantle,a.lg(...g(36,46),...g(78,92),[Br[0],0],[Br[1],.6],[Br[2],1]));
 a.line(T([[44,58],[56,70],[64,84]],false),'#2a1c10',1.1*k,.7).line(T([[50,50],[62,62],[70,76]],false),'#c59a5a',1,.6);
 a.p(crown,a.lg(...g(16,6),...g(52,20),[Br[0],0],[Br[1],1]));
 a.line(T([[14,30],[30,26],[50,24]],false),Br[2],2.2*k,.85);
 a.p(bill,a.lg(...g(0,26),...g(12,36),['#ffb347',0],['#e8731e',1]));
 a.e(...g(30,30),3*k,3*k,'#1b130e').e(...g(29,29),1*k,1*k,'#fff').e(...g(24,40),5*k,3*k,'#f3a24a',0,.25);
};
duck(5,2,.98); duck(75,2,.98); duck(145,2,.98);
list.push({id:'ducklings',label:'Three ducklings',finish:'puffy',w:230,h:130,svg:a.out()});
}
{ // ---- mute swan, swimming left: a long S-neck thick at the chest and narrowing under the head, a deep orange bill with its black knob and a black lore round the eye, a breast that leads the body, the near wing lifted over the back with its scalloped tip toward the tail. Checked: head about a third of the neck's length, body twice as long as high
const a=A(270,240);
const body=S([[46,168],[58,150],[84,142],[120,140],[160,144],[200,150],[232,146],[254,132,1],[264,140],[258,164],[236,196],[200,216],[150,228],[100,232],[62,222],[40,200],[34,182]]);
const neck=S([[58,166],[56,140],[44,118],[50,96],[56,72],[50,50],[48,36],[62,30],[80,30],[84,46],[82,68],[76,92],[72,112],[82,136],[86,158],[76,172],[64,174]]);
const head=S([[42,26],[46,14],[56,6],[70,6],[80,14],[84,28],[78,40],[66,46],[52,44],[44,36]]);
const bill=S([[48,14],[30,14],[12,18],[6,28,1],[14,34],[32,34],[48,30]]);
const wing=S([[90,156],[110,138],[140,128],[176,124],[208,120],[236,114,1],[258,122],[248,128,1],[236,140],[222,134,1],[206,150],[190,146,1],[170,160],[150,156,1],[130,168],[104,170]]);
a.p(body,a.lg(0,140,0,232,['#ffffff',0],['#f6f9fb',.4],['#dfe7ee',.72],['#9fb0c0',1]));
a.clip(body,()=>{a.soft(150,226,100,12,'#7d93a6',.55,0).soft(64,192,26,14,'#c4d1dc',.5,0).soft(220,190,30,12,'#8fa3b5',.45,0).soft(118,150,40,7,'#ffffff',.9,0)});
a.fur(body,30,-20,6,'#cfdbe5',.9,.55,{where:(x,y)=>y>172});
a.p(neck,a.lg(44,30,88,174,['#ffffff',0],['#f4f8fa',.5],['#c9d6e0',1]));
a.clip(neck,()=>{a.soft(70,140,6,24,'#9fb1c1',.6,0).soft(52,100,5,18,'#ffffff',.8,0).soft(80,60,4,16,'#b3c2ce',.4,0)});
a.fur(neck,22,-70,5,'#b9c8d5',.9,.5);
a.p(head,a.lg(42,6,84,46,['#ffffff',0],['#eef3f6',.6],['#bccbd7',1]));
a.clip(head,()=>{a.soft(62,12,12,5,'#ffffff',.9,0).soft(72,34,9,7,'#b5c4d1',.5,0)});
a.p(wing,a.lg(90,118,258,170,['#ffffff',0],['#eef3f7',.5],['#aebfcd',1]));
a.line('M104 162Q146 146 210 136M112 156Q152 142 220 130M124 166Q164 152 226 140','#8ea3b5',1.1,.7).line('M216 134Q236 124 252 124','#8ea3b5',.9,.6);
a.p(bill,a.lg(6,14,48,34,['#ffb347',0],['#f08a24',.6],['#d8651a',1]));
a.e(52,15,6,5,'#1c1a18',-10,1).e(50,13,2,1.4,'#5b5552',-10,.8);
a.p(S([[46,30],[56,24],[66,24],[62,32],[52,36]]),'#2b2624','opacity=".85"');
a.e(68,26,3,3,'#120d0a').e(67,25,1,1,'#fff');
list.push({id:'swan',label:'Mute swan',finish:'vinyl',w:270,h:240,svg:a.out()});
}
{ // ---- water vole, facing left, sitting: one round outline from a blunt nose over the head and back to a broad haunch, a cream chest, a small ear sunk in the fur, a small dark eye, and two front paws gripping a green stem at its mouth. Checked: head and body are one shape, body about twice as wide as high, the stem is held, not stuck on
const a=A(170,130);
const body=S([[22,70],[24,56],[34,42],[48,34],[64,31],[80,36],[100,36],[120,40],[140,50],[156,64],[162,84],[158,104],[146,118],[124,124],[96,124],[74,116],[60,106],[46,100],[32,92],[22,84],[18,76]]);
const chest=S([[40,96],[60,106],[74,116],[96,122],[124,124],[108,106],[86,100],[62,92]]);
const foot=S([[108,118],[126,118],[132,124],[106,124]]);
const p1=S([[30,84],[38,78],[50,80],[52,92],[44,98],[32,96]]), p2=S([[46,88],[56,84],[66,88],[64,98],[54,100],[46,96]]);
a.e(60,33,5,3.5,'#6a4128');
a.p(foot,'#5e3d22');
a.p(body,a.lg(40,30,150,124,['#c8925e',0],['#a46a3c',.4],['#7a4a26',.8],['#4f2e18',1]));
a.clip(body,()=>{a.soft(64,50,22,12,'#e2b07a',.6,-20).soft(140,100,24,16,'#3a2212',.55,0).soft(120,118,40,8,'#2a180c',.5,0)});
a.fur(body,40,-25,6,'#4a2d17',1,.45).fur(body,30,-25,5,'#e2b483',.9,.3,{where:(x,y)=>y>60&&x>80});
a.p(chest,'#c9a076','opacity=".85"');
a.line('M68 40Q56 62 60 92','#3d2514',1,.35);
a.soft(50,72,12,8,'#d8a977',.45,0);
a.e(22,72,4.5,6.5,'#a86f60').e(20,70,1.8,2,'#e0a898',0,.8);
a.e(44,58,2.8,3,'#140d09').e(43,57,.9,.9,'#fff');
a.line('M20 74Q10 72 6 68M20 80Q10 82 6 84','#5b3d25',.9,.8);
a.line('M40 84Q30 60 22 38Q18 22 14 8','#4f8a2c',4.4,1).line('M38 84Q28 60 21 38Q17 22 13 10','#b8dc6a',1.2,.85);
a.p(S([[10,12],[15,6],[17,12],[13,14]]),'#efe8b8');
a.p(S([[21,42],[30,30],[42,24,1],[36,34],[28,46]]),a.lg(21,42,42,24,['#c4e47a',0],['#6fae3c',.6],['#3f7a25',1])).line('M24 42Q32 34 40 26','#e6f7b4',.9,.7);
a.p(p1,a.lg(30,78,52,98,['#f3dcc0',0],['#d7b48e',1])).p(p2,a.lg(46,84,66,100,['#f3dcc0',0],['#d7b48e',1]));
a.line('M38 92l-1 4M42 94l-1 4M58 92l-1 4M61 92l-1 4','#7a5a3c',1,.8);
list.push({id:'water-vole',label:'Water vole',finish:'vinyl',w:170,h:130,svg:a.out()});
}
{ // ---- banded damselfly, resting on two reeds. Foil: true colours only. Checked: a thin abdomen tapering to a point, big eyes on a small head, one pair of wings folded back over the body with the far pair just below, each with its dark pterostigma
const a=A(230,120);
a.line('M120 110L186 22','#4f7d33',3.6,1).line('M122 108L184 24','#b9de7c',1,.7);
a.line('M8 96L150 8','#4f7d33',5,1).line('M10 94L148 10','#b9de7c',1.4,.8);
a.p(S([[96,88],[118,74],[146,66,1],[120,80],[104,94]]),a.lg(96,66,146,94,['#9ccd5f',0],['#4f7d33',1]));
a.e(146,18,3.6,10,'#6b4420',-40,1);
const ab=S([[94,57],[124,59],[156,61],[188,63],[210,64],[222,65,1],[210,67],[188,67],[156,66],[124,67],[94,68]]);
a.p(ab,a.lg(0,56,0,74,['#8fd8ff',0],['#2e7fe0',.45],['#1a4fb0',.8],['#0c2c74',1]));
a.line('M112 59L110 67M128 60L127 67M144 61L143 67M160 62L160 67M176 63L176 67M192 64L192 67','#0b1e52',1.6,.9).line('M100 61Q150 59 214 64','#e3f4ff',1.2,.8);
const w2=S([[94,62],[116,54],[150,48],[178,47],[188,50],[168,56],[132,60],[104,66]]);
a.p(w2,a.lg(94,46,190,66,['#e6f6ff',0],['#a9d8f2',.6],['#6aa8d8',1]),'opacity=".85"').line(w2,'#2a5b8c',.8,.8);
const w1=S([[90,56],[112,44],[146,38],[180,36],[198,38],[192,44],[166,49],[128,55],[98,62]]);
a.p(w1,a.lg(90,40,198,60,['#f4fcff',0],['#c7e8fb',.6],['#8fc5ea',1]),'opacity=".9"').line(w1,'#2a5b8c',.9,.85);
a.line('M96 56Q130 48 190 42M104 60Q140 52 186 46','#2a5b8c',.7,.6);
a.p(S([[168,40],[178,37],[180,43],[170,46]]),'#0f2f73').p(S([[168,52],[176,50],[178,55],[169,56]]),'#0f2f73');
const th=S([[52,56],[62,53],[80,55],[94,60],[98,66],[88,72],[66,72],[54,68]]);
a.p(th,a.lg(52,52,98,72,['#7fd0ff',0],['#1f6fd1',.5],['#0a2d6e',1]));
a.line('M70 57L76 71','#4fd2a0',2,.9).line('M84 57L88 70','#4fd2a0',1.6,.7);
a.e(36,58,9,8,'#1d4fb8').e(34,55,7,6,'#3a8ff0').e(32,53,2.4,2,'#e8f7ff',-20,.95);
a.e(44,66,4,3.4,'#1d4fb8');
list.push({id:'damselfly',label:'Banded damselfly',finish:'foil',w:230,h:120,svg:a.out()});
}
{ // ---- a jam jar of tadpoles: glass with a string handle tied at the neck, green water under a pale surface line, six black tadpoles (round head, tail thinning behind), water weed rising from the base. Checked: the water fills the lower two thirds of the glass
const a=A(140,190);
const jar=S([[20,50],[18,64],[8,82],[6,130],[10,172],[24,184],[116,184],[130,172],[134,130],[132,82],[122,64],[120,50]]);
const lip=S([[16,34],[124,34],[126,52],[14,52]]);
const tad=(x,y,ang,L)=>{const c=Math.cos(ang/57.3),s=Math.sin(ang/57.3),ex=x-c*L,ey=y-s*L,mx=x-c*L*.5-s*3.5,my=y-s*L*.5+c*3.5;
 a.line(`M${n(x)} ${n(y)}Q${n(mx)} ${n(my)} ${n(ex)} ${n(ey)}`,'#121212',2.4,1);
 a.e(x,y,5.2,4.2,'#141414',ang,1).e(x+c*1.6,y+s*1.6-1,1.6,1,'#8fd39a',ang,.7)};
a.line('M30 36C28 14 46 6 70 6C94 6 112 14 110 36','#9c7a4e',2.6,1).line('M31 36C29 16 46 9 70 9C94 9 111 16 109 36','#e0c08a',.9,.8);
a.p(jar,a.lg(6,0,134,0,['#e6fbf2',0],['#c4e8d6',.5],['#f4fff9',.8],['#a6d2bf',1]),'opacity=".5"');
a.clip(jar,()=>{a.p(S([[0,76],[140,74],[140,190],[0,190]]),a.lg(0,74,0,184,['#b5e27a',0],['#72b04a',.35],['#3f8030',.8],['#224f1c',1]));
 a.line('M4 76Q40 70 72 76T140 76','#effff0',1.6,.9)});
a.line('M30 182C34 160 26 140 34 118C40 104 34 94 38 80','#3f8a3a',2.4,.9).line('M116 182C112 160 122 142 114 124C108 110 116 98 112 84','#3f8a3a',2.4,.9);
a.e(33,128,3.5,8,'#5fa84a',-30,.95).e(37,108,3,7,'#78bd5a',25,.95).e(113,134,3.5,8,'#5fa84a',25,.95).e(110,104,3,7,'#78bd5a',-25,.95);
a.e(60,150,2.2,2.2,'#ffffff',0,.5).e(96,164,1.6,1.6,'#ffffff',0,.5).e(72,118,1.8,1.8,'#ffffff',0,.5);
tad(44,110,-20,38); tad(96,94,-62,34); tad(72,146,8,36); tad(112,130,-150,30); tad(56,166,-4,30); tad(98,166,160,30);
a.p(lip,a.lg(14,34,126,52,['#e4ebe4',0],['#a9b4aa',.5],['#6b766c',1]));
a.e(64,40,4,3,'#a27a48',-20,1).e(76,40,4,3,'#8c6839',20,1).line('M70 38L70 44','#8c6839',1.5,.9);
a.line('M18 66Q14 110 16 160','#ffffff',3,.7).line('M124 74Q128 120 124 170','#ffffff',1.6,.5);
list.push({id:'tadpoles',label:'Jar of tadpoles',finish:'vinyl',w:140,h:190,svg:a.out()});
}
{ // ---- toy sailing boat, paper finish: red wooden hull with planks and a cream rail, a mast with a small red flag, a cream main sail and its boom, a jib running out to the bow, a string stay from the masthead. Checked: hull about 2.5 times as long as high, both sails on one mast
const a=A(170,210);
const hull=S([[8,152],[160,152],[164,156,1],[150,184],[136,200],[44,204],[12,176],[6,160]]);
a.p(hull,a.lg(0,152,0,204,['#e35f4f',0],['#c63b2e',.45],['#9b2619',.8],['#6e1a12',1]));
a.clip(hull,()=>{a.line('M4 166Q84 160 166 158','#7d1f15',1.1,.75).line('M4 180Q84 175 150 176','#7d1f15',1.1,.75).line('M18 194Q84 190 138 190','#7d1f15',1.1,.75).line('M6 158Q84 153 162 154','#f08b7e',1.2,.6).fur(hull,26,2,6,'#7d1f15',.9,.45).soft(80,190,60,10,'#5a1409',.5,0)});
a.p(S([[8,148],[160,148],[163,153],[160,156,1],[8,156]]),'#f3e6c8');
a.line('M10 150Q84 147 158 150','#fff8e6',1,.8);
a.line('M84 152L84 16','#7a5232',3.2).line('M82.5 152L82.5 18','#e9c79a',.8,.7);
a.p(S([[84,6],[102,10],[84,16]]),'#d8402f');
a.line('M84 146L34 144','#7a5232',3.2);
const ms=S([[84,18],[72,46],[56,82],[40,114],[32,140],[36,146,1],[84,146,1]]);
a.p(ms,a.lg(32,18,84,146,['#fffaf0',0],['#f2e3c4',.6],['#d9bf8f',1]));
a.clip(ms,()=>{a.soft(40,132,10,14,'#a8864c',.5,0).soft(70,60,8,40,'#fffdf6',.8,0).fur(ms,12,80,4,'#b89a66',.8,.4)});
a.line('M84 30Q62 70 48 130','#b89a66',.9,.7).line('M84 60Q66 96 60 138','#b89a66',.8,.6);
const jb=S([[88,20],[104,50],[124,84],[146,118],[152,128,1],[90,136,1],[88,90]]);
a.p(jb,a.lg(88,20,152,136,['#fffaf0',0],['#f2e3c4',.6],['#d9bf8f',1]));
a.clip(jb,()=>{a.soft(120,110,14,10,'#a8864c',.45,0).fur(jb,12,80,4,'#b89a66',.8,.4)});
a.line('M90 40Q110 80 146 122','#b89a66',.8,.6);
a.line('M84 18L160 150','#5b4632',.9,.7);
list.push({id:'toy-boat',label:'Toy sailing boat',finish:'paper',w:170,h:210,svg:a.out()});
}
module.exports=list;
