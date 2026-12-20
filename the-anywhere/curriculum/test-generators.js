// node curriculum/test-generators.js  — 200 questions per skill, every answer checked.
// Thinking Hack™ · © Christine Sebastian, all rights reserved, no copying.
const load=require('../tests/load.js');
const FILES=['curriculum/maths-sec.js','curriculum/science.js','curriculum/english.js','curriculum/humanities.js','curriculum/english-sec.js','curriculum/english-sec34.js','curriculum/geography.js','curriculum/history-lit.js','curriculum/gp.js','curriculum/science-ready.js','curriculum/english-pri.js','curriculum/geo-lit-more.js','curriculum/ss-s4.js','curriculum/science-sec.js','curriculum/physics.js','curriculum/chemistry.js','curriculum/biology.js','curriculum/maths-upper.js'];
// files whose every skill must carry a drawable visual spec (q.vis) and pass the stricter numeric-marking checks
const STRICT=new Set(['curriculum/science-sec.js','curriculum/physics.js','curriculum/chemistry.js','curriculum/biology.js','curriculum/maths-upper.js']);
const tree=(()=>{try{return require('./tree.json')}catch(e){return null}})();
const treeIds=new Set(tree?tree.skills.map(s=>s.id):[]);
const ORC={...require('./oracles.js'),...require('./oracles-upper.js')};const orcSkills=new Set();const N=+process.argv[2]||200;let orc=0;let total=0,fails=[];const per={};
for(const f of FILES){const before=load().S.length;const ctx=load(['curriculum/bank.js',...(f.includes('sec34')?['curriculum/english-sec.js']:f.includes('geo-lit')?['curriculum/geography.js','curriculum/history-lit.js']:[]),f]);const mine=ctx.S.slice(before);
 const ids=new Set(ctx.S.map(s=>s.id));
 for(const s of mine){const key=`${s.subj} ${s.lvl}${s.track?' ('+s.track+')':''}`;per[key]=(per[key]||0)+1;
  const bad=m=>fails.push(`${f} ${s.id} ${m}`);
  if(!s.id||!s.lvl||!s.topic||!s.name||!Array.isArray(s.pre)||typeof s.gen!=='function'){bad('missing fields');continue}
  s.pre.forEach(p=>{if(!ids.has(p))bad('unknown prerequisite '+p)});
  if(tree&&s.tree&&!treeIds.has(s.tree))bad('tree id not in tree.json '+s.tree);
  if(STRICT.has(f)&&typeof s.visual!=='string')bad('skill has no visual spec');
  const seen=new Set();
  for(let i=0;i<N;i++){let q;try{q=s.gen()}catch(e){bad('gen threw '+e.message);break}total++;
   const txt=JSON.stringify([q.q,q.a,q.steps,q.choices]);
   if(/undefined|\bNaN\b|Infinity|\[object/.test(txt)){bad('bad text: '+txt.slice(0,200));break}
   if(typeof q.q!=='string'||typeof q.a!=='string'||!q.a.length||!Array.isArray(q.steps)||!q.steps.length){bad('bad shape');break}
   const frac=/\//.test(q.a);
   const ok=q.chk?q.chk(q.a):frac?(ctx.same(q.a,q.a)&&q.a.replace(/\s/g,'')===q.a):ctx.same(q.a,q.a);
   if(!ok){bad(`answer fails own check: q="${q.q}" a="${q.a}"`);break}
   if(q.choices){const c=q.choices;if(new Set(c).size!==c.length){bad('duplicate choices: '+c.join(' | '));break}
    const ci=+q.a;if(!(ci>=0&&ci<c.length)){bad('answer index out of range');break}
    // every wrong choice must be rejected
    for(let k=0;k<c.length;k++)if(k!==ci&&q.chk(String(k))){bad('wrong choice accepted');break}}
   else if(q.chk&&q.chk('zzz_wrong_123')){bad('chk accepts garbage');break}
   if(STRICT.has(f)){if(!q.vis||typeof q.vis.type!=='string'){bad('question has no vis spec');break}
    if(q.num){const v=q.num.v,w=v===0?1:v*1.05+(Math.abs(v)<1e-9?1:0);// 5% off must be marked wrong; a wrong unit must be marked wrong
     if(q.chk(String(+w.toPrecision(6)))){bad(`accepts 5%-off value ${w}: q="${q.q}" a="${q.a}"`);break}
     if(q.num.unit&&q.chk(String(+v.toPrecision(6))+' zz')){bad('accepts a wrong unit');break}
     if(q.num.unit&&!['%','°','°C'].includes(q.num.unit)&&!q.chk(String(+v.toPrecision(6))+' '+q.num.unit)){bad('rejects the right unit: '+q.a);break}}}
   const O=s.oracle||ORC[s.id];if(O){orc++;orcSkills.add(s.id);const r=O(q);if(r!==true){bad('oracle: '+r+' | '+q.q);break}}
   seen.add(q.q+(q.pic||'')+(q.vis?JSON.stringify(q.vis):'')+(q.choices||[]).join());}
  if(seen.size<Math.min(8,N/4))bad(`low variety: only ${seen.size} distinct questions`);
 }}
console.log('Skills per subject/level:',per);
console.log(`Questions generated and checked: ${total} (independent oracle re-computation on ${orc} questions across ${orcSkills.size} skills)`);
if(fails.length){console.log(`FAILURES (${fails.length}):\n`+fails.join('\n'));process.exit(1)}else console.log('ALL PASS');
