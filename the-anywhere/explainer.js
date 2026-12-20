// TH.E Anywhere: "Watch the explainer" player. Animates each skill's own Learn-step pictures, narrates with the
// browser's Web Speech API (en-GB voice when available), highlights words as they are read, captions-only fallback.
// Thinking Hack™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
const FR={2:['half','halves'],3:['third','thirds'],4:['quarter','quarters'],5:['fifth','fifths'],6:['sixth','sixths'],7:['seventh','sevenths'],8:['eighth','eighths'],9:['ninth','ninths'],10:['tenth','tenths'],11:['eleventh','elevenths'],12:['twelfth','twelfths']};
const strip=h=>{const d=document.createElement('div');d.innerHTML=String(h).replace(/<sup>(\d+)<\/sup>\s*⁄?\s*<sub>(\d+)<\/sub>/g,'$1/$2');return d.textContent.replace(/\s+/g,' ').trim()};
// spoken form of one caption word (so captions keep the maths symbols while the voice reads them in words)
function say(w){return w.replace(/(\d+)\/(\d+)/g,(_,n,d)=>FR[d]?`${n} ${FR[d][+n===1?0:1]}`:`${n} over ${d}`)
 .replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/=/g,' equals ').replace(/[−–]/g,' minus ').replace(/\+/g,' plus ').replace(/%/g,' percent').replace(/→/g,', so').replace(/≈/g,' is about ').replace(/\s+/g,' ').trim()}
function scenesFor(id){const s=byId[id],e=s.gen(),N=e.steps.length;const sc=[{kind:'q',text:'Here is the question. '+strip(e.q),viz:e.pic||''}];
 e.steps.forEach((x,i)=>sc.push({kind:'s',n:i+1,text:strip(x),viz:(e.viz&&e.viz(i+1))||''}));
 const a=e.choices?strip(e.choices[+e.a]):strip(e.a);sc.push({kind:'end',text:`So the answer is ${a}. Now it's your turn to practise.`,viz:(e.viz&&e.viz(N))||e.pic||''});
 return{id,name:s.name,lvl:s.lvl,topic:s.topic,scenes:sc}}
G.XPscenes=scenesFor;G.XPsay=say;
const XP=G.XP={speed:1,fast:1,playing:false,i:0,voice:null,done:false,log:[]};
const sp=G.speechSynthesis;
function pickVoice(){return new Promise(res=>{if(!sp)return res(null);const choose=()=>{const v=sp.getVoices()||[];if(!v.length)return null;
  return v.find(x=>/en[-_]GB/i.test(x.lang)&&/Sonia|Libby|Female|Serena|Kate|Martha/i.test(x.name))||v.find(x=>/en[-_]GB/i.test(x.lang))||v.find(x=>/en[-_](SG|AU|IE|NZ)/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null};
 const c=choose();if(c)return res(c);let t=setTimeout(()=>res(choose()),1200);sp.addEventListener&&sp.addEventListener('voiceschanged',()=>{const c=choose();if(c){clearTimeout(t);res(c)}},{once:true})})}
// ---------- animation of the step picture ----------
const keyOf=el=>el.tagName+['x','y','width','height','cx','cy','r','d','points','x1','y1','x2','y2'].map(a=>el.getAttribute(a)||'').join('|');
function snapshot(box){const m=new Map();box.querySelectorAll('svg *').forEach(el=>m.set(keyOf(el)+(el.tagName==='text'?el.textContent:''),el.getAttribute('fill')));const q=box.querySelector('.qm');return{m,q:q?q.getBBox():null,vb:(box.querySelector('svg')||{}).getAttribute?.('viewBox')}}
function animate(box,prev,dur){const svgs=box.querySelectorAll('svg');if(!svgs.length){box.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:500*dur,easing:'ease-out',fill:'both'});return}
 let k=0;const D=d=>d*dur;const fresh=el=>!prev||!prev.m.has(keyOf(el)+(el.tagName==='text'?el.textContent:''));
 svgs.forEach(sv=>sv.querySelectorAll('rect,path,line,polyline,polygon,circle,ellipse,text').forEach(el=>{if(el.closest('.qm,.pop'))return;const isNew=fresh(el);
  if(!isNew){const old=prev.m.get(keyOf(el)+(el.tagName==='text'?el.textContent:''));const now=el.getAttribute('fill');if(old&&now&&old!==now)el.animate([{fill:old},{fill:now}],{duration:D(600),easing:'ease-in-out',fill:'both'});return}
  const delay=D(Math.min(k++*45,1100));el.style.transformBox='fill-box';
  if(el.tagName==='rect'){el.style.transformOrigin='left center';el.animate([{transform:'scaleX(0)',opacity:.2},{transform:'scaleX(1)',opacity:1}],{duration:D(520),delay,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'})}
  else if(/path|line|polyline/.test(el.tagName)&&el.getTotalLength){let L=0;try{L=el.getTotalLength()}catch(e){}if(L>0){el.style.strokeDasharray=L;el.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:D(650),delay,easing:'ease-out',fill:'both'})}else el.animate([{opacity:0},{opacity:1}],{duration:D(400),delay,fill:'both'})}
  else if(el.tagName==='text'){el.animate([{opacity:0},{opacity:1}],{duration:D(380),delay,fill:'both'});countUp(el,delay,D(700))}
  else{el.style.transformOrigin='center';el.animate([{transform:'scale(0)'},{transform:'scale(1.12)',offset:.7},{transform:'scale(1)'}],{duration:D(420),delay,fill:'both'})}}));
 // the "?" glides from where it was to its new place, then bobs
 const q=box.querySelector('.qm');if(q){let from='translate(0,0)';if(prev&&prev.q&&prev.vb===svgs[0].getAttribute('viewBox')){const b=q.getBBox();from=`translate(${prev.q.x-b.x}px,${prev.q.y-b.y}px)`}
  q.style.transformBox='fill-box';q.animate([{transform:from},{transform:'translate(0,0)'}],{duration:D(700),easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});q.animate([{transform:'translateY(0)'},{transform:'translateY(-4px)'},{transform:'translateY(0)'}],{duration:1200,delay:D(800),iterations:Infinity})}
 box.querySelectorAll('.pop').forEach(p=>{p.querySelectorAll('text').forEach(t=>countUp(t,D(200),D(800)))})}
function countUp(el,delay,dur){const m=/^(\D*?)(\d+(?:\.\d+)?)(\D*)$/.exec(el.textContent.trim());if(!m||+m[2]<3)return;const end=+m[2],dp=(m[2].split('.')[1]||'').length;
 el.textContent=m[1]+(0).toFixed(dp)+m[3];const t0=performance.now()+delay;const tick=now=>{if(!el.isConnected)return;const p=Math.min(1,Math.max(0,(now-t0)/dur)),e=1-Math.pow(1-p,3);el.textContent=m[1]+(end*e).toFixed(dp)+m[3];if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
// ---------- narration with word highlighting ----------
let run=0,timer=null,resumeAt=0;
function caption(text){const cap=document.getElementById('xc');const words=text.split(' ');let pos=0;const map=[];const spoken=words.map((w,i)=>{const s=say(w);map.push(pos);pos+=s.length+1;return s}).join(' ');
 cap.innerHTML=words.map((w,i)=>`<span data-i="${i}">${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`).join(' ');return{words,spoken,map,spans:[...cap.children]}}
function mark(c,i){c.spans.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.toggle('said',j<i)})}
function narrate(c,fromWord){const my=run;return new Promise(res=>{const finish=()=>{if(my===run){mark(c,c.words.length);res(true)}};
 const fallback=()=>{let i=fromWord;const step=()=>{if(my!==run)return;if(i>=c.words.length)return finish();mark(c,i);resumeAt=i;const ms=Math.max(220,(260+c.words[i].length*42)/XP.speed/XP.fast);i++;timer=setTimeout(step,ms)};step()};
 if(!XP.voice||!sp)return fallback();
 const start=c.map[fromWord]||0,u=new SpeechSynthesisUtterance(c.spoken.slice(start));u.voice=XP.voice;u.lang=XP.voice.lang;u.rate=.95*XP.speed;u.pitch=1.02;
 let got=false,guard=setTimeout(()=>{if(!got&&my===run){sp.cancel();XP.voice=null;note();fallback()}},2500);
 u.onstart=()=>{got=true;clearTimeout(guard)};u.onboundary=ev=>{got=true;const ci=start+ev.charIndex;let w=fromWord;while(w+1<c.map.length&&c.map[w+1]<=ci)w++;resumeAt=w;mark(c,w)};
 u.onend=()=>{clearTimeout(guard);finish()};u.onerror=()=>{clearTimeout(guard);if(my===run){XP.voice=null;note();fallback()}};sp.cancel();sp.speak(u);mark(c,fromWord)})}
function note(){const n=document.getElementById('xv');if(n)n.textContent=XP.voice?`Voice: ${XP.voice.name}`:'No voice on this device: captions play on their own.'}
// ---------- scenes ----------
let data=null,snap=null,cap=null;
function show(i,{anim=true}={}){XP.i=i;const s=data.scenes[i],box=document.getElementById('xs');const prev=box.querySelector('svg')?snapshot(box):null;
 box.innerHTML=s.viz?`<div class="vizbox">${s.viz}</div>`:'';if(anim)animate(box,s.kind==='q'?null:prev,1/XP.speed/XP.fast);
 document.getElementById('xt').textContent=s.kind==='q'?'The question':s.kind==='end'?'The answer':`Step ${s.n} of ${data.scenes.length-2}`;
 document.querySelectorAll('#xd i').forEach((d,j)=>d.classList.toggle('on',j<=i));cap=caption(s.text);resumeAt=0}
async function playFrom(i,word=0){const my=++run;clearTimeout(timer);sp&&sp.cancel();XP.playing=true;btn();
 for(let k=i;k<data.scenes.length;k++){if(word===0)show(k);const ok=await narrate(cap,word);word=0;if(my!==run)return;XP.log.push(k);
  await new Promise(r=>timer=setTimeout(r,(k===0?900:650)/XP.speed/XP.fast));if(my!==run)return}
 XP.playing=false;XP.done=true;btn();document.getElementById('xp').classList.add('end')}
function pause(){run++;clearTimeout(timer);sp&&sp.cancel();XP.playing=false;btn()}
function btn(){const b=document.getElementById('xpp');if(b){b.textContent=XP.playing?'❚❚ Pause':(XP.done?'↺ Watch again':'▶ Play');b.setAttribute('aria-pressed',XP.playing)}}
G.watch=async function(id){pause();XP.done=false;XP.log=[];data=scenesFor(id);const s=byId[id];if(typeof view!=='undefined')view='watch';
 app.innerHTML=`<div class="crumb"><button class="btn ghost" style="min-height:44px;padding:0 16px" onclick="XP.stop();practise('${id}')">← Back to practice</button><button class="btn ghost" style="min-height:44px;padding:0 16px" onclick="XP.stop();learn('${id}')">Learn step by step</button><span class="lv">${s.lvl}</span>${s.topic}</div>
 <section class="qcard xp" id="xp" style="margin-top:12px"><div class="xhead"><div class="skname">Watch: ${s.name}</div><span class="xt" id="xt"></span></div>
 <div class="xq">${data.scenes[0].text.replace(/^Here is the question. /,'').replace(/&/g,'&amp;').replace(/</g,'&lt;')}</div>
 <div class="xstage" id="xs" aria-live="off"></div><p class="xcap" id="xc" aria-live="polite"></p><div class="xdots" id="xd">${data.scenes.map(()=>'<i></i>').join('')}</div>
 <div class="xctl"><button class="btn go" id="xpp">▶ Play</button><button class="btn ghost" id="xrs">↻ Replay step</button><button class="btn ghost" id="xnx">Next step »</button>
 <div class="xspd" role="group" aria-label="Speed">${[.75,1,1.25].map(v=>`<button class="btn ghost${v===XP.speed?' on':''}" data-s="${v}">${v}×</button>`).join('')}</div></div>
 <p class="mute xv" id="xv">Finding a voice…</p><div class="xend"><button class="btn gold" onclick="XP.stop();practise('${id}')">Practise now →</button></div></section>`;
 show(0,{anim:false});
 document.getElementById('xpp').onclick=()=>XP.playing?pause():(XP.done?(XP.done=false,document.getElementById('xp').classList.remove('end'),playFrom(0)):playFrom(XP.i,resumeAt));
 document.getElementById('xrs').onclick=()=>playFrom(XP.i);
 document.getElementById('xnx').onclick=()=>playFrom(Math.min(XP.i+1,data.scenes.length-1));
 document.querySelectorAll('.xspd button').forEach(b=>b.onclick=()=>{XP.speed=+b.dataset.s;document.querySelectorAll('.xspd button').forEach(x=>x.classList.toggle('on',x===b));if(XP.playing)playFrom(XP.i,resumeAt)});
 XP.voice=await pickVoice();note();scrollTo(0,0)};
XP.stop=pause;
// "Watch" buttons next to "Learn this skill" (practice screen) and on the Learn page
const addBtn=()=>{const l=document.querySelector('.qtop .btn.learn');if(l&&!document.getElementById('xw')&&typeof cur!=='undefined'&&cur)l.insertAdjacentHTML('afterend',`<button class="btn watch" id="xw" style="min-height:44px;padding:0 16px" onclick="watch('${cur.id}')">◉ Watch the explainer</button>`)};
const _nq=G.newQ;G.newQ=newQ=function(){_nq.apply(this,arguments);addBtn()};
const _ln=G.learn;G.learn=learn=function(id){pause();_ln(id);const r=document.querySelector('.crumb');if(r)r.insertAdjacentHTML('beforeend',`<button class="btn watch" style="min-height:44px;padding:0 16px;margin-left:auto" onclick="watch('${id}')">◉ Watch the explainer</button>`)};
const _go=G.go;G.go=function(v){pause();_go(v)};const _pr=G.practise||practise;G.practise=practise=function(id){pause();_pr(id)};
})(window);
