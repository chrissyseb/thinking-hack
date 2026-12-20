// TH.E Anywhere: "good tuition without a tutor" layer. Loads last. Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
// ---- syllabus strand tags (from curriculum/tree.json, else the skill topic) ----
fetch('curriculum/tree.json').then(r=>r.json()).then(t=>{const m={};t.skills.forEach(x=>m[x.id]=x.strand);S.forEach(s=>{if(!s.strand)s.strand=m[s.id]||s.topic})}).catch(()=>{});
const lvName=l=>/^S\d/.test(l)?l.replace('S','Sec '):l;
const grp=s=>{try{return subjGroup(s)}catch(e){return 'Maths'}};
const isComp=s=>grp(s)==='English'&&/comprehension|inference|BUG|summary|passage/i.test((s.topic||'')+' '+s.name);
// ---- tutor explains: what it is, model answer, common trap, memory hook ----
const TRAPS=[[/fraction/i,'Adding or subtracting the denominators. Only the numerators change when the denominators already match.'],[/percent/i,'Forgetting what the percentage is OF. Name the whole first.'],[/ratio/i,'Mixing up which number goes with which quantity. Label each part before you calculate.'],[/area|perimeter|volume/i,'Mixing area with perimeter, or leaving out the unit. Write the unit every time.'],[/tense|agreement|grammar/i,'Picking what sounds right. Check the subject, then the verb, then the time words.'],[/synthes|transform/i,'Changing the meaning while joining the sentences. Keep every fact, change only the structure.'],[/editing|punctuation/i,'Fixing only the first error. Read to the end; there may be more than one.'],[/source|SBCS/i,'Making a claim with no evidence. Point to a detail in the source.'],[/essay|argument|application|AQ/i,'Listing ideas without explaining them. Say why each one matters, with an example.']];
const TRAP={Maths:'Rushing to calculate before you know what the question asks. Underline what it wants, and check that your answer makes sense.',English:'Choosing the answer that sounds right instead of checking it against the rule or the passage.',Science:'Using an everyday word instead of the science keyword, or saying what happens without saying why.',Humanities:'Making a claim without evidence from the source or the topic.'};
const HOOK={Maths:'Read it, plan it, work it, check it.',English:'Rule, try, check.',Science:'Keyword, then "because".',Humanities:'Point, Evidence, Explain, Link.'};
function tutorHTML(s,open){const g=grp(s);if(window.matchMedia&&matchMedia('(max-width:560px)').matches)open=false;/* phones: keep the question above the fold */const trap=(TRAPS.find(x=>x[0].test((s.topic||'')+' '+s.name))||[0,TRAP[g]||TRAP.Maths])[1];
 const comp=isComp(s);const hook=comp?'BUG it: circle the bug words, answer the bug word, decipher the question, picture the story, guess, then read.':(HOOK[g]||HOOK.Maths);
 let ex='';try{ex=exampleOf(s)}catch(e){ex='<p class="mute">Worked example not available for this skill.</p>'}
 const what=`<b>${s.name}.</b> A ${g} skill for ${lvName(s.lvl)}, part of "${s.strand||s.topic}" in the Singapore syllabus.`;
 const bug=comp?`<div class="box" style="margin:8px 0"><b>My comprehension method (BUG).</b> Read the questions first and circle the bug words (who, what, when, where, how, why). Answer the bug word: who is a person, where is a place. Work out what each question TELLS you, not only what it asks. Picture the story like a movie, guess the answers, then read the passage. It will already feel familiar.</div>`:'';
 return `<details class="card" id="tut" style="margin:0 0 12px;border:2px solid #FFD040"${open?' open':''}><summary style="min-height:44px;display:flex;align-items:center;gap:10px;cursor:pointer"><span class="tsum"><b>Your tutor explains${open?' (start here)':''}</b><span class="mute">${hook}</span></span><span class="tmore"></span></summary><div style="padding-top:6px"><p><b>What it is.</b> ${what}</p>${bug}<p><b>Model answer, step by step.</b></p>${ex}<p><b>The common trap.</b> ${trap}</p><p><b>Memory hook.</b> ${hook}</p><p class="mute">Now you try. I will be right here if you need a hint.</p></div></details>`}
// ---- hints in a tutor voice: nudge, next step, full method ----
let hint=0;
G.hintMe=function(){hint++;const box=document.getElementById('hintbox'),b=document.getElementById('hintbtn');if(!box||!cur||!q)return;
 if(hint===1)box.innerHTML=`<div class="box">This is a <b>${cur.name}</b> question. Before you work anything out, say in your own words what it asks for, and underline the key words and numbers.</div>`;
 else if(hint===2){const st=(!q.choices&&q.steps&&q.steps.length>1)?`Here is how I would start: ${q.steps[0]}`:`Cross out any option that clearly does not fit. Which ones are left?`;box.innerHTML+=`<div class="box">${st}</div>`;if(b)b.textContent='Show me the full method'}
 else{box.innerHTML+=`<div class="box"><b>Here is the full method.</b></div>`+workedSteps(q)+`<p>Answer: <b>${q.choices?q.choices[+q.a]:q.a}</b></p><p class="mute">Since I showed you, this one will not count. Read it through, then try a fresh one and it will count.</p><button class="btn gold" style="min-height:44px" onclick="newQ()">Try a fresh one</button>`;const f=document.querySelector('form.answer');if(f)f.style.display='none';if(b)b.remove()}};
// ---- practice screen hook ----
const _nq=window.newQ;window.newQ=newQ=function(){_nq();hint=0;if(!cur||!document.getElementById('qc'))return;const qc=document.getElementById('qc'),p=prog(cur.id);
 qc.insertAdjacentHTML('afterbegin',tutorHTML(cur,!p.n&&!store.get('seenLearn',{})[cur.id]));if(!p.n)seenLearn(cur.id);
 const f=qc.querySelector('form.answer');if(f)f.insertAdjacentHTML('afterend','<div id="hintbox" aria-live="polite"></div><button type="button" class="btn ghost" id="hintbtn" style="min-height:44px;margin-top:8px" onclick="hintMe()">Need a hint?</button>');
 qc.insertAdjacentHTML('beforeend',`<p class="mute" style="font-size:12px">Syllabus strand: ${cur.strand||cur.topic}</p>`)};
// ---- warm tutor voice ----
const WIN=['Lovely, that is exactly how I would do it.','Yes! You are getting the hang of this.','Spot on. See? You can do it.','That is right, and I like how you got there.','Great work. Keep that thinking going.'];
const BACK=['Good try. Let us look at it together, step by step.','Not quite, and that is fine. This is how we find what to fix.','Close. Mistakes are useful, so let us see what happened.','Thanks for trying. Watch the method with me.'];
let wi=0;const _sub=window.submitA;window.submitA=submitA=function(e){const before=prog(cur.id).n;_sub(e);const p=prog(cur.id);if(p.n===before)return;
 const h=document.querySelector('#fb .fb .head');if(!h)return;const ok=p.r[p.r.length-1]===1,ic=h.querySelector('.ic'),pl=h.querySelector('.plus');
 const sp=ok&&p.r.slice(-3).join('')==='111'?'Three in a row! That is real progress.':(ok?WIN[wi++%WIN.length]:BACK[wi++%BACK.length]);
 h.innerHTML='';if(ic)h.appendChild(ic);h.append(' '+sp+' ');if(pl)h.appendChild(pl)};
// ---- this week's lessons ----
const DAYS=['Now','Next','Then','Then','Later','Later'];
function planItems(){const out=[],seen=new Set(),add=(s,why)=>{if(s&&!seen.has(s.id)&&out.length<6){seen.add(s.id);out.push({s,why})}};
 try{due&&0}catch(e){}
 (window.dueSkills||(()=>[]))().slice(0,2).forEach(s=>add(s,prog(s.id).refresh?'Refresh: a recap question slipped, so this comes back sooner.':'Recap: you mastered this a while ago. Three quick questions keep it.'));
 S.filter(s=>{const p=prog(s.id);return p.n>=3&&p.s<70}).sort((a,b)=>prog(a.id).s-prog(b.id).s||hiWeight(b)-hiWeight(a)).slice(0,3).forEach(s=>add(s,'This one is slipping. Start with the tutor explanation, then practise.'));
 S.filter(s=>P['diag_'+s.id]===false&&prog(s.id).s<80).slice(0,2).forEach(s=>add(s,'From your first session: a gap to close.'));
 const n=nextUp();if(n&&byId[n.id])add(byId[n.id],n.why||'Next skill for you.');
 const lv=store.get('lvl','P5'),sj=store.get('subj','Maths');S.filter(s=>s.lvl===lv&&grp(s)===sj&&!prog(s.id).n).sort((a,b)=>hiWeight(b)-hiWeight(a)).slice(0,3).forEach(s=>add(s,'New skill at your level'+(hiWeight(s)>1?', and it carries a lot of marks in the exam.':'.')));
 return out}
function planHTML(){const it=planItems(),ex=store.get('exam',''),dl=ex?Math.ceil((new Date(ex)-Date.now())/864e5):null;
 let h=`<div class="card" id="weekplan" style="border:2px solid #7BD974"><b>Your plan</b><p class="mute">A short plan from your tutor, worked out from your recent answers. Do them in order, a few questions each. ${dl!==null&&dl>=0?`Your exam is in ${dl} day${dl==1?'':'s'}, so I have put a timed set in too.`:'Add your next exam date and I will plan around it.'}</p>`;
 if(!it.length)h+=`<p class="mute">Start with the first session below so I can plan for you.</p>`;
 it.forEach((x,i)=>{h+=`<div class="skill" onclick="practise('${x.s.id}')"><span class="code">${DAYS[i]}</span><span class="sname">${x.s.name}<br><span class="mute" style="font-size:12px">${x.why}</span></span></div>`});
 if(dl!==null&&dl>=0&&dl<=28)h+=`<div class="skill" onclick="startMixed()"><span class="code">${DAYS[Math.min(it.length,5)]}</span><span class="sname">Timed mixed set<br><span class="mute" style="font-size:12px">Practise like the real paper.</span></span></div>`;
 return h+`<label class="mute" style="font-size:13px;display:block;margin-top:8px">Next exam date (optional) <input type="date" id="examd" value="${ex}" style="min-height:44px;font:inherit" onchange="store.set('exam',this.value);render()"></label></div>`}
// ---- first session: place the student, explain gaps to the parent ----
function levelsFor(sj){const L=['P1','P2','P3','P4','P5','P6','S1','S2','S3','S4','JC'];return L.filter(l=>S.some(s=>grp(s)===sj&&s.lvl===l))}
G.diag=diag=function(){const sj=store.get('subj','Maths'),lv=store.get('lvl','P5');
 app.innerHTML=`<h1>First Session</h1><p class="mute">About 10 minutes, no hints and nothing graded. I will find where to start and explain it in plain words, so a parent can read it too.</p><div class="card"><b>Subject</b><div class="row">${['English','Maths','Science','Humanities'].map(x=>`<button class="btn ${x===sj?'gold':'ghost'}" style="min-height:44px" onclick="store.set('subj','${x}');setSubj&&setSubj('${x}');diag()">${x}</button>`).join('')}</div><b>Level</b><div class="row">${levelsFor(sj).map(l=>`<button class="btn ${l===lv?'gold':'ghost'}" style="min-height:44px" onclick="store.set('lvl','${l}');diag()">${lvName(l)}</button>`).join('')}</div><div class="row"><button class="btn gold" style="min-height:44px" onclick="startFirst()">Start first session</button></div></div>`};
G.startFirst=function(){const sj=store.get('subj','Maths'),lv=store.get('lvl','P5');const L=S.filter(s=>grp(s)===sj&&s.lvl===lv&&!s.fr);if(!L.length){app.innerHTML='<div class="card">No skills here yet. Pick another level.</div>';return}
 const by={};L.forEach(s=>(by[s.topic]=by[s.topic]||[]).push(s));const pick=[];let k=0;const ts=Object.keys(by).sort(()=>Math.random()-.5);while(pick.length<10&&k<20){ts.forEach(t=>{const a=by[t];if(pick.length<10&&a[k])pick.push(a[k])});k++}
 runSet(pick,'first')};
G.firstReport=function(m){const by={};m.res.forEach(r=>{const t=r.s.strand||r.s.topic;(by[t]=by[t]||[]).push(r)});const strong=[],weak=[];Object.entries(by).forEach(([t,a])=>{(a.every(x=>x.ok)?strong:weak).push(t)});
 m.res.forEach(r=>{if(!r.ok)P['diag_'+r.s.id]=false;else delete P['diag_'+r.s.id]});store.set('prog',P);
 const sj=store.get('subj','Maths'),lv=lvName(store.get('lvl','P5')),n=m.res.length,okn=m.ok;const miss=m.res.filter(r=>!r.ok).map(r=>r.s);
 const plain=`${lv} ${sj} first session: ${okn} of ${n} correct. ${strong.length?`Comfortable with: ${strong.join('; ')}. `:''}${weak.length?`Possible gaps (one question each, so we will double-check these first): ${weak.join('; ')}. `:''}${miss.length?`We will start with: ${miss.slice(0,3).map(s=>s.name).join('; ')}.`:'No gaps showed up in this short check, so we will move on to the Stretch tier and the next level.'} This is a short check of ${n} questions, so it is a starting guide, not a final level.`;
 store.set('placed',{when:Date.now(),text:plain});
 app.innerHTML=`<h1>Your First Session</h1><div class="card"><b>${okn} of ${n} correct</b><p>${okn>=Math.ceil(n*.8)?'You know this level well. Nicely done. Next, try the Stretch tier on a skill, or move up a level.':okn>=Math.ceil(n*.5)?'A solid start. You already know a good part of it, and there are a few gaps we can close.':'Thank you for trying all of them. A few gaps showed up, and that is exactly what this was for. We will rebuild from the basics.'}</p></div><div class="card"><b>For a parent, in plain words</b><p>${plain}</p><div class="row"><a class="btn ghost" style="min-height:44px;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(plain)}">Share on WhatsApp</a></div></div>${missReview(m)}${miss.length?`<h2>Where We Start</h2><div class="card" style="padding:6px">${miss.slice(0,5).map(s=>`<div class="skill" onclick="practise('${s.id}')"><span class="code">${lvName(s.lvl)}</span><span class="sname">${s.name}</span></div>`).join('')}</div>`:''}<div class="row"><button class="btn gold" onclick="go('home')">See your plan</button></div>`};
// ---- home: weekly plan and first-session card ----
const _r=window.render;window.render=render=function(){_r();if(!['home','skills'].includes(view))return;let h=planHTML();
 if(!store.get('placed',null)&&!Object.keys(P).some(k=>k.startsWith('diag_')))h=`<div class="card" style="border:2px solid #A666D8"><b>New here? Start with a first session.</b><p class="mute">Ten questions, no hints, nothing graded. I will find your starting point and explain it to a parent in plain words.</p><button class="btn gold" style="min-height:44px" onclick="go('diag')">Start first session</button></div>`+h;
 else{const pl=store.get('placed',null);if(pl)h=`<div class="card"><b>Your starting point</b><p class="mute">${pl.text}</p></div>`+h}
 app.insertAdjacentHTML('afterbegin',h)};
if(typeof render==='function')render();
})(window);
