/* Drawing tools for scenes: how the woods, garden, reef and machine scenes were made, plus "brushes" for the parts that are easy to get wrong.
   const {S,A,R,furry,leaves,tuft,mix}=require('./tools/draw.js');  Guide: planning/scene_tools.md. Worked example: planning/scene_example_woods.js */
let seed=7; const R=(a=1,b)=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;const r=((t^t>>>14)>>>0)/4294967296;return b===undefined?r*a:a+r*(b-a)};
const reseed=s=>{seed=s};
const n=v=>{let s=(Math.round(v*10)/10).toString();if(s==='-0')s='0';return s.replace(/^0\./,'.').replace(/^-0\./,'-.')};
const J=(...v)=>v.map(n).reduce((o,t,i)=>o+(i&&t[0]!=='-'?' ':'')+t,'');
const P=(x,y)=>J(x,y);const r1=v=>Math.round(v*10)/10;let snap=r1;
// smooth curve through points; third item 1 = sharp corner
function S(pts,closed=true){const N=pts.length,g=i=>closed?pts[(i+N)%N]:pts[Math.max(0,Math.min(N-1,i))];
 let q=[r1(pts[0][0]),r1(pts[0][1])],d='M'+P(...q),poly=[pts[0].slice(0,2)];const segs=closed?N:N-1;
 const h=(a,b,c,len,sgn)=>{if(b[2]||(a===b)||(b===c))return null;const dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy)||1;return[b[0]+sgn*dx/l*len,b[1]+sgn*dy/l*len]};
 for(let i=0;i<segs;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2),L=Math.hypot(p2[0]-p1[0],p2[1]-p1[1])*.36;
  const c1=h(p0,p1,p2,L,1)||[p1[0]+(p2[0]-p1[0])/3,p1[1]+(p2[1]-p1[1])/3],c2=h(p1,p2,p3,L,-1)||[p2[0]-(p2[0]-p1[0])/3,p2[1]-(p2[1]-p1[1])/3];
  const e=[r1(p2[0]),r1(p2[1])];d+='c'+J(c1[0]-q[0],c1[1]-q[1],c2[0]-q[0],c2[1]-q[1],e[0]-q[0],e[1]-q[1]);q=e;
  for(let k=1;k<=8;k++){const t=k/8,u=1-t;poly.push([0,1].map(j=>u*u*u*p1[j]+3*u*u*t*c1[j]+3*u*t*t*c2[j]+t*t*t*p2[j]))}}
 if(closed){d+='Z';poly.pop()}
 return{d,poly}}
const inPoly=(poly,x,y)=>{let r=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const[a,b]=poly[i],[c,e]=poly[j];if((b>y)!==(e>y)&&x<(c-a)*(y-b)/(e-b)+a)r=!r}return r};
const bbox=p=>{const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);return[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]};
// walk polyline every step
function walk(poly,step,closed=true){const o=[];let acc=0;const M=closed?poly.length:poly.length-1;for(let i=0;i<M;i++){const a=poly[i],b=poly[(i+1)%poly.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!l)continue;let t=acc;while(t<l){o.push([a[0]+(b[0]-a[0])*t/l,a[1]+(b[1]-a[1])*t/l,Math.atan2(b[1]-a[1],b[0]-a[0])]);t+=step}acc=t-l}return o}
// jagged fur outline. amp(x,y) spike size, lean -1..1 along travel
function furry(sh,step,amp,lean=1){step*=1.35;const w=walk(sh.poly,step);let c=0,poly=sh.poly;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];c+=a[0]*b[1]-b[0]*a[1]}const sg=c>0?-1:1;
 let q=[r1(w[0][0]),r1(w[0][1])],d='M'+P(...q)+'l';const to=(x,y)=>{x=r1(x);y=r1(y);const t=J(x-q[0],y-q[1]);d+=(d.endsWith('l')||t[0]==='-'?'':' ')+t;q=[x,y]};for(let i=0;i<w.length;i++){const a=w[i],b=w[(i+1)%w.length];const A=(typeof amp==='function'?amp(a[0],a[1]):amp)*R(.5,1.2);const nx=-Math.sin(a[2])*sg,ny=Math.cos(a[2])*sg,ln=typeof lean==='function'?lean(a[0],a[1]):lean;
  if(A<.3){to(b[0],b[1]);continue}
  const tx=(ln>0?b[0]:a[0])+nx*A+Math.cos(a[2])*A*ln*.9,ty=(ln>0?b[1]:a[1])+ny*A+Math.sin(a[2])*A*ln*.9;
  to(tx,ty);to(b[0],b[1])}
 return{d:d+'Z',poly:sh.poly}}
class Art{constructor(w,h){this.w=w;this.h=h;this.defs='';this.b='';this.k=0;this.sg={}}
 id(){return'abcdefghijklmnopqrstuvwxyz'[this.k%26]+(this.k++/26|0||'')}
 raw(s){this.b+=s;return this}
 lg(x1,y1,x2,y2,...st){const i=this.id();this.defs+=`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}">${this.st(st)}</linearGradient>`;return`url(#${i})`}
 rg(cx,cy,r,...st){const i=this.id();this.defs+=`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}">${this.st(st)}</radialGradient>`;return`url(#${i})`}
 st(st){return st.map((s,i)=>{const[c,o,op]=Array.isArray(s)?s:[s,i/(st.length-1)];return`<stop${o?` offset="${Math.round(o*100)/100}"`:''} stop-color="${c}"${op!==undefined?` stop-opacity="${op}"`:''}/>`}).join('')}
 p(sh,fill,extra=''){this.b+=`<path d="${sh.d||sh}" fill="${fill}"${extra?' '+extra:''}/>`;return this}
 line(sh,col,sw,op=1,extra=''){this.b+=`<path d="${sh.d||sh}" stroke="${col}" stroke-width="${sw}"${op<1?` opacity="${op}"`:''}${extra?' '+extra:''}/>`;return this}
 e(cx,cy,rx,ry,fill,rot=0,op=1){this.b+=`<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${rot?` transform="rotate(${Math.round(rot)} ${n(cx)} ${n(cy)})"`:''}${op<1?` opacity="${op}"`:''}/>`;return this}
 soft(cx,cy,rx,ry,col,op=.5,rot=0){let i=this.sg[col];if(!i){i=this.sg[col]=this.id();this.defs+=`<radialGradient id="${i}"><stop stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`}return this.e(cx,cy,rx,ry,`url(#${i})`,rot,op)}
 clip(sh,fn){const i=this.id();this.defs+=`<clipPath id="${i}"><path d="${sh.d||sh}"/></clipPath>`;this.b+=`<g clip-path="url(#${i})">`;fn();this.b+='</g>';return this}
 // strokes following a flow. ang in degrees
 fur(sh,N,ang,len,col,sw,op=1,o={}){N=Math.round(N*(o.keep||1));const[x0,y0,x1,y1]=bbox(sh.poly);let L=[],t=0;while(L.length<N&&t++<N*60){const x=R(x0,x1),y=R(y0,y1);if(!inPoly(sh.poly,x,y)||(o.where&&!o.where(x,y)))continue;
  if(L.some(q=>Math.hypot(q[0]-x,q[1]-y)<(o.gap||3)))continue;
  const a=((typeof ang==='function'?ang(x,y):ang)+R(-1,1)*(o.jit??10))/57.3,l=(typeof len==='function'?len(x,y):len)*R(.75,1.35),b=R(-.13,.13)*l;const dx=Math.cos(a)*l,dy=Math.sin(a)*l;if(!o.free&&!inPoly(sh.poly,x+dx,y+dy))continue;
  L.push([Math.round(x),Math.round(y),r1(dx/2-Math.sin(a)*b),r1(dy/2+Math.cos(a)*b),Math.round(dx),Math.round(dy)])}
  let d='',c=[0,0];while(L.length){let k=0,m=1e9;L.forEach((q,i)=>{const e=Math.max(Math.abs(q[0]-c[0]),Math.abs(q[1]-c[1]));if(e<m){m=e;k=i}});const q=L.splice(k,1)[0];d+=(d?'m':'M')+J(q[0]-c[0],q[1]-c[1])+'q'+J(q[2],q[3],q[4],q[5]);c=[q[0]+q[4],q[1]+q[5]]}
  return d?this.line(d,col,sw,op):this}
 eye(x,y,r,iris,rim='#1a120d',o={}){this.e(x,y,r*1.28,r*1.16,rim,o.rot||0);if(iris)this.e(x,y,r,r*.95,iris);const pr=o.pupil||[.6,.6];this.e(x,y,r*pr[0],r*pr[1],'#0b0807');if(iris)this.soft(x+r*.3,y+r*.45,r*.6,r*.45,'#fff',.35);this.e(x-r*.32,y-r*.38,r*.3,r*.26,'#fff');return this}
 out(){let defs=this.defs,b=this.b;const all=defs+b,cnt={};for(const m of all.matchAll(/ d="([^"]+)"/g))cnt[m[1]]=(cnt[m[1]]||0)+1;let ex='';
  for(const d in cnt)if(cnt[d]>1&&d.length>60){const i=this.id();ex+=`<path id="${i}" d="${d}"/>`;const f=x=>x.split(`<path d="${d}"`).join(`<use href="#${i}"`);defs=f(defs);b=f(b)}
  return min(`<defs>${ex}${defs}</defs><g fill="none" stroke-linecap="round" stroke-linejoin="round">${b}</g>`)}}
const setInt=()=>{snap=Math.round};const min=s=>s.replace(/ d="([^"]+)"/g,(m,d)=>` d="${mind(d)}"`).replace(/ (opacity|stroke-width|stop-opacity|offset)="0\./g,' $1=".');
// number formatting: 1 decimal, no leading zero, drop separators that are not needed
function mind(d){const T=d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g),AR={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,Z:0};let o='',prev='',last='',x=0,y=0,sx=0,sy=0,i=0,cmd='';
 const put=(c,v)=>{const N=v.map(q=>n(q));let s=(c===last&&c!=='M')||(last==='m'&&c==='l'&&0)?'':c,p=s?'':prev;for(const t of N){s+=(p===''||t[0]==='-'||(t[0]==='.'&&p.includes('.')))?t:' '+t;p=t}return[s,p]};
 while(i<T.length){if(/[a-zA-Z]/.test(T[i]))cmd=T[i++];const u=cmd.toUpperCase(),k=AR[u];if(u==='Z'){o+='Z';last='Z';prev='';x=sx;y=sy;continue}
  let v=T.slice(i,i+k).map(q=>snap(+q));i+=k;const rel=cmd!==u;const ab=v.map((q,m)=>u==='H'?q+(rel?x:0):u==='V'?q+(rel?y:0):q+(rel?(m%2?y:x):0)),re=ab.map((q,m)=>u==='H'?q-x:u==='V'?q-y:q-(m%2?y:x));
  const a1=put(u,ab),a2=put(u.toLowerCase(),re),z=o===''||a1[0].length<a2[0].length?[a1,u]:[a2,u.toLowerCase()];o+=z[0][0];prev=z[0][1];last=z[1];
  if(u==='H')x=ab[0];else if(u==='V')y=ab[0];else{x=ab[k-2];y=ab[k-1]}if(u==='M'){sx=x;sy=y;cmd=rel?'l':'L'}}
 return o}
const A=(w,h)=>new Art(w,h);
// flow from list of [x,y,deg] by inverse distance
const flow=pts=>(x,y)=>{let sx=0,sy=0;for(const[a,b,g]of pts){const w=1/((x-a)**2+(y-b)**2+20);sx+=w*Math.cos(g/57.3);sy+=w*Math.sin(g/57.3)}return Math.atan2(sy,sx)*57.3};
// many leaves in ONE path, scattered in an oval w x h around 0,0
const leaves=(count,w,h,len)=>{let p='';const r=Math.round;for(let i=0;i<count;i++){const t=R(0,6.28),k=Math.sqrt(R()),x=Math.cos(t)*k*w,y=Math.sin(t)*k*h,g=R(0,6.28),l=len*R(.7,1.3),c=Math.cos(g)*l,s=Math.sin(g)*l;p+=`M${r(x)} ${r(y)}q${r(c*.4-s*.42)} ${r(s*.4+c*.42)} ${r(c)} ${r(s)}q${r(-c*.4+s*.42)} ${r(-s*.4-c*.42)} ${r(-c)} ${r(-s)}`}return p};
// one grass tuft in ONE path, root at 0,0
const tuft=(blades=13,tall=60)=>{let p='';const r=Math.round,m=(blades-1)/2;for(let i=0;i<blades;i++){const x=(i-m)*5,l=R(.55,1.15)*tall*(1-Math.abs(i-m)/(m+5)),b=(i-m)*5.5+R(-6,6);p+=`M${r(x-3)} 0Q${r(x+b*.2-2)} ${r(-l*.6)} ${r(x+b)} ${r(-l)}Q${r(x+b*.2+3)} ${r(-l*.5)} ${r(x+3)} 0Z`}return p};
Art.prototype.def=function(id,d){this.defs+=`<path id="${id}" d="${d.d||d}"/>`;return this};
Art.prototype.use=function(id,x,y,k,col,o={}){this.b+=`<use href="#${id}" fill="${col}" transform="translate(${n(x)} ${n(y)})scale(${+(o.flip?-k:k).toFixed(3)} ${+(k*(o.flat||1)).toFixed(3)})${o.rot?`rotate(${Math.round(o.rot)})`:''}"${o.op?` opacity="${o.op}"`:''}/>`;return this};
Art.prototype.save=function(f){require('fs').writeFileSync(f,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}">${this.out()}</svg>`)};

// plain point lists are welcome anywhere a shape is
const shp=s=>Array.isArray(s)?S(s):s;
for(const m of['p','line','clip','fur']){const o=Art.prototype[m];Art.prototype[m]=function(s,...r){return o.call(this,shp(s),...r)}}
const furry2=(s,...r)=>furry(shp(s),...r);
const mix=(a,b,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const inside=(z,x,y)=>Array.isArray(z)&&typeof z[0]==='number'?x>z[0]&&x<z[2]&&y>z[1]&&y<z[3]:inPoly(shp(z).poly,x,y);
// ---- brushes: things that are easy to get wrong, done once ----
// a trunk that flares into roots. x = middle, base = ground line, w = width at the top; it may run off the edge
Art.prototype.trunk=function(o){const{x,base,top=-10,w=90,lean=0,flare=1,col=['#c4b08c','#93806a','#64543f']}=o,H=base-top,g=t=>x+lean*(1-t),W=w/2,f=w*.3*flare;
 const s=S([[g(0)-W*.86,top,1],[g(0)+W*.86,top,1],[g(.4)+W*.94,top+H*.4],[g(.75)+W*1.04,top+H*.75],[x+W*1.18+f*.25,base-H*.1],[x+W*1.3+f,base-2,1],[x+W*.7,base+w*.05],[x+W*.1,base+w*.1],[x-W*.6,base+w*.05],[x-W*1.3-f,base-2,1],[x-W*1.18-f*.25,base-H*.1],[g(.75)-W*1.04,top+H*.75],[g(.4)-W*.94,top+H*.4]]);
 this.soft(x+w*.5,base+w*.05,w*1.9,w*.26,mix(col[2],'#3c4a30',.5),.5);
 this.p(s,this.lg(x-W*1.1,0,x+W*1.1,0,[col[0],0],[col[1],.45],[col[2],1]));
 this.clip(s,()=>{const N=Math.max(8,Math.round(w*H/2600));for(const[c,m,op]of[[mix(col[2],'#3a2c20',.4),N,.5],[mix(col[0],'#fff0d0',.4),Math.round(N/2.5),.55]]){let d='';for(let i=0;i<m;i++){const t=R(),y=top+t*H*.96,l=R(.35,1.1)*w,u=R(-.88,.88)*W;d+=`M${n(g(t)+u)} ${n(y)}q${n(R(-.07,.07)*w)} ${n(l/2)} ${n(R(-.03,.03)*w+(t>.8?u*.25:0))} ${n(l)}`}this.line(d,c,Math.max(1.2,w/38),op)}});
 return s};
// a tapering branch along points, w0 wide at the start and w1 at the tip
Art.prototype.branch=function(pts,w0,w1,col=['#b7a381','#8a7660','#5c4d3a']){const c=S(pts,false).poly,a=[],b=[];c.forEach((p,i)=>{const q=c[Math.min(i+1,c.length-1)],r=c[Math.max(i-1,0)],l=Math.hypot(q[0]-r[0],q[1]-r[1])||1,w=(w0+(w1-w0)*i/(c.length-1))/2,nx=-(q[1]-r[1])/l*w,ny=(q[0]-r[0])/l*w;if(i%3===0||i===c.length-1){a.push([p[0]+nx,p[1]+ny]);b.unshift([p[0]-nx,p[1]-ny])}});const ys=c.map(p=>p[1]);
 return this.p(S([...a,...b]),this.lg(0,Math.min(...ys)-w0/2,0,Math.max(...ys)+w0/2,[col[0],0],[col[1],.5],[col[2],1]))};
// foliage from real leaves in depth order: dark behind, own colour, bright and small on top. spots = [[x,y,size],...] size 1 is about 200 px wide
Art.prototype.foliage=function(spots,tones,o={}){const id='lv';if(!this.lvd){this.lvd=1;for(let v=0;v<3;v++)this.def(id+v,leaves(44,100,58,21))}const one=(k,dy,c,op,m)=>spots.forEach(([x,y,z],i)=>{for(let j=0;j<m;j++)this.use(id+(i+j)%3,x+R(-22,22)*z,y+(dy+R(-16,16))*z,z*k*R(.9,1.12),c,{rot:R(0,360),op})});
 one(1.12,14,tones[0],.95,o.dense||1);one(1,0,tones[1],1,o.dense||1);one(.86,-8,tones[2],1,1);if(tones[3])one(.62,-20,tones[3],.95,1);return this};
// a whole tree standing in the middle distance. h = full height, tones as in foliage; far (0..1) fades it into the air
Art.prototype.tree=function(x,base,h,tones,o={}){const far=o.far||0,air=o.air||'#e6e6d8',t=tones.map(c=>mix(c,air,far)),b=(o.bark||['#a99576','#7f6d57','#594a3a']).map(c=>mix(c,air,far)),w=h*.07,cy=base-h*.63,r=h*.34;
 this.soft(x+h*.12,base,h*.42,h*.045,mix('#56603a',air,far),.55);
 this.trunk({x,base,top:base-h*.46,w,flare:.8,col:b});for(const[dx,dy]of[[-.2,-.66],[.21,-.7],[-.07,-.84],[.1,-.86]])this.branch([[x,base-h*.4],[x+dx*h*.4,base-h*.54],[x+dx*h,base+dy*h]],w*.62,w*.14,b);
 // crown: seven to nine overlapping boughs of leaves, dark ones behind, sunlit ones upper left
 const L=[[.02,.16,.62,0],[.62,.2,.5,0],[-.62,.24,.5,0],[.34,-.42,.56,0],[-.78,-.02,.42,1],[.74,-.1,.44,1],[-.36,-.36,.56,1],[.12,-.7,.46,1],[.2,.08,.5,1],[-.28,.18,.44,2]],id='tr';
 if(!this.trd){this.trd=1;for(let v=0;v<3;v++)this.def(id+v,leaves(40,58,42,11))}
 for(const[dx,dy,z,k]of L){const X=x+dx*r*R(.92,1.08),Y=cy+dy*r*R(.92,1.08),q=r*z*R(.92,1.08),m=[];for(let i=0;i<9;i++){const g=i/9*6.28,u=R(.84,1.14);m.push([X+Math.cos(g)*q*1.12*u,Y+Math.sin(g)*q*.82*u])}
  const lo=mix(t[0],t[1],k*.3),mi=mix(t[0],t[1],.45+k*.27),hi=mix(t[1],t[2],k*.36);this.p(furry(S(m),Math.max(5,h*.03),h*.024,.3),this.lg(X-q*.7,Y-q*.8,X+q*.5,Y+q*.8,[hi,0],[mi,.5],[lo,1]));
  const e=q/62;this.use(id+k,X+q*.12,Y+q*.16,e,lo,{rot:R(0,360),op:.6});this.use(id+(k+1)%3,X-q*.05,Y-q*.06,e*.95,mix(t[1],t[2],k*.4),{rot:R(0,360),op:.9});if(k)this.use(id+(k+2)%3,X-q*.22,Y-q*.28,e*.62,k>1?(t[3]||mix(t[2],'#fff2c8',.35)):t[2],{rot:R(0,360),op:.95})}
 return this};
// a misty row of far trees along the horizon, one shape
Art.prototype.farTrees=function(x0,x1,y,h,col,op=.8){let d='';for(let x=x0;x<x1;){const w=h*R(.5,1.3),t=h*R(.5,1.1),v=()=>R(.82,1.12),p=[[x-w*.1,y+4,1],[x-w*.02,y-t*.45*v()],[x+w*.14,y-t*.78*v()],[x+w*.34,y-t*.86*v()],[x+w*.5,y-t*v()],[x+w*.7,y-t*.8*v()],[x+w*.94,y-t*.55*v()],[x+w*1.08,y+4,1]];d+=furry(S(p),9,5,.3).d;x+=w*R(.6,.95)}return this.p(d,col,`opacity="${op}"`)};
// a road, path or stream that keeps its perspective: centre line [[x,y],...] from far to near, width set by distance below the horizon
Art.prototype.way=function(pts,horizon,nearWidth,paint,o={}){const c=S(pts,false).poly,H=1200-horizon,a=[],b=[];c.forEach((p,i)=>{if(i%4&&i<c.length-1)return;const w=Math.max(3,nearWidth*Math.pow(Math.max(0,p[1]-horizon)/H,.9))/2*R(.96,1.04);a.push([p[0]-w,p[1]]);b.unshift([p[0]+w,p[1]])});const s=S([...a,...b].map((p,i,q)=>i===0||i===a.length-1||i===a.length||i===q.length-1?[...p,1]:p));
 if(o.verge){this.line(s,o.verge,5,.45);let d='';for(const e of[a,b])e.forEach((p,i)=>{for(let j=0;j<5;j++){const q=e[i+1]||p,u=R(),k=(p[1]-horizon)/H,l=(4+20*k)*R(.6,1.2);if(p[1]>1200)continue;d+=`M${n(p[0]+(q[0]-p[0])*u+R(-3,3)*(1+k))} ${n(p[1]+(q[1]-p[1])*u+2)}q${n(R(-2,2))} ${n(-l*.6)} ${n(R(-.45,.45)*l)} ${n(-l)}`}});this.after=()=>this.line(d,o.verge,2,.8)}this.p(s,paint);
 if(o.grit)this.clip(s,()=>o.grit.forEach((g,j)=>{let d='';for(let i=0;i<(o.count||110);i++){const y=horizon+H*Math.pow(R(),.75),k=(y-horizon)/H,x=c.reduce((m,p)=>Math.abs(p[1]-y)<Math.abs(m[1]-y)?p:m)[0]+R(-.52,.52)*nearWidth*Math.pow(k,.9),w=1+k*9*R(.5,1.3),h=w*.5;d+=`M${n(x-w)} ${n(y)}q${n(w*.3)} ${n(-h*1.3)} ${n(w)} ${n(-h)}t${n(w)} ${n(h)}q${n(-w*.9)} ${n(h)} ${n(-2*w)} 0`}this.p(d,g,`opacity="${o.gritOp||.6}"`)}));if(this.after){this.after();this.after=0}return s};
// put things on the ground at the right size for their distance, never on top of the areas in avoid (shapes, or boxes [x0,y0,x1,y1])
Art.prototype.scatter=function(count,horizon,avoid,fn,o={}){let g=0,k=0;while(k<count&&g++<count*40){const t=Math.pow(R(),o.near||.7),y=horizon+25+(1190-horizon-25)*t,x=R(o.x0??0,o.x1??1200);if(avoid.some(z=>inside(z,x,y)))continue;fn(x,y,.18+.95*(y-horizon)/(1200-horizon),k++)}return this};
// single leaves: falling through the air (flat 1) or lying on the ground (flat .4)
Art.prototype.leaf=function(x,y,size,col,o={}){if(!this.lf1){this.lf1=1;this.def('leaf1','M-10 0Q-4-7 10 0Q-3 6-10 0Z')}return this.use('leaf1',x,y,size/20,col,{rot:R(0,360),...o})};
module.exports={S,A,R,reseed,n,inPoly,bbox,walk,furry:furry2,flow,leaves,tuft,mix};
