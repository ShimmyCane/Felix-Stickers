// Grass-airfield stickers, part a: a biplane, an airliner, a glider, a rescue helicopter, a hot-air balloon and a seaplane.
// Look: node tools/build_set.js grass-airfield look a <folder>
const {S,A,R,furry,flow,mix,n,inPoly}=require('../../tools/draw.js');
const list=[];
{ // Red biplane, side view facing left. Open cockpit trainer: two wings joined by interplane struts and crossed wires,
  // round cowl engine with cylinders, two-blade wooden prop, spoked wheel on a V undercarriage, tail skid, fin and tailplane.
  const a=A(298,178);
  const red='#c83a2c',redL='#ef6e56',redD='#7a1c15',cream='#f5ead2',wood='#d7a767',woodD='#7e4f25',metal='#c9ced0',iron='#3b3634',tyre='#262321';
  a.line('M104 110L112 146','#2e2825',3.6).line('M136 110L126 146','#4a403b',3.2);
  a.wheel(118,146,20,{spokes:10,rim:[cream,'#9c9790'],tyre,tyreW:.28});
  a.p(S([[246,100],[256,100],[264,128],[258,134],[248,114]]),'#2e2825');
  // fin and tailplane sit behind the body
  const fin=S([[226,70],[236,26],[248,14,1],[258,20],[262,40],[266,68]]);
  a.p(fin,a.lg(230,14,262,70,[redL,0],[red,.5],[redD,1]));
  a.p(S([[232,84],[240,72],[270,70],[278,80],[262,88],[238,92]]),a.lg(240,70,270,90,[redL,0],[red,.6],[redD,1]));
  // upper wing: long, with ribs and a cream trailing stripe
  const up=S([[52,46],[84,30],[160,24],[226,24],[234,31],[228,44],[160,50],[92,56],[58,58]]);
  a.p(up,a.lg(0,24,0,58,[redL,0],[red,.45],[redD,1]));
  a.clip(up,()=>{a.soft(120,32,70,6,'#ffd6c8',.7,-2).soft(180,52,60,6,redD,.45,-2);
    let d='';for(let x=76;x<230;x+=18)d+=`M${x} 26L${x-4} 58`;a.line(d,redD,1.2,.45);
    a.line('M52 52L232 32',cream,2,.6);});
  // interplane struts and crossed wires
  a.line('M90 52V106M200 40V104',metal,3.4);
  a.line('M90 52L200 104M200 40L90 104',iron,.9,.75);
  // fuselage, tapering, with a cream band and an open cockpit behind the windscreen
  const body=S([[58,86],[70,68],[104,60],[150,58],[200,62],[238,66],[262,68,1],[270,80],[262,92],[236,98],[196,104],[140,110],[96,112],[70,108],[56,98]]);
  a.p(body,a.lg(0,58,0,112,[redL,0],[red,.4],[redD,1]));
  a.clip(body,()=>{a.soft(140,64,90,6,'#ffd6c8',.7,-4).soft(190,100,80,10,redD,.5,-4)
    a.line('M66 94Q160 86 272 82',cream,4,.9)});
  a.p(S([[122,64],[136,56],[160,55],[172,62],[160,70],[130,70]]),a.lg(120,56,172,70,['#2b2320',0],['#14100e',1]));
  a.p(S([[118,62],[126,46],[142,40],[152,46],[146,58]]),a.lg(120,40,150,62,['#dfeef2',0,.85],['#8fb3bd',.6,.85],['#3d5b63',1,.9]));
  // rudder stripe and the wing ribs on the lower wing
  a.line('M236 34L244 66',cream,2.2,.8);
  // radial engine cowl with cylinders, then the wooden prop
  a.e(44,90,24,23,a.rg(36,80,30,[redL,0],[red,.6],[redD,1]));
  a.line('M30 74Q44 70 58 78M26 86Q44 82 62 92M30 102Q44 106 58 100','#4f1610',1.2,.6);
  a.soft(36,76,10,6,'#ffe2d4',.6,-20);
  a.p(S([[15,16],[22,24],[21,62],[17,80],[12,62],[12,26]]),a.lg(12,16,22,80,[wood,0],[woodD,1]));
  a.p(S([[15,164],[22,156],[21,118],[17,100],[12,118],[12,156]]),a.lg(12,100,22,164,[wood,0],[woodD,1]));
  a.line('M17 30V76M18 112V158',woodD,.9,.6);
  a.e(16,90,7,7,a.rg(13,87,6,[metal,0],['#7d8488',1]));
  // lower wing, with its own ribs, in front of the fuselage
  const lo=S([[62,114],[92,104],[160,100],[216,102],[232,108],[226,120],[160,124],[92,130],[64,126]]);
  a.p(lo,a.lg(0,100,0,130,[redL,0],[red,.5],[redD,1]));
  a.clip(lo,()=>{a.line('M70 118L228 110',cream,2.4,.7);let d='';for(let x=96;x<222;x+=18)d+=`M${x} 102L${x+4} 128`;a.line(d,redD,1.1,.4);});
  // near undercarriage struts and the wheel's hub
  a.line('M98 124L112 146M146 118L126 146',iron,3.4);
  a.e(118,146,4,4,metal);
  list.push({id:'biplane',label:'Red biplane',finish:'vinyl',w:298,h:178,svg:a.out()});
}
{ // Passenger jet, side view climbing gently to the left. Long white tube, blue belly line, a row of small windows,
  // one swept wing with a round engine under it, a tall swept fin and a tailplane. No lettering.
  const a=A(328,148);
  const white='#fbfcfd',grey='#c7d0d8',blue='#2c6fae',blueD='#17406c',shadow='#7f8c98',dark='#24384b';
  // tailplane behind the body
  a.p(S([[276,70],[298,60],[316,58],[320,64],[306,74],[282,80]]),a.lg(280,58,320,80,[white,0],['#dde4ea',.6],[shadow,1]));
  // fin: tall and swept
  const fin=S([[222,50],[240,20],[262,6,1],[276,8,1],[292,48],[268,54]]);
  a.p(fin,a.lg(240,6,284,54,[white,0],['#e6ecf1',.5],[shadow,1]));
  a.clip(fin,()=>{a.soft(262,14,14,8,blue,.35,-20);a.line('M244 46L268 12',grey,1.2,.6);a.line('M250 50L276 10',white,1.4,.8)});
  // swept wing from the belly, toward the viewer, its root hidden in the body
  const wing=S([[108,82],[160,84],[214,134,1],[224,132],[200,100],[160,92],[116,92]]);
  a.p(wing,a.lg(120,84,214,136,[white,0],['#dde4ea',.5],[shadow,1]));
  a.clip(wing,()=>{a.line('M130 96L212 128',shadow,1,.45)});
  // pylon joining the engine to the wing, then the engine itself
  a.p(S([[140,94],[160,92],[164,104],[144,108]]),grey);
  a.e(150,112,26,14,a.lg(126,100,176,124,[white,0],['#dfe6ec',.4],[shadow,1]));
  a.e(126,112,11,12,'#2a3138').e(126,112,8,9,'#5b6670').e(122,109,3,3,'#9fb0bd',0,.7);
  a.line('M134 104Q158 98 178 104',shadow,1,.5);
  // fuselage: a long tube, rounded nose, tapering tail
  const body=S([[14,68],[20,52],[42,42],[100,38],[180,38],[236,42],[270,48],[300,56],[322,64],[322,72],[300,78],[270,84],[236,88],[180,90],[100,92],[44,92],[20,84],[14,76]]);
  a.p(body,a.lg(0,38,0,92,[white,0],['#f2f5f8',.5],['#c4cdd6',.85],[shadow,1]));
  a.clip(body,()=>{a.p('M0 80H330V94H0Z',blue,'opacity=".9"').p('M0 78H330V80H0Z','#7fb0dc');
    a.soft(120,46,90,6,'#ffffff',.9,0).soft(200,84,80,8,shadow,.5,0);
    for(let x=46;x<252;x+=11)a.raw(`<rect x="${x}" y="51" width="6" height="8" rx="2" fill="${dark}"/><rect x="${x+1}" y="52" width="2" height="2" fill="#b9d4e6" opacity=".8"/>`);
  });
  // cockpit windscreen
  a.p(S([[24,54],[34,46],[46,46],[48,54],[34,58]]),a.lg(24,46,48,58,['#8fb3c8',0],[dark,1]));
  a.line('M20 66Q14 60 16 56',grey,1,.5);
  list.push({id:'airliner',label:'Passenger jet',finish:'vinyl',w:328,h:148,svg:a.out()});
}
{ // ---- glider: checked: wings many times longer than the body and very narrow, slim tadpole body, one-piece clear canopy near the nose, T-shaped tail, no engine. Seen from above and in front, so both wings show
const a=A(318,108),W=['#ffffff','#e6ebef','#8c9aa8'],Rd=['#ff7a66','#d4352a','#7c130f'];
const far=S([[152,50],[120,38],[70,24],[24,13],[6,8],[7,14],[26,24],[70,40],[116,56],[146,66]]);a.form(far,['#f4f7f9','#cfd8df','#7f8e9c'],{k:.3,marks(){a.p([[0,0],[36,0],[30,40],[0,40]],Rd[1]);a.line('M20 20L140 62','#8c9aa8',1,.7).line('M84 42l-3 5M112 52l-3 5','#8c9aa8',1.200,.7)}});
// tail: fin, then the cross plane on top
const fn=S([[232,34],[244,22],[252,8],[264,6],[262,22],[254,34]]);a.form(fn,W,{k:.3});a.line('M253 10l-6 22','#8c9aa8',1,.7);
const bd=S([[92,92],[84,86],[88,77],[102,66],[122,56],[142,50],[164,46],[200,38],[236,27],[252,24],[256,31],[238,38],[204,52],[176,64],[150,76],[124,87],[106,93]]);
a.form(bd,W,{k:.36,marks(){a.line(S([[84,92],[112,86],[150,68],[200,48],[256,29]],false),Rd[1],4.500,.95);a.line(S([[88,96],[116,90],[154,73],[204,52]],false),Rd[1],1.500,.8)}});
const cp=S([[96,76],[106,62],[124,52],[142,50],[150,54],[140,63],[124,72],[108,79]]);a.p(cp,a.lg(100,54,140,78,'#e4f5fa','#6fa9bd','#2f6478')).line(cp,'#48545f',1.800);a.clip(cp,()=>{a.e(127,66,8,7,'#33434e',-25,.6);a.line('M104 70q14-14 34-17','#fff',4,.85);a.line('M118 52l10 22','#48545f',1.600,.8)});
const nr=S([[146,58],[176,52],[214,66],[262,82],[304,95],[312,100],[308,103],[290,101],[244,92],[196,80],[156,72]]);a.clip(bd,()=>a.soft(164,74,30,8,'#46525e',.5));a.form(nr,W,{k:.3,marks(){a.p([[284,80],[318,86],[318,108],[280,106]],Rd[1]);a.line('M158 70L300 102','#8c9aa8',1.100,.8).line('M206 78l3-6M246 89l3-6','#8c9aa8',1.300,.8);a.line('M176 56L280 90','#fff',2.500,.9)}});
const tp=S([[226,5],[244,4],[270,10],[296,20],[300,26],[290,27],[264,19],[238,13],[226,10]]);a.form(tp,W,{k:.34,marks(){a.p([[284,10],[304,16],[304,32],[282,28]],Rd[1]);a.line('M232 11L294 26','#8c9aa8',1,.7)}});
a.e(126,90,7,5.500,'#26282c',-20).e(125,89,2.600,2,'#c9cfd4');
list.push({id:'glider',label:'Glider',finish:'vinyl',w:318,h:108,svg:a.out()});
}
{ // Rescue helicopter, side view facing left: a big glass nose, yellow cabin with a red belly and boom, a four-blade
  // rotor seen edge-on, a tail rotor, landing skids and a winch arm on the side.
  const a=A(308,158);
  const yel='#f7c81e',yelL='#fde870',yelD='#c48a0c',red='#d2302a',redL='#ee5a4a',redD='#7e1a16',glass='#b9dcea',dark='#3c4147';
  // rotor disc and blades (four blades seen edge-on, two pairs)
  a.e(116,22,110,6,dark,0,.2);
  a.p(S([[10,22],[60,18],[116,16],[172,18],[222,24],[172,26],[116,22],[60,24]]),'#4a5058',"opacity=\".85\"");
  a.p(S([[14,30],[116,22],[218,30],[116,34]]),'#5b626b',"opacity=\".7\"");
  a.line('M116 30V56',"#8a9199",5);
  a.e(116,30,8,6,'#58606a');
  // tail rotor disc behind the fin
  a.e(296,62,3,14,dark,0,.9);
  // red tail boom and fin
  const boom=S([[178,76],[220,70],[292,52],[298,60],[260,88],[212,96],[178,96]]);
  a.p(boom,a.lg(180,52,296,96,[redL,0],[red,.5],[redD,1]));
  const fin=S([[256,62],[266,22],[278,14,1],[290,22],[290,54],[280,70]]);
  a.p(fin,a.lg(262,14,290,70,[redL,0],[red,.5],[redD,1]));
  a.line('M262 46L286 40',"#fbf1d8",2,.8);
  // yellow cabin
  const cabin=S([[44,92],[72,60],[122,54],[176,58],[204,70],[214,92],[206,112],[176,124],[118,126],[72,120],[48,110]]);
  a.p(cabin,a.lg(0,54,0,126,[yelL,0],[yel,.35],[yelD,1]));
  a.clip(cabin,()=>{a.p('M0 98H320V112H0Z',red);a.soft(140,70,60,8,'#fff6c8',.8,-6).soft(190,108,30,14,yelD,.6,0);
    a.p(S([[92,80],[120,70],[156,72],[160,96],[110,102]]),a.lg(92,70,160,102,['#5b7d8c',0],[dark,1]));});
  // glass nose: a big bubble with glints
  const nose=S([[14,96],[20,68],[44,48],[78,40],[108,44],[126,60],[132,92],[120,112],[76,122],[40,118],[18,110]]);
  a.p(nose,a.lg(20,40,120,120,[glass,0],['#6fa6bb',.55],['#2d5669',1]));
  a.clip(nose,()=>{a.soft(56,58,18,10,'#ffffff',.85,-20).soft(100,104,14,8,'#ffffff',.4,0)});
  a.line('M30 80Q34 64 50 52',"#ffffff",2,.8);
  // skids and struts
  a.line('M76 120L70 144M168 124L176 140',dark,3.6);
  a.line('M44 142Q120 150 206 140',"#2a2a2a",5);
  a.line('M44 139Q120 147 206 137',"#8a9199",1.2,.8);
  // winch arm out of the side door
  a.line('M186 106Q206 112 224 126','#5a5f66',4);
  a.e(226,130,3,3,'#c9ced0');
  list.push({id:'helicopter',label:'Rescue helicopter',finish:'vinyl',w:308,h:158,svg:a.out()});
}
{ // Hot-air balloon: teardrop envelope with vertical gores in warm colours, a burner under the mouth, a wicker basket
  // with rope handles and suspension ropes.
  const a=A(208,288);
  const env=S([[104,6],[134,18],[172,48],[196,94],[200,132],[188,168],[162,190],[132,202],[104,204],[76,202],[46,190],[20,168],[8,132],[12,94],[36,48],[74,18]]);
  const hw=y=>96*Math.sqrt(Math.max(0,1-Math.pow((y-112)/(y<112?106:92),2)));
  const gore=(u1,u2,col)=>{const L=[],Rr=[];for(let y=6;y<=204;y+=6){L.push([104+u1*hw(y),y]);Rr.push([104+u2*hw(y),y])}
    a.p(S([...L,...Rr.reverse()]),col);};
  const cols=['#d8402a','#f5c24a','#e8602a','#f7e1a6','#c9331f'];
  for(let i=0;i<5;i++){const u1=-1+i*.4,u2=u1+.4;gore(u1,i===4?1:u2,cols[i]);}
  a.clip(env,()=>{
    a.soft(70,72,20,40,'#fff8e6',.6,-20).soft(166,130,22,64,'#3a0f08',.5,-10).soft(104,196,70,10,'#3a0f08',.55,0);
    a.soft(96,40,14,8,'#ffffff',.5,0);
    let d='';for(let i=0;i<5;i++){const u=-.8+i*.4;const pts=[];for(let y=6;y<=204;y+=8)pts.push([104+u*hw(y),y]);d+='M'+pts.map(p=>n(p[0])+' '+n(p[1])).join('L');}
    a.line(d,'#5a1d10',.9,.25);
  });
  a.line(env,'#5a1d10',1.2,.5);
  // skirt: the dark mouth of the envelope
  a.p(S([[78,202],[104,206],[130,202],[124,210],[104,213],[84,210]]),a.lg(84,202,124,214,['#4a2418',0],['#1f1210',1]));
  // burner: a grey ring and a flame
  a.p(S([[90,210],[118,210],[122,218],[86,218]]),a.lg(90,210,118,218,['#d9dde0',0],['#6f777d',1]));
  a.p(S([[94,218],[96,226],[100,232],[104,238,1],[110,230],[112,222],[116,218]]),a.lg(104,218,104,238,['#fff6c2',0],['#ffb12e',.5],['#e8551f',1]));
  a.soft(104,226,8,6,'#fff6c2',.6,0);
  // suspension ropes from the skirt to the basket
  a.line('M92 210L68 240M116 210L140 240M74 196L66 240M134 196L142 240',"#6a4a2e",1.6,.9);
  // rope handles on the basket sides
  a.line('M66 254Q46 258 60 274M142 254Q162 258 148 274','#7a5530',3.4).line('M66 254Q46 258 60 274M142 254Q162 258 148 274','#c9a06a',1,.7);
  // basket: wicker, rim, weave
  const bas=S([[68,242],[138,242],[142,262],[136,282],[70,282],[64,262]]);
  a.p(bas,a.lg(64,242,142,282,['#c8905a',0],['#9a6234',.6],['#5e3a1c',1]));
  a.clip(bas,()=>{a.line('M60 252H146M60 266H146M62 276H146',"#4a2c14",1.2,.55);let d='';for(let x=76;x<140;x+=12)d+=`M${x} 240V284`;a.line(d,"#4a2c14",1,.45);a.soft(90,256,22,8,'#f3c58e',.5,0)});
  a.p(S([[62,236],[144,236],[146,246],[60,248]]),a.lg(60,236,146,248,['#e0a86a',0],['#7a4a22',1]));
  list.push({id:'hot-air-balloon',label:'Hot-air balloon',finish:'puffy',w:208,h:288,svg:a.out()});
}
{ // Seaplane, side view facing left: one high wing on struts, a round cowl and prop, a fuselage with windows, a fin
  // and tailplane, and two long floats on struts. Orange and white.
  const a=A(278,168);
  const org='#ee6a1c',orgL='#ff9a4a',orgD='#a03e10',white='#fbfbf7',grey='#c9d0d4',shadow='#8e9aa4',dark='#26313a';
  // far float, a little higher and behind
  const float=(dy,k)=>S([[40,150+dy],[52,140+dy],[80,134+dy],[200,134+dy],[246,138+dy],[262,146+dy],[250,158+dy],[120,160+dy],[70,160+dy],[44,156+dy]]);
  a.p(float(-8,0),a.lg(0,126,0,160,[grey,0],[shadow,1]));
  // fin and tailplane
  const fin=S([[214,70],[226,30],[236,10,1],[248,14],[254,48],[258,70]]);
  a.p(fin,a.lg(220,10,256,70,[orgL,0],[org,.5],[orgD,1]));
  a.p(S([[230,86],[246,76],[270,74],[272,82],[250,92],[236,96]]),a.lg(236,74,272,96,[white,0],[shadow,1]));
  // fuselage: orange top, white belly
  const body=S([[40,86],[50,68],[80,60],[130,58],[182,62],[218,66],[240,62],[262,52,1],[256,78],[250,100],[210,108],[150,112],[90,112],[56,106],[42,98]]);
  a.p(body,a.lg(0,58,0,112,[orgL,0],[org,.35],[white,.6],[shadow,1]));
  a.clip(body,()=>{a.p('M0 104H290V120H0Z',white);a.p('M0 98H290V104H0Z',"#e8e4da");
    a.soft(120,70,80,6,'#ffd0a0',.8,0).soft(200,100,70,8,shadow,.4,0);
    for(let x=72;x<186;x+=24)a.raw(`<rect x="${x}" y="74" width="14" height="12" rx="4" fill="${dark}"/><rect x="${x+2}" y="76" width="4" height="3" rx="1" fill="#b9d4e6" opacity=".85"/>`);});
  a.line('M44 94Q140 90 258 84',orgD,1,.4);
  // high wing on top, struts down to the fuselage
  const wing=S([[60,46],[90,36],[170,30],[218,30],[226,38],[204,46],[120,50],[70,54]]);
  a.p(wing,a.lg(0,30,0,54,[orgL,0],[org,.5],[orgD,1]));
  a.clip(wing,()=>{a.line('M70 44L222 36',white,2,.6);a.soft(140,36,60,5,'#ffe0c4',.7,0)});
  a.line('M90 52L98 64M190 46L198 64',grey,2.6);
  // propeller and round cowl at the nose
  a.line('M96 110L100 130M188 112L192 130',shadow,2.6);
  a.p(S([[9,50],[16,56],[16,80],[12,88],[7,80],[6,56]]),a.lg(6,50,16,88,['#d7a767',0],['#7e4f25',1]));
  a.p(S([[9,126],[16,120],[16,96],[12,88],[7,96],[6,120]]),a.lg(6,88,16,126,['#d7a767',0],['#7e4f25',1]));
  a.e(34,88,22,22,a.rg(26,80,26,[orgL,0],[org,.6],[orgD,1]));
  a.soft(28,78,8,6,'#ffe2d0',.6,-20);
  a.line('M22 72Q34 68 46 76M18 84Q34 80 50 90M22 100Q34 104 46 98','#7a2a0c',1.2,.55);
  a.e(12,88,5,5,grey);
  // front float: white with an orange stripe, upturned bow, sheen
  const fl=float(0,0);
  a.p(fl,a.lg(0,134,0,160,[white,0],['#f0efe8',.5],[shadow,1]));
  a.clip(fl,()=>{a.line('M50 146L250 146',org,3.4,.9);a.soft(150,140,70,4,'#ffffff',.9,0)});
  // struts to the float
  a.line('M78 112L84 132M186 114L190 132',grey,3);
  list.push({id:'seaplane',label:'Seaplane',finish:'vinyl',w:278,h:168,svg:a.out()});
}
module.exports=list;
