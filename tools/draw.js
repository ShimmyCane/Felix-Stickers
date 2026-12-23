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
 id(){return'abcdefghijklmnopqrstuvwxyz'[this.k%26]+(this.k++/26|0||'')+'_'} // the _ keeps these names apart from names given by hand, such as b1
 raw(s){this.b+=s;return this}
 lg(x1,y1,x2,y2,...st){const i=this.id();this.defs+=`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}">${this.st(st)}</linearGradient>`;return`url(#${i})`}
 rg(cx,cy,r,...st){const i=this.id();this.defs+=`<radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}">${this.st(st)}</radialGradient>`;return`url(#${i})`}
 st(st){return st.map((s,i)=>{const[c,o,op]=Array.isArray(s)?s:[s,i/(st.length-1)];return`<stop${o?` offset="${Math.round(o*100)/100}"`:''} stop-color="${c}"${op!==undefined?` stop-opacity="${op}"`:''}/>`}).join('')}
 p(sh,fill,extra=''){this.b+=`<path d="${sh.d||sh}" fill="${fill}"${extra?' '+extra:''}/>`;return this}
 line(sh,col,sw,op=1,extra=''){this.b+=`<path d="${sh.d||sh}" stroke="${col}" stroke-width="${sw}"${op<1?` opacity="${op}"`:''}${extra?' '+extra:''}/>`;return this}
 e(cx,cy,rx,ry,fill,rot=0,op=1){this.b+=`<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${rot?` transform="rotate(${Math.round(rot)} ${n(cx)} ${n(cy)})"`:''}${op<1?` opacity="${op}"`:''}/>`;return this}
 soft(cx,cy,rx,ry,col,op=.5,rot=0){const big=rx>=200&&ry>=120,k=big?col+'*':col;let i=this.sg[k];if(!i){i=this.sg[k]=this.id();const f=(o,q)=>`<stop offset="${o}" stop-color="${col}" stop-opacity="${q}"/>`;this.defs+=`<radialGradient id="${i}"><stop stop-color="${col}"/>${big?f('.4','.6')+f('.75','.13'):''}<stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`}return this.e(cx,cy,rx,ry,`url(#${i})`,rot,op)}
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
function mind(d){if(/[aA]/.test(d))return d;const T=d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g),AR={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,Z:0};let o='',prev='',last='',x=0,y=0,sx=0,sy=0,i=0,cmd='';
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
// one grass tuft in ONE path, root at 0,0. Blades spring from one small spot, so the foot is never a flat cut
const tuft=(blades=13,tall=60)=>{let p='';const r=v=>Math.round(v*10)/10,m=(blades-1)/2;for(let i=0;i<blades;i++){const u=(i-m)/(m||1),x=u*blades*1.1,y=(1-u*u)*tall*.07,l=R(.55,1.15)*tall*(1-.42*Math.abs(u)),b=u*blades*3.4+R(-6,6),w=tall*.05+.8;p+=`M${r(x)} ${r(y)}Q${r(x+b*.2-w)} ${r(-l*.55)} ${r(x+b)} ${r(-l)}Q${r(x+b*.2+w)} ${r(-l*.5)} ${r(x)} ${r(y)}Z`}return p};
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
 if(!this.trd){this.trd=1;for(let v=0;v<3;v++)this.def(id+v,leaves(34,58,42,12))}
 for(const[dx,dy,z,k]of L){const X=x+dx*r*R(.92,1.08),Y=cy+dy*r*R(.92,1.08),q=r*z*R(.92,1.08),m=[];for(let i=0;i<9;i++){const g=i/9*6.28,u=R(.84,1.14);m.push([X+Math.cos(g)*q*1.12*u,Y+Math.sin(g)*q*.82*u])}
  const lo=mix(t[0],t[1],k*.3),mi=mix(t[0],t[1],.45+k*.27),hi=mix(t[1],t[2],k*.36);this.p(furry(S(m),Math.max(6,h*(h<150?.07:.042)),h*.026,.3),this.lg(X-q*.7,Y-q*.8,X+q*.5,Y+q*.8,[hi,0],[mi,.5],[lo,1]));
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

// ---- brushes, second box: rock, water, sky, mountains, other trees, built surfaces ----
// a boulder with planes: top lit, front in its own colour, right side in shade. Stands on base, x = middle
Art.prototype.rock=function(x,base,w,h,o={}){const c=o.col||['#d3cbbb','#a39a8b','#6d665e'],v=(a,b)=>R(a,b),X=u=>x+u*w,Y=t=>base-t*h;
 const p={a:[X(-.5*v(.94,1.04)),Y(.05)],b:[X(-.47),Y(v(.38,.52))],c:[X(-.3*v(.9,1.1)),Y(v(.78,.9))],d:[X(v(-.08,.06)),Y(1)],e:[X(v(.2,.28)),Y(v(.84,.95))],f:[X(.42),Y(v(.5,.64))],g:[X(.5),Y(.1)],h:[X(.36),Y(-.04)],i:[X(-.1),Y(-.07)],j:[X(-.38),Y(-.04)],m:[X(v(-.12,-.02)),Y(v(.56,.68))],q:[X(v(.16,.24)),Y(v(.48,.58))]};
 const out=S([p.a,p.b,[...p.c,1],p.d,[...p.e,1],p.f,p.g,p.h,p.i,p.j]);if(!o.noShadow)this.soft(x+w*.1,base+h*.02,w*.72,Math.max(5,h*.14),o.shadow||'#2f3328',.5);
 this.p(out,this.lg(X(-.5),Y(.9),X(.5),Y(0),[c[0],0],[c[1],.5],[c[2],1]));
 this.clip(out,()=>{this.p(S([p.b,[...p.c,1],p.d,[...p.e,1],[...p.q,1],[...p.m,1]]),this.lg(0,Y(1),0,Y(.45),[mix(c[0],'#fff8e8',.35),0],[c[0],1]),'opacity=".85"').p(S([[...p.q,1],[...p.e,1],p.f,p.g,p.h,[X(.14),Y(-.05)]]),mix(c[2],'#2c2a33',.18),'opacity=".5"');
  this.soft(X(0),Y(-.02),w*.6,h*.28,mix(c[2],'#23221f',.4),.6);
  const seam=S([p.m,[X(-.1),Y(.34)],[X(-.16),Y(.05)]],false);this.line(seam,mix(c[2],'#201d1a',.3),Math.max(1,w/70),.55).line(S([p.b,p.m,p.q],false),mix(c[0],'#ffffff',.4),Math.max(1,w/80),.5);
  let d='',g='';for(let i=0;i<14;i++){const a=X(R(-.45,.45)),b=Y(R(.05,.9)),l=w*R(.02,.07);d+=`M${n(a)} ${n(b)}q${n(l*.5)} ${n(-l*.3)} ${n(l)} ${n(l*.2)}`;g+=`M${n(X(R(-.45,.3)))} ${n(Y(R(.3,.95)))}l${n(l*.7)} ${n(-l*.12)}`}this.line(d,c[2],Math.max(.8,w/110),.55).line(g,'#fff6e2',Math.max(.8,w/120),.5);
  if(o.moss)this.p(furry(S([[X(-.52),Y(.55)],[...p.c],[...p.d],[...p.e],[X(.3),Y(.72)],[X(.05),Y(.78)],[X(-.2),Y(.62)]]),6,5,.3),this.lg(0,Y(1.05),0,Y(.5),[mix(o.moss,'#f2f4b0',.35),0],[o.moss,1]))});return out};
// still water: a closed shore line in points, sky colours far to near. Soft wet bank instead of an outline; glints; optional reflections of things standing behind it
Art.prototype.pool=function(pts,cols,o={}){const s=shp(pts),[x0,y0,x1,y1]=bbox(s.poly),W=x1-x0,H=y1-y0,cx=(x0+x1)/2,cy=(y0+y1)/2,bank=o.bank||'#7d6a48';
 const grow=(kx,ky,dy)=>S(s.poly.filter((_,i)=>i%4===0).map(p=>[cx+(p[0]-cx)*kx,cy+(p[1]-cy)*ky+dy]));
 this.p(grow(1+34/W,1+16/H,3),bank,'opacity=".28"').p(grow(1+18/W,1+9/H,2),mix(bank,'#2b2318',.25),'opacity=".45"').p(grow(1+5/W,1+3/H,-1.5),mix(bank,'#1d1812',.45),'opacity=".6"');
 this.p(s,this.lg(0,y0,0,y1,...cols.map((c,i)=>[c,i/(cols.length-1)])));
 this.clip(s,()=>{for(const[rx,rw,rh,c]of o.reflect||[]){let d='';for(let i=0;i<9;i++){const y=y0+rh*i/9,h=rh/9*.8,w=rw*(1-i*.05);d+=`M${n(rx-w/2+R(-4,4))} ${n(y)}h${n(w)}l${n(R(-6,6))} ${n(h)}h${n(-w)}Z`}this.p(d,c,'opacity=".22"');this.soft(rx,y0+rh*.4,rw*.7,rh*.62,c,.5)}
  this.soft(cx,y0,W*.55,H*.16,mix(bank,'#20251c',.5),.4);let d='',g='';for(let i=0;i<22;i++){const t=R(),y=y0+H*(.08+.88*t),l=W*R(.03,.12)*(.5+t),x=R(x0,x1);(i%3?d+=`M${n(x)} ${n(y)}q${n(l/2)} ${n(-1.5-2*t)} ${n(l)} 0q${n(-l/2)} ${n(1.5+2*t)} ${n(-l)} 0`:g+=`M${n(x)} ${n(y)}q${n(l/2)} 2 ${n(l)} 0q${n(-l/2)} -1 ${n(-l)} 0`)}this.p(d,o.glint||mix(cols[0],'#ffffff',.6),'opacity=".55"').p(g,mix(cols[cols.length-1],'#1c2c30',.35),'opacity=".35"')});return s};
// fair-weather cloud: flat soft base, heaped lit top. base = y of its underside
Art.prototype.cloud=function(x,base,w,h,o={}){const lit=o.lit||'#ffffff',sh=o.shade||'#b9c8d6',op=o.op||.95,N=Math.max(5,Math.round(w/42)),pk=R(-.25,.2),e=[];
 for(let i=0;i<=N;i++){const u=i/N*2-1,f=Math.exp(-Math.pow((u-pk)*1.55,2))*(1-u*u*u*u);e.push([x+u*w/2,base-h*Math.max(i&&i<N?.12:0,f*.82*R(.72,1.08))])}
 let d=`M${n(e[0][0])} ${n(e[0][1])}`;const top=[];for(let i=0;i<N;i++){const[a,b]=e[i],[c,f]=e[i+1],l=Math.hypot(c-a,f-b),nx=(f-b)/l,ny=-(c-a)/l,k=l*R(.5,.68);d+=`C${n(a+nx*k)} ${n(b+ny*k)} ${n(c+nx*k)} ${n(f+ny*k)} ${n(c)} ${n(f)}`;top.push([(a+c)/2+nx*k*.4,(b+f)/2+ny*k*.4,l])}
 d+=`C${n(x+w*.42)} ${n(base+h*.07)} ${n(x-w*.42)} ${n(base+h*.07)} ${n(e[0][0])} ${n(e[0][1])}Z`;this.p(d,this.lg(0,base-h,0,base+h*.05,[lit,0],[mix(lit,sh,.3),.62],[sh,1]),`opacity="${op}"`);
 this.clip(d,()=>{for(const[cx,cy,l]of top){this.soft(cx+l*.25,cy+l*.75,l*.8,l*.42,sh,.6);this.soft(cx-l*.12,cy+l*.12,l*.62,l*.42,lit,.95)}});return this};
// thin high streaks of cloud, feathered at both ends
Art.prototype.streak=function(x,y,w,h,col,op=.6){for(const[dx,dy,a,b,k]of[[0,0,1,.5,1],[-.18,-.4,.6,.35,.8],[.2,.35,.7,.35,.7],[.05,-.1,.4,.3,.9]])this.soft(x+dx*w,y+dy*h,w/2*a,h/2*b*1.6,col,op*k,-1.5);return this};
// a ridge of far hills or mountains in one shape. peaks = how many, rough 0 (rolling) to 1 (jagged)
Art.prototype.ridge=function(x0,x1,base,h,col,o={}){const N=o.peaks||5,k=o.rough||0,p=[[x0-20,base+4,1]];for(let i=0;i<=N*2;i++){const u=i/(N*2),y=base-h*(i%2?R(.7,1):R(.35,.6));p.push([x0+(x1-x0)*u,y,k>.5?1:0]);if(k&&i<N*2)p.push([x0+(x1-x0)*(u+R(.15,.35)/(N*2)),y+(i%2?1:-1)*h*R(.05,.18)*k,k>.5?1:0])}p.push([x1+20,base+4,1]);const s=S(p);this.p(s,Array.isArray(col)?this.lg(0,base-h,0,base,...col):col,`opacity="${o.op||1}"`);return s};
// one big mountain in planes, light from the left. top = [x,y]; col = [lit rock, shaded rock]; snow 0..1 = how far down it reaches
Art.prototype.peak=function(top,base,x0,x1,o={}){const[tx,ty]=top,H=base-ty,c=o.col||['#b9b0ae','#6f7488'],sn=o.snow??.45,L=[],Q=[],M=[],N=7;
 for(let i=1;i<=N;i++){const t=i/N;L.push([tx+(x0-tx)*Math.pow(t,1.12)+R(-1,1)*H*.035,ty+H*t-(i<N?R(0,.05)*H:0),1]);Q.push([tx+(x1-tx)*Math.pow(t,1.12)+R(-1,1)*H*.035,ty+H*t-(i<N?R(0,.05)*H:0),1]);M.push([tx+(i%2?1:-1)*H*.05*R(.5,1.3)+H*.1*t,ty+H*t,1])}
 const T=[tx,ty,1],all=S([T,...Q,...L.slice().reverse()]),lt=S([T,...M,...L.slice().reverse()]),rt=S([T,...Q,...M.slice().reverse()]);
 this.p(all,c[1]).p(lt,this.lg(0,ty,0,base,[c[0],0],[mix(c[0],o.air||'#c9d3d8',.45),1])).p(rt,this.lg(0,ty,0,base,[c[1],0],[mix(c[1],o.air||'#c9d3d8',.45),1]));
 this.clip(all,()=>{for(let i=0;i<9;i++){const t=R(.12,.85),y=ty+H*t,left=i%2,ax=left?M[Math.min(N-1,Math.floor(t*N))][0]+(x0-tx)*t*R(.1,.75):M[Math.min(N-1,Math.floor(t*N))][0]+(x1-tx)*t*R(.1,.75),l=H*R(.12,.3),d=left?-1:1;this.p(S([[ax,y,1],[ax+d*l*.35,y+l*.5,1],[ax+d*l*.7,y+l*1.1,1],[ax+d*l*.12,y+l*.95,1],[ax-d*l*.12,y+l*.45,1]]),left?mix(c[0],c[1],.55):mix(c[1],'#3f4458',.35),'opacity=".45"')}
  if(sn){const zig=(A,B,k)=>{const e=[],m=6;for(let i=0;i<=m;i++){const u=i/m;e.push([A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u+(i%2?1:-1)*H*.055*R(.5,1.6)*k,1])}return e},iy=Math.max(1,Math.round(sn*N)),l=L[iy-1],q=Q[iy-1],m=M[iy-1];
   this.p(S([T,...M.slice(0,iy-1),...zig(m,l,1),...L.slice(0,iy-1).reverse()]),'#fdfaf5').p(S([T,...Q.slice(0,iy-1),...zig(q,m,1),...M.slice(0,iy-1).reverse()]),mix('#b8c8dc',c[1],.12));
   for(let i=0;i<7;i++){const t=R(sn*.9,Math.min(.92,sn+.35)),left=i%2,x=tx+((left?x0:x1)-tx)*t*R(.1,.7),y=ty+H*t,g=H*R(.06,.16),d=left?-1:1;this.p(S([[x,y,1],[x+d*g*.35,y+g*.55,1],[x+d*g*.42,y+g*1.1,1],[x+d*g*.1,y+g*.5,1]]),left?'#fbf8f3':'#c3d0e0')}}});return all};
// a spruce or fir, pointed, drooping layered boughs. snow:1 loads it
Art.prototype.spruce=function(x,base,h,tones,o={}){const far=o.far||0,air=o.air||'#dfe6e2',t=tones.map(c=>mix(c,air,far)),w=h*(o.width||.24);this.soft(x+h*.05,base,w*1.25,h*.03,mix('#2f3a2c',air,far),.45);this.p(S([[x-h*.018,base-h*.2,1],[x+h*.018,base-h*.2,1],[x+h*.024,base,1],[x-h*.024,base,1]]),mix('#6b5341',air,far));
 const N=o.layers||(h>220?10:h>110?7:5);for(let i=N;i>=0;i--){const u=i/N,y=base-h*.1-h*.86*(1-u),b=w*(.1+.9*u)*R(.88,1.1),dp=h*.86/N*1.75,m=Math.max(3,Math.round(3+u*4)),q=[[x,y-dp*.55,1]],lf=[];for(let k=0;k<=m*2;k++){const v=1-k/m,ed=Math.abs(v);lf.push([x+v*b,y+dp*(.5-.02*ed*ed)+(k%2?-dp*.09:dp*.07)*R(.6,1.3),1])}q.push(...lf);
  this.p(S(q),this.lg(x-b,y,x+b,y+dp*.3,[t[2],0],[t[1],.45],[t[0],1]));if(h>110){let d='';for(let k=0;k<m*2;k++){const v=R(-.85,.6);d+=`M${n(x+v*b*.4)} ${n(y-dp*.05+R(0,dp*.2))}q${n(v*b*.25)} ${n(dp*.1)} ${n(v*b*.45)} ${n(dp*.34)}`}this.line(d,t[3]||mix(t[2],'#eef5c8',.3),Math.max(.8,h/260),.5)}
  if(o.snow&&i%1===0)this.p(S([[x,y-dp*.55,1],[x+b*.45,y+dp*.02],[x+b*.8,y+dp*.38,1],[x+b*.3,y+dp*.14],[x-b*.1,y+dp*.2],[x-b*.45,y+dp*.16],[x-b*.92,y+dp*.44,1],[x-b*.5,y+dp*.02]]),this.lg(x-b,0,x+b,0,'#ffffff','#c5d3e4'),'opacity=".92"')}return this};
// an umbrella tree (acacia): limbs fan from a short trunk into flat layered crowns
Art.prototype.umbrella=function(x,base,h,w,tones,o={}){const bark=o.bark||['#b99a72','#80664b','#4e3c2e'],fk=base-h*.34,tw=h*.075;this.soft(x+w*.25,base+h*.01,w*.55,h*.04,o.shadow||'#4a3a22',.5);
 const L=[[-.3,-.7,.36],[.32,-.72,.34],[-.02,-.86,.46],[-.14,-.64,.22],[.17,-.63,.22]];for(const[dx,dy]of L)this.branch([[x,fk+tw],[x+dx*w*.3,fk-(h*(-dy)-h*.34)*.45],[x+dx*w,base+dy*h]],tw*.62,tw*.2,bark);this.trunk({x,base,top:fk-tw*.2,w:tw,flare:.7,lean:o.lean||0,col:bark});
 if(!this.umd){this.umd=1;for(let v=0;v<3;v++)this.def('um'+v,leaves(46,64,16,6))}
 for(const[dx,dy,z]of L.slice(0,3).concat([[-.42,-.74,.2],[.44,-.77,.18]])){const X=x+dx*w,Y=base+dy*h,a=z*w,b=h*.085,top=[],bot=[];for(let i=0;i<=8;i++){const u=i/8*2-1,e=Math.sqrt(Math.max(0,1-u*u));top.push([X+u*a,Y-b*(.35+1.05*e)*R(.85,1.12)]);bot.unshift([X+u*a*.97,Y+b*.32*R(.2,1.3)*(.4+e)])}const s=S([...top,...bot]);this.p(furry(s,6,h*.014,.3),this.lg(0,Y-b*1.4,0,Y+b*.5,[tones[2],0],[tones[1],.5],[tones[0],1]));
  const m=Math.max(2,Math.round(a/42));for(let i=0;i<m;i++){const u=(i+.5)/m*2-1;this.use('um'+i%3,X+u*a*.72,Y+b*.12,b/22,tones[0],{op:.75}).use('um'+(i+1)%3,X+u*a*.7,Y-b*.45,b/24,tones[1],{op:.9}).use('um'+(i+2)%3,X+u*a*.62-a*.05,Y-b*.85,b/30,tones[3]||mix(tones[2],'#fff3c0',.3),{op:.9})}}return this};
// an arching fern or feather-palm frond from (x,y); ang = direction it sets off (-90 up), bend = how far it droops
Art.prototype.frond=function(x,y,len,ang,col,o={}){const N=o.pairs||Math.round(8+len/16),bend=o.bend??55,dir=Math.cos(ang/57.3)>=0?1:-1,p=[];let px=x,py=y;for(let i=0;i<=N;i++){p.push([px,py]);const g=(ang+dir*bend*Math.pow(i/N,1.3))/57.3;px+=Math.cos(g)*len/N;py+=Math.sin(g)*len/N}
 for(const side of[1,-1]){let d='';for(let i=1;i<N;i++){const u=i/N,[ax,ay]=p[i],b=p[i+1],g=Math.atan2(b[1]-ay,b[0]-ax),l=len*(o.leaf||.24)*Math.pow(Math.sin(Math.PI*Math.min(.97,.16+u*.84)),.75)*R(.9,1.08),q=g+side*(1.12-.35*u),c=Math.cos(q),s=Math.sin(q),w=l*.13+.5;d+=`M${n(ax)} ${n(ay)}q${n(c*l*.45-s*w)} ${n(s*l*.45+c*w)} ${n(c*l)} ${n(s*l+l*.12)}q${n(-c*l*.5+s*w)} ${n(-s*l*.5-c*w)} ${n(-c*l)} ${n(-s*l-l*.12)}`}this.p(d,side>0?mix(col,'#16301c',.28):mix(col,'#eaf3a8',.14))}
 this.line(S(p.filter((_,i)=>i%2===0||i===N),false),mix(col,'#f3efb8',.4),Math.max(1,len/110),.9);return this};
// boards between two edges. quad = [topLeft, topRight, bottomRight, bottomLeft]; boards run from the top edge to the bottom edge (dir 'down') or across (dir 'across'). far edge first
Art.prototype.boards=function(quad,count,cols,o={}){const[a,b,c,d]=quad,L=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],box=k=>S(k.map(p=>[p[0],p[1],1])),ac=o.dir==='across',ln=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1]),r=ac?Math.max(1,ln(c,d)/Math.max(1,ln(a,b))):1,pos=i=>{const u=i/count;return ac&&r>1.02?u/(r-(r-1)*u):u};this.p(box(quad),cols[2]);
 for(let i=0;i<count;i++){const u=pos(i),v=pos(i+1),g=(v-u)*(o.gap??.04),q=ac?[L(a,d,u+g),L(b,c,u+g),L(b,c,v-g),L(a,d,v-g)]:[L(a,b,u+g),L(a,b,v-g),L(d,c,v-g),L(d,c,u+g)],k=R(-.16,.16),s=box(q),m=ac?[q[0],q[3],q[1],q[2]]:[q[0],q[1],q[3],q[2]],col=k>0?mix(cols[1],cols[0],k*3):mix(cols[1],cols[2],-k*2);this.p(s,this.lg(...m[0],...(ac?m[2]:m[2]),[mix(col,cols[0],.25),0],[col,1]));
  let e='';for(let j=0;j<(o.grain||4);j++){const t=R(.1,.9),s0=R(0,.55),s1=s0+R(.2,.45),A=L(L(m[0],m[1],t),L(m[2],m[3],t),s0),B=L(L(m[0],m[1],t),L(m[2],m[3],t),s1);e+=`M${n(A[0])} ${n(A[1])}Q${n((A[0]+B[0])/2+R(-2,2))} ${n((A[1]+B[1])/2+R(-2,2))} ${n(B[0])} ${n(B[1])}`}this.line(e,cols[2],1.1,.5).line(`M${n(m[0][0])} ${n(m[0][1])}L${n(m[2][0])} ${n(m[2][1])}`,mix(cols[0],'#ffffff',.3),1.2,.55)}return this};
// courses of brick or stone over a wall already painted, clipped to it. w,h = size of one block; kind 'brick' (even) or 'stone' (uneven, some blocks toned)
Art.prototype.courses=function(shape,w,h,cols,o={}){const s=shp(shape),[x0,y0,x1,y1]=bbox(s.poly),st=o.kind==='stone';this.clip(s,()=>{let j='',hi='',A='',B='',r=0;for(let y=y0;y<y1;y+=h,r++){j+=`M${n(x0)} ${n(y)}H${n(x1)}`;for(let x=x0-(r%2)*w/2;x<x1;){const l=w*(st?R(.7,1.35):1);if(!st||R()<.9)j+=`M${n(x+l)} ${n(y)}v${n(h)}`;const z=R();const q=`M${n(x+1)} ${n(y+1)}h${n(l-2)}v${n(h-2)}h${n(2-l)}Z`;if(z<(o.tone||.13))A+=q;else if(z>1-(o.tone||.13))B+=q;x+=l}}
 if(A)this.p(A,cols[0],'opacity=".4"');if(B)this.p(B,cols[1],'opacity=".35"');this.line(j,cols[1],Math.max(.7,h/14),o.op||.32)});return this};
// ---- brushes, third box: ground that rolls, true reflections, one good drawing used many times ----
// a stretch of ground from its top edge down. top = [[x,y],...] left to right; cols [crest in light, own, deep]. Lit crest, pools of light and shade, grass strokes that grow toward the viewer, blades along the crest.
// Lay two to five over one another, far to near, each starting lower: that is what makes land roll
Art.prototype.land=function(top,cols,o={}){const bt=o.bottom||1215,x0=top[0][0],x1=top[top.length-1][0],y0=Math.min(...top.map(p=>p[1])),H=bt-y0,hz=o.horizon??y0-40,T=top.map((p,i)=>i===0||i===top.length-1?[p[0],p[1],1]:p),s=S([...T,[x1,bt,1],[x0,bt,1]]),tp=S(T,false),K=y=>Math.max(.06,(y-hz)/(1200-hz)),[a,b,c]=cols;
 this.p(s,this.lg(0,y0,0,y0+Math.min(H,o.depth||H),[a,0],[b,.4],[c,1]));
 this.clip(s,()=>{this.line(tp,mix(a,'#fffbe0',.45),n(8+26*K(y0+40)),.45,`transform="translate(0 ${n(4+10*K(y0+40))})"`);
  for(let i=0;i<(o.mottle??9);i++){const y=y0+H*R(.08,.95),k=K(y);this.soft(R(x0,x1),y,R(130,300)*(.35+k),R(12,30)*(.4+k*1.5),i%2?mix(a,'#fffbe0',.2):c,o.mottleOp??.5,R(-4,4))}
  if(o.blades!==0){const N=o.blades||70;for(const[col,sg]of[[mix(c,'#1f2c18',.12),1],[mix(a,'#fbf7c4',.3),2]]){for(const[lo,hi]of[[0,.4],[.4,1]]){let d='';for(let i=0;i<N/2;i++){const y=y0+H*R(lo,hi),k=K(y),l=(4+26*k)*R(.5,1.2);if(y>1212)continue;d+=`M${Math.round(R(x0,x1))} ${Math.round(y)}q${n(R(-1,1)*l*.1)} ${n(-l*.6)} ${n(R(-.4,.4)*l)} ${n(-l)}`}if(d)this.line(d,col,n(.9+3*K(y0+H*(lo+hi)/2)),o.bladeOp||.5)}}}});
 if(o.fringe){let d='';const P=tp.poly,st=Math.max(1,Math.round((o.step||9)/3));let acc=0;for(let i=1;i<P.length;i++){acc+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);while(acc>(o.step||9)){acc-=(o.step||9);const l=o.fringe*R(.4,1.2);d+=`M${n(P[i][0])} ${n(P[i][1]+3)}q${n(R(-.1,.1)*l)} ${n(-l*.6)} ${n(R(-.5,.5)*l)} ${n(-l)}`}}this.line(d,mix(a,b,.6),n(Math.max(1,o.fringe/9)),.95)}return s};
// draw something, then again upside down below the line y, as still water shows it. squash .9, op .5
Art.prototype.reflect=function(y,fn,o={}){const id=this.id()+'r',b=this.b;this.b='';fn();const g=this.b;this.b=b;this.defs+=`<g id="${id}">${g}</g>`;const k=o.squash||.9;const f=`<use href="#${id}" transform="matrix(1 0 0 ${-k} 0 ${n(y*(1+k))})" opacity="${o.op||.5}"/>`;this.b+=o.only?f:f+`<use href="#${id}"/>`;return this};
// one detailed drawing made round 0,0, then placed many times for a few bytes each: trees, ferns, flowers, reeds
Art.prototype.sym=function(id,fn){const b=this.b;this.b='';fn();this.defs+=`<g id="${id}">${this.b}</g>`;this.b=b;return this};
Art.prototype.place=function(id,x,y,k=1,o={}){this.b+=`<use href="#${id}" transform="translate(${n(x)} ${n(y)})${o.rot?`rotate(${n(o.rot)})`:''}scale(${+(o.flip?-k:k).toFixed(3)} ${+(k*(o.flat||1)).toFixed(3)})"${o.op?` opacity="${o.op}"`:''}/>`;return this};
// a net of joined cells inside a shape: sunlight on the bottom of clear water, cracked mud, giraffe skin. size = width of a cell; flat .5 lays it on the ground
Art.prototype.net=function(shape,size,col,w=2.5,op=.45,o={}){const sh=shp(shape),[x0,y0,x1,y1]=bbox(sh.poly),v={},f=o.flat||1,V=(i,j)=>v[i+','+j]=v[i+','+j]||[(i*.5+R(-.2,.2))*size,(j*.29+R(-.16,.16))*size*f];let d='';const near=o.grow?y=>1:0;
 for(let r=0,y=y0;y<y1+size;y+=size*.87*f,r++)for(let c=0,x=x0;x<x1+size;x+=size,c++){const i=c*2+(r%2),j=r*3,q=[[i,j+2],[i+1,j+1],[i+1,j-1],[i,j-2]].map(([a,b])=>{const z=V(a,b);return[x0+z[0],y0+z[1]]});const m=(a,b)=>`Q${n((a[0]+b[0])/2+R(-.08,.08)*size)} ${n((a[1]+b[1])/2+R(-.08,.08)*size*f)} ${n(b[0])} ${n(b[1])}`;d+=`M${n(q[0][0])} ${n(q[0][1])}${m(q[0],q[1])}${m(q[1],q[2])}${m(q[2],q[3])}`}
 return this.clip(sh,()=>this.line(d,col,w,op))};
// hanging strands of narrow leaves: weeping willow, trailing plants. Falls from (x,y) for len px; sway bends it sideways. The three drawings are reused, so fifty strands stay light
Art.prototype.strand=function(x,y,len,col,o={}){if(!this.snd){this.snd=1;for(let v=0;v<3;v++){let d='',k=[-10,8,14][v];for(let i=0;i<30;i++){const t=i/30,X=k*Math.sin(t*2.2),Y=t*200,sd=i%2?1:-1,l=R(13,20)*(1-.35*t);d+=`M${n(X)} ${n(Y)}q${n(sd*l*.42)} ${n(l*.22)} ${n(sd*l*.45+R(-2,2))} ${n(l)}q${n(-sd*l*.38)} ${n(-l*.35)} ${n(-sd*l*.45)} ${n(-l)}Z`}d+=`M-1 0Q${n(k*.6-1)} 60 ${n(k*Math.sin(1.1))} 100T${n(k*Math.sin(2.2))} 204Q${n(k*Math.sin(1.1)+2)} 110 1 0Z`;this.def('sd'+v,d)}}
 const k=len/200;this.b+=`<use href="#sd${Math.floor(R()*3)}" fill="${col}" transform="translate(${n(x)} ${n(y)})rotate(${n(o.rot??R(-3,3))})scale(${n((R()<.5?-1:1)*(o.wide||Math.min(1.25,Math.max(.7,k*.6))))} ${k.toFixed(2)})"${o.op?` opacity="${o.op}"`:''}/>`;return this};

require('./draw_life.js')(Art,{S,R,mix,n,furry:furry2,inPoly});
module.exports={S,A,R,reseed,n,inPoly,bbox,walk,furry:furry2,flow,leaves,tuft,mix};
