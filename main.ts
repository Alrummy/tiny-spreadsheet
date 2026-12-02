import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',outDir=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const[D,V,B,Q,A,N,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}))
const X=v=>!!(v&&v.e)
const mn=Math.min,mx=Math.max
const RX=/(\d+(?:\.\d+)?)|("[^"]*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),])/y
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(%?)\s*$/
const u=v=>{if(v===+v)return v;if(X(v))throw v;if(v===!!v)return +v;const m=NR.exec(v);if(!m)throw V;return m[2]?+m[1]/100:+m[1]}
const s=v=>{if(v===null)return'';if(v+''===v)return v;if(X(v))throw v;if(v===!!v)return v?'TRUE':'FALSE';return +(v.toPrecision(15))+''}
const bo=v=>{if(v===!!v)return v;if(X(v))throw v;if(v===null)return false;if(v==='TRUE'||v==='FALSE')return v==='TRUE';throw V}
const rk=v=>X(v)?-2:v===null?-1:v===+v?0:v+''===v?1:2
const cm=(a,b)=>{if(a==null|b==null){if(a===b)return 0;const z=v=>v===+v?0:v+''===v?'':false;a=a??z(b);b=b??z(a)}const x=rk(a),y=rk(b);if(x-y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:+(a>b)}
function df(y,m,d){y-=m<=2?1:0;const e=~~(y/400),o=y-e*400;return e*146097+o*365+~~(o/4)-~~(o/100)+~~((153*(m+(m>2?-3:9))+2)/5)+d-1-719468}
function cd(n){n-=2;let y=1900,L;for(;;y++){L=y%4?0:y%100?1:y%400?0:1;if(n<365+L)break;n-=365+L}const M=[31,28+L,31,30,31,30,31,31,30,31,30,31];let m=0;while(n>=M[m])n-=M[m++];return[y,m+1,n+1]}
for(const id of readdirSync(I).sort()){const cs=[]
for(const l of (readFileSync(I+'/'+id+'/workbook.txt')+'').split('\n')){if(!l)continue;const[p,v]=l.split('\t'),f=v[0]==='='
cs.push({c:p.charCodeAt(0)-64,r:+p.slice(1),n:p,f,q:f?v.slice(1).replaceAll('$',''):0,v:f?void 0:CF(v)})}
const M={};for(const x of cs)M[x.r*32+x.c]=x
const cv=x=>Array.isArray(x)?x.length<4?g(x[0],x[1]):V:x
const z=Math.trunc
const rg=n=>Array.isArray(n)?n.length<4?[n[0],n[1],n[0],n[1]]:n:null
const hc=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o}
const ns=a=>{const o=[];for(const n of a){const q=rg(n);if(q){for(const v of hc(q))if(X(v))throw v;else if(v===+v)o.push(v)}else o.push(u(n))}return o}
const lk=(v,l,t)=>{let f=-1;for(const[i,x]of l.entries())if(rk(x)===rk(v)){const o=cm(x,v);if(!t&&!o)return i;if(t&&(t>0?o<=0:o>=0))f=i;else if(t)break}return f}
const vr=(a,i)=>[cv(a[i]),rg(a[i+1])]
const pk=(r,y,c)=>y<1|c<1?V:y>r[3]-r[1]+1||c>r[2]-r[0]+1?B:g(r[0]+c-1,r[1]+y-1)
const ag=(a,m)=>{const x=ns(a),t=x.reduce((p,v)=>p+v,0);return m===1?t/x.length:m===2?mn(...x):m===3?mx(...x):t}
const F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const q of a){const r=rg(q);n+=r?hc(r).filter(v=>v===+v).length:+(q===+q||q===!!q||q+''===q&&NR.test(q))}return n},
VLOOKUP:a=>{const[v,r]=vr(a,0);const c=z(u(cv(a[2]))),p=a.length===4?bo(cv(a[3])):1;const k=lk(v,hc([r[0],r[1],r[0],r[3]]),p?1:0);return k<0?A:pk(r,k+1,c)},
INDEX:a=>{const r=rg(a[0]);let y=z(u(cv(a[1]))),c=1;if(a.length===3)c=z(u(cv(a[2])));return pk(r,y,c)},
MATCH:a=>{const[v,r]=vr(a,0);const t=a.length===3?z(u(cv(a[2]))):1;const k=lk(v,hc(r),t);return k<0?A:k+1},
CONCAT:a=>{let o='';for(const q of a){const r=rg(q);for(const v of r?hc(r):[q])o+=s(v)}return o},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>s(cv(a[0])).length,
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),
DATE:a=>{const[y,m,d]=a.map(q=>z(u(cv(q))));if(y<1900)return N;const o=y*12+m-1,w=~~(o/12);return df(w,o-w*12+1,1)+d-1+25569}}
function sd(a,l){const t=s(cv(a[0])),n=a.length===2?z(u(cv(a[1]))):1;return l?t.slice(0,n):n?t.slice(-n):''}
function pt(a,k){return cd(~~u(cv(a[0])))[k]}
function bn(o,a,b){
if(o==='&')return s(a)+s(b)
if('=<>'.includes(o[0])){const q=cm(a,b);return o==='='?!q:o==='<>'?!!q:o[0]==='<'?q<(o[1]?1:0):q>(o[1]?-1:0)}
a=u(a);b=u(b)
if(o==='/'){if(!b)throw D;return a/b}
if(o==='^'){if(!a&&!b)throw N;const p=a**b;if(p!==p)throw N;return p}
return o==='+'?a+b:o==='-'?a-b:a*b}
function P(src){let c
const R=RegExp(RX,'y'),nx=()=>{c=R.exec(src)},o=v=>c&&c[5]===v,eat=v=>{if(!o(v))throw 0;nx()}
const sk=f=>{let d=f?1:0;while(c){const v=c[5];if(!f&&!d&&(v===')'||v===','))break;if(v==='(')d++;else if(v===')'&&!--d&&f)break;nx()}}
nx()
const p=()=>{const x=c;nx()
if(x[1])return +x[1]
if(x[2])return x[2].slice(1,-1)
if(x[3]){const[p,q=p]=x[3].split(':').map(r=>[r.charCodeAt(0)-64,+r.slice(1)]);return p===q?[p[0],p[1]]:[p[0],p[1],q[0],q[1]]}
if(x[4]){const w=x[4]
if(!o('('))return w==='TRUE'||w==='FALSE'?w==='TRUE':Q
nx()
if(w==='IF'){const k=bo(cv(G()));nx()
let y
if(k)y=G();else sk(0)
nx()
if(k)sk(0);else y=G()
eat(')')
return cv(y)}
const f=F[w]
if(!f){sk(1);return Q}
const a=[]
if(!o(')')){a.push(G());while(o(',')){nx();a.push(G())}}
eat(')')
return f(a)}
const e=G();eat(')');return e}
const U=()=>o('-')?(nx(),-u(cv(U()))):p()
const W=()=>{let a=U();if(o('%')){nx();a=u(cv(a))/100}return a}
const bd=(n,w)=>()=>{let a=n();while(c&&w.includes(c[5])){const t=c[5];nx();a=bn(t,cv(a),cv(n()))}return a}
const G=bd(bd(bd(bd(bd(W,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>='])
return cv(G())}
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f)return x.v
if(x.v!==void 0)return x.v
if(x.s)throw C
x.s=1
try{x.v=P(x.q)??0}catch(e){x.v=e}
return x.v}
const fmt=v=>X(v)?v.e:v===!!v?v?'TRUE':'FALSE':v+''===v?'"'+v+'"':v===null?'0':String(v)
const d=outDir+'/'+id
mkdirSync(d,{recursive:true})
writeFileSync(d+'/values.txt',cs.map(x=>x.f?x.n+'\t'+fmt(g(x.c,x.r))+'\n':'').join(''))}
function CF(c){return c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}
