// TH.E Anywhere: features layer (loaded after the main script)
(function(){
const LEVELS=['P1','P2','P3','P4','P5','P6'];
const NAV=[['home','Learning'],['wall','Recommendations'],['diag','Diagnostic'],['awards','Awards'],['parent','Analytics'],['tutor','Tutor'],['plans','Membership']];
// rebuild header nav
const nav=document.querySelector('header nav');
nav.innerHTML=NAV.map(([v,l])=>`<button data-v="${v}">${l}</button>`).join('')+`<input id="srch" type="search" placeholder="Search skills" aria-label="Search skills">`;
nav.querySelectorAll('button').forEach(b=>b.onclick=()=>go(b.dataset.v));
const srch=document.getElementById('srch');srch.oninput=()=>{view='search';render()};
window.go=function(v){view=v;nav.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.v===v));render();scrollTo(0,0)};

// ---------- free limit: 10 new questions a day (recap, refresh and base-skill checks are exempt) ----------
const today=()=>new Date().toISOString().slice(0,10);
window.member=()=>store.get('member',false);
function usedToday(){const u=store.get('used',{});return u[today()]||0}
function useOne(){const u=store.get('used',{});u[today()]=(u[today()]||0)+1;store.set('used',u)}
const exempt=()=>{try{const p=prog(cur.id);return !!(PROBE&&PROBE.pre===cur.id)||(p.mAt&&!p.lost&&p.nd&&Date.now()>=p.nd)||!!p.refresh}catch(e){return false}};
const _newQ=newQ;window.newQ=function(){if(!member()&&usedToday()>=10&&!exempt()){app.innerHTML=`<div class="card" style="text-align:center;padding:30px"><h2>You've Used Today's 10 Free Questions</h2><p class="mute">Come back tomorrow, or become a member for unlimited practice, the parent dashboard and certificates.</p><button class="btn gold" onclick="go('plans')">See membership</button> <button class="btn ghost" onclick="go('home')">Back to skills</button></div>`;return}_newQ()};
newQ=window.newQ;
// used and logged once per recorded answer (settle() in index.html calls this, including after an open-ended self-mark)
window.afterRecord=function(){useOne();logQ();awardCheck()};

// ---------- question log for analytics ----------
function logQ(){const L=store.get('log',[]);const p=prog(cur.id);L.push({t:Date.now(),id:cur.id,s:p.s,ok:p.streak>0});if(L.length>2000)L.splice(0,L.length-2000);store.set('log',L)}

// ---------- tiers: Warm-up, Core, Stretch, Challenge change the questions themselves (see fixes.js); choosing one never changes your score ----------
// ---------- Learn this skill: CPA progression + step-by-step worked example, each step with its own picture ----------
window.learn=function(id){const s=byId[id],e=s.gen();let i=0;const conc=(window.CONC&&CONC(id,e.m,e))||e.pic||'';const last=e.steps[e.steps.length-1];
 app.innerHTML=`<div class="crumb"><button class="btn ghost" style="min-height:44px;padding:0 16px" onclick="practise('${id}')">← Back to practice</button><span class="lv">${s.lvl}</span>${s.topic}</div>
 <section class="qcard" style="margin-top:12px"><div class="skname">Learn: ${s.name}</div><p class="mute">See it, draw it, then write it: concrete → pictorial → abstract.</p>
 <div class="cpa"><div class="c"><span class="k">1 · Concrete</span><span class="mute">Real objects you can count or move</span>${conc}</div><div class="p"><span class="k">2 · Pictorial</span><span class="mute">The model for this question</span>${e.pic||e.choices&&e.choices[+e.a]||''}</div><div class="a"><span class="k">3 · Abstract</span><span class="mute">The number sentence</span><div class="abs">${last}</div></div></div>
 <h3>Worked Example</h3><div class="q">${e.q}</div>${e.pic?`<div class="vizbox">${e.pic}</div>`:''}${e.choices?`<div class="choices">${e.choices.map(h=>`<div class="choice" style="cursor:default">${h}</div>`).join('')}</div>`:''}
 <ol class="stepl" id="ls"></ol><div class="row"><button class="btn learn" id="nx">Show step 1 of ${e.steps.length}</button></div></section>`;
 const ls=document.getElementById('ls'),nx=document.getElementById('nx');nx.onclick=()=>{if(i<e.steps.length){const v=e.viz?e.viz(i+1):'';ls.insertAdjacentHTML('beforeend',`<li><div class="txt">${e.steps[i]}</div>${v?`<div class="vizbox" style="margin:8px 0 0">${v}</div>`:''}</li>`);i++;nx.textContent=i<e.steps.length?`Show step ${i+1} of ${e.steps.length}`:'Practise now →';ls.lastElementChild.scrollIntoView({behavior:'smooth',block:'nearest'})}else practise(id)}};
// add Jump a level to the practice rail
const _prac=newQ;newQ=window.newQ=function(){_prac();const side=document.querySelector('.side');if(!side||!cur)return;
 if(q.fixed){side.insertAdjacentHTML('beforeend',`<div class="stat s4"><div class="lab">One level</div><div class="sub">This skill has a single level of question.</div></div>`);return}
 const tn=window.tierName?tierName(q.tier||2):'Core',lock=window.tierChosen&&tierChosen(cur.id);
 side.insertAdjacentHTML('beforeend',`<div class="stat s4"><div class="lab">Question tier: ${tn}</div><div class="jumpbar"><button aria-label="Easier tier" onclick="setTier('${cur.id}',-1)">«</button><span class="mute">${lock?'You chose this':'Picked for you'}</span><button aria-label="Harder tier" onclick="setTier('${cur.id}',1)">»</button></div><div class="sub">Easier or harder questions. Your score is not changed by choosing.</div></div>`)};

// ---------- home: levels and skills ----------
let lv=store.get('lvl','P5');
function home(){const counts=LEVELS.map(l=>[l,S.filter(s=>s.lvl===l).length]);const L=S.filter(s=>s.lvl===lv);
 let h=`<div class="home-lv">${counts.map(([l,n])=>`<button class="btn ${l===lv?'gold':'ghost'}" onclick="setLv('${l}')">${l} <span style="font-size:12px;opacity:.7">${n}</span></button>`).join('')}</div>
 <h1>${lv} Maths</h1><p class="mute">${L.length} skills on the Singapore MOE syllabus. 80 = proficient · 100 = mastered. Mastery is earned over time: steady 80%+ accuracy on Core-or-harder questions, across at least 2 days.</p>${homework()}`;
 const fz=L.find(s=>/facts/i.test(s.name));
 const topics=[...new Set(L.map(s=>s.topic))];
 h+=`<div style="columns:2 300px;column-gap:16px">`;
 topics.forEach((t,ti)=>{h+=`<div class="card topic" style="break-inside:avoid;padding:12px"><h3 style="margin:2px 0 6px;padding-bottom:6px;border-bottom:1px solid var(--rule)"><i style="background:${['#5E96E3','#FF9C4C','#7BD974','#D94EAD','#3ECECE','#A666D8','#FFD040','#D94EAD'][ti%8]}"></i>${String.fromCharCode(65+ti)}. ${t}</h3>`;
  L.filter(s=>s.topic===t).forEach((s,i)=>{const p=prog(s.id);h+=`<div class="skill" style="padding:6px 8px" onclick="practise('${s.id}')"><span class="code">${String.fromCharCode(65+ti)}.${i+1}</span><span class="sname">${s.name}</span>${p.s>=100?'<span title="Mastered">🏅</span>':''}${p.n?`<span class="pill ${p.s>=100?'m':p.s>=80?'p':''}">${p.s}</span>`:''}</div>`});h+=`</div>`});
 h+=`</div>`;if(!L.length)h+=`<div class="card">${lv} skills are being added.</div>`;app.innerHTML=h}
window.setLv=l=>{lv=l;store.set('lvl',l);render()};

// ---------- recommendations wall ----------
function wall(){const rec=[];const n=nextUp();if(n)rec.push([n,n.why]);
 S.forEach(s=>{const p=prog(s.id);if(p.n&&p.s<80&&!rec.find(r=>r[0].id===s.id))rec.push([s,'Keep going: you are '+(80-p.s)+' points from proficient.'])});
 S.filter(s=>s.lvl===lv&&!prog(s.id).n&&s.pre.every(q=>prog(q).s>=80||!S.find(x=>x.id===q)?.lvl.localeCompare(lv)<0)).slice(0,8).forEach(s=>{if(!rec.find(r=>r[0].id===s.id))rec.push([s,'Ready to learn next.'])});
 S.filter(s=>prog(s.id).s>=80&&prog(s.id).s<100).slice(0,4).forEach(s=>rec.push([s,'Push for mastery: you are proficient.']));
 const cols=['#5E96E3','#D94EAD','#7BD974','#FF9C4C','#A666D8','#3ECECE'];
 app.innerHTML=`<h1>Recommendations</h1><p class="mute">Picked from your diagnostic and practice. Tap any tile.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px">${rec.slice(0,12).map(([s,w],i)=>`<div class="card" style="cursor:pointer;border-top:3px solid #191A18;margin:0" onclick="practise('${s.id}')"><div class="mute">${s.lvl} · ${s.topic}</div><b>${s.name}</b><p class="mute" style="font-size:13px">${w}</p></div>`).join('')||'<div class="card">Take the diagnostic to get recommendations.</div>'}</div>`}

// ---------- awards board: prizes for correct answers, not for answering fast ----------
const HB=c=>`<svg viewBox="0 0 24 24" width="1em" height="1em" role="img" aria-label="Prize"><path d="M12 2l8.5 5v10L12 22 3.5 17V7z" fill="${c}" stroke="#191A18" stroke-width="1.2" stroke-linejoin="round"/><path d="M8 12.2l2.8 2.8L16 9.6" fill="none" stroke="#191A18" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;const PRIZES=['#FFD040','#FF9C4C','#D94EAD','#A666D8','#5E96E3','#3ECECE','#7BD974','#FFD040','#FF9C4C','#D94EAD','#A666D8','#5E96E3','#3ECECE','#7BD974','#FFD040','#FF9C4C'].map(HB);
function stats(){const L=store.get('log',[]);const pr=S.map(s=>prog(s.id));return{q:L.filter(x=>x.ok).length,prof:pr.filter(p=>p.s>=80).length,mast:pr.filter(p=>p.s>=100).length,mins:Math.round(pr.reduce((a,p)=>a+p.ms,0)/60)}}
function earned(){const st=stats();const need=[5,25,50,100,150,200,300,400,500,600,800,1000,1200,1500,2000,2500];return need.map((n,i)=>({p:PRIZES[i],got:st.q>=n,need:n}))}
function awardCheck(){const A=store.get('awards',0),got=earned().filter(x=>x.got).length;if(got>A){store.set('awards',got);setTimeout(()=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card" style="text-align:center;max-width:320px"><div style="font-size:64px">${PRIZES[got-1]}</div><h2>New Award!</h2><p class="mute">You got ${earned()[got-1].need} answers right.</p><button class="btn gold" onclick="this.closest('.modal').remove()">Yay!</button></div>`;document.body.appendChild(m)},300)}}
function awards(){const st=stats();app.innerHTML=`<h1>Awards</h1><p class="mute">Get answers right to uncover prizes. Master skills to earn certificates.</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:520px">${earned().map(a=>`<div class="card" style="margin:0;text-align:center;font-size:40px;${a.got?'':'filter:grayscale(1);opacity:.35'}">${a.got?a.p:'?'}<div class="mute" style="font-size:12px">${a.need} right</div></div>`).join('')}</div>
 <h2>Certificates</h2><div class="card">${S.filter(s=>prog(s.id).s>=100).map(s=>`<div class="skill" onclick="cert('${s.name.replace(/'/g,"\\'")}')">📜 <span class="sname">${s.name}</span><span class="pill m">Mastered</span></div>`).join('')||'<span class="mute">Reach 100 on any skill to earn a certificate.</span>'}</div>
 <p class="mute">${st.q} correct answers · ${st.prof} proficient · ${st.mast} mastered</p>`}

// ---------- analytics (usage, scores, trouble spots, questions log) ----------
function analytics(){parent();const L=store.get('log',[]);if(!L.length)return;const days={};L.forEach(x=>{const d=new Date(x.t).toISOString().slice(5,10);days[d]=(days[d]||0)+1});const dk=Object.keys(days).slice(-14),mx=Math.max(...dk.map(d=>days[d]));
 const bars=`<svg viewBox="0 0 ${dk.length*36+10} 130" style="width:100%;max-width:520px">${dk.map((d,i)=>`<rect x="${10+i*36}" y="${110-days[d]/mx*90}" width="24" height="${days[d]/mx*90}" rx="4" fill="#5E96E3"/><text x="${10+i*36}" y="126" font-size="10">${d}</text><text x="${12+i*36}" y="${104-days[d]/mx*90}" font-size="10">${days[d]}</text>`).join('')}</svg>`;
 const sc=S.map(s=>({s,p:prog(s.id)})).filter(x=>x.p.n).sort((a,b)=>b.p.s-a.p.s);
 app.insertAdjacentHTML('beforeend',`<h2>Usage</h2><div class="card">${bars}<div class="mute">Questions answered per day</div></div><h2>Scores</h2><div class="card" style="padding:6px">${sc.map(x=>`<div class="skill"><span class="code">${x.s.lvl}</span><span class="sname">${x.s.name}<div class="bar" style="margin-top:4px"><i style="width:${x.p.s}%"></i></div></span><span class="pill">${x.p.s}</span><span class="mute" style="font-size:12px;width:90px">${x.p.n} Qs · ${Math.round(x.p.ms/60)} min</span></div>`).join('')}</div>`)}

// ---------- search ----------
function search(){const q=srch.value.trim().toLowerCase();const r=S.filter(s=>(s.name+' '+s.topic+' '+s.lvl).toLowerCase().includes(q));app.innerHTML=`<h1>Search: "${q}"</h1><div class="card" style="padding:6px">${r.map(s=>`<div class="skill" onclick="practise('${s.id}')"><span class="code">${s.lvl}</span><span class="sname">${s.name} <span class="mute">· ${s.topic}</span></span></div>`).join('')||'<span class="mute">No skills found.</span>'}</div>`}

// ---------- membership / pricing ----------
function plans(){const P=[['Free','S$0','10 questions a day per subject, free diagnostic, parent report',''],['One subject (Maths, Science or Humanities)','S$39 / month','Or S$390 a year (2 months free). Unlimited practice, progress page, certificates','stripe_one_month'],['English','S$45 / month','Or S$450 a year (2 months free). Unlimited English practice, progress page, certificates','stripe_english_month'],['Two subjects','S$69 / month','Or S$690 a year (2 months free). Any two subjects you choose','stripe_two_month'],['All subjects','S$89 / month','Or S$890 a year (2 months free). Every subject, everything above','stripe_all_month']];
 const links=store.get('paylinks',{});
 app.innerHTML=`<h1>Membership</h1><p class="mute">Prices in SGD. No GST charged. Billed monthly, cancel any time before your next bill (yearly plan billed once a year).</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">${P.map(([n,pr,d,k],i)=>`<div class="card" style="margin:0;border-top:3px solid ${i==2?'#FFD040':'#191A18'}"><h3 style="margin:0">${n}</h3><div style="font:800 24px 'TH Sans';margin:6px 0">${pr}</div><p class="mute" style="font-size:14px">${d}</p>${k?(window.PAYLINKS&&PAYLINKS[k]?`<a class="btn gold" style="text-decoration:none" href="${PAYLINKS[k]}" target="_blank">Join</a>`:`<a class="btn ghost" style="text-decoration:none" target="_blank" href="mailto:christinefrancessebastian@gmail.com?subject=${encodeURIComponent('Hi Thinking Hack, I want to join TH.E Anywhere '+n+' ('+pr+').')}">Join via WhatsApp</a>`):`<button class="btn ghost" onclick="go('home')">Start free</button>`}</div>`).join('')}</div>`}

window.render=function(){const V={home,wall,diag,awards,parent:analytics,tutor,plans,search,skills:home};(V[view]||home)()};render=window.render;
if(!document.getElementById('fi-style')){const st=document.createElement('style');st.id='fi-style';st.textContent='@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1}}';document.head.appendChild(st)}
if(view==='skills')view='home';go(view);
})();
