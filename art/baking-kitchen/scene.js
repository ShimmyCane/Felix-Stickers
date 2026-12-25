const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
// helpers: straight built edges use corner points (flag 1)
const rect=(x0,y0,x1,y1)=>S([[x0,y0,1],[x1,y0,1],[x1,y1,1],[x0,y1,1]]);
a.raw(`<rect width="1200" height="1200" fill="#efe2c6"/>`);

// 1. Back wall: cream plaster above y 520, pale sage tongue-and-groove boards from 520 down to the counter
a.p(rect(-20,-20,1220,520),a.lg(0,0,0,520,['#f9f2de',0],['#f2e7cd',.6],['#e6d7b5',1]));
a.soft(230,280,380,240,'#fffbe6',.6);
a.soft(640,330,170,110,'#e9d9b2',.28);a.soft(60,300,90,160,'#e9d9b2',.22);a.soft(520,470,60,50,'#e6d7b5',.3);
a.soft(776,400,36,130,'#8f7a55',.22);
{const bw=rect(-20,520,820,566);a.p(bw,a.lg(0,520,0,566,['#cbd8b8',0],['#a9bb93',1]));
 a.clip(bw,()=>{let d='',e='';for(let x=-20;x<820;x+=21){d+=`M${x} 520L${x} 566`;e+=`M${x+6} 520L${x+6} 566`}a.line(d,'#7f9470',2,.55).line(e,'#eef4e2',2,.5)});}

// 2. Window x 90-430, y 90-480: garden and sky outside, white frame, four panes, gingham curtains, sill and three herb pots
{const win=rect(90,90,430,480);
 a.p(win,a.lg(0,90,0,480,['#b7dbe9',0],['#dcefe8',.55],['#f1f6d9',1]));
 a.clip(win,()=>{a.soft(330,140,160,80,'#ffffff',.6);
  a.tree(140,430,260,['#5d8a46','#78a456','#98c172','#bdd98f'],{far:.3});
  a.tree(372,420,220,['#6b9752','#8db86b','#a9cd86','#c9e2a6'],{far:.5});
  a.p(S([[60,380],[130,362],[220,372],[300,354],[380,366],[460,376],[460,500],[60,500]]),'#7ea85f');
  a.p(S([[60,428],[150,418],[260,426],[370,416],[460,428],[460,500],[60,500]]),'#5f8c48');
  a.line('M60 440Q150 430 260 438T460 436','#c9dc92',3,.5);});
 a.line(win,'#fbf8f0',16).line('M260 90L260 480','#fbf8f0',11).line('M90 285L430 285','#fbf8f0',11);
 a.line('M266 92L266 478','#d8cfb8',3,.6).line('M92 291L428 291','#d8cfb8',3,.6);
 const curtain=(c,x0,x1)=>{a.p(c,'#f6efdc');a.clip(c,()=>{let v='',h='';for(let x=x0-10;x<x1+10;x+=14)v+=`M${x} 50L${x} 470`;for(let y=60;y<470;y+=14)h+=`M${x0-10} ${y}L${x1+10} ${y}`;a.line(v,'#a9c196',6,.5).line(h,'#a9c196',6,.4);});
  a.p(c,a.lg(x0,0,x1,0,['#6b5a40',0,0],['#6b5a40',.5,.22],['#6b5a40',1,0]));};
 curtain(S([[84,64,1],[152,64,1],[146,140],[132,230],[150,320],[134,410],[152,444],[120,452],[96,438],[92,330],[84,200]]),84,152);
 curtain(S([[436,64,1],[368,64,1],[374,140],[388,230],[370,320],[386,410],[368,444],[400,452],[424,438],[428,330],[436,200]]),368,436);
 a.line('M70 64L450 64','#c9a35a',5).e(64,64,7,7,'#b8934c').e(456,64,7,7,'#b8934c');
 const sill=rect(70,478,452,496);a.soft(260,500,200,12,'#8d7c5e',.25);a.p(sill,a.lg(0,478,0,496,['#fbf7ec',0],['#e4dac4',1]));a.line('M70 494L452 494','#b9ab8c',2,.6);
 const pot=c=>{a.soft(c,484,34,6,'#5b4a35',.35);
  a.p(S([[c-26,430,1],[c+26,430,1],[c+19,480,1],[c-19,480,1]]),a.lg(c-26,0,c+26,0,['#e9a77e',0],['#c8714a',.5],['#8e4a2c',1]));
  a.p(rect(c-30,424,c+30,438),'#d98a5e');a.e(c,424,24,5,'#4a3327');};
 // basil (left), chives (middle), thyme (right)
 pot(150);{const bas=S([[112,420],[116,392],[138,370],[164,370],[186,392],[188,420]]);a.p(furry(bas,6,5,.3),'#6fa255');a.fur(bas,30,-90,7,'#b6d88a',2.2,.8,{jit:30,gap:5});}
 pot(252);[[-104,'#6e9d4f'],[-94,'#7fae5c'],[-86,'#8bb866'],[-78,'#6e9d4f'],[-98,'#5f8f45']].forEach(([g,c])=>a.frond(252,426,86,g,c,{bend:12}));
 pot(340);{const th=S([[316,428],[320,412],[334,402],[352,406],[364,428]]);a.p(furry(th,5,4,.3),'#8aa95e');a.fur(th,14,-90,5,'#c7b6d8',2,.7,{jit:30,gap:5});}
 }

// 3. Shelf on the wall, right of the window: x 520-1130 at y 250 on two brackets, with bowls, jug, three jars, cups on hooks; second shelf at y 120 with plates on edge
{const shelf=rect(520,250,1130,268);
 a.soft(830,272,300,8,'#6b5a40',.35);
 a.p(S([[570,268,1],[604,268,1],[570,302,1]]),'#a88454');a.p(S([[1090,268,1],[1056,268,1],[1090,302,1]]),'#a88454');
 a.p(shelf,a.lg(0,250,0,268,['#f0d6a4',0],['#c9965c',1]));a.line('M520 264L1130 264','#8a6434',2,.6);
 const bowl=(x,b,w,h,col)=>{a.soft(x,b+1,w*.6,4,'#5b4a35',.35);
  a.p(S([[x-w/2,b-h*.8],[x-w*.4,b-h*.15],[x-w*.15,b],[x+w*.15,b],[x+w*.4,b-h*.15],[x+w/2,b-h*.8],[x,b-h*.8+w*.1]]),a.lg(x-w/2,0,x+w/2,0,['#fffaf0',0],[col,.5],['#d9c8a6',1]));
  a.e(x,b-h*.8,w/2,w*.12,'#faf4e4');a.e(x,b-h*.8,w*.4,w*.09,'#e4d6b8');};
 // stacked cream bowls
 bowl(606,250,70,26,'#f6eedd');bowl(606,226,58,20,'#f2e8d2');bowl(606,206,46,16,'#f8f2e2');
 // blue-striped jug
 {const jug=S([[692,250,1],[738,250,1],[744,220],[736,192],[724,180],[724,164,1],[712,164,1],[700,182],[690,208],[690,232]]);
  a.p(jug,a.lg(690,0,744,0,['#ffffff',0],['#f2ead6',.5],['#d7cdb4',1]));
  a.clip(jug,()=>{a.p(rect(680,204,760,214),'#4f7fb4','opacity=".85"');a.p(rect(680,226,760,234),'#4f7fb4','opacity=".85"');});
  a.line('M742 200Q768 196 764 226Q760 246 738 240','#d7cdb4',5);a.e(718,164,8,3,'#f7f0e0');
  a.soft(718,250,36,6,'#5b4a35',.3);}
 // three glass jars: flour, oats, beans, with contents inside
 const jar=(x0,x1,col,top,beans)=>{const j=S([[x0,250,1],[x1,250,1],[x1,192],[x1-2,178],[x1-5,170],[x0+5,170],[x0+2,178],[x0,192]]);
  a.soft((x0+x1)/2,252,(x1-x0)/2,5,'#5b4a35',.3);
  a.clip(j,()=>{a.p(rect(x0-2,top,x1+2,252),col);a.soft((x0+x1)/2,top,(x1-x0)/2,6,'#fff',.45);
   if(beans){for(let i=0;i<beans;i++)a.e(R(x0+6,x1-6),R(top+6,248),4.5,3.4,'#5a3520',R(0,180));}});
  a.p(j,a.lg(x0,0,x1,0,['#ffffff',0,.5],['#dfe8dc',.5,.25],['#ffffff',1,.55]));
  a.line(`M${x0+5} 200L${x0+5} 240`,'#ffffff',3,.7);
  a.p(rect(x0-3,160,x1+3,171),'#b97a4a');};
 jar(780,820,'#fbf6ea',206,0);jar(836,872,'#d8b98a',210,0);jar(888,924,'#7a4a2a',214,12);
 // row of cups on hooks under the shelf
 a.line('M606 292L1044 292','#9c7a50',5);
 const cup=(x,c)=>{a.line(`M${x} 292L${x} 297`,'#8a7050',2);a.p(rect(x-12,298,x+12,334),a.lg(x-12,0,x+12,0,['#fbf6ea',0],[c,.5],['#cbbd9c',1]));a.e(x,298,12,3.5,'#f7f0e0');a.line(`M${x+11} 305Q${x+24} 305 ${x+23} 318Q${x+22} 328 ${x+11} 326`,'#cbbd9c',4);};
 [[640,'#f6eedd'],[700,'#a9c3b0'],[760,'#f6eedd'],[820,'#e8c9a4'],[890,'#f6eedd'],[960,'#a9c3b0']].forEach(([x,c])=>cup(x,c));
 // second shelf with plates standing on edge
 const shelf2=rect(600,120,1130,134);a.p(S([[628,134,1],[660,134,1],[628,160,1]]),'#a88454');a.p(S([[1100,134,1],[1068,134,1],[1100,160,1]]),'#a88454');
 a.soft(860,136,260,6,'#5b4a35',.3);a.p(shelf2,a.lg(0,120,0,134,['#f0d6a4',0],['#c9965c',1]));
 [650,720,790,860,930].forEach((x,i)=>{a.e(x+3,80,30,40,'#cfc1a0');a.e(x,80,30,40,i===2?'#f0f2f0':'#fbf6ea');a.e(x,80,21,30,'#ece0c6');a.e(x-8,70,4,14,'#ffffff',0,.7);});}

// 4. Range cooker, right: x 800-1160, y 470-880, cream enamel, black hob, white tile niche, two ovens with glowing glass
{const tiles=rect(800,352,1160,470);a.p(tiles,a.lg(0,352,0,470,['#fdfbf4',0],['#f1ecdf',1]));
 a.clip(tiles,()=>{let d='';for(let y=352;y<470;y+=18)d+=`M800 ${y}L1160 ${y}`;for(let x=800;x<1160;x+=36)d+=`M${x} 352L${x} 470`;a.line(d,'#cfc6b1',2,.7);});
 a.soft(980,470,200,20,'#5b4a35',.25);
 a.p(rect(800,468,1160,504),a.lg(0,468,0,504,['#fbf6ea',0],['#e6dcc4',1]));
 a.p(rect(818,476,1142,496),a.lg(0,476,0,496,['#4a4644',0],['#262322',1]));
 [[858,486],[930,486],[1030,486],[1104,486]].forEach(([x,y])=>{a.e(x,y,20,6,'#1d1b1a');a.e(x,y,12,3.5,'#3a3634');});
 a.p(rect(800,504,1160,880),a.lg(0,0,0,880,['#f8f1df',0],['#eadfc7',.6],['#d9ccb0',1]));
 a.p(rect(800,504,1160,540),'#e6dac2');
 [[832,522],[866,522],[1094,522],[1128,522]].forEach(([x,y])=>{a.e(x,y,10,10,'#c9a35a');a.e(x,y,6,6,'#8f7438');a.line(`M${x} ${y}L${x} ${y-7}`,'#4a3c28',2,.8);});
 a.p(rect(816,556,1144,684),'#efe6d2');a.line('M816 556L1144 556','#ffffff',3,.8);
 a.p(rect(834,590,1126,660),a.lg(0,590,0,660,['#6b4a2c',0],['#3a2a1c',1]));
 a.p(rect(834,590,1126,660),a.rg(980,625,190,['#ffe2a0',0,.85],['#f09a4c',.65,.4],['#8a3e1c',1,.7]));
 a.line('M848 572L1112 572','#c9a35a',7);
 a.p(rect(816,700,1144,840),'#efe6d2');a.line('M816 700L1144 700','#ffffff',3,.8);
 a.p(rect(834,724,1126,812),a.rg(980,768,200,['#ffe2a0',0,.85],['#f09a4c',.65,.4],['#8a3e1c',1,.7]));
 a.line('M848 716L1112 716','#c9a35a',7);
 // brass rail with a checked tea towel hanging over the cooker front
 a.line('M840 432L1110 432','#c9a35a',6);
 {const tw=S([[1000,432,1],[1060,432,1],[1064,500],[1056,514],[1006,514],[998,500]]);a.p(tw,'#f4efe4');
  a.clip(tw,()=>{let d='',e='';for(let x=996;x<1070;x+=12)d+=`M${x} 432L${x} 520`;for(let y=440;y<520;y+=12)e+=`M990 ${y}L1070 ${y}`;a.line(d,'#b5533c',4,.45).line(e,'#b5533c',4,.4);});
  a.line('M1000 432L998 432','#b5533c',1);}
 a.p(rect(800,840,1160,880),'#b7a98c');}

// 5. Counter between window and cooker: x 0-800, top at y 560 (26 thick), sage cupboard doors, white sink and brass tap under the window
{const top=rect(-20,556,800,586);a.p(top,a.lg(0,556,0,586,['#f0d6a4',0],['#dcb37a',.6],['#c8945c',1]));
 a.clip(top,()=>{let d='';for(let i=0;i<9;i++){const y=558+i*3.2;d+=`M-20 ${y}Q300 ${y-2} 800 ${y+1}`}a.line(d,'#9c6a3a',1.5,.35);});
 a.line('M-20 586L800 586','#8a5a30',2,.7);
 a.e(300,571,70,11,'#f7f7f2');a.e(300,572,58,7,'#c9d2cc',0,.9);a.e(300,568,40,3,'#ffffff',0,.6);
 a.line('M300 556L300 512Q300 500 318 498','#c9a35a',7);a.e(300,552,9,4,'#b38c4a');a.line('M303 510Q306 502 316 500','#f3e0a4',2,.8);
 const cup=rect(-20,586,800,866);a.p(cup,a.lg(0,586,0,866,['#b7c7a3',0],['#9fb38a',.5],['#7f9470',1]));
 const runs=[[-20,185],[189,394],[398,603],[607,800]];
 // drawer front across the top of the run: lit top edge, shaded bottom edge, one brass pull per column
 const drw=rect(-20,602,800,642);a.p(drw,a.lg(0,602,0,642,['#c4d2b0',0],['#a3b68f',1]));
 a.clip(drw,()=>{a.line('M-20 604L800 604','#e8f1dc',2.5,.75);a.line('M-20 640L800 640','#55654a',3,.5);});
 // each door: a sunken panel with a lit top edge and a shaded bottom edge, and a brass pull near the seam
 runs.forEach(([x0,x1])=>{
  const cx=(x0+x1)/2;
  a.soft(cx+1,625,22,4,'#3f4c38',.3);a.line(`M${cx-17} 622L${cx+17} 622`,'#8f7438',4);a.line(`M${cx-17} 620.5L${cx+17} 620.5`,'#f3e0a4',1.4,.85);
  const pn=rect(x0+18,664,x1-18,834);a.p(pn,a.lg(0,664,0,834,['#b3c5a0',0],['#9bb188',1]));
  a.line(`M${x0+18} 665L${x1-18} 665`,'#e8f1dc',3,.8);
  a.line(`M${x0+18} 833L${x1-18} 833`,'#55654a',3,.55);
  const hx=x1-24;a.soft(hx+2,728,6,30,'#3f4c38',.3);
  a.line(`M${hx} 700L${hx} 740`,'#8f7438',5);a.line(`M${hx-1.5} 700L${hx-1.5} 740`,'#f3e0a4',1.6,.85);
 });
 // thin dark seams where the doors meet
 a.line('M185 642L185 852M189 642L189 852M394 642L394 852M398 642L398 852M603 642L603 852M607 642L607 852','#4f5e46',2,.5);
 // the counter lip throws a soft shadow down onto the drawer and doors
 a.clip(cup,()=>{a.soft(400,590,440,16,'#3f4c38',.45);a.soft(400,604,440,8,'#33402e',.3);});
 // sun from the left window: each door lit on its left edge, shaded on its right; the counter lip shades the doors below it
 a.soft(400,596,420,8,'#4f5e46',.35);
 for(const[x0,x1]of[[-20,185],[189,394],[398,603],[607,800]]){a.soft(x0+10,722,10,120,'#eef5e4',.28);a.soft(x1-6,722,9,120,'#4f5e46',.22);}
 a.soft(300,640,60,12,'#eef5e4',.25);
 a.p(rect(-20,850,800,866),'#5f6d55');}

// 6. Floor glimpsed at y 880-930: terracotta tiles, two rolls of floor, the nearer one lower and darker
{a.land([[-20,880],[1220,878]],['#e2a07e','#cf7c58','#a9573a'],{blades:0,bottom:935,horizon:430,mottle:4,mottleOp:.35});
 a.land([[-20,930],[300,924],[700,934],[1220,926]],['#d99272','#c46f4c','#9c5034'],{blades:0,bottom:1220,horizon:430,mottle:6,mottleOp:.35});
 let d='';for(let x=-400;x<1600;x+=130){d+=`M${x} 880L${600+(x-600)*1.8} 1220`}
 for(const y of[910,948,994,1050,1120,1200])d+=`M-20 ${y}L1220 ${y}`;
 a.line(d,'#f3d6bc',2,.45);
 a.soft(400,884,520,20,'#5b3a25',.45);}

// 7. The big table fills the bottom: top from its back edge at y 850 (x 60-1140) to beyond the bottom edge
{const tbl=S([[60,850,1],[1140,850,1],[1260,1220,1],[-60,1220,1]]);
 a.boards([[60,850],[1140,850],[1260,1220],[-60,1220]],10,['#e9c58e','#d4a467','#b98048'],{dir:'down'});
 a.clip(tbl,()=>{let d='';for(let i=0;i<22;i++){const x=R(-60,1140),y=R(860,1220),l=R(120,300);d+=`M${Math.round(x)} ${Math.round(y)}q${R(20,60)} ${R(-6,6)} ${l} ${R(-8,8)}`}a.line(d,'#9c6a3a',2,.32);
  for(let i=0;i<4;i++){const x=R(120,1000),y=R(900,1200);a.e(x,y,14,6,'#a8723e',0,.5).e(x,y,7,3,'#7a4f28',0,.6);}
  a.soft(560,860,600,20,'#6e4a2a',.5);
  // the window's slanted light across the table
  a.p(S([[520,850,1],[660,850,1],[1040,1220,1],[760,1220,1]]),'#fff6cc','opacity=".5"');
  a.soft(700,1000,180,120,'#fff8d8',.55);
  // soft scatter of flour in the middle with finger marks
  a.soft(580,1000,170,70,'#fffcf2',.85);
  for(let i=0;i<70;i++){const x=R(470,700),y=R(930,1060);a.e(x,y,R(1.5,4),R(1,2.6),'#fffdf5',0,R(.25,.6));}
  a.soft(600,1000,120,60,'#fffdf6',.5);
  a.line('M520 990Q538 980 552 992T586 996','#e4d2ae',3,.8).line('M610 1030Q626 1020 640 1034','#e4d2ae',3,.8).line('M560 1040Q574 1030 590 1042','#e4d2ae',2.5,.7);
  // folded linen cloth, lower left
  // a folded linen towel: a bottom layer, then the top fold a little smaller and offset, with a blue check hem
  a.soft(150,1110,150,44,'#6b4f2a',.35);
  const low=S([[30,1064],[120,1040],[250,1028],[270,1070],[262,1088],[160,1108],[44,1124]]);
  a.p(low,a.lg(40,1030,260,1118,['#e9dfc8',0],['#d8ccb0',1]));
  const top=S([[44,1044],[120,1026],[236,1014],[256,1040],[250,1062],[150,1080],[58,1094]]);
  a.p(top,a.lg(50,1018,240,1088,['#fbf7ee',0],['#f1e9d6',.6],['#e2d6ba',1]));
  a.clip(top,()=>{let d='';for(let i=0;i<4;i++){const y=1032+i*16;d+=`M${40+i*3} ${y+6}Q140 ${y-8} 260 ${y-14}`}a.line(d,'#9fb4c4',2.5,.22);});
  a.line('M58 1094Q150 1078 250 1060','#c9b994',3,.7);
  a.line('M44 1124Q150 1104 262 1088','#c9b994',2,.6);
  a.line('M236 1014L256 1040','#b8c8d4',3,.6);
  a.soft(160,1078,120,14,'#5b4a35',.25);
  a.soft(150,1114,110,8,'#5b4a35',.2);});
 // a wooden board at the right (880-1130, 930-1040)
 a.p(S([[880,938,1],[1130,930,1],[1132,1054,1],[880,1060,1]]),'#a87446');
 const bd=S([[880,934,1],[1130,926,1],[1130,1044,1],[880,1050,1]]);a.p(bd,a.lg(880,0,1130,0,['#e6bf86',0],['#d3a466',.5],['#c08a52',1]));
 a.clip(bd,()=>{let d='';for(let i=0;i<7;i++){const y=936+i*16,w=R(-7,7);d+=`M880 ${y}Q960 ${y+w} 1010 ${y-2+w/2}T1130 ${y-6}`}a.line(d,'#8a5a30',1.5,.4);a.soft(1000,1000,40,18,'#8a5a30',.25);a.e(1080,990,6,4,'#8a5a30',0,.7);});
 // a small heap of flour near the bottom right
 a.soft(1020,1166,90,20,'#6b4f2a',.3);
 a.p(S([[930,1170],[958,1134],[1000,1118],[1044,1130],[1072,1164],[1000,1180]]),a.lg(930,1118,1072,1180,['#fffdf6',0],['#f1ead8',.6],['#d9cfb6',1]));
 for(let i=0;i<10;i++)a.e(R(950,1050),R(1124,1160),R(3,6),R(2,3.5),'#fffdf5',0,.8);}

// 8. Overall warm light from the left window on the back wall
{
 a.clip(rect(-20,-20,800,560),()=>{a.p(S([[432,130,1],[480,126,1],[600,560,1],[520,560,1]]),'#fff6cc','opacity=".42"');a.soft(470,300,70,200,'#fffbe0',.45,20);});
 a.p(rect(-20,-20,1220,1220),'#fff3d0','opacity=".08"');}

module.exports=a;
