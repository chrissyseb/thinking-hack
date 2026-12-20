// TH.E Anywhere: mastery and recap rules in one testable file (no DOM). Loaded before the main script.
// Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
const DAY=864e5;
// Recap gaps grow gradually (days): first recap 2 days after mastering, then 5, 10, 21, 45.
const GAPS=[2,5,10,21,45];
const WIN=50,NEED=.8,NEED_BIN=.87,MINDAYS=2,MINPERDAY=5,LOG_KEEP=80,WARM=10,MINLIFE=50;
const dayOf=ts=>{const d=new Date(ts);return d.getFullYear()*400+d.getMonth()*32+d.getDate()};
// score: gentle at the top (a miss costs at most 3 points above 90) so young children are not punished for one slip
function scoreAfter(p,ok,tier){const s=p.s;
 if(ok){let g=s<50?10:s<70?7:s<80?5:s<90?3:2;if(tier===1)g=Math.max(1,Math.floor(g/2));return Math.min(100,s+g)}
 const d=s<50?3:s<70?4:s<80?5:s<90?6:3;return Math.max(0,s-d)}
// entries in p.log: [timestamp, 1|0, seconds, tier]. Warm-up (tier 1) answers never count toward mastery.
// MASTERY RULE (tuned by simulation, see VERIFY.md): all of these must hold on Core-or-harder answers:
//  1. at least 50 answers after a 10-answer learning phase, and 80%+ correct across all of them (lifetime, so a lucky streak is not enough)
//  2. 85%+ over the last 50, 17 of the last 20, and a Wilson 90% lower bound of 80% over the last 40
//  3. answers on at least 2 different days (5+ each), with each of the two latest days at 80%+
//  4. last 10 answers at 80%+ and the average time of the last 10 within 1.5x target
// Binary (2-choice) skills use the same rule at +7 points, because a 50% guesser gets half right.
const coreLog=p=>(p.log||[]).filter(e=>(e[3]||2)>=2);
const wilson=(k,n,z)=>{if(!n)return 0;const q=k/n,z2=z*z;return (q+z2/(2*n)-z*Math.sqrt(q*(1-q)/n+z2/(4*n*n)))/(1+z2/n)};
const sum=a=>a.reduce((x,e)=>x+(Array.isArray(e)?e[1]:e),0);
function evidence(p,o){o=o||{};const bump=o.binary?.07:0;const all=coreLog(p),L40=all.slice(-40),L50=all.slice(-50),L20=all.slice(-20),L10=all.slice(-10);
 const byDay={};L40.forEach(e=>{const d=dayOf(e[0]);(byDay[d]=byDay[d]||[]).push(e[1])});
 const days=Object.keys(byDay).filter(d=>byDay[d].length>=MINPERDAY).sort((a,b)=>a-b);
 const dayAcc=d=>byDay[d].reduce((a,b)=>a+b,0)/byDay[d].length;
 const last2=days.slice(-2),life=(p.ln||0)?(p.lk||0)/p.ln:0;
 return{n:all.length,lifeN:p.ln||0,life,need:.8+bump,acc50:L50.length?sum(L50)/L50.length:0,k20:sum(L20),n20:L20.length,lb40:wilson(sum(L40),L40.length,1.28),n40:L40.length,days:days.length,last2ok:last2.length>=2&&last2.every(d=>dayAcc(d)>=.8+bump),acc10:L10.length?sum(L10)/L10.length:0,avg:L10.length?L10.reduce((a,e)=>a+(e[2]||0),0)/L10.length:0,bump}}
function canMaster(p,o){o=o||{};const e=evidence(p,o),b=e.bump;
 if(e.lifeN<MINLIFE)return{ok:false,why:`Mastery is earned over time: ${Math.max(0,MINLIFE-e.lifeN)} more Core-or-harder answers to go (the first ${WARM} are a learning phase).`,e};
 if(e.days<MINDAYS)return{ok:false,why:`Almost mastered. Mastery also needs steady answers on at least ${MINDAYS} different days, so come back tomorrow and keep it up.`,e};
 if(e.life<e.need)return{ok:false,why:`Mastery needs ${Math.round(e.need*100)}% or more correct across your practice on this skill (you are on ${Math.round(e.life*100)}%). Keep going, accuracy first.`,e};
 if(e.acc50<.85+b||e.k20<Math.ceil((.85+b)*20)||e.lb40<.8+b)return{ok:false,why:`Nearly there: you are on ${Math.round(e.acc50*100)}% over your last 50, and mastery needs it steady at ${Math.round((.85+b)*100)}% or more.`,e};
 if(!e.last2ok)return{ok:false,why:'Your two most recent days were not both at 80% or more, so mastery waits for one more steady day.',e};
 if(e.acc10<.8)return{ok:false,why:'Your last 10 answers were not quite steady enough yet. Keep going.',e};
 if(o.t&&e.avg>o.t*1.5)return{ok:false,why:`Accurate! Now get a little faster: your recent average is ${e.avg.toFixed(0)}s, target ${o.t}s.`,e};
 return{ok:true,e}}
// record one answer and return what happened
function answer(p,ok,secs,tier,o,now){o=o||{};now=now||Date.now();tier=tier||2;
 p.log=p.log||[];p.log.push([now,ok?1:0,Math.round(secs*10)/10,tier]);if(p.log.length>LOG_KEEP)p.log.splice(0,p.log.length-LOG_KEEP);
 const res={note:'',mastered:false,recap:null,reopened:false};
 const wasMastered=!!p.mAt&&!p.lost;
 if(tier>=2){p.cn=(p.cn||0)+1;if(p.cn>WARM){p.ln=(p.ln||0)+1;p.lk=(p.lk||0)+(ok?1:0)}}
 let ns=scoreAfter(p,ok,tier);

 if(wasMastered){ // this is a recap answer: it feeds the recap session for today
  const d=dayOf(now);if(p.rcDone===d)return Object.assign(res,{ns:100});
  if(p.rcDay!==d){p.rcDay=d;p.rcN=0;p.rcOk=0}p.rcN++;if(ok)p.rcOk++;
  if(!ok){p.nd=now+DAY;p.rf=(p.rf||0)+1;p.refresh=true;res.recap='miss'}
  if(p.rcN>=3){const a=p.rcOk/p.rcN;
   if(a>=.8&&!p.rcDone){p.rcDone=d;p.rv=(p.rv||0)+1;p.nd=now+GAPS[Math.min(p.rv,GAPS.length-1)]*DAY;p.refresh=false;ns=100;res.recap='pass';res.note=`Recap passed. This skill will come back in ${GAPS[Math.min(p.rv,GAPS.length-1)]} days.`}
   else if(a<.6&&p.rcN>=4){p.lost=1;p.mAt=0;p.refresh=false;p.cn=0;p.ln=0;p.lk=0;p.log=[];ns=Math.min(ns,79);res.reopened=true;res.recap='reopened';res.note='This one slipped since you mastered it, so it is open again. A few more days of practice will bring it back.'}}
  else if(p.refresh&&ok&&p.s>=100)ns=Math.max(ns,97);
  if(p.rcDone===d&&!res.reopened)ns=Math.max(ns,100);
  return Object.assign(res,{ns:Math.min(ns,res.reopened?79:100)})}
 // normal learning: cap at 99 unless the mastery evidence rule is satisfied
 if(ns>=100){const m=canMaster(p,o);if(!m.ok){ns=99;res.note=m.why}else{res.mastered=true;p.mAt=now;p.lost=0;p.rv=0;p.rcDay=dayOf(now);p.rcDone=dayOf(now);p.rcN=0;p.rcOk=0;p.nd=now+GAPS[0]*DAY;p.refresh=false}}
 res.ns=ns;return res}
// skills whose recap is due (mastered and past their next-due time) or flagged for a refresh
function dueList(S,prog,now){now=now||Date.now();return S.filter(s=>{const p=prog(s.id);return p.mAt&&!p.lost&&p.nd&&now>=p.nd})}
function refreshList(S,prog){return S.filter(s=>{const p=prog(s.id);return p.refresh&&p.mAt&&!p.lost})}
// legacy progress (from before this rule): a skill already at 100 stays mastered; schedule its first recap
function migrate(p,now){now=now||Date.now();if(p.s>=100&&!p.mAt){p.mAt=p.mAt||now;p.rv=0;p.nd=now+GAPS[0]*DAY}if(!p.log)p.log=[];return p}
G.THEMastery={GAPS,WIN,NEED,NEED_BIN,MINDAYS,MINPERDAY,WARM,MINLIFE,wilson,dayOf,scoreAfter,evidence,canMaster,answer,dueList,refreshList,migrate,DAY};
if(typeof module!=='undefined')module.exports=G.THEMastery;
})(typeof window!=='undefined'?window:globalThis);
