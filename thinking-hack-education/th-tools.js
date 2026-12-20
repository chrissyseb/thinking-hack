/* TH.E Parent Tools — plain JS, no libraries. © Christine Sebastian */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var money=function(x){var w=Math.round(x*100)%100===0;return '$'+x.toLocaleString('en-SG',{minimumFractionDigits:w?0:2,maximumFractionDigits:w?0:2})};
var T=(typeof window!=="undefined"?window:globalThis).THTools={
  alFromPct:function(p){return p>=90?1:p>=85?2:p>=80?3:p>=75?4:p>=65?5:p>=45?6:p>=20?7:8},
  pg:function(score,al){ /* al = [Eng,Maths,Sci,MT] */
    if(score<=20)return 'Posting Group 3.';
    if(score<=22)return 'Posting Group 3 or 2, depending on the subject ALs.';
    if(score<=24)return 'Posting Group 2.';
    if(score===25)return 'Posting Group 2 or 1, depending on the subject ALs.';
    if(score<=30)return (al[0]<=7&&al[1]<=7)?'Posting Group 1.':'Posting Group 1 needs AL7 or better in English and Maths; please speak to your child\'s school about options.';
    return 'Please speak to your child\'s school about the options for this score.'},
  fee:function(rate,perWeek,weeks,h){h=h||1.5;var per=rate*h,n=perWeek*weeks;return {line:h+' h × $'+rate+'/h = $'+per.toFixed(2)+'/lesson · '+n+' lessons/month × $'+per.toFixed(2)+'/lesson =',total:money(per*n)+'/month',trial:'Prefer to try first? One paid trial lesson: $'+per.toFixed(2)+', no commitment.',sum:h+' h × $'+rate+'/h = $'+per.toFixed(2)+'/lesson · '+n+' lessons/month × $'+per.toFixed(2)+'/lesson = '+money(per*n)+'/month'}},
  pace:function(min,marks,q){var m=min/marks;return {line:min+' min ÷ '+marks+' marks = '+m.toFixed(2)+' min per mark · '+q+' marks × '+m.toFixed(2)+' min =',total:'about '+(Math.round(m*q*2)/2)+' min'}}
};
if(typeof document==='undefined')return;
function pills(name,items,get,set){var box=$('[data-pills="'+name+'"]');if(!box)return;box.innerHTML='';items.forEach(function(lab,i){var b=document.createElement('button');b.type='button';b.textContent=lab;b.setAttribute('aria-pressed',get()===i);b.onclick=function(){set(i);$$('button',box).forEach(function(x,j){x.setAttribute('aria-pressed',j===i)})};box.appendChild(b)});}

/* PSLE */
var alSel=$$('[data-psle] select');alSel.forEach(function(s,i){for(var a=1;a<=8;a++){var o=new Option('AL'+a,a);s.add(o)}s.value=[3,2,2,3][i];s.onchange=psle});
function psle(){var al=alSel.map(function(s){return +s.value}),sc=al.reduce(function(a,b){return a+b},0);
  $('#psle-line').textContent=al.map(function(a){return 'AL'+a}).join(' + ')+' =';$('#psle-total').textContent='PSLE Score '+sc;$('#psle-pg').textContent=T.pg(sc,al)}
if(alSel.length)psle();
var pct=$('#pct');if(pct)pct.oninput=function(){var v=parseFloat(pct.value);$('#pct-out').textContent=(isNaN(v)||v<0||v>100)?'Type a score out of 100.':v+' out of 100 is AL'+T.alFromPct(v)+'.'};

/* L1R5 / ELR2B2 */
var G=['A1','A2','B3','B4','C5','C6','D7','E8','F9'];
var AGG={l1r5:{def:[3,2,3,3,4,4],note:function(s){return s<=20?'Within the JC entry limit of 20 points (before bonus points). Popular JCs usually need much lower.':'Above 20: JC needs an L1R5 of 20 or below. Millennia Institute or poly may fit; ask your school.'}},
 elr2b2:{def:[3,3,4,3,4],note:function(s){return s<=26?'Within the 26-point limit for most poly courses (before bonus points). Each course\'s cut-off is often lower.':'Above 26: most poly courses need 26 or below. Ask your school about the Polytechnic Foundation Programme or ITE routes.'}}};
Object.keys(AGG).forEach(function(k){var ss=$$('[data-agg="'+k+'"] select');if(!ss.length)return;
  ss.forEach(function(s,i){G.forEach(function(g,j){s.add(new Option(g+' ('+(j+1)+')',j+1))});s.value=AGG[k].def[i];s.onchange=run});
  function run(){var v=ss.map(function(s){return +s.value}),t=v.reduce(function(a,b){return a+b},0);$('#'+k+'-line').textContent=v.join(' + ')+' =';$('#'+k+'-total').textContent=t+' points';$('#'+k+'-note').textContent=AGG[k].note(t)}
  run()});

/* Fees (rates from the TH.E rate card) */
var L=[['P1–P4',65],['P5–P6 (PSLE)',70],['Sec 1–2',80],['Sec 3–4 (O‑Level)',85],['IP',100],['JC1',90],['JC2',95],['IB',105]],F=[1,2,3,4,5],W=[4,5],S={lvl:1,fq:0,wk:0};
function fee(){var hs=document.getElementById('fc-hours'),r=T.fee(L[S.lvl][1],F[S.fq],W[S.wk],hs?+hs.value:1.5);$('#fee-line').textContent=r.line;$('#fee-total').textContent=r.total;$('#fee-trial').textContent=r.trial}
if($('#fees')){pills('lvl',L.map(function(l){return l[0]+' · $'+l[1]+'/h'}),function(){return S.lvl},function(i){S.lvl=i;fee()});
pills('fq',F.map(function(f){return f+'× a week'}),function(){return S.fq},function(i){S.fq=i;fee()});
pills('wk',W.map(function(w){return w+' weeks'}),function(){return S.wk},function(i){S.wk=i;fee()});var hs0=document.getElementById('fc-hours');if(hs0)hs0.onchange=fee;fee()}

/* Pacing (current SEAB paper formats) */
var P=[['PSLE English Paper 1',70,55],['PSLE English Paper 2',110,95],['PSLE Maths Paper 1',60,45],['PSLE Maths Paper 2',90,55],['PSLE Science',105,100],['O-Level English Paper 2',110,50],['GP Paper 1',90,50],['GP Paper 2',90,50]],pm=$('#p-min'),pk=$('#p-marks'),pq=$('#p-q'),pi=4;
function pace(){var a=+pm.value,b=+pk.value,c=+pq.value;if(!(a>0&&b>0&&c>0)){$('#pace-line').textContent='Fill in all three boxes.';$('#pace-total').textContent='';return}var r=T.pace(a,b,c);$('#pace-line').textContent=r.line;$('#pace-total').textContent=r.total}
if(pm){var setP=function(i){pi=i;pm.value=P[i][1];pk.value=P[i][2];pace()};pills('paper',P.map(function(p){return p[0]}),function(){return pi},setP);setP(4);[pm,pk,pq].forEach(function(e){e.oninput=pace})}

/* Paper Match Finder (from the TH.E canvas) */
var BN=[
{label:'PSLE · Composition',look:'A clear plot that answers the picture prompt, shown through actions, senses and thoughts.',slip:'Telling the reader the feeling ("I was scared") instead of showing it.',fix:'One paragraph rewritten each week from telling to showing, marked against the content and language bands.',ex:'Weak: "I was scared." Stronger: "My breath caught and I pressed my back to the cold wall."',b:['PSLE','English','Writing / essays']},
{label:'PSLE · Synthesis & Transformation',look:'One sentence, exact meaning kept, correct grammar after the given words.',slip:'Tense or voice slips when changing active to passive.',fix:'Ten items a lesson, sorted by the rule they test, until each rule is automatic.',ex:'"The cat chased the mouse." → "The mouse was chased by the cat." (not "is chased")',b:['PSLE','English','Not sure yet']},
{label:'PSLE · Maths problem sums',look:'The right heuristic and every line of working for method marks.',slip:'Jumping to an answer and losing method marks.',fix:'Name the heuristic before solving; timed Paper 2 sets with a 2-minute rule.',ex:'Write "Units method: 3u = 45, 1u = 15" before computing, so the method mark is safe even if the final answer slips.',b:['PSLE','Maths','Problem sums']},
{label:'O-Level SS · SBQ reliability',look:'Reliability tested against other sources and context, not only the author.',slip:'Judging a source by provenance alone.',fix:'Cross-referencing drills: check the claim, then the context, then the provenance.',ex:'Weak: "reliable because the author is an official." Stronger: "not fully reliable, as Source B shows protests and the speech was made to win votes."',b:['O-Level','Social Studies','Source questions (SBQ)']},
{label:'O-Level English · Summary',look:'Relevant points in the student\'s own words, within the word limit.',slip:'Lifting phrases straight from the passage.',fix:'Paraphrase practice point by point, then timed summaries against the scheme.',ex:'Passage: "gripped by a sense of unease that refused to lift" → own words: "stayed worried for a long time".',b:['O-Level','English','Comprehension']},
{label:'A-Level GP · Paper 2 AQ',look:'An evaluation of the writers\' views against Singapore society, with examples.',slip:'Describing Singapore instead of evaluating the claim.',fix:'A fixed structure: claim, Singapore evidence, agree or qualify, and why.',ex:'Weak: "Singapore has many policies." Stronger: "Only partly true here: POFMA tackles falsehoods, but laws alone cannot build trust in news."',b:['A-Level','General Paper','GP Paper 2 AQ']},
{label:'PSLE · Science open-ended',look:'The concept named with the exact keyword, linked step by step to the observation.',slip:'Right idea, vague words ("it gets hot") instead of the keyword.',fix:'Concept-to-keyword cards and cause-and-effect chains for every experiment.',ex:'Weak: "the water gets hot." Stronger: "the metal is a good conductor of heat, so heat is transferred to the water faster."',b:['PSLE','Science','Open-ended answers']},
{label:'O-Level Literature · Unseen poetry',look:'A clear reading of the poem, supported by quotation, technique and effect.',slip:'Spotting devices without explaining their effect.',fix:'A fixed unseen routine: first reading, structure, imagery, tone, then argue.',ex:'Weak: "the poet uses a metaphor." Stronger: "calling the city a cage makes the speaker\'s longing for escape feel physical."',b:['O-Level','Literature','Writing / essays']}],bi=0;
function bn(){var b=BN[bi];$('#bn-look').textContent=b.look;$('#bn-slip').textContent=b.slip;$('#bn-fix').textContent=b.fix;$('#bn-ex').textContent=b.ex}
if($('#finder')){pills('bn',BN.map(function(b){return b.label}),function(){return bi},function(i){bi=i;bn()});bn();
$('#bn-go').onclick=function(){var b=BN[bi].b;$('#b-exam').value=b[0];$('#b-subj').value=b[1];$('#b-need').value=b[2];brief()}}

/* Brief → WhatsApp */
var go=$('#b-go');function brief(){var t='Hi Christine, I\'d like a TH.E Specialist. Exam: '+$('#b-exam').value+'. Subject: '+$('#b-subj').value+'. Needs most help with: '+$('#b-need').value+'.';go.href='https://wa.me/6590030002?text='+encodeURIComponent(t)}
if(go){['#b-exam','#b-subj','#b-need'].forEach(function(s){$(s).onchange=brief});brief()}
})();
if(typeof module!=='undefined')module.exports=globalThis.THTools;
