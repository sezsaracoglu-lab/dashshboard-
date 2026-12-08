(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const K={N:'#34466b',G:'#c9a96e',D:'#a8854a',C:'#2f8a57',R:'#c0392b',P:'#7d8799',A:'#b8923a',V:'#6d5a9e',mu:'#6b7280'};
const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o}>${s}</text>`;
const R=(x,y,w,h,f,s='none',r=12,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" ${e}/>`;
const HD=s=>T(300,30,s,'text-anchor="middle" class="t-h"');
const AR=(x1,y1,x2,y2,c=K.G,w=3)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}"/><circle cx="${x2}" cy="${y2}" r="5" fill="${c}"/>`;
const mid='text-anchor="middle"';

/* ---------- readings ---------- */
const READ=[
{k:'r-inf',ready:1,by:'van Zeijts, Ganushchak, de Koning &amp; Tabbers (2024)',type:'Article',col:K.N,ico:'📘',cite:'van Zeijts, B. E. J., Ganushchak, L. Y., de Koning, B. B., & Tabbers, H. K. (2024). Stimulating inference-making in second grade children when reading and listening to narrative texts. Reading and Writing, 37, 2201–2227.',short:'Inference-making when reading and listening',n:1,role:'THREE EXPERIMENTS · READING VERSUS LISTENING',what:'Three experiments with Dutch second graders: is listening an easier place than reading to practise inference-making, and do questions during the story help?'},
{k:'r-ilc',ready:1,by:'Kendeou, McMaster, Butterfuss, Kim, Bresina &amp; Wagner (2020)',type:'Article',col:K.C,ico:'📗',cite:'Kendeou, P., McMaster, K. L., Butterfuss, R., Kim, J., Bresina, B., & Wagner, K. (2020). The Inferential Language Comprehension (iLC) framework: Supporting children’s comprehension of visual narratives. Topics in Cognitive Science, 12, 256–273.',short:'The iLC framework and visual narratives',n:2,role:'THEORY · INFERENCE ACROSS MEDIA',what:'A theoretical framework: inference is a general skill that can be taught with pictures and videos before children can read, through questioning with scaffolding and feedback.'},
{k:'r-aud',ready:1,by:'Knoop-van Campen, ter Doest, Verhoeven &amp; Segers (2022)',type:'Article',col:K.V,ico:'📙',cite:'Knoop-van Campen, C. A. N., ter Doest, D., Verhoeven, L., & Segers, E. (2022). The effect of audio-support on strategy, time, and performance on reading comprehension in secondary school students with dyslexia. Annals of Dyslexia, 72, 341–360.',short:'Audio-support and dyslexia',n:3,role:'EYE TRACKING · AUDIO-SUPPORT',what:'An eye-tracking study with secondary school students with and without dyslexia: what does having the text read aloud do to their reading strategy, reading time and comprehension?'}
];

/* ---------- reading map ---------- */
$('#rmap').innerHTML=READ.map(r=>`<button class="rcard" data-go="${r.k}" style="--c:${r.col}"><span class="rt">${r.type.toUpperCase()} · ${r.role}</span><b>${r.ico} ${r.n} · ${r.short}</b><span class="rc">${r.by}</span><span class="rw">${r.what}</span><span class="rl">${r.ready?'Walk-through ready →':'Walk-through is being built next'}</span></button>`).join('');

/* ---------- reading placeholder panels ---------- */
$('#readingPanels').outerHTML=READ.filter(r=>!document.getElementById('p-'+r.k)).map(r=>`<section class="panel" id="p-${r.k}"><div class="hero" style="padding:22px 26px;border-left:6px solid ${r.col}"><div class="eyebrow">${r.type} · ${r.role}</div><h1 style="font-size:2rem">${r.ico} ${r.n} · ${r.short}</h1><p class="mini" style="margin:.3em 0 .8em">${r.cite}</p><p>${r.what}</p></div>
<div class="lede" style="max-width:none"><p>The full walk-through for this reading is being built next, in the same layout as reading 1: Learn and Play at every step, and the four tiles below.</p></div>
<p><button class="lgtag" data-go="start">← Back to Start here</button> <button class="lgtag" data-go="r-inf">📘 Reading 1 · Inference-making</button></p></section>`).join('');

/* ---------- story ---------- */
const chip=(x,y,w,t,c,f='#fff')=>R(x,y,w,30,f,c,15)+T(x+w/2,y+20,t,`${mid} font-weight="700" font-size="12" fill="${c}"`);
const STORY=[
{t:'Chapter 1 · The puzzle: she can read every word, but why did the mouse run?',svg:HD('Same story, two ways in (our example)')+
 [[150,'Emma reads',K.N,'every word takes effort:','"the... cat... came... closer"','DECODING FIRST'],[450,'Emma listens',K.C,'no letters to sound out;','her mind is free for meaning','MEANING FIRST?']].map(p=>R(p[0]-125,60,250,230,'#fff',p[2],16,'stroke-width="2"')+`<circle cx="${p[0]}" cy="115" r="30" fill="${p[2]}" opacity=".18"/>`+T(p[0],123,p[1],`${mid} font-size="18" font-weight="700" fill="${p[2]}"`)+T(p[0],180,p[3],`${mid} class="t-t"`)+T(p[0],200,p[4],`${mid} class="t-t"`)+chip(p[0]-80,240,160,p[5],p[2])).join('')+
 T(300,180,'?',`${mid} font-size="44" font-weight="700" fill="#c9a96e"`)+
 T(300,330,'Does Emma understand the story better when she hears it? (our example)',`${mid} class="t-g"`),
 txt:'Start with a puzzle (our example). Emma, seven years old, reads a story about a mouse and a cat. She can sound out every word, but when you ask why the mouse ran to the barn, she does not know. The answer is not written anywhere: she would have to work it out. This theme asks what reading comprehension really takes, why young and struggling readers find it hard, and whether listening, pictures or audio can help.'},
{t:'Chapter 2 · Reading = decoding × understanding language',svg:HD('The Simple View of Reading (Hoover & Gough, 1990)')+
 R(30,80,160,120,'#e3ecf7',K.N,14)+T(110,125,'🔤 Decoding',`${mid} font-weight="700" font-size="14" fill="${K.N}"`)+T(110,150,'turning letters',`${mid} class="t-t"`)+T(110,168,'into words',`${mid} class="t-t"`)+
 T(215,148,'×',`${mid} font-size="34" font-weight="700" fill="#c9a96e"`)+
 R(240,80,160,120,'#e2f1e6',K.C,14)+T(320,125,'👂 Language',`${mid} font-weight="700" font-size="14" fill="${K.C}"`)+T(320,150,'understanding what',`${mid} class="t-t"`)+T(320,168,'the words mean',`${mid} class="t-t"`)+
 T(425,148,'=',`${mid} font-size="34" font-weight="700" fill="#c9a96e"`)+
 R(450,80,130,120,'#f6eedd',K.D,14)+T(515,125,'📖 Reading',`${mid} font-weight="700" font-size="14" fill="${K.D}"`)+T(515,150,'comprehen-',`${mid} class="t-t"`)+T(515,168,'sion',`${mid} class="t-t"`)+
 T(300,250,'Inference-making, filling in what the text does not say,',`${mid} class="t-g"`)+T(300,272,'is the cornerstone of understanding',`${mid} class="t-g"`),
 txt:'Reading comprehension needs two things at once: <b>decoding</b> (turning letters into words) and <b>language comprehension</b> (understanding what the words mean). This is the Simple View of Reading (Hoover and Gough, 1990), and it returns in readings 1 and 3. Inside language comprehension, one skill matters most: <b>inference-making</b>, filling in what the text does not say by connecting its parts and adding what you already know. For a beginning reader, decoding takes so much effort that little is left over for inferences.'},
{t:'Chapter 3 · Reading 1: is listening the easier place to practise?',svg:HD('Reading 1: three experiments with second graders')+
 [['📖','Read','with or without','questions',K.N],['🎧','Listen','with or without','questions',K.C]].map((p,i)=>{const x=60+i*270;return R(x,64,220,180,'#fff',p[4],16,'stroke-width="2"')+T(x+110,110,p[0],`${mid} font-size="30"`)+T(x+110,150,p[1],`${mid} font-weight="700" font-size="15" fill="${p[4]}"`)+T(x+110,185,p[2],`${mid} class="t-t"`)+T(x+110,205,p[3],`${mid} class="t-t"`)}).join('')+
 T(300,290,'Questions during the story raised effort, but did not improve understanding',`${mid} class="t-g"`),
 txt:'Reading 1 (van Zeijts and colleagues, 2024) tests an attractive idea: if decoding blocks inference-making, let young children practise inferences while <b>listening</b>, where there is nothing to decode. In three experiments, second graders read two stories and listened to two, sometimes with questions during the story that pushed them to make inferences. The surprise: the questions made the task harder, but did not improve understanding, when reading or when listening.'},
{t:'Chapter 4 · Reading 2: inference is one skill, across media',svg:HD('Reading 2: the iLC framework')+
 [['📺','Video','',K.V],['🖼️','Pictures','',K.C],['🎧','Audio','',K.N],['📖','Text','',K.D]].map((p,i)=>{const x=40+i*140;return R(x,70,120,110,'#fff',p[3],14)+T(x+60,115,p[0],`${mid} font-size="28"`)+T(x+60,155,p[1],`${mid} font-weight="700" font-size="13" fill="${p[3]}"`)}).join('')+
 R(150,210,300,50,'#f6eedd',K.D,14)+T(300,241,'🧠 one general inference skill',`${mid} font-weight="700" font-size="14" fill="${K.D}"`)+
 T(300,300,'Taught with questions, scaffolding and feedback',`${mid} class="t-g"`),
 txt:'Reading 2 (Kendeou and colleagues, 2020) gives the theory behind this hope: the <b>inferential Language Comprehension (iLC) framework</b>. It argues that inference is a general skill, used in films, pictures and spoken stories as well as in text; that it can be developed before children can read and can transfer across media; and that it can be improved by questioning, especially when the questions come with scaffolding and specific feedback.'},
{t:'Chapter 5 · Reading 3: audio-support for students with dyslexia',svg:HD('Reading 3: what audio-support changes')+
 R(30,64,255,220,'#efeaf7',K.V,16)+T(157,98,'👁️ Eye tracking',`${mid} font-weight="700" font-size="14" fill="${K.V}"`)+T(157,130,'where do students look,',`${mid} class="t-t"`)+T(157,150,'with and without audio?',`${mid} class="t-t"`)+
 R(315,64,255,220,'#e3ecf7',K.N,16)+T(442,98,'⏱️ Strategy and time',`${mid} font-weight="700" font-size="14" fill="${K.N}"`)+T(442,130,'audio changed how',`${mid} class="t-t"`)+T(442,150,'and how long they read,',`${mid} class="t-t"`)+T(442,170,'not how well',`${mid} class="t-t"`)+
 T(300,325,'The theme ends with how to support comprehension in practice',`${mid} class="t-g"`),
 txt:'Reading 3 (Knoop-van Campen and colleagues, 2022) moves to secondary school students with dyslexia, who often get <b>audio-support</b>: the text is read aloud to them. With an eye tracker, the researchers watched how students with and without dyslexia read, with and without audio. Audio changed their reading strategy and made reading take longer, but did not change how well they understood the texts. Together, the three readings ask when listening, pictures and audio really help comprehension, and when they do not.'}
];
function TS(x,y,s,c){const w=s.split(' ');return w.length>1?T(x,y,w[0],`${mid} font-weight="700" font-size="12" fill="${c}"`)+T(x,y+16,w.slice(1).join(' '),`${mid} font-weight="700" font-size="12" fill="${c}"`):T(x,y+8,s,`${mid} font-weight="700" font-size="12" fill="${c}"`)}
