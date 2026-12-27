/* ================= THEME 4 · scene kit ================= */
/* ---------- scene kit: one decision at a time, the picture reacts, the name comes after ---------- */
const HH=(t,s)=>`<text x="320" y="26" ${mid} class="t-h">${t}</text>`+(s?`<text x="320" y="44" ${mid} class="t-s">${s}</text>`:'');
const BX=(x,y,w,h,f,st,sw=1.6,r=14,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}" ${e}/>`;
const TL=(x,y,arr,o='',lh=15)=>arr.map((t,j)=>`<text x="${x}" y="${y+j*lh}" ${o}>${t}</text>`).join('');
function SEQ(id,outId,C){const svg=$('#'+id);if(!svg)return;const out=$('#'+outId),n=C.rounds.length,top=C.top||258,unit=C.unit||'Case';let S;
 function start(){S={i:0,score:0,ans:false,pick:null,got:{},end:false};{const P=C.rounds.map((r,i)=>i).filter(i=>C.rounds[i].pick&&!C.rounds[i].keep),M=C.fixed?P:shuf(P.slice());S.ord=C.rounds.map((_,i)=>i);P.forEach((p,j)=>S.ord[p]=M[j]);}S.z=k=>(!S.ans&&!S.end&&S.r.pick)?`data-k="z${k}" style="cursor:pointer"`:'';setR();draw();hint()}
 function setR(){S.r=C.rounds[S.ord[S.i]];S.perm=S.r.o?shuf(S.r.o.map((_,j)=>j)):null;S.ans=false;S.pick=null}
 function hint(){out.innerHTML=`<b>${unit} ${S.i+1} of ${n}.</b> `+(S.r.hint||(S.r.pick?'Read the card, then tap the place in the picture where it belongs.':'Read the card, then choose.'))}
 function draw(){const r=S.r;let s=HH(C.title,C.hook)+C.draw(S);
  if(S.end){s+=BX(12,top+10,616,124,'#f3f0f8','#d9d0ea',1.4,16)+`<text x="320" y="${top+42}" ${mid} font-weight="700" font-size="15" fill="#2b2f3a">🏁 ${S.score} of ${n} right</text>`+TL(320,top+68,C.end,`${mid} class="t-t" font-size="12.5"`,20);
   const pills=(C.extras||[]).map((e,j)=>['x'+j,e[0],'#fbf4e6','#c9a96e','#a8854a']).concat([['again','↺ Play again','#34466b','#34466b','#fff']]);
   const long=pills.some(p=>p[1].length>26),per=pills.length>3?Math.ceil(pills.length/2):(pills.length===3&&long?2:pills.length),w=(616-8*(per-1))/per;
   pills.forEach((p,j)=>{const x=12+(j%per)*(w+8),y=top+146+Math.floor(j/per)*46;s+=`<g data-k="${p[0]}" style="cursor:pointer">${BX(x,y,w,38,p[2],p[3],1.6,19)}<text x="${x+w/2}" y="${y+24}" ${mid} font-weight="700" font-size="12" fill="${p[4]}">${p[1]}</text></g>`})}
  else{s+=BX(12,top+10,616,88,'#fbf4e6','#c9a96e',2,16)+`<text x="48" y="${top+64}" ${mid} font-size="28">${r.ic||'🧑‍🎓'}</text><text x="84" y="${top+30}" class="t-s" font-size="10.5">${unit.toUpperCase()} ${S.i+1} OF ${n}</text>`+TL(84,top+50,r.c,'font-weight="700" font-size="12.8" fill="#2b2f3a"',17.5);
   for(let d=0;d<n;d++)s+=`<circle cx="${616-(n-1-d)*12}" cy="${top+26}" r="4" fill="${d<S.i?'#2f8a57':d===S.i?'#c9a96e':'#e3e0d8'}"/>`;
   s+=`<text x="320" y="${top+120}" ${mid} font-weight="700" font-size="13" fill="#34466b">${r.q&&!(S.ans&&r.pick)?r.q:''}</text>`;
   if(r.o){const k=r.o.length,w=(616-8*(k-1))/k;S.perm.forEach((oi,j)=>{const x=12+j*(w+8),o=r.o[oi],good=S.ans&&oi===0,bad=S.ans&&S.pick===oi&&oi!==0,two=o.length>1;
     s+=`<g ${S.ans?'':`data-k="o${oi}" style="cursor:pointer"`} opacity="${S.ans&&!good&&!bad?.42:1}">${BX(x,top+132,w,60,good?'#e2f1e6':bad?'#fbecea':'#fff',good?'#2f8a57':bad?'#c0392b':'#34466b',2.2,16)}`+TL(x+w/2,top+(two?158:167),o.map((t,q)=>(q===0?(good?'✓ ':bad?'✗ ':''):'')+t),`${mid} font-weight="700" font-size="${Math.max(10.5,Math.min(12.2,(w-16)/(Math.max(...o.map(t=>t.length))*0.58))).toFixed(1)}" fill="#34466b"`,17)+'</g>'})}
   else if(!S.ans)s+=`<text x="320" y="${top+128}" ${mid} font-size="22">👆</text><text x="320" y="${top+152}" ${mid} font-weight="700" font-size="13" fill="#a8854a">${r.cue||C.cue||'Tap the place in the picture above where this belongs'}</text>`;
   if(S.ans)s+=`<g data-k="next" style="cursor:pointer">${BX(220,top+204,200,36,'#34466b','#34466b',1,18)}<text x="320" y="${top+227}" ${mid} font-weight="700" font-size="12.5" fill="#fff">${S.i<n-1?'Next ▶':'See your result ▶'}</text></g>`}
  svg.innerHTML=s;$$('[data-k]',svg).forEach(g=>g.addEventListener('click',()=>act(g.dataset.k)))}
 function act(k){const r=S.r;
  if(k==='again'){start();return}
  if(k[0]==='x'){const e=C.extras[+k.slice(1)];out.innerHTML='<b>'+e[0]+'</b><br>'+e[1];return}
  if(k==='next'){S.i++;if(S.i>=n){S.i=n-1;S.end=true;S.ans=true;draw();out.innerHTML=C.endOut;return}setR();draw();hint();return}
  let ok;if(k[0]==='o'){S.pick=+k.slice(1);ok=S.pick===0}else if(k[0]==='z'){S.pick=k.slice(1);ok=S.pick===r.pick}else return;
  if(ok)S.score++;S.ans=true;S.got[r.k]=1;if(r.set)Object.assign(S,r.set);draw();
  out.innerHTML=(ok?'<b>✓ Right.</b> ':'<b>✗ Not quite.</b> ')+r.say}
 start()}

/* ---------- shared helpers for Theme 4 scenes ---------- */
const openSet=(S,R)=>new Set(R.filter(r=>S.got[r.k]&&r.pick).map(r=>r.pick));
function TILE(S,on,t,o={}){const pick=S.r&&S.r.pick&&!S.ans&&!S.end;const ty=o.ty||50,lh=o.lh||14;
 let s=`<g ${S.z(t.k)}>`+BX(t.x,t.y,t.w,t.h,on?t.f:'#fff',on?t.c:(pick?'#34466b':'#c9cfd9'),on?2.2:1.5,14,(!on&&pick)?'stroke-dasharray="6 4"':'')+`<text x="${t.x+t.w/2}" y="${t.y+(o.icy||28)}" ${mid} font-size="${o.ics||21}">${t.ic}</text>`;
 if(on){s+=TL(t.x+t.w/2,t.y+ty,t.nm,`${mid} font-weight="700" font-size="${o.fs||11.5}" fill="${t.c}"`,lh);if(t.sub)s+=TL(t.x+t.w/2,t.y+ty+t.nm.length*lh+4,t.sub,`${mid} class="t-s" font-size="10.5"`,13)}
 else s+=TL(t.x+t.w/2,t.y+ty,t.q,`${mid} font-weight="700" font-size="${o.qs||11}" fill="#34466b"`,lh);
 return s+'</g>'}
function BENCH(x,y,w,h,title,bars,shown,o={}){const lw=o.lw||118,bw=w-lw-22,bh=o.bh||12;let s=BX(x,y,w,h,'#fff','#c9cfd9',1.4,12)+TL(x+10,y+17,title,'font-weight="700" font-size="11" fill="#34466b"',13);
 const y0=y+17+title.length*13+4;bars.forEach((b,j)=>{const yy=y0+j*(o.gap||17);s+=`<text x="${x+10}" y="${yy+bh-1}" font-size="10.5" fill="#2f3542">${b[0]}</text>`+BX(x+lw,yy,bw,bh,'#f3f1ec','none',0,bh/2)+(shown?BX(x+lw,yy,Math.max(6,bw*b[1]),bh,b[2]||'#2f8a57','none',0,bh/2):`<text x="${x+lw+bw/2}" y="${yy+bh-1}" ${mid} font-size="10.5" fill="#9aa3ad">?</text>`)});
 return s}

