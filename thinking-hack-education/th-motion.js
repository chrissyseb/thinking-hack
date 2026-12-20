(function(){var d=document,h=d.documentElement;if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var sel=".card,.pack,.co,.plan,.scene,.stat,.ledger li,.idx-list li,.time li,.script,.path";
var rv=[].slice.call(d.querySelectorAll(sel)).filter(function(e){return !e.closest("header,.th-header,.th-footer,form")});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.12});
rv.forEach(function(e,i){e.classList.add("rv");e.style.transitionDelay=(i%4)*70+"ms";io.observe(e)});
[].slice.call(d.querySelectorAll(".hl")).forEach(function(e){io.observe(e)});
/* fail-safe: hidden state only applies once the observer is live; anything already on screen, or printed, is shown at once */
h.classList.add("js");
setTimeout(function(){[].slice.call(d.querySelectorAll(".hl,.rv")).forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add("in")})},60);
window.addEventListener("beforeprint",function(){[].slice.call(d.querySelectorAll(".hl,.rv")).forEach(function(e){e.classList.add("in")})});
})();
(function(){var d=document;if(!("MutationObserver" in window)||!d.documentElement.classList.contains("js"))return;
function mark(n){if(n.nodeType!==1)return;var l=n.matches&&n.matches(".hl")?[n]:[];l=l.concat([].slice.call(n.querySelectorAll?n.querySelectorAll(".hl:not(.in)"):[]));if(l.length)setTimeout(function(){l.forEach(function(e){e.classList.add("in")})},80)}
new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,mark)})}).observe(d.body||d.documentElement,{childList:true,subtree:true});})();
/* keep the floating WhatsApp button off forms, so it never covers fields, errors or confirmations */
(function(){var w=document.querySelector(".th-wa"),f=document.querySelectorAll("form");if(!w||!f.length||!("IntersectionObserver" in window))return;
var s=document.createElement("style");s.textContent=".th-wa.th-hide{opacity:0!important;pointer-events:none!important;transform:translateY(12px)!important}";document.head.appendChild(s);
var on=new Set();var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on.add(e.target):on.delete(e.target)});w.classList.toggle("th-hide",on.size>0)},{threshold:0.05});
[].forEach.call(f,function(x){io.observe(x)});
var ok=document.getElementById("ok"),er=document.getElementById("err");[ok,er].forEach(function(x){if(x)io.observe(x)});})();
