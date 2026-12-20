// TH.E Anywhere: learning-science layer. Loads last. Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
const DAY=864e5;
const TIPS={
Maths:['Write each step of your working. In PSLE and SEC papers, method marks are given even when the final answer is wrong.','Read the question twice and underline what it asks for. Many lost marks come from answering a different question.','Put the unit in your answer (cm, $, kg). A right number with a missing unit can lose the mark.','Check: does your answer make sense? A person cannot be 340 years old, and a discount cannot make a price go up.'],
English:['For comprehension, answer in your own words unless the question says to quote. Copying a whole sentence often loses the mark.','Check that your subject and verb agree, and that your tense matches the rest of the sentence, before you move on.','Answer every part of a question. If it says "and explain", give the answer and the reason.','Leave a minute to read your writing aloud in your head. Careless spelling and missing full stops are easy marks to keep.'],
Science:['Use the keyword the syllabus uses (for example "evaporation", "force", "energy"). Everyday words often do not earn the mark.','For "explain" questions, say what happens, then why, with the link word "because" or "so that".','Compare using both sides: "A is ..., whereas B is ...". Describing only one side loses the mark.','Read graphs and tables before the question. Quote a number from the data when the question asks about it.'],
Humanities:['For source-based questions, quote or point to evidence from the source, then say what it shows. A claim with no evidence loses marks.','Structure longer answers: point, evidence, explain, link back to the question (PEEL).','Look at who wrote the source, when, and why. This is how you judge reliability.','Answer the exact command word: describe, explain, compare or how far do you agree each need different answers.']};
const GPTIP=['General Paper: keep a clear stand from your first paragraph to your last, and answer every part of the question.','Support each point with a specific example, ideally from Singapore and from elsewhere.'];
const grpOf=s=>{try{return subjGroup(s)}catch(e){return 'Maths'}};
const tipFor=s=>{const g=grpOf(s);let L=TIPS[g]||TIPS.Maths;if(/General Paper/i.test((s.subj||'')+(s.topic||'')+s.name)||s.lvl==='JC')L=GPTIP.concat(L.slice(0,0));return L[Math.floor(Math.random()*L.length)]};
// ---- spaced recap ----
// recap schedule lives in mastery.js: due when a mastered skill passes its next-due time; a missed recap comes back the next day
function due(){const d=THEMastery.dueList(S,prog),r=THEMastery.refreshList(S,prog);return [...new Map([...r,...d].map(s=>[s.id,s])).values()].slice(0,3)}
G.dueSkills=due;
// ---- worked example first ----
const _nq=window.newQ;window.newQ=newQ=function(){_nq();if(!cur||!document.getElementById('qc'))return;const p=prog(cur.id);
 const qc=document.getElementById('qc');
 const ts=store.get('tipSeen',{});if(!ts[cur.id]){ts[cur.id]=1;store.set('tipSeen',ts);qc.insertAdjacentHTML('beforeend',`<p class="mute" style="font-size:13px;margin-top:10px"><b>Exam tip:</b> ${tipFor(cur)}</p>`)}};
G.seenLearn=id=>{const m=store.get('seenLearn',{});m[id]=1;store.set('seenLearn',m)};
const _learn=window.learn;window.learn=function(id){seenLearn(id);_learn(id)};
// ---- after-answer: mark-saver on wrong answers, session summary every 10 ----
let sess={id:null,n:0,ok:0};
const _sub=window.submitA;window.submitA=submitA=function(e){const before=prog(cur.id).n;_sub(e);const p=prog(cur.id);if(p.n===before)return;
 if(sess.id!==cur.id){sess={id:cur.id,n:0,ok:0}}
 const ok=p.r[p.r.length-1]===1;sess.n++;if(ok)sess.ok++;
 const fb=document.getElementById('fb');if(!fb)return;
 if(!ok){const ex=fb.querySelector('.explain');const st=(q&&q.steps&&q.steps[0])?String(q.steps[0]).replace(/<[^>]+>/g,''):'';if(ex&&st)ex.insertAdjacentHTML('beforeend',`<p class="mute"><b>Mark-saver:</b> the move that earns the first mark here is: ${st}</p>`)}
 if(sess.n>0&&sess.n%10===0){const acc=Math.round(sess.ok/sess.n*100);const nx=nextUp();
  const adv=acc<60?`Take a minute to watch the worked example, then try again. Slow and correct beats fast and wrong.`:acc<80?`Good effort. A few more rounds on this skill should firm it up.`:`Strong accuracy on this skill. Try the next one, or a mixed set.`;
  fb.insertAdjacentHTML('beforeend',`<div class="card" style="margin-top:12px;border:2px solid #7BD974"><b>Session check: ${sess.ok} of ${sess.n} correct (${acc}%).</b><p class="mute">${adv}</p><div class="row"><button class="btn ghost" style="min-height:44px" onclick="learn('${cur.id}')">Worked example</button>${nx&&nx.id!==cur.id?`<button class="btn gold" style="min-height:44px" onclick="practise('${nx.id}')">Next: ${nx.name}</button>`:''}<button class="btn ghost" style="min-height:44px" onclick="startMixed()">Mixed set</button></div></div>`)}};
// ---- mixed, timed exam-style set ----
let M=null;
const HIGH=/comprehension|synthes|editing|cloze|situational|continuous|source|SBCS|structured|essay|application|summary|argument|problem|PEEL/i;
G.HIGH=HIGH;G.hiWeight=s=>HIGH.test((s.topic||'')+' '+s.name+' '+(s.strand||''))?2:1;
G.runSet=function(list,mode){M={qs:list.map(s=>({s,q:s.gen()})),i:0,ok:0,miss:[],res:[],t0:Date.now(),tlim:list.length*90,mode,qt:Date.now()};mixQ()};
G.startMixed=function(){const pool=S.filter(s=>prog(s.id).s>=50&&!s.fr);const src=pool.length>=4?pool:S.filter(s=>s.lvl===store.get('lvl','P5')&&!s.fr);
 const bag=[];src.forEach(s=>{for(let k=0;k<hiWeight(s);k++)bag.push(s)});const pick=[];[...bag].sort(()=>Math.random()-.5).forEach(s=>{if(pick.length<10&&!pick.includes(s))pick.push(s)});
 runSet(pick,'mix')};
function mixQ(){if(M.i>=M.qs.length)return mixEnd();const {s,q:qq}=M.qs[M.i];G.q=qq;q=qq;
 const left=()=>Math.max(0,M.tlim-Math.floor((Date.now()-M.t0)/1000));
 app.innerHTML=`<div class="crumb"><button class="btn ghost" style="min-height:44px;padding:0 16px" onclick="clearInterval(M.tm);go('home')">← Skills</button> ${M.mode==='first'?'First session':M.mode==='retry'?'Retry: fresh questions':'Mixed exam-style set'} · ${M.i+1} of ${M.qs.length} · <b id="mxt"></b></div><section class="qcard"><div class="skname">${s.name}</div><div class="q">${qq.q}</div>${qq.pic?`<div class="vizbox">${qq.pic}</div>`:''}<form class="answer" onsubmit="mixA(event)">${qq.choices?choiceIn(qq.choices):qq.frac?fracIn():`<input class="ans" id="a" autocomplete="off" aria-label="Your answer">`} <button class="btn go">Submit</button></form><p class="mute" style="font-size:13px">${M.mode==='first'?'No hints this time. I want to see what you can do on your own, so I can plan your lessons. Nothing here is graded.':'No hints in a mixed set, just like the real paper. Skills are shuffled so you practise choosing the method, not only using it.'}</p></section>`;
 clearInterval(M.tm);const tick=()=>{const l=left(),e=document.getElementById('mxt');if(e)e.textContent=Math.floor(l/60)+':'+String(l%60).padStart(2,'0')+' left';if(l===0){clearInterval(M.tm);mixEnd()}};tick();M.tm=setInterval(tick,500)}
// every mixed-set and first-session answer now feeds the same progress record as normal practice
function recordMix(s,ok,secs,qq){const p=prog(s.id);p.n++;p.ms+=secs;if(ok){p.c++;p.streak++}else{p.streak=0;p.miss++}p.r=(p.r||[]);p.r.push(ok?1:0);if(p.r.length>20)p.r.shift();
 const r=THEMastery.answer(p,ok,secs,2,{t:s.t,binary:!!(qq.choices&&qq.choices.length===2)});p.s=r.ns;p.best=Math.max(p.best||0,p.s);store.set('prog',P)}
G.mixA=function(ev){ev.preventDefault();const v=readA();if(!v.trim())return;const {s,q:qq}=M.qs[M.i];const ok=qq.chk?qq.chk(v):qq.frac?(same(v,qq.a)&&v.replace(/\s/g,'')===qq.a):same(v,qq.a);if(ok)M.ok++;else M.miss.push(s);(M.res=M.res||[]).push({s,ok,q:qq,v});
 try{recordMix(s,ok,(Date.now()-(M.qt||Date.now()))/1000,qq)}catch(e){}M.qt=Date.now();M.i++;mixQ()};
// after a set: each missed question with the right answer and the full method
G.missReview=function(m){const ms=(m.res||[]).filter(r=>!r.ok);if(!ms.length)return '';
 return `<h2>Check the Ones You Missed</h2>`+ms.map(r=>{const q=r.q,yours=q.choices?(q.choices[+r.v]!==undefined?q.choices[+r.v]:''):r.v,right=q.choices?q.choices[+q.a]:q.a;
  return `<div class="card"><b>${r.s.name}</b><div class="q">${q.q}</div>${q.pic?`<div class="vizbox">${q.pic}</div>`:''}<p>You answered: <b>${String(yours).startsWith('<')?'(see choice '+(+r.v+1)+')':yours}</b><br>Correct answer: <b>${String(right).startsWith('<')?'choice '+(+q.a+1):right}</b></p><div class="explain"><h3>The Method</h3>${workedSteps(q)}</div></div>`}).join('')+`<div class="row"><button class="btn gold" onclick="retryMissed()">Retry these skills with fresh questions</button></div>`};
G.retryMissed=function(){const u=[...new Map(((M&&M.miss)||[]).map(s=>[s.id,s])).values()];if(u.length)runSet(u,'retry')};
function mixEnd(){clearInterval(M.tm);if(M.mode==='first'&&window.firstReport)return firstReport(M);const n=M.qs.length,acc=Math.round(M.ok/n*100),mins=Math.round((Date.now()-M.t0)/60000*10)/10;const u=[...new Map(M.miss.map(s=>[s.id,s])).values()];
 const log=store.get('mixlog',[]);log.push({t:Date.now(),ok:M.ok,n});store.set('mixlog',log.slice(-50));
 app.innerHTML=`<h1>Mixed Set Done</h1><div class="card"><b>${M.ok} of ${n} correct (${acc}%)</b> in ${mins} min. This is an estimate from ${n} questions, so treat it as a guide, not a prediction.</div>${missReview(M)}${u.length?`<h2>Next Step: Fix These First</h2><div class="card" style="padding:6px">${u.map(s=>`<div class="skill" onclick="practise('${s.id}')"><span class="code">${s.lvl}</span><span class="sname">${s.name}</span></div>`).join('')}</div>`:`<div class="card">No slips this time. Try another set, or move on to a new skill.</div>`}<div class="row"><button class="btn gold" onclick="startMixed()">Another mixed set</button><button class="btn ghost" onclick="go('home')">Back to skills</button></div>`}
// ---- home extras: recap + mixed set ----
const _r=window.render;window.render=render=function(){_r();if(!['home','skills'].includes(view))return;const d=due(),have=S.filter(s=>prog(s.id).s>=50).length;
 let h='';const rf=THEMastery.refreshList(S,prog).map(s=>s.id);if(d.length)h+=`<div class="card" style="border:2px solid #3ECECE"><b>${rf.length?'Needs a refresh':'Quick recap'}</b><p class="mute">${rf.length?'A recap question slipped, so these come back sooner. Three quick questions each is enough.':'You mastered these a while ago. Three quick questions each help you keep them.'}</p>${d.map(s=>`<div class="skill" onclick="practise('${s.id}')"><span class="code">${s.lvl}</span><span class="sname">${s.name}</span><span class="pill m">${rf.includes(s.id)?'Refresh':'Recap'}</span></div>`).join('')}</div>`;
 if(have>=4)h+=`<div class="card"><b>Mixed exam-style set</b><p class="mute">10 shuffled questions from skills you have started, against the clock, no hints. Good for the weeks before an exam.</p><button class="btn gold" style="min-height:44px" onclick="startMixed()">Start a mixed set</button></div>`;
 app.insertAdjacentHTML('beforeend',`<details class="card" style="margin-top:16px"><summary><b>Why this practice works</b></summary><ul class="mute"><li><b>Retrieval practice:</b> trying to recall an answer helps memory more than re-reading it (Roediger &amp; Karpicke, 2006, <i>Psychological Science</i> 17(3)).</li><li><b>Spacing:</b> spreading practice over days beats cramming it into one sitting (Cepeda et al., 2006, <i>Psychological Bulletin</i> 132(3)).</li><li><b>Mastery learning:</b> moving on only after a skill is solid has been linked to better results (Kulik &amp; Kulik, 1990, <i>Review of Educational Research</i> 60(2)). Dunlosky et al. (2013, <i>Psychological Science in the Public Interest</i> 14(1)) review practice testing and distributed practice.</li></ul><p class="mute">Research shows average effects; results vary from child to child and we make no promises about grades.</p></details>`);
 if(h)app.insertAdjacentHTML('afterbegin',h);
 if(!store.get('welcomed',false)&&!Object.keys(P).length)app.insertAdjacentHTML('afterbegin',`<div class="card" style="border:2px solid #FFD040"><b>Welcome to TH.E Anywhere.</b><p class="mute">Skill-by-skill practice for Singapore students, from P1 to JC. 1) Pick a subject and level above. 2) Tap a skill. 3) If it is new, read the tutor box first. Every wrong answer shows the full method, and skills you master come back later for a quick recap. Free: 10 questions a day. Your progress is saved on this device.</p><button class="btn gold" style="min-height:44px" onclick="store.set('welcomed',true);this.closest('.card').remove()">Got it</button></div>`)}
})(window);
