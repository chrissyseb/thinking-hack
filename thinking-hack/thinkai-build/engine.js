/* ThinkAI learning engine (Thinking Hack Solutions). One engine, two courses. Reads window.COURSE. */
(function(){
'use strict';
var C=window.COURSE,KEY='thai_'+C.id+'_v1',WA='/api/whatsapp?text=';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var store={get:function(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},set:function(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}};
var blank=function(){return{track:'',prog:{},build:{},place:{},skip:{},open:{},days:[],ans:0,ok:0,placed:false}};
var S=Object.assign(blank(),store.get()||{});
var save=function(){store.set(S)};
var PTS=[10,12,15],PASS=70,MASTER=90,TIER=['Warm-up (guided)','Core','Stretch (on your own)'];
var ACC=['#3ECECE','#FFD040','#FF9C4C','#5E96E3','#7BD974','#A666D8','#7BD974','#D94EAD'];
var mods=C.modules;mods.forEach(function(m,i){m.n=i+1;m.acc=ACC[i%ACC.length]});
var core=mods.filter(function(m){return!m.side});
var byN=function(n){return mods[n-1]};
var prog=function(m){return S.prog[m.id]||(S.prog[m.id]={s:0,n:0,c:0,ok:[],miss:0,run:0})};
var passed=function(m){return prog(m).s>=PASS};
var isDone=function(m){return passed(m)||!!S.skip[m.id]};
var status=function(m){var p=prog(m);if(S.skip[m.id]&&!passed(m))return'Skipped (placement)';if(p.s>=MASTER)return'Mastered';if(p.s>=PASS)return'Checkpoint passed';return p.n?'Practising':'New'};
var shuffle=function(a){var b=a.slice(),i,j,t;for(i=b.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=b[i];b[i]=b[j];b[j]=t}return b};
var dk=function(t){return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()};
function streak(){var d=S.days||[],n=0,t=new Date();if(d.indexOf(dk(t))<0)t.setDate(t.getDate()-1);while(d.indexOf(dk(t))>-1){n++;t.setDate(t.getDate()-1)}return n}
var app=$('#app'),side=$('#side');
var tab='learn',PS={idx:null,last:null,answered:false,mod:null,cnt:0,item:null};
var FEM=['Aisyah','Priya','Devi','Siti','Mei Ling','Nurul','Shanti','Hui Min','Sarah','Lakshmi','Zara','Joanne'],MAL=['Wei Jie','Farhan','Kumar','Ahmad','Daniel','Haziq','Arjun','Jun Hao','Raj','Ethan','Imran','Ryan'];
var rnd=function(a,b){return a+Math.floor(Math.random()*(b-a+1))},pick=function(a){return a[rnd(0,a.length-1)]};
/* same question, different people: swap names within the same gender group, equal weight across communities */
function swapNames(it){
  if(it.fixed||!/^(mcq|spot|order)$/.test(it.k))return it;
  var s=JSON.stringify(it),used={},toks=[];
  [FEM,MAL].forEach(function(pool){var found=pool.filter(function(n){return new RegExp('\\b'+n+'\\b').test(s)}),free=shuffle(pool);
    found.forEach(function(n){var r=free.filter(function(x){return!used[x]&&found.indexOf(x)<0||x===n&&!used[x]})[0]||n;used[r]=1;toks.push([n,r])})});
  toks.forEach(function(p,i){s=s.replace(new RegExp('\\b'+p[0]+'\\b','g'),'\u0001'+i+'\u0001')});
  toks.forEach(function(p,i){s=s.split('\u0001'+i+'\u0001').join(p[1])});
  try{return JSON.parse(s)}catch(e){return it}}
function resolve(item){
  if(typeof item.gen==='function'){var g=item.gen();g.t=g.t||item.t;g.k=g.k||'mcq';g.sk=g.sk||item.sk;g.l=g.l!=null?g.l:item.l;return swapNames(g)}
  return swapNames(item)}
var forOK=function(it){return!it.for||it.for===(S.track==='student'||S.track==='kid'?'student':'adult')};
window.THAI={rnd:rnd,pick:pick,shuffle:shuffle,
  bank:function(rows,o){var r=pick(rows),w=shuffle(r[2]).slice(0,3),opts=[r[1]].concat(w);return Object.assign({k:'mcq',q:r[0],o:opts,a:0,why:r[3]},o||{})}};
/* synonym groups: learners who word things differently still get credit */
var SYN=[[/\b(act as|pretend|imagine you|take the role|play the role|your role is|persona|speak as)\b/i,' you are as a '],[/\b(spreadsheet|grid|columns?)\b/i,' table '],[/\b(mobile|smartphone|small screen|responsive)\b/i,' phone mobile '],[/(do not|don't|never|avoid|no|without)\s+(make up|making up|inventing|invent|fabricat\w*|guess\w*|false|made.?up)|made.?up|fabricat/i,' do not invent make up '],[/\b(kind|professional|courteous|gentle|positive|encouraging|respectful|warm|friendly|polite)\b/i,' friendly polite warm respectful tone '],[/\bsummari[sz]e\b/i,' summarise '],[/(no more than|at most|maximum of|max|within|not exceed\w*|fewer than|less than|up to)\s+\d+/i,' under max '],[/\b(uncertain|not certain|not sure|unsure|doubt|unclear)\b/i,' unsure uncertain '],[/(fact.?check|double.?check|cross.?check|confirm|validate|verify)/i,' verify check confirm '],[/(sample|dummy|example|mock|fake|demo) (data|content|text|names?)|lorem|placeholder/i,' placeholder sample dummy '],[/(without|no|skip|exclude|don't add|do not add)\s+(any |user )?(log.?ins?|sign.?ins?|authentication|accounts?)/i,' no login do not add '],[/(no|avoid|prevent|stop|cannot|can't|not)\s+(be )?(duplicate|double|booked twice|booked again)|booked twice|unique slot|already taken|one booking per|each slot (only )?once|booked once|only once/i,' double-book already booked booked once '],[/(test.?mode|sandbox|test environment|test keys?)/i,' test mode '],[/(signed|signature|verify|verified|validate\w*)\W+(\w+\W+){0,4}(event|webhook|callback)|(webhook|callback)\W+(\w+\W+){0,5}(signed|signature|verif\w+)/i,' webhook verify signature '],[/(on the server|server.?side|backend|back end|never from the (browser|client|front)|not from the (browser|client))/i,' server '],[/(whats app|wa\.me|\bwa\b)/i,' whatsapp '],[/(walk me through|break down|clarify|teach me|describe how|help me understand)/i,' explain '],[/(repair|resolve|debug|correct|solve|patch)/i,' fix '],[/(root cause|reason|what went wrong|why it)/i,' cause why '],[/(cartoon|vector|sketch|digital art|painting|3d|flat design|watercolou?r)/i,' illustration style '],[/(joyful|upbeat|inviting|welcoming|lively|cosy|cozy|cheerful)/i,' friendly cheerful mood '],[/\b(pupil|learner|kid|child|schoolchild)s?\b/i,' student '],[/(without|no|avoid|exclude|free of|leave out)\s+(any )?(words|letters|writing|captions|text|lettering)/i,' no text '],[/(blank|negative|copy|empty|clear|open|free)\s+(space|area|room)|leave (room|space)/i,' space heading '],[/(revision|edit|amend|tweak)s?/i,' change '],[/(business|working|work|calendar) days?/i,' days '],[/\b(sgd|singapore dollars?)\b/i,' S$ ']];
function aug(t){return SYN.reduce(function(a,p){return p[0].test(t)?a+p[1]:a},'')}
function norm(txt,it){var t=String(txt).replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/\u00a0/g,' ');
  if(it.k==='code'){t=t.replace(/^\s*```\w*\n?/,'').replace(/```\s*$/,'').replace(/`/g,'');if(it.lang==='sheets'){t=t.replace(/\$/g,'').replace(/;\s*$/,'').replace(/;/g,',').trim()}}
  return t}

/* ---------- item renderers: each calls fin(ok, extraHtml) once ---------- */
var R={};
R.mcq=function(it,box,fin){
  var order=shuffle(it.o.map(function(_,i){return i}));
  box.innerHTML='<div class="q">'+it.q+'</div>'+(it.ctx?'<div class="ctx">'+it.ctx+'</div>':'')+'<div class="opts" role="group" aria-label="Choices">'+order.map(function(j){return'<button type="button" class="opt" data-j="'+j+'">'+it.o[j]+'</button>'}).join('')+'</div>';
  $$('.opt',box).forEach(function(b){b.onclick=function(){
    var j=+b.dataset.j,ok=j===it.a;$$('.opt',box).forEach(function(x){x.disabled=true;if(+x.dataset.j===it.a)x.classList.add('right')});
    if(!ok)b.classList.add('wrong');
    var why=it.f&&it.f[j]?'<p>'+(ok?'':'<b>Why that one does not work:</b> ')+it.f[j]+'</p>':'';
    fin(ok,why)}})};
R.spot=function(it,box,fin){
  box.innerHTML='<div class="q">'+it.q+'</div>'+(it.ctx?'<div class="ctx">'+it.ctx+'</div>':'')+'<div class="spot" role="group" aria-label="Tap every part that is wrong">'+it.s.map(function(s,i){return'<button type="button" class="sent" aria-pressed="false" data-i="'+i+'">'+s.x+'</button>'}).join(' ')+'</div><button type="button" class="btn" id="chk">Check my answer</button>';
  $$('.sent',box).forEach(function(b){b.onclick=function(){var on=!b.classList.contains('sel');b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)}});
  $('#chk',box).onclick=function(){var all=true,notes='';$$('.sent',box).forEach(function(b){var s=it.s[+b.dataset.i],sel=b.classList.contains('sel');b.disabled=true;
    if(s.bad&&sel){b.classList.add('right')}else if(s.bad&&!sel){b.classList.add('missed');all=false}else if(!s.bad&&sel){b.classList.add('wrong');all=false}
    if(s.bad)notes+='<li><q>'+s.x+'</q> '+s.why+'</li>'});
    this.disabled=true;fin(all,'<p><b>The mistakes in this text:</b></p><ul>'+notes+'</ul>')}};
function judge(it,txt){var t=norm(txt,it),u=it.k==='code'?t:t+' '+aug(t);
  var res=it.crit.map(function(c){var tests=[].concat(c.re);return{l:c.l,tip:c.tip,ok:tests.some(function(re){return re.test(u)})}});
  var hits=res.filter(function(r){return r.ok}).length;return{res:res,hits:hits,ok:hits>=(it.pass||it.crit.length)}}
function critHtml(j){return'<ul class="crit">'+j.res.map(function(r){return'<li class="'+(r.ok?'y':'n')+'"><span aria-hidden="true">'+(r.ok?'✓':'✗')+'</span> <span><b>'+r.l+'</b>'+(r.ok?'':' <em>'+r.tip+'</em>')+'</span></li>'}).join('')+'</ul>'}
R.prompt=R.code=function(it,box,fin){
  var code=it.k==='code',last=null;
  box.innerHTML='<div class="q">'+it.q+'</div>'+(it.ctx?'<div class="ctx">'+it.ctx+'</div>':'')+(it.hint&&it.t<3?'<details class="hint"><summary>Need a hint?</summary><p>'+it.hint+'</p></details>':'')+'<label class="lab" for="ans">'+(code?'Your code':'Your prompt')+'</label><textarea id="ans" class="ta'+(code?' mono':'')+'" rows="'+(code?10:6)+'" spellcheck="'+(code?'false':'true')+'" placeholder="'+(code?'Type or paste your code here':'Write your prompt here')+'">'+esc(it.start||'')+'</textarea><p class="small mute">Check as often as you like. Your score comes from the answer you submit. Different wording is fine: the check looks for the ideas, not exact words.</p><div class="row"><button type="button" class="btn ghost" id="chk">Check my attempt</button><button type="button" class="btn" id="sub">Submit my final answer</button></div><div id="cr" aria-live="polite"></div>';
  function run(){var txt=$('#ans',box).value;
    if(txt.trim().split(/\s+/).length<(it.min||(code?1:6))){$('#cr',box).innerHTML='<p class="warn">Write a little more first, then check.</p>';return null}
    var j=judge(it,txt);last=j;$('#cr',box).innerHTML='<p><b>'+j.hits+' of '+it.crit.length+' ideas found.</b> '+(j.ok?'This would pass.':'Keep editing, then check again.')+'</p>'+critHtml(j);return j}
  $('#chk',box).onclick=run;
  $('#sub',box).onclick=function(){var j=run();if(!j)return;$('#ans',box).disabled=true;$('#chk',box).disabled=true;this.disabled=true;
    fin(j.ok,'<div class="compare"><b>Compare with a strong example</b>'+(code?'<pre class="pre"><code>'+esc(it.model)+'</code></pre>':'<blockquote>'+esc(it.model).replace(/\n/g,'<br>')+'</blockquote>')+(it.note?'<p>'+it.note+'</p>':'')+'</div>')}};
R.order=function(it,box,fin){
  var id=it.steps.map(function(_,i){return i}),cur=shuffle(id);if(cur.join()===id.join())cur.reverse();
  function draw(lock){box.innerHTML='<div class="q">'+it.q+'</div>'+(it.ctx?'<div class="ctx">'+it.ctx+'</div>':'')+'<ol class="ord">'+cur.map(function(k,pos){return'<li class="'+(lock?(k===pos?'right':'wrong'):'')+'"><span class="t">'+it.steps[k]+'</span>'+(lock?'':'<span class="mv"><button type="button" class="mini" data-d="-1" data-p="'+pos+'" aria-label="Move up"'+(pos===0?' disabled':'')+'>↑</button><button type="button" class="mini" data-d="1" data-p="'+pos+'" aria-label="Move down"'+(pos===cur.length-1?' disabled':'')+'>↓</button></span>')+'</li>'}).join('')+'</ol>'+(lock?'':'<button type="button" class="btn" id="chk">Check the order</button>');
    if(!lock){$$('.mini',box).forEach(function(b){b.onclick=function(){var p=+b.dataset.p,d=+b.dataset.d,t=cur[p];cur[p]=cur[p+d];cur[p+d]=t;draw(false);var again=$$('.mini',box).filter(function(x){return+x.dataset.p===p+d&&+x.dataset.d===d})[0]||$$('.mini',box).filter(function(x){return+x.dataset.p===p+d})[0];if(again)again.focus()}});
      $('#chk',box).onclick=function(){var ok=cur.every(function(k,pos){return k===pos});draw(true);fin(ok,'<p><b>The right order:</b></p><ol>'+it.steps.map(function(s){return'<li>'+s+'</li>'}).join('')+'</ol>')}}}
  draw(false)};
R.short=function(it,box,fin){
  box.innerHTML='<div class="q">'+it.q+'</div>'+(it.ctx?'<div class="ctx">'+it.ctx+'</div>':'')+'<form class="row" id="sf"><label class="sr" for="ans">Your answer</label><input id="ans" class="inp" autocomplete="off"><button class="btn" type="submit">Check</button></form>';
  $('#sf',box).onsubmit=function(e){e.preventDefault();var v=$('#ans',box).value.trim();if(!v)return;$('#ans',box).disabled=true;$('#sf button',box).disabled=true;fin(it.re.test(v),'<p><b>Answer:</b> '+it.ans+'</p>')}};

/* ---------- adaptive practice with spaced review ---------- */
function tierFor(p){return p.s<30?1:p.s<60?2:3}
function nextIdx(m){var p=prog(m),t=tierFor(p);if((p.run||0)>=2)t=Math.max(1,t-1);
  var pool=m.items.map(function(it,i){return{it:it,i:i}}).filter(function(x){return p.ok.indexOf(x.i)<0&&forOK(x.it)});
  if(!pool.length)return null;
  var alt=pool.filter(function(x){return x.i!==PS.last});if(alt.length)pool=alt;
  pool.sort(function(a,b){return Math.abs(a.it.t-t)-Math.abs(b.it.t-t)||a.i-b.i});return pool[0].i}
/* every 4th question brings back a question from an earlier module you have already practised */
function reviewPick(m){
  if(PS.cnt%4!==3)return null;
  var c=mods.filter(function(x){return x.n<m.n&&prog(x).n>=3&&prog(x).ok.length}).sort(function(a,b){return(prog(a).lastRv||0)-(prog(b).lastRv||0)});
  if(!c.length)return null;var rm=c[0],p=prog(rm),ix=shuffle(p.ok)[0];return{m:rm,i:ix}}
function gauge(p){return'<div class="gauge" role="img" aria-label="Mastery score '+p.s+' out of 100"><i style="width:'+p.s+'%"></i><span style="left:'+PASS+'%"></span></div>'}
function showItem(m){
  var box=$('#pane'),p=prog(m),rv=reviewPick(m),idx,im=m,review=false;
  if(rv){im=rv.m;idx=rv.i;review=true}else idx=nextIdx(m);
  PS.idx=idx;PS.answered=false;
  if(idx===null){PS.last=null;box.innerHTML='<div class="card done"><h3>You have worked through every question</h3><p>Your mastery score is <b>'+p.s+'</b> out of 100 ('+status(m)+'). '+(p.s>=PASS?'You passed the checkpoint for this module.':'You need '+PASS+' to pass the checkpoint. Re-read the lesson, then practise the questions again.')+'</p><div class="row"><button class="btn" id="again">Practise all again</button><button class="btn ghost" data-tab="learn">Re-read the lesson</button><button class="btn ghost" data-tab="build">Go to Build it</button></div></div>';
    $('#again').onclick=function(){p.ok=[];p.run=0;save();showItem(m)};return}
  var it=resolve(im.items[idx]);PS.item=it;window.__thai={item:it};
  box.innerHTML='<div class="itemhead"><span class="chip">'+(review?'Quick review · module '+im.n:TIER[it.t-1])+'</span><span class="mute">'+(review?im.title:(it.sk||m.title))+'</span></div>'+(!review&&(p.run||0)>=2?'<p class="back">Two misses in a row, so here is an easier one first. Take your time.</p>':'')+'<div id="item" class="card item"></div><div id="fbk" aria-live="polite"></div>';
  R[it.k](it,$('#item'),function(ok,extra){answer(m,im,idx,it,ok,extra,review)})}
function answer(m,im,idx,it,ok,extra,review){
  if(PS.answered)return;PS.answered=true;var p=prog(im),before=p.s;PS.cnt++;S.ans++;
  if(review){p.lastRv=PS.cnt+Date.now()/1e9;if(ok){S.ok++}else{p.s=Math.max(0,p.s-3);p.ok=p.ok.filter(function(x){return x!==idx})}}
  else{p.n++;PS.last=idx;
    if(ok){p.c++;S.ok++;if(p.ok.indexOf(idx)<0)p.ok.push(idx);p.s=Math.min(100,p.s+PTS[it.t-1]);p.run=0}else{p.miss++;p.s=Math.max(0,p.s-6);p.run=(p.run||0)+1}}
  var d=dk(new Date());if(S.days.indexOf(d)<0){S.days.push(d);S.days=S.days.slice(-120)}save();
  var crossed=!review&&before<PASS&&p.s>=PASS;
  $('#fbk').innerHTML='<div class="fb '+(ok?'ok':'no')+'"><h4>'+(ok?'Right.':'Not quite.')+'</h4><div class="why">'+(it.why||'')+extra+'</div>'+(!ok&&!review&&it.l!=null&&m.lesson[it.l]?'<p><button type="button" class="link" id="rl">Re-read: '+m.lesson[it.l].h+'</button></p>':'')+(review?'<p class="score">'+(ok?'Still fresh. Good.':'This one slipped. It will come back later for another try.')+'</p>':'<p class="score">Mastery score: <b>'+p.s+'</b>/100 '+(ok?'(+'+(p.s-before)+')':'(−'+(before-p.s)+')')+'</p>')+(crossed?'<p class="banner">Checkpoint passed ('+PASS+'). The next module is open. Keep going for Mastered ('+MASTER+'), or move on.</p>':'')+'<div class="row"><button type="button" class="btn" id="nx">Next question</button>'+(crossed&&m.n<mods.length?'<a class="btn ghost" href="#module-'+(m.n+1)+'">Go to module '+(m.n+1)+'</a>':'')+'</div></div>';
  $('#nx').focus();$('#nx').onclick=function(){showItem(m);renderStats(m)};
  var rl=$('#rl');if(rl)rl.onclick=function(){tab='learn';viewModule(m.n,true)};
  renderStats(m);renderSide()}
function renderStats(m){var p=prog(m),el=$('#stats');if(!el)return;el.innerHTML='<div class="stat"><span class="lab">Mastery score</span><b class="val">'+p.s+'</b>'+gauge(p)+'<span class="sub">'+status(m)+' · checkpoint at '+PASS+'</span></div><div class="stat"><span class="lab">Answered</span><b class="val">'+p.n+'</b><span class="sub">'+p.c+' right</span></div><div class="stat"><span class="lab">Question stage</span><b class="val sm">'+TIER[tierFor(p)-1].split(' (')[0]+'</b><span class="sub">Guided, then core, then on your own</span></div><div class="stat"><span class="lab">Day streak</span><b class="val">'+streak()+'</b></div>'}

/* ---------- views ---------- */
function bar(p){return'<span class="mini-bar" aria-hidden="true"><i style="width:'+p.s+'%"></i></span>'}
function nextMod(){for(var i=0;i<core.length;i++)if(!isDone(core[i]))return core[i];return null}
function gated(m){if(m.side||m.n===1||S.open[m.id])return null;var prev=null;for(var i=0;i<core.length;i++){if(core[i]===m)break;prev=core[i]}return prev&&!isDone(prev)?prev:null}
/* ---------- plain-words glossary, shown only for terms used in the module ---------- */
var GLOSS=[
['GitHub',/github/i,'A free website where you keep your project\'s files and every saved version. Think of it as Google Drive for code, with a full history.'],
['Supabase',/supabase/i,'A service that gives your app a database and sign-in. It has a free tier, and its limits can change.'],
['Vercel',/vercel/i,'A service that puts your project on the internet at a web address. You connect it to GitHub and it publishes each new version.'],
['Stripe',/stripe/i,'A payment company. It shows the card page and handles the money, so your app never touches card numbers. Test mode uses fake money.'],
['SQL',/\bsql\b/i,'A short language for asking a database to create tables, save rows and find data. You can ask AI to write it, then read it before you run it.'],
['OTP',/\botp\b/i,'One-time password: a short code sent to your phone for one login or payment. Never read it out to anyone, even someone who says they are from your bank.'],
['STAR',/\bstar\b/i,'A way to answer interview questions: Situation, Task, Action, Result.'],
['Canva',/canva/i,'A free design website with templates for posters, slides and simple web pages. Its free plan has limits.'],
['AI builder',/ai builders?|lovable|bolt\.new|v0\b/i,'A website where you describe an app in words and the AI builds a first version you can click and edit. Examples: Lovable, Bolt.new, v0, Replit.'],
['Prompt',/\bprompts?\b/i,'The message you type to an AI tool. A clear prompt gets a more useful answer.'],
['Hallucination',/hallucinat/i,'When an AI states something false in a confident voice, such as a source or fact that does not exist.'],
['Passphrase',/passphrase/i,'A long password made of several random words, such as teh-lantern-bicycle-rainy. Long and random beats short and clever.'],
['Two-step login',/two-step|2-step|authenticator|passkey/i,'A second lock on your account: after your password you also enter a code or approve on your phone.'],
['Repository',/repositor/i,'A project\'s folder on GitHub, with all its files and its saved history.'],
['Commit',/\bcommit/i,'A saved snapshot of your project with a short message saying what changed.'],
['Push',/\bpush/i,'Sending your saved commits from your computer up to GitHub.'],
['README',/readme/i,'The first file people read in a project: what it does, how to run it, and the live link.'],
['Row-level security (RLS)',/row.?level|\brls\b/i,'A database rule that decides which rows each user may see or change, so one person cannot read another\'s data.'],
['API key',/api key|secret key|anon key|service_role/i,'A long secret text that lets a program use a service as you. Treat it like a password and never paste it in a chat or a public file.'],
['Environment variable',/environment variable|\.env/i,'A setting kept outside your code, such as a key. Hosts like Vercel let you store them safely.'],
['Webhook',/webhook/i,'A message another service sends to your server when something happens, for example Stripe telling you a payment succeeded.'],
['Test mode',/test mode/i,'A practice setting with fake money and test cards, so you can try payments safely.'],
['Front end / back end',/front end|back end|backend/i,'Front end is what you see and tap. Back end is code on a server that does the careful work behind it.'],
['Database',/database/i,'Where an app keeps its information, in tables of rows, so the data is still there tomorrow.'],
['Authentication',/authentication|sign-in|sign in|login/i,'Proving who you are, usually with a password and a second step.'],
['HTML, CSS, JavaScript',/\bhtml\b|\bcss\b|javascript/i,'HTML is the structure of a page, CSS is how it looks, JavaScript is what it does when you click.'],
['Deploy',/deploy/i,'Putting your project on the internet so other people can use it.'],
['Spec',/\bspec\b/i,'A one-page description of what an app should do, written before you build.'],
['PDPA',/pdpa/i,'Singapore\'s Personal Data Protection Act: it expects organisations to look after personal data properly.'],
['Console',/console/i,'A panel in your browser\'s developer tools where error messages appear. Right-click, Inspect, then Console.'],
['Placeholder',/placeholder/i,'Temporary sample content, such as fake names or prices, that you replace with real ones before sharing.'],
['Cloud storage',/\bcloud\b|google drive|onedrive|icloud/i,'Files kept on a company\'s servers, so you can open them from any device and still have them if your device breaks.'],
['Checkout Session',/checkout session/i,'A one-time payment page that Stripe creates for an order, with the price your server sets.'],
['Scope',/\bscope\b/i,'What a job includes and does not include. Writing it down avoids arguments later.']
];
function glossFor(m){var t=JSON.stringify(m,function(k,v){return(typeof v==='function'||v instanceof RegExp)?undefined:v});return GLOSS.concat((C.gloss||[]).map(function(g){return[g[0],new RegExp(g[1],'i'),g[2]]})).filter(function(g){return g[1].test(t)}).slice(0,16)}

/* ---------- small diagrams for worked examples ---------- */
var DC={y:'#FFD040',o:'#FF9C4C',c:'#F36E78',b:'#5E96E3',t:'#3ECECE',g:'#7BD974',l:'#7BD974',m:'#D94EAD'};
function wrapLines(t,n){var w=String(t).split(' '),l=[],c='';w.forEach(function(x){if((c+' '+x).trim().length>n){l.push(c);c=x}else c=(c+' '+x).trim()});if(c)l.push(c);return l}
function svgStack(items,o){o=o||{};var W=340,bw=o.side?200:W-4,gap=o.arrows?28:8,y=6,out='';
  items.forEach(function(it,i){var lines=wrapLines(it.s||'',o.side?30:48),h=Math.max(50,30+lines.length*16);
    out+='<rect x="2" y="'+y+'" width="'+bw+'" height="'+h+'" rx="10" fill="'+DC[it.c||'y']+'" fill-opacity=".55" stroke="#191A18" stroke-width="1.5"/><text x="14" y="'+(y+21)+'" font-weight="700" font-size="14" fill="#191A18">'+it.t+'</text>'+lines.map(function(l,k){return'<text x="14" y="'+(y+39+k*16)+'" font-size="12.5" fill="#191A18">'+l+'</text>'}).join('');
    it._y=y+h/2;
    if(o.arrows&&i<items.length-1){var ax=o.side?60:40;out+='<line x1="'+ax+'" y1="'+(y+h)+'" x2="'+ax+'" y2="'+(y+h+gap-3)+'" stroke="#191A18" stroke-width="2"/><path d="M'+(ax-5)+' '+(y+h+gap-9)+' L'+ax+' '+(y+h+gap-2)+' L'+(ax+5)+' '+(y+h+gap-9)+'" fill="none" stroke="#191A18" stroke-width="2"/>'+(it.a?'<text x="'+(ax+12)+'" y="'+(y+h+gap-9)+'" font-size="11.5" fill="#191A18" font-style="italic">'+it.a+'</text>':'')}
    y+=h+gap});
  if(o.side)o.side.forEach(function(sd){var tgt=items[sd.to||0]._y;out+='<line x1="202" y1="'+tgt+'" x2="226" y2="'+tgt+'" stroke="#191A18" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="226" y="'+(tgt-30)+'" width="112" height="60" rx="10" fill="'+DC[sd.c||'t']+'" fill-opacity=".55" stroke="#191A18" stroke-width="1.5"/><text x="234" y="'+(tgt-12)+'" font-weight="700" font-size="12.5" fill="#191A18">'+sd.t+'</text>'+wrapLines(sd.s,17).map(function(l,k){return'<text x="234" y="'+(tgt+4+k*14)+'" font-size="11" fill="#191A18">'+l+'</text>'}).join('')});
  return'<figure class="dg"><svg viewBox="0 0 '+W+' '+(y+2)+'" role="img" aria-label="'+esc(o.alt||'Diagram')+'" style="max-width:420px;width:100%;height:auto;font-family:\'TH Sans\',Inter,system-ui,sans-serif">'+out+'</svg><figcaption>'+(o.cap||'')+'</figcaption></figure>'}
var DIAG={
's2.0':function(){return svgStack([{t:'Your words',s:'"Explain a spreadsheet formula in 4 sentences."',c:'y',a:'turned into small pieces of text'},{t:'The model predicts',s:'It picks the most likely next words, again and again, from patterns it learned.',c:'b',a:'and writes them out'},{t:'A fluent answer',s:'Reads well. It may still be wrong or invented.',c:'o',a:'then you'},{t:'You check',s:'Verify names, numbers and sources that matter.',c:'g'}],{arrows:true,alt:'How a chatbot answers: your words, the model predicts likely words, a fluent answer, you check',cap:'A chatbot predicts likely words. It does not look the answer up.'})},
's3.0':function(){return svgStack([{t:'1 Role',s:'You are a graphic designer for hawker stalls.',c:'y'},{t:'2 Task',s:'Write the text for a one-page menu.',c:'o'},{t:'3 Context',s:'Mdm Lim\'s chicken rice stall, lunch crowd, S$3.50 to S$6.50.',c:'t'},{t:'4 Format',s:'A table: item, 8-word description, price.',c:'b'},{t:'5 Limits',s:'Friendly tone. No claims like "best in Singapore".',c:'g'}],{alt:'The five parts of a prompt: role, task, context, format, limits',cap:'One strong prompt, five parts. The AI stops guessing.'})},
'b1.0':function(){return svgStack([{t:'Front end',s:'What you see and tap.',c:'y',a:'asks'},{t:'Back end (server)',s:'Careful rules and prices.',c:'o',a:'reads and writes'},{t:'Database',s:'Saved bookings and notes.',c:'b'}],{arrows:true,side:[{t:'Sign-in',s:'Who is this person?',c:'g',to:1},{t:'Payments',s:'Stripe takes the money.',c:'m',to:2}],alt:'How the parts of a web app connect: front end, back end, database, with sign-in and payments alongside',cap:'Almost every app is these five parts in different amounts.'})},
'b4.1':function(){return svgStack([{t:'Your laptop',s:'You edit files and test them.',c:'y',a:'git add . then git commit -m "message"'},{t:'Local history',s:'A saved snapshot with a message.',c:'o',a:'git push'},{t:'GitHub',s:'Your own copy online, with every version.',c:'b'}],{arrows:true,alt:'Saving work: laptop, commit, push to GitHub',cap:'Commit saves a snapshot. Push uploads it.'})},
'b5.1':function(){return svgStack([{t:'User A and User B',s:'Both signed in to the same app.',c:'y',a:'each request says who it is from'},{t:'Row-level security',s:'Rule: a row is visible only if user_id is the signed-in user.',c:'m',a:'lets through only'},{t:'Notes table',s:'A sees only A\'s rows. B sees only B\'s rows.',c:'g'}],{arrows:true,alt:'Row-level security sits between users and the table',cap:'The lock is in the database, not in the page.'})},
'b6.0':function(){return svgStack([{t:'GitHub',s:'You push a new version of your code.',c:'y',a:'Vercel notices'},{t:'Vercel builds',s:'Installs, builds and checks your project.',c:'o',a:'if it works'},{t:'Live website',s:'Your public web address is updated.',c:'g'}],{arrows:true,alt:'Deploying: push to GitHub, Vercel builds, the live site updates',cap:'If the build fails, the live site stays on the last good version.'})},
'b7.0':function(){return svgStack([{t:'Customer taps Pay',s:'Your page says which item, never the price.',c:'y',a:'asks your server'},{t:'Your server',s:'Looks up the price (S$45 = 4500 cents) and creates a Checkout Session.',c:'o',a:'sends the customer to'},{t:'Stripe payment page',s:'Customer types the card. You never see it.',c:'b',a:'Stripe sends a signed webhook'},{t:'Your server again',s:'Verifies the signature, then marks the order paid.',c:'g'}],{arrows:true,alt:'The payment flow: customer, your server sets the price, Stripe page, webhook confirms to your server',cap:'Price on the server. Paid only after a verified webhook.'})}
};

/* ---------- save, restore and share progress ---------- */
function progressCode(){try{return'THAI1.'+C.id+'.'+btoa(unescape(encodeURIComponent(JSON.stringify(S))))}catch(e){return''}}
function loadCode(code){try{var p=String(code).trim().split('.');if(p[0]!=='THAI1'||p[1]!==C.id)return'That code is for a different course or is not a ThinkAI code.';var o=JSON.parse(decodeURIComponent(escape(atob(p.slice(2).join('.')))));if(!o||typeof o!=='object'||!o.prog)return'That code could not be read.';S=Object.assign(blank(),o);save();return''}catch(e){return'That code could not be read. Check you copied all of it.'}}
function summaryText(name){var pm=core.filter(passed).length,sk=core.filter(function(m){return S.skip[m.id]&&!passed(m)}).length,acc=S.ans?Math.round(S.ok/S.ans*100):0,lv=C.levels.filter(function(l){return!l.opt&&mods.filter(function(m){return m.lv===l.id}).every(isDone)}).map(function(l){return l.tag});
  var d=new Date(),ds=d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+d.getFullYear();
  return C.title+' progress'+(name?' for '+name:'')+', '+ds+'\nSelf-reported from the learner\'s own device.\n\nCore modules passed: '+pm+' of '+core.length+(sk?' (plus '+sk+' skipped after the placement check)':'')+'\n'+core.map(function(m){var p=prog(m);return(passed(m)?'✓ ':S.skip[m.id]?'– ':'· ')+'Module '+m.n+' '+m.title+': '+(S.skip[m.id]&&!passed(m)?'skipped (placement)':p.n?p.s+'/100':'not started')}).join('\n')+'\n\nQuestions answered: '+S.ans+(S.ans?' ('+acc+'% right)':'')+'\nDay streak: '+streak()+'\nLevels reached: '+(lv.length?lv.join(', '):'none yet')+'\n\nThinking Hack Solutions, ThinkAI courses'}

function viewHome(){
  var first=!S.ans&&!core.filter(passed).length,done=core.filter(passed).length,skp=core.filter(function(m){return S.skip[m.id]&&!passed(m)}).length,nm=nextMod(),pct=Math.round(done/core.length*100),acc=S.ans?Math.round(S.ok/S.ans*100):0,sk=streak();
  var h='<section class="hero"><div><p class="eyebrow">'+C.eyebrow+'</p><h1>'+C.h1+'</h1><p class="lead">'+C.lead+'</p><div class="row">'+(nm?'<a class="btn" href="#module-'+nm.n+'">'+(done||S.ans?'Continue: module '+nm.n:'Start module 1')+'</a>':'<a class="btn" href="#module-1">Review a module</a>')+'<a class="btn ghost" href="#placement">'+(S.placed?'Retake the placement check':'Take the 5-minute placement check')+'</a></div></div>'+
  '<aside class="card story"><p class="hand">Why this course exists</p><p>'+C.story+'</p></aside></section>'+(first?sellA():'')+
  (C.before?'<section class="card before"><h3>'+C.before.title+'</h3><p>'+C.before.p+'</p><ul>'+C.before.links.map(function(l){return'<li><a href="'+l.h+'">'+l.t+'</a> <span class="mute">'+l.d+'</span></li>'}).join('')+'</ul><p class="small mute">'+C.before.note+'</p></section>':'')+'<section class="stats5" aria-label="Your progress"><div class="stat"><span class="lab">Core modules passed</span><b class="val">'+done+'<small>/'+core.length+'</small></b><div class="gauge"><i style="width:'+pct+'%"></i></div></div><div class="stat"><span class="lab">Skipped after placement</span><b class="val">'+skp+'</b><span class="sub">Not counted as passed</span></div><div class="stat"><span class="lab">Questions answered</span><b class="val">'+S.ans+'</b></div><div class="stat"><span class="lab">Accuracy</span><b class="val">'+(S.ans?acc+'%':'–')+'</b></div><div class="stat"><span class="lab">Day streak</span><b class="val">'+sk+'</b><span class="sub">'+(sk?'Come back tomorrow to keep it':'Answer one question to start')+'</span></div></section>';
  h+='<section class="track card"><b>Learning as:</b> '+[['student','A student'],['adult','An adult'],['kid','A younger learner (9–12) with a grown-up']].map(function(t){return'<button type="button" class="pill'+(S.track===t[0]?' on':'')+'" data-track="'+t[0]+'" aria-pressed="'+(S.track===t[0])+'">'+t[1]+'</button>'}).join('')+'<span class="mute small"> Your choice changes the tips inside each lesson.</span></section>';
  var weak=mods.filter(function(m){var p=prog(m);return p.n>=3&&p.s<PASS}).sort(function(a,b){return prog(a).s-prog(b).s})[0];
  if(weak)h+='<div class="card nudge"><b>Worth another go:</b> module '+weak.n+', '+weak.title+' (score '+prog(weak).s+'). <a href="#module-'+weak.n+'">Open it</a></div>';
  h+=earnCard();h+='<h2 class="sec">Course outline</h2><p class="lead sm">'+C.ladderIntro+'</p>';
  C.levels.forEach(function(l){var ms=mods.filter(function(m){return m.lv===l.id}),d=ms.every(isDone);
    h+='<section class="level card'+(d&&!l.opt?' unlocked':'')+'"><header><div><p class="eyebrow">'+l.tag+'</p><h3>'+l.name+'</h3><p class="mute">'+l.result+'</p></div><span class="pill'+(d?' on':'')+'">'+(function(){var pp=ms.filter(passed).length,kk=ms.filter(function(x){return S.skip[x.id]&&!passed(x)}).length;return d?(l.opt?'All done':'Checkpoint reached'+(kk?' · '+kk+' skipped':'')):pp+' passed'+(kk?' · '+kk+' skipped':'')+' of '+ms.length})()+'</span></header>'+
    '<div class="can"><b>You can now…</b><ul>'+l.can.map(function(c){return'<li class="'+(d?'y':'')+'"><span aria-hidden="true">'+(d?'✓':'○')+'</span> '+c+'</li>'}).join('')+'</ul></div>'+(l.project?'<p class="proj"><b>Level project you ship:</b> '+l.project+'</p>':'')+'<ul class="mlist">'+
    ms.map(function(m){var p=prog(m),g=gated(m);return'<li style="--k:'+m.acc+'"><a href="#module-'+m.n+'"><span class="num">'+m.n+'</span><span class="mt"><b>'+m.title+'</b><span class="mute">'+m.blurb+' · about '+m.min+' min'+(g?' · pass module '+g.n+' first':'')+'</span></span>'+bar(p)+'<span class="pill'+(isDone(m)?' on':'')+'">'+status(m)+'</span></a></li>'}).join('')+'</ul></section>'});
  h+='<section class="card tools"><h3>Tools and limits: as of Dec 2026, check the official page</h3><p class="small">Free plans, limits and age rules change often. Check each tool\'s own age requirement: many need you to be 13 or older, and some, including Claude\'s consumer apps, are for 18 and over. Younger learners use AI only with a grown-up beside them.</p><ul class="links">'+(C.tools||[]).map(function(l){return'<li><a target="_blank" rel="noopener" href="'+l[1]+'">'+l[0]+'</a> <span class="mute">'+l[2]+'</span></li>'}).join('')+'</ul></section>';
  h+='<section class="card save"><h3>Save, restore and share your progress</h3><p class="small">Progress lives in this browser. If you clear your browser or change phone, you can restore it with a code.</p><div class="row"><button class="btn ghost" id="mkcode" type="button">Show my progress code</button><button class="btn ghost" id="ldcode" type="button">Restore from a code</button></div><div id="codebox"></div><h4>Share a summary on WhatsApp</h4><p class="small">For a parent, teacher or employer. It lists your modules and scores. It is self-reported from your device and has no personal details apart from the first name you type here.</p><label class="lab" for="lname">First name (optional)</label><input id="lname" class="inp" autocomplete="given-name" maxlength="30"><div class="row"><button class="btn" id="mkshare" type="button">Make my summary</button></div><div id="sharebox"></div></section>';
  h+=first?sellB():'<details class="card aboutd"><summary>About this course, price and questions</summary>'+sellA()+sellB()+'</details>';
  h+='<section class="card rai"><h3>Our promise: responsible AI in every lesson</h3><ul><li>We check what AI tells us before we use it.</li><li>We keep personal details out of AI tools.</li><li>We say when AI helped, and we never pass its work off as ours.</li><li>We watch for unfair patterns and fix them.</li><li>Young learners use AI with a grown-up beside them.</li></ul></section>';
  h+='<p class="small mute foot-note">Progress is saved in this browser on this device only. <button class="link" id="reset" type="button">Reset my progress</button></p>';
  app.innerHTML=h;
  $$('[data-track]').forEach(function(b){b.onclick=function(){S.track=b.dataset.track;save();viewHome()}});
  var cb=$('#codebox');
  $('#mkcode').onclick=function(){var c=progressCode();cb.innerHTML='<p class="small">Copy this code and keep it somewhere safe, such as a note to yourself.</p><textarea id="cv" class="ta mono" rows="4" readonly></textarea><div class="row"><button class="btn" id="cpc" type="button">Copy code</button></div><p id="cm" class="small" role="status"></p>';$('#cv').value=c;$('#cv').onfocus=function(){this.select()};$('#cpc').onclick=function(){try{navigator.clipboard.writeText(c).then(function(){$('#cm').textContent='Copied.'},function(){$('#cv').select();$('#cm').textContent='Select the code and copy it yourself.'})}catch(e){$('#cv').select();$('#cm').textContent='Select the code and copy it yourself.'}}};
  $('#ldcode').onclick=function(){cb.innerHTML='<label class="lab" for="lc">Paste your progress code</label><textarea id="lc" class="ta mono" rows="4"></textarea><div class="row"><button class="btn" id="dolc" type="button">Restore</button></div><p id="lm" class="small" role="status"></p>';$('#dolc').onclick=function(){var r=loadCode($('#lc').value);if(r){$('#lm').textContent=r}else{viewHome();renderSide()}}};
  $('#mkshare').onclick=function(){var t=summaryText($('#lname').value.trim());$('#sharebox').innerHTML='<textarea id="st" class="ta" rows="9" readonly></textarea><div class="row"><a class="btn" id="wsh" target="_blank" rel="noopener">Open WhatsApp</a><button class="btn ghost" id="cps" type="button">Copy summary</button></div><p id="sm" class="small" role="status">WhatsApp opens so you can choose who to send it to. Nothing is sent until you press send.</p>';$('#st').value=t;$('#wsh').href='https://wa.me/?text='+encodeURIComponent(t);$('#cps').onclick=function(){try{navigator.clipboard.writeText(t).then(function(){$('#sm').textContent='Copied.'},function(){$('#st').select()})}catch(e){$('#st').select()}}};

  $('#reset').onclick=function(){if($('#rc'))return;var r=document.createElement('span');r.id='rc';r.innerHTML=' Erase all progress on this device? <button class="link" id="y" type="button">Yes, erase</button> <button class="link" id="n" type="button">Keep it</button>';$('#reset').after(r);$('#y').onclick=function(){S=blank();save();viewHome();renderSide()};$('#n').onclick=function(){r.remove()}}}

function levelOf(id){return C.levels.filter(function(l){return l.id===id})[0]}
function viewModule(n,keep){
  var m=byN(n);if(!m){location.hash='home';return}
  if(!keep&&PS.mod!==n){tab='learn';PS.last=null}PS.mod=n;
  var bl=S.build[m.id]||[],bdone=bl.filter(Boolean).length,g=gated(m),lv=levelOf(m.lv);
  var h='<a class="crumb" href="#home">← Dashboard</a><header class="mhead" style="--k:'+m.acc+'"><p class="eyebrow">'+lv.tag+': '+lv.name+' · '+(m.earn?'route '+m.earn+' of '+C.earn.routes.length:m.side?'extra module':'module '+m.n+' of '+core.length)+' · about '+m.min+' min'+(m.side&&!m.earn?' · optional':'')+'</p><h1>'+m.title+'</h1><p class="lead">'+m.blurb+'.</p><div class="outs"><b>By the end you can:</b><ul>'+m.out.map(function(o){return'<li>'+o+'</li>'}).join('')+'</ul></div>'+(function(){var g=glossFor(m);return g.length?'<details class="gloss"><summary>Plain-words glossary ('+g.length+' terms in this module)</summary><dl>'+g.map(function(x){return'<dt>'+x[0]+'</dt><dd>'+x[2]+'</dd>'}).join('')+'</dl></details>':''})()+(C.before&&m.n===1?'<p class="info"><b>Before you start:</b> this course assumes you have done the basics in ThinkAI Starter. See the "Before you start" card on the dashboard, or take the placement check.</p>':'')+(S.skip[m.id]?'<p class="warn">You skipped this after the placement check. <button class="link" id="unskip" type="button">Do it anyway</button></p>':'')+(g?'<p class="warn">Each module builds on the one before. Pass the checkpoint in module '+g.n+' (<a href="#module-'+g.n+'">'+g.title+'</a>) first, or <button class="link" id="open" type="button">open this one anyway</button>.</p>':'')+'</header>'+
  '<div class="tabs" role="tablist">'+[['learn','1. Learn'],['practice','2. Practise'],['build','3. Build it']].map(function(t){return'<button role="tab" class="tab'+(tab===t[0]?' on':'')+'" aria-selected="'+(tab===t[0])+'" data-tab="'+t[0]+'">'+t[1]+(t[0]==='build'&&bdone?' ('+bdone+'/'+m.build.check.length+')':'')+'</button>'}).join('')+'</div><div id="tabbody"></div>';
  h+='<nav class="pager" aria-label="Modules">'+(n>1?'<a class="btn ghost" href="#module-'+(n-1)+'">← Module '+(n-1)+'</a>':'<span></span>')+(n<mods.length?'<a class="btn ghost" href="#module-'+(n+1)+'">Module '+(n+1)+' →</a>':'<a class="btn ghost" href="#home">Back to dashboard</a>')+'</nav>';
  app.innerHTML=h;
  var us=$('#unskip');if(us)us.onclick=function(){delete S.skip[m.id];save();viewModule(n,true);renderSide()};
  var op=$('#open');if(op)op.onclick=function(){S.open[m.id]=true;save();viewModule(n,true)};
  $$('.tabs [data-tab]',app).forEach(function(b){b.onclick=function(){tab=b.dataset.tab;viewModule(n,true);var t=$('.tabs');if(t&&t.scrollIntoView)t.scrollIntoView({block:'start'})}});
  var body=$('#tabbody');
  if(tab==='learn')learnTab(m,body);else if(tab==='practice')practiceTab(m,body);else buildTab(m,body)}
function goTab(m,t){tab=t;viewModule(m.n,true);var e=$('.tabs');if(e&&e.scrollIntoView)e.scrollIntoView({block:'start'})}
function learnTab(m,body){
  var h='<div class="lesson"><p class="flow">How a skill is taught here: <b>see it worked out</b>, then <b>practise with a guide</b>, then <b>do it on your own</b>.</p>';
  m.lesson.forEach(function(s,si){h+='<section class="les"><h3><span class="hl" style="--k:'+m.acc+'">'+s.h+'</span></h3>'+s.p.map(function(x){return'<p>'+x+'</p>'}).join('')+(s.ex?'<div class="ex"><b>Worked example: '+s.ex.t+'</b>'+s.ex.b+'</div>':'')+(DIAG[m.id+'.'+si]?DIAG[m.id+'.'+si]():'')+(s.tip?'<div class="tip"><b>Try it:</b> '+s.tip+'</div>':'')+'</section>'});
  if(m.scam)h+='<aside class="rai-box scam"><b>Scam-proofing box</b><p>'+m.scam+'</p></aside>';
  if(m.rai)h+='<aside class="rai-box"><b>Responsible AI check</b><p>'+m.rai+'</p></aside>';
  if(S.track&&m.trk&&m.trk[S.track])h+='<aside class="trk"><b>For you ('+({student:'student',adult:'adult',kid:'younger learner with a grown-up'})[S.track]+')</b><p>'+m.trk[S.track]+'</p></aside>';
  else if(!S.track)h+='<p class="mute small">Tip: choose how you are learning on the dashboard to see tips for you here.</p>';
  h+='<div class="row"><button class="btn" id="gp">Start practising</button></div></div>';body.innerHTML=h;$('#gp').onclick=function(){goTab(m,'practice')}}
function practiceTab(m,body){
  body.innerHTML='<div class="prac"><div id="pane"></div><aside id="stats" class="side"></aside></div>';renderStats(m);showItem(m);
  body.onclick=function(e){var t=e.target.closest('[data-tab]');if(t&&t.dataset.tab)goTab(m,t.dataset.tab)}}
function buildTab(m,body){
  var b=m.build,bl=S.build[m.id]||(S.build[m.id]=b.check.map(function(){return false})),done=bl.filter(Boolean).length,msg=function(d){return d===b.check.length?'Deliverable complete. Keep the link or a screenshot for your portfolio.':d+' of '+b.check.length+' ticked.'};
  body.innerHTML='<div class="card buildit" style="--k:'+m.acc+'"><p class="eyebrow">Build it: your deliverable</p><h3>'+b.title+'</h3><p>'+b.brief+'</p>'+(b.tools?'<p class="tools"><b>Free tools:</b> '+b.tools+'</p>':'')+'<h4>Steps</h4><ol class="steps">'+b.steps.map(function(s){return'<li>'+s+'</li>'}).join('')+'</ol>'+(b.prompt?'<h4>Starter prompt</h4><pre class="pre"><code>'+esc(b.prompt)+'</code></pre>':'')+'<h4>Tick each one when it is really done</h4><ul class="checks">'+b.check.map(function(c,i){return'<li><label><input type="checkbox" id="bc'+i+'"'+(bl[i]?' checked':'')+'> <span>'+c+'</span></label></li>'}).join('')+'</ul><p class="done-line" id="bd">'+msg(done)+'</p></div>';
  $$('input[type=checkbox]',body).forEach(function(c,i){c.onchange=function(){bl[i]=c.checked;S.build[m.id]=bl;save();$('#bd').textContent=msg(bl.filter(Boolean).length)}})}

/* placement */
var PL={i:-1,res:{}};
function viewPlace(){
  var pm=core,n=pm.length;
  if(PL.i<0){app.innerHTML='<a class="crumb" href="#home">← Dashboard</a><p class="eyebrow">Placement check</p><h1>First, who is learning?</h1><p class="lead">This sets the examples you see: school-flavoured (essays, group projects, CCA, timetables) or working-life (email, budgets, clients). You can change it any time on the dashboard.</p><div class="opts">'+[['student','A student','Secondary, JC, polytechnic or university'],['adult','A working adult','Starting or switching careers, or running a small business'],['kid','A younger learner (9 to 12) with a grown-up','A grown-up sits beside you']].map(function(t){return'<button type="button" class="opt" data-t="'+t[0]+'"><b>'+t[1]+'</b><br><span class="mute">'+t[2]+'</span></button>'}).join('')+'</div>';$$('[data-t]',app).forEach(function(b){b.onclick=function(){S.track=b.dataset.t;save();PL.i=0;viewPlace()}});return}
  if(PL.i>=n){var first=null;pm.forEach(function(m){if(!PL.res[m.id]&&!first)first=m});S.placed=true;save();
    var fn=first?first.n:1;
    app.innerHTML='<a class="crumb" href="#home">← Dashboard</a><h1>Your placement result</h1><p class="lead">'+(first?(fn>1?'You answered the first '+(fn-1)+' topic'+(fn===2?'':'s')+' well. Module '+fn+', <b>'+first.title+'</b>, is the best place to start.':'Start at module 1, <b>'+first.title+'</b>. Everything here is new enough to be worth your time.'):'You answered every core topic well. Practise any module to prove it, or go straight to the last one.')+'</p><ul class="plres">'+pm.map(function(m){return'<li class="'+(PL.res[m.id]?'y':'n')+'"><span aria-hidden="true">'+(PL.res[m.id]?'✓':'✗')+'</span> <b>Module '+m.n+'</b> '+m.title+' <span class="mute">'+(PL.res[m.id]?'looks familiar':'worth learning')+'</span></li>'}).join('')+'</ul><div class="row">'+(first&&fn>1?'<button class="btn" id="sk">Start at module '+fn+' (skip the earlier ones)</button>':'')+'<a class="btn'+(first&&fn>1?' ghost':'')+'" href="#module-'+fn+'">'+(first&&fn>1?'Open module '+fn+' without skipping':'Open module '+fn)+'</a><button class="btn ghost" id="rt">Retake</button></div><p class="small mute">Skipping is optional and reversible. One question cannot prove you know a topic, so every module still lets you practise.</p>';
    var sk=$('#sk');if(sk)sk.onclick=function(){pm.forEach(function(m){if(m.n<fn&&PL.res[m.id])S.skip[m.id]=true});S.open[first.id]=true;save();location.hash='module-'+fn};
    $('#rt').onclick=function(){PL={i:-1,res:{}};viewPlace()};return}
  var m=pm[PL.i],q=m.place;
  app.innerHTML='<a class="crumb" href="#home">← Dashboard</a><p class="eyebrow">Placement check · question '+(PL.i+1)+' of '+n+'</p><div class="gauge" aria-hidden="true"><i style="width:'+(PL.i/n*100)+'%"></i></div><h2>Skip what you already know</h2><div class="card item" id="pq"></div><div id="fbk" aria-live="polite"></div>';
  R.mcq({q:q.q,o:q.o,a:q.a,ctx:q.ctx},$('#pq'),function(ok){PL.res[m.id]=ok;$('#fbk').innerHTML='<div class="fb '+(ok?'ok':'no')+'"><h4>'+(ok?'Right.':'Not quite.')+'</h4><div class="why">'+q.why+'</div><div class="row"><button class="btn" id="nx">'+(PL.i+1<n?'Next question':'See my result')+'</button></div></div>';$('#nx').focus();$('#nx').onclick=function(){PL.i++;viewPlace()}})}

/* side nav */
function renderSide(){
  var was=$('#sd'),open=was?was.open:window.matchMedia('(min-width:960px)').matches,h='<details id="sd"><summary>All modules</summary><nav aria-label="Modules"><a class="home" href="#home">Dashboard</a>';
  C.levels.forEach(function(l){h+='<p class="lv">'+l.tag+': '+l.name+'</p>';mods.filter(function(m){return m.lv===l.id}).forEach(function(m){var p=prog(m);h+='<a href="#module-'+m.n+'" class="'+(location.hash==='#module-'+m.n?'cur':'')+'" style="--k:'+m.acc+'"><span class="num">'+m.n+'</span><span class="t">'+m.title+'</span><span class="sc'+(isDone(m)?' d':'')+'">'+(S.skip[m.id]?'skip':isDone(m)?'✓':p.n?p.s:'')+'</span></a>'})});
  h+='<a class="home" href="#about">About, price and FAQ</a>';if(C.earn)h+='<a class="home" href="#paths">Pick your money path</a><a class="home" href="#s100">First S$100 challenge</a>';h+='<a class="home" href="#placement">Placement check</a></nav></details>';side.innerHTML=h;$('#sd').open=open}

/* ---------- Earn with AI: money-path quiz and First S$100 challenge ---------- */
function earnCard(){
  if(C.earnLink)return'<section class="card earncard"><p class="eyebrow">Next step: earn with AI</p><h3>'+C.earnLink.title+'</h3><p>'+C.earnLink.p+'</p><a class="btn" href="'+C.earnLink.href+'">Open Earn with AI in ThinkAI Build</a><p class="small mute">'+C.earnLink.note+'</p></section>';
  if(!C.earn)return'';
  var ms=mods.filter(function(m){return m.earn}),pp=ms.filter(passed).length,sd=S.s100||{},tot=(sd.inc||[]).reduce(function(a,x){return a+(+x.a||0)},0),dn=(sd.done||[]).length;
  return'<section class="card earncard"><p class="eyebrow">Earn with AI</p><h3>'+C.earn.title+'</h3><p>'+C.earn.p+'</p><div class="row"><a class="btn" href="#paths">Pick your money path</a><a class="btn ghost" href="#s100">First S$100 challenge'+(dn?' ('+dn+'/30 days, S$'+tot+' logged)':'')+'</a></div><p class="small">Routes passed: <b>'+pp+' of '+ms.length+'</b>. Each route is a short module below under "Earn with AI".</p><p class="small mute">'+C.earn.disclaimer+'</p></section>'}
function viewPaths(){
  var Q=C.earn.quiz,P=S.paths||{sk:[],hr:'',lg:[]};
  function chk(name,arr,sel){return arr.map(function(o){return'<label class="chk"><input type="checkbox" name="'+name+'" value="'+o[0]+'"'+(sel.indexOf(o[0])>-1?' checked':'')+'> <span>'+o[1]+'</span></label>'}).join('')}
  var h='<a class="crumb" href="#home">← Dashboard</a><p class="eyebrow">Earn with AI</p><h1>Pick your money path</h1><p class="lead">Tick what is true for you. You get two or three routes to try first. It is a guide to start from, not a promise. '+C.earn.disclaimer+'</p><form id="pf" class="card"><h3>1. What are you comfortable doing? (tick any)</h3><div class="chks">'+chk('sk',Q.skills,P.sk)+'</div><h3>2. Hours a week you can give</h3><div class="chks">'+Q.hours.map(function(o){return'<label class="chk"><input type="radio" name="hr" value="'+o[0]+'"'+(P.hr===o[0]?' checked':'')+'> <span>'+o[1]+'</span></label>'}).join('')+'</div><h3>3. Languages you can write well (tick any)</h3><div class="chks">'+chk('lg',Q.langs,P.lg)+'</div><div class="row"><button class="btn" type="submit">Show my routes</button></div></form><div id="pres" aria-live="polite"></div>';
  app.innerHTML=h;
  function show(){var sk=P.sk||[],lg=P.lg||[],hr=P.hr,sc=C.earn.routes.filter(function(r){return!r.found}).map(function(r){var s=0,why=[];sk.forEach(function(k){if(r.s&&r.s[k]){s+=r.s[k];why.push(k)}});lg.forEach(function(k){if(r.l&&r.l[k]){s+=r.l[k]}});if(hr&&r.h&&r.h[hr]!=null)s+=r.h[hr];return{r:r,s:s}}).sort(function(a,b){return b.s-a.s}).slice(0,3);
    $('#pres').innerHTML='<section class="card"><h3>Your first routes to try</h3><ol class="paths">'+sc.map(function(x){var m=mods.filter(function(m){return m.earn===x.r.n})[0];return'<li><b>'+x.r.name+'</b><p>'+x.r.why+'</p><a class="btn ghost" href="#module-'+m.n+'">Open this module</a></li>'}).join('')+'</ol><p class="small mute">Try one route for two weeks before you add another. '+C.earn.disclaimer+'</p><a class="btn" href="#s100">Start the First S$100 challenge</a></section>'}
  if(P.sk.length||P.hr||P.lg.length)show();
  $('#pf').onsubmit=function(e){e.preventDefault();var f=e.target;P={sk:$$('input[name=sk]:checked',f).map(function(x){return x.value}),hr:(($('input[name=hr]:checked',f)||{}).value)||'',lg:$$('input[name=lg]:checked',f).map(function(x){return x.value})};S.paths=P;save();show();$('#pres').scrollIntoView&&$('#pres').scrollIntoView({block:'start'})}}
function s100(){if(!S.s100)S.s100={start:'',done:[],inc:[],cost:[]};return S.s100}
function viewS100(){
  var D=s100(),E=C.earn,days=E.days,tot=D.inc.reduce(function(a,x){return a+(+x.a||0)},0),cost=(D.cost||[]).reduce(function(a,x){return a+(+x.a||0)},0),net=tot-cost,pc=Math.max(0,Math.min(100,Math.round(net)));
  var h='<a class="crumb" href="#home">← Dashboard</a><p class="eyebrow">Earn with AI</p><h1>The 30-day First S$100 challenge</h1><p class="lead">One small action a day, and a log of every dollar in and out. The goal is S$100 of real, honest income after your costs. Some people take longer, and that is normal. '+E.disclaimer+'</p>'+
  '<section class="stats5"><div class="stat"><span class="lab">Days done</span><b class="val">'+D.done.length+'<small>/30</small></b><div class="gauge"><i style="width:'+Math.round(D.done.length/30*100)+'%"></i></div></div><div class="stat"><span class="lab">Income logged</span><b class="val">S$'+tot.toFixed(2).replace(/\.00$/,'')+'</b></div><div class="stat"><span class="lab">Costs logged</span><b class="val">S$'+cost.toFixed(2).replace(/\.00$/,'')+'</b></div><div class="stat"><span class="lab">Net so far</span><b class="val">S$'+net.toFixed(2).replace(/\.00$/,'')+'<small>/100</small></b><div class="gauge"><i style="width:'+pc+'%"></i></div></div></section>'+
  '<section class="card"><h3>Daily actions</h3><p class="small">Tap a day when you have done it. Skipped a day? Do it later. Nothing is lost.</p><ol class="days">'+days.map(function(d,i){var on=D.done.indexOf(i+1)>-1;return'<li><label class="dayrow'+(on?' on':'')+'"><input type="checkbox" data-day="'+(i+1)+'"'+(on?' checked':'')+'> <span><b>Day '+(i+1)+'.</b> '+d+'</span></label></li>'}).join('')+'</ol></section>'+
  '<section class="card"><h3>Money log</h3><p class="small">Log only real money. Costs count too (a domain, printing, a tool). Keep it honest: this is your own record, and it helps with tax later. Do not put client names or bank details here.</p><form id="lf" class="row"><label>S$ amount <input id="la" inputmode="decimal" type="text" size="7" placeholder="25"></label><label>What for <input id="ln" type="text" maxlength="60" size="22" placeholder="first poster pack"></label><label>Type <select id="lt"><option value="inc">Income</option><option value="cost">Cost</option></select></label><button class="btn" type="submit">Add</button></form><ul class="logl">'+
  D.inc.map(function(x,i){return'<li><b>+S$'+x.a+'</b> '+esc(x.n||'')+' <button class="link" data-del="inc" data-i="'+i+'" type="button">remove</button></li>'}).join('')+(D.cost||[]).map(function(x,i){return'<li><b>−S$'+x.a+'</b> '+esc(x.n||'')+' <button class="link" data-del="cost" data-i="'+i+'" type="button">remove</button></li>'}).join('')+'</ul>'+(net>=100?'<p class="ok-note"><b>You reached S$100 net.</b> Write down what worked, then repeat it. Keep records for tax.</p>':'')+'</section>'+
  '<section class="card save"><h3>Save or move your challenge</h3><p class="small">Copy this code to keep your challenge or move it to another phone.</p><div class="row"><button class="btn ghost" id="sc" type="button">Show my challenge code</button><button class="btn ghost" id="sl" type="button">Restore from a code</button></div><div id="scb"></div></section>';
  app.innerHTML=h;
  $$('[data-day]').forEach(function(b){b.onchange=function(){var n=+b.dataset.day,i=D.done.indexOf(n);if(b.checked&&i<0)D.done.push(n);if(!b.checked&&i>-1)D.done.splice(i,1);if(!D.start)D.start=new Date().toISOString().slice(0,10);save();viewS100()}});
  $('#lf').onsubmit=function(e){e.preventDefault();var a=parseFloat(String($('#la').value).replace(/[^0-9.]/g,''));if(!(a>0)||a>100000){$('#la').focus();return}(($('#lt').value==='inc')?D.inc:(D.cost=D.cost||[])).push({a:Math.round(a*100)/100,n:$('#ln').value.slice(0,60)});save();viewS100()};
  $$('[data-del]').forEach(function(b){b.onclick=function(){(b.dataset.del==='inc'?D.inc:D.cost).splice(+b.dataset.i,1);save();viewS100()}});
  $('#sc').onclick=function(){var c='THAIS100.'+btoa(unescape(encodeURIComponent(JSON.stringify(D))));$('#scb').innerHTML='<textarea readonly rows="4" class="ta mono" id="cc">'+esc(c)+'</textarea><p class="small mute">Select all and copy. Keep it private: it holds your income log.</p>';var t=$('#cc');t.onfocus=function(){t.select()}};
  $('#sl').onclick=function(){$('#scb').innerHTML='<textarea rows="4" class="ta mono" id="cc" placeholder="Paste your THAIS100 code"></textarea><button class="btn" id="go" type="button">Restore</button><p id="cm" class="small"></p>';$('#go').onclick=function(){try{var s=$('#cc').value.trim();if(s.indexOf('THAIS100.')!==0)throw 0;var o=JSON.parse(decodeURIComponent(escape(atob(s.slice(9)))));if(!o||!Array.isArray(o.done)||!Array.isArray(o.inc))throw 0;S.s100={start:String(o.start||''),done:o.done.filter(function(n){return n>=1&&n<=30}),inc:o.inc.slice(0,300).map(function(x){return{a:+x.a||0,n:String(x.n||'').slice(0,60)}}),cost:(o.cost||[]).slice(0,300).map(function(x){return{a:+x.a||0,n:String(x.n||'').slice(0,60)}})};save();viewS100()}catch(e){$('#cm').textContent='That code did not work. Check you copied all of it.'}}}}

/* ---------- selling sections: who it is for, what you can do, proof, price, FAQ, CTA ---------- */
function waLink(m){return WA+encodeURIComponent(m)}
function sellA(){var X=C.sell;if(!X)return'';
  var ms=C.modules,nc=core.length,ne=ms.filter(function(m){return m.earn}).length,nx=ms.filter(function(m){return m.side&&!m.earn}).length,nl=C.levels.filter(function(l){return!l.opt&&ms.some(function(m){return m.lv===l.id&&!m.side})}).length;
  var counts='<b>'+nc+' core modules</b> in '+nl+' levels'+(ne?', <b>'+ne+' Earn with AI routes</b>':'')+(nx?' and '+nx+' optional extra'+(nx>1?'s':''):'')+'. Each one ends with something you make.';
  return'<section class="sell" aria-labelledby="who-h"><h2 id="who-h">Who this is for</h2><div class="grid who">'+X.who.map(function(w){return'<article class="card"><h3>'+w.h+'</h3><p>'+w.p+'</p></article>'}).join('')+'</div>'+
  '<h2>What you will be able to do</h2><ul class="tick">'+X.able.map(function(a){return'<li>'+a+'</li>'}).join('')+'</ul>'+
  '<h2>What is inside</h2><p class="lead sm">'+counts+'</p><ul class="tick facts">'+X.facts.map(function(a){return'<li>'+a+'</li>'}).join('')+'</ul></section>'}
function offerCard(o){var href=o.msg?waLink(o.msg):o.href,ext=o.msg;return'<article class="card offer"><h3>'+o.n+'</h3><p class="price">'+o.price+'</p><p>'+o.d+'</p><a class="btn'+(o.msg?'':' ghost')+'" href="'+href+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+o.cta+'</a></article>'}
function sellB(){var X=C.sell;if(!X)return'';
  return'<section class="sell" aria-labelledby="price-h"><h2 id="price-h">Price and ways to learn</h2><div class="grid offers">'+X.offers.map(offerCard).join('')+'</div><p class="small mute">'+X.offerNote+'</p>'+
  '<h2>Questions people ask</h2><div class="faq">'+X.faq.map(function(f){return'<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join('')+'</div>'+
  '<section class="card cta"><h2>'+X.ctaH+'</h2><p>'+X.ctaP+'</p><div class="row"><a class="btn" href="#module-1">Start module 1</a><a class="btn ghost" target="_blank" rel="noopener" href="'+waLink(X.ctaMsg)+'">Ask on WhatsApp: +65 9003 0002</a></div></section>'+
  '<p class="small mute">Results vary. There are no guaranteed earnings. Prices, fees and tool limits are as of Dec 2026: check the official page.</p></section>'}
function viewAbout(){app.innerHTML='<a class="crumb" href="#home">← Dashboard</a><p class="eyebrow">'+C.eyebrow+'</p><h1>About this course, price and questions</h1>'+sellA()+sellB()}

function route(){var h=location.hash.slice(1)||'home',mm=/^module-(\d+)$/.exec(h);
  if(h==='about')viewAbout();else if(h==='paths'&&C.earn)viewPaths();else if(h==='s100'&&C.earn)viewS100();else if(h==='placement'){PL={i:-1,res:{}};viewPlace()}else if(mm){viewModule(+mm[1])}else viewHome();
  renderSide();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);route();
})();
