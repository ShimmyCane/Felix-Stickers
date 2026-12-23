const {S,A,R,furry,leaves,tuft,flow,mix}=require('../../tools/draw.js');
const a=A(1200,1200);
// Eye level y=520, vanishing point (330,520). X = metres right of the eye, h = height over the sleepers, d = depth.
const pr=(X,h,d)=>[330+1000*X/d,520+1000*(2.4-h)/d];
const f1=v=>Math.round(v);
const poly=p=>'M'+p.map(q=>f1(q[0])+' '+f1(q[1])).join('L')+'Z';
const seg=(p,q)=>`M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}`;
const top=(X0,X1,h,d0,d1)=>poly([pr(X0,h,d0),pr(X1,h,d0),pr(X1,h,d1),pr(X0,h,d1)]); // flat, level
const side=(X,h0,h1,d0,d1)=>poly([pr(X,h1,d0),pr(X,h1,d1),pr(X,h0,d1),pr(X,h0,d0)]); // upright, along the line
const front=(X0,X1,h0,h1,d)=>poly([pr(X0,h1,d),pr(X1,h1,d),pr(X1,h0,d),pr(X0,h0,d)]); // upright, facing us

// 1a. sky: pale blue to cream
a.raw(`<rect width="1200" height="1200" fill="${a.lg(0,0,0,540,['#b5d3e8',0],['#d5e6ea',.55],['#f7efd6',1])}"/>`);
a.soft(1000,120,520,380,'#fff8e2',.55);
// 1b. two soft clouds
a.cloud(175,190,290,100,{lit:'#fffdf7',shade:'#c6d5e2',op:.85}).cloud(585,120,230,76,{lit:'#fffdf7',shade:'#c6d5e2',op:.8});
// 1c. low green hills and far trees
a.ridge(-20,1220,540,100,'#bfd1c4',{peaks:4});a.ridge(-20,1220,545,62,'#b2c8a6',{peaks:6});
a.farTrees(-20,700,526,50,'#9db890',.85).farTrees(-20,700,538,32,'#8fac7c',.9);
// ground under everything below the horizon
a.p(S([[-20,532,1],[1220,532,1],[1220,1220,1],[-20,1220,1]]),a.lg(0,530,0,1200,['#c4d29a',0],['#a5bc74',.35],['#7f9d56',1]));
a.soft(120,590,230,40,'#dbe2a4',.8);

// 6a. footbridge far off: humped brick bridge, two arches you can see through, the big one over the line
{const br=S([[142,462,1],[200,448],[270,435],[334,430],[400,436],[460,448],[520,464,1],[520,542,1],[412,542,1],[408,494],[384,468],[334,456],[286,468],[266,496],[262,542,1],[244,542,1],[240,512],[216,490],[192,512],[188,542,1],[142,542,1]]);
 a.p(br,a.lg(142,430,520,545,['#cda38a',0],['#b08a78',1]));
 a.courses(br,13,7,['#e0bfa8','#8a6a5e'],{op:.35});
 const ring=S([[266,510],[266,496],[286,468],[334,456],[384,468],[408,494],[411,515]],false),ring2=S([[189,522],[192,512],[216,490],[240,512],[243,522]],false);
 a.line(ring,'#e8d8bd',6).line(ring2,'#e8d8bd',5).line('M270 500Q286 468 334 460Q384 470 404 498','#6f5348',3,.45);
 const cope=S([[134,462],[200,446],[270,433],[334,428],[400,434],[460,446],[528,463]],false);a.line(cope,'#e6dac1',9).line(cope,'#9a8270',1.5,.6);
 for(const[x,y]of[[142,458],[520,460]])a.p(`M${x-9} ${y-6}h18v90h-18Z`,'#b99582').p(`M${x-12} ${y-11}h24v8h-24Z`,'#e6dac1');
 a.soft(330,460,220,70,'#e6eadc',.28);}

// 2a. ballast bed in three greys
a.p(poly([pr(-1.75,0,120),pr(.68,0,120),pr(.68,0,1.9),pr(-1.75,0,1.9)]),a.lg(0,535,0,1200,['#c4c0b4',0],['#aca599',.4],['#8f877b',1]));
// three patches of stones, each drawn once and laid many times, small far away
{const cols=['#d3cdc0','#a8a196','#726b62'];
 for(let v=0;v<3;v++){const d=['','',''];let sh='';for(let i=0;i<30;i++){const x=Math.round(R(-55,55)),y=Math.round(R(-16,16)),k=R(5,11),r=Math.round;
   d[i%3]+=`M${r(x-k)} ${y}l${r(k*.6)} ${r(-k*.7)} ${r(k)} ${r(k*.1)} ${r(k*.4)} ${r(k*.6)} ${r(-k*.9)} ${r(k*.4)}Z`;sh+=`M${r(x-k*.7)} ${r(y+k*.3)}h${r(k*1.4)}`}
  a.defs+=`<g id="bal${v}"><path d="${sh}" stroke="#5d564d" stroke-width="3" opacity=".45"/>${d.map((q,i)=>`<path d="${q}" fill="${cols[i]}"/>`).join('')}</g>`}
 for(let z=24,row=0;z>2.3;z-=z*.09,row++)for(let X=-1.5+(row%2)*.2;X<.6;X+=.48){const[x,y]=pr(X+R(-.08,.08),0,z),k=Math.round(4.6/z*100)/100;if(x>-60&&y<1240)a.raw(`<use href="#bal${Math.floor(R()*3)}" transform="translate(${f1(x)} ${f1(y)})scale(${k})"/>`)}}
// 2b. wooden sleepers, wider and further apart toward us
a.p(top(-1.42,.62,.03,20,70),a.lg(0,pr(0,0,70)[1],0,pr(0,0,20)[1],['#9a8672',0,0],['#8f7964',1,.75]));
// 2b. wooden sleepers, wider and further apart toward us
for(let z=38-.68*26;z>2.3;z-=.68){const x0=-1.42,x1=.62,fade=Math.min(.7,Math.max(0,(z-6)/30));
 a.p(front(x0,x1,0,.07,z),mix('#56402f','#b4ab9a',fade)).p(top(x0,x1,.07,z,z+.27),mix('#8a6d51','#bdb29e',fade));
 if(z<9){let g='';for(let i=0;i<7;i++){const X=R(x0+.05,x1-.45),e=z+R(.03,.24);g+=seg(pr(X,.07,e),pr(X+R(.15,.4),.07,e+R(-.02,.02)))}
  a.line(g,'#5a432f',2,.55).line(seg(pr(x0,.07,z),pr(x1,.07,z)),'#c4a882',2.5,.7)}}
// 2c. two rails: rusty side, bright worn top, chairs on the near sleepers
for(const X of[-.945,.49]){const inx=X<0?.05:-.05;
 a.p(side(X+inx,0,.07,2,100),'#3d352e');
 a.p(side(X+inx/2,.07,.2,2,110),a.lg(0,535,0,1200,['#a98a74',0],['#8a5236',.5],['#6e3a24',1]));
 a.p(top(X-.038,X+.038,.21,2,120),a.lg(0,535,0,1200,['#e8e6df',0],['#c9ced0',.5],['#aeb6bb',1]));
 a.line(seg(pr(X-.012,.212,2),pr(X-.012,.212,90)),'#f7fbfd',3,.85);
 let c='';for(let z=38-.68*52;z<9;z+=.68)if(z>2.3)c+=top(X-.11,X+.11,.085,z+.06,z+.2);a.p(c,'#4f4037');}

// 3a. platform top
a.p(poly([pr(.68,.9,37),[1220,pr(.68,.9,37)[1]],[1220,1220],pr(.68,.9,1.9)]),a.lg(0,560,0,1200,['#ddd5c3',0],['#cfc2ab',.45],['#bba98f',1]));
// 3b. paving slabs with perspective joints
{let j='',hi='';for(const X of[1.5,2.15,2.85,3.6,4.4])j+=seg(pr(X,.9,24),pr(X,.9,1.9));
 const xs=[1.12,1.5,2.15,2.85,3.6,4.4,5.4];
 for(let r=0;r<xs.length-1;r++)for(let z=2+(r%2)*.45;z<24;z+=.9){const q=seg(pr(xs[r],.9,z),pr(xs[r+1],.9,z));j+=q;hi+=seg(pr(xs[r],.9,z-.02),pr(xs[r+1],.9,z-.02));
  if(R()<.28)a.p(top(xs[r],xs[r+1],.9,z,z+.9),R()<.5?'#e6dcc6':'#a9997f','opacity=".25"')}
 a.line(j,'#8d7d66',2,.5).line(hi,'#f1e9d6',1.5,.5);
 let s='';for(let i=0;i<30;i++){const [x,y]=pr(R(1.15,4),.9,R(2.2,9));if(x<1200&&y<1200)s+=`M${Math.round(x)} ${Math.round(y)}h${Math.round(R(1,4))}`}a.line(s,'#7f705c',2,.35);}
// 3c. front wall of brick down to the ballast
{const w=side(.68,0,.9,1.9,37);a.p(w,a.lg(0,540,0,1200,['#c39884',0],['#a5644c',.5],['#8c4f3a',1]));
 let j='',t='',u='';for(let c=0;c<7;c++){const h=c*.129;j+=seg(pr(.68,h,1.9),pr(.68,h,37));for(let z=2+(c%2)*.14;z<8;z+=.34){j+=seg(pr(.68,h,z),pr(.68,h+.129,z));if(R()<.14)(R()<.5?t+=side(.68,h+.01,h+.12,z+.01,z+.33):u+=side(.68,h+.01,h+.12,z+.01,z+.33))}}
 a.p(t,'#c4826a','opacity=".7"').p(u,'#6d3b2e','opacity=".6"').line(j,'#d8c3ac',1.6,.55);
 a.line(seg(pr(.67,0,2),pr(.67,0,30)),'#4a4038',8,.45);}
// 3d. stone edging slabs with a white line
a.p(side(.63,.8,.9,1.9,37),'#a89c88').p(top(.63,1.05,.91,1.9,37),a.lg(0,560,0,1200,['#ebe5d6',0],['#ddd4c0',1]));
{let j='';for(let z=2.1;z<26;z+=.75)j+=seg(pr(.63,.91,z),pr(1.05,.91,z))+seg(pr(.63,.91,z),pr(.63,.8,z));a.line(j,'#8a7c68',2,.6);}
a.line(seg(pr(.64,.91,2),pr(.64,.91,37)),'#f8f3e6',3,.8).p(top(1.09,1.2,.912,1.9,37),'#fdfbf2');

// 4a. station building: front wall of warm red brick
const W=3.84,D0=3.4,D1=12.4,E=3.68;
const wall=side(W,.9,E,D0,D1);
a.p(wall,a.lg(640,0,1200,0,['#cf9579',0],['#bd6e50',.55],['#b56245',1]));
{let j='',t='',u='',c=0;for(let h=.9;h<E;h+=.115,c++){j+=seg(pr(W,h,D0),pr(W,h,D1));for(let z=D0+(c%2)*.16;z<D1-.2;z+=.38){if(z<7.5)j+=seg(pr(W,h,z),pr(W,h+.115,z));if(R()<.1)(R()<.55?t+=side(W,h+.008,h+.105,z+.01,z+.37):u+=side(W,h+.008,h+.105,z+.01,z+.37))}}
 a.p(t,'#d89270','opacity=".65"').p(u,'#8c4634','opacity=".5"').line(j,'#e8cfb6',1.3,.45);}
// 4b. cream stone corners, plinth
for(let h=.9,i=0;h<E-.05;h+=.28,i++){a.p(side(W-.01,h+.01,h+.27,D1-(i%2?.45:.75),D1),'#ead9b8');a.p(side(W-.012,h+.01,h+.27,4.42,4.42+(i%2?.14:.22)),'#efdfbe')}
a.p(side(W-.02,.9,1.12,D0,D1),'#d8c8a8').line(seg(pr(W-.02,1.12,D0),pr(W-.02,1.12,D1)),'#f3e8cd',3,.9);
// 4c. three sash windows with stone heads and sills
const sash=(z0,z1)=>{const h0=1.72,h1=2.92,m=(z0+z1)/2,x=W-.02;
 a.p(side(x,h0-.02,h1+.02,z0-.07,z1+.07),'#8a4a35');
 a.p(side(x,h1,h1+.2,z0-.14,z1+.14),'#ecdcba');
 a.p(side(x,h0,h1,z0,z1),'#f2ead6');
 const g=side(x,h0+.08,h1-.08,z0+.07,z1-.07);a.p(g,a.lg(0,pr(x,h1,z0)[1],0,pr(x,h0,z0)[1],['#38464c',0],['#5d6f73',.6],['#7c8b86',1]));
 a.clip(g,()=>{a.p(poly([pr(x,h1,z1),pr(x,h1,m),pr(x,h0+.2,z1)]),'#cfe0e4','opacity=".3"')});
 a.line(seg(pr(x,h0,m),pr(x,h1,m)),'#f2ead6',3).line(seg(pr(x,(h0+h1)/2,z0),pr(x,(h0+h1)/2,z1)),'#f2ead6',6);
 a.p(side(x-.1,h0-.14,h0,z0-.14,z1+.14),'#f0e2c2').line(seg(pr(x-.1,h0-.14,z0-.14),pr(x-.1,h0-.14,z1+.14)),'#7a5140',3,.55);};
sash(9.3,10.4);sash(7.15,8.25);sash(4.55,5.35);
// 4d. green door with panels, fanlight and step
{const x=W-.02,z0=5.75,z1=6.6;
 a.p(side(x,.9,3.14,z0-.13,z1+.13),'#ecdcba');
 a.p(side(x-.01,2.66,3.04,z0,z1),'#4d6166').line(seg(pr(x-.01,2.66,(z0+z1)/2),pr(x-.01,3.04,(z0+z1)/2)),'#eee3c8',3);
 a.p(side(x-.01,.9,2.62,z0,z1),a.lg(900,0,1020,0,['#5f8a62',0],['#3f6b4a',1]));
 for(const[h0,h1]of[[1.08,1.6],[1.74,2.46]])for(const[u,v]of[[z0+.1,z0+.38],[z0+.48,z1-.1]])a.p(side(x-.02,h0,h1,u,v),'#4a7755').line(seg(pr(x-.02,h0,u),pr(x-.02,h0,v))+seg(pr(x-.02,h0,u),pr(x-.02,h1,u)),'#2b4a33',3,.8);
 const k=pr(x-.05,1.72,z0+.14);a.e(k[0],k[1],6,6,'#e6c36a');
 a.p(top(x-.32,x,.99,z0-.12,z1+.12),'#e7ddc6').p(side(x-.32,.9,.99,z0-.12,z1+.12),'#a5977e');}
// 4e. slate roof
{const rf=poly([pr(W-.3,E-.04,3.4),pr(W-.3,E-.04,12.75),pr(5.5,4.9,12.6),pr(5.5,4.9,3.7)]);
 a.p(rf,a.lg(640,320,1200,0,['#96a0ab',0],['#737e8c',.55],['#5d6776',1]));
 a.clip(rf,()=>{let j='';for(let i=0;i<=8;i++){const t=i/8,X=W-.3+(5.5-W+.3)*t,h=E+(4.9-E)*t;j+=seg(pr(X,h,3.7),pr(X,h,12.8));
   for(let z=3.8+(i%2)*.16;z<12.7;z+=.45){const t2=(i+1)/8;j+=seg(pr(X,h,z),pr(W-.3+(5.5-W+.3)*t2,E+(4.9-E)*t2,z));if(R()<.1)a.p(poly([pr(X,h,z),pr(X,h,z+.3),pr(X+.16,h+.1,z+.3),pr(X+.16,h+.1,z)]),R()<.5?'#a7b0ba':'#4f5866','opacity=".5"')}}
  a.line(j,'#4a5260',1.5,.55)});
 a.line(seg(pr(5.5,4.9,3.7),pr(5.5,4.9,12.6)),'#b7856c',9).line(seg(pr(W-.3,E-.04,3.4),pr(W-.3,E-.04,12.75)),'#eee1c4',7);
 a.line(seg(pr(W-.3,E-.04,12.75),pr(5.5,4.9,12.6)),'#eee1c4',6);}
// 4f. two chimneys
for(const z of[10.4,7.3]){const X=5.35,h0=4.6,h1=5.75,w=.55;
 a.p(front(X,X+w,h0,h1,z),a.lg(pr(X,h0,z)[0],0,pr(X+w,h0,z)[0],0,'#c77f60','#a4583f'));
 a.p(side(X,h0,h1,z,z+.45),'#8e4a37');
 let j='';for(let h=h0+.12;h<h1;h+=.12)j+=seg(pr(X,h,z),pr(X+w,h,z));a.line(j,'#e2c4a8',1.2,.6);
 a.p(front(X-.07,X+w+.07,h1,h1+.14,z),'#e9d9b8').p(side(X-.07,h1,h1+.14,z,z+.45),'#bda98a');
 for(const u of[.15,.4])a.p(front(X+u-.08,X+u+.08,h1+.14,h1+.42,z),'#c9774f').p(front(X+u-.1,X+u+.1,h1+.38,h1+.44,z),'#9c5138');}

// 4g. shade under the canopy on the wall
a.p(side(W-.03,2.35,2.95,3.4,12.4),'#4a2a22','opacity=".2"');
// 7a. shadows of canopy and columns, falling to the left; warm patch
a.p(top(2.7,W,.915,3.7,12.4),'#5d4f47','opacity=".2"');
for(const z of[4.9,7.3,10.5])a.p(poly([pr(2.7,.915,z-.07),pr(1.3,.915,z+.25),pr(1.3,.915,z+.42),pr(2.8,.915,z+.08)]),'#5d4f47','opacity=".28"');
a.soft(1010,980,300,130,'#ffeeb8',.8).soft(1080,940,160,70,'#fff5cc',.65);

// 5a. bench under the canopy: slatted seat and back between two cast-iron ends
{const x0=3.2,x1=3.66,z0=6.6,z1=8.3,iron='#33463c';
 a.soft(...pr(3.4,.9,7.4),95,26,'#3b2f28',.55);
 const end=z=>{const P=(X,h)=>pr(X,h,z).map(f1).join(' ');
  a.line(`M${P(x0+.02,.9)}Q${P(x0+.14,1.12)} ${P(x0+.04,1.32)}M${P(x1+.06,.9)}Q${P(x1-.08,1.14)} ${P(x1,1.34)}L${P(x1+.1,1.86)}`,iron,6)
   .line(`M${P(x0+.04,1.32)}Q${P(x0-.08,1.62)} ${P(x0+.16,1.6)}L${P(x1+.04,1.62)}`,iron,5)};
 end(z1);
 for(const z of[z0+.08,(z0+z1)/2,z1-.08])a.line(seg(pr(x1,1.3,z),pr(x1+.1,1.9,z)),iron,5);
 for(const h of[1.46,1.63])a.p(side(x1+.06,h,h+.13,z0,z1),'#b57b45').line(seg(pr(x1+.06,h+.13,z0),pr(x1+.06,h+.13,z1)),'#e6b57a',2);
 a.p(side(x1+.09,1.8,1.9,z0,z1),'#a06a3a');
 for(const X of[x0,x0+.16,x0+.32])a.p(top(X,X+.14,1.33,z0,z1),'#c48d55').line(seg(pr(X,1.33,z0),pr(X,1.33,z1)),'#efc58f',2);
 a.p(side(x0,1.25,1.33,z0,z1),'#84542e');end(z0);}
// 4h. canopy roof, scalloped cream valance
{const z0=2.8,z1=12.3,X=2.55;
 a.p(poly([pr(X,2.88,z0),pr(X,2.88,z1),pr(W,3.2,z1),pr(W,3.2,z0)]),'#7b5f50');
 let j='';for(let z=z0;z<z1;z+=.45)j+=seg(pr(X,2.88,z),pr(W,3.2,z));a.line(j,'#5b4238',3,.7);
 a.p(side(X,2.86,2.96,z0,z1),'#4f6b58');
 let d='';const n=36;for(let i=0;i<n;i++){const u=z0+(z1-z0)*i/n,v=z0+(z1-z0)*(i+1)/n,p=pr(X,2.86,u),q=pr(X,2.86,v),r=pr(X,2.66,v),s=pr(X,2.66,u),m=pr(X,2.54,(u+v)/2);
  d+=`M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}L${f1(r[0])} ${f1(r[1])}Q${f1(m[0])} ${f1(m[1])} ${f1(s[0])} ${f1(s[1])}Z`}
 a.p(d,a.lg(550,0,1050,0,'#f0e3c2','#fbf0d0')).line(d,'#a88f6c',1.5,.8);
 let h='';for(let i=0;i<n;i++){const q=pr(X,2.7,z0+(z1-z0)*(i+.5)/n);h+=`M${f1(q[0])} ${f1(q[1])}v.5`}a.line(h,'#8d7456',5,.7);}
// 4i. three slim cast-iron columns on the platform
for(const z of[10.5,7.3,4.9]){const X=2.68,k=1000/z,[x,yb]=pr(X,.9,z),yt=pr(X,2.88,z)[1],w=k*.055;
 a.soft(x-w,yb,k*.22,k*.045,'#3b2f28',.6);
 a.p(`M${f1(x-w)} ${f1(yt)}H${f1(x+w)}L${f1(x+w*1.15)} ${f1(yb)}H${f1(x-w*1.15)}Z`,a.lg(x-w,0,x+w,0,['#35503f',0],['#4f735a',.6],['#8fae8f',1]));
 for(const[h,u,t]of[[.9,.14,.14],[1.04,.095,.07],[2.5,.085,.06]]){const y=pr(X,h,z)[1];a.p(`M${f1(x-k*u)} ${f1(y)}h${f1(k*u*2)}l${f1(-k*.03)} ${f1(-k*t)}h${f1(-k*(u-.03)*2)}Z`,'#3f5e4a')}
 const b=yt+k*.33;a.line(`M${f1(x)} ${f1(b)}Q${f1(x+k*.03)} ${f1(yt+k*.04)} ${f1(x+k*.34)} ${f1(yt+k*.02)}M${f1(x)} ${f1(b)}Q${f1(x-k*.03)} ${f1(yt+k*.04)} ${f1(x-k*.28)} ${f1(yt+k*.02)}M${f1(x+k*.04)} ${f1(yt+k*.13)}a${f1(k*.05)} ${f1(k*.05)} 0 1 0 ${f1(k*.08)} 0`,'#3f5e4a',Math.max(2,k*.025));}
// 5b. round station clock on an iron bracket
a.line('M776 432V380M776 388H716M776 412Q744 410 732 388M720 388V400','#2f3b36',5).e(776,378,5,5,'#2f3b36');
a.e(720,430,32,32,'#2f4438').e(720,430,26,26,'#fbf3da');a.soft(728,422,18,14,'#ffffff',.8);
{let t='';for(let i=0;i<12;i++){const g=i/12*6.283,c=Math.cos(g),s=Math.sin(g);t+=`M${f1(720+c*19)} ${f1(430+s*19)}L${f1(720+c*23)} ${f1(430+s*23)}`}a.line(t,'#4a3b30',2).line('M720 430L709 422M720 430L732 411','#2b241f',3);a.e(720,430,3,3,'#2b241f');}
// 5c. tubs of red geraniums beside two columns
a.def('gl',leaves(30,40,20,15));
for(const[X,z]of[[2.62,7.75],[2.6,5.3]]){const [x,y]=pr(X,.9,z),k=1000/z*.2;
 a.soft(x-k*.5,y,k*1.7,k*.35,'#3b2f28',.6);
 const t=S([[x-k,y-k*1.25,1],[x+k,y-k*1.25,1],[x+k*.74,y,1],[x-k*.74,y,1]]);
 a.p(t,a.lg(x-k,0,x+k,0,['#8d5a3a',0],['#b9774a',.6],['#d99a66',1]));a.p(`M${f1(x-k*1.1)} ${f1(y-k*1.38)}h${f1(k*2.2)}v${f1(k*.24)}h${f1(-k*2.2)}Z`,'#c8875a');
 a.use('gl',x,y-k*1.7,k/36,'#4c7a3c').use('gl',x+k*.1,y-k*2,k/44,'#6f9a4c');
 for(const[dx,dy]of[[-.65,-2.25],[.1,-2.65],[.7,-2.15],[-.15,-1.95],[.4,-1.75]]){const fx=x+dx*k,fy=y+dy*k;a.line(`M${f1(fx)} ${f1(fy)}L${f1(x+dx*k*.4)} ${f1(y-k*1.5)}`,'#4c7a3c',2);
  let p='';for(let i=0;i<9;i++){const px=fx+R(-.24,.24)*k,py=fy+R(-.18,.16)*k;p+=`M${f1(px-k*.1)} ${f1(py)}a${f1(k*.1)} ${f1(k*.09)} 0 1 0 ${f1(k*.2)} 0a${f1(k*.1)} ${f1(k*.09)} 0 1 0 ${f1(-k*.2)} 0`}
  a.p(p,'#cc3b33').soft(fx+k*.08,fy-k*.1,k*.2,k*.14,'#ff8a70',.8)}}

// 6b. long grass bank beside the line
const bank=poly([pr(-1.75,0,60),pr(-1.75,0,3),[-20,1220],[-20,590],[240,548]]);
a.p(bank,a.lg(0,550,0,1100,['#bccd86',0],['#96b05e',.4],['#718f46',1]));
a.soft(30,720,130,90,'#c9d48a',.6);
a.def('tf',tuft(13,60));
const grass=(n,X0,X1,z0,z1)=>{const L=[];for(let i=0;i<n;i++)L.push([R(X0,X1),z0+Math.pow(R(),1.6)*(z1-z0)]);L.sort((p,q)=>q[1]-p[1]);for(const[X,z]of L){const[x,y]=pr(X,0,z);if(x<-60||y>1240)continue;a.use('tf',x,y,Math.min(1.7,6.5/z),['#7c9a49','#96b25b','#b3c673','#66873f'][Math.floor(R()*4)],{flip:R()<.5})}};
grass(36,-4.6,-2.8,5,26);
// 6c. foxgloves behind the fence
for(const[X,z,h]of[[-3.3,8.4,1.75],[-3.05,8.1,1.45],[-3.55,8.9,1.55],[-3.1,11,1.6],[-3.4,11.6,1.35],[-3.0,14.5,1.5],[-3.25,7,1.55],[-2.95,6.7,1.25]]){const k=1000/z,[x,y]=pr(X,0,z),t=y-h*1.12*k,lean=R(-.05,.05)*k;
 a.line(`M${f1(x)} ${f1(y)}Q${f1(x)} ${f1((y+t)/2)} ${f1(x+lean)} ${f1(t)}`,'#6c8a45',Math.max(2,k*.025));
 a.use('gl',x,y-k*.55,k/100,'#5d8140').use('gl',x+k*.12,y-k*.3,k/120,'#769a4a');let p='',q='',r='';
 for(let i=0;i<14;i++){const u=i/14,bx=x+lean*(1-u)+(i%2?1:-1)*k*.05*(.35+u),by=t+u*h*k*.55,w=k*(.028+.042*u);p+=`M${f1(bx-w*.6)} ${f1(by)}q${f1(w*.6)} ${f1(-w*.8)} ${f1(w*1.2)} 0l${f1(w*.3)} ${f1(w*1.7)}q${f1(-w*.9)} ${f1(w*.6)} ${f1(-w*1.8)} 0Z`;if(i>3)q+=`M${f1(bx)} ${f1(by+w*1.9)}h.5`;if(i<3)r+=`M${f1(bx)} ${f1(by-w)}h.5`}
 a.p(p,z>10?'#b877ae':'#a9528f').line(q,'#f3d9e8',Math.max(2,k*.022)).line(r,'#c7d79a',Math.max(2,k*.025));}
// 6d. white picket fence
{const X=-2.7;let sh='';for(const h of[.32,.72])a.p(side(X-.03,h,h+.09,3.4,45),'#d9d8cc');
 for(let z=40;z>3.5;z-=z>14?1:.32){const w=.09,p=poly([pr(X,0,z+w),pr(X,.9,z+w),pr(X,1.02,z+w/2),pr(X,.9,z),pr(X,0,z)]);a.p(p,z>16?'#e9e9da':'#fbf8ee');if(z<14)sh+=seg(pr(X,.02,z+w),pr(X,.9,z+w))}
 a.line(sh,'#a9ab9a',2,.8);
 for(const z of[4.4,6.2,8.6,12,17]){a.p(side(X+.02,0,1.1,z,z+.13),'#eeece0').p(front(X-.04,X+.04,0,1.1,z),'#fdfbf3')}}
// 6e. long grass and ox-eye daisies in front of the fence
grass(50,-2.6,-1.8,4.4,30);
{let st='',pe='',ey='';for(let i=0;i<46;i++){const z=i<34?R(5,9.5):R(9.5,17),[x,y]=pr(R(-2.6,-1.85),0,z),k=1000/z;if(x<8)continue;const t=y-R(.22,.55)*k,x2=x+R(-.08,.08)*k,r=k*.05;
  st+=`M${f1(x)} ${f1(y)}Q${f1(x)} ${f1((y+t)/2)} ${f1(x2)} ${f1(t)}`;for(let j=0;j<10;j++){const g=j*.628;pe+=`M${f1(x2)} ${f1(t)}l${f1(Math.cos(g)*r)} ${f1(Math.sin(g)*r*.62)}`}ey+=`M${f1(x2)} ${f1(t)}h.5`}
 a.line(st,'#728f42',2).line(pe,'#fffdf4',4.5).line(ey,'#e9b52f',7);}
// 6f. tufts along the ballast edge
for(let z=3.6;z<24;z+=z*.09){const[x,y]=pr(-1.72+R(-.05,.08),0,z);if(x>-40&&y<1230)a.use('tf',x,y,Math.min(1.1,4/z),['#7c9a49','#96b25b'][Math.floor(R()*2)])}

// 1d. signal: white post, red arm lowered
a.soft(240,601,34,6,'#3c4a30',.5);
a.p('M251 600L252 414H258L260 600Z',a.lg(251,0,260,0,'#d8d8d0','#ffffff'));
a.p('M248 414L255 399L262 414Z','#2f3b36').p('M247 590h16v11h-16Z','#3a403c');
a.line('M249 600V424M263 600V500','#6b7570',1.5,.7);
a.p('M254 424L307 461L297 476L247 436Z','#c8423a').p('M289 449L297 455L287 469L279 463Z','#fbf5e8').line('M254 424L307 461','#e98a78',2,.8);
a.p('M243 420h14v22h-14Z','#2f3b36').e(250,427,4,4,'#d9a441').e(250,437,4,4,'#6fb493').e(255,431,3,3,'#e9e6da');

// 7b. small flower bed at the bottom right corner
{const bed=S([[1010,1220,1],[1022,1150],[1058,1108],[1120,1086],[1180,1080],[1230,1076,1],[1230,1220,1]]);
 a.soft(1070,1150,110,80,'#4d4037',.45);
 a.p(bed,'#6b4c39');a.line('M1012 1214Q1018 1140 1060 1108Q1110 1080 1230 1076','#e3d8bf',18).line('M1012 1214Q1018 1140 1060 1108Q1110 1080 1230 1076','#8d7d66',2,.6);
 let j='';for(const[x,y,g]of[[1013,1180,2],[1027,1143,40],[1060,1108,55],[1103,1090,80],[1160,1080,88]])j+=`M${x-Math.round(9*Math.cos(g/57))} ${y-Math.round(9*Math.sin(g/57))}l${Math.round(18*Math.cos(g/57))} ${Math.round(18*Math.sin(g/57))}`;a.line(j,'#8d7d66',2,.7);
 for(const[x,y,k,c]of[[1095,1125,1,'#527f3d'],[1170,1112,1.1,'#5f8c44'],[1056,1168,1,'#6b9a4c'],[1130,1165,1.3,'#4c773a'],[1195,1170,1.2,'#6b9a4c'],[1085,1205,1.3,'#5f8c44'],[1165,1208,1.4,'#527f3d']])a.use('gl',x,y,k*1.15,c);
 const bloom=(x,y,r,c,e)=>{let p='';for(let j=0;j<8;j++){const g=j*.785;p+=`M${x} ${y}l${f1(Math.cos(g)*r)} ${f1(Math.sin(g)*r*.75)}`}a.line(p,c,r*.6).e(x,y,r*.34,r*.28,e)};
 for(const[x,y,r,c]of[[1088,1118,13,'#f2b63d'],[1126,1102,11,'#fffaf0'],[1172,1106,14,'#d9534a'],[1052,1160,12,'#fffaf0'],[1122,1150,15,'#f2b63d'],[1160,1142,12,'#9a86c8'],[1196,1158,15,'#fffaf0'],[1080,1190,15,'#d9534a'],[1138,1196,16,'#fffaf0'],[1188,1200,14,'#f2b63d'],[1038,1198,11,'#9a86c8']])bloom(x,y,r,c,c==='#f2b63d'?'#a5662a':'#f4c542');}
module.exports=a;
