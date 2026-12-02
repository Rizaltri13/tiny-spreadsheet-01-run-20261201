import fs from'node:fs';
const R=q=>[q.charCodeAt()-64,+q.slice(1)];
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const Y='#VALUE! #NUM! #REF! #N/A #DIV/0! #NAME? #CIRC!'.split(' ');
const e=i=>({e:Y[i]}),E=v=>v?.e,F=x=>isFinite(x)?x:e(1);
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function P(s){try{let t=[...s.matchAll(T)],i=0,s1=[],r1=[];
const o=v=>t[i]&&t[i][5]==v;
const p=()=>{let n=t[i++];if(n[1]!=null)return[0,+n[1]];if(n[2]!=null)return[0,n[2].slice(1,-1).replace(/""/g,'"')];if(n[3]!=null){let[q,z]=n[3].replace(/\$/g,'').split(':'),A=R(q);if(!z){let w=[1,...A];s1.push(w);return w;}let B=R(z),w=[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];r1.push(w);return w;}if(n[4]!=null){let w=n[4].toUpperCase();if(o('(')){i++;let A=[];if(!o(')'))do{A.push(g(0))}while(o(',')&&i++);i++;return[6,w,A];}return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w];}if(n[5]=='('){let z=g(0);i++;return z;}throw 0;};
const u=()=>{if(o('-')||o('+'))return[4,t[i++][5],u()];let x=p();for(;o('%');i++)x=[5,x];return x;};
const g=m=>{let a=u();for(;;){let n=t[i];if(!n||(Q[n[5]]??-1)<m)break;i++;a=[7,n[5],a,g(Q[n[5]]+1)];}return a;};
let y=g(0);if(t[i])throw 0;return[y,s1,r1];}catch{return[[2],[],[]]}}
const k=c=>c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c=='TRUE':/^-?\d+(\.\d+)?$/.test(c)?+c:c;
function S(cells){let A=new Map;for(let x of cells){x.f=x.content[0]=='=';x.z=x.f?P(x.content.slice(1)):null;x.v=x.f?null:k(x.content);A.set(x.r*32+x.c,x);}
let d=new Map;
for(let y of A.values())if(y.f){let h=[];for(let z of y.z[1]){let g=A.get(z[2]*32+z[1]);if(g?.f)h.push(g);}for(let z of y.z[2])for(let g of A.values())if(g.f&&g.c>=z[1]&&g.c<=z[3]&&g.r>=z[2]&&g.r<=z[4])h.push(g);d.set(y,h);}
let C=new Set;
for(let y of A.values())if(y.f){let s=new Set(d.get(y));for(let x of s)for(let z of d.get(x))s.add(z);if(s.has(y))C.add(y);}
const V=(c,r)=>{let x=A.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(C.has(x))return e(6);if(x.v==null)x.v=ev(x.z[0])??0;return x.v;};
const N=v=>{if(v===+v)return v;if(v==null)return 0;if(E(v))return v;if(v===!!v)return+v;let m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return!m?e(0):+m[1]/(m[4]?100:1);};
const X=v=>v===v+''?v:v==null?'':E(v)?v:v===!!v?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const Z=v=>{if(v===!!v)return v;if(E(v))return v;if(v==null)return false;if(v===+v)return v!=0;let u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':e(0);};
const K=v=>v===+v?0:v===v+''?1:2;
const p=(a,b)=>{a??=b===+b?0:b===b+''?'':!1;b??=a===+a?0:a===a+''?'':!1;let r=K(a),s=K(b);if(r-s)return(r>s)-(r<s);if(r==1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const G=n=>n[0]==2?n:n[0]==1?[0,n[1],n[2],n[1],n[2]]:null;
const L=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const U=a=>{let o=[];for(let x of a){let q=G(x);if(q){for(let v of L(q)){if(E(v))return v;v===+v&&o.push(v);}}else{let v=N(ev(x));if(E(v))return v;o.push(v);}}return o;};
const J=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||E(x)||K(x)!=K(v))continue;let o=p(x,v);if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const w=a=>{let n=N(ev(a));return E(n)?n:Math.trunc(n);};
const j=(a,l,h)=>a.length>=l&&a.length<=h;
const s=(a,l)=>{if(!j(a,1,2))return e(0);let t=X(ev(a[0]));if(E(t))return t;let n=a[1]?w(a[1]):1;if(E(n))return n;if(n<0)return e(0);return l?t.slice(0,n):!n?'':t.slice(-n);};
const t=(a,k)=>{if(!j(a,1,1))return e(0);let n=N(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return e(1);let d=new Date((n-25569)*864e5).toISOString().slice(0,10).split('-');return+d[k];};
const z=(a,m)=>{let x=U(a);if(E(x))return x;let s=x.reduce((p,v)=>p+v,0),l=x.length;return m==0?F(s):m==1?l?F(s/l):e(4):l?(m==2?Math.min(...x):Math.max(...x)):0;};
const v={
SUM:a=>z(a,0),
AVERAGE:a=>z(a,1),
MIN:a=>z(a,2),
MAX:a=>z(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=G(x);if(q){for(let v of L(q))if(v===+v)n++;continue;}let v=ev(x);if(v!=null&&!E(N(v)))n++;}return n;},
IF:a=>{if(!j(a,2,3))return e(0);let c=Z(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},
VLOOKUP:a=>{if(!j(a,3,4))return e(0);let v=ev(a[0]);if(E(v))return v;if(v==null)return e(3);let q=G(a[1]);if(!q)return e(0);let c=w(a[2]);if(E(c))return c;let h=a[3]?Z(ev(a[3])):true;if(E(h))return h;if(c<1)return e(0);if(c>q[3]-q[1]+1)return e(2);let k=J(v,L([0,q[1],q[2],q[1],q[4]]),h?1:0);return k<0?e(3):V(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(!j(a,2,3))return e(0);let q=G(a[0]);if(!q)return e(0);let r=w(a[1]);if(E(r))return r;let c=1;if(a[2]){c=w(a[2]);if(E(c))return c;}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return e(0);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return e(2);return V(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(!j(a,2,3))return e(0);let v=ev(a[0]);if(E(v))return v;if(v==null)return e(3);let q=G(a[1]);if(!q)return e(0);let t=1;if(a[2]){t=w(a[2]);if(E(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return e(3);let k=J(v,L(q),t);return k<0?e(3):k+1;},
CONCAT:a=>{let s='';for(let x of a){let q=G(x);for(let v of q?L(q):[ev(x)]){let t=X(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>s(a,true),
RIGHT:a=>s(a,false),
LEN:a=>{if(!j(a,1,1))return e(0);let t=X(ev(a[0]));return E(t)?t:t.length;},
DATE:a=>{if(!j(a,3,3))return e(0);let p=a.map(w);for(let v of p)if(E(v))return v;let[y,m,D]=p;if(y<1900||y>9999)return e(1);let n=Date.UTC(y,m-1,D)/864e5+25569;return n>=61&&n<=2958465?n:e(1);},
YEAR:a=>t(a,0),
MONTH:a=>t(a,1),
DAY:a=>t(a,2)};
function ev(n){switch(n[0]){case 0:return n[1];case 1:return V(n[1],n[2]);case 2:return e(0);case 3:return e(5);case 4:{let y=ev(n[2]);if(n[1]=='+')return y;let x=N(y);return E(x)?x:-x||0;}case 5:{let x=N(ev(n[1]));return E(x)?x:x/100;}case 6:return v[n[1]]?v[n[1]](n[2]):e(5);case 7:return b(n[1],ev(n[2]),ev(n[3]));}throw 0;}
function b(o,a,c){if(o=='&'){let s=X(a);if(E(s))return s;let t=X(c);return E(t)?t:s+t;}if(Q[o]==1){if(E(a))return a;if(E(c))return c;let r=p(a,c);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];}let x=N(a);if(E(x))return x;let y=N(c);if(E(y))return y;if(o=='/')return y==0?e(4):F(x/y);if(o!='^')return F(o=='+'?x+y:o=='-'?x-y:x*y);if(!x&&!y)return e(1);if(!x&&y<0)return e(4);return F(x**y);}
return x=>V(x.c,x.r);}
const W=v=>E(v)?v.e:v===!!v?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):v==null?'0':''+v;
for(let id of fs.readdirSync(I)){let c=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(Boolean).map(l=>{let[r,content]=l.split('\t'),q=R(r);return{ref:r,c:q[0],r:q[1],content};});let h=S(c),o=c.filter(x=>x.content[0]=='=').map(x=>x.ref+'\t'+W(h(x))+'\n').join('');fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o);}
