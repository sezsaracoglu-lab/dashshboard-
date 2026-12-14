/* ================= VIDEOS · NOTEBOOKLM (same pattern as World of Work) ================= */
const RD=[['icap','📘','1 · The ICAP Framework: Linking Cognitive Engagement to Active Learning Outcomes','Chi & Wylie (2014)','ICAP framework'],
['gls','📗','2 · Generative Learning: Which Strategies for What Age?','Brod (2021)','Generative learning by age'],
['dp','📙','3 · The Effect of Distributed Practice: Neuroscience, Cognition, and Education','Gerbier & Toppino (2015)','Distributed practice']];
const VIDS={icap:['t1_icap','T1 M1-1','ICAP Framework Explained (Chi & Wylie, 2014) | Educational Psychology T1','8:38','AYuEC-oBd68'],
gls:['t1_gls','T1 M1-2','Generative Learning Strategies by Age (Brod, 2021) | Educational Psychology T1','10:40','p-tOXpV4U8E'],
dp:['t1_dp','T1 M1-3','Distributed Practice and the Spacing Effect (Gerbier & Toppino, 2015) | Educational Psychology T1','8:47','650OKyFyL4c']};
const VMEET=[['Theme 1 · Meeting 1 · Learning strategies','How learners should engage (ICAP), which strategies fit which age (Brod), and when to study (Gerbier & Toppino).',['icap','gls','dp']]];
$('#vdSlots').innerHTML=VMEET.map(m=>`<h2 class="vdmeet" style="margin:1.2em 0 .1em">${esc(m[0])}</h2><p class="mini" style="margin:0 0 .4em">${esc(m[1])}</p>`+m[2].map(k=>{const r=RD.find(x=>x[0]===k),v=VIDS[k];
 return `<div class="vdcard"><div class="eyebrow">${v[1]} · Reading ${r[2][0]}: ${esc(r[2].slice(4))} · ${esc(r[3])}</div><h3 style="margin:.2em 0 .1em">🎬 ${esc(v[2])}</h3><p class="mini">${v[3]} · the video for this reading. Watch it after the walk-through, or first as an overview.</p><video controls preload="metadata" playsinline poster="videos/${v[0]}.jpg" style="width:100%;border-radius:12px;background:#000;aspect-ratio:16/9;display:block;margin-top:8px"><source src="videos/${v[0]}.mp4" type="video/mp4"></video><div class="vlinks"><button class="lgtag" data-go="${r[0]}" type="button">${r[1]} Open the walk-through</button><a href="https://www.youtube.com/watch?v=${v[4]}" target="_blank" rel="noopener">▶ Watch on YouTube ↗</a></div></div>`}).join('')).join('');

