// TH.E Anywhere: compact question-bank helper. A skill = rows of [stem, correct, [3 wrong], why, optional passage].
// Each question is original, has exactly one correct choice, and shuffles its choices. Thinking Hack™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const card=(t)=>`<div style="border:2px solid #191A18;border-radius:12px;padding:12px 14px;margin:6px 0 14px;background:#FFD0401A;line-height:1.55">${t}</div>`;
G.BK=function(subj,lvl,id,topic,name,pre,rows,o={}){const fx=G.BKFIX&&G.BKFIX[id];if(fx)rows=rows.map((r,i)=>fx[i]?[r[0],fx[i][0],fx[i][1],...r.slice(3)]:r);return{id,lvl,topic,name,pre,t:o.t||25,subj,visual:'passage',rows,
 gen(){const r=rows[R(0,rows.length-1)];const ok=r[1],opts=sh([ok,...r[2]]);const i=opts.indexOf(ok);
  return{m:{s:r[0]},q:r[0],pic:r[4]?card(r[4]):undefined,choices:opts,a:String(i),chk:v=>String(v)===String(i),steps:[r[3],`Answer: ${ok}`]}}}};
G.BKpush=function(arr){if(typeof S!=='undefined')S.push(...arr);if(typeof module!=='undefined')module.exports=arr};
})(typeof window!=='undefined'?window:globalThis);
