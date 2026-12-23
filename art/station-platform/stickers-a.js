const {S,A,R,n,mix}=require('../../tools/draw.js');
const list=[];
// draw something once at x0, then stamp copies of it along the same line
const buffers=(a,x0,x1,y,w)=>{const i='b'+(++gid);a.raw(`<g id="${i}">`);buffer(a,x0,x1,y);a.raw(`</g><use href="#${i}" transform="translate(${w} 0)scale(-1 1)"/>`)};
// identical gradients are written once
const art=(w,h)=>{const a=A(w,h),lg=a.lg.bind(a),seen={};a.lg=(...v)=>seen[JSON.stringify(v)]||(seen[JSON.stringify(v)]=lg(...v));return a};
let gid=0;
const stamp=(a,x0,xs,draw)=>{const i='w'+(++gid);a.raw(`<g id="${i}">`);draw(x0);a.raw('</g>');for(const x of xs)a.raw(`<use href="#${i}" transform="translate(${x-x0} 0)"/>`)};
const dots=(a,pts,c,w)=>a.line(pts.map(p=>`M${n(p[0])} ${n(p[1])}l.1 0`).join(''),c,w);
const box=(x0,y0,x1,y1)=>S([[x0,y0,1],[x1,y0,1],[x1,y1,1],[x0,y1,1]]);
const poly=(...p)=>S(p.map(q=>[q[0],q[1],1]));
const BR=['#ffeaa0','#d9a834','#8a621a'];                      // brass: lit, own, shade
const brass=(a,x0,y0,x1,y1)=>a.lg(x0,y0,x1,y1,[BR[0],0],[BR[1],.45],[BR[2],1]);
// one sprung buffer: shank from the beam at x0 to a round head at x1
const buffer=(a,x0,x1,y)=>{const d=x1<x0?1:-1;a.p(box(Math.min(x0,x1),y-3.5,Math.max(x0,x1),y+3.5),a.lg(0,y-4,0,y+4,'#8d9092','#232427'));
  a.p(S([[x1,y-10],[x1+d*4,y-9],[x1+d*5,y],[x1+d*4,y+9],[x1,y+10],[x1-d,y]]),a.lg(0,y-10,0,y+10,['#b9bcbd',0],['#53565a',.45],['#1d1e21',1]))};

/* steam-loco. Facts: (a) driving wheels share one radius and axle line, coupling rod joins their crank pins; (b) boiler is a horizontal cylinder, black smokebox at the front with a round door; (c) chimney over the smokebox, dome on the boiler's middle; (d) cylinder low at the front drives the rod; (e) cab behind the firebox with a roof, buffers both ends.
   Mistaken for: a toy tractor or traction engine. Prevented by: three equal spoked drivers on a rod, small leading wheel, buffers, long level boiler. */
{ const a=art(330,180),G=['#6fae7c','#24693f','#103420'];
// frames and dark underside
a.p(poly([30,104],[316,104],[316,122],[270,132],[90,132],[30,120]),'#1b1c1f');
buffers(a,28,7,113,330);
// cab and bunker
const bunk=poly([286,70],[314,72],[314,116],[286,116]);a.p(bunk,G[2]);a.line('M287 70H314',BR[1],3.5);
const cab=poly([222,36],[292,36],[292,116],[222,116]);a.p(cab,a.lg(222,36,292,116,[G[0],0],[G[1],.35],[G[2],1]));
a.line('M228 82H286V110H228Z','#e8c65a',1.8);
const win=S([[234,72,1],[234,52],[240,45],[254,44],[266,47],[270,54],[270,72,1]]);a.p(win,a.lg(240,44,266,72,'#0c1612','#2d4a3c')).line(win,BR[1],4).line('M240 68L258 48','#cfeede',2.5,.45);
a.p(S([[214,38,1],[218,29],[236,23],[258,21],[282,24],[300,31],[302,39,1]]),a.lg(0,21,0,39,['#7c8086',0],['#3a3c41',.5],['#17181b',1])).line('M222 31Q258 20 294 31','#c9ced3',1.6,.7);
// boiler
const bo=box(70,52,226,104);a.p(bo,a.lg(0,52,0,104,[G[1],0],['#9bd0a4',.2],[G[1],.48],[G[2],.86],['#1e4a30',1]));
a.line('M110 52V104M168 52V104M218 52V104','#e8c65a',3.2);
// smokebox on its saddle, round door with hinge straps
a.p(poly([44,92],[72,92],[78,104],[40,104]),'#222326');
const sm=S([[72,50,1],[46,50],[36,56],[30,66],[28,78],[30,90],[37,99],[46,103],[72,103,1]]);a.p(sm,a.lg(0,50,0,103,['#3c3e44',0],['#8b9097',.2],['#313338',.5],['#101113',1]));
a.line('M45 52Q33 62 33 77T45 101','#7d828a',2).line('M70 51V102','#6d727a',2.5).line('M30 66H52M30 90H52','#8b9096',2.5).e(32,78,4,4,'#e4e7ea');
// chimney, dome, valve
const ch=S([[42,52,1],[49,46],[51,38],[50,20],[47,14,1],[73,14,1],[70,20],[69,38],[71,46],[78,52,1]]);a.p(ch,a.lg(44,0,76,0,['#34363b',0],['#9298a0',.25],['#2d2f34',.6],['#0f1012',1]));
a.p(S([[44,14,1],[43,8],[49,6],[71,6],[77,8],[76,14,1]]),brass(a,44,0,76,0)).line('M46 9H72','#fff6cc',1.4,.8);
const dm=S([[118,55,1],[124,49],[125,36],[130,27],[141,23],[152,27],[157,36],[158,49],[164,55,1]]);a.p(dm,a.lg(122,0,160,0,['#c4922a',0],['#fff3b8',.22],['#d9a834',.55],['#6f4c12',1]));
a.line('M126 48Q141 52 156 48','#8a621a',1.6).soft(133,34,4,9,'#fffbe0',.9,15);
a.p(S([[192,53,1],[196,45],[195,36,1],[207,36,1],[206,45],[210,53,1]]),BR[1]).line('M197 37V50','#fff0b0',2);
// handrail
a.line('M46 68H220','#2c2410',3.6).line('M46 67H220','#f0dd9a',1.8);dots(a,[60,98,136,174,212].map(x=>[x,68]),'#d9a834',5);
// running plate and red valance, straight, clear above the wheels
a.p(box(28,104,316,110),'#27282c');a.p(box(28,110,316,116),'#c42d26');a.line('M30 105H314','#8b9096',1.2,.8);
a.p(box(22,100,34,128),'#c9342c').line('M24 104V125','#ff9a8a',1.5,.7);
// wheels
const RED={rim:['#ee5246','#8f1b17'],gap:'#1b1a1d',tyre:'#55575c'};
stamp(a,124,[186,248],x=>a.wheel(x,146,28,{...RED,spokes:12,tyreW:.14,spokeW:.08}));
a.wheel(52,155,19,{...RED,spokes:8,tyreW:.18,spokeW:.1});a.line('M31 152Q34 133 52 132Q68 133 73 148','#27282c',5).p(poly([43,114],[61,114],[56,157],[48,157]),'#27282c').e(52,155,4,4,'#c9ced3');
a.p(poly([36,120],[72,120],[61,154],[47,154]),'#1b1c1f').e(54,154,4.5,4.5,'#c9ced3').line('M34 143Q54 120 74 143','#27282c',4);
stamp(a,124,[186,248],x=>a.p(S([[x-18,135,1],[x-19,155,1],[x-23,146]]),'#a3231d'));
a.line('M124 156H248','#3a3d42',10).line('M124 155H248','#cdd2d6',5.5).line('M128 153.5H244','#fff',1.4,.8);
stamp(a,124,[186,248],x=>a.e(x,156,6,6,'#8d9298').e(x,156,3,3,'#2a2c30').e(x-1.5,154.5,1.3,1.3,'#fff'));
// cylinder, slide bar, connecting rod
a.line('M90 144L124 156','#3a3d42',7).line('M90 143L124 155','#d6dadd',3.5);
a.p(box(74,116,98,134),'#27282c');
const cy=S([[74,132,1],[96,132,1],[99,138],[99,150],[96,156,1],[74,156,1],[71,150],[71,138]]);a.p(cy,a.lg(0,132,0,156,[G[0],0],[G[1],.4],[G[2],1]));a.line('M78 132V156M93 132V156','#e8c65a',2.2);
list.push({id:'steam-loco',label:'Steam locomotive',finish:'vinyl',w:330,h:180,svg:a.out()});
}

/* tank-wagon (coal wagon). Facts: (a) open box of horizontal planks; (b) iron straps and corner plates bolted through them; (c) a side door with hinges at the bottom; (d) two axles, four spoked wheels held in axle guards under the frame; (e) sprung buffers both ends, coal in angular lumps heaped above the sides.
   Mistaken for: a farm cart or a crate of rocks. Prevented by: buffers, flanged railway wheels in axle boxes, black glossy coal. */
{ const a=art(230,140),W=['#d5a066','#a56f3e','#66401f'];
// coal heap
const heap=S([[25,56,1],[30,42],[42,39,1],[47,27],[62,26,1],[72,14],[88,16,1],[100,7],[118,9,1],[128,17],[142,12,1],[156,22],[162,30,1],[178,29],[188,40,1],[200,42],[206,56,1]]);
a.p(heap,a.lg(40,6,190,62,['#4a4d57',0],['#23252c',.5],['#0d0e12',1]));
a.clip(heap,()=>{const tone=['','',''];let face='',glint='';for(let r=0,y=16;y<60;y+=12,r++)for(let x=32+(r%2)*10;x<206;x+=20){const cx=Math.round(x+R(-4,4)),cy=Math.round(y+R(-4,4)),p=[[cx-R(8,12),cy+R(-2,4)],[cx-R(2,6),cy-R(5,9)],[cx+R(4,8),cy-R(3,7)],[cx+R(8,12),cy+R(0,4)],[cx+R(-2,3),cy+R(6,9)]].map(q=>q.map(Math.round));
  tone[(r+x)%3|0]+='M'+p.join(' ')+'Z';face+=`M${p[0]} ${p[1]} ${p[2]} ${cx},${cy}Z`;if(R()<.6)glint+=`M${p[1][0]+2} ${p[1][1]+1}L${p[2][0]-2} ${p[2][1]+1}`}
 ['#15161b','#262831','#383b45'].forEach((c,i)=>a.p(tone[i],c));a.p(face,'#767d8e','opacity=".55"').line(glint,'#e8eefb',1.8,.85)});
// buffers, body
buffers(a,24,6,100,230);
const bd=box(22,52,208,98);a.p(bd,a.lg(22,52,208,98,[W[0],0],[W[1],.4],[W[2],1]));
a.clip(bd,()=>{a.line('M22 64H208M22 75.5H208M22 87H208','#4a2c14',2.2).line('M22 66H208M22 77.5H208M22 89H208','#eec08a',1,.7);
 let d='';for(let i=0;i<30;i++){const x=R(24,196),y=54+11.5*(i%4)+R(1,9);d+=`M${n(x)} ${n(y)}q${n(R(4,8))} ${n(R(-1.5,1.5))} ${n(R(9,17))} 0`}a.line(d,'#6d431f',1,.6).soft(60,58,50,14,'#f7d3a0',.5).soft(190,96,45,18,'#3a200e',.5)});
a.p(box(20,49,210,55),'#a87240');
// ironwork: corner plates, door posts, braces, door hinges and catch
const iron='#2c2d31';
for(const x of[22,78,144,200])a.p(box(x,50,x+8,99),iron);
a.line('M30 60L74 95M200 60L156 95','#2a2b2f',4.5);
dots(a,[26,82,148,204].flatMap(x=>[58,70,82,93].map(y=>[x,y])),'#a9adb3',3.4);
a.line('M95 97V82M135 97V82','#232427',5);dots(a,[[95,84],[95,94],[135,84],[135,94]],'#a9adb3',2.6);a.line('M115 55V66','#232427',4).e(115,67,3.5,3.5,'#232427');
// frame, wheels, axle boxes on springs
a.p(box(20,97,210,106),'#27292d');a.line('M22 98.5H208','#8b9096',1.4,.8);
stamp(a,61,[169],x=>{a.wheel(x,115,21,{spokes:8,rim:['#e1e5e8','#777c83'],gap:'#1a1a1c',tyre:'#35363a',tyreW:.16});
 a.line(`M${x-11} 105L${x-5} 120M${x+11} 105L${x+5} 120`,'#232427',3.5).p(box(x-6,109,x+6,121),'#2b2d31').e(x,115,3.2,3.2,'#c9ced3');a.line(`M${x-17} 109Q${x} 103 ${x+17} 109`,'#6d7278',3)});
list.push({id:'tank-wagon',label:'Coal wagon',finish:'vinyl',w:230,h:140,svg:a.out()});
}

/* carriage. Facts: (a) long wooden body on two bogies of two wheels each; (b) maroon lower panels, cream window band; (c) curved roof with vents, overhanging the sides; (d) doors with brass handles and drop windows; (e) buffers and footboard.
   Mistaken for: a bus or tram. Prevented by: bogies with small flanged wheels, buffers, no front windscreen, square ends. */
{ const a=art(320,140),M=['#b0444c','#7c2230','#4a101d'],C=['#fdf3d6','#eeddb0','#c3a976'];
buffers(a,20,6,95,320);
const roof=S([[12,35,1],[18,20],[36,11],[80,7],[160,6],[240,7],[284,11],[302,20],[308,35,1]]);
a.p(roof,a.lg(0,6,0,35,['#d7dbdd',0],['#9aa0a5',.45],['#5c6167',1]));
a.clip(roof,()=>{a.line('M14 24Q160 16 306 24','#4f545a',1.5,.7).line('M24 15Q160 8 296 15','#f4f6f7',2.5,.8);for(const x of[62,114,206,258])a.line(`M${x} 7Q${x-3} 20 ${x} 35`,'#6b7076',1.5,.6)});
stamp(a,90,[160,230],x=>a.p(S([[x-9,9,1],[x-7,4.5],[x+7,4.5],[x+9,9,1]]),'#8b9197'));
const bd=box(18,32,302,98);a.p(bd,a.lg(0,32,0,98,[C[1],0],[C[0],.1],[C[1],.5],[M[1],.52],[M[1],.8],[M[2],1]));
a.clip(bd,()=>{a.soft(70,82,50,14,'#e0808a',.55).soft(302,65,24,50,'#2a0a12',.45).soft(160,33,160,6,'#5a4222',.6)});
a.line('M18 66H302','#e8c65a',2.6).line('M18 93H302','#e8c65a',1.4,.8);
// windows: tall glass, curtains tied back at each side under a pelmet
const glass=a.lg(0,38,0,62,'#2f4c5e','#8db4c2');
const wins=[[24,42],[50,82],[88,120],[126,148],[172,194],[200,232],[238,270],[278,296]];
for(const w of[18,32,22]){const same=wins.filter(q=>q[1]-q[0]===w);stamp(a,same[0][0],same.slice(1).map(q=>q[0]),x0=>{const x1=x0+w,c=Math.min(8,w*.3);
 const fr=S([[x0,63,1],[x0,41],[x0+4,37],[x1-4,37],[x1,41],[x1,63,1]]);a.p(fr,glass);
 a.line(`M${x0+w*.35} 61L${x0+w*.75} 42`,'#fff',2.5,.4);
 a.p(`M${x0} 38h${c}q0 9 ${2-c} 14q${c-2} 4 ${c-3} 11h${1-c}ZM${x1} 38h${-c}q0 9 ${c-2} 14q${2-c} 4 ${3-c} 11h${c-1}Z`,'#fbf1dc').line(`M${x0} 52h3M${x1} 52h-3`,'#c8402f',2.5).line(`M${x0+1} 40H${x1-1}`,'#fbf1dc',4);
 a.line(fr,'#7a4c22',2.8)})}
// doors: full height seams, lower panels, brass handles
for(const[x0,x1]of[[21,45],[151,169],[275,299]])a.line(`M${x0} 33V97M${x1} 33V97`,'#3d0d17',1.8).line(`M${x0+1.5} 34V96`,'#d98a8e',1,.6);
stamp(a,41,[155,279],x=>a.line(`M${x} 70V82`,'#6e4d12',4.6).line(`M${x} 70V81`,'#ffe690',2.4).e(x,70,3,3,'#e9bd48').e(x-.8,69.2,1.1,1.1,'#fff'));
for(const[x0,x1]of[[52,80],[90,118],[126,146],[174,194],[202,230],[240,268]])a.line(`M${x0} 72H${x1}V88H${x0}Z`,'#e8c65a',1.3);
// underframe, footboard, bogies
a.p(box(16,97,304,105),'#2b2d31');a.line('M128 106Q160 118 192 106','#232427',3).line('M140 106V111M180 106V111','#232427',3);
stamp(a,70,[250],c=>{a.p(box(c-12,103,c+12,111),'#1c1d20');stamp(a,c-21,[c+21],x=>a.wheel(x,118,17,{spokes:8,rim:['#e1e5e8','#777c83'],gap:'#1c1d20',tyre:'#3a3b40',tyreW:.18}));
 a.line(`M${c-28} 112H${c+28}`,'#222327',6).line(`M${c-27} 110.5H${c+27}`,'#9aa0a6',1.4).line(`M${c-9} 115q9 7 18 0`,'#8b9096',3);for(const x of[c-21,c+21])a.p(box(x-5,108,x+5,123),'#2b2d31').e(x,118,3,3,'#c9ced3')});
list.push({id:'carriage',label:'Railway carriage',finish:'vinyl',w:320,h:140,svg:a.out()});
}

/* guard-van. Facts: (a) short four-wheeled goods brake van, red planked body; (b) open veranda at an end with posts and rails under the overhanging roof; (c) stove chimney through the roof; (d) red tail lamp on a bracket at the rear; (e) long footboard, sprung buffers, spoked wheels.
   Mistaken for: a garden shed or a caravan. Prevented by: veranda rails, buffers, railway wheels, tail lamp. */
{ const a=art(220,150),Rd=['#f0685a','#cc2f29','#7e1513'];
buffers(a,22,6,108,220);
// stove chimney
a.p(box(146,11,158,36),a.lg(146,0,158,0,'#6d7076','#17181b'));a.p(S([[141,12,1],[145,6],[159,6],[163,12,1]]),'#2a2b2f').line('M144 9H158','#aab0b6',1.4,.8);
// body: planked, with the lookout standing out from the side
const bd=box(72,38,196,104);a.p(bd,a.lg(72,38,196,104,[Rd[0],0],[Rd[1],.4],[Rd[2],1]));
let d='',l='';for(let x=82;x<196;x+=10){d+=`M${x} 40V104`;l+=`M${x+2} 40V104`}a.line(d,'#7e1513',1.8,.8).line(l,'#ff9a86',1,.55);
a.line('M73.5 40V104M194.5 40V104','#2a1010',4);
const du=S([[109,42,1],[159,42,1],[159,66],[153,76,1],[115,76,1],[109,66]]);a.p(du,a.lg(109,42,159,76,'#e8493c','#951d19')).line(du,'#4a0b0a',2);
stamp(a,115,[137],x=>a.p(box(x,48,x+16,64),a.lg(x,48,x+16,64,'#e2f2f6','#5d8494')).line(`M${x} 48h16v16h-16Z`,'#f4ead2',3).line(`M${x+3} 61l7-10`,'#fff',2,.8));
stamp(a,80,[170],x=>a.p(box(x,48,x+18,70),a.lg(x,48,x+18,70,'#e2f2f6','#5d8494')).line(`M${x} 48h18v22h-18ZM${x+9} 48v22`,'#f4ead2',2.8));
// open veranda: end post, waist rail and bars, the sky shows through above
a.p(box(24,78,74,104),'#8d231e');a.line('M34 80V102M44 80V102M54 80V102M64 80V102','#4a0f0d',3);
a.line('M25 42V104M72 40V104','#232427',5.5).line('M23.5 76H72','#232427',6).line('M24 74.5H72','#c9ced3',1.6).line('M50 44V74','#e3b03c',3.5);
// roof runs out over the veranda
const roof=S([[14,45,1],[18,37],[50,28],[108,24],[166,28],[198,36],[202,45,1],[164,41],[108,39],[50,41]]);
a.p(roof,a.lg(0,24,0,45,['#e3e6e7',0],['#a3a9ae',.5],['#55595f',1])).line('M22 36Q108 22 194 36','#fff',2,.7).line('M16 44Q108 36 200 44','#3f4247',2,.8);
// tail lamp
a.line('M195 64H203M195 80H203','#232427',3.5);a.p(S([[198,62,1],[201,55],[207,55],[210,62,1]]),'#232427').p(box(199,62,214,83),'#2d2f34');
a.e(207,72,6.8,6.8,'#e9bd48').e(207,72,5.2,5.2,a.rg(205,70,7,['#ffd9a0',0],['#ff3b25',.45],['#8a0d08',1])).e(205.5,70,1.6,1.4,'#fff');
// underframe, wheels, axle guards, footboard
a.p(box(20,102,200,112),'#27292d').line('M22 103.5H198','#8b9096',1.4,.8);
stamp(a,58,[162],x=>{a.wheel(x,123,21,{spokes:8,rim:['#e1e5e8','#777c83'],gap:'#1a1a1c',tyre:'#35363a',tyreW:.16});
 a.line(`M${x-11} 111L${x-5} 128M${x+11} 111L${x+5} 128`,'#232427',3.5).p(box(x-6,117,x+6,129),'#2b2d31').e(x,123,3.2,3.2,'#c9ced3')});
a.line('M94 111V133M126 111V133','#232427',3).p(box(82,131,138,137),'#8d5d32').line('M83 132H137','#c99862',1.4);
list.push({id:'guard-van',label:'Red guard\'s van',finish:'vinyl',w:220,h:150,svg:a.out()});
}

/* suitcase. Facts: (a) box wider than tall with rounded corners and a lid seam; (b) stitched leather handle on two brass mounts; (c) two straps with buckles round the body; (d) brass corner caps and two latch locks; (e) worn leather, darker at edges, pale scuffs, paper labels.
   Mistaken for: a satchel or briefcase. Prevented by: deep body, two full straps, corner caps, travel labels. */
{ const a=art(180,140),L=['#dfa869','#b9773d','#77441b'];
// handle: a flat leather grip held by a ring at each end
const h=S([[60,37],[63,17],[73,9],[90,8],[107,9],[117,17],[120,37]],false);a.line(h,'#3f1f0a',12).line(h,'#8d5126',8).line(S([[72,10],[90,8.5],[108,10]],false),'#efc48e',2.4,.9);
stamp(a,61,[119],x=>a.p(box(x-9,29,x+9,36),brass(a,x-9,29,x+9,36)).line(`M${x-4} 29v-5h8v5`,'#c49428',3));
// top face and front
const top=S([[8,50,1],[13,39],[24,34,1],[156,34,1],[167,39],[172,50,1]]);a.p(top,a.lg(0,34,0,50,'#f0c590','#c98a4c'));
const bd=S([[8,49,1],[172,49,1],[173,90],[172,124],[169,131],[161,135],[90,135],[19,135],[11,131],[8,124],[7,90]]);
a.p(bd,a.lg(20,48,150,140,[L[0],0],[L[1],.45],[L[2],1]));
a.clip(bd,()=>{for(const[c,w]of[['#7c481f',6],['#eec18a',4]]){let m='';for(let i=0;i<24;i++)m+=`M${Math.round(R(12,168))} ${Math.round(R(54,130))}l${Math.round(R(2,8))} ${Math.round(R(-2,2))}`;a.line(m,c,w,.3)}
 a.soft(48,62,42,14,'#ffe0b4',.6).soft(176,100,20,54,'#3a1a04',.55).soft(90,139,92,13,'#3a1a04',.6);a.line('M7 66H173','#4e2a10',2.5).line('M7 68.5H173','#f2c791',1.2,.8)});
a.line('M14 55V127M166 55V127M16 129H164M16 55H164','#fbe3bd',1.3,.75,'stroke-dasharray="4 4"');
// travel labels
a.raw('<g transform="rotate(-9 62 104)">');a.e(62,104,17,12,'#f4ead2').e(62,104,13,8.5,'#2f8f9d').line('M53 107l6-7l4 4l4-6l5 9Z','#f7f3e4',2);a.raw('</g>');
a.raw('<g transform="rotate(8 93 87)">');a.p(box(79,76,107,98),'#c8402f').line('M82 82H104M82 87H104M82 92H104','#f9e9c4',2.6);a.raw('</g>');
a.e(115,115,12,12,'#e9b93a').e(115,115,8.5,8.5,'#f7eccb').p(poly([115,108],[117,113],[122,113],[118,117],[120,122],[115,119],[110,122],[112,117],[108,113],[113,113]),'#35628f');
// two straps running over the top, each with a buckle
stamp(a,28,[139],x=>{const st=S([[x,49,1],[x+4,34,1],[x+16,34,1],[x+13,49,1],[x+13,135,1],[x,135,1]]);a.p(st,a.lg(x,0,x+16,0,'#9a5a28','#4a2609')).line(`M${x+3} 52V132M${x+10} 52V132`,'#e8bd85',1,.8,'stroke-dasharray="3 3.5"');
 const bk=`M${x-2} 74H${x+15}V89H${x-2}Z`;a.line(bk,'#7a5414',4.5).line(bk,'#f0cc62',2.4).line(`M${x+6.5} 74V88`,'#fff0b0',2.4)});
// corner caps: one drawn, mirrored to the other three
a.raw('<g id="cc">');a.p(S([[8,120,1],[16,128],[25,135,1],[14,133],[9,129]]),brass(a,8,120,22,136)).p(S([[8,50,1],[25,50,1],[17,55],[11,61],[8,68,1]]),brass(a,8,50,22,66));a.e(12,54,1.4,1.4,'#6d4a10').e(12.5,129,1.4,1.4,'#6d4a10');
a.raw('</g><use href="#cc" transform="translate(180 0)scale(-1 1)"/>');
// latches across the lid seam
stamp(a,66,[114],x=>a.p(box(x-7,59,x+7,69),brass(a,x-7,59,x+7,69)).p(S([[x-5,69,1],[x+5,69,1],[x+4,77],[x,79],[x-4,77]]),brass(a,x-5,69,x+5,79)).e(x,73.5,1.8,1.8,'#5a3d0c').line(`M${x-5} 61.5H${x+3}`,'#fff6c8',1.4,.9));
list.push({id:'suitcase',label:'Leather suitcase',finish:'vinyl',w:180,h:140,svg:a.out()});
}

/* pocket-watch. Facts: (a) round gold case, much thinner than wide; (b) winding crown at twelve with a ring bow; (c) chain of interlocked links ending in a T-bar; (d) white dial, twelve hour marks and finer minute marks; (e) two blue hands from one centre, hour shorter, small seconds dial above six.
   Mistaken for: a wall clock or a compass. Prevented by: knurled crown, bow ring and chain. */
{ const a=art(130,190),cx=61,cy=128,gold=['#fff2ac','#e0ad30','#8a5f12'];
// chain: a run of links from the bow over to a T-bar
const path=[[64,34],[70,18],[84,9],[100,10],[112,20],[118,36],[117,52],[114,66],[116,80]];
const pts=[];for(let i=0;i<path.length-1;i++){const p=path[i],q=path[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]);for(let t=0;t<l;t+=1)pts.push([p[0]+(q[0]-p[0])*t/l,p[1]+(q[1]-p[1])*t/l])}
a.raw('<defs>'+[6,3].map(w=>`<g id="k${w}"><ellipse rx="6.5" ry="${w}" stroke="#7a5310" stroke-width="4.6"/><ellipse rx="6.5" ry="${w}" stroke="#f3cb52" stroke-width="2.6"/></g>`).join('')+'</defs>');
let k=0;for(let i=5;i<pts.length-4;i+=8,k++){const p=pts[i],q=pts[i+4],g=Math.atan2(q[1]-p[1],q[0]-p[0])*57.3,w=k%2?3:6;
 a.raw(`<use href="#k${w}" transform="translate(${n(p[0])} ${n(p[1])})rotate(${Math.round(g)})"/>`)}
a.line('M116 78V88','#8a5f12',5).line('M106 90L124 87','#6d4a0e',8).line('M106.5 89.5L123.5 86.8','#f3cb52',5).line('M108 88L121 86','#fff6c0',1.6);
// bow ring and crown
a.e(61,45,13,14,'none');a.raw('<ellipse cx="61" cy="46" rx="13" ry="13" stroke="#7a5310" stroke-width="7.5"/><ellipse cx="61" cy="46" rx="13" ry="13" stroke="#f0c448" stroke-width="4.5"/>');a.line('M51 42Q54 34 62 34','#fff6c4',1.8);
a.p(box(54,66,68,78),brass(a,54,0,68,0));const cr=S([[48,57],[52,53],[70,53],[74,57],[74,65],[70,68],[52,68],[48,65]]);a.p(cr,a.lg(48,0,74,0,[gold[1],0],[gold[0],.3],[gold[1],.6],[gold[2],1]));a.line('M53 55V66M57 54V67M61 54V67M65 54V67M69 55V66','#8a5f12',1.4,.8);
// case
a.e(cx,cy,55,55,a.lg(16,83,108,175,[gold[0],0],[gold[1],.42],[gold[2],.85],['#c4922a',1]));
a.e(cx,cy,49,49,a.lg(20,88,104,170,['#8a5f12',0],['#f4d162',.6],['#fff0ae',1]));a.e(cx,cy,45,45,'#a9781c');
a.e(cx,cy,43,43,a.rg(cx-14,cy-16,66,['#ffffff',0],['#fbf6e8',.6],['#dcd0b4',1]));
let h='',m='';for(let i=0;i<60;i++){const g=i*Math.PI/30,c=Math.sin(g),s=-Math.cos(g);if(i%5)m+=`M${n(cx+c*39)} ${n(cy+s*39)}L${n(cx+c*40.5)} ${n(cy+s*40.5)}`;else h+=`M${n(cx+c*(i%15?33:30))} ${n(cy+s*(i%15?33:30))}L${n(cx+c*40)} ${n(cy+s*40)}`}
a.line(m,'#4a4438',.8,.8).line(h,'#1f1b16',3);
a.e(cx,cy+19,9.5,9.5,'#efe8d6').line(`M${cx} ${cy+11}v2M${cx} ${cy+25}v2M${cx-8} ${cy+19}h2M${cx+6} ${cy+19}h2`,'#4a4438',1).line(`M${cx} ${cy+19}l4 -6`,'#1d3f9c',1.3);
// hands: ten past ten
a.line(`M${cx} ${cy}L${cx-20} ${cy-12}`,'#12286e',5).line(`M${cx} ${cy}L${cx-19} ${cy-11.6}`,'#3c6ad8',2).e(cx-16,cy-9.6,4,4,'#1d3f9c').e(cx-16,cy-9.6,1.6,1.6,'#fbf6e8');
a.line(`M${cx-4} ${cy+3}L${cx+29} ${cy-18}`,'#12286e',3.6).line(`M${cx} ${cy}L${cx+27} ${cy-17}`,'#3c6ad8',1.3);
a.e(cx,cy,4.5,4.5,'#d9a834').e(cx,cy,1.8,1.8,'#3c2706');
// glass and case glints
a.line(`M${cx-37} ${cy-7}Q${cx-30} ${cy-32} ${cx-5} ${cy-38}`,'#ffffff',4,.75).line(`M${cx-50} ${cy+6}Q${cx-48} ${cy-36} ${cx-12} ${cy-51}`,'#fffbe0',3,.9).line(`M${cx+50} ${cy+12}Q${cx+38} ${cy+46} ${cx+4} ${cy+52}`,'#fff0b0',2,.7);
list.push({id:'pocket-watch',label:'Pocket watch',finish:'foil',w:130,h:190,svg:a.out()});
}
module.exports=list;
