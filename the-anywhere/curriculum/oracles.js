// Independent answer checks: recompute each answer a different way from the question's parameters (q.m).
// Thinking Hack™ · © Christine Sebastian, all rights reserved, no copying.
const g=(a,b)=>b?g(b,a%b):Math.abs(a);const N=s=>Number(String(s).replace(/−/g,'-'));
const eq=(a,b)=>Math.abs(a-b)<1e-6;
const brute=(a,b,hcf)=>{if(hcf){for(let k=Math.min(a,b);k>0;k--)if(a%k===0&&b%k===0)return k}for(let k=Math.max(a,b);;k++)if(k%a===0&&k%b===0)return k};
module.exports={
'XM-S1-02':q=>{const{a,b}=q.m;const isH=/HCF/.test(q.q);return eq(N(q.a),brute(a,b,isH))||'wrong HCF/LCM'},
'XM-S1-05':q=>{const{a,b,add}=q.m;return eq(N(q.a),add?a+b:a-b)||'wrong'},
'XM-S1-07':q=>{const{a,b,c,d}=q.m;return eq(N(q.a),eval(`${a}-(${b})*(${c})+(${d})`))||'wrong'},
'XM-S1-12':q=>{const{s1,t1,s2,t2}=q.m;return eq(N(q.a),(s1*t1+s2*t2)/(t1+t2))||'wrong'},
'XM-S1-18':q=>{const{a,b,c,d}=q.m,x=N(q.a);return eq(a*(x+b),c*x+d)||'x does not satisfy equation'},
'XM-S1-19':q=>{const{p,q:qq,k}=q.m,x=N(q.a);return eq(x/p+x/qq,k)||'x does not satisfy'},
'XM-S1-20':q=>{const x=N(q.a),{k,d}=q.m;const tot=+q.q.match(/have (\d+) stickers/)[1];return eq(x+k*x+d,tot)||'bad'},
'XM-S1-24':q=>{const{x1,y1,x2,y2}=q.m;return eq(N(q.a),(y2-y1)/(x2-x1))||'bad gradient'},
'XM-S1-28':q=>{const{a,b,h}=q.m;return eq(N(q.a),0.5*h*(a+b))||'bad'},
'XM-S2-02':q=>{const{w1,d1,w2}=q.m;return eq(N(q.a)*w2,w1*d1)||'bad'},
'XM-S2-09':q=>{const{a,b}=q.m;const r=q.a.split(',').map(N);const B=-(a+b),C=a*b;return r.every(x=>eq(x*x+B*x+C,0))||'roots fail'},
'XM-S2-12':q=>{const{a,b,c}=q.m;return eq(a*a+b*b,c*c)||'not pythagorean'},
'XM-S2-13':q=>{const{a,b,c}=q.m;return (q.a==='0')===(a*a+b*b===c*c)||'wrong verdict'},
'XM-S2-17':q=>{const{r,b,g:gr,c}=q.m;const k={red:r,blue:b,green:gr,'not red':b+gr}[c];const[n,d]=q.a.split('/').map(Number);return (eq((n||N(q.a))/(d||1),k/(r+b+gr))&&g(n,d||1)===1)||'bad prob'},
'XS-P3-12':q=>{const{f1,f2}=q.m;return q.choices[+q.a]===(f1===f2?'They repel.':'They attract.')||'magnet wrong'},
'XS-P4-02':q=>{const{mp,bp,t}=q.m;return q.choices[+q.a]===(t<mp?'solid':t>bp?'gas':'liquid')||'state wrong'},
'XS-P4-03':q=>{const{times,want}=q.m;const i=times.indexOf(want?Math.min(...times):Math.max(...times));return q.choices[+q.a].startsWith('Rod ')&&q.pic.includes('<td style')||'bad'},
'XS-P5-05':q=>{const{br,main,mainOn}=q.m;const L=br.map(b=>(!main||mainOn)&&(!b.sw||b.on));const want=L[0]&&L[1]?'Both A and B':L[0]?'A only':L[1]?'B only':'Neither A nor B';return q.choices[+q.a]===want||'circuit wrong'},
'XS-P6-04':q=>{const{d,want}=q.m;const i=d.indexOf(want?Math.min(...d):Math.max(...d));return q.choices[+q.a]===['Surface P','Surface Q','Surface R','Surface S'].find(x=>q.pic.indexOf(x)>=0&&q.pic.split('<td')[1+i]&&q.pic.split('<td')[1+i].includes(x))||'friction wrong'},
'XE-P3-07':q=>{const cn=['apples','chairs','friends','books','eggs','coins','students','questions'].some(w=>q.q.includes(' '+w+' '));return q.choices[+q.a]===(cn?'many':'much')||'much/many wrong'},
'XE-P1-01':q=>{const w=q.m.w;const an=/^(a|e|i|o|u|hour|honest)/.test(w)&&!/^(uni|use|euro|one)/.test(w);return q.choices[+q.a]===(an?'an':'a')||'article wrong'},
'XS-P3-12':q=>{const{f1,f2}=q.m;return q.choices[+q.a]===(f1===f2?'They repel.':'They attract.')||'magnet wrong'},
'XS-P4-02':q=>{const{mp,bp,t}=q.m;return q.choices[+q.a]===(t<mp?'solid':t>bp?'gas':'liquid')||'state wrong'},
'XS-P5-05':q=>{const{br,main,mainOn}=q.m;const L=br.map(b=>(!main||mainOn)&&(!b.sw||b.on));const want=L[0]&&L[1]?'Both A and B':L[0]?'A only':L[1]?'B only':'Neither A nor B';return q.choices[+q.a]===want||'circuit wrong'},
'XE-P3-07':q=>{const cn=['apples','chairs','friends','books','eggs','coins','students','questions'].some(w=>q.q.includes(' '+w+' '));return q.choices[+q.a]===(cn?'many':'much')||'much/many wrong'},
'XE-P1-01':q=>{const w=q.m.w;const an=/^(a|e|i|o|u|hour|honest)/.test(w)&&!/^(uni|use|euro|one)/.test(w);return q.choices[+q.a]===(an?'an':'a')||'article wrong'},

'XS-P4-03':q=>{const{times,want}=q.m;const hd=[...q.pic.matchAll(/<th[^>]*>([^<]*)<\/th>/g)].map(m=>m[1]).slice(1);const i=times.indexOf(want?Math.min(...times):Math.max(...times));return q.choices[+q.a]==='Rod '+hd[i]||'conductor wrong'},
'XS-P6-04':q=>{const{d,want}=q.m;const hd=[...q.pic.matchAll(/<th[^>]*>([^<]*)<\/th>/g)].map(m=>m[1]).slice(1);const i=d.indexOf(want?Math.min(...d):Math.max(...d));return q.choices[+q.a]===hd[i]||'friction wrong'},
};
