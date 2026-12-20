// TH.E Anywhere: Subject (English / Maths / Science / Humanities) and Level (P1–S4) pages.
// Live skills are tappable; skills in curriculum/tree.json without a generator yet show greyed out as "Coming soon",
// so parents see the full P1–Sec 4 map. The diagnostic follows the chosen subject and level.
// Loads last (after features.js and explainer.js). Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
const SUBJS=[['English','#FFD040'],['Maths','#5E96E3'],['Science','#7BD974'],['Humanities','#D94EAD']];
const LEVELS=['P1','P2','P3','P4','P5','P6','S1','S2','S3','S4','JC'];
const TREE_SUBJ={MA:'Maths',SC:'Science',EN:'English',SS:'Humanities',HI:'Humanities',GE:'Humanities',LIT:'Humanities'};// POA is not a humanities subject: left out
const TREE_NAME={SS:'Social Studies',HI:'History',GE:'Geography',LIT:'Literature'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
let TREE=[];
fetch('curriculum/tree.json').then(r=>r.json()).then(t=>{TREE=t.skills.filter(x=>TREE_SUBJ[x.subject]&&!x.generator&&!x.live&&!x.hasPractice&&!byId[x.id]);if(view==='home'||view==='skills')render()}).catch(()=>{});
const grp=s=>subjGroup(s);
const topicOf=s=>grp(s)==='Humanities'?`${s.subj} · ${s.topic}`:(grp(s)==='Science'&&['Physics','Chemistry','Biology'].includes(s.subj))?`${s.subj} · ${s.topic}`:s.track?`Additional Maths · ${s.topic}`:s.topic;
const sj=()=>store.get('subj','Maths'),lv=()=>store.get('lvl','P5');
G.setSubj=x=>{store.set('subj',x);const L=S.filter(s=>grp(s)===x);if(!L.some(s=>s.lvl===lv())){const first=LEVELS.find(l=>L.some(s=>s.lvl===l));if(first)store.set('lvl',first)}render()};
G.setLv=l=>{store.set('lvl',l);render()};
function home(){const sub=sj(),lvl=lv();const live=S.filter(s=>grp(s)===sub),soonAll=[]/* unbuilt skills are not listed: every row a learner sees opens real practice */;
 if(!live.some(s=>s.lvl===lvl)){const f=LEVELS.find(l=>live.some(s=>s.lvl===l));if(f){store.set('lvl',f);return home()}}
 const L=live.filter(s=>s.lvl===lvl),soon=soonAll.filter(x=>x.level===lvl);
 let h=`<section class="skl-band"><div><h1>Practise What Your Exam Really Asks</h1><p>Short, syllabus-matched practice for Singapore students, P1 to JC. Pick a subject and a level, then work on one skill at a time.</p></div><figure class="scene" style="--ar:1000/350"><img src="img/hero.webp" alt="A wide desk scene: a child's hand writing a maths sum on squared paper beside a calculator, eraser and geometry set" width="1000" height="350" fetchpriority="high"></figure></section><div class="subj-tabs" role="tablist">${SUBJS.map(([n,c])=>`<button class="btn ${n===sub?'on':'ghost'}" role="tab" aria-selected="${n===sub}" onclick="setSubj('${n}')"><i style="background:${c}"></i>${n}</button>`).join('')}</div>
 <div class="home-lv">${LEVELS.map(l=>{const n=live.filter(s=>s.lvl===l).length,m=soonAll.filter(x=>x.level===l).length;if(!n)return '';return `<button class="btn ${l===lvl?'gold':'ghost'}" onclick="setLv('${l}')">${l} <span style="font-size:13px;opacity:.85">${n}</span></button>`}).join('')}</div>
 <h2 class="lvl-h">${lvl} ${sub}</h2><p class="mute">${L.length} skills live${soon.length?` · ${soon.length} coming soon`:''} · following the published Singapore syllabuses. 80 = proficient · 100 = mastered (earned over time: steady 80%+ accuracy across at least 2 days).</p>${homework()}`;
 const topics=[...new Set(L.map(topicOf).concat(soon.map(x=>(TREE_NAME[x.subject]?TREE_NAME[x.subject]+' · ':'')+x.strand)))];
 const cols=['#5E96E3','#FF9C4C','#7BD974','#D94EAD','#3ECECE','#A666D8','#FFD040','#D94EAD'];
 h+=`<div class="strands">`;
 topics.forEach((t,ti)=>{const ch=ti<26?String.fromCharCode(65+ti):'Z'+(ti-25);const nSk=L.filter(s=>topicOf(s)===t).length;h+=`<details class="card topic"${ti===0?' open':''}><summary><h3><i style="background:${cols[ti%8]}"></i>${ch}. ${esc(t)}</h3><span class="n">${nSk} skill${nSk===1?"":"s"}</span></summary><div class="skills">`;let i=0;
  L.filter(s=>topicOf(s)===t).forEach(s=>{const p=prog(s.id);h+=`<div class="skill" style="padding:6px 8px" onclick="practise('${s.id}')"><span class="code">${ch}.${++i}</span><span class="sname">${esc(s.name)}</span>${p.s>=100?'<span class="medal" title="Mastered"><svg viewBox="0 0 24 24" width="18" height="18" aria-label="Mastered" role="img"><path d="M12 2l8.5 5v10L12 22 3.5 17V7z" fill="#FFD040" stroke="#191A18" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 12.2l2.8 2.8L16 9.6" fill="none" stroke="#191A18" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>':''}${p.n?`<span class="pill ${p.s>=100?'m':p.s>=80?'p':''}">${p.s}</span>`:''}</div>`});
  soon.filter(x=>(TREE_NAME[x.subject]?TREE_NAME[x.subject]+' · ':'')+x.strand===t).forEach(x=>{h+=`<div class="skill soon" aria-disabled="true" style="padding:6px 8px"><span class="code">${ch}.${++i}</span><span class="sname">${esc(x.title)}${x.track?' <span class="mute">(A-Math)</span>':''}</span><span class="soonp">Coming soon</span></div>`});h+=`</div></details>`});
 h+=`</div>`;if(!L.length&&!soon.length)h+=`<div class="card">${lvl} ${sub} is not available at this level yet. Pick another level.</div>`;
 h+=`<h2>In the Works: Beyond Exams</h2><figure class="scene soon" style="--ar:1000/625"><img src="img/coming-soon.webp" alt="Four small flat tiles from above: a laptop, a notebook, a calculator and a plant" width="1000" height="625" loading="lazy" decoding="async"></figure><div class="beyond">${[['Coding','Build games and apps step by step'],['AI','AI Starter Academy','https://claude.ai/artifact/GdJJ8hPAxwFVbdcCwCAQsx'],['Business','Money, ideas and starting small'],['Adult learning','Skills for parents and grown-ups']].map(([n,d,u])=>u?`<a class="card soonc" href="${u}" target="_blank" rel="noopener"><b>${n}</b><span class="mute">${d} ↗</span><span class="soonp" style="background:color-mix(in srgb,#7BD974 28%,#fff)">Free now</span></a>`:`<div class="card soonc" aria-disabled="true"><b>${n}</b><span class="mute">${d}</span><span class="soonp">Coming soon</span></div>`).join('')}</div>`;app.innerHTML=h}
// ---------- diagnostic for the chosen subject + level ----------
const diagSet=()=>{const sub=sj(),l=lv();let L=S.filter(s=>grp(s)===sub&&s.lvl===l);if(!L.length){L=S.filter(s=>grp(s)==='Maths'&&s.lvl==='P5');return{L,lab:'P5 Maths'}}return{L,lab:`${l} ${sub}`}};
G.diag=diag=function(){const {L,lab}=diagSet();app.innerHTML=`<h1>${lab} Diagnostic</h1><p class="mute">About 10 minutes, ${L.length} skills. When a skill is shaky, it checks the skills underneath to find where to start. Fixed questions, no hints. Change the subject or level on the Learning page.</p><div class="card"><button class="btn gold" onclick="startDiag()">Start diagnostic</button></div>`};
G.startDiag=startDiag=function(){const {L,lab}=diagSet();store.set('diaglbl',lab);D={queue:L.map(s=>s.id),res:{},i:0,cur:null,right:0,asked:0};nextDiag()};
// ---------- tutor page: skills grouped by subject ----------
const tutor0=tutor;G.tutor=tutor=function(){tutor0();const box=[...app.querySelectorAll('.card')].find(c=>c.querySelector('input[type=checkbox]'));if(!box)return;
 const LV=['P1','P2','P3','P4','P5','P6','S1','S2','S3','S4','JC'],lvName=l=>/^S\d/.test(l)?l.replace('S','Sec '):l;
 box.style.padding='14px';box.classList.add('picker');
 box.innerHTML=`<div class="pk-bar"><input type="search" id="pks" placeholder="Search skills, e.g. fractions, angles, tenses" aria-label="Search skills"><span class="pill m" id="pkn">0 picked</span></div><div class="pk-lv" id="pkl">${['All',...LV].map((l,i)=>`<button type="button" class="chip${i?'':' on'}" data-l="${l}">${l==='All'?'All levels':lvName(l)}</button>`).join('')}</div><div id="pkg">${SUBJS.map(([n])=>{const L=S.filter(s=>grp(s)===n);return L.length?`<details class="pk-g" data-n="${n}"${n===sj()?' open':''}><summary>${n} <span class="mute">(<b class="pk-c">${L.length}</b>)</span></summary>${LV.filter(l=>L.some(s=>s.lvl===l)).map(l=>`<div class="pk-s" data-l="${l}"><div class="pk-h">${lvName(l)}</div>${L.filter(s=>s.lvl===l).map(s=>`<label class="skill" data-t="${esc((s.id+' '+s.name+' '+(s.topic||'')+' '+(s.strand||'')).toLowerCase())}"><input type="checkbox" value="${s.id}"> <span class="code">${s.id}</span><span class="sname">${esc(s.name)}</span></label>`).join('')}</div>`).join('')}</details>`:''}).join('')}</div><p class="empty" id="pke" hidden style="margin:10px 0 0">No skills match. Try a shorter word or choose All levels.</p>`;
 let lvl='All';const apply=()=>{const t=pks.value.trim().toLowerCase();let any=0;
  box.querySelectorAll('.pk-g').forEach(g=>{let c=0;g.querySelectorAll('.pk-s').forEach(sec=>{let k=0;sec.querySelectorAll('label.skill').forEach(l=>{const ok=(!t||l.dataset.t.includes(t))&&(lvl==='All'||sec.dataset.l===lvl);l.hidden=!ok;if(ok)k++});sec.hidden=!k;c+=k});g.querySelector('.pk-c').textContent=c;g.hidden=!c;if(t&&c)g.open=true;any+=c});pke.hidden=!!any};
 const cnt=()=>{pkn.textContent=box.querySelectorAll('input:checked').length+' picked'};
 pks.oninput=apply;pkl.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;lvl=b.dataset.l;pkl.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));apply()};box.onchange=cnt;cnt()};
const V0=G.render;G.render=render=function(){if(view==='home'||view==='skills')return home();V0()};
if(view==='home'||view==='skills')render();
// ---------- show school levels as "Sec 1" etc. (internal ids keep S1..S4) ----------
const RX=/(?<![-\w])S([1-4])(?![-\w])/g;
function relabel(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const hit=[];let n;while(n=w.nextNode()){if(!RX.test(n.nodeValue)){RX.lastIndex=0;continue}RX.lastIndex=0;if(n.parentElement&&n.parentElement.closest('.q,svg,.vizbox,.choices,.pcard,script,style,input,textarea'))continue;hit.push(n)}hit.forEach(t=>{t.nodeValue=t.nodeValue.replace(RX,'Sec $1')})}
const appEl=document.getElementById('app');if(appEl){new MutationObserver(()=>relabel(appEl)).observe(appEl,{childList:true,subtree:true});relabel(appEl)}
})(window);
