// TH.E Anywhere: expert-panel fixes layer. Loads last.
//  1. Question tiers that really change the questions (Warm-up / Core / Stretch / Challenge) + a stretch path
//  2. Answer options shuffled at render time (no answer-position bias)
//  3. Full-method explanations (at least 3 steps) for every skill
//  4. Safe migration of duplicate skill ids (saved progress is copied, never lost)
// Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
const grpOf=s=>{try{return subjGroup(s)}catch(e){return 'Maths'}};
// ---------- 4. duplicate id migration (XE-P5-09, XE-P6-09, XE-P6-10 were each used by two skills) ----------
const ID_MAP={'XE-P5-09':'XE-P5-11','XE-P6-09':'XE-P6-11','XE-P6-10':'XE-P6-12'};
G.migrateIds=function(){try{if(store.get('idmig1',false))return 0;let n=0;
 Object.entries(ID_MAP).forEach(([o,nw])=>{
  const emp=r=>!r||!(r.n||r.s||(r.r&&r.r.length));if(P[o]&&!emp(P[o])&&emp(P[nw])){P[nw]=JSON.parse(JSON.stringify(P[o]));n++}
  if(('diag_'+o) in P&&!(('diag_'+nw) in P))P['diag_'+nw]=P['diag_'+o];
  ['seenLearn','tierpref','tipSeen'].forEach(k=>{const m=store.get(k,null);if(m&&m[o]!==undefined&&m[nw]===undefined){m[nw]=m[o];store.set(k,m)}});
  const hw=store.get('lochw',[]);if(hw.includes(o)&&!hw.includes(nw)){hw.push(nw);store.set('lochw',hw)}});
 store.set('prog',P);store.set('idmig1',true);return n}catch(e){return 0}};
migrateIds();

// ---------- 1. tiers ----------
const TN=['','Warm-up','Core','Stretch','Challenge'];
G.tierName=t=>TN[t]||'Core';
const pref=()=>store.get('tierpref',{});
G.tierChosen=id=>!!pref()[id];
G.tierFor=function(s){const o=pref()[s.id];if(o)return o;const p=prog(s.id);
 if(p.mAt&&!p.lost)return 2; // recap questions are Core
 let t=p.s<30?1:p.s<80?2:p.s<95?3:4;
 const r=(p.r||[]).slice(-6);if(t>1&&r.length>=6&&r.reduce((a,b)=>a+b,0)/6<.5)t--; // recent accuracy under 50%: step down one tier
 return t};
G.setTier=function(id,d){const o=pref(),c=o[id]||tierFor(byId[id]);o[id]=Math.min(4,Math.max(1,c+d));store.set('tierpref',o);newQ()};
const bad=x=>/undefined|NaN|\[object|Infinity/.test(String(x));
function valid(g){try{if(!g||bad(g.q)||bad(g.a)||!Array.isArray(g.steps)||g.steps.some(bad))return false;
 if(g.choices){if(g.choices.some(bad)||new Set(g.choices.map(String)).size!==g.choices.length)return false;const a=+g.a;if(!(a>=0&&a<g.choices.length))return false}
 if(g.chk&&!g.fr&&!g.choices&&!g.chk(String(g.a)))return false;return true}catch(e){return false}}
const R0=R;
function scaledR(tier,counter){const f={1:.6,3:2.5,4:4}[tier];return function(a,b){const span=b-a;if(!(span>=8)||!isFinite(span))return R0(a,b);counter.n++;const nb=tier===1?a+Math.max(2,Math.round(span*f)):a+Math.round(span*f);return R0(a,nb)}}
const CHAIN=[{t:'Then add 15 to your answer.',f:x=>x+15,w:'add 15'},{t:'Then double your answer.',f:x=>x*2,w:'double it'},{t:'Then subtract 8 from your answer.',f:x=>x-8,w:'subtract 8'},{t:'Then multiply your answer by 3.',f:x=>x*3,w:'multiply by 3'}];
const numeric=g=>!g.choices&&!g.chk&&!g.frac&&/^-?\d+(\.\d+)?$/.test(String(g.a));
// hand-written Stretch / Challenge generators: multi-step, unfamiliar contexts (PSLE style)
const nm=()=>pick(['Hana','Daniel','Priya','Ahmad','Mei Ling','Ravi','Siti','Jun Jie']);
const TIERGEN={
B4:tier=>{const d=pick([3,4,5,6]),e=pick([3,4,5]),n=R(1,d-1),k=R(2,6),tot=d*e*k,sold=tot*n/d,rest=tot-sold,take=rest/e;
 return{m:{},q:`A hawker stall sold ${tot} bowls of noodles on Saturday. ${n}/${d} of them were sold before noon. Of the bowls sold after noon, 1/${e} were takeaways. How many takeaway bowls were sold?`,a:String(take),steps:[`Sold before noon: ${n}/${d} × ${tot} = ${sold} bowls.`,`Sold after noon: ${tot} − ${sold} = ${rest} bowls.`,`Takeaways: 1/${e} × ${rest} = ${take} bowls.`]}},
D1:tier=>{const b=pick([120,200,250,400,500]),p=pick([10,20,25,30]),aft=b*(100-p)/100,tot=Math.round(aft*109)/100;
 return{m:{},q:`A pair of running shoes costs $${b}. A ${p}% discount is given. Then 9% GST is added to the discounted price. How much does Mr Tan pay? (answer in dollars)`,a:String(+tot.toFixed(2)),steps:[`Discount: ${p}% of $${b} = $${b*p/100}, so the price is $${b} − $${b*p/100} = $${aft}.`,`GST is 9% of the discounted price: 9/100 × $${aft} = $${+(aft*.09).toFixed(2)}.`,`Total: $${aft} + $${+(aft*.09).toFixed(2)} = $${+tot.toFixed(2)}.`]}},
F1:tier=>{const n=R(4,8),A=R(40,70),k=R(2,5),A2=A+k,m=A2*(n+1)-n*A;
 return{m:{},q:`The average mark of ${n} pupils in a quiz is ${A}. When ${nm()} joined the group, the average of all ${n+1} pupils became ${A2}. What mark did the new pupil score?`,a:String(m),steps:[`Total of the first ${n} pupils: ${n} × ${A} = ${n*A}.`,`Total of all ${n+1} pupils: ${n+1} × ${A2} = ${A2*(n+1)}.`,`New pupil's mark: ${A2*(n+1)} − ${n*A} = ${m}.`]}},
K1:tier=>{const s1=pick([60,70,80,90]),s2=pick([50,60,70,80]),t=R(2,5),d=(s1+s2)*t;
 return{m:{},q:`Two trains leave Station A and Station B at the same time and travel towards each other. The stations are ${d} km apart. One train travels at ${s1} km/h and the other at ${s2} km/h. After how many hours do they meet?`,a:String(t),steps:[`Together they close the gap by ${s1} + ${s2} = ${s1+s2} km every hour.`,`Time = distance ÷ combined speed = ${d} ÷ ${s1+s2}.`,`They meet after ${t} hours.`]}},
L1:tier=>{const s=pick([8,9,10,12]),a=R(Math.ceil(s/2)+1,s-2),b=s-a,c=R(1,a-1),u=R(3,12),g=(a-c)*u;const n1=nm();let n2=nm();while(n2===n1)n2=nm();
 return{m:{},q:`${n1} and ${n2} have money in the ratio ${a} : ${b}. ${n1} gives $${g} to ${n2}. The ratio becomes ${c} : ${s-c}. How much money do they have altogether?`,a:String(s*u),steps:[`The total does not change, so ${a} + ${b} = ${c} + ${s-c} = ${s} units.`,`${n1} loses ${a} − ${c} = ${a-c} units, and that is $${g}, so 1 unit = $${g} ÷ ${a-c} = $${u}.`,`Altogether: ${s} × $${u} = $${s*u}.`]}},
M1:tier=>{const b=pick([100,200,400,500]),p1=pick([10,20,25,50]),p2=pick([10,20,25]),mid=b*(100+p1)/100,fin=mid*(100-p2)/100;
 return{m:{},q:`The price of a bicycle was $${b}. It was increased by ${p1}%. A week later the new price was reduced by ${p2}%. What is the final price? (answer in dollars)`,a:String(+fin.toFixed(2)),steps:[`After the increase: $${b} × ${100+p1}/100 = $${mid}.`,`The ${p2}% reduction is taken from $${mid}, not from $${b}: $${mid} × ${100-p2}/100.`,`Final price: $${+fin.toFixed(2)}.`]}},
N1:tier=>{const [l,w]=pick([[50,40],[40,25],[50,20],[25,20]]),base=l*w,h=R(8,14)*2,h0=h/2,v=R(1,6),rise=v*1000/base,nh=h0+rise;
 return{m:{},q:`A tank measures ${l} cm by ${w} cm by ${h} cm. It is half full of water. ${v} litre${v>1?'s':''} of water is poured in. What is the new height of the water, in cm? (1 litre = 1000 cm³)`,a:String(+nh.toFixed(2)),steps:[`Base area: ${l} × ${w} = ${base} cm².`,`${v} litre${v>1?'s':''} = ${v*1000} cm³, so the water rises by ${v*1000} ÷ ${base} = ${+rise.toFixed(2)} cm.`,`New height: ${h0} + ${+rise.toFixed(2)} = ${+nh.toFixed(2)} cm.`]}},
G1:tier=>{const l=R(10,20),w=R(8,14),b=R(2,6)*2,hh=R(3,7),A=l*w-b*hh/2;
 return{m:{},q:`A rectangular piece of cardboard is ${l} cm long and ${w} cm wide. A triangle with base ${b} cm and height ${hh} cm is cut out of it. Find the area of the cardboard that is left, in cm².`,a:String(A),steps:[`Area of the rectangle: ${l} × ${w} = ${l*w} cm².`,`Area of the triangle: 1/2 × ${b} × ${hh} = ${b*hh/2} cm².`,`Area left: ${l*w} − ${b*hh/2} = ${A} cm².`]}}
};
// ---------- 3. full-method steps ----------
const TRAPS=[[/fraction/i,'Adding or subtracting the denominators. Only the numerators change when the denominators already match.'],[/percent/i,'Forgetting what the percentage is OF. Name the whole first.'],[/ratio/i,'Mixing up which number goes with which quantity. Label each part before you calculate.'],[/area|perimeter|volume/i,'Mixing up area and perimeter, or leaving out the unit.'],[/tense|agreement|grammar/i,'Choosing what sounds right. Check the subject, then the verb, then the time words.'],[/synthes|transform/i,'Changing the meaning while joining the sentences. Keep every fact.'],[/editing|punctuation/i,'Fixing only the first error. Read to the end.'],[/source|SBCS/i,'Making a claim with no evidence. Point to a detail in the source.'],[/essay|argument|application|AQ/i,'Listing ideas without explaining them. Say why each matters, with an example.']];
const TRAP={Maths:'Rushing to calculate before you know what the question asks.',English:'Choosing the answer that sounds right instead of checking it against the rule or the passage.',Science:'Using an everyday word instead of the science keyword, or saying what happens without saying why.',Humanities:'Making a claim without evidence from the source or the topic.'};
const CHECK={Maths:'Check your answer: put it back into the question, make sure the size is sensible, and write the unit.',English:'Check your answer: read the whole sentence again with your choice in place. Does it match the rule and the meaning?',Science:'Check your answer: did you use the science keyword and give a reason with "because"?',Humanities:'Check your answer: can you point to a fact or a detail in the source that supports it?'};
const strip=x=>String(x).replace(/<[^>]+>/g,'');
function expand(s,g){const N0=g.steps.length;g.N=g.N||N0;const v0=g.viz;if(v0)g.viz=st=>st>N0?'':v0(st);
 const k=grpOf(s);
 if(s.rows&&g.choices){ // bank item: [reason, "Answer: x"] becomes a four-step method with the other options ruled out
  const ok=g.choices[+g.a],others=g.choices.filter((_,i)=>i!==+g.a),reason=g.steps[0];
  g.steps=[`Find what is being tested: this is a "${s.name}" question. Read the stem slowly and underline the key words.`,reason,`Rule out the other options (${others.map(x=>'"'+strip(x)+'"').join(', ')}): each one breaks the point in step 2 or does not fit the stem.`,`Answer: ${ok}`];return}
 if(g.steps.length<3){const trap=(TRAPS.find(t=>t[0].test((s.topic||'')+' '+s.name))||[0,TRAP[k]||TRAP.Maths])[1];
  g.steps.push(CHECK[k]||CHECK.Maths);if(g.steps.length<3)g.steps.push('Slip to avoid here: '+trap)}
 else g.steps.push(CHECK[k]||CHECK.Maths)}
// ---------- 2. shuffle options at render time ----------
function shuffleChoices(g){if(!g.choices||g.choices.length<2||g.fr)return;const ci=+g.a;if(!(ci>=0&&ci<g.choices.length))return;
 if(g.chk&&!g.chk(String(ci)))return; // custom marking: leave alone
 const idx=g.choices.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
 const ni=idx.indexOf(ci);g.choices=idx.map(i=>g.choices[i]);g.a=String(ni);g.chk=v=>String(v)===String(ni)}
// ---------- wrap every generator ----------
function wrap(s){if(s.__t||typeof s.gen!=='function')return;s.__t=1;const g0=s.gen,isBank=!!s.rows,tierable=(!s.subj||s.subj==='Maths');
 s.gen=function(tier){tier=tier||2;let g=null;
  if(s.fr||isBank||s.fixedTier||(!tierable&&!TIERGEN[s.id])){g=g0.call(s);tier=2;g.fixed=true}
  else{
   for(let tries=0;tries<4&&!g;tries++){
    let cand=null;
    try{
     if(tier>=3&&TIERGEN[s.id]){cand=TIERGEN[s.id](tier);cand.N=cand.steps.length;cand.viz=()=>'';cand.pic=cand.visual='';cand.tier=tier;cand.custom=1}
     else if(tier===2){cand=g0.call(s);cand.tier=2}
     else{const cnt={n:0},keep=R;R=scaledR(tier,cnt);try{cand=g0.call(s)}finally{R=keep}
      if(!cnt.n){cand=null;tier=2;cand=g0.call(s);cand.tier=2;cand.fixed=true;g=cand;break} // this skill has no numbers to scale: honest single level
      cand.tier=tier;
      if(tier===4){cand.pic=cand.visual='';if(cand.viz)cand.viz=()=>'';
       if(numeric(cand)){const c=pick(CHAIN),prev=+cand.a,nv=Number(c.f(prev).toFixed(2));cand.q=cand.q+' '+c.t;cand.a=String(nv);cand.steps=[...cand.steps,`${c.t.replace(/^Then /,'Next, ')} ${prev} → ${nv}.`];cand.N=cand.steps.length}}}
    }catch(e){cand=null}
    if(cand&&valid(cand))g=cand}
   if(!g){tier=2;g=g0.call(s);g.tier=2;g.fixed=true}}
  g.tier=g.tier||tier;shuffleChoices(g);try{if(!s.fr&&!s.listening)expand(s,g)}catch(e){}return g}}
S.forEach(wrap);G.__wrapSkill=wrap;
})(window);
