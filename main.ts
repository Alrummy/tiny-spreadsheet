const{readFileSync:RF,readdirSync:RD,mkdirSync:MD,writeFileSync:WF}=require('fs')
const I=process.env.MAKEFUN_INPUT_DIR??'/input'
const outDir=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const[z0,z1,z2,z3,z4,z5,z6]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}))
const X=v=>!!(v&&v.e)
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(%?)\s*$/
const h=(c,r)=>{const w=M[r*32+c];if(!w)return null;if(!w.f)return w.v
if(w.v!==void 0)return w.v
if(w.s)throw z6;w.s=1
try{w.v=R(w.q)??0}catch(e){w.v=e}
return w.v}
const x=v=>Array.isArray(v)?v.length<4?h(v[0],v[1]):z1:v
const rr=v=>Array.isArray(v)?v.length<4?[v[0],v[1],v[0],v[1]]:v:null
const n=v=>{v=x(v);if(v===+v)return v;if(X(v))throw v;if(v===!!v)return +v;const m=NT.exec(v);if(!m)throw z1;return m[2]?+m[1]/100:+m[1]}
const t=v=>{v=x(v);if(v==null)return'';if(v===''+v)return v;if(X(v))throw v;if(v===!!v)return v?'TRUE':'FALSE';return +(v.toPrecision(15))+''}
const b=v=>{v=x(v);if(v===!!v)return v;if(v===null)return false;if(X(v))throw v;if(v==='TRUE'||v==='FALSE')return v==='TRUE';throw z1}
const k=v=>{v=x(v);return X(v)?-2:v===null?-1:v===+v?0:v===''+v?1:2}
const q=(u,v)=>{u=x(u);v=x(v)
if(u==null|v==null){if(u===v)return 0;const w=p=>p===+p?0:p===''+p?'':false;u=u??w(v);v=v??w(u)}
const a=k(u),d=k(v);if(a-d)return a-d;if(a===1)u=u.toLowerCase(),v=v.toLowerCase();return u<v?-1:+(u>v)}
const cl=w=>{const o=[];for(let y=w[1];y<=w[3];y++)for(let a=w[0];a<=w[2];a++)o.push(h(a,y));return o}
const s=(a,m)=>{const o=[];for(const v of a){const w=rr(v)
if(w)for(const u of cl(w)){if(X(u))throw u;if(u===+u)o.push(u)}else o.push(n(v))}
const z=o.reduce((p,v)=>p+v,0);return m===1?z/o.length:m===2?Math.min(...o):m===3?Math.max(...o):z}
const f=(v,l,ty)=>{let g=-1,j=0;for(const u of l){if(k(u)===k(v)){const d=q(u,v);if(!ty){if(!d)return j}else if(ty>0?d<=0:d>=0)g=j;else break}j++}return g}
const p=(w,r,c)=>r<1|c<1?z1:r>w[3]-w[1]+1||c>w[2]-w[0]+1?z2:h(w[0]+c-1,w[1]+r-1)
const o=(p,u,v)=>{if(p==='&')return t(u)+t(v)
if('=<>'.includes(p[0])){const d=q(u,v);return p==='='?!d:p==='<>'?!!d:p[0]==='<'?d<(p[1]?1:0):d>(p[1]?-1:0)}
u=n(u);v=n(v)
if(p==='/'){if(!v)throw z0;return u/v}
if(p==='^'){if(!u&&!v)throw z5;const a=u**v;if(a!==a)throw z5;return a}
return p==='+'?u+v:p==='-'?u-v:u*v}
const dn=(Y,M,D)=>{Y-=M<=2?1:0;const e=~~(Y/400),w=Y-e*400;return e*146097+w*365+~~(w/4)-~~(w/100)+~~((153*(M+(M>2?-3:9))+2)/5)+D-693900}
const cv=s=>{let Y=1900,D=s-2;for(;;Y++){const L=365+(Y%4?0:Y%100?1:Y%400?0:1);if(D<L)break;D-=L}const Q=[31,Y%4?28:Y%100?29:Y%400?28:29,31,30,31,30,31,31,30,31,30,31];let m=0;while(D>=Q[m])D-=Q[m++];return[Y,m+1,D+1]}
const yp=(a,j)=>{const[Y,M,D]=cv(~~(n(a[0])));return[Y,M,D][j]}
const sl=(a,l)=>{const w=t(a[0]),c=a.length===2?~~(n(a[1])):1;return l?w.slice(0,c):c?w.slice(-c):''}
const cc=v=>v[0]==="'" ? v.slice(1):v==='TRUE'?true:v==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(v)?+v:v
const fm=v=>X(v)?v.e:v===!!v?v?'TRUE':'FALSE':v===''+v?'"'+v+'"':v==null?'0':v+''
const RX=/(\d+(?:\.\d+)?)|("[^"]*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),])/y
let T=[],i=0,M
const is=p=>T[i]&&T[i][5]===p
const eat=p=>{if(!is(p))throw 0;i++}
const sk=()=>{for(let d=0;;){const w=T[i],p=w&&w[5];if(!w||!d&&(p===')'||p===','))return;d+=p==='('?1:p===')'?-1:0;i++}}
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
const FT={
SUM:a=>s(a,0),AVERAGE:a=>s(a,1),MIN:a=>s(a,2),MAX:a=>s(a,3),
COUNT:a=>{let c=0;for(const v of a){const w=rr(v);c+=w?cl(w).filter(u=>u===+u).length:+(v===+v||v===!!v||v===''+v&&NT.test(v))}return c},
VLOOKUP:a=>{const v=x(a[0]),w=rr(a[1]),c=~~(n(a[2])),ap=a.length===4?b(a[3]):1
const j=f(v,cl([w[0],w[1],w[0],w[3]]),ap?1:0);return j<0?z4:p(w,j+1,c)},
INDEX:a=>{const w=rr(a[0]);let y=~~(n(a[1])),c=1;if(a.length===3)c=~~(n(a[2]));return p(w,y,c)},
MATCH:a=>{const v=x(a[0]),w=rr(a[1]),ty=a.length===3?~~(n(a[2])):1;const j=f(v,cl(w),ty);return j<0?z4:j+1},
CONCAT:a=>{let o='';for(const v of a){const w=rr(v);for(const u of w?cl(w):[v])o+=t(u)}return o},
LEFT:a=>sl(a,1),RIGHT:a=>sl(a,0),
LEN:a=>t(a[0]).length,
DATE:a=>{const[Y,M,D]=a.map(v=>~~(n(v)));if(Y<1900)return z5;const q0=Y*12+M-1,W=~~(q0/12);return dn(W,q0-W*12+1,1)+D-1},
YEAR:a=>yp(a,0),MONTH:a=>yp(a,1),DAY:a=>yp(a,2)}
const IF=()=>{i++;const c=b(E(0));eat(',');let v
if(c){v=E(0);eat(',');sk();eat(')');return x(v)}
sk();eat(',');v=E(0);eat(')');return x(v)}
const A=()=>{const w=T[i++];if(!w)throw 0
if(w[1])return +w[1]
if(w[2])return w[2].slice(1,-1)
if(w[3]){const[a,b=a]=w[3].split(':').map(u=>[u.charCodeAt(0)-64,+u.slice(1)]);return a===b?[a[0],a[1]]:[a[0],a[1],b[0],b[1]]}
if(w[4]){const d=w[4]
if(d==='IF')return IF()
if(is('(')){i++;const a=[];if(!is(')')){a.push(E(0));while(is(',')){i++;a.push(E(0))}}eat(')');return FT[d]?FT[d](a):z3}
return d==='TRUE'||d==='FALSE'?d==='TRUE':z3}
if(w[5]==='('){const v=E(0);eat(')');return v}
throw 0}
const un=()=>is('-')?(i++,-n(un())):pc()
const pc=()=>{let a=A();if(is('%')){i++;a=n(a)/100}return a}
const E=m=>{let a=un();for(;;){const w=T[i],p=w&&PR[w[5]];if(!p||p<=m)return a;i++;a=o(w[5],a,E(p))}}
const R=s=>{const o=T,j=i;T=[];RX.lastIndex=0;let m;while(m=RX.exec(s))T.push(m);i=0;const v=x(E(0));T=o;i=j;return v}
for(const id of RD(I).sort()){
const CS=[];M={}
for(const l of(RF(I+'/'+id+'/workbook.txt')+'').split('\n')){if(!l)continue
const[p,v]=l.split('\t'),f=v[0]==='='
CS.push({c:p.charCodeAt(0)-64,r:+p.slice(1),n:p,f,q:f?v.slice(1).replaceAll('$',''):0,v:f?void 0:cc(v)})}
for(const w of CS)M[w.r*32+w.c]=w
MD(outDir+'/'+id,{recursive:true})
WF(outDir+'/'+id+'/values.txt',CS.map(w=>w.f?w.n+'\t'+fm(h(w.c,w.r))+'\n':'').join(''))}
