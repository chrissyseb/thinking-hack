// Learning layer for the course engine: why-explanations, honest quiz marking, spaced recap, mixed review, next step.
// A quiz pass needs 80% on ONE attempt. After a failed attempt the answer key stays hidden (only "not yet" flags and a lesson link are shown) until the quiz is passed.
// Recap tests every due module with its own questions; a module is credited only at 80%+ on those questions. A miss comes back the next day; credited modules come back at growing gaps.
// Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(){
const DAY=864e5,GAPS=[2,5,10,21,45],PER=2,MAXMOD=6;
const toks=s=>(String(s).toLowerCase().replace(/<[^>]+>/g,' ').match(/[a-z]{4,}/g)||[]);
const LJ=window.LJ||{};
function bestLesson(i,q){const qi=M[i].Q.indexOf(q);if(LJ[i+'.'+qi]!=null)return LJ[i+'.'+qi];const w=new Set(toks(q[0]+' '+q[1][q[2]]));let best=0,bj=0;M[i].L.forEach((l,j)=>{const t=toks(l.t+' '+l.r+' '+l.g+' '+l.b+' '+(l.m||''));let c=0;t.forEach(x=>{if(w.has(x))c++});if(c>best){best=c;bj=j}});return bj}
const rev=(i,q,key)=>{const j=bestLesson(i,q),l=M[i].L[j];return{j,html:`<div class="box why" style="margin:6px 0 14px;border-style:solid">${key?`<b>Right answer:</b> ${q[1][q[2]]}<br><b>Remember:</b> ${l.r||l.g} `:`<b>Not yet.</b> The answer stays hidden until you pass, so use the lesson to find it. `}<a href="#" onclick="go(${i},${j});return false">Review: ${l.t}</a></div>`}};
S.qh=S.qh||{};S.qat=S.qat||{};S.rat=S.rat||{};S.rn=S.rn||{};S.nd=S.nd||{};
const ORD=n=>{const a=[...Array(n).keys()];for(let k=n-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
window.ORD=ORD;
const opts=(name,q)=>ORD(q[1].length).map(n=>`<label><input type="radio" name="${name}" value="${n}"> ${q[1][n]}</label>`).join('');
const flag=(name,q,key)=>{document.getElementsByName(name).forEach(r=>{const L=r.parentNode;L.classList.remove('right','wrong');if(key&&+r.value===q[2])L.classList.add('right');else if(r.checked&&+r.value!==q[2])L.classList.add('wrong')})};
// ---- quiz: one attempt decides; no free pass from an old best score ----
window.mark=mark=function(i){let s=0;const missed=[];
 const n=M[i].Q.length,ok0=[];
 M[i].Q.forEach((q,k)=>{const c=document.querySelector(`input[name=q${k}]:checked`);const good=!!c&&+c.value===q[2];ok0.push(good);if(good)s++;else missed.push([k,q])});
 const ok=s>=need(M[i]);
 const h=(S.qh[i]=S.qh[i]||[]);h.push(Math.round(100*s/n));if(h.length>3)h.shift();
 if(ok){S.quiz[i]=Math.max(S.quiz[i]||0,s);if(!S.qat[i]){S.qat[i]=Date.now();S.rat[i]=Date.now();S.rn[i]=0;S.nd[i]=Date.now()+GAPS[0]*DAY}}
 save();menu();
 document.querySelectorAll('.why,.nextstep').forEach(e=>e.remove());
 M[i].Q.forEach((q,k)=>flag('q'+k,q,ok));
 const lessons=new Set();missed.forEach(([k,q])=>{const w=rev(i,q,ok);lessons.add(w.j);const fs=document.getElementsByName('q'+k)[0]?.closest('fieldset');if(fs)fs.insertAdjacentHTML('afterend',w.html)});
 res.textContent=ok?`${s}/${n}: passed!`:`${s}/${n}: not yet (${need(M[i])} to pass). ${missed.length} question${missed.length>1?'s are':' is'} marked below. The answers stay hidden until you pass.`;
 const nx=nextOf(i,'q');const hist=h.length>1?` Your last ${h.length} tries: ${h.join('%, ')}%.`:'';
 const step=ok?(missed.length?`You passed. Before you move on, tap "Review" on the ${missed.length} you missed.`:'Clean sheet. Move on, and come back for a quick recap in a few days.'):`Not yet. Read the lesson${lessons.size>1?'s':''} marked "Review" below, then try the quiz again. Reading it once more beats guessing again.`;
 res.insertAdjacentHTML('afterend',`<div class="box nextstep" style="border-style:solid"><b>Your next step:</b> ${step}<span class="muted">${hist}</span><div class="nav2" style="margin-top:8px">${ok?`<button class="btn" onclick="go(${nx.join(',')})">${nx[0]===-1?'Finish: mixed review':'Next module'} →</button>`:`<button class="btn" onclick="go(${i},${[...lessons][0]||0})">Review the lesson</button> <button class="btn ghost" onclick="go(${i},'q')">New attempt (options reshuffle)</button>`}</div></div>`)};
// ---- mixed review (all modules) and spaced recap ----
let X=null;
const shuf=a=>ORD(a.length).map(k=>a[k]);
function pool(ids,per,n){const p=[];ids.forEach(i=>shuf(M[i].Q).slice(0,per).forEach(q=>p.push([i,q])));
 if(n&&p.length<n){const used=new Set(p.map(x=>x[1]));shuf(ids.flatMap(i=>M[i].Q.map(q=>[i,q])).filter(x=>!used.has(x[1]))).slice(0,n-p.length).forEach(x=>p.push(x))}
 return shuf(p).slice(0,Math.max(n||0,per*ids.length))}
function showMix(title,intro,ids,per,n,kind){const qs=pool(ids,per,n);X={qs,kind,ids};window.LPX=X;const v=document.getElementById('view');
 v.innerHTML=`<p class="muted">${title}</p><h2><span class="hl">${kind==='recap'?'Quick recap':'Mixed review'}</span></h2><p>${intro}</p><div class="quiz">${qs.map(([i,q],k)=>`<fieldset class="qset"><legend class="q">${k+1}. ${q[0]}</legend>`+opts('x'+k,q)+`</fieldset>`).join('')}</div><p id="xres" style="font-weight:700"></p><div class="nav2"><button class="btn" onclick="markMix()">Check answers</button></div>`}
window.markMix=function(){document.querySelectorAll('.why,.nextstep').forEach(e=>e.remove());
 const by={};let s=0;
 X.qs.forEach(([i,q],k)=>{const c=document.querySelector(`input[name=x${k}]:checked`),good=!!c&&+c.value===q[2];(by[i]=by[i]||{s:0,n:0});by[i].n++;if(good){by[i].s++;s++}});
 const n=X.qs.length,ids=Object.keys(by).map(Number);
 const modOK={};ids.forEach(i=>{modOK[i]=by[i].s/by[i].n>=.8});
 const ok=X.kind==='mix'?s>=Math.ceil(n*.8):ids.every(i=>modOK[i]);
 const lessons=[];
 X.qs.forEach(([i,q],k)=>{const key=X.kind==='mix'?ok:modOK[i];flag('x'+k,q,key);const c=document.querySelector(`input[name=x${k}]:checked`);if(!(c&&+c.value===q[2])){const w=rev(i,q,key);lessons.push([i,w.j]);document.getElementsByName('x'+k)[0].closest('fieldset').insertAdjacentHTML('afterend',w.html)}});
 const now=Date.now();
 if(X.kind==='mix'){S.mixOK=ok||S.mixOK;S.mixLast=Math.round(100*s/n)}
 else ids.forEach(i=>{if(modOK[i]){S.rat[i]=now;S.rn[i]=Math.min((S.rn[i]||0)+1,GAPS.length-1);S.nd[i]=now+GAPS[S.rn[i]]*DAY}else{S.nd[i]=now+DAY}});
 save();menu();
 const per=X.kind==='recap'?`<ul class="small" style="margin:.4em 0 0;padding-left:1.1em">${ids.map(i=>`<li>${M[i].t}: ${by[i].s}/${by[i].n} ${modOK[i]?'(credited, comes back later)':'(not credited, comes back tomorrow)'}</li>`).join('')}</ul>`:'';
 document.getElementById('xres').innerHTML=`${s}/${n}: ${ok?(X.kind==='mix'?'passed':'every module credited'):(X.kind==='mix'?'not yet, have another go (the answers stay hidden until you pass)':'some modules not credited yet')}${per}`;
 const nxt=ok?(X.kind==='mix'?'<button class="btn" onclick="go(-1,0)">See my certificate →</button>':'<button class="btn" onclick="go(0,0)">Back to the course</button>'):(lessons.length?`<button class="btn" onclick="go(${lessons[0][0]},${lessons[0][1]})">Review the first miss</button> <button class="btn ghost" onclick="${X.kind==='mix'?'go(-2,0)':'recap()'}">Try again with new questions</button>`:'');
 document.getElementById('xres').insertAdjacentHTML('afterend',`<div class="box nextstep" style="border-style:solid"><b>Your next step:</b> ${ok?(X.kind==='mix'?'You can claim your certificate.':'Recap done. These topics will come back again later, a bit further apart.'):'Open the "Review" links above, read the lesson once, then try again.'}<div class="nav2" style="margin-top:8px">${nxt}</div></div>`)};
const nextDue=i=>S.nd[i]!=null?S.nd[i]:(S.rat[i]||S.qat[i])+GAPS[Math.min(S.rn[i]||0,GAPS.length-1)]*DAY;
function dueIds(){const now=Date.now();return M.map((m,i)=>i).filter(i=>S.qat[i]&&now>=nextDue(i)).sort((a,b)=>nextDue(a)-nextDue(b))}
window.recap=function(){const d=dueIds().slice(0,MAXMOD);const ids=d.length?d:M.map((m,i)=>i).filter(i=>S.qat[i]);const use=ids.length?ids:M.map((m,i)=>i).slice(0,MAXMOD);S.cur=[-3,0];save();
 showMix('Spaced recap',`${PER} questions from each module that is due (${use.length} module${use.length>1?'s':''}). A module counts as recapped only if you get all of its ${PER} right, so a quick guess will not pass it. A module you miss comes back tomorrow.`,use,PER,0,'recap');menu()};
// ---- render and menu hooks ----
const _render=render;window.render=render=function(){const [i]=S.cur,v=document.getElementById('view');
 if(i===-2){showMix('Final step','Ten questions drawn from every module, shuffled. Mixing topics is harder than one quiz at a time, so it shows what you can really use. Pass with 80% or more.',M.map((m,k)=>k),1,10,'mix');return}
 if(i===-3){recap();return}
 _render();
 if(i===-1&&!S.mixOK&&v.querySelector('.cert')){v.innerHTML=`<h2>One last step</h2><p>You have finished every lesson and quiz. Before the certificate, take the mixed review: 10 questions from the whole course, 80% or more to pass.</p><div class="nav2"><button class="btn" onclick="go(-2,0)">Start the mixed review</button></div>`}};
const _menu=menu;window.menu=menu=function(){_menu();const d=dueIds(),el=document.getElementById('menu');
 const fin=[...el.querySelectorAll('h3')].find(h=>/Finish/.test(h.textContent));
 let h='';if(d.length)h+=`<button onclick="recap()" class="${S.cur[0]==-3?'on':''}">Quick recap (${d.length} due)</button>`;
 h+=`<button onclick="go(-2,0)" class="${S.cur[0]==-2?'on':''} ${S.mixOK?'done':''}">Mixed review</button>`;
 if(fin)fin.insertAdjacentHTML('afterend',h);else el.insertAdjacentHTML('beforeend',h)};
const _go=go;window.go=go=function(i,j){S.cur=[i,j];save();render();menu();window.scrollTo(0,0);const h=document.querySelector('#view h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
menu();render();
})();
