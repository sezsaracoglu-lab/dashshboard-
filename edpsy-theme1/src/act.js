/* ================= ACT · shared decision-game engine (all themes) ================= */
function ACT(id,C){const svg=document.getElementById(id);if(!svg)return;
 const T=(x,y,t,c='#2f3542',sz=12,w=700,anc='middle')=>`<text x="${x}" y="${y}" text-anchor="${anc}" font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 let S;const reset=()=>{S={i:0,m:Object.assign({},C.start),pick:null,best:0,anim:1,prev:null,ord:C.R.map(r=>shuf(r.o.map((_,j)=>j)))}};reset();
 function draw(){let s=HH(C.title,C.hook);const end=S.i>=C.R.length;
  s+=T(320,60,C.role,'#a8854a',12);
  const mw=C.meters.length,bw=(612-10*(mw-1))/mw;
  C.meters.forEach((m,k)=>{const x=14+k*(bw+10),v=Math.max(0,Math.min(100,S.prev?S.prev[m[0]]+(S.m[m[0]]-S.prev[m[0]])*S.anim:S.m[m[0]]));
   s+=BX(x,68,bw,46,'#fff','#e8e1d3',1.2,10)+T(x+10,85,m[1],m[2],11,700,'start')+`<rect x="${x+10}" y="94" width="${bw-20}" height="11" rx="5.5" fill="#eef0f3"/><rect x="${x+10}" y="94" width="${(bw-20)*v/100}" height="11" rx="5.5" fill="${m[2]}"/>`;
   if(S.pick!==null&&!end){const d=(C.R[S.i].o[S.pick][1]||{})[m[0]]||0;if(d)s+=T(x+bw-10,85,(d>0?'+':'')+d,d>0?'#2f8a57':'#c0392b',11.5,800,'end')}});
  if(end){const n=C.R.length;s+=BX(30,130,580,300,'#f6eedd','#c9a96e',2,18)+T(320,172,'🏁 '+S.best+' of '+n+' strongest choices',`#a8854a`,19);
   C.end.forEach((l,j)=>s+=T(320,212+j*22,l,j===C.end.length-1?'#34466b':'#2f3542',13,j===C.end.length-1?700:500));
   s+=T(320,412,'The meters are our illustration of the reading\'s ideas, not data.','#6b7280',10.5,500);
   s+=`<g data-a="again" style="cursor:pointer">`+BX(230,446,180,40,'#34466b','#34466b',2,20)+T(320,471,'↻ Play again','#fff',13)+'</g>';svg.innerHTML=s;return}
  const r=C.R[S.i];
  s+=BX(14,122,612,70,'#fbf8f1','#c9a96e',1.5,12)+`<text x="34" y="166" font-size="26">${r.ic}</text>`+T(70,140,(C.unit||'Moment')+' '+(S.i+1)+' of '+C.R.length,'#a8854a',10.5,700,'start')+T(70,159,r.c[0],'#2f3542',12.5,600,'start')+T(70,177,r.c[1]||'','#2f3542',12.5,600,'start');
  s+=T(320,212,r.q,'#34466b',12.5);
  S.ord[S.i].forEach((j,k)=>{const o=r.o[j],y=222+k*50,chosen=S.pick===j,shown=S.pick!==null,best=o[3];
   const st=shown?(best?'#2f8a57':chosen?'#c0392b':'#c9cfd9'):'#34466b',fill=shown?(best?'#e2f1e6':chosen?'#fbecea':'#fff'):'#fff';
   s+=`<g ${shown?'':'data-o="'+j+'"'} style="cursor:${shown?'default':'pointer'}">`+BX(14,y,612,42,fill,st,shown?1.6:2,12,shown?'':'filter="drop-shadow(0 2px 2px rgba(0,0,0,.10))"')+
    T(34,y+18,(shown?(best?'✓ ':chosen?'✗ ':''):'👆 ')+o[0][0],shown&&!best&&!chosen?'#9aa3ad':'#2f3542',12,700,'start')+T(34,y+34,o[0][1]||'',shown&&!best&&!chosen?'#9aa3ad':'#4b5563',11,500,'start')+'</g>'});
  if(S.pick!==null){const o=r.o[S.pick];s+=BX(14,370,612,100,o[3]?'#e2f1e6':'#f6eedd',o[3]?'#2f8a57':'#c9a96e',1.6,12);
   const L=o[2];s+=T(30,390,(o[3]?'✅ Strong choice. ':'⚖️ Not the strongest choice. ')+(r.concept||''),o[3]?'#2f8a57':'#a8854a',12.5,800,'start');
   if(o[3])L.forEach((l,j)=>s+=T(30,411+j*17,l,'#2f3542',11.3,500,'start'));else{const bo=r.o.find(x=>x[3]);s+=T(30,409,L[0],'#6b7280',11.3,500,'start')+T(30,427,'Stronger: '+bo[0][0],'#2f8a57',11.3,700,'start')+bo[2].map((l,j)=>T(30,444+j*15,l,'#2f3542',11,500,'start')).join('')}
   s+=`<g data-a="next" style="cursor:pointer">`+BX(440,474,186,30,'#2f8a57','#2f8a57',2,15)+T(533,494,S.i<C.R.length-1?'Next ▶':'See the result ▶','#fff',12.5)+'</g>'}
  else s+=T(320,400,'👆 Choose what you would do. The meters react, then you see the idea behind it.','#9aa3ad',11.5,600);
  svg.innerHTML=s}
 function anim(){S.anim=Math.min(1,S.anim+.1);draw();if(S.anim<1)requestAnimationFrame(anim)}
 svg.addEventListener('click',e=>{const g=e.target.closest('[data-o],[data-a]');if(!g)return;
  if(g.dataset.o!=null&&S.pick===null){const j=+g.dataset.o,o=C.R[S.i].o[j];S.prev=Object.assign({},S.m);S.pick=j;if(o[3])S.best++;for(const k in (o[1]||{}))S.m[k]=Math.max(0,Math.min(100,S.m[k]+o[1][k]));S.anim=0;requestAnimationFrame(anim);return}
  if(g.dataset.a==='next'){S.i++;S.pick=null;S.prev=null}
  if(g.dataset.a==='again')reset();
  draw()});
 draw()}


/* ================= More game types: PRED · ORD · SPOT · JUDGE · ALLOC · GRAPH (shared, all themes) ================= */
const GT=(x,y,t,c='#2f3542',sz=12,w=700,anc='middle')=>`<text x="${x}" y="${y}" text-anchor="${anc}" font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;
const GSH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const GBTN=(x,y,w,lab,a,c='#2f8a57')=>`<g data-a="${a}" style="cursor:pointer">`+BX(x,y,w,32,c,c,2,16)+GT(x+w/2,y+21,lab,'#fff',12.5)+'</g>';
const GTAP=(x,y,w,h,k,f,st,inner,on=true)=>`<g ${on?'data-o="'+k+'"':''} style="cursor:${on?'pointer':'default'}">`+BX(x,y,w,h,f,st,on?2:1.6,12,on?'filter="drop-shadow(0 2px 2px rgba(0,0,0,.10))"':'')+inner+'</g>';
function GEND(C,score,n,lab){let s=BX(30,96,580,330,'#f6eedd','#c9a96e',2,18)+GT(320,140,'🏁 '+score+' of '+n+' '+(lab||'right'),'#a8854a',19);
 (C.end||[]).forEach((l,j)=>s+=GT(320,180+j*22,l,j===C.end.length-1?'#34466b':'#2f3542',13,j===C.end.length-1?700:500));
 if(C.note)s+=GT(320,400,C.note,'#6b7280',10.5,500);
 return s+`<g data-a="again" style="cursor:pointer">`+BX(230,440,180,40,'#34466b','#34466b',2,20)+GT(320,465,'↻ Play again','#fff',13)+'</g>'}
function GFB(y,ok,head,lines,h=96){let s=BX(14,y,612,h,ok?'#e2f1e6':'#f6eedd',ok?'#2f8a57':'#c9a96e',1.6,12)+GT(30,y+20,head,ok?'#2f8a57':'#a8854a',12.5,800,'start');
 (lines||[]).forEach((l,j)=>s+=GT(30,y+40+j*17,l,'#2f3542',11.3,500,'start'));return s}
function GWIRE(svg,draw,click){svg.addEventListener('click',e=>{const g=e.target.closest('[data-o],[data-a]');if(!g)return;click(g.dataset.o,g.dataset.a);draw()});draw()}

/* PRED · predict the study, then see the result */
function PRED(id,C){const svg=document.getElementById(id);if(!svg)return;let S;
 const reset=()=>{S={i:0,pick:null,score:0,t:1,ord:C.R.map(r=>GSH(r.o.map((_,j)=>j)))}};reset();
 function anim(){S.t=Math.min(1,S.t+.06);draw();if(S.t<1)requestAnimationFrame(anim)}
 function draw(){let s=HH(C.title,C.hook);if(S.i>=C.R.length){svg.innerHTML=s+GEND(C,S.score,C.R.length,'correct predictions');return}
  const r=C.R[S.i];s+=GT(320,60,'🔬 Study '+(S.i+1)+' of '+C.R.length+(C.role?' · '+C.role:''),'#a8854a',11.5);
  s+=BX(14,68,612,(r.c.length*17)+22,'#fbf8f1','#c9a96e',1.5,12);r.c.forEach((l,j)=>s+=GT(30,88+j*17,l,'#2f3542',12,j?500:700,'start'));
  const y0=78+r.c.length*17+28;s+=GT(320,y0,r.q,'#34466b',12.5);
  if(S.pick===null){S.ord[S.i].forEach((j,k)=>{const y=y0+10+k*46;s+=GTAP(14,y,612,40,j,'#fff','#34466b',GT(34,y+25,'👆 '+r.o[j][0],'#2f3542',12,700,'start'))});
   s+=GT(320,y0+10+r.o.length*46+22,'👆 Predict first. Then the result appears.','#9aa3ad',11.5,600)}
  else{const ok=r.o[S.pick][1];s+=GT(320,y0+20,'Your prediction: '+r.o[S.pick][0],ok?'#2f8a57':'#c0392b',11.5,700);
   const mx=Math.max(...r.bars.map(b=>b[1]));r.bars.forEach((b,k)=>{const y=y0+34+k*30,w=330*(b[1]/(r.max||mx))*S.t;
    s+=GT(220,y+15,b[0],'#2f3542',11.5,700,'end')+`<rect x="232" y="${y+3}" width="330" height="16" rx="8" fill="#eef0f3"/><rect x="232" y="${y+3}" width="${w}" height="16" rx="8" fill="${b[2]||'#34466b'}"/>`+(S.t>=1?GT(232+w+8,y+15,b[3]||'','#2f3542',11,700,'start'):'')});
   const yb=y0+44+r.bars.length*30;if(r.barNote)s+=GT(320,yb,r.barNote,'#6b7280',10,500);
   s+=GFB(Math.max(yb+10,346),ok,(ok?'✅ Right prediction. ':'⚖️ Not what they found. ')+(r.concept||''),r.say,98)+GBTN(440,458,186,S.i<C.R.length-1?'Next study ▶':'See the result ▶','next')}
  svg.innerHTML=s}
 GWIRE(svg,draw,(o,a)=>{if(o!=null&&S.pick===null){S.pick=+o;if(C.R[S.i].o[S.pick][1])S.score++;S.t=0;requestAnimationFrame(anim)}if(a==='next'){S.i++;S.pick=null}if(a==='again')reset()})}

/* ORD · build it in the right order */
function ORD(id,C){const svg=document.getElementById(id);if(!svg)return;let S;
 const reset=()=>{S={i:0,placed:[],err:0,flash:null,score:0,ord:C.R.map(r=>GSH(r.items.map((_,j)=>j)))}};reset();
 function draw(){let s=HH(C.title,C.hook);if(S.i>=C.R.length){svg.innerHTML=s+GEND(C,S.score,C.R.length,'built without a slip');return}
  const r=C.R[S.i],n=r.items.length,done=S.placed.length===n,h=n>5?34:38,g=n>5?40:46;
  s+=GT(320,62,(C.R.length>1?'Round '+(S.i+1)+' of '+C.R.length+' · ':'')+r.q,'#34466b',12.5);
  s+=GT(162,80,'Your order','#a8854a',11,700)+GT(476,80,done?'':'👆 Tap the next one','#a8854a',11,700);
  for(let k=0;k<n;k++){const y=88+k*g,p=S.placed[k];s+=BX(14,y,296,h,p!=null?'#e2f1e6':'#fbf8f1',p!=null?'#2f8a57':'#e8e1d3',1.4,10,p==null?'stroke-dasharray="5 4"':'')+GT(32,y+h/2+5,(k+1)+'',p!=null?'#2f8a57':'#c9cfd9',13,800);
   if(p!=null){s+=GT(50,y+h/2+(r.items[p][1]?-1:5),r.items[p][0],'#2f3542',11.5,700,'start');if(r.items[p][1])s+=GT(50,y+h/2+13,r.items[p][1],'#6b7280',10,500,'start')}}
  S.ord[S.i].forEach((j,k)=>{if(S.placed.includes(j))return;const y=88+k*g,bad=S.flash===j;
   s+=GTAP(326,y,300,h,j,bad?'#fbecea':'#fff',bad?'#c0392b':'#34466b',GT(342,y+h/2+(r.items[j][1]?-1:5),r.items[j][0],'#2f3542',11.5,700,'start')+(r.items[j][1]?GT(342,y+h/2+13,r.items[j][1],'#6b7280',10,500,'start'):''))});
  const yf=Math.max(88+n*g+6,330);
  if(done){s+=GFB(yf,S.err===0,(S.err===0?'✅ Built without a slip. ':'✅ Built, with '+S.err+' slip'+(S.err>1?'s':'')+'. ')+(r.concept||''),r.say,108)+GBTN(440,yf+116>474?474:yf+116,186,S.i<C.R.length-1?'Next round ▶':'See the result ▶','next')}
  else if(S.flash!=null)s+=GFB(yf,false,'Not yet. '+(r.items[S.flash][2]||'Ask yourself what has to happen before this.'),[],40);
  svg.innerHTML=s}
 GWIRE(svg,draw,(o,a)=>{const r=C.R[S.i];if(o!=null){const j=+o;if(j===S.placed.length){S.placed.push(j);S.flash=null;if(S.placed.length===r.items.length&&S.err===0)S.score++}else{S.err++;S.flash=j}}
  if(a==='next'){S.i++;S.placed=[];S.err=0;S.flash=null}if(a==='again')reset()})}

/* SPOT · find the moment that breaks the principle */
function SPOT(id,C){const svg=document.getElementById(id);if(!svg)return;let S;
 const reset=()=>{S={i:0,pick:null,score:0,ord:C.R.map(r=>GSH(r.parts.map((_,j)=>j)))}};reset();
 function draw(){let s=HH(C.title,C.hook);if(S.i>=C.R.length){svg.innerHTML=s+GEND(C,S.score,C.R.length,'flaws spotted');return}
  const r=C.R[S.i];s+=BX(14,56,612,58,'#fbf8f1','#c9a96e',1.5,12)+`<text x="32" y="94" font-size="24">${r.ic||'🔎'}</text>`+GT(66,74,'Case '+(S.i+1)+' of '+C.R.length,'#a8854a',10.5,700,'start')+GT(66,91,r.c[0],'#2f3542',12,600,'start')+GT(66,107,r.c[1]||'','#2f3542',12,600,'start');
  s+=GT(320,134,r.q,'#34466b',12.5);
  S.ord[S.i].forEach((j,k)=>{const p=r.parts[j],x=14+(k%2)*310,y=144+Math.floor(k/2)*96,sh=S.pick!==null;
   const wr=sh&&j===S.pick&&!p[1],st=sh?(p[1]?'#2f8a57':wr?'#c0392b':'#d9dde4'):'#34466b',f=sh?(p[1]?'#e2f1e6':wr?'#fbecea':'#fff'):'#fff';
   const inner=GT(x+16,y+22,(sh?(p[1]?'✓ Moment '+'ABCD'[k]+' · the answer':wr?'✗ Moment '+'ABCD'[k]+' · your pick':'Moment '+'ABCD'[k]):'👆 Moment '+'ABCD'[k]),sh?(p[1]?'#2f8a57':wr?'#c0392b':'#9aa3ad'):'#a8854a',11,800,'start')+p[0].map((l,q)=>GT(x+16,y+42+q*16,l,'#2f3542',11.3,500,'start')).join('');
   s+=GTAP(x,y,302,86,j,f,st,inner,!sh)});
  if(S.pick!==null){const p=r.parts[S.pick],ok=p[1],fl=r.parts.find(q=>q[1]);
   s+=GFB(340,ok,(ok?'✅ Spotted. ':'Not this one. ')+(r.concept||''),ok?fl[2]:[p[2][0]||'','The answer: '+fl[0].join(' ').slice(0,90),...fl[2].slice(0,2)],112)+GBTN(440,458,186,S.i<C.R.length-1?'Next case ▶':'See the result ▶','next')}
  else s+=GT(320,350,'👆 Tap the moment that answers the question above.','#9aa3ad',11.5,600);
  svg.innerHTML=s}
 GWIRE(svg,draw,(o,a)=>{if(o!=null&&S.pick===null){S.pick=+o;if(C.R[S.i].parts[S.pick][1])S.score++}if(a==='next'){S.i++;S.pick=null}if(a==='again')reset()})}

/* JUDGE · sort each claim into one of three baskets */
function JUDGE(id,C){const svg=document.getElementById(id);if(!svg)return;let S;
 const cats=C.cats||[['study','🔬 Shown by a study in the reading','#2f8a57','#e2f1e6'],['theory','💭 A theory, claim or hypothesis (not tested here)','#6d5a9e','#efeaf7'],['wrong','🚫 Not what the reading says','#c0392b','#fbecea']];
 const wrap=(t,n)=>{const w=t.split(' ');const L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n){L.push(c.trim());c=x}else c+=' '+x});if(c.trim())L.push(c.trim());return L};
 const reset=()=>{S={i:0,pick:null,score:0,ord:GSH(C.R.map((_,j)=>j)),bin:{}}};reset();
 function draw(){let s=HH(C.title,C.hook);if(S.i>=C.R.length){svg.innerHTML=s+GEND(C,S.score,C.R.length,'sorted right');return}
  const r=C.R[S.ord[S.i]],sh=S.pick!==null;
  s+=GT(320,60,'Claim '+(S.i+1)+' of '+C.R.length+(C.role?' · '+C.role:''),'#a8854a',11.5);
  if(!sh){const h=24+r.claim.length*19;s+=`<g transform="rotate(-1.2 320 ${70+h/2})">`+BX(110,68,420,h,'#fff8dc','#e0c873',1.6,6,'filter="drop-shadow(0 3px 3px rgba(0,0,0,.12))"')+`<text x="126" y="86" font-size="16">📌</text>`+r.claim.map((l,j)=>GT(320,90+j*19,l,'#2b2f3a',13,700)).join('')+'</g>';
   s+=GT(320,94+h,C.q||'👇 Drop it in the right basket','#34466b',12.5)}
  const by=sh?96:(118+r.claim.length*19),hh=132;
  cats.forEach((c,k)=>{const x=20+k*204,w=192,right=r.a===c[0],chosen=S.pick===c[0];
   const st=sh?(right?'#2f8a57':chosen?'#c0392b':'#d8d2c4'):c[2],f=sh?(right?'#e2f1e6':chosen?'#fbecea':'#faf7f1'):c[3];
   const icon=c[1].split(' ')[0],name=c[1].slice(icon.length+1),L=wrap(name,22).slice(0,3);
   let g=`<path d="M${x} ${by+18} L${x+w} ${by+18} L${x+w-14} ${by+hh} Q${x+w-16} ${by+hh+6} ${x+w-24} ${by+hh+6} L${x+24} ${by+hh+6} Q${x+16} ${by+hh+6} ${x+14} ${by+hh} Z" fill="${f}" stroke="${st}" stroke-width="2.2" ${!sh?'filter="drop-shadow(0 2px 2px rgba(0,0,0,.10))"':''}/>`+`<rect x="${x-4}" y="${by+10}" width="${w+8}" height="12" rx="6" fill="${st}"/>`;
   g+=`<text x="${x+w/2}" y="${by+56}" text-anchor="middle" font-size="26">${icon}</text>`+L.map((l,j)=>GT(x+w/2,by+78+j*15,l,'#2f3542',11.2,700)).join('');
   const n=S.bin[c[0]]||0;for(let q=0;q<Math.min(n,6);q++)g+=`<rect x="${x+w/2-46+q*16}" y="${by+hh-10}" width="13" height="9" rx="2" fill="#fff8dc" stroke="#e0c873"/>`;
   if(sh&&chosen)g+=BX(x+30,by+hh-30,w-60,22,'#fff8dc','#e0c873',1.4,4)+GT(x+w/2,by+hh-15,'📌 this claim','#a8854a',10,700);
   s+=sh?g:`<g data-o="${c[0]}" style="cursor:pointer">${g}</g>`});
  if(!sh)s+=GT(320,by+hh+30,'👆 Tap a basket to sort the claim','#9aa3ad',11.5,600);
  else{const ok=S.pick===r.a;s+=GFB(by+hh+20,ok,(ok?'✅ Right basket. ':'⚖️ Not that basket. ')+(r.concept||''),['"'+r.claim.join(' ')+'"'].map(x=>x.length>92?x.slice(0,90)+'…"':x).concat(r.why).slice(0,3),Math.min(110,452-by-hh-20));
   s+=GBTN(440,462,186,S.i<C.R.length-1?'Next claim ▶':'See the result ▶','next')}
  svg.innerHTML=s}
 GWIRE(svg,draw,(o,a)=>{if(o!=null&&S.pick===null){S.pick=o;S.bin[o]=(S.bin[o]||0)+1;if(o===C.R[S.ord[S.i]].a)S.score++}if(a==='next'){S.i++;S.pick=null}if(a==='again')reset()})}

/* ALLOC · split a limited budget, run it, read the meters */
function ALLOC(id,C){const svg=document.getElementById(id);if(!svg)return;let S;const N=C.opts.length;
 const reset=()=>{S={i:0,a:C.opts.map(()=>0),run:false,score:0,t:1}};reset();
 const val=k=>{let v=C.base[k]||0;C.opts.forEach((o,j)=>v+=(o[2][k]||0)*S.a[j]);return Math.max(0,Math.min(100,v))};
 function anim(){S.t=Math.min(1,S.t+.07);draw();if(S.t<1)requestAnimationFrame(anim)}
 function draw(){let s=HH(C.title,C.hook);if(S.i>=C.R.length){svg.innerHTML=s+GEND(C,S.score,C.R.length,'missions met');return}
  const r=C.R[S.i],left=C.budget-S.a.reduce((x,y)=>x+y,0);
  s+=BX(14,54,612,44,'#fbf8f1','#c9a96e',1.5,12)+GT(30,72,'🎯 Mission '+(S.i+1)+' of '+C.R.length,'#a8854a',10.5,700,'start')+GT(30,89,r.goal,'#2f3542',12,600,'start');
  C.opts.forEach((o,j)=>{const y=106+j*48;s+=BX(14,y,612,42,'#fff','#e8e1d3',1.3,12)+GT(30,y+18,o[0],'#2f3542',12,700,'start')+GT(30,y+34,o[1],'#6b7280',10.5,500,'start');
   for(let d=0;d<C.budget;d++)s+=`<circle cx="${400+d*14}" cy="${y+21}" r="5" fill="${d<S.a[j]?'#a8854a':'#eef0f3'}"/>`;
   if(!S.run){s+=`<g data-o="m${j}" style="cursor:pointer">`+BX(540,y+8,34,26,'#fff','#34466b',1.8,13)+GT(557,y+26,'−','#34466b',15)+'</g>'+`<g data-o="p${j}" style="cursor:pointer">`+BX(582,y+8,34,26,'#34466b','#34466b',1.8,13)+GT(599,y+26,'+','#fff',15)+'</g>'}});
  const ym=106+N*48+4;s+=GT(30,ym+12,S.run?'':'Blocks left: '+left+' of '+C.budget,'#a8854a',11.5,700,'start');
  const mw=C.meters.length,bw=(612-10*(mw-1))/mw;C.meters.forEach((m,k)=>{const x=14+k*(bw+10),y=ym+20,v=S.run?(C.base[m[0]]||0)+(val(m[0])-(C.base[m[0]]||0))*S.t:(C.base[m[0]]||0),tg=r.target[m[0]];
   s+=BX(x,y,bw,46,'#fff','#e8e1d3',1.2,10)+GT(x+10,y+17,m[1],m[2],11,700,'start')+`<rect x="${x+10}" y="${y+26}" width="${bw-20}" height="11" rx="5.5" fill="#eef0f3"/><rect x="${x+10}" y="${y+26}" width="${(bw-20)*v/100}" height="11" rx="5.5" fill="${m[2]}"/>`;
   if(tg!=null)s+=`<line x1="${x+10+(bw-20)*tg/100}" y1="${y+21}" x2="${x+10+(bw-20)*tg/100}" y2="${y+42}" stroke="#c0392b" stroke-width="2"/>`+GT(x+bw-10,y+17,'goal '+tg,'#c0392b',10,700,'end')});
  const yf=ym+74;
  if(!S.run)s+=left===0?GBTN(440,yf+4,186,'▶ Run it','run','#34466b'):GT(320,yf+24,'👆 Use + and − to place all '+C.budget+' blocks, then run it.','#9aa3ad',11.5,600);
  else if(S.t>=1){const ok=Object.keys(r.target).every(k=>val(k)>=r.target[k]);s+=GFB(yf,ok,ok?'✅ Mission met. ':'⚖️ Not yet: try another mix. ',ok?r.say:(r.hint||[]),Math.min(96,474-yf-6));
   s+=ok?GBTN(440,474,186,S.i<C.R.length-1?'Next mission ▶':'See the result ▶','next'):GBTN(440,474,186,'↺ Try again','retry','#a8854a')}
  svg.innerHTML=s}
 GWIRE(svg,draw,(o,a)=>{const left=C.budget-S.a.reduce((x,y)=>x+y,0);if(o&&!S.run){const j=+o.slice(1);if(o[0]==='p'&&left>0)S.a[j]++;if(o[0]==='m'&&S.a[j]>0)S.a[j]--}
  if(a==='run'){S.run=true;S.t=0;S.tries=(S.tries||0)+1;requestAnimationFrame(anim)}
  if(a==='retry'){S.run=false}
  if(a==='next'){const r=C.R[S.i];if((S.tries||1)===1)S.score++;S.i++;S.a=C.opts.map(()=>0);S.run=false;S.tries=0}if(a==='again')reset()})}

/* GRAPH · pick the figure that matches */
function GRAPH(id,C){const svg=document.getElementById(id);if(!svg)return;let S;
 const reset=()=>{S={i:0,pick:null,score:0,ord:C.R.map(r=>GSH(r.g.map((_,j)=>j)))}};reset();
 function mini(x,y,gr,lab){let s=GT(x+98,y+16,lab,'#a8854a',11,800);const mx=gr.max||100,n=gr.bars.length,bw=Math.min(34,150/n-8);
  s+=`<line x1="${x+20}" y1="${y+150}" x2="${x+184}" y2="${y+150}" stroke="#c9cfd9"/><line x1="${x+20}" y1="${y+28}" x2="${x+20}" y2="${y+150}" stroke="#c9cfd9"/>`;
  gr.bars.forEach((b,k)=>{const bx=x+30+k*(150/n)+(150/n-bw)/2,h=118*b[1]/mx;s+=`<rect x="${bx}" y="${y+150-h}" width="${bw}" height="${h}" rx="4" fill="${b[2]||'#34466b'}"/>`+GT(bx+bw/2,y+166,b[0],'#2f3542',10,700)+(b[3]?GT(bx+bw/2,y+180,b[3],'#6b7280',9.5,500):'')});return s}
 function draw(){let s=HH(C.title,C.hook);if(S.i>=C.R.length){svg.innerHTML=s+GEND(C,S.score,C.R.length,'graphs read right');return}
  const r=C.R[S.i];s+=BX(14,54,612,(r.c.length*17)+20,'#fbf8f1','#c9a96e',1.5,12);r.c.forEach((l,j)=>s+=GT(30,73+j*17,l,'#2f3542',12,j?500:700,'start'));
  const y0=64+r.c.length*17+26;s+=GT(320,y0,r.q,'#34466b',12.5);
  S.ord[S.i].forEach((j,k)=>{const x=14+k*206,y=y0+8,sh=S.pick!==null,ok=j===r.a;
   s+=GTAP(x,y,198,190,j,sh?(ok?'#e2f1e6':j===S.pick?'#fbecea':'#fff'):'#fff',sh?(ok?'#2f8a57':j===S.pick?'#c0392b':'#e8e1d3'):'#34466b',mini(x,y,r.g[j],(sh?(ok?'✓ ':j===S.pick?'✗ ':''):'👆 ')+'Graph '+'ABC'[k]),!sh)});
  if(S.pick!==null){const ok=S.pick===r.a;s+=GFB(y0+206,ok,(ok?'✅ Right graph. ':'⚖️ Not that one. ')+(r.concept||''),r.say,Math.min(96,452-y0-206))+GBTN(440,458,186,S.i<C.R.length-1?'Next ▶':'See the result ▶','next')}
  if(r.note)s+=GT(320,500,r.note,'#9aa3ad',9.5,500);
  svg.innerHTML=s}
 GWIRE(svg,draw,(o,a)=>{if(o!=null&&S.pick===null){S.pick=+o;if(S.pick===C.R[S.i].a)S.score++}if(a==='next'){S.i++;S.pick=null}if(a==='again')reset()})}
