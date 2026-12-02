import fs from'node:fs';
const A='#DIV/0!',B='#VALUE!',C='#REF!',D='#NAME?',E='#N/A',F='#NUM!',G='#CIRC!';
const X=v=>v&&typeof v=='object'&&'e'in v,Y=v=>v&&typeof v=='object'&&'r'in v,$=isFinite,K=c=>{throw c};
const TN=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const AR={SUM:199,AVERAGE:199,MIN:199,MAX:199,COUNT:199,CONCAT:199,IF:203,VLOOKUP:304,INDEX:203,MATCH:203,LEFT:102,RIGHT:102,LEN:101,DATE:303,YEAR:101,MONTH:101,DAY:101};
function H(v,k){if(Y(v))K(B);if(v==null)return[0,'',false][k];if(typeof v=='number')return k==0?v:k==1?''+(+v.toPrecision(15)):!!v;if(typeof v=='boolean')return k==0?+v:k==1?(v?'TRUE':'FALSE'):v;if(k==1)return v;if(k==2){let s=v.toLowerCase();if(s=='true'|s=='false')return s=='true';K(B)}let s=v.trim();if(!TN.test(s))K(B);return s.endsWith('%')?+s.slice(0,-1)/100:+s}
const ba=v=>typeof v=='number'?0:typeof v=='string'?'':false;
function c(a,b){if(Y(a)|Y(b))K(B);if(a===null)a=ba(b);if(b===null)b=ba(a);let x=typeof a,y=typeof b;if(x!=y)return x[0]=='n'|y[0]=='b'?-1:1;if(x[0]=='n')return a<b?-1:a>b?1:0;if(x[0]=='s'){let u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a==b?0:a?1:-1}
function Z(f){let o=[];for(let q of f.matchAll(/(\d+(\.\d+)?)|("([^"]|"")*")|(\$?([A-Za-z])\$?(\d+))|([A-Za-z]+)|(<>|<=|>=|[=<>+*/^%(),:&-])/g)){if(q[1])o.push([0,+q[1]]);else if(q[3])o.push([1,q[3].slice(1,-1).replace(/""/g,'"')]);else if(q[5])o.push([2,q[6].charCodeAt(0)-65,+q[7]]);else if(q[8])o.push([3,q[8].toUpperCase()]);else o.push([4,q[9]])}o.push([5]);return o}
function P(s){let T=Z(s),p=0;let q=()=>T[p],nx=()=>T[p++];
function E(i){if(i>4){if(q()[0]==4&&'-+'.includes(q()[1])){let s=nx()[1];return[6,E(5),s]}let x=A();while(q()[1]=='%'){nx();x=[7,x]}return x}let l=E(i+1);while(q()[1]&&['=<>','&','+-','*/','^'][i].includes(q()[1][0])){let s=nx()[1];l=[8,s,l,E(i+1)]}return l}
function A(){let t=nx();if(t[0]<2)return t;if(t[0]==2){if(q()[1]==':'){nx();let u=nx();return[4,Math.min(t[1],u[1]),Math.min(t[2],u[2]),Math.max(t[1],u[1]),Math.max(t[2],u[2])]}return[3,t[1],t[2]]}if(t[0]==3){let b=t[1]=='TRUE';if(b||t[1]=='FALSE')return[2,b];if(q()[1]=='('){nx();let a=[];while(q()[0]!=4|q()[1]!=')'){a.push(E(0));if(q()[1]==',')nx()}nx();return[9,t[1],a]}return[5]}if(t[0]==4&&t[1]=='('){let x=E(0);nx();return x}return[5]}
return E(0)}
function cr(n,o){if(!n)return;let k=n[0];if(k==3){o.push((n[2]-1)*26+n[1]);return}if(k==4){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push((r-1)*26+c);return}if(k==8){cr(n[2],o);cr(n[3],o)}else if(k==9)for(let a of n[2])cr(a,o);else if(k>5)cr(n[1],o)}
function S(t){let m={},o=[];
for(let ln of t.split('\n')){let[rf,ct]=ln.split('\t');if(ct==null)continue;let id=(rf.slice(1)-1)*26+rf.charCodeAt(0)-65;if(ct[0]=='='){m[id]=P(ct.slice(1));o.push(id)}else m[id]=ct[0]=="'"?ct.slice(1):ct=='TRUE'|ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}
let dp={},ci={};
for(let id of o){let a=[];cr(m[id],a);dp[id]=a.filter(x=>m[x]&&m[x].pop)}
for(let id of o){let sn=[id],st=[id],f=false;while(st.length&&!f){let x=st.pop();for(let y of dp[x]){if(y==id){f=true;break}if(!sn.includes(y))st.push(y),sn.push(y)}}if(f)ci[id]=1}
function th(v){if(X(v))K(v.e);return v}
function ds(s){if(s<61|s>2958465)K(F);return s}
function cv(c,r){let id=(r-1)*26+c,cl=m[id];if(cl==null||!cl.pop)return cl??null;if(ci[id])return{e:G};let v;try{v=ev(cl)}catch(x){if(x[0]=='#')v={e:x};else K(x)}if(Y(v))v={e:B};m[id]=v;return v}
function rc(n){let q=rr(n);if(!q)return null;let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o}
function rr(n){return n[0]==3?[n[1],n[2],n[1],n[2]]:n[0]==4?[n[1],n[2],n[3],n[4]]:null}
function lk(v,ls,ty){let b=-1;for(let i=0;i<ls.length;i++){let z=ls[i];if(typeof z!==typeof v)continue;let k=c(z,v);if(ty==0&&k==0)return i;if(ty&&(ty==1?k>0:k<0))break;if(ty)b=i}return b}
function gv(n){let v=ev(n);return Y(v)?K(B):v}
function gi(n){return Math.trunc(H(gv(n),0))}
function fm(v){return v===null?'0':X(v)?v.e:typeof v=='number'?v+'':typeof v=='string'?JSON.stringify(v):H(v,1)}
function ev(n){let k=n[0];if(k<3)return n[1];if(k==5)K(D);if(k==3)return th(cv(n[1],n[2]));if(k==4)return{r:n};if(k==7)return H(ev(n[1]),0)/100;if(k==6)return n[2]=='+'?ev(n[1]):-H(ev(n[1]),0);if(k==8){let l=ev(n[2]),r=ev(n[3]),op=n[1];if(op=='&')return H(l,1)+H(r,1);if('=<>'.includes(op[0])){let q=c(l,r);return{'=':q==0,'<>':q!=0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[op]}let a=H(l,0),b=H(r,0);if(op=='/'&b==0)K(A);if(op=='^'&a==0&b<=0)K(b==0?F:A);let s={'+':a+b,'-':a-b,'*':a*b,'/':a/b,'^':Math.pow(a,b)}[op];if(!$(s))K(F);return s}return eF(n)}
function eF(n){let nm=n[1],a=n[2],q=AR[nm];if(!q)K(D);if(a.length<(q/100|0)|a.length>q%100)K(B);
if('SUMAVERAGEMINMAX'.includes(nm)){let v=[];for(let x of a){let cs=rc(x);if(cs){for(let z of cs)if(typeof th(z)=='number')v.push(z)}else v.push(H(gv(x),0))}if(nm=='SUM'){let s=0;for(let x of v){s+=x;if(!$(s))K(F)}return s}if(nm=='AVERAGE'){if(!v.length)K(A);let s=0;for(let x of v){s+=x;if(!$(s))K(F)}return s/v.length}if(!v.length)return 0;return nm=='MIN'?Math.min(...v):Math.max(...v)}
if(nm=='COUNT'){let k=0;for(let x of a){let cs=rc(x);if(cs){for(let z of cs)if(typeof z=='number')k++}else{let z;try{z=ev(x)}catch{continue}if(typeof z=='number'||typeof z=='boolean'||typeof z=='string'&&TN.test(z.trim()))k++}}return k}
if(nm=='IF'){if(H(ev(a[0]),2))return ev(a[1]);return a[2]?ev(a[2]):false}
if(nm=='VLOOKUP'){let v=gv(a[0]);if(v==null)K(E);let rt=rr(a[1]);if(!rt)K(B);let col=gi(a[2]);let ap=a.length==4?H(ev(a[3]),2):true;if(col<1)K(B);if(col>rt[2]-rt[0]+1)K(C);let ix=lk(v,rc([4,rt[0],rt[1],rt[0],rt[3]]),ap?1:0);if(ix<0)K(E);return th(cv(rt[0]+col-1,rt[1]+ix))}
if(nm=='INDEX'){let rt=rr(a[0]);if(!rt)K(B);let h=rt[3]-rt[1]+1,w=rt[2]-rt[0]+1,rw=1,cl=1,q=gi(a[1]);if(a.length==2){h==1&&w>1?cl=q:rw=q}else{rw=q;cl=gi(a[2])}if(rw<1|cl<1)K(B);if(rw>h|cl>w)K(C);return th(cv(rt[0]+cl-1,rt[1]+rw-1))}
if(nm=='MATCH'){let v=gv(a[0]);if(v==null)K(E);let rt=rr(a[1]);if(!rt)K(B);let ty=a.length==3?Math.sign(gi(a[2])):1;if(rt[3]>rt[1]&rt[2]>rt[0])K(E);let ix=lk(v,rc(a[1]),ty);if(ix<0)K(E);return ix+1}
if(nm=='CONCAT'){let s='';for(let x of a){let cs=rc(x);if(cs){for(let z of cs)s+=H(th(z),1)}else s+=H(ev(x),1)}return s}
if(nm=='LEFT'|nm=='RIGHT'){let s=H(ev(a[0]),1),ct=a.length==2?gi(a[1]):1;if(ct<0)K(B);return nm=='LEFT'?s.slice(0,ct):ct?s.slice(-ct):''}
if(nm=='LEN')return H(ev(a[0]),1).length;
if(nm=='DATE'){let y=gi(a[0]);if(y<1900||y>9999)K(F);return ds(Date.UTC(y,gi(a[1])-1,gi(a[2]))/864e5+25569)}
if('YEARMONTHDAY'.includes(nm)){let s=ds(Math.floor(H(gv(a[0]),0)));let dt=new Date((s-25569)*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
K(D)}
let u='';
for(let id of o){let r=(id/26|0)+1,c=id%26;u+=String.fromCharCode(65+c)+r+'\t'+fm(cv(c,r))+'\n'}
return u}
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:J='/output'}=process.env;
for(let d of fs.readdirSync(I)){if(d[0]=='i'){let p=J+'/'+d;fs.mkdirSync(p,{recursive:true});fs.writeFileSync(p+'/values.txt',S(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}}
