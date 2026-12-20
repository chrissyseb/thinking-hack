// TH.E Anywhere: maths visual engine. Every question's picture is built from that question's own numbers.
// Thinking Hack™ · © Christine Sebastian, all rights reserved, no copying.
// VIS[id](m,g,st,N): st=0 question picture; st=1..N picture for worked step st (N = number of steps, last = full solution).
(function(G){
const K={y:'#FFD040',o:'#FF9C4C',p:'#D94EAD',m:'#D94EAD',v:'#A666D8',b:'#5E96E3',t:'#3ECECE',g:'#7BD974',ink:'#191A18',paper:'#FFFDF6'};
const HEX=[K.y,K.o,K.p,K.m,K.v,K.b,K.t,K.g];
const ROW=[K.b,K.o,K.g,K.m,K.t,K.v,K.y,K.p];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const f2=x=>String(+(+x).toFixed(4));
const fm=c=>'$'+(c/100).toFixed(2);
// ---------- primitives ----------
function svg(w,h,body,alt,data={}){const d=Object.entries(data).map(([k,v])=>` data-${k}="${esc(typeof v==='string'?v:JSON.stringify(v))}"`).join('');
 return `<svg class="viz" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w*1.15)}px" role="img" aria-label="${esc(alt)}"${d}>${body}</svg>`}
// text classes: n = a number given in the question, w = working shown in a step, ax = scale/axis, l = words, q = unknown
function t(x,y,s,c='n',o=''){return `<text x="${+x.toFixed?x.toFixed(1):x}" y="${+y.toFixed?y.toFixed(1):y}" class="${c}" ${o}>${esc(s)}</text>`}
function tc(x,y,s,c='n',o=''){return t(x,y,s,c,`text-anchor="middle" ${o}`)}
function q(x,y){return `<g class="qm"><rect x="${x-15}" y="${y-15}" width="30" height="26" rx="13" fill="${K.v}"/><text x="${x}" y="${y+4}" text-anchor="middle" class="q">?</text></g>`}
function ans(x,y,s){const w=Math.max(30,String(s).length*9+18);return `<g class="pop"><rect x="${x-w/2}" y="${y-15}" width="${w}" height="26" rx="13" fill="${K.g}"/><text x="${x}" y="${y+4}" text-anchor="middle" class="w">${esc(s)}</text></g>`}
function rr(x,y,w,h,fill,o=''){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${K.ink}" stroke-width="1.6" ${o}/>`}
function hbrace(x1,x2,y,dir=1){const d=dir*9,m=(x1+x2)/2;if(x2-x1<24)return `<path d="M${x1},${y} v${d} H${x2} v${-d}" class="br"/>`;
 return `<path d="M${x1},${y} q0,${d} 8,${d} H${m-8} q8,0 8,${d} q0,${-d} 8,${-d} H${x2-8} q8,0 8,${-d}" class="br"/>`}
function vbrace(x,y1,y2){const m=(y1+y2)/2;return `<path d="M${x},${y1} q9,0 9,8 V${m-8} q0,8 9,8 q-9,0 -9,8 V${y2-8} q0,8 -9,8" class="br"/>`}
function counter(x,y,r,fill){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${K.ink}" stroke-width="1.4"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.28}" fill="#fff" opacity=".55"/>`}
function star(x,y,r,fill){let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p.push((x+rr*Math.cos(a)).toFixed(1)+','+(y+rr*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="${fill}" stroke="${K.ink}" stroke-width="1.2"/>`}
function face(x,y,r,fill){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${K.ink}" stroke-width="1.3"/><circle cx="${x-r*.33}" cy="${y-r*.15}" r="${r*.11}" fill="${K.ink}"/><circle cx="${x+r*.33}" cy="${y-r*.15}" r="${r*.11}" fill="${K.ink}"/><path d="M${x-r*.4},${y+r*.25} q${r*.4},${r*.4} ${r*.8},0" stroke="${K.ink}" stroke-width="1.3" fill="none"/>`}

// ---------- counters, arrays, groups ----------
function arrayV(r,c,{fill=K.o,ring=0,ringN=0,label='',total=null}={}){const s=c>8?20:26,R=s*.38,W=Math.max(140,c*s+40),H=r*s+30+(total!=null?30:0);let o='';
 for(let i=0;i<r;i++){if(ring&&i<ringN)o+=`<rect x="10" y="${10+i*s+2}" width="${c*s+4}" height="${s-4}" rx="${s/2-2}" fill="${HEX[i%8]}33" stroke="${HEX[i%8]}" stroke-width="2"/>`;
  for(let j=0;j<c;j++)o+=counter(12+s/2+j*s,10+s/2+i*s,R,fill)}
 if(total!=null)o+=ans(12+c*s/2,r*s+36,total);
 return svg(W,H,o,`${r} rows of ${c} counters`,{count:r*c,rows:r,cols:c})}
function rowV(n,{fill=K.o,groupOf=0,show=0,perRow=10}={}){// n counters, optionally circled in groups
 const s=24,R=9,cols=Math.min(n,perRow),rows=Math.ceil(n/perRow);let o='';
 if(groupOf&&show){const g=Math.floor(n/groupOf);for(let k=0;k<g&&k<show;k++){for(let j=0;j<groupOf;j++){const i=k*groupOf+j,x=14+(i%perRow)*s,y=14+Math.floor(i/perRow)*s;o+=`<rect x="${x-11}" y="${y-11}" width="22" height="22" rx="11" fill="${HEX[k%8]}55"/>`}}}
 for(let i=0;i<n;i++){const x=14+(i%perRow)*s,y=14+Math.floor(i/perRow)*s;const gi=groupOf&&show?Math.floor(i/groupOf):-1;const left=groupOf&&show&&gi>=Math.floor(n/groupOf);o+=counter(x,y,R,left?'#fff':fill)}
 return svg(Math.max(120,cols*s+10),rows*s+8,o,`${n} counters`,{count:n})}
function groupsV(g,k,{fill=K.b,total=null,plates=false,deal=-1}={}){// g circles (plates) of k
 const s=18,pw=Math.max(56,Math.ceil(Math.sqrt(k))*s+22),per=Math.min(g,5),W=per*(pw+12)+12,rows=Math.ceil(g/per),H=rows*(pw+12)+12+(total!=null?34:0);let o='';
 for(let i=0;i<g;i++){const cx=12+pw/2+(i%per)*(pw+12),cy=12+pw/2+Math.floor(i/per)*(pw+12);o+=`<circle cx="${cx}" cy="${cy}" r="${pw/2}" fill="${plates?'#fff':HEX[i%8]+'22'}" stroke="${HEX[(i+5)%8]}" stroke-width="2.5"/>`;
  const cols=Math.ceil(Math.sqrt(k)),kk=deal<0?k:Math.min(k,deal);for(let j=0;j<kk;j++){const x=cx-(cols-1)*s/2+(j%cols)*s,y=cy-(Math.ceil(k/cols)-1)*s/2+Math.floor(j/cols)*s;o+=counter(x,y,7,fill)}}
 if(total!=null)o+=ans(W/2,H-16,total);
 return svg(W,H,o,`${g} groups of ${k}`,{groups:g,each:k,count:g*k})}

// ---------- base-ten blocks ----------
function blocks(n,x0,y0,col=K.b,cross=0){// returns {o,w,h}; draws hundreds flats, tens rods, ones cubes; cross = how many ones/tens/hundreds crossed (array)
 const h=Math.floor(n/100),te=Math.floor(n/10)%10,on=n%10,u=7;let o='',x=x0;const cr=Array.isArray(cross)?cross:[0,0,0];
 for(let i=0;i<h;i++){o+=`<g>${rr(x,y0,u*10,u*10,col+'55')}${Array.from({length:9},(_,k)=>`<line x1="${x+(k+1)*u}" y1="${y0}" x2="${x+(k+1)*u}" y2="${y0+u*10}" stroke="${K.ink}" stroke-width=".5"/><line x1="${x}" y1="${y0+(k+1)*u}" x2="${x+u*10}" y2="${y0+(k+1)*u}" stroke="${K.ink}" stroke-width=".5"/>`).join('')}${i>=h-cr[2]?xmark(x,y0,u*10,u*10):''}</g>`;x+=u*10+6}
 for(let i=0;i<te;i++){o+=rr(x,y0,u,u*10,col)+Array.from({length:9},(_,k)=>`<line x1="${x}" y1="${y0+(k+1)*u}" x2="${x+u}" y2="${y0+(k+1)*u}" stroke="${K.ink}" stroke-width=".6"/>`).join('')+(i>=te-cr[1]?xmark(x,y0,u,u*10):'');x+=u+4}
 x+=4;for(let i=0;i<on;i++){const cx=x+(i%2)*(u+3),cy=y0+u*10-u-Math.floor(i/2)*(u+3);o+=rr(cx,cy,u,u,K.y)+(i>=on-cr[0]?xmark(cx,cy,u,u):'')}if(on)x+=2*(u+3);
 return{o,w:x-x0,h:u*10}}
function xmark(x,y,w,h){return `<path d="M${x},${y} L${x+w},${y+h} M${x+w},${y} L${x},${y+h}" stroke="${K.m}" stroke-width="2.4"/>`}
function blocksV(items,alt){// items: [{n,label,col,cross}]
 let o='',y=8,W=160;items.forEach(it=>{const b=blocks(it.n,96,y+4,it.col||K.b,it.cross||0);o+=t(4,y+44,it.label,it.cls||'n')+b.o;W=Math.max(W,b.w+110);y+=88});return svg(W,y,o,alt,{vals:items.map(i=>i.n)})}

// ---------- place-value chart ----------
const PVH={0:'Ones',1:'Tens',2:'Hundreds',3:'Thousands',4:'Ten thousands',5:'Hundred thousands',6:'Millions'};
const PVS={0:'O',1:'T',2:'H',3:'Th',4:'TTh',5:'HTh',6:'M'};
function pvV(v,{hi=-1,show=false,dec=0,arrow=null}={}){// v integer string or decimal string
 const s=String(v);const [ip,fp='']=s.split('.');const cols=[];for(let i=0;i<ip.length;i++)cols.push({d:ip[i],p:ip.length-1-i});for(let i=0;i<Math.max(dec,fp.length);i++)cols.push({d:fp[i]||'0',p:-(i+1)});
 const cw=Math.max(44,Math.min(62,380/cols.length)),W=cols.length*cw+12+(fp.length||dec?10:0);let o='',x=6;
 cols.forEach((c,i)=>{const col=c.p>=0?ROW[c.p%8]:ROW[(8+c.p)%8],isH=c.p===hi;if(c.p===-1)x+=10;
  o+=`<rect x="${x}" y="6" width="${cw-4}" height="26" rx="6" fill="${col}"/>`+tc(x+cw/2-2,24,c.p>=0?PVS[c.p]:['t','h','th'][-c.p-1]||'',"ax",'font-size="12" fill="#191A18"');
  o+=`<rect x="${x}" y="36" width="${cw-4}" height="46" rx="8" fill="${isH?col+'66':'#fff'}" stroke="${isH?K.ink:col}" stroke-width="${isH?3:2}"/>`+tc(x+cw/2-2,68,c.d,'d','font-size="24"');
  if(isH&&show)o+=tc(x+cw/2-2,104,'↑','w','font-size="18"');x+=cw});
 if(fp.length||dec){const px=6+ip.length*cw+3;o+=`<circle cx="${px}" cy="74" r="3.5" fill="${K.ink}"/>`}
 if(arrow)o+=arrow;
 return svg(W,show?112:90,o,`place value chart for ${s}`,{v:s,hi})}

// ---------- number line ----------
function nlV({min,max,step=1,lab=null,marks=[],jumps=[],W=420,unit=''}){const x0=24,x1=W-24,X=v=>x0+(v-min)/(max-min)*(x1-x0);let o=`<line x1="${x0-10}" y1="80" x2="${x1+10}" y2="80" stroke="${K.ink}" stroke-width="2.5"/><path d="M${x1+10},74 l8,6 l-8,6" fill="${K.ink}"/><path d="M${x0-10},74 l-8,6 l8,6" fill="${K.ink}"/>`;
 const nT=Math.round((max-min)/step);lab=lab||step*Math.ceil(nT/10);for(let i=0;i<=nT;i++){const v=min+i*step,x=X(v),big=Math.abs((v-min)/lab-Math.round((v-min)/lab))<1e-9;o+=`<line x1="${x}" y1="${big?70:74}" x2="${x}" y2="${big?90:86}" stroke="${K.ink}" stroke-width="${big?2:1}"/>`+(big?tc(x,108,f2(v)+unit,'ax','font-size="12"'):'')}
 jumps.forEach((j,i)=>{const a=X(j.a),b=X(j.b),h=Math.min(46,Math.abs(b-a)/2+10);o+=`<path d="M${a},72 Q${(a+b)/2},${72-h*1.4} ${b},72" fill="none" stroke="${j.col||HEX[(i+5)%8]}" stroke-width="2.5" class="jump"/><path d="M${b},72 l${b>a?-7:7},-6" stroke="${j.col||HEX[(i+5)%8]}" stroke-width="2.5"/>`+(j.t?tc((a+b)/2,72-h*.75-6,j.t,j.c||'w','font-size="13"'):'')});
 marks.forEach(mk=>{const x=X(mk.v);o+=`<circle cx="${x}" cy="80" r="7" fill="${mk.col||K.o}" stroke="${K.ink}" stroke-width="1.5"/>`+(mk.q?q(x,128):mk.t!=null?tc(x,132,mk.t,mk.c||'n','font-size="15"'):'')});
 return svg(W,144,o,`number line from ${min} to ${max}`,{min,max})}

// ---------- bar model ----------
// rows: [{label, segs:[{u,fill,t,c,q,ans}], br:{t,c,q,ans} (brace under whole row), off:units offset}]; top:{t,q,c} brace above row 0; side:{t,q} brace right of all rows
function barV({rows,unitW=null,top=null,side=null,alt='bar model',cmp=null}){const maxU=Math.max(...rows.map(r=>(r.off||0)+r.segs.reduce((a,s)=>a+s.u,0)));const LW=Math.max(64,...rows.map(r=>String(r.label||'').length*8.2+12));const uw=unitW||Math.min(46,Math.max(14,300/maxU));const x0=LW+4;let o='',y=top?50:12;
 if(top){const w=rows[0].segs.reduce((a,s)=>a+s.u,0)*uw;o+=hbrace(x0,x0+w,y-6,-1)+(top.q?q(x0+w/2,y-32):tc(x0+w/2,y-26,top.t,top.c||'n'))}
 const y0=y;rows.forEach((r,ri)=>{let x=x0+(r.off||0)*uw;o+=t(4,y+23,r.label||'','l');
  r.segs.forEach((s,si)=>{const w=s.u*uw;o+=`<rect x="${x}" y="${y}" width="${w}" height="34" rx="3" fill="${s.fill||ROW[ri%8]+'99'}" stroke="${K.ink}" stroke-width="1.8" ${s.dash?'stroke-dasharray="5 4"':''}/>`;
   if(s.units!==false&&s.u>1&&s.u<=40&&!s.solid)for(let k=1;k<s.u;k++)o+=`<line x1="${x+k*uw}" y1="${y}" x2="${x+k*uw}" y2="${y+34}" stroke="${K.ink}" stroke-width="1"/>`;
   if(s.each!=null)for(let k=0;k<s.u;k++)o+=tc(x+(k+.5)*uw,y+23,s.each,'w','font-size="13"');
   if(s.q)o+=q(x+w/2,y+19);else if(s.ans!=null)o+=ans(x+w/2,y+18,s.ans);else if(s.t!=null)o+=tc(x+w/2,y+23,s.t,s.c||'n','font-size="14"');
   if(s.br){o+=hbrace(x,x+w,y+40,1);o+=s.br.q?q(x+w/2,y+68):s.br.ans!=null?ans(x+w/2,y+66,s.br.ans):tc(x+w/2,y+68,s.br.t,s.br.c||'n')}
   x+=w});
  if(r.br){const w=r.segs.reduce((a,s)=>a+s.u,0)*uw,xs=x0+(r.off||0)*uw;o+=hbrace(xs,xs+w,y+40,1);o+=r.br.q?q(xs+w/2,y+68):r.br.ans!=null?ans(xs+w/2,y+66,r.br.ans):tc(xs+w/2,y+68,r.br.t,r.br.c||'n')}
  y+=(r.br||r.segs.some(s=>s.br))?86:46});
 let W=x0+maxU*uw+16;if(side){o+=vbrace(W-6,y0,y-12);o+=side.q?q(W+38,(y0+y)/2):side.ans!=null?ans(W+44,(y0+y)/2,side.ans):t(W+18,(y0+y)/2+5,side.t,side.c||'n');W+=String(side.t||'??').length*9+40}
 if(cmp)o+=cmp(x0,uw,y0);
 return svg(Math.max(W,200),y+4,o,alt,{units:rows.map(r=>r.segs.reduce((a,s)=>a+s.u,0))})}

// ---------- fractions ----------
function fbar(n,d,x,y,w,h,fill,{split=1,lab=null,lc='n',hiFrom=-1}={}){let o='';const u=w/d;for(let i=0;i<d;i++)o+=`<rect x="${x+i*u}" y="${y}" width="${u}" height="${h}" fill="${i<n?fill:'#fff'}" stroke="${K.ink}" stroke-width="1.6" ${i>=hiFrom&&hiFrom>=0&&i<n?`fill-opacity=".55"`:''}/>`;
 if(split>1)for(let i=0;i<d*split;i++)if(i%split)o+=`<line x1="${x+i*u/split}" y1="${y}" x2="${x+i*u/split}" y2="${y+h}" stroke="${K.ink}" stroke-width=".9" stroke-dasharray="3 2"/>`;
 if(lab!=null)o+=t(x+w+10,y+h/2+6,lab,lc);return o}
function fbarsV(list,alt){// list:[{n,d,fill,lab,lc,split}]
 let o='',y=8;list.forEach((b,i)=>{o+=fbar(b.n,b.d,8,y,280,34,b.fill||ROW[i%8],b);y+=46});return svg(370,y,o,alt,{fr:list.map(b=>[b.n,b.d])})}
function fcircle(n,d,cx,cy,r,fill){if(d===1)return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${n?fill:'#fff'}" stroke="${K.ink}" stroke-width="1.8"/>`;let o='';for(let i=0;i<d;i++){const a0=-Math.PI/2+i*2*Math.PI/d,a1=a0+2*Math.PI/d;o+=`<path d="M${cx},${cy} L${(cx+r*Math.cos(a0)).toFixed(2)},${(cy+r*Math.sin(a0)).toFixed(2)} A${r},${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(2)},${(cy+r*Math.sin(a1)).toFixed(2)} Z" fill="${i<n?fill:'#fff'}" stroke="${K.ink}" stroke-width="1.6"/>`}return o}

// ---------- clock ----------
function clockV(h,m,{label=null,size=200}={}){let o=`<circle cx="100" cy="100" r="92" fill="${K.b}"/><circle cx="100" cy="100" r="82" fill="#fff" stroke="${K.ink}" stroke-width="2"/>`;
 for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=i%5?76:71;o+=`<line x1="${(100+r1*Math.sin(a)).toFixed(1)}" y1="${(100-r1*Math.cos(a)).toFixed(1)}" x2="${(100+80*Math.sin(a)).toFixed(1)}" y2="${(100-80*Math.cos(a)).toFixed(1)}" stroke="${K.ink}" stroke-width="${i%5?1:2.5}"/>`}
 for(let i=1;i<=12;i++){const a=i*Math.PI/6;o+=tc(100+58*Math.sin(a),100-58*Math.cos(a)+6,i,'ax','font-size="17"')}
 const ha=((h%12)+m/60)*Math.PI/6,ma=m*Math.PI/30;
 o+=`<line x1="100" y1="100" x2="${(100+40*Math.sin(ha)).toFixed(1)}" y2="${(100-40*Math.cos(ha)).toFixed(1)}" stroke="${K.ink}" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="100" x2="${(100+66*Math.sin(ma)).toFixed(1)}" y2="${(100-66*Math.cos(ma)).toFixed(1)}" stroke="${K.o}" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="${K.ink}"/>`;
 if(label)o+=tc(100,214,label,'l');return svg(200,label?224:200,o,`clock showing ${h}:${String(m).padStart(2,'0')}`,{h,m})}

// ---------- money ----------
function coin(x,y,c){const r=c>=100?26:c>=50?24:c>=20?21:c>=10?18:15,col=c>=100?K.y:c>=50?K.o:c>=20?K.t:c>=10?K.b:K.g;return{o:`<circle cx="${x+r}" cy="${y}" r="${r}" fill="${col}" stroke="${K.ink}" stroke-width="1.6"/><circle cx="${x+r}" cy="${y}" r="${r-4}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/>`+tc(x+r,y+5,c>=100?'$'+c/100:c+'¢','d','font-size="13"'),w:2*r+6}}
function note(x,y,d){const col={2:K.v,5:K.g,10:K.m,50:K.b}[d]||K.t;return{o:`<rect x="${x}" y="${y-22}" width="74" height="44" rx="5" fill="${col}" stroke="${K.ink}" stroke-width="1.6"/><rect x="${x+5}" y="${y-17}" width="64" height="34" rx="3" fill="none" stroke="#fff" stroke-width="1.2"/><circle cx="${x+52}" cy="${y}" r="10" fill="#ffffff66"/>`+t(x+9,y+7,'$'+d,'d','font-size="18"'),w:80}}
function breakCents(c){const out=[];for(const d of [5000,1000,500,200]){while(c>=d){out.push(['n',d/100]);c-=d}}for(const d of [100,50,20,10,5]){while(c>=d){out.push(['c',d]);c-=d}}return out}
function moneyRow(c,x,y){let o='',w=0;breakCents(c).forEach(([k,v])=>{const it=k==='n'?note(x+w,y,v):coin(x+w,y,v);o+=it.o;w+=it.w});return{o,w}}
function coinsV(cs){let o='',x=8;cs.forEach(c=>{const it=coin(x,34,c);o+=it.o;x+=it.w});return svg(Math.max(160,x+8),70,o,'coins',{coins:cs})}
function moneyV(rows,alt){let o='',y=34,W=200;rows.forEach(r=>{o+=t(4,y+5,r.label,'l');const m=moneyRow(r.c,110,y);o+=m.o;o+=t(118+m.w,y+6,fm(r.c),r.cls||'n');W=Math.max(W,m.w+200);y+=60});return svg(W,y-16,o,alt)}

// ---------- measurement ----------
function rulerV(s,e,{show=false,item='eraser'}={}){const u=28,x0=14;let o=`<rect x="${x0-6}" y="64" width="${12*u+12}" height="46" rx="4" fill="${K.y}" stroke="${K.ink}" stroke-width="1.6"/>`;
 for(let i=0;i<=12;i++){o+=`<line x1="${x0+i*u}" y1="64" x2="${x0+i*u}" y2="80" stroke="${K.ink}" stroke-width="1.6"/>`+tc(x0+i*u,98,i,'ax','font-size="12"');if(i<12)o+=`<line x1="${x0+i*u+u/2}" y1="64" x2="${x0+i*u+u/2}" y2="72" stroke="${K.ink}"/>`}
 o+=`<rect x="${x0+s*u}" y="22" width="${(e-s)*u}" height="30" rx="8" fill="${K.p}" stroke="${K.ink}" stroke-width="1.6"/><rect x="${x0+s*u}" y="22" width="${Math.min(22,(e-s)*u/3)}" height="30" rx="6" fill="${K.b}" stroke="${K.ink}" stroke-width="1.6"/>`;
 o+=`<line x1="${x0+s*u}" y1="52" x2="${x0+s*u}" y2="64" stroke="${K.ink}" stroke-dasharray="3 2"/><line x1="${x0+e*u}" y1="52" x2="${x0+e*u}" y2="64" stroke="${K.ink}" stroke-dasharray="3 2"/>`+t(x0+12*u-14,124,'cm','ax','font-size="12"');
 if(show)o+=hbrace(x0+s*u,x0+e*u,18,-1)+ans(x0+(s+e)*u/2,0+4,`${e-s} cm`);
 return svg(12*u+30,130,o,`ruler: object from ${s} cm to ${e} cm`,{s,e})}
function clipsV(n,{count=false,item='pencil'}={}){const cw=34;let o=`<rect x="10" y="14" width="${n*cw-8}" height="22" rx="11" fill="${K.o}" stroke="${K.ink}" stroke-width="1.6"/><polygon points="${10+n*cw-8},14 ${10+n*cw+14},25 ${10+n*cw-8},36" fill="${K.y}" stroke="${K.ink}" stroke-width="1.6"/>`;
 for(let i=0;i<n;i++){const x=10+i*cw;o+=`<rect x="${x+1}" y="48" width="${cw-4}" height="14" rx="7" fill="none" stroke="${K.b}" stroke-width="3"/><rect x="${x+6}" y="52" width="${cw-14}" height="6" rx="3" fill="none" stroke="${K.b}" stroke-width="2"/>`+(count?tc(x+cw/2-1,80,i+1,'w','font-size="12"'):'')}
 return svg(n*cw+36,count?88:70,o,`${item} measured with paper clips`,{clips:n})}
function beakerV(n,v,{show=false}={}){const bw=54,per=Math.min(n,6);let o='';for(let i=0;i<n;i++){const x=10+(i%per)*(bw+14),y=14+Math.floor(i/per)*110;o+=`<path d="M${x},${y} v80 q0,10 10,10 h${bw-20} q10,0 10,-10 v-80" fill="#fff" stroke="${K.ink}" stroke-width="2"/><rect x="${x+2}" y="${y+22}" width="${bw-4}" height="66" rx="6" fill="${K.t}aa"/>`+tc(x+bw/2,y+62,`${v} ℓ`,'n','font-size="13"')}
 const H=Math.ceil(n/per)*110+10;if(show)o+=ans((per*(bw+14))/2+6,H+4,`${n*v} ℓ`);return svg(per*(bw+14)+12,H+(show?24:0),o,`${n} containers of ${v} litres`,{n,v})}

// ---------- shapes ----------
function rectV(l,w,{u='cm',fill=K.t,show=null,grid=false}={}){const k=Math.min(240/l,130/w,18),W=l*k,H=w*k;let o=`<rect x="40" y="16" width="${W}" height="${H}" fill="${fill}66" stroke="${K.ink}" stroke-width="2.4"/>`;
 if(grid&&l*w<=400)for(let i=1;i<l;i++)o+=`<line x1="${40+i*k}" y1="16" x2="${40+i*k}" y2="${16+H}" stroke="${K.ink}" stroke-width=".6"/>`;if(grid&&l*w<=400)for(let i=1;i<w;i++)o+=`<line x1="40" y1="${16+i*k}" x2="${40+W}" y2="${16+i*k}" stroke="${K.ink}" stroke-width=".6"/>`;
 o+=tc(40+W/2,H+38,`${l} ${u}`,'d')+t(48+W,16+H/2+5,`${w} ${u}`,'d');if(show)o+=show(40,16,W,H);return svg(W+110,H+50,o,`rectangle ${l} by ${w}`,{l,w})}
function gridV(c,r,{count=false}={}){const s=Math.min(30,260/c);let o='';for(let i=0;i<r;i++)for(let j=0;j<c;j++){o+=`<rect x="${8+j*s}" y="${8+i*s}" width="${s}" height="${s}" fill="${(i+j)%2?K.t:K.g}99" stroke="${K.ink}" stroke-width="1.2"/>`;if(count)o+=tc(8+j*s+s/2,8+i*s+s/2+5,i*c+j+1,'w','font-size="10"')}
 return svg(c*s+16,r*s+16,o,`${r} rows of ${c} unit squares`,{cells:c*r})}
function lV(W,H,a,b,{show=0}={}){const k=Math.min(250/W,160/H),w=W*k,h=H*k,cw=a*k,ch=b*k,x=30,y=14;
 let o=`<polygon points="${x},${y} ${x+w-cw},${y} ${x+w-cw},${y+ch} ${x+w},${y+ch} ${x+w},${y+h} ${x},${y+h}" fill="${K.o}66" stroke="${K.ink}" stroke-width="2.4"/>`;
 if(show)o+=`<rect x="${x+w-cw}" y="${y}" width="${cw}" height="${ch}" fill="none" stroke="${K.v}" stroke-width="2" stroke-dasharray="6 4"/>`;
 o+=tc(x+w/2,y+h+24,`${W} cm`,'d')+t(x-28,y+h/2+5,`${H} cm`,'d')+tc(x+w-cw/2,y+ch+20,`${a} cm`,'d','font-size="13"')+t(x+w-cw-48,y+ch/2+5,`${b} cm`,'d','font-size="13"');
 return svg(w+80,h+44,o,'rectilinear figure',{W,H,a,b})}
function triV(A,B,{labels=['','',''],geo=null,h=null,base=null,fill=K.y,extra=''}={}){// draw triangle with real angles A (left), B (right)
 const a=A*Math.PI/180,b=B*Math.PI/180,L=260;const tx=L*Math.tan(b)/(Math.tan(a)+Math.tan(b)),ty=tx*Math.tan(a);const sc=Math.min(1,170/ty);const P0=[20,20+ty*sc],P1=[20+L*sc,20+ty*sc],P2=[20+tx*sc,20];
 let o=`<polygon points="${P0} ${P1} ${P2}" fill="${fill}77" stroke="${K.ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
 const arc=(P,a0,a1,r=28)=>`<path d="M${P[0]+r*Math.cos(a0)},${P[1]-r*Math.sin(a0)} A${r},${r} 0 0 0 ${P[0]+r*Math.cos(a1)},${P[1]-r*Math.sin(a1)}" fill="none" stroke="${K.m}" stroke-width="2"/>`;
 o+=arc(P0,0,a)+arc(P1,Math.PI-b,Math.PI)+arc(P2,Math.PI+a,2*Math.PI-b,22);
 const lab=(s,x,y)=>s==='?'?q(x,y):typeof s==='object'?ans(x,y,s.s):s?tc(x,y,s,'n','font-size="14"'):'';
 const tight=(P1[0]-P0[0])<190||A>70||B>70;// narrow or steep: put base-angle labels just outside, under each vertex, so they never collide
 o+=(tight?lab(labels[0],P0[0]-2,P0[1]+24)+lab(labels[1],P1[0]+2,P1[1]+24):lab(labels[0],P0[0]+46*Math.cos(a/2),P0[1]-46*Math.sin(a/2)+5)+lab(labels[1],P1[0]-46*Math.cos(b/2),P1[1]-46*Math.sin(b/2)+5))+lab(labels[2],P2[0],P2[1]+44);
 o+=extra;return svg(L*sc+40,ty*sc+(tight?52:44),o,'triangle',{A,B})}
function paraV(x,{show=false}={}){const a=x*Math.PI/180,s=60,bw=180,dx=s/Math.tan(a)*1.6||0,H=s*1.6;const P=[[20,20+H],[20+bw,20+H],[20+bw+dx,20],[20+dx,20]];
 let o=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="${K.b}55" stroke="${K.ink}" stroke-width="2.4"/>`;
 o+=`<path d="M${P[0][0]+26},${P[0][1]} A26,26 0 0 0 ${P[0][0]+26*Math.cos(a)},${P[0][1]-26*Math.sin(a)}" fill="none" stroke="${K.m}" stroke-width="2"/><path d="M${P[1][0]-24},${P[1][1]} A24,24 0 0 1 ${P[1][0]+24*Math.cos(a)},${P[1][1]-24*Math.sin(a)}" fill="none" stroke="${K.o}" stroke-width="2"/>`;
 o+=tc(P[0][0]+52,P[0][1]-10,`${x}°`)+(show?ans(P[1][0]-12,P[1][1]-30,`${180-x}°`):q(P[1][0]-8,P[1][1]-30));
 o+=`<path d="M${20+bw/2-6},${20+H-5} l8,5 l-8,5 M${20+bw/2+dx-6},15 l8,5 l-8,5" stroke="${K.ink}" stroke-width="1.6" fill="none"/>`;
 return svg(bw+dx+50,H+36,o,'parallelogram',{x})}
function angleV(deg,{lab=null,ref=false,col=K.o}={}){const r=100,x0=24,y0=118,a=deg*Math.PI/180;let o='';
 if(ref)o+=`<rect x="${x0}" y="${y0-24}" width="24" height="24" fill="none" stroke="${K.ink}" stroke-width="1.4"/>`;
 o+=`<path d="M${x0},${y0} L${x0+34},${y0} A34,34 0 ${deg>180?1:0} 0 ${x0+34*Math.cos(a)},${y0-34*Math.sin(a)} Z" fill="${col}88"/><line x1="${x0}" y1="${y0}" x2="${x0+r*1.8}" y2="${y0}" stroke="${K.ink}" stroke-width="3" stroke-linecap="round"/><line x1="${x0}" y1="${y0}" x2="${x0+r*Math.cos(a)}" y2="${y0-r*Math.sin(a)}" stroke="${K.ink}" stroke-width="3" stroke-linecap="round"/>`;
 const W=Math.max(x0+r*1.8+10,x0+r*Math.cos(a)+20);const minX=Math.min(0,x0+r*Math.cos(a)-10);if(lab)o+=t(x0+40,y0-14,lab);
 return svg(W-minX,130,`<g transform="translate(${-minX},0)">${o}</g>`,`angle of ${deg} degrees`,{deg})}
function straightV(d,{show=false}={}){const x0=150,y0=118,a=(180-d)*Math.PI/180;// known d on LEFT side? place known on right
 const b=d*Math.PI/180;let o=`<line x1="12" y1="${y0}" x2="288" y2="${y0}" stroke="${K.ink}" stroke-width="3" stroke-linecap="round"/><line x1="${x0}" y1="${y0}" x2="${x0+100*Math.cos(b)}" y2="${y0-100*Math.sin(b)}" stroke="${K.ink}" stroke-width="3" stroke-linecap="round"/>`;
 o+=`<path d="M${x0+30},${y0} A30,30 0 0 0 ${x0+30*Math.cos(b)},${y0-30*Math.sin(b)}" fill="none" stroke="${K.b}" stroke-width="2.5"/><path d="M${x0+40*Math.cos(b)},${y0-40*Math.sin(b)} A40,40 0 0 0 ${x0-40},${y0}" fill="none" stroke="${K.m}" stroke-width="2.5"/>`;
 const mb=b/2,mo=(b+Math.PI)/2;o+=tc(x0+58*Math.cos(mb),y0-58*Math.sin(mb)+5,`${d}°`)+(show?ans(x0+66*Math.cos(mo),y0-66*Math.sin(mo),`${180-d}°`):q(x0+66*Math.cos(mo),y0-66*Math.sin(mo)));
 if(show)o+=tc(150,y0+22,'180° in a straight line','w','font-size="12"');
 return svg(300,show?146:128,o,'angles on a straight line',{d})}
function circleV(v,isR,{show=null,fill=K.t}={}){let o=`<circle cx="110" cy="104" r="86" fill="${fill}55" stroke="${K.ink}" stroke-width="2.4"/><circle cx="110" cy="104" r="3.5" fill="${K.ink}"/>`;
 o+=isR?`<line x1="110" y1="104" x2="196" y2="104" stroke="${K.m}" stroke-width="3"/>`+tc(153,96,`${v} cm`):`<line x1="24" y1="104" x2="196" y2="104" stroke="${K.m}" stroke-width="3"/>`+tc(110,96,`${v} cm`);
 if(show)o+=show;return svg(220,200,o,isR?`circle with radius ${v} cm`:`circle with diameter ${v} cm`,{v,isR})}
function semiV(d,{show=false,per=true}={}){let o=`<path d="M20,130 A120,120 0 0 1 260,130 Z" fill="${K.o}55" stroke="${K.ink}" stroke-width="2.4"/>`+tc(140,152,`${d} cm`);
 if(show)o+=per?`<path d="M20,130 A120,120 0 0 1 260,130" fill="none" stroke="${K.m}" stroke-width="5"/><line x1="20" y1="130" x2="260" y2="130" stroke="${K.b}" stroke-width="5"/>`:`<line x1="140" y1="130" x2="140" y2="10" stroke="${K.m}" stroke-width="2.5"/>`+tc(166,70,`${d/2} cm`,'w','font-size="13"');
 return svg(280,160,o,`semicircle with diameter ${d} cm`,{d})}
function quarterV(r,{show=0}={}){let o=`<rect x="30" y="16" width="170" height="170" fill="${K.v}88" stroke="${K.ink}" stroke-width="2.4"/><path d="M30,186 L30,16 A170,170 0 0 1 200,186 Z" fill="#fff" stroke="${K.ink}" stroke-width="2.4"/>`+tc(115,206,`${r} cm`)+t(206,105,`${r} cm`);
 if(show===1)o+=`<rect x="30" y="16" width="170" height="170" fill="none" stroke="${K.b}" stroke-width="5"/>`;if(show===2)o+=`<path d="M30,186 L30,16 A170,170 0 0 1 200,186 Z" fill="${K.y}88" stroke="${K.o}" stroke-width="4"/>`;
 return svg(260,214,o,`square of side ${r} cm with a quarter circle cut out`,{r})}
function cuboidV(l,w,h,{water=null,units=false,labels=null}={}){const sx=Math.min(10,180/l),sz=Math.min(6,70/w),sy=Math.min(10,120/(typeof h==='number'?h:6));const L=l*sx,D=w*sz,Hh=(typeof h==='number'?h:6)*sy;const x=20,y=14+D*.7;
 let o='';const top=`${x},${y} ${x+L},${y} ${x+L+D},${y-D*.7} ${x+D},${y-D*.7}`,side=`${x+L},${y} ${x+L+D},${y-D*.7} ${x+L+D},${y-D*.7+Hh} ${x+L},${y+Hh}`;
 o+=`<polygon points="${top}" fill="${K.b}55" stroke="${K.ink}" stroke-width="1.8"/><polygon points="${side}" fill="${K.b}88" stroke="${K.ink}" stroke-width="1.8"/><rect x="${x}" y="${y}" width="${L}" height="${Hh}" fill="${K.b}33" stroke="${K.ink}" stroke-width="1.8"/>`;
 if(water!=null){const wh=Hh*water;o+=`<rect x="${x}" y="${y+Hh-wh}" width="${L}" height="${wh}" fill="${K.t}bb"/><polygon points="${x+L},${y+Hh-wh} ${x+L+D},${y-D*.7+Hh-wh} ${x+L+D},${y-D*.7+Hh} ${x+L},${y+Hh}" fill="${K.t}"/>`}
 if(units&&typeof h==='number'&&l<=14&&h<=12){for(let i=1;i<l;i++)o+=`<line x1="${x+i*sx}" y1="${y}" x2="${x+i*sx}" y2="${y+Hh}" stroke="${K.ink}" stroke-width=".5"/>`;for(let i=1;i<h;i++)o+=`<line x1="${x}" y1="${y+i*sy}" x2="${x+L}" y2="${y+i*sy}" stroke="${K.ink}" stroke-width=".5"/>`}
 const lb=labels||[`${l} cm`,`${w} cm`,typeof h==='number'?`${h} cm`:h];
 o+=tc(x+L/2,y+Hh+22,lb[0])+t(x+L+D/2+8,y+Hh-D*.35+16,lb[1])+(lb[2]==='?'?q(x+L+D+28,y-D*.7+Hh/2):t(x+L+D+6,y-D*.7+Hh/2+5,lb[2]));
 return svg(x+L+D+80,y+Hh+34,o,`cuboid ${l} by ${w} by ${h}`,{l,w,h})}

// ---------- data ----------
function barGraphV(labels,vals,step,{hi=[],title='',show=false,avg=null,qIdx=-1}={}){const top=Math.ceil(Math.max(...vals,avg||0)/step)*step||step,H=170,X0=46,bw=Math.min(44,260/labels.length),gap=bw*.55;let o='';
 const Y=v=>12+H-H*v/top;for(let v=0;v<=top;v+=step)o+=`<line x1="${X0}" y1="${Y(v)}" x2="${X0+labels.length*(bw+gap)+8}" y2="${Y(v)}" stroke="#E6E1D6"/>`+t(X0-6,Y(v)+4,v,'ax','text-anchor="end" font-size="11"');
 labels.forEach((l,i)=>{const x=X0+gap/2+i*(bw+gap),v=vals[i];if(i===qIdx){o+=`<rect x="${x}" y="${Y(top*.3)}" width="${bw}" height="${H*.3}" rx="3" fill="#fff" stroke="${K.v}" stroke-width="2" stroke-dasharray="5 4"/>`+q(x+bw/2,Y(top*.15))}else{o+=`<rect x="${x}" y="${Y(v)}" width="${bw}" height="${Y(0)-Y(v)}" rx="3" fill="${hi.includes(i)?K.o:ROW[i%8]}" stroke="${K.ink}" stroke-width="1.4"/>`;if(show||hi.includes(i))o+=tc(x+bw/2,Y(v)-6,v,'w','font-size="12"')}
  o+=tc(x+bw/2,Y(0)+16,l,'l','font-size="12"')});
 o+=`<line x1="${X0}" y1="12" x2="${X0}" y2="${Y(0)}" stroke="${K.ink}" stroke-width="1.6"/><line x1="${X0}" y1="${Y(0)}" x2="${X0+labels.length*(bw+gap)+8}" y2="${Y(0)}" stroke="${K.ink}" stroke-width="1.6"/>`;
 if(avg!=null)o+=`<line x1="${X0}" y1="${Y(avg)}" x2="${X0+labels.length*(bw+gap)+8}" y2="${Y(avg)}" stroke="${K.m}" stroke-width="2.5" stroke-dasharray="7 4"/>`+t(X0+labels.length*(bw+gap)+12,Y(avg)+4,`average ${avg}`,'w','font-size="12"');
 return svg(X0+labels.length*(bw+gap)+(avg!=null?100:20),H+40,o,title||'bar graph',{vals,step})}
function lineGraphV(labels,vals,step,{hi=[]}={}){const top=Math.ceil(Math.max(...vals)/step)*step,H=170,X0=46,dx=Math.min(64,300/labels.length);let o='',pts=[];const Y=v=>12+H-H*v/top;
 for(let v=0;v<=top;v+=step)o+=`<line x1="${X0}" y1="${Y(v)}" x2="${X0+labels.length*dx}" y2="${Y(v)}" stroke="#E6E1D6"/>`+t(X0-6,Y(v)+4,v,'ax','text-anchor="end" font-size="11"');
 labels.forEach((l,i)=>{const x=X0+dx/2+i*dx;pts.push([x,Y(vals[i])]);o+=tc(x,Y(0)+16,l,'l','font-size="12"')});
 o+=`<line x1="${X0}" y1="12" x2="${X0}" y2="${Y(0)}" stroke="${K.ink}" stroke-width="1.6"/><line x1="${X0}" y1="${Y(0)}" x2="${X0+labels.length*dx}" y2="${Y(0)}" stroke="${K.ink}" stroke-width="1.6"/><polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${K.b}" stroke-width="3" stroke-linejoin="round"/>`;
 pts.forEach((p,i)=>{o+=`<circle cx="${p[0]}" cy="${p[1]}" r="${hi.includes(i)?7:5}" fill="${hi.includes(i)?K.o:K.y}" stroke="${K.ink}" stroke-width="1.5"/>`;if(hi.includes(i))o+=`<line x1="${X0}" y1="${p[1]}" x2="${p[0]}" y2="${p[1]}" stroke="${K.o}" stroke-dasharray="4 3" stroke-width="1.6"/>`+tc(p[0],p[1]-12,vals[i],'w','font-size="12"')});
 return svg(X0+labels.length*dx+16,H+40,o,'line graph',{vals,step})}
const ICON={'Apples':(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="${K.p}" stroke="${K.ink}" stroke-width="1.2"/><path d="M${x},${y-9} q2,-5 6,-6" stroke="${K.ink}" fill="none" stroke-width="1.5"/>`,
 'Bananas':(x,y)=>`<path d="M${x-10},${y-4} q10,16 20,-2 q-10,8 -20,2z" fill="${K.y}" stroke="${K.ink}" stroke-width="1.2"/>`,
 'Oranges':(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="${K.o}" stroke="${K.ink}" stroke-width="1.2"/><circle cx="${x+3}" cy="${y-9}" r="2" fill="${K.g}"/>`,
 'Pears':(x,y)=>`<path d="M${x},${y-10} q6,0 5,7 q6,4 4,9 q-4,5 -9,4 q-5,1 -9,-4 q-2,-5 4,-9 q-1,-7 5,-7z" fill="${K.g}" stroke="${K.ink}" stroke-width="1.2"/>`};
function picGraphV(labels,counts,key,{hi=[],sym='face',show=false,k=1}={}){let o='',y=26;const mx=Math.max(...counts);const LW=Math.max(...labels.map(l=>l.length))*8.4+16;
 labels.forEach((l,i)=>{o+=t(6,y+5,l,'l');if(hi.includes(i))o+=`<rect x="${LW-6}" y="${y-15}" width="${counts[i]*26+8}" height="30" rx="15" fill="${K.y}66"/>`;for(let c=0;c<counts[i];c++){const x=LW+10+c*26;o+=sym==='fruit'&&ICON[l]?ICON[l](x,y):sym==='star'?star(x,y,11,ROW[i%8]):face(x,y,10,ROW[i%8])}if(show&&hi.includes(i))o+=ans(LW+counts[i]*26+40,y,counts[i]*k);y+=34});
 o+=`<rect x="4" y="${y-10}" width="${LW+mx*26+20}" height="28" rx="6" fill="${K.paper}" stroke="#E6E1D6"/>`+(sym==='star'?star(20,y+4,9,K.y):sym==='fruit'?face(20,y+4,9,K.y):face(20,y+4,9,K.y))+t(36,y+9,`stands for ${key}`,'k','font-size="13"');
 return svg(Math.max(280,LW+mx*26+(show?110:40)),y+26,o,'picture graph',{counts,key})}
function pieV(parts,{hi=-1,N=null}={}){let o='',a0=-Math.PI/2;const cx=120,cy=116,r=96;const cols=[K.b,K.o,K.g,K.v,K.t];
 parts.forEach(([l,p],i)=>{const a1=a0+2*Math.PI*p/100,big=p>50?1:0;const dx=i===hi?8*Math.cos((a0+a1)/2):0,dy=i===hi?8*Math.sin((a0+a1)/2):0;
  o+=p>=100?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${cols[i]}"/>`:`<path transform="translate(${dx.toFixed(1)},${dy.toFixed(1)})" d="M${cx},${cy} L${(cx+r*Math.cos(a0)).toFixed(1)},${(cy+r*Math.sin(a0)).toFixed(1)} A${r},${r} 0 ${big} 1 ${(cx+r*Math.cos(a1)).toFixed(1)},${(cy+r*Math.sin(a1)).toFixed(1)} Z" fill="${cols[i%5]}" stroke="#fff" stroke-width="3"/>`;
  const am=(a0+a1)/2;o+=tc(cx+r*.6*Math.cos(am)+dx,cy+r*.6*Math.sin(am)+dy,l,'l','font-size="13"')+tc(cx+r*.6*Math.cos(am)+dx,cy+r*.6*Math.sin(am)+dy+16,`${p}%`,'d','font-size="13"');a0=a1});
 return svg(240,236,o,'pie chart',{parts:parts.map(p=>p[1])})}
// ---------- algebra ----------
function tilesV(a,c,b,{x=null,letter='x',group=false}={}){let o='',X=8;const tile=(lab,col)=>{o+=`<rect x="${X}" y="10" width="34" height="50" rx="7" fill="${col}" stroke="${K.ink}" stroke-width="1.6"/>`+tc(X+17,42,lab,x!=null?'w':'l','font-size="17"');X+=40};
 for(let i=0;i<a;i++)tile(x!=null?x:letter,K.b);if(group&&c){X+=4}else if(c)X+=14;for(let i=0;i<c;i++)tile(x!=null?x:letter,group?K.b:K.t);X+=14;
 const per=5;for(let i=0;i<b;i++){o+=`<rect x="${X+(Math.floor(i/per))*20}" y="${12+(i%per)*10}" width="16" height="9" rx="2" fill="${K.y}" stroke="${K.ink}" stroke-width="1"/>`}X+=Math.ceil(b/per)*20;
 return svg(Math.max(200,X+10),70,o,'algebra tiles',{a,c,b})}
function balanceV(a,b,rhs,{st=0,x=null}={}){let o=`<polygon points="200,200 180,232 220,232" fill="${K.ink}"/><line x1="200" y1="200" x2="200" y2="120" stroke="${K.ink}" stroke-width="4"/><line x1="30" y1="120" x2="370" y2="120" stroke="${K.ink}" stroke-width="5" stroke-linecap="round"/>`;
 o+=`<path d="M20,120 h160 l-14,70 h-132z" fill="${K.y}55" stroke="${K.ink}" stroke-width="1.6"/><path d="M220,120 h160 l-14,70 h-132z" fill="${K.y}55" stroke="${K.ink}" stroke-width="1.6"/>`;
 let X=30;const n=Math.min(a,8);for(let i=0;i<n;i++){o+=`<rect x="${X}" y="${82}" width="${Math.min(26,150/n-4)}" height="34" rx="5" fill="${K.b}" stroke="${K.ink}" stroke-width="1.4"/>`+tc(X+Math.min(26,150/n-4)/2,104,x!=null?x:'y',x!=null?'w':'l','font-size="13"');X+=Math.min(30,150/n)}
 o+=tc(100,72,`${a}y`,'n','font-size="13"');
 if(st<1)o+=`<rect x="40" y="132" width="120" height="30" rx="6" fill="${K.o}" stroke="${K.ink}" stroke-width="1.4"/>`+tc(100,152,b,'n','font-size="15"');else o+=`<rect x="40" y="132" width="120" height="30" rx="6" fill="#fff" stroke="${K.m}" stroke-width="2" stroke-dasharray="5 3"/>`+tc(100,152,`− ${b}`,'w','font-size="14"');
 o+=`<rect x="240" y="${st<1?82:82}" width="120" height="34" rx="6" fill="${K.g}" stroke="${K.ink}" stroke-width="1.4"/>`+tc(300,104,st<1?rhs:rhs-b,st<1?'n':'w','font-size="16"');
 if(st>=2&&x!=null)o+=tc(300,152,`each y = ${(rhs-b)/a}`,'w','font-size="13"');
 return svg(400,240,o,'balance scale',{a,b,rhs})}
// area model for multiplication
function areaModelV(a,b,{st=0}={}){const pa=String(a).split('').map((d,i,s)=>+d*10**(s.length-1-i)).filter(v=>v),pb=String(b).split('').map((d,i,s)=>+d*10**(s.length-1-i)).filter(v=>v);
 const W=330,H=pb.length>1?150:80,ws=pa.map(v=>Math.max(54,W*v/a)),sw=ws.reduce((x,y)=>x+y,0),hs=pb.map(v=>Math.max(46,H*v/b)),sh=hs.reduce((x,y)=>x+y,0);let o='',x=60;
 pa.forEach((va,i)=>{let y=40;o+=tc(x+ws[i]/2,30,va,'w','font-size="13"');pb.forEach((vb,j)=>{o+=`<rect x="${x}" y="${y}" width="${ws[i]}" height="${hs[j]}" fill="${HEX[(i*2+j+1)%8]}77" stroke="${K.ink}" stroke-width="1.6"/>`;if(st>=1)o+=tc(x+ws[i]/2,y+hs[j]/2+5,va*vb,'w','font-size="13"');if(i===0)o+=t(8,y+hs[j]/2+5,vb,'w','font-size="13"');y+=hs[j]});x+=ws[i]});
 o+=tc(60+sw/2,14,a,'n','font-size="15"');
 if(st>=2)o+=ans(60+sw/2,40+sh+22,a*b);return svg(Math.max(60+sw+20,220),40+sh+(st>=2?40:12),o,`area model ${a} × ${b}`,{a,b})}
// expression order boxes
function exprV(steps,st){// steps: [{e:'string', hi:[start,len]}]
 let o='',y=30,W=300;steps.slice(0,st+1).forEach((s,i)=>{const fs=20,cw=11.5;const x0=12;if(s.hi){o+=`<rect x="${x0+s.hi[0]*cw-3}" y="${y-22}" width="${s.hi[1]*cw+6}" height="30" rx="8" fill="${HEX[(i+5)%8]}66" stroke="${HEX[(i+5)%8]}" stroke-width="2"/>`}o+=t(x0,y,s.e,i?'w':'n',`font-size="${fs}" font-family="ui-monospace,Menlo,monospace" xml:space="preserve"`);W=Math.max(W,s.e.length*cw+40);y+=44});return svg(W,y-14,o,'order of operations')}
// solids
function solidV(n,prism,{hi=null}={}){const cx=150,cy=150,rx=86,ry=30,base=[];for(let i=0;i<n;i++){const a=Math.PI/2+i*2*Math.PI/n+(n===4?Math.PI/4:0);base.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}
 const vis=i=>base[i][1]>=cy-2;let o='';const ed=(p,q2,h)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q2[0].toFixed(1)}" y2="${q2[1].toFixed(1)}" stroke="${hi==='edges'?K.m:K.ink}" stroke-width="${h?1.3:2.2}" ${h?'stroke-dasharray="5 4"':''}/>`;
 const topP=prism?base.map(p=>[p[0],p[1]-110]):null,apex=[cx,cy-130];
 o+=`<polygon points="${(prism?topP:[apex]).concat([]).map(p=>p.join(',')).join(' ')}" fill="${K.t}33"/>`;
 for(let i=0;i<n;i++){const j=(i+1)%n,h=!(vis(i)&&vis(j));o+=ed(base[i],base[j],h);if(prism){o+=ed(topP[i],topP[j],false);o+=ed(base[i],topP[i],!vis(i))}else o+=ed(base[i],apex,!vis(i))}
 if(prism)o=`<polygon points="${topP.map(p=>p.join(',')).join(' ')}" fill="${K.t}66"/>`+o;
 if(hi==='vertices')(prism?base.concat(topP):base.concat([apex])).forEach(p=>o+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.5" fill="${K.o}" stroke="${K.ink}"/>`);
 return svg(300,190,o,`${n}-sided ${prism?'prism':'pyramid'}`,{n,prism})}
function journeyV(parts,{st=0}={}){// parts:[{d,lab}] distances; drawn proportional
 const tot=parts.reduce((a,p)=>a+(p.d||1),0),W=380;let o='',x=20;o+=`<line x1="20" y1="60" x2="${W-20}" y2="60" stroke="${K.ink}" stroke-width="3"/>`;
 parts.forEach((p,i)=>{const w=(W-40)*(p.d||1)/tot;o+=`<rect x="${x}" y="52" width="${w}" height="16" rx="8" fill="${ROW[i%8]}99" stroke="${K.ink}" stroke-width="1.4"/>`+(p.q?q(x+w/2,36):tc(x+w/2,40,p.lab,p.c||'n','font-size="13"'))+(p.sub?tc(x+w/2,92,p.sub,p.sc||'n','font-size="13"'):'');x+=w;o+=`<circle cx="${x}" cy="60" r="6" fill="${K.y}" stroke="${K.ink}" stroke-width="1.4"/>`});
 o+=`<circle cx="20" cy="60" r="6" fill="${K.y}" stroke="${K.ink}" stroke-width="1.4"/><g transform="translate(${st>0?x-30:6},62)"><rect x="0" y="-22" width="34" height="14" rx="5" fill="${K.b}" stroke="${K.ink}"/><circle cx="8" cy="-6" r="4" fill="${K.ink}"/><circle cx="26" cy="-6" r="4" fill="${K.ink}"/></g>`;
 return svg(W,104,o,'journey diagram')}
function tableV(head,rows,{hi=-1}={}){const cw=Math.max(60,330/head.length);let o='';head.forEach((h,i)=>{o+=`<rect x="${4+i*cw}" y="4" width="${cw}" height="30" fill="${ROW[i%8]}" stroke="${K.ink}"/>`+tc(4+i*cw+cw/2,24,h,'l','font-size="13"')});
 rows.forEach((r,j)=>r.forEach((c,i)=>{o+=`<rect x="${4+i*cw}" y="${34+j*30}" width="${cw}" height="30" fill="${i===hi?K.y+'66':'#fff'}" stroke="${K.ink}"/>`+(c==='?'?q(4+i*cw+cw/2,34+j*30+16):tc(4+i*cw+cw/2,34+j*30+20,c,j===0?'n':'w','font-size="14"'))}));
 return svg(head.length*cw+8,38+rows.length*30,o,'table')}
function pizzasV(a,b,{st=0}={}){const per=Math.min(a,6),r=26;let o='';for(let i=0;i<a;i++){const cx=10+r+(i%per)*(2*r+10),cy=10+r+Math.floor(i/per)*(2*r+10);o+=st>=1?fcircle(st>=2?1:0,b,cx,cy,r,K.o):`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${K.y}" stroke="${K.ink}" stroke-width="1.8"/>`;if(st<1)o+=`<circle cx="${cx-8}" cy="${cy-6}" r="4" fill="${K.p}"/><circle cx="${cx+9}" cy="${cy+4}" r="4" fill="${K.p}"/><circle cx="${cx-2}" cy="${cy+12}" r="3.5" fill="${K.g}"/>`}
 const H=Math.ceil(a/per)*(2*r+10)+10;return svg(per*(2*r+10)+12,H,o,`${a} pizzas shared among ${b}`,{a,b})}
function convV(w,p,U,u,f,st){// big unit blocks of f small units
 let o='';const n=Math.min(w,9);for(let i=0;i<n;i++)o+=`<rect x="${10+i*36}" y="14" width="32" height="40" rx="5" fill="${K.b}" stroke="${K.ink}" stroke-width="1.4"/>`+tc(26+i*36,40,`1 ${U}`,'l','font-size="11" fill="#fff"');
 const x=10+n*36+8;o+=`<rect x="${x}" y="${54-Math.max(6,40*p/f)}" width="32" height="${Math.max(6,40*p/f)}" rx="4" fill="${K.o}" stroke="${K.ink}" stroke-width="1.4"/>`;
 o+=tc(10+n*18,74,`${w} ${U}`)+tc(x+16,74,`${p} ${u}`);if(st>=1)o+=tc(10+n*18,96,`= ${w*f} ${u}`,'w','font-size="13"');return svg(Math.max(240,x+80),st>=1?104:84,o,'unit conversion',{w,p})}

// ================= per-skill visuals =================
const g1=(c,i)=>c;// unused helper guard
const VIS={
A1:(m,g,st,N)=>arrayV(m.a,m.b,{ring:st>=1,ringN:m.a,total:st>=N?m.a*m.b:null}),
A2:(m,g,st,N)=>{const q_=Math.floor(m.n/m.d),r=m.n%m.d;return st===0?rowV(m.n,{fill:K.t}):rowV(m.n,{fill:K.t,groupOf:m.d,show:st>=N?q_:Math.max(1,Math.ceil(q_/2))})},
A4:(m,g,st,N)=>st===0?rowV(m.tot,{fill:K.o}):groupsV(m.g,m.k,{fill:K.o,total:st>=N?`${m.g} days`:null}),
A3:(m,g,st,N)=>fbarsV([{n:m.n,d:m.d,lab:`${m.n}/${m.d}`,split:st>=1?m.k:1},{n:st>=N?m.n*m.k:0,d:m.d*m.k,lab:st>=N?`${m.n*m.k}/${m.d*m.k}`:`?/${m.d*m.k}`,lc:st>=N?'w':'n'}],'equivalent fractions'),
B1:(m,g,st,N)=>{const gg=gcd(m.n,m.d);return fbarsV(st===0?[{n:m.n*m.k,d:m.d*m.k,lab:`${m.n*m.k}/${m.d*m.k}`}]:[{n:m.n*m.k,d:m.d*m.k,lab:`${m.n*m.k}/${m.d*m.k}`},{n:m.n/gg,d:m.d/gg,lab:st>=N?`${m.n/gg}/${m.d/gg}`:'?',lc:'w',fill:K.g}],'simplify fraction')},
B2:(m,g,st,N)=>{const W=220,H=180,x0=60,y0=30;let o=`<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#fff" stroke="${K.ink}" stroke-width="2"/>`;
 for(let i=0;i<m.a;i++)o+=`<rect x="${x0+i*W/m.b}" y="${y0}" width="${W/m.b}" height="${H}" fill="${K.b}55"/>`;
 if(st>=1)for(let j=0;j<m.c;j++)o+=`<rect x="${x0}" y="${y0+j*H/m.d}" width="${W}" height="${H/m.d}" fill="${K.y}88"/>`;
 for(let i=1;i<m.b;i++)o+=`<line x1="${x0+i*W/m.b}" y1="${y0}" x2="${x0+i*W/m.b}" y2="${y0+H}" stroke="${K.ink}"/>`;if(st>=1)for(let j=1;j<m.d;j++)o+=`<line x1="${x0}" y1="${y0+j*H/m.d}" x2="${x0+W}" y2="${y0+j*H/m.d}" stroke="${K.ink}" stroke-dasharray="4 3"/>`;
 if(st>=2)o+=`<rect x="${x0}" y="${y0}" width="${m.a*W/m.b}" height="${m.c*H/m.d}" fill="none" stroke="${K.m}" stroke-width="4"/>`;
 o+=tc(x0+m.a*W/m.b/2,y0-10,`${m.a}/${m.b}`)+(st>=1?t(6,y0+m.c*H/m.d/2+5,`${m.c}/${m.d}`):'');if(st>=N)o+=ans(x0+W/2,y0+H+22,`${m.a*m.c}/${m.b*m.d} = ${fr(m.a*m.c,m.b*m.d)}`);
 return svg(x0+W+20,y0+H+(st>=N?40:14),o,'area model for fraction multiplication',{a:m.a,b:m.b,c:m.c,d:m.d})},
B3:(m,g,st,N)=>fbarsV([{n:m.n,d:m.d,lab:`${m.n}/${m.d}`,split:st>=1?m.w:1},...(st>=1?[{n:m.n,d:m.d*m.w,lab:st>=N?`${fr(m.n,m.d*m.w)}`:`÷ ${m.w}`,lc:st>=N?'w':'n',fill:K.g}]:[])],'fraction divided'),
B4:(m,g,st,N)=>{const u=m.tot/m.d,e=st>=1?String(u):null;return barV({rows:[{label:'Total',segs:[{u:m.n,fill:K.o+'cc',each:e,br:st>=N?{ans:m.n*u}:{q:true}},{u:m.d-m.n,fill:'#fff',each:e}]}],top:{t:String(m.tot)},alt:`bar of ${m.d} units, total ${m.tot}`})},
C1:(m,g,st,N)=>{const z=String(m.p).length-1;const from=m.op==='×'?m.n:m.n,to=m.op==='×'?m.n*m.p:m.n/m.p;const ar=st>=1?tc(30,110,`${m.op==='×'?'← each digit moves':'each digit moves →'} ${z} place${z>1?'s':''}`,'w','text-anchor="start" font-size="13"'):'';return pvV(st>=N?to:from,{show:true,arrow:ar})},
D1:(m,g,st,N)=>barV({rows:[{label:'100%',segs:[{u:m.p/5,fill:K.o+'cc',br:st>=N?{ans:'$'+m.p*m.b/100}:{t:`${m.p}%`}},{u:20-m.p/5,fill:'#fff',units:st>=1}],}],top:{t:`$${m.b}`},alt:'percentage bar'}),
E1:(m,g,st,N)=>{const gg=gcd(m.a,m.b),uu=m.k*gg;return barV({rows:[{label:'First',segs:[{u:m.a/gg,solid:st<1,t:st>=N?String(m.a/gg)+' units':null,c:'w'}],br:{t:String(m.a*m.k)}},{label:'Second',segs:[{u:m.b/gg,solid:st<1,t:st>=N?String(m.b/gg)+' units':null,c:'w'}],br:{t:String(m.b*m.k)}}],alt:'ratio bars'})},
F1:(m,g,st,N)=>barGraphV(m.xs.map((_,i)=>`#${i+1}`),m.xs,niceStep(Math.max(...m.xs)),{show:true,avg:st>=N?m.xs.reduce((a,b)=>a+b,0)/m.xs.length:null}),
G1:(m,g,st,N)=>{const W=260,H=150,x=20,y=14,apx=x+W*.35;let o='';if(st>=1)o+=`<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${K.y}33" stroke="${K.v}" stroke-width="2" stroke-dasharray="6 4"/>`;
 o+=`<polygon points="${x},${y+H} ${x+W},${y+H} ${apx},${y}" fill="${K.o}88" stroke="${K.ink}" stroke-width="2.4"/><line x1="${apx}" y1="${y}" x2="${apx}" y2="${y+H}" stroke="${K.ink}" stroke-dasharray="6 4" stroke-width="1.6"/><rect x="${apx}" y="${y+H-12}" width="12" height="12" fill="none" stroke="${K.ink}"/>`;
 o+=tc(x+W/2,y+H+22,`${m.b} cm`)+t(apx+8,y+H/2,`${m.h} cm`);if(st>=N)o+=ans(x+W/2,y+H+48,`${m.b*m.h/2} cm²`);return svg(W+40,H+(st>=N?72:36),o,`triangle base ${m.b} height ${m.h}`,{b:m.b,h:m.h})},
H1:(m,g,st,N)=>tilesV(m.a,m.c,m.b,{group:st>=1}),
H2:(m,g,st,N)=>tilesV(m.a,0,m.b,{x:st>=1?m.x:null,letter:'y'}),
J1:(m,g,st,N)=>circleV(m.r,true,{show:st>=N?ans(110,150,`${+(3.14*m.r*m.r).toFixed(2)} cm²`):''}),
J2:(m,g,st,N)=>circleV(m.d,false,{fill:K.v,show:st>=N?`<circle cx="110" cy="104" r="86" fill="none" stroke="${K.o}" stroke-width="6"/>`+ans(110,150,`${+(3.14*m.d).toFixed(2)} cm`):''}),
K1:(m,g,st,N)=>{const parts=[];for(let i=0;i<m.h;i++)parts.push({d:1,lab:m.mode==='s'?(st>=N?`${m.sp} km`:''):`${m.sp} km`,c:m.mode==='s'?'w':'n',sub:m.mode==='t'?(st>=N?'1 h':''):'1 h',sc:m.mode==='t'?'w':'n'});
 if(m.mode==='d'&&st<N)parts.forEach((p,i)=>{if(i)p.lab='';p.c='n'});if(m.mode==='d'&&st<N)parts[0].lab=`${m.sp} km`;if(m.mode==='d'&&st>=N)parts.forEach(p=>p.c='w');
 if(m.mode==='t')return barV({rows:[{label:'Distance',segs:Array.from({length:m.h},()=>({u:1,t:st>=1?`${m.sp}`:'',c:st>=1?'w':'n'})),br:st>=N?{ans:`${m.h} h`}:{q:true}}],top:{t:`${m.sp*m.h} km`},alt:'distance bar'});
 if(m.mode==='s')return barV({rows:[{label:'Distance',segs:Array.from({length:m.h},()=>({u:1,t:st>=N?`${m.sp}`:'',c:'w'})),br:{t:`${m.h} h`}}],top:{t:`${m.sp*m.h} km`},alt:'distance bar'});
 return barV({rows:[{label:'Distance',segs:Array.from({length:m.h},(_,i)=>({u:1,t:i===0||st>=1?`${m.sp}`:'',c:i===0?'n':'w'})),br:st>=N?{ans:`${m.sp*m.h} km`}:{q:true}}],top:{t:`${m.h} h`},alt:'distance bar'})},
L1:(m,g,st,N)=>barV({rows:[{label:m.nm,segs:[{u:m.a,each:st>=2?String(m.u):null}],br:st>=N?{ans:'$'+m.a*m.u}:{q:true}},{label:m.nm2,segs:[{u:m.b,each:st>=2?String(m.u):null}]}],side:{t:`$${(m.a+m.b)*m.u}`},alt:'ratio bar model'}),
M1:(m,g,st,N)=>{const d=m.p/5,base=20;return barV({rows:[{label:'Before',segs:[{u:base,units:false,solid:true}],br:{t:`$${m.b}`}},{label:'After',segs:m.up?[{u:base,solid:true,fill:ROW[1]+'99'},{u:d,fill:K.g,t:st>=1?`+${m.b*m.p/100}`:`${m.p}%`,c:st>=1?'w':'n'}]:[{u:base-d,solid:true,fill:ROW[1]+'99'},{u:d,fill:'#fff',dash:true,t:st>=1?`−${m.b*m.p/100}`:`${m.p}%`,c:st>=1?'w':'n'}],br:st>=N?{ans:'$'+(m.up?m.b+m.b*m.p/100:m.b-m.b*m.p/100)}:{q:true}}],alt:'percentage change bar model'})},
N1:(m,g,st,N)=>cuboidV(m.l,m.w,m.h,{units:st>=1}),
// ---------- P1 ----------
'P1-01':(m,g,st,N)=>arrayV(m.a,m.b,{fill:HEX[(m.a+m.b)%8],ring:st>=1,ringN:st>=N?m.a:Math.ceil(m.a/2),total:st>=N?m.a*m.b:null}),
'P1-02':(m,g,st,N)=>blocksV([{n:m.x,label:String(m.x)},{n:m.y,label:String(m.y),col:K.o}],`base ten blocks for ${m.x} and ${m.y}`),
'P1-03':(m,g,st,N)=>{let o=`<line x1="150" y1="50" x2="80" y2="120" stroke="${K.ink}" stroke-width="2.5"/><line x1="150" y1="50" x2="220" y2="120" stroke="${K.ink}" stroke-width="2.5"/><circle cx="150" cy="44" r="32" fill="${K.y}" stroke="${K.ink}" stroke-width="2"/><circle cx="80" cy="128" r="30" fill="${K.t}" stroke="${K.ink}" stroke-width="2"/><circle cx="220" cy="128" r="30" fill="#fff" stroke="${K.ink}" stroke-width="2" ${st<N?'stroke-dasharray="6 4"':''}/>`+tc(150,52,m.n,'n','font-size="22"')+tc(80,136,m.p,'n','font-size="20"')+(st>=N?ans(220,128,m.n-m.p):q(220,128));
 let x=20;const y=180;for(let i=0;i<m.n;i++){const fill=i<m.p?K.t:(st>=1?K.o:'#fff');o+=`<circle cx="${x+i*14+(i>=10?10:0)}" cy="${y}" r="6" fill="${fill}" stroke="${K.ink}" stroke-width="1.2"/>`}
 return svg(300,196,o,`number bond: ${m.n} is ${m.p} and ?`,{n:m.n,p:m.p})},
'P1-04':(m,g,st,N)=>blocksV([{n:m.a,label:String(m.a)},{n:m.b,label:'+ '+m.b,col:K.o},...(st>=N?[{n:m.a+m.b,label:'= '+(m.a+m.b),col:K.g,cls:'w'}]:[])],`base ten blocks ${m.a} + ${m.b}`),
'P1-05':(m,g,st,N)=>{const takeO=Math.min(m.b%10,m.a%10>=m.b%10?m.b%10:0);const rg=m.a%10<m.b%10;const show=st>=1;
 if(!show)return blocksV([{n:m.a,label:String(m.a)},{n:m.b,label:'take away '+m.b,col:K.o}],`take ${m.b} from ${m.a}`);
 return blocksV([{n:m.a,label:String(m.a),cross:[0,0,0]},{n:m.a-m.b,label:st>=N?'= '+(m.a-m.b):'left',col:K.g,cls:'w'}],`take ${m.b} from ${m.a}`)},
'P1-06':(m,g,st,N)=>{const s=m.xs[1]-m.xs[0],all=[...m.xs,m.nx],mn=Math.min(...all),mx=Math.max(...all);const step=Math.abs(s);return nlV({min:mn-step,max:mx+step,step,lab:step,marks:all.map((v,i)=>i<4?{v,t:v}:st>=N?{v,t:v,c:'w',col:K.g}:{v,q:true}),jumps:st>=1?all.slice(0,-1).map((v,i)=>({a:v,b:all[i+1],t:(s>0?'+':'−')+step})):[]})},
'P1-07':(m,g,st,N)=>groupsV(m.g,m.k,{fill:K.o,total:st>=N?m.g*m.k:null}),
'P1-08':(m,g,st,N)=>st===0?rowV(m.g*m.k,{fill:K.m}):groupsV(m.g,m.k,{fill:K.m,plates:true,deal:st>=N?-1:1,total:st>=N?`${m.k} each`:null}),
'P1-09':(m,g,st,N)=>clipsV(m.n,{count:st>=1,item:m.it}),
'P1-10':(m,g,st,N)=>{if(st===0)return coinsV(m.cs);let o='',x=8,run=0;m.cs.forEach((c,i)=>{const it=coin(x,34,c);o+=it.o;run+=c;o+=tc(x+it.w/2-3,82,run+'¢','w','font-size="12"');x+=it.w});return svg(Math.max(160,x+8),92,o,'coins counted on',{coins:m.cs})},
'P1-11':(m,g,st,N)=>clockV(m.h,m.mi,{label:st>=N?`${m.h}:${String(m.mi).padStart(2,'0')}`:null}),
'P1-12':(m,g,st,N)=>picGraphV(m.labs,m.c,'1 child',{sym:'fruit',hi:st>=1?[m.i,m.j]:[],show:st>=1}),
'P1-13':(m,g,st,N)=>{const i=m.ks.indexOf(m.tgt);return st===0?'':svg(120,110,shapeInner(m.tgt,ROW[i%8]),m.tgt)},
// ---------- P2 ----------
'P2-01':(m,g,st,N)=>pvV(m.v,{hi:st>=1?m.k:-1,show:st>=1}),
'P2-02':(m,g,st,N)=>pvColV(m.a,m.b,m.add,st>=N),
'P2-03':(m,g,st,N)=>arrayV(m.b,m.a,{fill:K.b,ring:st>=1,ringN:m.b,total:st>=N?m.a*m.b:null}),
'P2-04':(m,g,st,N)=>st===0?rowV(m.d*m.q,{fill:K.g}):rowV(m.d*m.q,{fill:K.g,groupOf:m.d,show:m.q}),
'P2-05':(m,g,st,N)=>barV({rows:[{label:'Baked',segs:[{u:m.b,fill:K.o+'cc',t:String(m.b),units:false},{u:m.c,fill:K.m+'99',t:String(m.c),units:false},{u:m.a-m.b-m.c,fill:'#fff',units:false,...(st>=N?{ans:m.a-m.b-m.c}:{q:true})}],}],top:{t:String(m.a)},unitW:Math.max(.4,330/m.a),alt:'bar model'}),
'P2-06':(m,g,st,N)=>{let o=fbar(m.n,m.d,10,14,240,40,K.m);o+=fcircle(m.n,m.d,320,34,30,K.m);if(st>=N)o+=ans(130,80,fr(m.n,m.d));return svg(370,st>=N?98:72,o,`${m.n} of ${m.d} parts shaded`,{n:m.n,d:m.d})},
'P2-07':(m,g,st,N)=>{const r=m.add?m.a+m.b:m.a-m.b;return fbarsV([{n:m.a,d:m.d,lab:`${m.a}/${m.d}`},{n:m.b,d:m.d,lab:`${m.add?'+':'−'} ${m.b}/${m.d}`,fill:K.o},...(st>=1?[{n:r,d:m.d,lab:st>=N?`= ${fr(r,m.d)}`:`= ${r}/${m.d}`,lc:'w',fill:K.g}]:[])],'like fractions')},
'P2-08':(m,g,st,N)=>rulerV(m.s,m.e,{show:st>=N}),
'P2-09':(m,g,st,N)=>{const u=Math.max(.3,300/(m.a*1.05));return barV({unitW:u,rows:[{label:m.it,segs:[{u:m.a,units:false,t:`${m.a} g`}]},{label:m.it2,segs:[{u:m.a-m.b,units:false,fill:K.o+'99',t:st>=1?`${m.a-m.b} g`:null,c:'w'},{u:m.b,units:false,fill:'#fff',dash:true,t:`${m.b} g`}]}],side:st>=N?{ans:`${2*m.a-m.b} g`}:{q:true},alt:'comparison bar model'})},
'P2-10':(m,g,st,N)=>beakerV(m.n,m.v,{show:st>=N}),
'P2-11':(m,g,st,N)=>m.buy?moneyV([{label:'Notebook',c:m.a},{label:'Pen',c:m.b},...(st>=N?[{label:'Altogether',c:m.a+m.b,cls:'w'}]:[])],'money'):moneyV([{label:'Paid',c:m.p},{label:'Cost',c:m.a},...(st>=N?[{label:'Change',c:m.p-m.a,cls:'w'}]:[])],'money'),
'P2-12':(m,g,st,N)=>clockV(m.h,m.mi,{label:st>=N?`${m.h}:${String(m.mi).padStart(2,'0')}`:null}),
'P2-13':(m,g,st,N)=>picGraphV(m.labs,m.c,`${m.k} pupils`,{sym:'star',hi:st>=1?[m.i]:[],show:st>=N,k:m.k}),
// ---------- P3 ----------
'P3-01':(m,g,st,N)=>pvV(m.v,{hi:m.k,show:st>=1}),
'P3-02':(m,g,st,N)=>pvColV(m.a,m.b,m.add,st>=N),
'P3-03':(m,g,st,N)=>areaModelV(m.a,m.b,{st:st>=N?2:st}),
'P3-04':(m,g,st,N)=>barV({rows:[{label:'Total',segs:Array.from({length:m.d},(_,i)=>({u:1,t:i===0?(st>=N?String(m.q):null):'',q:i===0&&st<N,ans:null,c:'w'})).concat(m.r?[{u:.6,fill:K.y,t:st>=1?`r${m.r}`:'',c:'w'}]:[])}],top:{t:String(m.n)},unitW:Math.min(46,300/m.d),alt:`${m.n} split into ${m.d} equal parts`}),
'P3-05':(m,g,st,N)=>fbarsV([{n:m.a,d:m.b,lab:`${m.a}/${m.b}`},{n:m.c,d:m.d,lab:`${m.c}/${m.d}`,fill:K.o}],'compare fractions'),
'P3-06':(m,g,st,N)=>{const k=m.D/m.d,A=m.a*k,r=m.add?A+m.b:A-m.b;return fbarsV([{n:m.a,d:m.d,lab:`${m.a}/${m.d}`,split:st>=1?k:1},{n:m.b,d:m.D,lab:`${m.add?'+':'−'} ${m.b}/${m.D}`,fill:K.o},...(st>=2?[{n:r,d:m.D,lab:`= ${st>=N?fr(r,m.D):r+'/'+m.D}`,lc:'w',fill:K.g}]:[])],'related fractions')},
'P3-07':(m,g,st,N)=>{const u=Math.max(.02,300/m.t);return barV({unitW:u,rows:[{label:'Had',segs:[{u:m.bb,units:false,fill:K.o+'cc',t:fm(m.bb)},{u:m.c,units:false,fill:K.m+'99',t:m.c*u>60?fm(m.c):''},{u:m.t-m.bb-m.c,units:false,fill:'#fff',...(st>=N?{ans:fm(m.t-m.bb-m.c)}:{q:true})}]}],top:{t:fm(m.t)},alt:'money bar model',cmp:(x0,uw,y0)=>m.c*u>60?'':tc(x0+(m.bb+m.c/2)*uw,y0+56,fm(m.c),'n','font-size="13"')})},
'P3-08':(m,g,st,N)=>convV(m.w,m.p,m.U,m.u,1000,st),
'P3-09':(m,g,st,N)=>{const e=m.h*60+m.mi+m.d,eh=Math.floor(e/60),em=e%60;const c1=clockV(m.h,m.mi,{label:`Start ${m.h}:${String(m.mi).padStart(2,'0')}`}),c2=clockV(eh,em,{label:`End ${eh}:${String(em).padStart(2,'0')}`});
 const tl=st>=1?nlV({min:0,max:m.d,step:5,lab:m.d<=60?15:30,unit:' min',marks:[{v:0,t:`${m.h}:${String(m.mi).padStart(2,'0')}`,c:'w',col:K.b},{v:m.d,t:`${eh}:${String(em).padStart(2,'0')}`,c:'w',col:K.o}],jumps:[{a:0,b:m.d,t:st>=N?`${m.d} min`:'?'}]}):'';return `<div class="viz-row">${c1}${c2}</div>${tl}`},
'P3-10':(m,g,st,N)=>angleV(90,{ref:true,lab:'right angle',col:K.t}),
'P3-11':(m,g,st,N)=>gridV(m.c,m.r,{count:st>=N}),
'P3-12':(m,g,st,N)=>rectV(m.l,m.w,{show:st>=1?(x,y,W,H)=>`<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="none" stroke="${K.m}" stroke-width="5" stroke-dasharray="${st>=N?'0':'10 6'}"/>`+(st>=N?ans(x+W/2,y+H/2,`${2*(m.l+m.w)} cm`):''):null}),
'P3-13':(m,g,st,N)=>barGraphV(m.st,m.v,m.step,{hi:st>=1?[m.hi,m.lo]:[]}),
// ---------- P4 ----------
'P4-01':(m,g,st,N)=>{const lo=Math.floor(m.v/m.p)*m.p,hi=lo+m.p,a=Math.round(m.v/m.p)*m.p;return nlV({min:lo,max:hi,step:m.p/10,lab:m.p/2,marks:[{v:m.v,t:m.v,col:K.o},...(st>=N?[{v:a,t:'≈ '+a,c:'w',col:K.g}]:[])],jumps:st>=1?[{a:m.v,b:a,t:'nearer',col:K.m}]:[]})},
'P4-02':(m,g,st,N)=>m.l!=null?multV(m.a,m.b,m.l,st,N):factV(m.x,m.y,m.g,st,N),
'P4-03':(m,g,st,N)=>areaModelV(m.a,m.b,{st:st>=N?2:st>=1?1:0}),
'P4-04':(m,g,st,N)=>barV({rows:[{label:'Total',segs:Array.from({length:m.d},(_,i)=>({u:1,q:i===0&&st<N,t:i===0&&st>=N?String(m.q):'',c:'w'}))}],top:{t:String(m.d*m.q)},unitW:Math.min(48,300/m.d),alt:`${m.d*m.q} split into ${m.d} equal parts`}),
'P4-05':(m,g,st,N)=>{const L=[];for(let i=0;i<m.w;i++)L.push({n:m.d,d:m.d,lab:st>=1?`${m.d}/${m.d}`:'1 whole',lc:st>=1?'w':'l',fill:K.b});L.push({n:m.n,d:m.d,lab:`${m.n}/${m.d}`,fill:K.o});if(st>=N)L.push({n:0,d:1,lab:'',fill:'#fff'});const v=fbarsV(L.slice(0,m.w+1),'mixed number');return st>=N?v.replace('</svg>',ans(150,(m.w+1)*46+14,`${m.w*m.d+m.n}/${m.d}`)+'</svg>').replace(/viewBox="0 0 370 (\d+)"/,(a,h)=>`viewBox="0 0 370 ${+h+34}"`):v},
'P4-06':(m,g,st,N)=>{const k=m.D/m.d,r=m.a*k+m.b;return fbarsV([{n:m.a,d:m.d,lab:`${m.a}/${m.d}`,split:st>=1?k:1},{n:m.b,d:m.D,lab:`+ ${m.b}/${m.D}`,fill:K.o},...(st>=2?[{n:m.D,d:m.D,lab:'1 whole',lc:'w',fill:K.g},{n:r-m.D,d:m.D,lab:`= ${st>=N?fr(r,m.D):r+'/'+m.D}`,lc:'w',fill:K.g}]:[])],'fractions above 1')},
'P4-07':(m,g,st,N)=>pvV(m.v,{hi:st>=1?-m.k:-99,show:st>=1}),
'P4-08':(m,g,st,N)=>pvColV(m.a/100,m.b/100,m.add,st>=N,2),
'P4-09':(m,g,st,N)=>barV({rows:[{label:'Total',segs:Array.from({length:m.b},(_,i)=>({u:1,t:i===0||st>=1?f2(m.a/100):'',c:i?'w':'n'})),br:st>=N?{ans:f2(m.a*m.b/100)}:{q:true}}],unitW:Math.min(60,320/m.b),alt:`${m.b} groups of ${m.a/100}`}),
'P4-10':(m,g,st,N)=>{const v=m.h/100,sc=m.one?.1:1,lo=Math.floor(v/sc+1e-9)*sc,hi=lo+sc,a=m.one?Math.round(m.h/10)/10:Math.round(m.h/100);return nlV({min:+lo.toFixed(2),max:+hi.toFixed(2),step:sc/10,lab:sc/2,marks:[{v,t:f2(v),col:K.o},...(st>=N?[{v:a,t:'≈ '+(m.one?a.toFixed(1):a),c:'w',col:K.g}]:[])],jumps:st>=1?[{a:v,b:a,t:'nearer',col:K.m}]:[]})},
'P4-11':(m,g,st,N)=>straightV(m.d,{show:st>=N}),
'P4-12':(m,g,st,N)=>lV(m.W,m.H,m.a,m.b,{show:st>=1}),
'P4-13':(m,g,st,N)=>lineGraphV(m.d,m.v,10,{hi:st>=1?[m.i,m.j]:[]}),
// ---------- P5 ----------
'P5-01':(m,g,st,N)=>pvV(m.v,{hi:st>=1?m.k:-1,show:st>=1}),
'P5-02':(m,g,st,N)=>exprV(opSteps(m.expr),Math.min(st,2)),
'P5-03':(m,g,st,N)=>{const L=m.b*m.d/gcd(m.b,m.d);return fbarsV([{n:m.a,d:m.b,lab:`${m.a}/${m.b}`,split:st>=1?L/m.b:1},{n:m.c,d:m.d,lab:`${m.add?'+':'−'} ${m.c}/${m.d}`,fill:K.o,split:st>=1?L/m.d:1},...(st>=N?[{n:Math.abs(m.add?m.a*L/m.b+m.c*L/m.d:m.a*L/m.b-m.c*L/m.d),d:L,lab:`= ${g.a}`,lc:'w',fill:K.g}]:[])].filter(b=>b.n<=b.d),'unlike fractions')},
'P5-04':(m,g,st,N)=>pizzasV(m.a,m.b,{st:st>=N?2:st}),
'P5-05':(m,g,st,N)=>{const v=f2(m.x/m.f);return pvV(st>=N?String(m.x):v,{show:true,arrow:tc(10,110,st>=1?`× ${m.f}: digits move ${String(m.f).length-1} places left`:`${v} ${m.U} → ${m.u}`,'w','text-anchor="start" font-size="13"')})},
'P5-06':(m,g,st,N)=>{const sh=Math.min(m.n,m.m);return barV({rows:[{label:`${m.n} cost`,segs:Array.from({length:m.n},(_,i)=>({u:1,t:st>=1&&i===0?fm(m.c):'',c:'w'})),br:{t:fm(m.c*m.n)}},{label:`${m.m} cost`,segs:Array.from({length:m.m},()=>({u:1})),br:st>=N?{ans:fm(m.c*m.m)}:{q:true}}],unitW:Math.min(46,300/Math.max(m.n,m.m)),alt:'unit bar model'})},
'P5-07':(m,g,st,N)=>cuboidV(m.l,m.w,m.h,{water:st>=N?1:null}),
'P5-08':(m,g,st,N)=>triV(m.a,m.b,{labels:[`${m.a}°`,`${m.b}°`,st>=N?{s:`${180-m.a-m.b}°`}:'?']}),
'P5-09':(m,g,st,N)=>paraV(m.x,{show:st>=N}),
'P5-10':(m,g,st,N)=>barV({rows:[{label:'Pupils',segs:[{u:m.x/m.N*20,units:false,fill:K.o+'cc',t:String(m.x)},{u:20-m.x/m.N*20,units:false,fill:'#fff'}],br:{t:String(m.N)}},{label:'Percent',segs:[{u:m.x/m.N*20,units:false,fill:K.g+'cc',...(st>=N?{ans:`${100*m.x/m.N}%`}:{q:true})},{u:20-m.x/m.N*20,units:false,fill:'#fff'}],br:st>=1?{t:'100%',c:'w'}:null}],alt:'part of a whole as a percentage'}),
'P5-11':(m,g,st,N)=>{const first=/\? :/.test(g.q);return tableV(['','First','Second'],[['ratio',String(m.a),String(m.b)],[`× ${st>=1?m.k:'?'}`,first?(st>=N?String(m.a*m.k):'?'):String(m.a*m.k),first?String(m.b*m.k):(st>=N?String(m.b*m.k):'?')]],{})},
'P5-12':(m,g,st,N)=>{const labs=m.xs.map((_,i)=>`#${i+1}`).concat([`#${m.n}`]),vals=m.xs.concat([m.last]);return barGraphV(labs,vals,niceStep(Math.max(...vals)),{show:true,qIdx:st>=N?-1:m.n-1,avg:m.avg,hi:st>=N?[m.n-1]:[]})},
'P5-13':(m,g,st,N)=>barV({rows:[{label:'Total',segs:Array.from({length:m.d},(_,i)=>({u:1,q:i===0&&st<N,t:i===0&&st>=N?f2(m.q/100):'',c:'w'}))}],top:{t:f2(m.q*m.d/100)},unitW:Math.min(48,300/m.d),alt:'decimal shared equally'}),
// ---------- P6 ----------
'P6-01':(m,g,st,N)=>balanceV(m.a,m.b,m.a*m.x+m.b,{st,x:st>=N?m.x:null}),
'P6-02':(m,g,st,N)=>{const L=m.b*m.d;return fbarsV([{n:m.a,d:m.b,lab:`${m.a}/${m.b}`,split:st>=1?m.d:1},{n:m.c,d:m.d,lab:`÷ ${m.c}/${m.d}`,fill:K.o,split:st>=1?m.b:1}],'fraction division')},
'P6-03':(m,g,st,N)=>{const p=m.p,q_=m.q;const units=p*q_;return barV({rows:[{label:'At first',segs:[{u:q_,fill:K.o+'cc',t:'watch',c:'l',units:st>=2},{u:(p-1),fill:K.m+'88',t:st>=1?'bag':'',c:'l',units:st>=2,solid:st<2},{u:(p-1)*q_-(p-1),fill:'#fff',t:`$${m.left}`,units:st>=2,solid:st<2}],...(st>=N?{br:{ans:'$'+m.T}}:{br:{q:true}})}],top:{t:st>=1?`1/${p} spent on watch, then 1/${q_} of the rest on bag`:`1/${p} then 1/${q_} of the rest`,c:'w'},unitW:Math.min(30,300/units),alt:'fraction of a remainder bar model'})},
'P6-04':(m,g,st,N)=>barV({rows:[{label:'Usual',segs:[{u:10,solid:st<1},],br:st>=N?{ans:`100% = $${m.u}`}:{t:'100%',c:'l'}},{label:'Paid',segs:[{u:10-m.p/10,fill:K.g+'cc',t:`$${m.paid}`,solid:st<1},{u:m.p/10,fill:'#fff',dash:true,t:`${m.p}%`}]}],alt:'discount bar model'}),
'P6-05':(m,g,st,N)=>barV({rows:[{label:'Ahmad',segs:[{u:m.a,each:st>=2?String(m.u):null}],br:m.who===0?(st>=N?{ans:'$'+m.a*m.u}:{q:true}):null},{label:'Mei Ling',segs:[{u:m.b,each:st>=2?String(m.u):null}],br:m.who===1?(st>=N?{ans:'$'+m.b*m.u}:{q:true}):null},{label:'Ravi',segs:[{u:m.c,each:st>=2?String(m.u):null}],br:m.who===2?(st>=N?{ans:'$'+m.c*m.u}:{q:true}):null}],side:{t:`$${m.tot}`},alt:'three-way ratio bar model'}),
'P6-06':(m,g,st,N)=>journeyV([{d:m.s1*m.t1,lab:st>=1?`${m.s1*m.t1} km`:`${m.s1} km/h`,c:st>=1?'w':'n',sub:`${m.t1} h`},{d:m.d2,lab:`${m.d2} km`,sub:`${m.t2} h`}],{st}),
'P6-07':(m,g,st,N)=>semiV(m.d,{show:st>=1,per:m.per}),
'P6-08':(m,g,st,N)=>cuboidV(m.l,m.w,m.h*1.6,{water:1/1.6,labels:[`${m.l} cm`,`${m.w} cm`,st>=N?`${m.h} cm`:'?']}),
'P6-09':(m,g,st,N)=>cubeV(),
'P6-10':(m,g,st,N)=>solidV(m.n,m.pr,{hi:st>=1?m.what:null}),
'P6-11':(m,g,st,N)=>pieV(m.labs.map((l,k)=>[l,m.ps[k]]),{hi:st>=1?m.i:-1}),
'P6-12':(m,g,st,N)=>{const b=(180-m.ap)/2;return triV(b,b,{labels:[st>=N?{s:`${b}°`}:'?',st>=N?{s:`${b}°`}:'',`${m.ap}°`],fill:K.t,extra:''})},
'P6-13':(m,g,st,N)=>quarterV(m.r,{show:Math.min(st,2)}),
};
function niceStep(mx){const raw=mx/5;const p=10**Math.floor(Math.log10(raw));return [1,2,5,10].map(k=>k*p).find(s=>s>=raw)}
function shapeInner(k,col){return {triangle:`<polygon points="60,10 108,98 12,98" fill="${col}" stroke="${K.ink}" stroke-width="2"/>`,square:`<rect x="20" y="15" width="80" height="80" fill="${col}" stroke="${K.ink}" stroke-width="2"/>`,rectangle:`<rect x="6" y="30" width="108" height="52" fill="${col}" stroke="${K.ink}" stroke-width="2"/>`,circle:`<circle cx="60" cy="55" r="44" fill="${col}" stroke="${K.ink}" stroke-width="2"/>`,semicircle:`<path d="M12,80 A48,48 0 0 1 108,80 Z" fill="${col}" stroke="${K.ink}" stroke-width="2"/>`}[k]}
function cubeV(){return svg(140,130,`<polygon points="20,40 80,40 110,14 50,14" fill="${K.y}"/><polygon points="80,40 110,14 110,74 80,100" fill="${K.o}"/><rect x="20" y="40" width="60" height="60" fill="${K.y}aa"/><path d="M20,40 h60 v60 h-60z M80,40 l30,-26 v60 l-30,26 M20,40 l30,-26 h60" fill="none" stroke="${K.ink}" stroke-width="2"/>`,'a cube has 6 square faces')}
function pvColV(a,b,add,done,dec=0){// column method on a place-value grid
 const r=add?a+b:a-b;const fmt=x=>dec?x.toFixed(dec):String(x);const A=fmt(a),B=fmt(b),Rr=fmt(+r.toFixed(dec));const L=Math.max(A.length,B.length,Rr.length);const pad=s=>s.padStart(L,' ');const cw=34,x0=60;let o='';
 const rowY=[40,80,128];[pad(A),pad(B),done?pad(Rr):''].forEach((s,ri)=>{for(let i=0;i<L;i++){const ch=s[i]||' ';if(ch===' ')continue;if(ch!=='.'){const pl=(dec?(s.indexOf('.')<0?L:s.indexOf('.')):L)-i-(dec&&i>s.indexOf('.')&&s.indexOf('.')>=0?0:1);}o+=tc(x0+i*cw+cw/2,rowY[ri],ch,ri<2?'d':'w','font-size="24"')}});
 // colour columns
 let cols='';for(let i=0;i<L;i++){const ch=pad(A)[i];if(ch==='.')continue;cols+=`<rect x="${x0+i*cw+2}" y="12" width="${cw-4}" height="128" rx="6" fill="${ROW[(L-i)%8]}2a"/>`}
 o=cols+o+tc(30,80,add?'+':'−','w','font-size="24"')+`<line x1="${x0-34}" y1="94" x2="${x0+L*cw}" y2="94" stroke="${K.ink}" stroke-width="2.5"/>`+(done?'':q(x0+L*cw/2,124));
 return svg(x0+L*cw+20,146,o,'column method',{a,b})}
function multV(a,b,l,st,N){const top=Math.max(l,a*6,b*6);const mk=(n,col)=>Array.from({length:Math.floor(top/n)},(_,i)=>({v:(i+1)*n,t:(i+1)*n,c:'w',col:(i+1)*n===l&&st>=N?K.g:col}));
 const lineA=nlV({min:0,max:top,step:Math.max(1,gcd(a,b)),lab:top>60?10:Math.max(a,b),marks:st>=1?mk(a,K.b):[{v:a,t:a,col:K.b}],W:420}),lineB=nlV({min:0,max:top,step:Math.max(1,gcd(a,b)),lab:top>60?10:Math.max(a,b),marks:st>=2?mk(b,K.o):[{v:b,t:b,col:K.o}],W:420});return `<div class="viz-col"><div class="viz-cap">Multiples of ${a}</div>${lineA}<div class="viz-cap">Multiples of ${b}</div>${lineB}</div>`}
function factV(x,y,gg,st,N){const fs=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);const row=(n,col)=>{const f=st>=1?fs(n):[];if(!f.length){return svg(200,40,t(6,26,`${n}:`,'n','font-size="16"')+t(50,26,'factors?','l','font-size="14"'),`factors of ${n}`,{n})}let o=t(6,26,`${n}:`,'n','font-size="16"');f.forEach((v,i)=>{const common=st>=1&&y%v===0&&x%v===0;o+=`<circle cx="${60+i*34}" cy="20" r="14" fill="${common?(v===gg&&st>=N?K.g:K.y):'#fff'}" stroke="${col}" stroke-width="2"/>`+tc(60+i*34,25,v,'w','font-size="12"')});return svg(70+f.length*34,40,o,`factors of ${n}`,{n})};return `<div class="viz-col">${row(x,K.b)}${row(y,K.o)}</div>`}
function opSteps(expr){const toks=expr;// build visual steps from the expression string
 let m;if(m=expr.match(/^\((\d+) \+ (\d+)\) × (\d+)$/)){const s=+m[1]+ +m[2];return[{e:expr,hi:[0,m[0].indexOf(')')+1]},{e:`${s} × ${m[3]}`,hi:[0,`${s} × ${m[3]}`.length]},{e:`= ${s*m[3]}`}]}
 if(m=expr.match(/^(\d+) \+ (\d+) × (\d+) − (\d+)$/)){const p=m[2]*m[3],i=expr.indexOf(m[2]+' ×');return[{e:expr,hi:[i,`${m[2]} × ${m[3]}`.length]},{e:`${m[1]} + ${p} − ${m[4]}`,hi:[0,`${m[1]} + ${p} − ${m[4]}`.length]},{e:`= ${+m[1]+p-m[4]}`}]}
 if(m=expr.match(/^(\d+) ÷ (\d+) \+ (\d+)$/)){const d=m[1]/m[2];return[{e:expr,hi:[0,`${m[1]} ÷ ${m[2]}`.length]},{e:`${d} + ${m[3]}`,hi:[0,`${d} + ${m[3]}`.length]},{e:`= ${d+ +m[3]}`}]}
 return[{e:expr}]}

// ---------- concrete (CPA) pictures for Learn ----------
const CONC=(id,m,g)=>{const n=+g.a;try{
 if(/^(A1|P2-03|P1-07)$/.test(id))return groupsV(m.a?m.a:(m.g||m.b),m.b?(m.a&&id!=='P2-03'?m.b:m.a):m.k,{fill:K.y});
 if(/^(P1-0[2-5]|P2-0[12]|P3-0[12])$/.test(id))return blocksV([{n:Math.min(999,m.a||m.x||m.v||m.n),label:String(Math.min(999,m.a||m.x||m.v||m.n))}],'base ten blocks');
 if(/^(A3|B1|B3|P2-06|P2-07|P3-05|P3-06|P4-05|P4-06|P5-03|P6-02)$/.test(id)){const d=m.d||m.b,nn=m.n!=null?m.n:m.a;return svg(260,90,fcircle(Math.min(nn,d),d,45,45,40,K.o)+fcircle(Math.min(nn,d),d,145,45,40,K.y).replace(/^/,'')+t(200,52,'pizza slices','l','font-size="12"'),'fraction pizza')}
 if(/^(P1-11|P2-12|P3-09)$/.test(id))return clockV(m.h,m.mi);
 if(/^(P1-10|P2-11|P3-07|P5-06)$/.test(id))return moneyV([{label:'Money',c:m.cs?m.cs.reduce((a,b)=>a+b,0):(m.a||m.t||m.c*m.n||100)}],'money');
 if(/^(B4|L1|E1|P6-05|P6-03|P2-05|P2-09|D1|M1|P6-04|P5-10|K1|P5-11)$/.test(id))return rowV(12,{fill:K.o,groupOf:4,show:3});
 }catch(e){}return null};

G.VIS=VIS;G.CONC=CONC;G.VK=K;G.vizParts={svg,barV,nlV,fbarsV,clockV,arrayV,groupsV,rowV,blocksV,pvV};
})(typeof window!=='undefined'?window:globalThis);
