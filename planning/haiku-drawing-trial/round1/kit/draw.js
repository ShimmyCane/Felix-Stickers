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
Art.prototype.use=function(id,x,y,k,col,o={}){this.b+=`<use href="#${id}" fill="${col}" transform="translate(${n(x)} ${n(y)})rotate(${Math.round(o.rot||0)})scale(${+(o.flip?-k:k).toFixed(2)} ${+(k*(o.flat||1)).toFixed(2)})"${o.op?` opacity="${o.op}"`:''}/>`;return this};
Art.prototype.save=function(f){require('fs').writeFileSync(f,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}">${this.out()}</svg>`)};
module.exports={S,A,R,reseed,n,inPoly,bbox,walk,furry,flow,leaves,tuft};
