// TH.E Anywhere: free-response engine. Open-ended answers (keyword rubric + model answer + SELF-MARKED), listening (browser speech),
// oral (read aloud + stimulus conversation, with speech recognition where the browser has it), planning checklists.
// Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const norm=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9'%$.\/\s-]/g,' ').replace(/\s+/g,' ').trim();
const words=s=>norm(s).replace(/[.\/-]/g,' ').split(' ').filter(Boolean);
// ---------- keyword rubric ----------
// key = [label, alt1, alt2, ...]; alt "evaporat*" matches any word starting with evaporat; a multi-word alt must appear in that order
function hit(text,alt){const t=' '+norm(text).replace(/[.]/g,' ')+' ';const a=norm(alt).replace(/[.]/g,' ');if(!a)return false;
 if(a.endsWith('*')){const stem=a.slice(0,-1).trim();return new RegExp('[\\s]'+stem.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(t)}
 return t.includes(' '+a+' ')||(/^[0-9$%.\/]+$/.test(a)&&t.includes(a))}
function keywordMark(text,keys){return keys.map(k=>({label:k[0],hit:k.slice(1).some(a=>hit(text,a))}))}
G.FRmark=keywordMark;
// ---------- speech ----------
const canSpeak=()=>'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
function speak(text,rate,done){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';u.rate=rate||.9;
 const v=(speechSynthesis.getVoices()||[]).find(v=>/^en[-_](GB|SG)/i.test(v.lang))||(speechSynthesis.getVoices()||[]).find(v=>/^en/i.test(v.lang));if(v)u.voice=v;
 u.onend=()=>done&&done();u.onerror=()=>done&&done();speechSynthesis.speak(u)}catch(e){done&&done()}}
const SR=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
// ---------- listening panel (built after the question is on screen, so tutor examples never lock the real question) ----------
function listenPanel(L){const ok=canSpeak();
 return `<div class="card listen" data-plays="0" data-max="${L.plays||1}" style="border:2px solid #5E96E3"><style class="lockq">.qcard .answer,.qcard .q{display:none}</style>
 <b>Listening</b><p class="mute">${L.plays>1?`You will hear the passage <b>${L.plays} times</b>. `:'You will hear the passage <b>once</b>, like the real paper. '}${L.note?L.note+' ':''}Listen first. The question appears after you press play.</p><span class="lpscript" hidden>${esc(L.script)}</span>
 ${ok?`<div class="row"><button type="button" class="btn gold lpplay" style="min-height:44px" onclick="FR.play(this)">▶ Play the passage</button><span class="mute lpinfo">Plays left: ${L.plays||1}</span></div>`:
 `<p class="mute"><b>Your browser cannot read aloud.</b> Ask a grown-up to read this passage aloud once, slowly, while you listen with the page covered. Or open this page in Chrome or Safari for the read-aloud voice.</p><details class="box"><summary>Show the passage (only if no one can read it to you)</summary><p>${esc(L.script)}</p></details><div class="row"><button type="button" class="btn gold" onclick="FR.reveal()">I have listened. Show the question</button></div>`}
 </div>`}
G.FR={
 play(btn){const box=btn.closest('.listen');let plays=+box.dataset.plays;const max=+box.dataset.max;if(box.dataset.busy==='1'||plays>=max)return;box.dataset.busy='1';box.dataset.plays=++plays;btn.disabled=true;const info=box.querySelector('.lpinfo');if(info)info.textContent='Listening…';
  speak(box.querySelector('.lpscript').textContent,.88,()=>{box.dataset.busy='0';const left=max-plays;if(info)info.textContent=left>0?`Plays left: ${left}`:'No plays left. Answer from what you heard.';btn.disabled=left<=0;if(left>0)btn.textContent='▶ Play again';FR.reveal()})},
 reveal(){document.querySelectorAll('.lockq').forEach(e=>e.remove())},
 hear(txt){speak(txt,.9)},
 // ---------- input ----------
 input(q){const f=q.fr;let h='';
  if(f.kind==='oe'||f.kind==='plan'){h=`<div style="width:100%"><label class="mute" for="a" style="display:block;margin:4px 0">${f.kind==='plan'?'Write your plan here. It is not saved or sent anywhere.':'Type your answer in full sentences. About '+(f.words||'1 to 3')+' sentences.'}</label><textarea class="ans" id="a" rows="${f.kind==='plan'?7:4}" style="width:100%;font:500 16px/1.5 var(--body);min-height:${f.kind==='plan'?150:96}px" aria-label="Your answer" autocomplete="off" spellcheck="true"></textarea><p class="mute" style="font-size:13px">Self-marked: a keyword check gives a quick guide, then you read the model answer and decide your own mark.</p></div>`}
  else if(f.kind==='maths'){h=`<div style="width:100%"><label class="mute" for="a" style="display:block;margin:4px 0">Show your working, one step per line (like the real paper).</label><textarea class="ans" id="a" rows="5" style="width:100%;font:500 16px/1.5 var(--body);min-height:120px" aria-label="Your working" autocomplete="off"></textarea><label class="mute" for="fa" style="display:block;margin:6px 0 2px">Final answer (with the unit if there is one)</label><input class="ans" id="fa" autocomplete="off" aria-label="Final answer" style="max-width:260px"><p class="mute" style="font-size:13px">Self-marked: method marks are checked by keywords, then you compare with the model working.</p></div>`}
  else if(f.kind==='oral'){const sr=!!SR();h=`<div style="width:100%"><input type="hidden" id="a" value="spoken"><div class="row"><button type="button" class="btn ghost" style="min-height:44px" onclick="FR.hear(document.getElementById('frmodel').dataset.t)">Hear a model</button>${sr?`<button type="button" class="btn gold" id="recbtn" style="min-height:44px" onclick="FR.rec()">Record my answer</button>`:''}</div>${sr?'':`<p class="mute">This browser has no speech recognition. Say your answer aloud, then tick the checklist honestly.</p>`}<div id="frheard" class="mute" aria-live="polite" style="margin:6px 0"></div><span id="frmodel" data-t="${esc(f.hearText||f.model)}"></span><p class="mute" style="font-size:13px">Self-marked: speech recognition is only approximate. You decide your own mark with the checklist.</p></div>`}
  else h=`<input type="hidden" id="a">`;
  return h},
 rec(){const R=SR();if(!R)return;const b=document.getElementById('recbtn'),out=document.getElementById('frheard');
  if(FR._r){try{FR._r.stop()}catch(e){}FR._r=null;if(b)b.textContent='Record my answer';return}
  const r=new R();r.lang='en-GB';r.continuous=true;r.interimResults=true;FR._r=r;FR.heard='';if(b)b.textContent='⏹ Stop';
  r.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript+' ';FR.heard=t.trim();if(out)out.textContent='I heard: '+FR.heard};
  r.onerror=()=>{if(out)out.textContent='The microphone did not work. Say your answer aloud and use the checklist.'};r.onend=()=>{FR._r=null;if(b)b.textContent='Record my answer'};try{r.start()}catch(e){}},
 // ---------- submit: show the rubric, model answer and the self-mark controls ----------
 submit(q,v){const f=q.fr;let hits=[],kw=0,total=0,extraTop='';
  if(f.kind==='oral'&&FR._r){try{FR._r.stop()}catch(e){}}
  if(f.kind==='oe'||f.kind==='maths'){let keys=f.keys.slice();let txt=v;
   hits=keywordMark(txt,keys);
   if(f.kind==='maths'){const fa=(document.getElementById('fa')||{}).value||'';const okA=(typeof same==='function')&&String(fa).trim()&&same(fa.replace(/[^0-9./\-\s]/g,'').trim(),f.ans);hits.push({label:'Correct final answer ('+f.ans+(f.unit?' '+f.unit:'')+')',hit:!!okA,key:1});f._fa=fa}
   total=hits.length;kw=hits.filter(x=>x.hit).length}
  else if(f.kind==='plan'){total=f.check.length;kw=0}
  else{total=f.check.length}
  FR.state={q,v,hits,kw,total};
  const fb=document.getElementById('fb'),form=document.querySelector('form.answer');if(form)form.style.display='none';
  let h=`<div class="fb" style="border:2px solid #A666D8"><div class="head"><b>Self-marked: you decide the final mark</b></div>`;
  if(f.kind==='oe'||f.kind==='maths'){
   h+=`<p><b>Keyword check (a guide only):</b> ${kw} of ${total} points found.</p><ul style="list-style:none;padding:0;margin:6px 0">${hits.map(x=>`<li>${x.hit?'Found:':'Missing:'} ${esc(x.label)}</li>`).join('')}</ul><p class="mute">A ✗ can still be fine if you said the same thing in different words. Compare with the model answer.</p>`}
  if(f.kind==='plan'||f.kind==='oral'){
   if(f.kind==='oral'&&FR.heard){h+=`<p><b>What the microphone heard:</b> ${esc(FR.heard)}</p>`;if(f.text){const pw=words(f.text),hw=new Set(words(FR.heard));const m=pw.filter(w=>hw.has(w)).length;h+=`<p class="mute">About ${Math.round(100*m/pw.length)}% of the passage words were recognised. Recognition is approximate, so use it as a clue, not a mark.</p>`}}
   if(f.kind==='plan')h+=`<p><b>Your plan:</b></p><div class="model" style="white-space:pre-line;background:#fff;border:1px dashed #191A18;border-radius:12px;padding:8px 10px">${esc(v)}</div>`}
  h+=`<p><b>Model ${f.kind==='oral'?'response':f.kind==='plan'?'plan':'answer'}:</b></p><div class="model" style="white-space:pre-line;background:#fff;border:1px dashed #191A18;border-radius:12px;padding:8px 10px">${esc(f.model)}</div>`;
  if(f.kind==='oe'||f.kind==='maths'){const m=f.marks||total;h+=`<p><b>How many marks would you give yourself?</b></p><div class="row" role="radiogroup" aria-label="Your self-marked score">${Array.from({length:m+1},(_,i)=>`<label style="display:inline-flex;gap:6px;align-items:center;min-height:44px;margin-right:10px"><input type="radio" name="selfm" value="${i}" ${i===Math.min(kw,m)?'checked':''}> ${i} of ${m}</label>`).join('')}</div>`}
  else h+=`<p><b>Tick what you honestly did:</b></p><ul class="check" style="list-style:none;padding:0;margin:6px 0">${f.check.map((c,i)=>`<li><label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" name="selfc" value="${i}" style="width:22px;height:22px"> ${esc(c)}</label></li>`).join('')}</ul>`;
  h+=`<div class="row"><button type="button" class="btn gold" style="min-height:44px" onclick="FR.record()">Record my result</button></div></div>`;
  fb.innerHTML=h;document.getElementById('fb').scrollIntoView({behavior:'smooth',block:'nearest'})},
 record(){const st=FR.state;if(!st)return;const q=st.q,f=q.fr;let ok,sum='';
  if(f.kind==='oe'||f.kind==='maths'){const m=f.marks||st.total,sel=document.querySelector('input[name=selfm]:checked'),mine=sel?+sel.value:0;
   ok=mine>=Math.ceil(m*.7)&&st.kw>=Math.ceil(st.total*.4);sum=`<p class="mute">Self-marked ${mine} of ${m}. Keyword check ${st.kw} of ${st.total}. ${ok?'Counted as a pass.':mine>=Math.ceil(m*.7)?'You marked yourself well, but few key points showed up in your own answer, so this one is not counted yet. Compare with the model and try a fresh one.':'Not counted as a pass yet. Compare with the model and try a fresh one.'}</p>`}
  else{const n=document.querySelectorAll('input[name=selfc]:checked').length;ok=n>=Math.ceil(f.check.length*.7)&&(f.kind!=='plan'||(String(st.v).trim().split(/\s+/).length>=20));sum=`<p class="mute">You ticked ${n} of ${f.check.length}. ${ok?'Counted as a pass.':f.kind==='plan'&&String(st.v).trim().split(/\s+/).length<20?'A plan needs at least a few lines (20 words) to count.':'Not counted as a pass yet. Work on the unticked points and try again.'}</p>`}
  const extra=`<div class="box" style="border-style:solid"><b>Model ${f.kind==='oral'?'response':f.kind==='plan'?'plan':'answer'}</b><div style="white-space:pre-line;margin-top:4px">${esc(f.model)}</div></div>${sum}`;
  FR.state=null;settle(ok,st.v,extra)}
};
// insert the listening panel above the question whenever the current question has a passage to hear
const _nq=window.newQ;window.newQ=newQ=function(){_nq();try{if(!q||!q.listen||!document.getElementById('qc'))return;const el=document.querySelector('#qc .q');if(el&&!document.querySelector('#qc .listen'))el.insertAdjacentHTML('beforebegin',listenPanel(q.listen))}catch(e){}};
G.FR.listenPanel=listenPanel;
// ---------- skill builder ----------
const FRS=[];
G.FRSKILL=function(o){const s={id:o.id,lvl:o.lvl,topic:o.topic,name:o.name,pre:o.pre||[],t:o.t||120,subj:o.subj,fr:true,fixedTier:true,strand:o.strand,items:o.items,
 gen(){const it=o.items[Math.floor(Math.random()*o.items.length)];
  const fr={kind:o.kind,model:it.model,marks:it.marks,keys:it.keys,check:it.check||o.check,words:it.words,ans:it.ans,unit:it.unit,text:it.text,hearText:it.hearText,label:o.label};
  let pic='';if(it.p)pic=`<div style="border:2px solid #191A18;border-radius:12px;padding:12px 14px;margin:6px 0 14px;background:#FFD0401A;line-height:1.55">${it.p}</div>`;
  const steps=(it.steps||o.steps||[]).slice();
  const g={m:{},q:it.q,pic,a:String(it.model).split('\n')[0],steps:steps.length?steps:['Read the question and underline the command word.','Answer the question that is asked, with the key point first.','Check your answer against the marks: one point per mark.'],fr,fixed:true,tier:2};
  if(it.listen)g.listen=it.listen;
  g.N=g.steps.length;g.viz=()=>'';return g}};
 FRS.push(s);return s};
G.FRSKILLS=FRS;
// listening skills with multiple-choice questions: each draw plays one passage and asks one of its questions
G.LISTENSKILL=function(o){return{id:o.id,lvl:o.lvl,topic:o.topic,name:o.name,pre:o.pre||[],t:o.t||60,subj:o.subj||'English',fixedTier:true,listening:true,strand:o.strand,items:o.items,
 gen(){const it=o.items[Math.floor(Math.random()*o.items.length)],r=it.qs[Math.floor(Math.random()*it.qs.length)];
  const opts=[r[1],...r[2]];const g={m:{},q:r[0],a:'0',choices:opts,chk:v=>String(v)==='0',listen:{script:it.script,plays:o.plays||1,note:o.note||''},
   steps:['Listen for the detail the question asks about: who, what, when, where or why. Note it in your head as you listen.','What the passage said: "'+it.script.split(/(?<=[.!?])\s+/).filter(s=>r[4]?s.toLowerCase().includes(String(r[4]).toLowerCase()):true).slice(0,2).join(' ')+'"',r[3],'Answer: '+r[1]],fixed:true,tier:2};
  g.N=g.steps.length;g.viz=()=>'';return g}}};
})(window);
