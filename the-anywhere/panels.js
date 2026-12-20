// TH.E Anywhere: picture / passage panels for curriculum skills that have no picture of their own.
// English: the sentence in a highlighted card. Humanities: a styled source card. Science: a topic diagram.
// Maths (Sec): a number line, polygon, triangle, road or bag picture from the question's own numbers, else a working card.
// Loads after the curriculum files and before visuals.js. Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(G){
const K={y:'#FFD040',o:'#FF9C4C',p:'#D94EAD',m:'#D94EAD',v:'#A666D8',b:'#5E96E3',t:'#3ECECE',g:'#7BD974',ink:'#191A18',paper:'#FFFDF6'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const T=(x,y,s,e='')=>`<text x="${x}" y="${y}" fill="${K.ink}" ${e}>${esc(s)}</text>`;
const sv=(w,h,b,alt)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}" style="max-width:${w}px;width:100%;display:block;margin:4px 0" font-family="TH Sans" font-size="14">${b}</svg>`;
const GROUP={Maths:'Maths',Science:'Science',Physics:'Science',Chemistry:'Science',Biology:'Science','General Paper':'English',English:'English','Social Studies':'Humanities',History:'Humanities',Geography:'Humanities',Literature:'Humanities'};
G.subjGroup=s=>GROUP[s&&s.subj||'Maths']||'Maths';

// ---------- English: sentence card with the blank or the key sentence highlighted ----------
function english(s,g){const q=g.q;let sent=null,lead='Read the sentence';const m=q.match(/["“]([^"”]{6,})["”]/);
 if(m)sent=m[1];else if(/_{3,}/.test(q))sent=q.replace(/^[^:]{0,60}:\s*/,'');else{const k=q.split(/[:?]\s+/);sent=k.length>1?k.slice(1).join(': '):q;lead='Look closely'}
 const body=esc(sent).replace(/_{3,}/g,'<span class="gap" aria-label="blank">&nbsp;?&nbsp;</span>').replace(/\(([a-z ]{2,20})\)/g,'<span class="hint">($1)</span>');
 return `<div class="pcard en"><span class="pk">${lead}</span><p>${body}</p></div>`}

// ---------- Humanities: styled source card ----------
function humanities(s,g){const isHist=/History/.test(s.subj);const lab=isHist?'History skill card':'Social Studies skill card';
 const tip={'fact or opinion':'A fact can be checked against evidence. An opinion shows a judgement or feeling.','order':'Put events on a timeline: earliest on the left, latest on the right.','primary or secondary':'A primary source comes from the time of the event. A secondary source was made later, looking back.','PEEL':'Point → Explain with Evidence → Link back to the question.','explained factor':'The best answer explains HOW the factor led to the outcome, with evidence.','globalisation':'Drivers of globalisation make it easier for goods, people, money and ideas to move between countries.'};
 const key=Object.keys(tip).find(k=>s.name.toLowerCase().includes(k.toLowerCase()))||'';
 const ev=/order/.test(s.name)&&g.choices?`<ol class="tl">${g.choices.map(c=>`<li>${esc(c.replace(/<[^>]+>/g,''))}</li>`).join('')}</ol><p class="mute" style="margin:6px 0 0;font-size:13px">These events are listed in a mixed-up order.</p>`:'';
 return `<div class="pcard src"><span class="pk">${lab}</span><b>${esc(s.name.replace(/^[A-Za-z ]+: /,''))}</b><p>${esc(tip[key]||'Read the question, then test each option against the evidence.')}</p>${ev}</div>`}

// ---------- Science: topic diagrams ----------
const leaf=(x,y)=>`<path d="M${x},${y} q24,-30 48,0 q-24,30 -48,0z" fill="${K.g}" stroke="${K.ink}"/><line x1="${x}" y1="${y}" x2="${x+48}" y2="${y}" stroke="${K.ink}"/>`;
function particles(x,y,kind,lab){let o=`<rect x="${x}" y="${y}" width="90" height="80" rx="10" fill="#fff" stroke="${K.ink}"/>`;const pts=kind==='s'?[...Array(12)].map((_,i)=>[x+16+(i%4)*19,y+18+Math.floor(i/4)*20]):kind==='l'?[[18,60],[34,62],[50,60],[66,62],[26,46],[44,48],[60,46],[74,58],[20,30]].map(([a,b])=>[x+a,y+b]):[[14,16],[60,22],[34,40],[74,56],[20,64],[50,62]].map(([a,b])=>[x+a,y+b]);
 pts.forEach(([a,b])=>o+=`<circle cx="${a}" cy="${b}" r="7" fill="${K.b}" stroke="${K.ink}"/>`);return o+T(x+45,y+100,lab,'text-anchor="middle" font-weight="700"')}
const SCI={
 'XS-P5-01':()=>sv(360,124,particles(10,6,'s','solid')+T(108,50,'⇄','font-size="22"')+particles(135,6,'l','liquid')+T(233,50,'⇄','font-size="22"')+particles(260,6,'g','gas'),'particles in a solid, a liquid and a gas'),
 'XS-P3-13':(g)=>sv(340,120,`<rect x="20" y="40" width="70" height="40" fill="${K.m}" stroke="${K.ink}"/><rect x="90" y="40" width="70" height="40" fill="${K.b}" stroke="${K.ink}"/>`+T(50,66,'N','font-weight="700"')+T(120,66,'S','font-weight="700"')+[0,1,2].map(i=>`<path d="M170,${48+i*12} q30,-8 60,0" fill="none" stroke="${K.ink}" stroke-dasharray="4 4"/>`).join('')+`<circle cx="270" cy="60" r="24" fill="${K.y}" stroke="${K.ink}"/>`+T(270,66,'?','text-anchor="middle" font-weight="700" font-size="20"')+T(170,110,'Does the magnet pull it?','text-anchor="middle"'),'bar magnet and an object'),
 'XS-P4-04':(g)=>{const o=g.m&&g.m.objs||[['object A',70],['object B',30]];const hot=o[0][1]>=o[1][1]?0:1;const th=(x,t,l)=>`<rect x="${x}" y="14" width="16" height="80" rx="8" fill="#fff" stroke="${K.ink}"/><rect x="${x+3}" y="${90-t*0.75}" width="10" height="${t*0.75+1}" rx="5" fill="${t>45?K.o:K.b}"/>`+T(x+8,112,t+'°C','text-anchor="middle" font-weight="700"')+T(x+8,132,l.length>22?l.slice(0,21)+'…':l,'text-anchor="middle" font-size="12"');
  return sv(340,140,th(70,o[0][1],o[0][0])+th(250,o[1][1],o[1][0])+`<path d="M${hot?236:100},54 L${hot?104:232},54" stroke="${K.o}" stroke-width="4" marker-end="url(#ha)"/><defs><marker id="ha" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8z" fill="${K.o}"/></marker></defs>`+T(170,44,'heat flows','text-anchor="middle" font-size="12"'),'two thermometers showing heat flow')},
 'XS-P6-01':()=>sv(360,90,['Energy in','→','Device','→','Energy out'].map((w,i)=>i%2?T(78+(i-1)*70,52,'→','font-size="22"'):`<rect x="${4+i*70}" y="24" width="92" height="44" rx="12" fill="${[K.y,0,K.t,0,K.g][i]}66" stroke="${K.ink}"/>`+T(50+i*70,51,w,'text-anchor="middle" font-size="13" font-weight="700"')).join(''),'energy conversion flow'),
 'XS-P6-06':()=>sv(360,110,[['Sun',K.y],['Producer',K.g],['Consumer',K.o],['Decomposer',K.v]].map(([w,c],i)=>`<rect x="${4+i*90}" y="30" width="80" height="44" rx="22" fill="${c}88" stroke="${K.ink}"/>`+T(44+i*90,57,w,'text-anchor="middle" font-size="13" font-weight="700"')+(i<3?T(84+i*90,58,'→','font-size="14"'):'')).join('')+T(180,100,'Arrows show how energy passes along','text-anchor="middle" font-size="12"'),'food chain roles'),
 'XS-P3-10':()=>{const st=['egg','larva','pupa','adult'];let o='';st.forEach((w,i)=>{const a=-Math.PI/2+i*Math.PI/2,x=170+90*Math.cos(a),y=95+62*Math.sin(a);o+=`<rect x="${x-42}" y="${y-15}" width="84" height="30" rx="15" fill="${[K.y,K.g,K.t,K.o][i]}88" stroke="${K.ink}"/>`+T(x,y+5,w,'text-anchor="middle" font-size="13"')});return sv(340,190,o+T(170,100,'↻','text-anchor="middle" font-size="30"'),'life cycle stages')},
 'XS-P5-03':()=>sv(360,110,[['wind','≋',K.t],['water','〜',K.b],['animals','✿',K.o],['splitting','✦',K.y]].map(([w,s,c],i)=>`<circle cx="${45+i*90}" cy="44" r="30" fill="${c}66" stroke="${K.ink}"/>`+T(45+i*90,52,s,'text-anchor="middle" font-size="22"')+T(45+i*90,96,w,'text-anchor="middle" font-size="13" font-weight="700"')).join(''),'four ways seeds are dispersed')};
function science(s,g){if(SCI[s.id])return SCI[s.id](g);
 const t=/plant|flower|fung/i.test(s.name)?'plants':/animal|adapt/i.test(s.name)?'animals':/material/i.test(s.name)?'materials':'observe';
 const icon={plants:leaf(40,60)+`<line x1="64" y1="60" x2="64" y2="104" stroke="${K.ink}" stroke-width="3"/>`+`<circle cx="64" cy="30" r="14" fill="${K.m}" stroke="${K.ink}"/>`,animals:`<ellipse cx="64" cy="66" rx="40" ry="26" fill="${K.o}88" stroke="${K.ink}"/><circle cx="104" cy="46" r="16" fill="${K.o}88" stroke="${K.ink}"/><circle cx="110" cy="42" r="3" fill="${K.ink}"/>`,materials:[K.b,K.y,K.g,K.v].map((c,i)=>`<rect x="${14+(i%2)*52}" y="${14+Math.floor(i/2)*46}" width="46" height="40" rx="8" fill="${c}88" stroke="${K.ink}"/>`).join(''),observe:`<circle cx="60" cy="56" r="34" fill="#fff" stroke="${K.ink}" stroke-width="4"/><line x1="84" y1="80" x2="116" y2="112" stroke="${K.ink}" stroke-width="8" stroke-linecap="round"/>`}[t];
 const lines={plants:['Look at the parts','and how it reproduces.'],animals:['Look at body covering,','breathing and young.'],materials:['Match each property','to what the object does.'],observe:['Observe, compare,','then classify.']}[t];
 return sv(360,124,`<rect x="2" y="2" width="356" height="120" rx="14" fill="${K.y}22" stroke="${K.ink}"/><g transform="translate(10,4)">${icon}</g>`+T(160,52,lines[0],'font-weight="700"')+T(160,76,lines[1]),s.name)}

// ---------- Maths (Sec): pictures from the question's numbers, else a working card ----------
function maths(s,g){const m=g.m||{},vp=G.vizParts;try{
 if(s.id==='XM-S1-05'&&vp){const lo=Math.min(0,m.a,m.a+(m.add?m.b:-m.b))-2,hi=Math.max(0,m.a,m.a+(m.add?m.b:-m.b))+2;const st=Math.max(1,Math.ceil((hi-lo)/16));return vp.nlV({min:Math.floor(lo/st)*st,max:Math.ceil(hi/st)*st,step:st,marks:[{v:m.a,t:String(m.a)},{v:0,t:'0'}]})}
 if(s.id==='XM-S1-27'&&m.n){const n=m.n,R=70,cx=110,cy=90;const pts=[...Array(n)].map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[cx+R*Math.cos(a),cy+R*Math.sin(a)]});return sv(240,180,`<polygon points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${K.y}55" stroke="${K.ink}" stroke-width="2"/>`+T(cx,cy+5,n+' equal sides','text-anchor="middle" font-weight="700"'),`regular polygon with ${n} sides`)}
 if(s.id==='XM-S2-13'&&m.a){return sv(300,170,`<polygon points="30,140 250,140 30,30" fill="${K.t}33" stroke="${K.ink}" stroke-width="2"/>`+T(130,160,m.b+' cm')+T(4,90,m.a+' cm')+T(148,78,m.c+' cm')+T(40,130,'?','font-weight="700"'),'triangle with three sides')}
 if(s.id==='XM-S1-12'&&m.s1){return sv(380,90,`<line x1="20" y1="44" x2="360" y2="44" stroke="${K.ink}" stroke-width="3"/><line x1="190" y1="34" x2="190" y2="54" stroke="${K.ink}"/>`+[20,190,360].map(x=>`<circle cx="${x}" cy="44" r="6" fill="${K.y}" stroke="${K.ink}"/>`).join('')+T(105,30,`${m.s1} km/h · ${m.t1} h`,'text-anchor="middle"')+T(275,30,`${m.s2} km/h · ${m.t2} h`,'text-anchor="middle"')+T(190,78,'average speed = total distance ÷ total time','text-anchor="middle" font-size="12"'),'two-part journey')}
 if(s.id==='XM-S2-17'&&m.b){const C={red:K.p,blue:K.b,green:K.g};let o=`<path d="M40,30 Q30,140 120,150 Q210,140 200,30z" fill="#fff" stroke="${K.ink}" stroke-width="2"/>`,k=0;[['red',m.r],['blue',m.b],['green',m.g]].forEach(([c,n])=>{for(let i=0;i<n;i++,k++)o+=`<circle cx="${70+(k%7)*16}" cy="${60+Math.floor(k/7)*16}" r="7" fill="${C[c]}" stroke="${K.ink}"/>`});
  return sv(360,160,o+T(222,60,`red: ${m.r}`)+T(222,84,`blue: ${m.b}`)+T(222,108,`green: ${m.g}`),'bag of marbles')}
 }catch(e){}
 const ex=(g.q.match(/:\s*(.+)$/)||g.q.match(/([^.?]*[=×÷+−^²][^.?]*)/)||[])[1]||s.name;
 return `<div class="pcard ma"><span class="pk">Working</span><p class="mx">${esc(ex.replace(/\s*\(type like[^)]*\)/,'').trim())}</p><p class="mute" style="margin:6px 0 0;font-size:13px">${esc(s.topic)} · show each step</p></div>`}

G.PANEL=function(s,g){try{const k=G.subjGroup(s);return k==='English'?english(s,g):k==='Humanities'?humanities(s,g):k==='Science'?science(s,g):maths(s,g)}catch(e){return ''}};
})(typeof window!=='undefined'?window:globalThis);
