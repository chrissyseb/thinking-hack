/* TH.E Anywhere redesign layer: progressive disclosure over the existing engine. Loads last.
   Home = hero + subject cards + one "Up next". Subject -> level -> topic -> skill are separate steps.
   Question = lesson shell (thin progress bar, Check, Help menu, details drawer, bottom feedback sheet).
   Thinking Hack™ · VocaBobby™ · © Christine Sebastian. */
(function(G){
'use strict';
document.body.classList.add('rd');
const RD=G.RD={stage:'home',topic:null,sess:{id:null,n:0},H:null,goal:10};
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const SUBJ={English:['#FFD040','yellow','Grammar, vocabulary and comprehension'],Maths:['#5E96E3','blue','Number, shape, data and problem solving'],Science:['#7BD974','green','Ideas, experiments and clear explanations'],Humanities:['#D94EAD','magenta','History, geography, social studies and literature']};
const lvName=l=>/^S\d/.test(l)?l.replace('S','Sec '):l;
const sj=()=>store.get('subj','Maths'),lv=()=>store.get('lvl','P5');
const HEX='<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#rd-hex"/></svg>';
const hexes=(n,on,c)=>`<span class="rd-dots" style="--c:${c}">${Array.from({length:n},(_,i)=>HEX.replace('<svg','<svg'+(i<on?' class="on"':'')) ).join('')}</span>`;
const STATE=['Not started','Getting started','Building','Strong','Mastered'];
const stateOf=id=>{const p=P[id];if(!p||!p.n)return 0;if(p.s>=100&&p.mAt&&!p.lost)return 4;if(p.s>=80)return 3;if(p.s>=50)return 2;return 1};
const started=()=>Object.keys(P).some(k=>P[k]&&typeof P[k]==='object'&&P[k].n);
const mark=(t,c)=>`<span class="rd-mark ${c||''}">${esc(t)}</span>`;
const H1=(inner)=>`<h1 role="heading" aria-level="1">${inner}</h1>`;

/* ---------- sprite, header, footer (once) ---------- */
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="rd-hex" viewBox="0 0 24 24"><path d="M12 2.4l8.4 4.8v9.6L12 21.6l-8.4-4.8V7.2z"/></symbol></svg>');
function buildHeader(){
 const h=$('header');if(!h||h.dataset.rd)return;h.dataset.rd=1;h.classList.add('rd-head');
 const nav=$('nav',h),logo=$('a.logo',h);
 const rel=(sel)=>$(sel,nav);
 const btn={};$$('button[data-v]',nav).forEach(b=>btn[b.dataset.v]=b);
 if(btn.parent)btn.parent.textContent='For parents';
 if(btn.wall)btn.wall.textContent='Recommended';
 if(btn.diag)btn.diag.textContent='First session';
 if(btn.class)btn.class.textContent='Classes';
 if(btn.tutor)btn.tutor.textContent='For tutors';
 if(btn.plans)btn.plans.textContent='Plans';
 const det=$('details.more',nav),list=$('.morelist',det);
 // main: Learn, Progress, For parents ; More: Recommended, First session, Classes, For tutors, Plans, Awards, Study packs
 const srch=$('#srch',nav);
 ['home','progress','parent'].forEach(k=>btn[k]&&nav.insertBefore(btn[k],det));
 ['wall','diag','class','tutor','plans','awards'].forEach(k=>btn[k]&&list.insertBefore(btn[k],list.querySelector('a')));
 const sp=list.querySelector('a');if(sp)sp.textContent='Study packs';
 // search into an overlay
 const ov=document.createElement('div');ov.className='rd-search';ov.innerHTML='<label class="sr" for="srch">Search skills</label>';
 if(srch){srch.placeholder='Search skills, e.g. fractions, tenses, forces';ov.appendChild(srch)}
 const inner=document.createElement('div');inner.className='rd-in';
 const brand=document.createElement('a');brand.className='brand';brand.href='https://thinking-hack-education.vercel.app/';brand.setAttribute('aria-label','Thinking Hack Education');brand.innerHTML='<img src="th-edu-lockup.svg" alt="Thinking Hack Education, home" width="158" height="48">';
 const sb=document.createElement('button');sb.type='button';sb.className='rd-icon';sb.setAttribute('aria-label','Search skills');sb.setAttribute('aria-expanded','false');sb.innerHTML='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
 const bg=document.createElement('button');bg.type='button';bg.className='rd-icon rd-burger';bg.setAttribute('aria-label','Menu');bg.setAttribute('aria-expanded','false');bg.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
 inner.append(brand,nav,sb,bg);h.textContent='';h.append(inner,ov);
 sb.onclick=()=>{const o=h.classList.toggle('rd-s');sb.setAttribute('aria-expanded',o);if(o){h.classList.remove('rd-open');setTimeout(()=>srch&&srch.focus(),30)}};
 bg.onclick=()=>{const o=h.classList.toggle('rd-open');bg.setAttribute('aria-expanded',o);if(o)h.classList.remove('rd-s')};
 nav.addEventListener('click',e=>{if(e.target.closest('[data-v=home]'))RD.stage='home';if(e.target.closest('button[data-v]')){h.classList.remove('rd-open','rd-s');bg.setAttribute('aria-expanded','false')}},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){h.classList.remove('rd-open','rd-s');closeDrawer();}});
 document.addEventListener('click',e=>{if(!e.target.closest('.rd-search,.rd-icon')&&!e.target.closest('#srch'))h.classList.remove('rd-s')});
 // logo links to home view within the app is not wanted: external brand link kept (as before)
}
function buildFooter(){
 const f=$('footer');if(!f||f.dataset.rd)return;f.dataset.rd=1;
 const n=f.querySelector('nav');if(n){const bt=document.createElement('button');bt.type='button';bt.className='rd-flink';bt.textContent='How it works';bt.setAttribute('onclick','RD.how()');n.insertBefore(bt,n.firstChild)}
}
RD.how=function(){
 const why=RD.H&&RD.H.why||'';
 const m=document.createElement('div');m.className='rd-modal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','How it works');
 m.innerHTML=`<div><h2>${mark('How','')} It Works</h2><ol><li>Pick a subject and a level.</li><li>Tap a skill and answer a few short questions.</li><li>Wrong answers show the method, and skills you master come back later for a quick recap.</li></ol><p class="mute">Free: 10 new questions a day. Your progress is saved on this device.</p>${why?`<h3>Why It Works</h3>${why}`:''}<button class="rd-btn block" style="margin-top:16px" type="button">Close</button></div>`;
 m.onclick=e=>{if(e.target===m||e.target.closest('button'))m.remove()};document.body.appendChild(m);m.querySelector('button').focus();
};

/* ---------- harvest the legacy home so no feature is lost ---------- */
function harvest(){
 const o={topics:[],levels:[],hw:'',recap:'',mixed:'',plan:'',why:'',beyond:''};
 $$('details.topic',app).forEach(d=>{const name=$('summary h3',d).textContent.replace(/^\s*[A-Z]\d*\.\s*/,'').trim();
  const ids=$$('.skill[onclick]:not(.soon)',d).map(e=>{const m=/practise\('([^']+)'\)/.exec(e.getAttribute('onclick'));return m&&m[1]}).filter(id=>id&&byId[id]);o.topics.push({name,ids})});
 $$('.home-lv button',app).forEach(b=>{const m=/setLv\('([^']+)'\)/.exec(b.getAttribute('onclick')||'');if(m)o.levels.push(m[1])});
 [...app.children].forEach(c=>{const t=c.textContent.trim();
  if(/^Homework from/.test(t))o.hw=c.outerHTML;
  else if(/^(Needs a refresh|Quick recap)/.test(t))o.recap=c.outerHTML;
  else if(/^Mixed exam-style set/.test(t))o.mixed=c.outerHTML;
  else if(c.id==='weekplan')o.plan=c.outerHTML;
  else if(/^Why this practice works/.test(t)){const u=$('ul',c),p=$('p',c);o.why=(u?u.outerHTML:'')+(p?p.outerHTML:'')}});
 return o;
}
function harvestHome(){const v=view;view='home';try{r0()}finally{view=v}return harvest()}

/* ---------- home / subject / topic ---------- */
function upNext(){try{return nextUp()}catch(e){return null}}
function drawHome(H){
 RD.H=H;const stage=RD.stage;
 if(stage==='subject'||stage==='topic'){
  const topics=H.topics;
  if(stage==='topic'&&!topics.find(t=>t.name===RD.topic))RD.stage='subject';
 }
 app.innerHTML=RD.stage==='home'?homeHTML(H):RD.stage==='subject'?subjectHTML(H):topicHTML(H);
 $$('.rd-info summary',app).forEach(s=>s.setAttribute('aria-label','How levels work'));
 const sel=$('.rd-chip-b[aria-pressed=true]',app);if(sel&&sel.parentElement.scrollWidth>sel.parentElement.clientWidth){const p=sel.parentElement;p.scrollLeft=sel.offsetLeft-p.clientWidth/2+sel.offsetWidth/2}
}
function homeHTML(H){
 const n=S.length,has=started(),nu=has?upNext():null;
 const cta=has&&nu?`<button class="rd-btn" type="button" onclick="practise('${nu.id}')">Continue where you left off</button>`:`<button class="rd-btn" type="button" onclick="go('diag')">Start your first session</button>`;
 let h=`<section class="rd-hero"><div><h1 role="heading" aria-level="1">Practise What Your ${mark('exam')} Really Asks</h1><p>Short, syllabus-matched practice for Singapore students. ${n} skills, P1 to JC.</p><div class="rd-cta">${cta}<a class="rd-textlink" href="#rd-subjects" onclick="document.getElementById('rd-subjects').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return false">or choose a subject</a></div></div><figure><img src="img/hero.webp" alt="A child's hand writing a maths sum on squared paper beside a calculator, eraser and geometry set" width="1000" height="350" fetchpriority="high"></figure></section>`;
 if(H.hw)h+=`<div class="rd-sec rd-hw">${H.hw}</div>`;
 h+=`<section class="rd-sec" id="rd-subjects"><h2>Pick Your Subject</h2><div class="rd-subjects">${Object.entries(SUBJ).map(([k,v])=>`<button type="button" class="rd-subj" style="--c:${v[0]}" onclick="RD.openSubject('${k}')"><i aria-hidden="true"></i><b>${k}</b><span>${v[2]}</span></button>`).join('')}</div></section>`;
 h+='<section class="rd-sec rd-stack">';
 if(has&&nu)h+=`<div class="rd-next"><div><small>Up next</small><b>${esc(nu.name)}</b><p>${esc(nu.why||'')}</p></div><button class="rd-btn" type="button" onclick="practise('${nu.id}')">Continue</button></div>`;
 else h+=`<div class="rd-next"><div><small>Not sure where to start?</small><b>Take a first session</b><p>About ten minutes. No hints, nothing graded.</p></div><button class="rd-btn" type="button" onclick="go('diag')">Start</button></div>`;
 if(H.recap)h+=H.recap;
 h+='</section>';
 return h;
}
RD.openSubject=function(k){RD.stage='subject';RD.topic=null;setSubj(k);scrollTo(0,0)};
RD.openTopic=function(i){const t=RD.H.topics[i];if(!t)return;RD.stage='topic';RD.topic=t.name;render();scrollTo(0,0)};
RD.back=function(){if(RD.stage==='topic'){RD.stage='subject';RD.topic=null}else RD.stage='home';render();scrollTo(0,0)};
function subjectHTML(H){
 const k=sj(),c=SUBJ[k][0],cl=SUBJ[k][1],cur=lv();
 let h=`<button class="rd-back" type="button" onclick="RD.back()">Subjects</button><div class="rd-titlebar">${H1(mark(k,cl))}<details class="rd-info"><summary><span>i</span></summary><p>Each skill climbs four steps: Getting started, Building, Strong, Mastered. Strong means 80 or more. Mastered is earned over time, with steady 80%+ accuracy across at least 2 days.</p></details></div>`;
 h+=`<div class="rd-chips rd-lvl" role="group" aria-label="Level">${H.levels.map(l=>`<button type="button" class="rd-chip-b" aria-pressed="${l===cur}" onclick="RD.level('${l}')">${lvName(l)}</button>`).join('')}</div>`;
 const nu=upNext();
 const all=H.topics.flatMap(t=>t.ids);let pick=null;
 if(nu&&all.includes(nu.id))pick=nu;else{const id=all.find(i=>stateOf(i)<3);if(id)pick={id,name:byId[id].name,why:''}}
 if(pick)h+=`<div class="rd-next" style="margin:0 0 28px"><div><small>${started()?'Up next':'Start here'}</small><b>${esc(pick.name)}</b></div><button class="rd-btn" type="button" onclick="practise('${pick.id}')">Practise</button></div>`;
 if(!H.topics.length)return h+`<div class="rd-empty"><p>${lvName(cur)} ${k} is not here yet. Try another level.</p></div>`;
 h+=`<ul class="rd-rows">${H.topics.map((t,i)=>{const n=t.ids.length,st=t.ids.filter(i=>stateOf(i)>0).length,sum=t.ids.reduce((a,i)=>a+stateOf(i)/4,0);let f=Math.round(5*sum/Math.max(n,1));if(st&&!f)f=1;
  return `<li><button type="button" class="rd-row" onclick="RD.openTopic(${i})"><span class="rd-row-main"><b>${esc(t.name)}</b><small>${n} skill${n===1?'':'s'}${st?` · ${st} started`:''}</small></span>${hexes(5,f,c)}<span class="rd-chev" aria-hidden="true"></span></button></li>`}).join('')}</ul>`;
 return h;
}
RD.level=function(l){RD.stage='subject';RD.topic=null;setLv(l)};
function topicHTML(H){
 const k=sj(),c=SUBJ[k][0],cl=SUBJ[k][1],t=H.topics.find(t=>t.name===RD.topic);
 let h=`<button class="rd-back" type="button" onclick="RD.back()">${k} · ${lvName(lv())}</button>${H1(mark(t.name,cl))}<p class="mute" style="margin:0 0 20px">${t.ids.length} skill${t.ids.length===1?'':'s'}. They are all short, so pick any.</p>`;
 h+=`<ul class="rd-rows">${t.ids.map(id=>{const s=stateOf(id);return `<li><button type="button" class="rd-row" onclick="practise('${id}')"><span class="rd-row-main"><b>${esc(byId[id].name)}</b></span><span class="rd-state">${s?`<em>${STATE[s]}</em>`:''}${hexes(4,s,c)}<span class="sr">${STATE[s]}</span></span><span class="rd-chev" aria-hidden="true"></span></button></li>`}).join('')}</ul>`;
 return h;
}

/* ---------- progress: add the study plan, exam date and mixed set underneath ---------- */
function drawProgress(H){
 const first=app.firstElementChild;
 let add='';
 if(H.plan||H.mixed)add=`<details class="rd-plan"><summary><span>Study ${mark('plan','green')}</span></summary>${H.plan||''}${H.mixed||''}</details>`;
 if(!started())add=`<div class="rd-empty" style="margin:16px 0"><p><b>Nothing here yet.</b> Try your first question and this page starts to fill in.</p><button class="rd-btn" type="button" onclick="go('home')">Pick a subject</button></div>`+add;
 if(add&&first)first.insertAdjacentHTML('afterend',add);
}

/* ---------- first session start screen ---------- */
function drawDiag(){
 const card=$$(':scope > .card',app)[0];if(!card||!$('.row button',card))return;
 const rows=$$('.row',card);if(rows.length<3)return;
 const chips=(row,wrap)=>`<div class="rd-chips${wrap?' wrap':''}" role="group">${$$('button',row).slice().map(b=>{const t=b.textContent.trim(),on=b.classList.contains('gold');return `<button type="button" class="rd-chip-b" aria-pressed="${on}" onclick="${esc(b.getAttribute('onclick'))}">${esc(t)}</button>`}).join('')}</div>`;
 const startOn=$('button',rows[2]).getAttribute('onclick');
 const k=sj();
 app.innerHTML=`<div class="rd-start">${H1(`Find your ${mark('starting point','orange')}`)}<p class="lede">About 10 minutes. No hints, nothing graded.</p><div class="rd-step"><b>1 · Subject</b>${chips(rows[0],1)}</div><div class="rd-step"><b>2 · Level</b>${chips(rows[1])}</div><button class="rd-btn block" type="button" onclick="${esc(startOn)}">Start first session</button></div>`;
}

/* ---------- first-session report ---------- */
function drawReport(){
 const hs=$$(':scope > h1',app);if(!hs.length||!/^Your first session/.test(hs[0].textContent)||app.dataset.rdr)return;
 const kids=[...app.children];
 const cards=kids.filter(c=>c.classList.contains('card'));
 const sum=cards[0],par=cards[1];if(!sum||!par)return;app.dataset.rdr=1;
 const head=$('b',sum).textContent,sent=$('p',sum).textContent,plainEl=$('p',par);
 // split sections
 let miss=[],missH=null,retry=null,where=null,whereH=null,seeRow=null;
 kids.forEach((c,i)=>{if(c.tagName==='H2'&&/Check the ones you missed/.test(c.textContent)){missH=c;let j=i+1;while(kids[j]&&kids[j].tagName!=='H2'&&!(kids[j].classList.contains('row')&&$('[onclick*=retryMissed]',kids[j]))){if(kids[j].classList.contains('card'))miss.push(kids[j]);j++}retry=kids[j]&&kids[j].classList.contains('row')&&$('[onclick*=retryMissed]',kids[j])?kids[j]:null}
  if(c.tagName==='H2'&&/Where we start/.test(c.textContent)){whereH=c;where=kids[i+1]}
  if(c.classList.contains('row')&&$('[onclick*="go(\'home\')"]',c))seeRow=c});
 const ok=head.match(/(\d+) of (\d+)/)||[];const okn=+ok[1]||0,n=+ok[2]||10;
 const plain=plainEl?plainEl.textContent:'';
 const wa=$('a[href*="wa.me"]',par);
 const strongM=plain.match(/Comfortable with: ([^.]*)\./),startM=plain.match(/We will start with: ([^.]*)\./);
 const strongCount=strongM?strongM[1].split(';').length:0;
 const short=(t,k)=>{const a=t.split(';').map(x=>x.trim()).filter(Boolean);return a.length>k?a.slice(0,k).join(', ')+` and ${a.length-k} more`:a.join(', ')};const bullets=[`${okn} of ${n} questions correct.`];if(strongM)bullets.push(`Comfortable with: ${short(strongM[1],2)}.`);if(startM)bullets.push(`Start with: ${short(startM[1],2)}.`);
 const bigLine=startM?`Strong in ${strongCount||'some'} area${strongCount===1?'':'s'}, ready to work on ${startM[1].split(';').length}`:(okn>=Math.ceil(n*.8)?'You know this level well':'A solid start');
 let h=`<div class="rd-report">${H1(`Your ${mark('first session')}`)}<div class="rd-summary"><p class="big">${esc(bigLine)}</p><ul>${bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul><p class="mute" style="margin:0">This is a short check, so it is a starting guide, not a final level.</p></div>`;
 if(where){h+=`<h2>Where We ${mark('start','green')}</h2>${where.outerHTML.replace(/class="card"/,'class="card rd-where"')}`}
 h+=`<div class="row" style="margin:20px 0 0">${wa?`<a class="btn" target="_blank" rel="noopener" style="text-decoration:none" href="${esc(wa.getAttribute('href'))}">Share on WhatsApp</a>`:''}<button class="btn ghost" type="button" onclick="window.print()">Print</button><button class="btn ghost" type="button" onclick="go('home')">See your plan</button></div>`;
 if(miss.length){h+=`<div class="rd-miss"><h2 style="margin-top:0">Questions to Revisit (${miss.length})</h2>${miss.map(c=>{const b=$('b',c)?$('b',c).textContent:'Question';const q=$('.q',c)?$('.q',c).textContent:'';c.querySelectorAll('.explain h3').forEach(x=>x.remove());return `<details><summary>${esc(b)}</summary><div class="inner">${c.innerHTML.replace(/^<b>[^]*?<\/b>/,'')}</div></details>`}).join('')}${retry?retry.outerHTML:''}</div>`}
 h+='</div>';
 app.innerHTML=h;delete app.dataset.rdr;
}

/* ---------- question screen ---------- */
const lvlLabel=p=>!p||!p.n?'Getting started':p.s>=100&&p.mAt&&!p.lost?'Mastered':p.s>=80?'Strong':p.s>=50?'Building':'Getting started';
function closeDrawer(){const d=$('.rd-drawer');if(d&&!d.hidden){d.hidden=true;const c=$('.rd-lvlchip');if(c)c.setAttribute('aria-expanded','false')}}
function chipHTML(){const p=P[cur.id],st=stateOf(cur.id),c=SUBJ[(()=>{try{return subjGroup(cur)}catch(e){return 'Maths'}})()]?.[0]||'#5E96E3';return `<span style="--c:${c}" class="rd-lvlchip-i">${HEX}</span>${lvlLabel(p)}`}
function drawPrac(){
 const prac=$('.prac',app);if(!prac||prac.dataset.rd)return;prac.dataset.rd=1;
 const qc=$('#qc',prac);if(!qc)return;
 if(RD.sess.id!==cur.id)RD.sess={id:cur.id,n:0};
 const crumb=$('.crumb',app),side=$('.side',prac),skname=($('.skname',qc)||{}).textContent||cur.name;
 const topic=cur.topic;
 if(crumb)crumb.remove();
 const top=document.createElement('div');top.className='rd-top';
 top.innerHTML=`<button type="button" class="rd-x" aria-label="Close and go back" onclick="go('home')"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="rd-top-t"><small>${esc(topic||cur.topic||'')}</small><b>${esc(skname)}</b></div><span class="rd-timer" hidden></span><button type="button" class="rd-lvlchip" aria-expanded="false" aria-controls="rd-drawer" aria-label="Skill details">${chipHTML()}</button>`;
 const dr=document.createElement('div');dr.className='rd-drawer';dr.id='rd-drawer';dr.hidden=true;dr.setAttribute('role','dialog');dr.setAttribute('aria-label','Skill details');
 dr.innerHTML='<h3>Skill Details</h3><p class="mute">For parents and tutors.</p>';
 if(side){const l3=$('.stat.s3 .lab',side);if(l3)l3.textContent='Skill level';const sub=$('.stat.s3 .sub',side);if(sub)sub.textContent=lvlLabel(P[cur.id])+' · '+(P[cur.id]?P[cur.id].s:0)+' of 100';const g=$('.gauge',side);if(g)g.setAttribute('aria-label','Skill level '+(P[cur.id]?P[cur.id].s:0)+' of 100');const l4=$('.stat.s4 .sub',side);if(l4)l4.textContent='Make it easier or harder. Your skill level is not changed by choosing.';dr.appendChild(side)}
 const tg=document.createElement('label');tg.innerHTML='<input type="checkbox"> Show timer on screen';dr.appendChild(tg);
 top.appendChild(dr);
 const bar=document.createElement('div');bar.className='rd-bar';bar.setAttribute('role','progressbar');bar.setAttribute('aria-label','Questions this session');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',RD.goal);bar.setAttribute('aria-valuenow',RD.sess.n);
 const pct=Math.min(1,RD.sess.n/RD.goal)*100;bar.innerHTML=`<i style="width:${pct}%"></i><b style="left:${pct}%" class="${pct>=100?'done':''}">${HEX}</b>`;
 prac.before(top,bar);
 const chip=$('.rd-lvlchip',top),timer=$('.rd-timer',top);
 chip.onclick=e=>{e.stopPropagation();dr.hidden=!dr.hidden;chip.setAttribute('aria-expanded',!dr.hidden)};
 dr.onclick=e=>e.stopPropagation();
 document.addEventListener('click',function f(e){if(!document.body.contains(dr)){document.removeEventListener('click',f);return}if(!dr.hidden&&!e.target.closest('.rd-lvlchip'))closeDrawer()});
 const cb=$('input',tg);cb.checked=!!store.get('rd_timer',false);
 const sync=()=>{timer.hidden=!cb.checked;store.set('rd_timer',cb.checked)};cb.onchange=sync;sync();
 const iv=setInterval(()=>{if(!document.body.contains(timer))return clearInterval(iv);const t=$('#tm');if(t)timer.textContent=t.textContent},500);
 // tutor card duplicates "Learn this skill"
 const tut=$('#tut',qc);if(tut)tut.hidden=true;
 // Help menu
 const qtop=$('.qtop',qc);const items=[];
 if(qtop){$$('.btn.learn,.btn.watch',qtop).forEach(b=>{b.textContent=b.textContent.replace(/^[▶◉]\s*/,'');items.push(b)});const sn=$('.skname',qtop);if(sn)sn.remove();$$('.fmt',qtop).forEach(x=>x.remove());}
 const hb=$('#hintbtn',qc);if(hb){hb.classList.remove('ghost');hb.textContent='Hint';items.unshift(hb)}
 let tip='';$$('p.mute',qc).forEach(p=>{if(/^Exam tip/.test(p.textContent.trim())){tip=p.textContent.replace(/^Exam tip:?\s*/,'').trim();p.remove()}else if(/^Syllabus strand/.test(p.textContent.trim()))p.remove()});
 if(items.length){const help=document.createElement('div');help.className='rd-help';help.innerHTML='<button type="button" class="rd-helpbtn" aria-expanded="false">Help</button><div class="rd-menu" hidden></div>';const menu=$('.rd-menu',help);items.forEach(b=>{menu.appendChild(b);b.addEventListener('click',()=>{menu.hidden=true;$('.rd-helpbtn',help).setAttribute('aria-expanded','false')})});
  const hbx=$('#hintbox',qc);if(hbx)hbx.after(help);else qc.appendChild(help);
  $('.rd-helpbtn',help).onclick=()=>{menu.hidden=!menu.hidden;$('.rd-helpbtn',help).setAttribute('aria-expanded',!menu.hidden)}}
 if(qtop&&!qtop.children.length)qtop.remove();
 const hbx=$('#hintbox',qc);if(hbx&&tip){new MutationObserver(()=>{if(hbx.children.length&&!$('.rd-tip',hbx))hbx.insertAdjacentHTML('beforeend',`<p class="rd-tip"><b>Exam tip:</b> ${esc(tip)}</p>`)}).observe(hbx,{childList:true})}
 const qq=$('.q',qc);if(qq&&qq.textContent.trim().length>80)qq.classList.add('rd-long');
 const go_=$('form.answer .btn.go',qc);if(go_&&/^Submit$/i.test(go_.textContent.trim()))go_.textContent='Check';
 // feedback sheet
 const fb=$('#fb',qc);if(fb)new MutationObserver(()=>drawFb(fb,prac,bar,chip)).observe(fb,{childList:true});
}
function drawFb(fb,prac,bar,chip){
 const f=$('.fb',fb);if(!f||f.dataset.rd)return;f.dataset.rd=1;
 const ok=f.classList.contains('ok');RD.sess.n++;
 fb.classList.add('rd-sheet',ok?'rd-ok':'rd-bad');fb.classList.remove(ok?'rd-bad':'rd-ok');
 fb.setAttribute('role','status');
 prac.classList.add('rd-has-fb');
 const pct=Math.min(1,RD.sess.n/RD.goal)*100;const bi=$('i',bar),bb=$('b',bar);bi.style.width=pct+'%';bb.style.left=pct+'%';bb.classList.remove('pop');void bb.offsetWidth;bb.classList.add('pop');if(pct>=100)bb.classList.add('done');bar.setAttribute('aria-valuenow',Math.min(RD.sess.n,RD.goal));
 const p=P[cur.id];chip.innerHTML=chipHTML();const sub=$('.stat.s3 .sub');if(sub)sub.textContent=lvlLabel(p)+' · '+p.s+' of 100';
 const head=$('.head',f);
 if(ok){
  const st=p&&p.streak>=3?`<small>${p.streak} in a row</small>`:'';
  if(head)head.innerHTML=`Correct.${st}`;
  const nx=$('#nx',fb);if(nx)nx.textContent='Next question';
 }else{
  if(head)head.textContent="Not quite, here's the idea.";
  const ex=$('.explain',f);
  if(ex&&!$('.rd-method',f)){
   $$('.stepl li',ex).forEach(li=>{if(/^Check your answer/.test(li.textContent.trim()))li.remove()});
   const vz=$$('.stepl li .vizbox',ex);vz.slice(0,-1).forEach(v=>v.remove());
   const first=$('.stepl li .txt',ex);
   const idea=document.createElement('p');idea.className='rd-idea';idea.textContent=first?first.textContent:'';
   const d=document.createElement('details');d.className='rd-method';d.innerHTML='<summary>See the full method</summary>';
   while(ex.firstChild)d.appendChild(ex.firstChild);
   ex.appendChild(d);ex.insertBefore(idea,d);
  }
 }
 setTimeout(()=>{const n=$('#nx',fb);if(n&&matchMedia('(pointer:fine)').matches)n.focus({preventScroll:true})},80);
}


/* ---------- plans, awards, tutor, sets ---------- */
RD.billing='monthly';
function drawPlans(){
 const pl=$('.plans',app);if(!pl||pl.dataset.rd)return;pl.dataset.rd=1;
 const cards=$$(':scope > .card',pl);if(cards.length<5)return;
 const [free,mm,my,en,bundle,...rest]=cards;
 const tg=document.createElement('div');tg.className='rd-chips wrap';tg.style.margin='4px 0 4px';tg.setAttribute('role','group');tg.setAttribute('aria-label','Maths billing');
 tg.innerHTML='<button type="button" class="rd-chip-b" aria-pressed="true">Maths monthly</button><button type="button" class="rd-chip-b" aria-pressed="false">Maths yearly · best value</button>';
 const apply=()=>{const m=RD.billing==='monthly';mm.hidden=!m;my.hidden=m;(m?mm:my).classList.add('rd-rec');(m?my:mm).classList.remove('rd-rec');$$('button',tg).forEach((b,i)=>b.setAttribute('aria-pressed',String((i===0)===m)))};
 $$('button',tg).forEach((b,i)=>b.onclick=()=>{RD.billing=i?'yearly':'monthly';apply()});
 pl.before(tg);bundle.classList.add('rd-quiet');rest.forEach(c=>c.classList.add('rd-quiet'));apply();
 tg.insertAdjacentHTML('afterend','');
}
function drawAwards(){
 const g=$('div[style*="repeat(4"]',app);if(!g||g.dataset.rd)return;g.dataset.rd=1;g.classList.add('rd-awards');
 let locked=0,first='';
 $$(':scope > .card',g).forEach(c=>{const lab=$('.mute',c);if(/^\?/.test(c.firstChild.textContent.trim())){locked++;if(!first)first=lab?lab.textContent.replace(/ right/,''):'';c.firstChild.replaceWith(document.createRange().createContextualFragment('<svg class="rd-medal" viewBox="0 0 24 24" aria-hidden="true"><use href="#rd-hex"/></svg>'));c.removeAttribute('style');c.classList.add('rd-lock')}else c.classList.add('rd-won')});
 if(locked&&locked===$$(':scope > .card',g).length)g.insertAdjacentHTML('afterend',`<p class="mute" style="margin-top:16px">Your first prize is ${first} correct answers away.</p>`);
}
function drawTutor(){
 $$('.pk-g',app).forEach(d=>{if(!d.dataset.rd){d.dataset.rd=1;d.open=false}});
 const mk=$('button[onclick*="mkLink"]',app);if(mk&&!mk.dataset.rd){mk.dataset.rd=1;mk.classList.add('rd-sticky');
  const upd=()=>{const n=$$('input[type=checkbox]:checked',app).length;mk.textContent=n?`Make homework link · ${n} picked`:'Make homework link'};app.addEventListener('change',upd);upd()}
}
function drawSet(){
 const c=$('.crumb',app),qc=$('.qcard',app);if(!c||!qc||$('.prac',app)||qc.dataset.rd)return;qc.dataset.rd=1;
 const txt=c.textContent,m=txt.match(/(\d+) of (\d+)/),mode=/First session/.test(txt)?'First session':/Retry/.test(txt)?'Retry':'Mixed set';
 const i=m?+m[1]:1,n=m?+m[2]:10,back=$('button',c).getAttribute('onclick'),mxt=$('#mxt',c);
 const top=document.createElement('div');top.className='rd-top';
 top.innerHTML=`<button type="button" class="rd-x" aria-label="Close and go back" onclick="${esc(back)}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button><div class="rd-top-t"><small>${mode}</small><b>Question ${i} of ${n}</b></div>`;
 mxt.className='rd-timer';top.appendChild(mxt);
 const pct=(i-1)/n*100;const bar=document.createElement('div');bar.className='rd-bar';bar.setAttribute('role','progressbar');bar.setAttribute('aria-label','Questions done');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax',n);bar.setAttribute('aria-valuenow',i-1);
 bar.innerHTML=`<i style="width:${pct}%"></i><b style="left:${pct}%">${HEX}</b>`;
 c.replaceWith(top);top.after(bar);
 const go_=$('form.answer .btn.go',qc);if(go_)go_.textContent=i>=n?'Finish':'Next';
 const qq=$('.q',qc);if(qq&&qq.textContent.trim().length>80)qq.classList.add('rd-long');
 const sk=$('.skname',qc);if(sk)sk.className='rd-skn';
 const wrap=document.createElement('div');wrap.className='prac';qc.replaceWith(wrap);wrap.appendChild(qc);wrap.dataset.rd=1;
}

/* ---------- confetti only for a mastery ---------- */
const conf0=G.confetti;G.confetti=function(){};
const cert0=G.cert;if(cert0)G.cert=function(w){try{conf0(document.body)}catch(e){}return cert0.apply(this,arguments)};

/* ---------- wire up ---------- */
const r0=G.render;
G.render=render=function(){
 const v=view;
 if(v==='home'||v==='skills'){r0();drawHome(harvest())}
 else if(v==='progress'){const H=harvestHome();RD.H=H;r0();drawProgress(H)}
 else{r0();if(v==='diag')drawDiag();if(v==='plans')drawPlans();if(v==='awards')drawAwards();if(v==='tutor')drawTutor()}
 buildHeader();buildFooter();
};
new MutationObserver(()=>{if(app.querySelector('.prac:not([data-rd])'))drawPrac();drawReport();drawSet();if(view==='diag')drawDiag();if(view==='plans')drawPlans();if(view==='tutor')drawTutor()}).observe(app,{childList:true});
buildHeader();buildFooter();
// legacy go() highlights nav buttons by data-v; keep "More" active state working when pages inside it are open
render();
})(window);
