/* TH.E Anywhere: header polish. Four main tabs (Learn, Practice, Progress, Classes) plus More. Runs after every other script. */
(function(){
const nav=document.querySelector('header nav');if(!nav)return;
const lab={home:'Learn',wall:'Practice',progress:'Progress',class:'Classes'};
const main=['home','wall','progress','class'],more=['diag','awards','parent','tutor','plans'];
function build(){
 const btn={};nav.querySelectorAll('button[data-v]').forEach(b=>{btn[b.dataset.v]=b});
 if(!btn.home)return;
 Object.entries(lab).forEach(([k,t])=>{if(btn[k])btn[k].textContent=t});
 const det=document.createElement('details');det.className='more';
 const sum=document.createElement('summary');sum.textContent='More';det.appendChild(sum);
 const list=document.createElement('div');list.className='morelist';det.appendChild(list);
 const names={diag:'Diagnostic',awards:'Awards',parent:'Parent report',tutor:'Tutor tools',plans:'Membership'};
 more.forEach(k=>{if(btn[k]){btn[k].textContent=names[k];list.appendChild(btn[k])}});
 const sp=document.createElement('a');sp.href='https://thinking-hack.vercel.app/resources';sp.textContent='Study packs';list.appendChild(sp);
 const srch=document.getElementById('srch');
 main.forEach(k=>{if(btn[k])nav.insertBefore(btn[k],srch||null)});
 nav.insertBefore(det,srch||null);
 det.addEventListener('click',e=>{if(e.target.closest('.morelist button,.morelist a'))setTimeout(()=>{det.open=false},0)});
 document.addEventListener('click',e=>{if(det.open&&!det.contains(e.target))det.open=false});
 /* keep "More" highlighted when one of its pages is active */
 const sync=()=>{det.classList.toggle('active',!!list.querySelector('button.on'))};
 new MutationObserver(sync).observe(list,{subtree:true,attributes:true,attributeFilter:['class']});sync();
}
build();
/* page heading level: the band owns the h1 on the home view */
const app=document.getElementById('app');
if(app)new MutationObserver(()=>{const bd=app.querySelector('.skl-band');if(bd&&app.firstElementChild!==bd)app.prepend(bd);app.querySelectorAll('h1').forEach(h=>{if(!h.hasAttribute('role')){h.setAttribute('role','heading');h.setAttribute('aria-level','2')}})}).observe(app,{childList:true});
})();
/* inner views: brand the page heading with a highlighter mark (home keeps its own band) and label empty fields */
(function(){const app=document.getElementById('app');if(!app)return;
const cls=['','sky','berry','moss'];let busy=false;
/* powers written as 10^-6 or x^2 display as real superscripts */
const RXS=/([0-9a-zA-Z)\]])\^(-?[0-9]+|[a-z])(?![0-9a-zA-Z])/;
function sup(root){const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>RXS.test(n.nodeValue)&&!n.parentElement.closest('svg,textarea,input,script,style,code,.prompt')?1:2});const hit=[];let n;while(n=tw.nextNode())hit.push(n);
 hit.forEach(n=>{const f=document.createDocumentFragment();let t=n.nodeValue,m;while(m=t.match(RXS)){const i=m.index+m[1].length;f.append(t.slice(0,i));const e=document.createElement('sup');e.textContent=m[2].replace('-','\u2212');f.append(e);t=t.slice(i+1+m[2].length)}f.append(t);n.replaceWith(f)})}
function pass(){if(busy)return;busy=true;
 app.querySelectorAll('h1').forEach(h=>{if(h.closest('.skl-band')||h.querySelector('.hl')||h.children.length)return;
  const t=h.textContent.trim();if(!t)return;const w=t.split(/\s+/);const n=w.length>3?2:1;
  const head=w.slice(0,-n).join(' '),tail=w.slice(-n).join(' ');let k=0;for(const c of t)k+=c.charCodeAt(0);
  h.textContent='';if(head)h.append(head+' ');const s=document.createElement('span');s.className='hl '+cls[k%4];s.textContent=tail;h.append(s)});
 const eo=document.getElementById('eout');if(eo&&!eo.placeholder)eo.placeholder='Your progress file appears here after you tap Make my progress file';
 sup(app);
 busy=false}
new MutationObserver(pass).observe(app,{childList:true,subtree:true});pass();
})();
