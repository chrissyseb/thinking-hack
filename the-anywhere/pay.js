/* TH.E Anywhere: payments + licences front end. Loaded last.
   The server (/api/me) is the only thing that can unlock a subject. The old local "member" flag is ignored. */
(function(){
'use strict';
const TOKEN_KEY='the_access_token';
const SUBJ=[['maths','Maths'],['science','Science'],['humanities','Humanities'],['english','English']];
const PRICE={one:{n:'One subject',d:'Maths, Science or Humanities. You choose.',m:39,y:390},en:{n:'English',d:'Unlimited English practice, including General Paper.',m:45,y:450},two:{n:'Two subjects',d:'Any two subjects you choose.',m:69,y:690},all:{n:'All subjects',d:'Every subject, everything above.',m:89,y:890}};
const CONTACT='christinefrancessebastian@gmail.com';
const PAY=window.PAY={state:'free',subjects:[],exp:0,plan:'',email:'',msg:'',billing:'month',cancelling:false,busy:'',note:'',checking:false};
const $=(s,r)=>(r||document).querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tok=()=>{try{return localStorage.getItem(TOKEN_KEY)||''}catch(e){return ''}};
const setTok=t=>{try{t?localStorage.setItem(TOKEN_KEY,t):localStorage.removeItem(TOKEN_KEY)}catch(e){}};
async function api(path,body,method){
  try{
    const r=await fetch('/api/'+path,{method:method||'POST',headers:body?{'Content-Type':'application/json'}:undefined,body:body?JSON.stringify(body):undefined});
    const j=await r.json().catch(()=>({}));j._status=r.status;return j;
  }catch(e){return {error:'network',message:'We could not reach the server. Check your connection and try again.',_status:0}}
}
const fmt=ts=>new Date(ts*1000).toLocaleDateString('en-SG',{day:'numeric',month:'short',year:'numeric'});
const groupKey=()=>{try{const g=window.subjGroup&&window.cur?subjGroup(cur):'';return String(g||'').toLowerCase()}catch(e){return ''}};
// Entitlement is read from the server-verified state only.
window.member=function(g){
  if(PAY.state!=='paid')return false;
  const k=(g?String(g):groupKey()).toLowerCase();
  return k?PAY.subjects.includes(k):PAY.subjects.length>0;
};
function apply(j){
  PAY.state=j.state||'free';PAY.subjects=j.subjects||[];PAY.exp=j.exp||0;PAY.plan=j.plan||'';PAY.email=j.email||PAY.email;PAY.msg=j.message||'';PAY.cancelling=!!j.cancelling;PAY.org=j.org||'';PAY.seats=j.seats||0;
}
function rerender(){try{if(typeof view!=='undefined'&&(view==='plans'||view==='licence'))render()}catch(e){}}
async function check(){
  const t=tok();if(!t){PAY.state='free';return}
  PAY.checking=true;
  const j=await api('me',{token:t});PAY.checking=false;
  if(j.error==='network'||j._status>=500){PAY.msg='';return rerender()}   // offline or payments not open: stay on the free plan
  if(j.state==='invalid'){setTok('');PAY.state='free';PAY.msg=j.message||''}
  else{apply(j);if(j.token)setTok(j.token)}
  rerender();
}
async function afterCheckout(sid){
  PAY.note='Confirming your payment...';rerender();
  const j=await api('verify?session_id='+encodeURIComponent(sid),null,'GET');
  if(j.token){setTok(j.token);apply({...j,state:'paid'});PAY.note='You are all set. Your plan is active on this device.';}
  else PAY.note=j.message||'We could not confirm that payment yet.';
  rerender();
}
async function join(plan){
  if(PAY.busy)return;
  const gate=$('#pp-parent');if(gate&&!gate.checked){PAY.note='Please tick the box to confirm a parent or guardian is paying.';return rerender()}
  const email=($('#pp-email')||{}).value||'';let subjects=[];
  if(plan==='one'){const r=document.querySelector('input[name=pp-one]:checked');if(r)subjects=[r.value]}
  if(plan==='two')subjects=[...document.querySelectorAll('input.pp-two:checked')].map(x=>x.value);
  if(plan==='one'&&subjects.length!==1){PAY.note='Please choose one subject first.';return rerender()}
  if(plan==='two'&&subjects.length!==2){PAY.note='Please choose exactly two subjects.';return rerender()}
  PAY.busy=plan;PAY.note='Taking you to our secure payment page...';rerender();
  const j=await api('checkout',{plan,interval:PAY.billing,email:email.trim(),subjects});
  PAY.busy='';
  if(j.url){location.href=j.url;return}
  PAY.note=j.message||'We could not start checkout. Please try again.';rerender();
}
async function restore(){
  const email=(($('#pp-restore')||{}).value||'').trim();
  if(!email){PAY.note='Type the email you paid with.';return rerender()}
  PAY.note='Checking...';rerender();
  const j=await api('access',{email});
  if(j.state==='paid'&&j.token){setTok(j.token);apply({...j,email});PAY.note='Welcome back. Your plan is active on this device.'}
  else if(j.state==='past_due'){PAY.state='past_due';PAY.note=j.message}
  else PAY.note=j.message||'We could not find a plan for that email.';
  rerender();
}
async function manage(){
  const j=await api('portal',{token:tok()});
  if(j.url)location.href=j.url;else{PAY.note=j.message||'Manage plan is not ready yet.';rerender()}
}
function signOut(){setTok('');PAY.state='free';PAY.subjects=[];PAY.note='Signed out on this device. Your plan is still active; use Restore access any time.';rerender()}

// ---------- styles ----------
const st=document.createElement('style');st.textContent=`
.pp{max-width:1040px;margin:0 auto}.pp h1{margin-bottom:6px}
.pp-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:14px 0}
.pp-seg{display:inline-flex;border:1.5px solid var(--ink,#191A18);border-radius:999px;overflow:hidden;background:#fff}
.pp-seg button{border:0;background:transparent;padding:10px 18px;min-height:44px;font:600 15px var(--font-b,system-ui);color:var(--ink,#191A18);cursor:pointer}
.pp-seg button[aria-pressed=true]{background:#FFD040}
.pp-grid{display:grid;gap:16px;grid-template-columns:1fr;margin-top:12px}
@media(min-width:760px){.pp-grid{grid-template-columns:repeat(2,1fr)}}@media(min-width:1100px){.pp-grid{grid-template-columns:repeat(3,1fr)}}
.pp-card{background:#fff;border:1px solid var(--line,rgba(25,26,24,.12));border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:6px;border-top:4px solid var(--c,#191A18)}
.pp-card h3{margin:0;font-size:1.5rem}.pp-price{font:600 2rem/1.1 var(--font-h,Georgia,serif)}.pp-price small{font:500 14px var(--font-b,system-ui);color:var(--ink-2,#444)}
.pp-card p{margin:4px 0 10px;flex:1}
.pp-card label.opt{display:flex;gap:10px;align-items:center;min-height:44px;font:500 15px var(--font-b,system-ui)}
.pp-card input[type=radio],.pp-card input[type=checkbox],.pp-gate input{width:20px;height:20px;accent-color:#191A18}
.pp-note{padding:12px 16px;border-radius:12px;background:#EEF4FD;border:1px solid #5E96E3;margin:12px 0}
.pp-note.ok{background:#EEF8EC;border-color:#7BD974}.pp-note.warn{background:#FFF6DC;border-color:#FFD040}
.pp-in{width:100%;max-width:380px;min-height:44px;padding:10px 14px;border:1.5px solid var(--line-2,rgba(25,26,24,.22));border-radius:12px;font:500 16px var(--font-b,system-ui);background:#fff}
.pp-gate{display:flex;gap:10px;align-items:flex-start;margin:10px 0;max-width:640px}
.pp-box{background:#fff;border:1px solid var(--line,rgba(25,26,24,.12));border-radius:16px;padding:20px;margin:18px 0}
.pp-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.pp table{border-collapse:collapse;width:100%;font-size:15px}.pp td,.pp th{text-align:left;padding:10px 8px;border-bottom:1px solid var(--line,rgba(25,26,24,.12));vertical-align:top}
.pp-hp{position:absolute;left:-9999px;height:0;overflow:hidden}
.pp textarea.pp-in{min-height:96px;max-width:560px}
.pp select.pp-in{max-width:280px}
footer a.pp-flink{color:inherit;margin:0 8px}
`;document.head.appendChild(st);

// ---------- plans page ----------
function banner(){
  let h='';
  if(PAY.state==='paid'){
    const names=PAY.subjects.map(s=>(SUBJ.find(x=>x[0]===s)||[0,s])[1]).join(', ');
    h+=`<div class="pp-note ok" role="status"><b>Your plan is active.</b> Unlimited practice in ${esc(names)}${PAY.exp?`. ${PAY.cancelling?'Ends':'Renews'} on ${fmt(PAY.exp)}`:''}.<div class="pp-row" style="margin-top:10px"><button class="btn gold" data-pp="start">Start practising</button>${PAY.plan==='lic'?'':'<button class="btn ghost" data-pp="manage">Manage plan</button>'}<button class="btn ghost" data-pp="out">Sign out on this device</button></div></div>`;
  }else if(PAY.state==='past_due'){
    h+=`<div class="pp-note warn" role="alert"><b>Your last payment did not go through.</b> Please update your card and your access will come back right away.<div class="pp-row" style="margin-top:10px"><button class="btn gold" data-pp="manage">Update card</button></div></div>`;
  }else if(PAY.state==='expired'){
    h+=`<div class="pp-note warn" role="alert"><b>Your plan has ended.</b> You are back on the free plan. Pick a plan below to continue, or use Restore access if you have already renewed.</div>`;
  }
  if(PAY.note)h+=`<div class="pp-note" role="status">${esc(PAY.note)}</div>`;
  return h;
}
function plansView(){
  const y=PAY.billing==='year';
  const card=(k,c)=>{const p=PRICE[k];let extra='';
    if(k==='one')extra=`<fieldset style="border:0;padding:0;margin:0"><legend class="mute" style="font-size:14px">Choose your subject</legend>${SUBJ.slice(0,3).map(([v,n],i)=>`<label class="opt"><input type="radio" name="pp-one" value="${v}"${i===0?' checked':''}>${n}</label>`).join('')}</fieldset>`;
    if(k==='two')extra=`<fieldset style="border:0;padding:0;margin:0"><legend class="mute" style="font-size:14px">Choose exactly two</legend>${SUBJ.map(([v,n])=>`<label class="opt"><input type="checkbox" class="pp-two" value="${v}">${n}</label>`).join('')}</fieldset>`;
    return `<div class="pp-card" style="--c:${c}"><h3>${p.n}</h3><div class="pp-price">S$${y?p.y:p.m}<small> / ${y?'year':'month'}</small></div><p>${p.d}${y?` <b>Two months free.</b>`:` Or S$${p.y} a year (two months free).`}</p>${extra}<button class="btn gold" data-pp="join" data-plan="${k}"${PAY.busy?' aria-busy="true"':''}>${PAY.busy===k?'One moment...':'Join'}</button></div>`};
  return `<div class="pp"><h1>Plans</h1><p class="mute">Prices in SGD. No GST charged. ${y?'Billed once a year.':'Billed monthly.'} Cancel any time from Manage plan.</p>
  ${banner()}
  <div class="pp-note" style="background:#fff;border-color:var(--line,rgba(25,26,24,.12))">Founding families get 30% off, locked in for as long as you stay subscribed. First 100 families. Got a founding code? Enter it at checkout.</div>
  <div class="pp-bar"><div class="pp-seg" role="group" aria-label="Billing"><button type="button" data-pp="bill" data-v="month" aria-pressed="${!y}">Monthly</button><button type="button" data-pp="bill" data-v="year" aria-pressed="${y}">Yearly · best value</button></div></div>
  <div class="pp-grid">
   <div class="pp-card" style="--c:#7BD974"><h3>Free</h3><div class="pp-price">S$0</div><p>10 questions a day per subject, free diagnostic and parent report. No card needed.</p><button class="btn ghost" data-pp="start">Start free</button></div>
   ${card('one','#FFD040')}${card('en','#FF9C4C')}${card('two','#D94EAD')}${card('all','#5E96E3')}
   <div class="pp-card" style="--c:#A666D8"><h3>Study Packs</h3><div class="pp-price">From S$29</div><p>Thinking Hack Exam Notes: printable study packs.</p><a class="btn gold" style="text-decoration:none;align-self:flex-start" href="https://thinking-hack.vercel.app/resources">See study packs</a></div>
  </div>
  <div class="pp-box"><label for="pp-email"><b>Your email</b> <span class="mute">(for your receipt and to restore access later)</span></label><br><input class="pp-in" id="pp-email" type="email" autocomplete="email" placeholder="parent@example.com" value="${esc(PAY.email)}">
   <label class="pp-gate"><input type="checkbox" id="pp-parent"><span>I am a parent or guardian, or I have a parent or guardian's permission to pay.</span></label>
   <p class="mute" style="font-size:14px;margin:0">Payments are handled by Stripe. We never see your card. By joining you agree to our terms and privacy policy.</p></div>
  <div class="pp-box"><h3 style="margin-top:0">Already Paid? Restore Access</h3><p class="mute">Use the email you paid with, on a new phone or computer.</p><div class="pp-row"><input class="pp-in" id="pp-restore" type="email" autocomplete="email" placeholder="the email you paid with"><button class="btn ghost" data-pp="restore">Restore access</button></div></div>
  <div class="pp-box"><h3 style="margin-top:0">Schools, Tuition Centres, Tutors and Children's Homes</h3><p class="mute">Seat licences for classes and groups.</p><button class="btn ghost" data-pp="licence">See licences</button></div></div>`;
}

// ---------- licence page ----------
let lic={note:'',ok:false,rnote:''};
function licenceView(){
  const mail=`mailto:${CONTACT}?subject=${encodeURIComponent('TH.E Anywhere licence enquiry')}`;
  return `<div class="pp"><h1>Licences for Schools, Centres, Tutors and Homes</h1>
  <p class="mute">One licence covers your whole group. Your learners practise on their own phones, tablets or computers, and you see how each of them is doing.</p>
  ${PAY.state==='paid'&&PAY.plan==='lic'?`<div class="pp-note ok" role="status"><b>Licence active${PAY.org?` for ${esc(PAY.org)}`:''}.</b> ${PAY.seats?`${PAY.seats} seats. `:''}Ends ${fmt(PAY.exp)}.</div>`:''}
  <div class="pp-grid"><div class="pp-card" style="--c:#FFD040"><h3>What Is Included</h3><p>Every subject you license, P1 to JC. Unlimited practice with the full method on every wrong answer. Diagnostic, progress page and parent report for each learner. Homework links for tutors and teachers. Level certificates.</p></div>
  <div class="pp-card" style="--c:#5E96E3"><h3>Schools, Tuition Centres and Tutors</h3><div class="pp-price">S$15<small> / student / month</small></div><p>Minimum 10 seats. Pick the subjects you need. Yearly licences are discounted on request.</p></div>
  <div class="pp-card" style="--c:#7BD974"><h3>Children's Homes and Orphanages</h3><div class="pp-price">Free</div><p>Part of TH.E Gives. Tell us about your home and we will set up a free licence for your children.</p></div></div>
  <div class="pp-box"><h3 style="margin-top:0">Ask Us About a Licence</h3>
   ${lic.ok?`<div class="pp-note ok" role="status">Thank you. We have your enquiry and will reply by email. You can also write to <a href="${mail}">${CONTACT}</a>.</div>`:`
   <form id="pp-lform" novalidate><div class="pp-row" style="align-items:flex-start;flex-direction:column">
   <label>Your name<br><input class="pp-in" name="name" autocomplete="name" required></label>
   <label>Organisation<br><input class="pp-in" name="org" autocomplete="organization" required></label>
   <label>Email<br><input class="pp-in" name="email" type="email" autocomplete="email" required></label>
   <label>We are a<br><select class="pp-in" name="type"><option value="school">School</option><option value="centre">Tuition centre</option><option value="tutor">Tutor</option><option value="home">Children's home or orphanage</option><option value="other">Something else</option></select></label>
   <label>About how many learners?<br><input class="pp-in" name="seats" type="number" min="1" inputmode="numeric"></label>
   <label>Anything we should know?<br><textarea class="pp-in" name="message" maxlength="800"></textarea></label>
   <div class="pp-hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
   <button class="btn gold" type="submit">Send enquiry</button></div></form>
   ${lic.note?`<div class="pp-note" role="alert" style="margin-top:12px">${esc(lic.note)} You can also email <a href="${mail}">${CONTACT}</a>.</div>`:`<p class="mute" style="font-size:14px">Or email us at <a href="${mail}">${CONTACT}</a>.</p>`}`}
  </div>
  <div class="pp-box"><h3 style="margin-top:0">Redeem a Licence Code</h3><p class="mute">Already have a code from us? Paste it here with your email.</p>
   <form id="pp-rform" novalidate><div class="pp-row"><input class="pp-in" name="email" type="email" autocomplete="email" placeholder="your email" aria-label="Your email"><input class="pp-in" name="code" placeholder="THE-..." aria-label="Licence code" autocomplete="off"><button class="btn ghost" type="submit">Redeem</button></div></form>
   ${lic.rnote?`<div class="pp-note" role="status" style="margin-top:12px">${esc(lic.rnote)}</div>`:''}</div>
  <p class="mute" style="font-size:14px">Enquiries are read by Thinking Hack Education and used only to reply to you.</p></div>`;
}
async function sendEnquiry(f){
  const d=Object.fromEntries(new FormData(f));lic.note='';
  const j=await api('licence-enquiry',d);
  if(j.ok){lic.ok=true}else lic.note=j.message||'We could not send that. Please try again.';
  rerender();
}
async function redeem(f){
  const d=Object.fromEntries(new FormData(f));
  const j=await api('redeem',{email:d.email,code:d.code});
  if(j.token){setTok(j.token);apply({...j,state:'paid',email:d.email});lic.rnote='Your licence is active on this device.'}
  else lic.rnote=j.message||'That code did not work.';
  rerender();
}

// ---------- wiring ----------
const baseRender=window.render;
window.render=render=function(){
  if(view==='plans'){app.innerHTML=plansView();return}
  if(view==='licence'){app.innerHTML=licenceView();return}
  baseRender();
};
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-pp]');if(!b)return;
  const a=b.dataset.pp;
  if(a==='bill'){PAY.billing=b.dataset.v;rerender()}
  else if(a==='join')join(b.dataset.plan);
  else if(a==='restore')restore();
  else if(a==='manage')manage();
  else if(a==='out')signOut();
  else if(a==='start'){PAY.note='';go('home')}
  else if(a==='licence'){go('licence')}
},false);
document.addEventListener('submit',e=>{
  if(e.target.id==='pp-lform'){e.preventDefault();sendEnquiry(e.target)}
  if(e.target.id==='pp-rform'){e.preventDefault();redeem(e.target)}
},false);
// keep typed values when the page re-renders
const keep=['pp-email','pp-restore'];
const r1=window.render;window.render=render=function(){const vals=keep.map(i=>($('#'+i)||{}).value);r1();keep.forEach((i,n)=>{const el=$('#'+i);if(el&&vals[n])el.value=vals[n]})};
// footer link
const ft=$('footer');if(ft&&!$('.pp-flink',ft)){const a=document.createElement('a');a.className='pp-flink';a.href='#licence';a.textContent='Licences for schools and centres';a.addEventListener('click',ev=>{ev.preventDefault();go('licence')});const n=ft.querySelector('nav');if(n)n.appendChild(a);else{const p=document.createElement('p');p.appendChild(a);ft.appendChild(p)}}
// boot
const q=new URLSearchParams(location.search);
const sid=q.get('session_id');
const wantLic=location.hash==='#licence';
if(q.get('paid')==='1'&&sid||q.get('plans')||wantLic){
  try{history.replaceState(null,'',location.pathname)}catch(e){}
  if(wantLic)setTimeout(()=>go('licence'),0);
  else setTimeout(()=>go('plans'),0);
  if(sid)afterCheckout(sid);
}
check();
})();
