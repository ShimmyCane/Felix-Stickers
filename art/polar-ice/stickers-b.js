// Part b of Out on the Polar Ice: puffin, snowy owl, arctic tern, musk ox, arctic hare, icebreaker.
// Look: node tools/build_set.js polar-ice look b <folder>
const {S,A,R,furry,flow,mix,n}=require('../../tools/draw.js');
const list=[];
{ // ---- puffin, standing. Checked: black back and cap, white face and front, big deep bill in orange, grey-blue and yellow, short orange feet
const a=A(138,178),K=['#343d44','#1b2126','#0b0e11'],W=['#ffffff','#f1efe8','#c5c1b3'];
const bd=S([[36,34],[40,22],[48,14],[58,9],[70,8],[80,11],[88,18],[93,28],[95,40],[97,52],[101,64],[105,78],[108,96],[109,114],[107,130],[102,146],[96,158],[88,166],[78,170],[66,171],[54,169],[46,164],[40,156],[36,144],[34,128],[33,110],[33,92],[34,74],[35,54]]);
// orange feet first, behind the body
for(const x of[58,80]){a.line(`M${x} 158L${x-1} 170`,'#c9641c',4.4);a.p(S([[x-2,169],[x-13,172,1],[x-4,174,1],[x+9,172]]),'#f08a24');}
a.p(bd,a.lg(33,0,109,0,[W[0],0],[W[1],.3],[K[0],.5],[K[1],.85],[K[2],1]));
a.clip(bd,()=>{ a.soft(58,126,18,40,'#ffffff',.9,6).soft(96,120,8,40,'#000000',.4,-8).soft(56,160,30,8,'#e6e1d4',.5); a.soft(90,60,14,30,'#3d474f',.5,-18); });
// black cap, white face patch, eye
a.p(S([[36,34],[40,22],[48,14],[58,9],[70,8],[80,11],[88,18],[93,28],[84,30],[74,26],[62,28],[50,34],[40,42]]),K[1]);
a.p(S([[38,34],[50,32],[62,34],[72,40],[70,52],[58,58],[46,58],[38,50]]),a.lg(38,32,72,58,[W[0],0],[W[1],1]));
a.eye(60,44,3.2,'#2b2f33');
// black wing folded along the back, feather lines
const wing=S([[74,54],[92,62],[101,90],[103,120],[97,146],[86,140],[80,112],[72,82]]);
a.p(wing,a.lg(72,54,103,146,[K[0],0],[K[1],.6],[K[2],1]));
a.clip(wing,()=>{ a.line('M78 66Q92 80 100 110M80 82Q92 96 98 124M84 100Q94 112 98 138','#4e5963',1.2,.7); });
// big deep bill: orange base, yellow middle, grey-blue tip, ridge stripes
const bill=S([[42,24],[28,28],[12,40,1],[26,46],[40,52]]);
a.p(bill,a.lg(42,24,12,40,['#e8702e',0],['#f3a13c',.4],['#f7d35a',.68],['#7d939f',1]));
a.clip(bill,()=>{ a.line('M36 18L28 56M26 18L19 52M16 22L12 42','#7d939f',2.4,.85).line('M40 26L33 42','#c9521f',1.4,.55); });
list.push({id:'puffin',label:'Atlantic puffin',finish:'vinyl',w:138,h:178,svg:a.out()});
}
{ // ---- snowy owl, seen from the front, perched on a rock. Checked: round head with no ear tufts, yellow eyes, dark bill, bars on white, feathered feet
const a=A(158,208);
// rock first, so the feet rest on it
const rock=S([[16,172],[30,160],[60,154],[90,152],[122,156],[144,168],[150,186],[138,198],[90,204],[36,202],[20,194]]);
a.p(rock,a.lg(0,152,0,204,['#dbe4e8',0],['#a5b3bb',.5],['#6e7d86',1]));
a.clip(rock,()=>{ a.soft(60,156,40,8,'#ffffff',.9).soft(118,190,30,14,'#41505a',.5).line('M30 186Q70 180 140 186','#55656f',1.4,.6); });
// wings, folded, shaded, with bars
const wL=S([[52,80],[42,100],[40,134],[46,162],[58,166],[62,130],[64,98]]);
const wR=S([[120,80],[130,100],[132,134],[126,162],[114,166],[110,130],[108,98]]);
for(const w of [wL,wR]){ a.p(w,a.lg(40,80,66,166,['#fbfaf5',0],['#e5e1d6',.6],['#a79f90',1])); a.clip(w,()=>{ for(let i=0;i<6;i++) a.line(`M${n(w===wL?44:112)} ${n(104+i*11)}q10 3 20 0`,'#4c4337',2,.55); }); }
// body
const body=S([[54,70],[66,56],[86,50],[106,56],[118,70],[126,100],[128,134],[120,160],[104,172],[86,174],[68,172],[52,160],[44,134],[46,100]]);
a.p(body,a.lg(44,50,128,176,['#ffffff',0],['#fbfaf5',.45],['#e6e2d7',.8],['#b9b4a6',1]));
a.clip(body,()=>{ a.soft(70,110,14,40,'#ffffff',.9,4).soft(118,140,12,34,'#9b958a',.5,-6).soft(86,172,34,10,'#8f897c',.5);
  for(let r=0;r<10;r++){ const y=98+r*8; a.line(`M${n(52+(r%2)*5)} ${n(y)}q14 3 30 0 M${n(96+(r%2)*4)} ${n(y+2)}q12 3 26 -1`,'#3d3832',2.1,.6); } });
// head: round, pure white face
const head=S([[52,64],[58,44],[72,34],[86,32],[100,34],[114,44],[120,64],[118,82],[104,96],[86,100],[68,96],[54,82]]);
a.p(head,a.lg(56,34,118,100,['#ffffff',0],['#f7f5ef',.6],['#d4cfc2',1]));
a.clip(head,()=>{ a.soft(86,44,28,9,'#ffffff',.9).soft(108,84,12,14,'#a79f90',.45); for(let r=0;r<4;r++) a.line(`M${n(60+r*4)} ${n(78+r*3)}q4 2 8 0`,'#6a6357',1.4,.45); });
// yellow eyes, dark ring, small hooked bill
a.e(72,68,11,11,'#1e1a16').eye(72,68,8.4,'#f7c83b',undefined,{pupil:[.46,.5]});
a.e(100,68,11,11,'#1e1a16').eye(100,68,8.4,'#f7c83b',undefined,{pupil:[.46,.5]});
a.p(S([[80,76],[92,76],[88,88,1]]),a.lg(80,76,92,88,'#4b4640','#22201c'));
// feathered feet
for(const x of [76,98]){ a.p(furry(S([[x-9,166],[x+9,166],[x+10,176],[x,182,1],[x-10,176]]),3,2,.5),'#f3f1ea').line(`M${x-4} 180l-1 4M${x} 181l0 4M${x+4} 180l1 4`,'#3b3630',1.4); }
list.push({id:'snowy-owl',label:'Snowy owl',finish:'paper',w:158,h:208,svg:a.out()});
}
{ // ---- arctic tern, in flight. Checked: long pointed wing with five finger feathers, black cap on a round head, long slim red bill, forked streamers
const a=A(268,148),K='#15171b';
// tail streamers, forked, behind the body
const tail=S([[170,72],[190,74],[220,60],[244,42],[262,34,1],[244,64,1],[254,98,1],[226,86],[204,88],[186,90],[172,86]]);
a.p(tail,a.lg(170,34,262,98,['#f4f7f8',0],['#dfe6ea',.6],['#8f9ba4',1]));
a.line('M182 80Q210 72 248 48M182 84Q212 84 250 96',"#5e6a73",1,.6);
// far wing, low and dark, behind the body
const farW=S([[104,88],[116,102],[140,120],[166,134,1],[172,124],[160,110],[138,92]]);
a.p(farW,a.lg(116,88,170,134,['#a4afb7',0],['#7b8891',.6],['#4b5660',1]));
// body: round head, grey back, white belly
const body=S([[54,58],[56,48],[64,40],[76,38],[88,42],[100,50],[116,56],[134,60],[152,64],[168,68],[182,74],[190,80],[180,88],[164,92],[146,96],[126,98],[106,96],[88,92],[72,88],[60,80],[54,70]]);
a.p(body,a.lg(60,40,70,94,['#c7d0d6',0],['#b5c0c7',.35],['#f7fafb',.7],['#ffffff',1]));
a.clip(body,()=>{ a.soft(126,70,40,8,'#ffffff',.9).soft(110,46,30,6,'#8c97a0',.55).soft(66,60,12,14,'#ffffff',.6); });
// black cap down the nape, white cheek and forehead
a.p(S([[56,52],[62,40],[74,36],[88,40],[92,50],[78,50],[64,56]]),K);
a.p(S([[60,56],[72,52],[80,56],[78,66],[64,68]]),a.lg(60,52,80,68,['#ffffff',0],['#f1f5f7',1]));
// long slim red bill, a fine pale line along it
const bill=S([[58,56],[38,58],[22,62,1],[38,64],[58,66]]);
a.p(bill,a.lg(22,56,58,66,['#e0382a',0],['#b5201a',1]));
a.line('M56 61L30 61','#f78a7a',.8,.7);
// eye with a dark rim
a.eye(72,58,2.8,'#26241f');
// near wing, raised, leading edge to the tip, five finger feathers along the trailing edge
const wing=S([[106,68],[122,46],[142,28],[168,14],[200,2,1],[196,14],[206,16,1],[190,24],[196,30,1],[178,34],[184,40,1],[164,44],[150,58],[130,74],[112,82]]);
a.p(wing,a.lg(120,30,200,70,['#eef3f5',0],['#d1d9de',.55],['#8d9aa3',1]));
a.clip(wing,()=>{ a.p(S([[164,18],[200,4],[198,30],[178,48],[150,62],[140,50]]),'#55616b','opacity=".6"'); a.line('M122 62Q150 40 188 14M132 74Q160 56 186 40M150 60Q168 46 184 34','#6f7b85',1.2,.7); });
a.line('M106 68Q122 44 150 20Q176 6 200 4','#7f8b94',1.2,.8);
list.push({id:'arctic-tern',label:'Arctic tern',finish:'vinyl',w:268,h:148,svg:a.out()});
}
{ // ---- musk ox, side view. Checked: broad dark coat hanging to the knees, pale saddle, four short legs with dark hooves, horns from a boss on the forehead
const a=A(238,178),C=['#8a6a4c','#5c4130','#2e2017'],L=['#4a3428','#33241a','#1d140e'];
const hoof=x=>a.p(S([[x-8,174,1],[x-7,166],[x+7,166],[x+8,174,1]]),L[2]);
const far=[[94,128,12],[96,150,11],[96,164,10]], farH=[[178,124,12],[176,150,11],[174,164,10]];
const near=[[76,108,14],[75,150,12],[77,164,11]], nearH=[[198,108,14],[199,150,12],[200,164,11]];
a.limb(far,L[1]);hoof(96);a.limb(farH,L[1]);hoof(174);
// the coat: head, back, rump and a skirt that hangs almost to the knees, traced point by point
const coat=S([[34,96],[32,84],[40,70],[50,54],[64,46],[80,44],[110,38],[140,36],[170,38],[198,46],[218,58],[226,78],[224,102],[218,122],[212,138],[200,148],[186,140],[170,148],[152,138],[134,148],[116,138],[100,148],[84,136],[70,142],[56,130],[44,114],[38,104]]);
a.p(furry(coat,4.5,2.6,.6),a.lg(40,40,40,150,[C[0],0],[C[1],.5],[C[2],1]));
a.clip(coat,()=>{ a.soft(150,118,70,12,L[2],.6); a.soft(120,54,50,10,'#b7a585',.5);
  a.p(S([[118,62],[150,56],[186,58],[194,76],[160,84],[124,82]]),a.lg(120,56,190,84,['#d8c8a6',0],['#c4b08a',.6],['#a89070',1]),'opacity=".8"'); });
a.fur(coat,80,90,14,L[2],1.2,.5,{where:(x,y)=>y>60});
a.fur(coat,40,90,10,'#b08e66',1,.4,{where:(x,y)=>y>70&&y<130});
// near legs, in front of the skirt
a.limb(near,L[0]);hoof(77);a.limb(nearH,L[0]);hoof(199);
// boss on the forehead and the curved horns
a.e(64,50,7,6,L[2]);
const horn=[[62,50,7],[52,58,8],[42,70,7],[38,84,5],[40,90,3]];
a.limb(horn,'#efe4cc');a.limb(horn.map(p=>[p[0]-1.5,p[1]+1,p[2]*.45]),'#b9a585');
// eye, nostril, mouth
a.eye(56,70,2.8,'#2b1d12');
a.e(35,90,3,2,L[2]);
a.line('M36 98Q46 102 54 98','#1d140e',1.1,.7);
list.push({id:'musk-ox',label:'Musk ox',finish:'vinyl',w:238,h:178,svg:a.out()});
}
{ // ---- arctic hare, sitting up. Checked: upright body, long ears with black tips, long hind feet laid forward on the snow, white fur with soft shade
const a=A(138,188),F=['#ffffff','#eef2f4','#b7c3cc'];
// far ear, behind the head
const ear2=S([[74,52],[80,34],[84,18],[87,9,1],[93,12,1],[90,28],[88,44],[86,56]]);
a.p(ear2,a.lg(80,9,92,56,[F[0],0],[F[1],.5],[F[2],1]));
a.clip(ear2,()=>a.p(S([[70,0],[100,0],[100,20],[70,22]]),'#1d1b1d'));
// body, pear shaped, sitting, with the haunch low at the back
const body=S([[54,96],[62,90],[76,92],[90,100],[102,114],[112,130],[119,148],[124,164],[124,176],[116,180],[90,181],[62,180],[46,174],[38,162],[40,146],[44,128],[48,112]]);
a.p(body,a.lg(40,92,124,181,[F[0],0],[F[1],.5],[F[2],1]));
a.clip(body,()=>{ a.soft(70,118,18,30,'#ffffff',.9,10).soft(118,160,10,26,'#9aa9b4',.5,-8).soft(60,178,50,7,'#8a9aa6',.5); a.fur(body,30,(x,y)=>90,6,'#9fb0bb',.9,.4); });
// long hind foot: its own shape, lying forward on the snow, with a shadow where it leaves the haunch
const hf=S([[104,146,1],[116,160],[118,172],[110,180],[70,180],[40,180],[16,180,1],[8,177,1],[16,172],[40,172],[70,172],[98,169]]);
a.p(hf,a.lg(8,170,118,180,[F[0],0],[F[1],.6],[F[2],1]));
a.line('M16 172L96 169','#9aa9b4',1,.7).line('M10 177L14 178M16 178L13 175','#8a9aa6',1,.8);
// near ear, black tip
const ear=S([[52,58],[50,40],[50,22],[53,12,1],[60,10,1],[62,22],[66,40],[70,56]]);
a.p(ear,a.lg(50,10,70,58,[F[0],0],[F[1],.6],[F[2],1]));
a.clip(ear,()=>a.p(S([[30,0],[90,0],[90,20],[30,22]]),'#1d1b1d'));
// head: round, pale shade under the jaw
const head=S([[44,70],[46,60],[52,52],[60,48],[70,46],[80,48],[88,54],[94,62],[96,72],[94,82],[88,90],[78,96],[66,98],[54,96],[46,90],[43,80]]);
a.p(head,a.lg(46,46,96,98,[F[0],0],[F[1],.6],[F[2],1]));
a.clip(head,()=>{ a.soft(72,56,20,8,'#ffffff',.9); a.soft(84,86,14,10,'#9aa9b4',.4,0); });
a.eye(60,70,3,'#1e1a18');
a.p(S([[44,70],[41,73],[44,77],[48,75]]),'#c9a0a0');
// front paws, hanging down the chest
a.p(S([[62,132],[70,144],[72,160],[70,170],[62,172],[58,166],[56,150]]),a.lg(56,132,72,172,F[0],F[2]));
// short white tail tuft at the back
a.e(120,136,8,8,'#ffffff').soft(118,140,7,6,'#b7c3cc',.5);
list.push({id:'arctic-hare',label:'Arctic hare',finish:'vinyl',w:138,h:188,svg:a.out()});
}
{ // ---- icebreaker ship, side view, red hull with sloping bow, white superstructure, orange lifeboat, no lettering
const a=A(298,168),R1=['#e0523f','#b93a2c','#7d2219'],Wt=['#ffffff','#e7edf0','#aab6bd'];
// hull: sloping bow at left, flat deck, rounded stern at right
const hull=S([[16,96,1],[44,116],[72,134],[110,144],[236,146],[266,138],[284,120],[288,104,1],[272,104],[248,110],[56,108],[32,100]]);
a.p(hull,a.lg(0,96,0,146,R1[0],R1[1],R1[2]));
a.clip(hull,()=>{ a.p(S([[0,134],[300,134],[300,170],[0,170]]),'#2b3138'); a.soft(120,110,120,6,'#ffb4a6',.5); a.line('M0 133H300','#f0f4f5',1.4,.8); });
// white deck house and superstructure
const deck=S([[44,110,1],[46,96,1],[268,96,1],[272,110,1]]);a.p(deck,a.lg(0,94,0,110,Wt[0],Wt[1],Wt[2]));
const house=S([[84,96,1],[90,68,1],[204,68,1],[212,96,1]]);a.p(house,a.lg(90,60,212,96,Wt[0],Wt[1],Wt[2]));
const bridge=S([[104,68,1],[110,48,1],[190,48,1],[196,68,1]]);a.p(bridge,a.lg(104,46,196,68,Wt[0],Wt[1],Wt[2]));
// bridge windows and side windows
a.p(S([[112,54,1],[188,54,1],[188,62,1],[112,62,1]]),'#26343c');
a.line('M116 56.5H186','#8fb0bd',1,.7);
for(let i=0;i<6;i++){ const x=98+i*18; a.p(S([[x,78,1],[x+10,78,1],[x+10,86,1],[x,86,1]]),'#2b3a43'); }
a.line('M90 96H212M86 68H208','#c3ccd2',1.2,.9);
// radar mast and scanner
a.line('M150 48V16','#6f7880',3);a.line('M130 20H170','#5f6970',2.4);a.line('M138 26L162 26','#9aa4aa',1);a.e(150,14,4,2.5,'#d7dde1');
// one orange lifeboat hung on davits
a.line('M220 96L224 76M230 96L234 76','#5f6970',1.8);
const lb=S([[212,92,1],[222,100],[246,102],[258,92],[248,84],[220,84]]);a.p(lb,a.lg(212,84,258,102,'#f7a23a','#e07420','#b35514'));
a.p(S([[222,88,1],[246,88,1],[248,92],[222,92]]),'#7a3a12');
// hull edge highlight and rail
a.line('M46 108H270','#ffd7cf',1,.6).line('M46 96H270','#7d8891',1.2,.7);
list.push({id:'icebreaker',label:'Icebreaker ship',finish:'vinyl',w:298,h:168,svg:a.out()});
}
module.exports=list;
