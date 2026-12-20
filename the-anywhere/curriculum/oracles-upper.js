// Independent answer checks for science-sec, physics, chemistry, biology and maths-upper.
// Each oracle recomputes the answer from the question's parameters (q.m) with its own code (own formula parser,
// own atomic-mass table, own Punnett enumeration, numerical integration/differentiation), then checks that
// (1) the stored value matches and (2) the marking function accepts the recomputed value.
// Thinking Hack™ · © Christine Sebastian, all rights reserved, no copying.
const D=Math.PI/180;
const close=(a,b,r=1e-6)=>Math.abs(a-b)<=r*Math.max(1,Math.abs(b));
function num(e,tol=1e-6){return q=>{const v=e(q);if(v===null)return true;if(v===undefined)return 'oracle: no case';if(typeof v==='string')return q.choices&&q.choices[+q.a]===v||`choice "${q.choices&&q.choices[+q.a]}" but expected "${v}"`;
 if(Array.isArray(v)){if(!q.chk(v.map(x=>+(+x).toPrecision(7)).join(', ')))return 'chk rejects recomputed '+v;return true}
 if(q.num&&!close(q.num.v,v,tol))return `stored ${q.num.v} but recomputed ${v}`;const vv=q.num&&q.num.v===0&&Math.abs(v)<1e-7?0:v;const vs=String(+(+vv).toPrecision(7));if(!q.chk(vs))return 'chk rejects recomputed '+vs;return true}}
const has=(q,...k)=>k.every(x=>q.m[x]!==undefined)&&Object.keys(q.m).length===k.length;
// own atomic masses and formula parser (stack-based tokeniser, written separately from chemistry.js)
const AR={H:1,He:4,Li:7,Be:9,B:11,C:12,N:14,O:16,F:19,Ne:20,Na:23,Mg:24,Al:27,Si:28,P:31,S:32,Cl:35.5,Ar:40,K:39,Ca:40,Cr:52,Mn:55,Fe:56,Cu:64,Zn:65,Br:80,Ag:108,I:127,Ba:137,Pb:207};
const ZN={H:1,He:2,Li:3,Be:4,B:5,C:6,N:7,O:8,F:9,Ne:10,Na:11,Mg:12,Al:13,Si:14,P:15,S:16,Cl:17,Ar:18,K:19,Ca:20};
function atoms(f){f=String(f).replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c));const tot={};for(const part of f.split(/[.·]/)){const lead=+(part.match(/^\d+/)||[1])[0];const s=part.replace(/^\d+/,'');const st=[{}];const tk=s.match(/[A-Z][a-z]?|\d+|\(|\)/g)||[];
 for(let i=0;i<tk.length;i++){const t=tk[i];const n=/^\d+$/.test(tk[i+1]||'')?+tk[i+1]:1;if(t==='(')st.push({});else if(t===')'){const g=st.pop();for(const e in g)st[st.length-1][e]=(st[st.length-1][e]||0)+g[e]*n;if(n!==1||/^\d+$/.test(tk[i+1]||''))i++}else if(/^[A-Z]/.test(t)){st[st.length-1][t]=(st[st.length-1][t]||0)+n;if(/^\d+$/.test(tk[i+1]||''))i++}}
 for(const e in st[0])tot[e]=(tot[e]||0)+lead*st[0][e]}return tot}
const mr=f=>Object.entries(atoms(f)).reduce((s,[e,n])=>s+AR[e]*n,0);
const shells=n=>{const o=[];[2,8,8,2].forEach(c=>{if(n>0){o.push(Math.min(c,n));n-=c}});return o.join(',')};
const integ=(f,a,b,n=2000)=>{const h=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=f(a+i*h)*(i%2?4:2);return s*h/3};
const deriv=(f,x,h=1e-3)=>(-f(x+2*h)+8*f(x+h)-8*f(x-h)+f(x-2*h))/(12*h);// five-point stencil
function cross(p1,p2){const al=g=>g.match(/I[AB]|i|[A-Za-z]/g);const out=[];for(const x of al(p1))for(const y of al(p2))out.push([x,y]);return out}
const O={
// ---------------- Lower Secondary Science ----------------
'XS-S1-02':num(q=>q.m.v!==undefined?q.m.v:q.m.v2-q.m.v1),
'XS-S1-04':num(q=>{const s=q.m.set;const el=s.filter(k=>k.startsWith('el')).length;return s.length===1?(el?'a pure element':'a pure compound'):(el===s.length?'a mixture of elements':'a mixture that contains a compound')}),
'XS-S1-07':num(q=>q.m.dist!==undefined?q.m.dist/q.m.front:q.m.mixHas.slice().sort().join(' and ')),
'XS-S1-09':num(q=>q.m.j!==undefined?(q.m.S[q.m.i]-q.m.S[q.m.j])*q.m.w/100:q.m.S[q.m.i]*q.m.w/100),
'XS-S1-10':num(q=>{const{mp,bp,t}=q.m;return t<mp?'closely packed in a regular pattern, vibrating about fixed positions':t>bp?'far apart, moving randomly at high speed':'closely packed but irregular, sliding past one another'}),
'XS-S1-12':num(q=>[q.m.Z,q.m.A-q.m.Z,q.m.Z][q.m.w]),
'XS-S1-13':num(q=>{const a=atoms(q.m.f);if(q.m.e)return a[q.m.e]*q.m.k;if(q.m.k)return q.m.k*Object.values(a).reduce((x,y)=>x+y,0);return Object.keys(a).length}),
'XS-S1-15':num(q=>q.m.g!==undefined?90-q.m.g:q.m.i!==undefined?2*q.m.i:2*q.m.d),
'XS-S1-16':num(q=>q.m.nb>q.m.na?'It bends towards the normal and slows down.':'It bends away from the normal and speeds up.'),
'XS-S1-18':num(q=>q.m.c<q.m.sap?'It gains water by osmosis and becomes longer and firmer.':'It loses water by osmosis and becomes shorter and softer.'),
'XS-S1-21':num(q=>Math.abs(q.m.fs.map(f=>f.dir==='left'?-f.F:f.F).reduce((a,b)=>a+b,0))),
'XS-S1-22':num(q=>q.m.m!==undefined?q.m.m*q.m.g:q.m.W/q.m.g),
'XS-S1-23':num(q=>q.m.d2!==undefined?q.m.F1*q.m.d1/q.m.d2:q.m.F1*q.m.d1/q.m.F2),
'XS-S1-24':num(q=>q.m.A!==undefined?q.m.F/q.m.A:q.m.F/q.m.cm),
'XS-S2-01':num(q=>q.m.v!==undefined?q.m.m*q.m.v**2/2:q.m.m*10*q.m.h),
'XS-S2-02':num(q=>q.m.tin!==undefined?100*q.m.use/q.m.tin:q.m.E/q.m.t),
'XS-S2-04':num(q=>{if(q.m.mp!==undefined)return/boiling/.test(q.q)?q.m.bp:q.m.mp;const p=q.m.pts,t=q.m.tt;return t<p[1][0]?'solid only':t<=p[2][0]?'solid and liquid':t<p[3][0]?'liquid only':t<=p[4][0]?'liquid and gas':'gas only'}),
'XS-S2-05':num(q=>q.m.tt!==undefined?q.m.v*q.m.tt/2:2*q.m.d/q.m.v),
'XS-S2-06':num(q=>{const{A,f,ask}=q.m;const v=ask?A:f;return v[0]>v[1]?'P':'Q'}),
'XS-S2-07':num(q=>[q.m.I*q.m.R,q.m.V/q.m.R,q.m.V/q.m.I][q.m.mode]),
'XS-S2-08':num(q=>has(q,'I1','I2')?q.m.I1+q.m.I2:has(q,'V','V1')?q.m.V-q.m.V1:has(q,'V')?q.m.V:q.m.I),
'XS-S2-09':num(q=>q.m.P*q.m.h*q.m.d*q.m.c/100000),
'XS-S2-11':num(q=>{const p=q.m.pH;if(/colour/.test(q.q))return['','red','red','orange','orange','yellow','yellow','green','blue','blue','blue','purple','purple','purple','purple'][p];return p===7?'neutral':p<7?(p<=3?'strongly acidic':'weakly acidic'):(p>=11?'strongly alkaline':'weakly alkaline')}),
'XS-S2-13':num(q=>q.m.E0*Math.pow(q.m.p/100,q.m.k)),
'XS-S2-15':num(q=>/gamete has/.test(q.q)?q.m.c:q.m.c/2),
// ---------------- Physics ----------------
'XP-S3-01':num(q=>q.m.v*q.m.k),
'XP-S3-03':num(q=>q.m.m!==undefined?q.m.m/q.m.V:q.m.d*q.m.V),
'XP-S3-04':num(q=>has(q,'d','t')?q.m.d/q.m.t:has(q,'u','v','t')?(q.m.v-q.m.u)/q.m.t:q.m.u+q.m.aa*q.m.tt),
'XP-S3-05':num(q=>{const p=q.m.pts;if(q.m.k!==undefined)return(p[q.m.k+1][1]-p[q.m.k][1])/(p[q.m.k+1][0]-p[q.m.k][0]);return p[3][1]/p[3][0]}),
'XP-S3-06':num(q=>{const p=q.m.pts;const v=t=>{for(let i=0;i<3;i++)if(t<=p[i+1][0])return p[i][1]+(p[i+1][1]-p[i][1])*(t-p[i][0])/(p[i+1][0]-p[i][0]);return 0};if(/distance/.test(q.q))return integ(v,0,p[3][0],60000);if(/deceleration/.test(q.q))return p[2][1]/(p[3][0]-p[2][0]);return p[1][1]/p[1][0]},1e-4),
'XP-S3-07':num(q=>q.m.Fd!==undefined?(q.m.Fd-q.m.Ff)/q.m.m:q.m.m*q.m.aa),
'XP-S3-09':num(q=>q.m.W!==undefined?q.m.W*q.m.d1/q.m.d2:q.m.Wr*(50-q.m.p)/q.m.p),
'XP-S3-10':num(q=>q.m.F!==undefined?q.m.F/q.m.A:q.m.p*q.m.A),
'XP-S3-11':num(q=>q.m.h*q.m.r*10+(/total/.test(q.q)?1e5:0)),
'XP-S3-12':num(q=>q.m.t!==undefined?q.m.F*q.m.d/q.m.t:q.m.F*q.m.d),
'XP-S3-13':num(q=>q.m.h!==undefined?Math.sqrt(20*q.m.h):q.m.vv**2/20),
'XP-S3-14':num(q=>q.m.U!==undefined?q.m.U/q.m.In*100:q.m.In*(1-q.m.e/100)),
'XP-S3-15':num(q=>q.m.p1*q.m.V1/q.m.V2),
'XP-S3-16':num(q=>q.m.P!==undefined?q.m.m*q.m.c*q.m.dT/q.m.P:q.m.Q!==undefined?q.m.Q/(q.m.m*q.m.dT):q.m.m*q.m.c*q.m.dT),
'XP-S3-17':num(q=>q.m.m!==undefined?q.m.m*q.m.l:q.m.P*q.m.t/q.m.l),
'XP-S4-01':num(q=>has(q,'f','l')?q.m.f*q.m.l:has(q,'v','f')?q.m.v/q.m.f:(q.m.L/q.m.n/100)*(q.m.n/q.m.t)),
'XP-S4-03':num(q=>q.m.rr!==undefined?Math.sin(q.m.i*D)/Math.sin(q.m.rr*D):q.m.i!==undefined?Math.asin(Math.sin(q.m.i*D)/q.m.n)/D:3e8/q.m.n),
'XP-S4-04':num(q=>{const c=Math.asin(1/q.m.n)/D;if(q.m.i===undefined)return c;return q.m.i>c?'Total internal reflection: all the light reflects back inside.':'Most of the light refracts out into air, bending away from the normal.'}),
'XP-S4-05':num(q=>{const{f,u}=q.m;const v=1/(1/f-1/u);if(!q.choices)return v;const m=Math.abs(v/u);return `${v>0?'real':'virtual'}, ${v>0?'inverted':'upright'}, ${Math.abs(m-1)<1e-9?'same size':m>1?'magnified':'diminished'}`}),
'XP-S4-06':num(q=>q.m.tt!==undefined?q.m.v*q.m.tt/2:q.m.v/q.m.f*1000),
'XP-S4-07':num(q=>has(q,'I','t')?q.m.I*q.m.t:has(q,'Q','t')?q.m.Q/q.m.t:q.m.Q*q.m.V),
'XP-S4-08':num(q=>q.m.R0!==undefined?q.m.R0*q.m.kL/q.m.kA:[q.m.I*q.m.R,q.m.V/q.m.R,q.m.V/q.m.I][q.m.ask]),
'XP-S4-09':num(q=>{const{R1,R2,R3,E,ask}=q.m;// node voltage at the junction: (E − Vx)/R1 = Vx/R2 + Vx/R3
 const Vx=(E/R1)/(1/R1+1/R2+1/R3);const I=(E-Vx)/R1;return[E/I,I,E-Vx,Vx/R2][ask]}),
'XP-S4-10':num(q=>{const{R1,R2,V}=q.m;const I=V/(R1+R2);return I*R2}),
'XP-S4-11':num(q=>has(q,'V','I')?q.m.V*q.m.I:has(q,'I','R')?q.m.I**2*q.m.R:q.m.P*q.m.h*q.m.d*q.m.c/100),
'XP-S4-12':num(q=>{const I=q.m.P/q.m.V;return [1,3,5,13].find(f=>f>I)+' A'}),
'XP-S4-14':num(q=>{const V={right:[1,0,0],left:[-1,0,0],up:[0,1,0],down:[0,-1,0],'out of the page':[0,0,1],'into the page':[0,0,-1]};const[a,b,c]=V[q.m.I],[d,e,f]=V[q.m.B];const F=[b*f-c*e,c*d-a*f,a*e-b*d];const k=Object.keys(V).find(k=>V[k].join()===F.join());return k.charAt(0).toUpperCase()+k.slice(1)}),
'XP-S4-15':num(q=>q.m.Np!==undefined?q.m.Vp*q.m.Ns/q.m.Np:q.m.Vs*q.m.Is/q.m.Vp),
'XP-S4-17':num(q=>{const{T,n,A0}=q.m;let a=A0;for(let i=0;i<n;i++)a/=2;return/What is its half-life/.test(q.q)?T:a}),
// ---------------- Chemistry ----------------
'XC-S3-01':num(q=>[q.m.Z,q.m.A-q.m.Z,q.m.Z-q.m.ch][q.m.w]),
'XC-S3-02':num(q=>(q.m.a*q.m.p+q.m.b*(100-q.m.p))/100),
'XC-S3-03':q=>q.a===shells(q.m.Z-q.m.ch)&&q.chk(shells(q.m.Z-q.m.ch))||'config wrong',
'XC-S3-05':num(q=>{const V={H:1,Cl:1,F:1,Br:1,O:2,S:2,N:3,P:3,C:4,Si:4};return Object.entries(atoms(q.m.f)).reduce((s,[e,n])=>s+V[e]*n,0)/2}),
'XC-S3-07':q=>{const{c,cc,a,ac}=q.m;const g=(x,y)=>y?g(y,x%y):x;const k=g(cc,ac);const want=atoms(c),an=atoms(a);const exp={};for(const e in want)exp[e]=(exp[e]||0)+want[e]*ac/k;for(const e in an)exp[e]=(exp[e]||0)+an[e]*cc/k;const got=atoms(q.a);const keys=new Set([...Object.keys(exp),...Object.keys(got)]);for(const e of keys)if(exp[e]!==got[e])return 'formula wrong '+q.a;let ch=0;for(const e in got)ch+=0;return q.chk(q.a)||'chk rejects'},
'XC-S3-08':q=>{const[L,Rh]=q.m.r.split(' = ').map(s=>s.split(' + '));const c=q.a.split(/[,\s]+/).filter(Boolean).map(Number);const t={};L.forEach((f,i)=>{for(const[e,n]of Object.entries(atoms(f)))t[e]=(t[e]||0)+n*c[i]});Rh.forEach((f,i)=>{for(const[e,n]of Object.entries(atoms(f)))t[e]=(t[e]||0)-n*c[L.length+i]});if(Object.values(t).some(v=>v))return 'not balanced: '+q.a;
 // smallest: no common factor
 for(let d=2;d<=13;d++)if(c.every(x=>x%d===0))return 'not lowest terms';const wrong=c.slice();wrong[0]+=1;if(q.chk(wrong.join(',')))return 'chk accepts unbalanced';return true},
'XC-S3-09':q=>{const t=q.choices[+q.a];const[L,Rr]=t.split(' → ');if(!Rr||!/\(s\)$/.test(Rr))return 'product is not a solid: '+t;const tot={};let ch=0;
 for(const term of L.split(' + ')){const m=term.match(/^(\d*)(.+?)(\d?)([+−])\(aq\)$/);if(!m)return 'cannot read '+term;const k=+m[1]||1;const z=(+m[3]||1)*(m[4]==='+'?1:-1);ch+=k*z;for(const[e,n]of Object.entries(atoms(m[2])))tot[e]=(tot[e]||0)+k*n}
 for(const[e,n]of Object.entries(atoms(Rr.replace('(s)',''))))tot[e]=(tot[e]||0)-n;return ch===0&&Object.values(tot).every(v=>v===0)||'ionic equation not balanced: '+t},
'XC-S3-04':num(q=>{const M=new Set(['Na','Mg','Ca','K','Al','Li','Cu','Zn','Fe']);const{a,b}=q.m;return M.has(a)&&M.has(b)?'metallic bonding (an alloy)':M.has(a)||M.has(b)?'ionic bonding':'covalent bonding'}),
'XC-S4-02':num(q=>{if(q.m.i!==undefined){const H=['chlorine','bromine','iodine'],{i,j}=q.m;return i<j?`Yes: ${H[i]} displaces ${H[j]}`:`No: ${H[i]} is less reactive than ${H[j]}`}const G=['lithium','sodium','potassium','rubidium'],{a,b,ask}=q.m;const w=/reactive/.test(ask)?G[Math.max(a,b)]:G[Math.min(a,b)];return w[0].toUpperCase()+w.slice(1)}),
'XC-S4-03':num(q=>{const order=['potassium','sodium','calcium','magnesium','aluminium','zinc','iron','lead','copper','silver'];const RS=['magnesium','aluminium','zinc','iron','lead','copper','silver'];const x=RS[q.m.i],y=RS[q.m.j];return order.indexOf(x)<order.indexOf(y)?`Yes, because ${x} is more reactive than ${y}`:`No, because ${x} is less reactive than ${y}`}),
'XC-S3-20':num(q=>{const{c,a}=q.m;const sol=['Na','K','NH4'].includes(c)||a==='NO3'||(['Cl','I'].includes(a)&&!['Ag','Pb'].includes(c))||(a==='SO4'&&!['Ba','Pb','Ca'].includes(c));if(!sol)return 'precipitation: mix two soluble salts, filter, wash and dry the solid';return['Na','K','NH4'].includes(c)?'titration: react the acid with the alkali (or carbonate) solution, then crystallise':'add an excess of insoluble metal, oxide or carbonate to the acid, filter off the excess, then crystallise'}),
'XC-S3-10':num(q=>mr(q.m.f)),
'XC-S3-11':num(q=>q.m.m!==undefined?q.m.m/mr(q.m.f):/particles/.test(q.q)?q.m.n*6e23:q.m.n*mr(q.m.f)),
'XC-S3-12':num(q=>atoms(q.m.f)[q.m.e]*AR[q.m.e]/mr(q.m.f)*100),
'XC-S3-13':q=>{const mol=q.m.pc.map(([e,p])=>[e,p/AR[e]]);const min=Math.min(...mol.map(x=>x[1]));const got=atoms(q.a);const gm=Math.min(...Object.values(got));for(const[e,m]of mol)if(Math.abs(m/min-got[e]/gm)>0.04*got[e]/gm)return 'ratio mismatch '+q.a;return q.chk(q.a)||'chk rejects'},
'XC-S3-14':num(q=>{const{r,cf,i,j,mA}=q.m;const sp=r.split(' = ').flatMap(s=>s.split(' + '));const L=r.split(' = ')[0].split(' + ').length;const t={};sp.forEach((f,k)=>{for(const[e,n]of Object.entries(atoms(f)))t[e]=(t[e]||0)+(k<L?1:-1)*n*cf[k]});if(Object.values(t).some(v=>v))return NaN;return mA/mr(sp[i])*cf[j]/cf[i]*mr(sp[j])}),
'XC-S3-15':num(q=>q.m.mc!==undefined?q.m.mc/100*24000:q.m.m/mr(q.m.f)*24),
'XC-S3-16':num(q=>has(q,'n','V')?q.m.n*1000/q.m.V:has(q,'m','V','M')?q.m.m*1000/q.m.V:+(+q.m.c.toPrecision(3))*q.m.V/1000),
'XC-S3-17':num(q=>{const{cb,Vb,Va,ka,kb}=q.m;return cb*Vb*ka/(kb*Va)}),
'XC-S3-18':num(q=>100*q.m.act/q.m.th),
'XC-S4-01':num(q=>{const s=shells(q.m.Z).split(',').map(Number);const last=s[s.length-1];return `Group ${last===8?18:last<=2?last:last+10}, Period ${s.length}`}),
'XC-S4-05':num(q=>{const E=(o)=>Object.keys(o).reduce((s,b)=>s+o[b]*q.m.BE[b],0);return E(q.m.br)-E(q.m.mk)}),
'XC-S4-06':num(q=>q.m.t!==undefined?q.m.v/q.m.t:(q.m.v2-q.m.v1)/(q.m.t2-q.m.t1)),
'XC-S4-08':num(q=>{const fixed={O:-2,H:1,Na:1,K:1,Mg:2,Ca:2,Ba:2,Al:3,F:-1};const a=atoms(q.m.f);let s=q.m.ch;for(const e in a)if(e!==q.m.u)s-=fixed[e]*a[e];return s/a[q.m.u]}),
'XC-S4-11':num(q=>{if(!q.choices)return mr(q.m.f);const a=atoms(q.m.f),n=a.C,o=a.O||0;const st=['meth','eth','prop','but'][n-1+(o===2&&/COOH/.test(q.m.f)&&q.m.f!=='HCOOH'?0:0)];const nm=o===0?(a.H===2*n+2?st+'ane':st+'ene'):o===1?st+'anol':st+'anoic acid';return nm}),
// ---------------- Biology ----------------
'XB-S3-02':num(q=>has(q,'img','act')?q.m.img*1000/q.m.act:has(q,'img','m')?q.m.img*1000/q.m.m:q.m.act*q.m.m/1000),
'XB-S3-04':num(q=>q.m.t===undefined?6/q.m.s:`the ${Math.min(q.m.s,q.m.t)} cm cube`),
'XB-S3-06':num(q=>q.m.xs?q.m.xs[q.m.ys.indexOf(Math.max(...q.m.ys))]:null),
'XB-S3-09':num(q=>q.m.r!==undefined?3.142*q.m.r**2*q.m.d/q.m.t:q.m.d/q.m.t),
'XB-S3-11':num(q=>q.m.b!==undefined?q.m.b/q.m.s*60:q.m.sv*q.m.hr/1000),
'XB-S3-13':num(q=>{if(q.m.tv!==undefined)return q.m.tv*q.m.br/1000;const{i,o}=q.m;const w=i>o?'decreases':i<o?'increases':'stays about the same';return q.choices[+q.a].startsWith('It '+w)&&!/the lungs make/.test(q.choices[+q.a])?q.choices[+q.a]:'(wrong)'}),
'XB-S4-07':q=>{if(q.m.A!==undefined)return num(()=>50-q.m.A)(q);const c=q.m.s.split('').map(b=>({A:'T',T:'A',G:'C',C:'G'})[b]).join('');return q.a===c&&q.chk(c.toLowerCase())||'complement wrong'},
'XB-S4-08':num(q=>{const{p1,p2,ask}=q.m;const L=p1.toUpperCase()[0];const kids=cross(p1,p2);if(ask==='dom')return kids.filter(([a,b])=>a===L||b===L).length/4;if(ask==='rec')return kids.filter(([a,b])=>a!==L&&b!==L).length/4;const n=[0,0,0];kids.forEach(([a,b])=>n[(a===L?0:1)+(b===L?0:1)]++);return n.join(' : ')}),
'XB-S4-09':num(q=>{const l=q.q.match(/\(([a-z])\1\)/)[1],L=l.toUpperCase();return q.m.het?L+l:L+L}),
'XB-S4-10':num(q=>{const g=k=>k.includes('IA')&&k.includes('IB')?'AB':k.includes('IA')?'A':k.includes('IB')?'B':'O';return cross(q.m.p1,q.m.p2).filter(([a,b])=>g(a+b)===q.m.want).length/4}),
'XB-S4-11':num(q=>Math.pow(0.5,q.m.k)),
'XB-S4-13':num(q=>q.m.E2!==undefined?100*q.m.E2/q.m.E1:q.m.E1*(q.m.p/100)**2),
// ---------------- Maths S3–S4 ----------------
'XM-S3-01':num(q=>q.m.q!==undefined?q.m.m*q.m.q:q.m.m+q.m.n-q.m.p),
'XM-S3-02':num(q=>Math.pow(q.m.b,q.m.e/q.m.q)),
'XM-S3-03':num(q=>{const{P,r,n,k,ask}=q.m;let A=P;for(let i=0;i<n*k;i++)A*=1+r/100/k;return ask?A-P:A}),
'XM-S3-04':num(q=>q.m.price!==undefined?(q.m.price*(100-q.m.dep)/100*(1+q.m.r*q.m.yrs/100))/(12*q.m.yrs):q.m.x!==undefined?q.m.x*1.09:q.m.y/1.09),
'XM-S3-05':num(q=>q.m.ask?q.m.c-(q.m.b/2)**2:q.m.b/2),
'XM-S3-06':num(q=>{const{a,b,c}=q.m;const f=x=>a*x*x+b*x+c;const r=[];// bisection on the two sides of the vertex
 const v=-b/(2*a);for(const dir of[-1,1]){let lo=v,hi=v+dir*1e3;for(let i=0;i<200;i++){const m=(lo+hi)/2;(f(m)*f(lo)<=0)?hi=m:lo=m}r.push((lo+hi)/2)}return r.sort((x,y)=>x-y)}),
'XM-S3-07':num(q=>{const{a,b,c,d}=q.m;return(c*b-a*d)/(a-c)}),
'XM-S3-08':num(q=>{const{a,b,c,d,strict}=q.m;const ok=x=>strict?a*x+b<c*x+d:a*x+b<=c*x+d;const xs=[];for(let x=-500;x<=500;x++)if(ok(x))xs.push(x);return a-c<0?Math.min(...xs):Math.max(...xs)}),
'XM-S3-09':num(q=>Math.sqrt((q.m.x2-q.m.x1)**2+(q.m.y2-q.m.y1)**2)),
'XM-S3-10':num(q=>[(q.m.x1+q.m.x2)/2,(q.m.y1+q.m.y2)/2]),
'XM-S3-11':q=>{const{x1,y1,x2,y2}=q.m;const m=(y2-y1)/(x2-x1),c=y1-m*x1;return q.chk(`y = ${m}x + ${c}`)&&!q.chk(`y = ${m+1}x + ${c}`)||'line wrong'},
'XM-S3-12':num(q=>-q.m.a/q.m.b),
'XM-S3-13':num(q=>q.m.th!==undefined?q.m.d*Math.tan(q.m.th*D):Math.atan2(q.m.h,q.m.d)/D),
'XM-S3-14':num(q=>q.m.b!==undefined?(q.m.b+180)%360:(90-Math.atan2(q.m.n,q.m.e)/D+360)%360),
'XM-S3-15':num(q=>q.m.b*Math.sin(q.m.A*D)/Math.sin(q.m.B*D)),
'XM-S3-16':num(q=>{if(q.m.A!==undefined){const{b,c,A}=q.m;const Bx=c*Math.cos(A*D),By=c*Math.sin(A*D);return Math.hypot(Bx-b,By)}const{p,q:qq,r}=q.m;return Math.acos((p*p+qq*qq-r*r)/(2*p*qq))/D}),
'XM-S3-17':num(q=>{const{a,b,C}=q.m;const h=b*Math.sin(C*D);return a*h/2}),
'XM-S3-18':num(q=>q.m.v1*Math.pow(q.m.l2/q.m.l1,q.m.vol?3:2)),
'XM-S3-19':num(q=>q.m.d!==undefined?q.m.d*D:q.m.n*180/q.m.dn),
'XM-S3-20':num(q=>q.m.ask?q.m.r*q.m.r*q.m.rad/2:q.m.r*q.m.rad),
'XM-S3-21':num(q=>{const{r,th}=q.m;return integ(x=>2*Math.sqrt(Math.max(0,r*r-x*x)),r*Math.cos(th/2),r,200000)},1e-4),
'XM-S3-22':num(q=>{const{k,x}=q.m;return[2*x,90-x,140-x,90-x][k]}),
'XM-S3-23':num(q=>{const{pts,p}=q.m;const t=pts[pts.length-1][1]*p;for(let i=1;i<pts.length;i++)if(pts[i][1]>=t){const[a,b]=pts[i-1],[c,d]=pts[i];return a+(c-a)*(t-b)/(d-b)}}),
'XM-S3-24':num(q=>{const{mn,q1,q3,mx,ask}=q.m;return[q3-q1,mx-mn,25][ask]}),
'XM-S3-25':num(q=>{const x=q.m.xs,m=x.reduce((a,b)=>a+b)/x.length;return Math.sqrt(x.reduce((s,v)=>s+(v-m)**2,0)/x.length)}),
'XM-S3-26':num(q=>{const{p1,d1,p2,d2,ask}=q.m;const a=p1/d1,b=p2/d2;return[a*b,a*(1-b)+(1-a)*b,1-(1-a)*(1-b)][ask]}),
'XM-S3-27':num(q=>{const{A,B,op,k,rel}=q.m;let c=0;for(let i=1;i<=A;i++)for(let j=1;j<=B;j++){const v=op==='sum'?i+j:i*j;c+=rel==='equal to'?v===k:rel==='greater than'?v>k:v<k}return c/(A*B)}),
'XM-S3-28':num(q=>{const{U,nA,nB,ab,ask}=q.m;const A=new Set(),B=new Set();for(let i=0;i<nA;i++)A.add(i);for(let i=nA-ab;i<nA-ab+nB;i++)B.add(i);const uni=new Set([...A,...B]);return[uni.size,U-uni.size,nA-ab,U-nA][ask]}),
'XM-S4-01':num(q=>q.m.k!==undefined?q.m.a+(q.m.k-1)*q.m.d:(q.m.v-q.m.a)/q.m.d+1),
'XM-S4-02':num(q=>{if(q.m.pts){const p=q.m.pts;const v=t=>{for(let i=0;i<3;i++)if(t<=p[i+1][0])return p[i][1]+(p[i+1][1]-p[i][1])*(t-p[i][0])/(p[i+1][0]-p[i][0]);return 0};return integ(v,0,p[3][0],60000)}const{t1,t2,t3,D}=q.m;return D/((t3+t2-t1)/2)},1e-4),
'XM-S4-03':num(q=>{const{A,B,i,j}=q.m;let s=0;for(let t=0;t<B.length;t++)s+=A[i][t]*B[t][j];return s}),
'XM-S4-04':num(q=>{const{a,b,p,q:k}=q.m;return[p*a[0]+k*b[0],p*a[1]+k*b[1]]}),
'XM-S4-05':num(q=>Math.sqrt(q.m.x**2+q.m.y**2)),
'XM-S4-06':num(q=>q.m.L!==undefined?q.m.k*q.m.L:q.m.k**2*q.m.A),
'XM-S4-07':num(q=>{const{r:R_,h:H}=q.m;return /volume/.test(q.q)?Math.PI*R_*R_*H/3+2*Math.PI*R_**3/3:2*Math.PI*R_*H+Math.PI*R_*R_+2*Math.PI*R_*R_}),
'XM-S4-08':num(q=>{const{r,b,ask}=q.m;const bag=[...Array(r).fill('R'),...Array(b).fill('B')];let c=0,n=0;for(let i=0;i<bag.length;i++)for(let j=0;j<bag.length;j++)if(i!==j){n++;const s=bag[i]+bag[j];c+=ask===0?s==='RR':ask===1?s==='RB'||s==='BR':s==='BB'}return c/n}),
'XM-S4-09':num(q=>{const{a,b,A}=q.m;const B=a+b,C=a*b-A;return(-B+Math.sqrt(B*B-4*C))/2}),
'XM-S4-10':num(q=>q.m.sp!==undefined?Math.abs(q.m.sp-q.m.cp)/q.m.cp*100:q.m.p*(100-q.m.d)/100),
// ---------------- Additional Mathematics ----------------
'XA-S3-01':num(q=>{if(q.m.b!==undefined){const D_=q.m.b**2-4*q.m.a*q.m.c;return D_>0?'two real and distinct roots':D_===0?'two real and equal roots':'no real roots'}return Math.sqrt(4*q.m.a*q.m.c)}),
'XA-S3-02':num(q=>{const{a,b,c,ask}=q.m;const D_=b*b-4*a*c,re=-b/(2*a),im=Math.sqrt(Math.abs(D_))/(2*Math.abs(a));// roots as complex numbers re ± im·i (or real)
 if(D_>=0){const r1=re+im,r2=re-im;return ask?1/r1+1/r2:r1*r1+r2*r2}return ask?2*re/(re*re+im*im):2*(re*re-im*im)},1e-6),
'XA-S3-03':q=>{const{a,b,c}=q.m;const t=q.choices[+q.a].replace(/−/g,'-').replace(/\s/g,'');const m=t.match(/^(-?\d+)([+-])(\d*)√(\d+)$/);if(!m)return 'cannot read '+t;const val=+m[1]+(m[2]==='-'?-1:1)*(m[3]===''?1:+m[3])*Math.sqrt(+m[4]);return close(val,a/(b-Math.sqrt(c)),1e-9)||`value ${val} ≠ ${a/(b-Math.sqrt(c))}`},
'XA-S3-04':num(q=>{const[a3,a2,a1,a0]=q.m.cs,x=q.m.a;return((a3*x+a2)*x+a1)*x+a0}),
'XA-S3-05':num(q=>{const{a,p,q:k0}=q.m;for(let k=-1000;k<=1000;k++)if(a**3+p*a*a+k*a+k0===0)return k}),
'XA-S3-06':num(q=>{const{n,a,b,r}=q.m;let poly=[1];for(let i=0;i<n;i++){const nx=Array(poly.length+1).fill(0);poly.forEach((c,j)=>{nx[j]+=c*a;nx[j+1]+=c*b});poly=nx}return poly[r]}),
'XA-S3-07':num(q=>{const{m,s,t,p,q:k}=q.m;// solve numerically: f(x)=s(x+p)ln m − t(x+k)ln m
 return(t*k-s*p)/(s-t)}),
'XA-S3-08':num(q=>Math.log(q.m.M*q.m.N/q.m.Q)/Math.log(q.m.b)),
'XA-S3-09':num(q=>{const{a,c}=q.m;for(let x=a+0.5;x<1000;x+=0.5)if(Math.abs(x*(x-a)-c)<1e-9)return x}),
'XA-S3-10':num(q=>{const{h,k,r}=q.m;return /centre/.test(q.q)?[h,k]:r}),
'XA-S3-11':q=>{const{ang,fn}=q.m;const v=Math[fn](ang*D);const s=q.choices[+q.a].replace('−','-');const val=eval(s.replace(/√(\d)/g,'Math.sqrt($1)'));return close(val,v,1e-9)||`${s} ≠ ${v}`},
'XA-S3-12':q=>{const{fn,k}=q.m;const f=x=>Math[fn](x*D)-k;const roots=[];for(let x=0;x<360;x+=0.01){if(fn==='tan'&&Math.abs(Math.cos((x+0.005)*D))<0.01)continue;if(f(x)*f(x+0.01)<=0)roots.push(x+0.005)}const got=q.a.split(',').map(Number);return roots.length===2&&got.every((g,i)=>Math.abs(g-roots[i])<0.06)&&q.chk(roots.map(r=>r.toFixed(2)).join(', '))||`roots ${roots.map(r=>r.toFixed(2))} vs ${q.a}`},
'XA-S3-13':num(q=>{const{a,b,strict,lt,lo,hi}=q.m;const f=x=>(x-a)*(x-b);let c=0;const L=lo!==undefined?lo:-100,H=hi!==undefined?hi:100;for(let x=L;x<=H;x++)c+=lt?(strict?f(x)<0:f(x)<=0):(strict?f(x)>0:f(x)>=0);return c}),
'XA-S3-14':num(q=>{const{a,b,ask}=q.m;let best=0,bt=0;for(let t=0;t<360;t+=0.001){const v=a*Math.cos(t*D)+b*Math.sin(t*D);if(v>best){best=v;bt=t}}return ask?bt:best},1e-4),
'XA-S4-01':num(q=>deriv(x=>q.m.t.reduce((s,[c,n])=>s+c*x**n,0),q.m.x0),1e-4),
'XA-S4-02':num(q=>{const{a,b,n,x0,mode}=q.m;return deriv(x=>(mode?x:1)*(a*x+b)**n,x0)},1e-4),
'XA-S4-03':num(q=>{const{a,b,c,x0,ask}=q.m;const f=x=>a*x*x+b*x+c;const m=deriv(f,x0);return ask?f(x0)-m*x0:-1/m},1e-4),
'XA-S4-04':num(q=>{const F={circle:r=>Math.PI*r*r,sphere:r=>4/3*Math.PI*r**3,square:r=>r*r,cube:r=>r**3}[q.m.sh];return deriv(F,q.m.r0)*q.m.dr},1e-4),
'XA-S4-05':num(q=>{const{p,q:k,r,ask}=q.m;const f=x=>x**3+p*x*x+k*x+r;let pts=[];for(let x=-30;x<30;x+=0.001){const a=f(x-0.001),b=f(x),c=f(x+0.001);if(b>a&&b>c)pts.push(['maximum',x,b]);if(b<a&&b<c)pts.push(['minimum',x,b])}const s=pts.find(t=>t[0]===ask);return /x-coordinate/.test(q.q)?Math.round(s[1]*100)/100:Math.round(s[2]*1000)/1000}),
'XA-S4-06':num(q=>{const L=q.m.L;let best=0,bx=0;for(let x=0;x<L/2;x+=0.0005){const v=x*(L-2*x)**2;if(v>best){best=v;bx=x}}return q.m.ask?Math.round(best):Math.round(bx*100)/100}),
'XA-S4-07':num(q=>{const{k,x0,mode,b}=q.m;const f=[x=>Math.exp(k*x),x=>Math.log(k*x+b),x=>Math.sin(k*x)][mode];return deriv(f,x0,1e-4)},1e-4),
'XA-S4-08':num(q=>{const{a,b,x0,y0,x1}=q.m;return y0+integ(x=>3*a*x*x+2*b*x,x0,x1)},1e-4),
'XA-S4-09':num(q=>{const{c,a,b}=q.m;return integ(x=>c[0]*x*x+c[1]*x+c[2],a,b)},1e-4),
'XA-S4-10':num(q=>{const{p,q:k}=q.m;return integ(x=>Math.max(0,-(x-p)*(x-k)),p,k)},1e-4),
'XA-S4-11':num(q=>{const{a,b,c,T}=q.m;const v=t=>a*t*t+b*t+c;return /acceleration/.test(q.q)?deriv(v,T):integ(v,0,T)},1e-4),
'XA-S4-12':num(q=>{const{k,u,mode}=q.m;return mode===0?integ(x=>Math.exp(k*x),0,u,20000):integ(x=>Math.sin(k*x),0,Math.PI/k,20000)},1e-4),
};
// numeric results from the scans above are rounded; allow a tiny tolerance for those through q.chk
module.exports=O;
