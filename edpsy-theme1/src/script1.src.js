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
{k:'icap',ready:1,by:'Chi &amp; Wylie (2014)',type:'Article',col:K.N,ico:'📘',cite:'Chi, M. T. H., & Wylie, R. (2014). The ICAP framework: Linking cognitive engagement to active learning outcomes. Educational Psychologist, 49(4), 219–243.',short:'The ICAP framework',n:1,role:'FRAMEWORK AND EVIDENCE · MODES OF ENGAGEMENT',what:'Four modes of engagement, passive, active, constructive and interactive, defined by what students visibly do, and the prediction that learning deepens from passive to interactive.'},
{k:'gls',ready:0,by:'Brod (2021)',type:'Review',col:K.C,ico:'📗',cite:'Brod, G. (2021). Generative learning: Which strategies for what age? Educational Psychology Review, 33, 1295–1318.',short:'Generative learning by age',n:2,role:'SIX STRATEGIES ACROSS AGES',what:'Six strategies in which learners produce something: which work for university students, which already work for young children, and why.',old:'gls-1'},
{k:'dp',ready:0,by:'Gerbier &amp; Toppino (2015)',type:'Review',col:K.V,ico:'📙',cite:'Gerbier, E., & Toppino, T. C. (2015). The effect of distributed practice: Neuroscience, cognition, and education. Trends in Neuroscience and Education, 4, 49–59.',short:'Distributed practice',n:3,role:'FROM BRAIN CELLS TO CLASSROOMS',what:'Why spaced study beats massed study, how long the gaps should be, why retrieval and testing matter, and how to use this in school.',old:'dp-1'}
];

/* ---------- reading map ---------- */
$('#rmap').innerHTML=READ.map(r=>`<button class="rcard" data-go="${r.k}" style="--c:${r.col}"><span class="rt">${r.type.toUpperCase()} · ${r.role}</span><b>${r.ico} ${r.n} · ${r.short}</b><span class="rc">${r.by}</span><span class="rw">${r.what}</span><span class="rl">${r.ready?'Walk-through ready →':'Walk-through is being built next'}</span></button>`).join('');

/* ---------- reading placeholder panels ---------- */
$('#readingPanels').outerHTML=READ.filter(r=>!document.getElementById('p-'+r.k)).map(r=>`<section class="panel" id="p-${r.k}"><div class="hero" style="padding:22px 26px;border-left:6px solid ${r.col}"><div class="eyebrow">${r.type} · ${r.role}</div><h1 style="font-size:2rem">${r.ico} ${r.n} · ${r.short}</h1><p class="mini" style="margin:.3em 0 .8em">${r.cite}</p><p>${r.what}</p></div>
<div class="lede" style="max-width:none"><p>This reading is being rebuilt next in the same layout as reading 1: Learn and Play at every step, and the four tiles below. Until then, its earlier walk-through stays available.</p></div>
<p><a class="lgtag" style="text-decoration:none" href="v1.html#${r.old}">🗂️ Open the earlier walk-through ↗</a> <button class="lgtag" data-go="icap">📘 Reading 1 · The ICAP framework</button></p></section>`).join('');

/* ---------- story ---------- */
const chip=(x,y,w,t,c,f='#fff')=>R(x,y,w,30,f,c,15)+T(x+w/2,y+20,t,`${mid} font-weight="700" font-size="12" fill="${c}"`);
const STORY=[
{t:'Chapter 1 · The puzzle: hours of studying, little that sticks',svg:HD('Same evening, two students (our example)')+
 [[150,'Lucas',K.P,'rereads and highlights','three hours, one night','FEELS PRODUCTIVE'],[450,'Sofia',K.C,'explains, quizzes herself,','returns after a few days','FEELS HARDER']].map(p=>R(p[0]-125,60,250,230,'#fff',p[2],16,'stroke-width="2"')+`<circle cx="${p[0]}" cy="115" r="30" fill="${p[2]}" opacity=".18"/>`+T(p[0],123,p[1],`${mid} font-size="18" font-weight="700" fill="${p[2]}"`)+T(p[0],180,p[3],`${mid} class="t-t"`)+T(p[0],200,p[4],`${mid} class="t-t"`)+chip(p[0]-80,240,160,p[5],p[2])).join('')+
 T(300,180,'?',`${mid} font-size="44" font-weight="700" fill="#c9a96e"`)+
 T(300,330,'Who still remembers it a month later? (our example)',`${mid} class="t-g"`),
 txt:'Start with a puzzle (our example). Lucas spends a whole evening rereading and highlighting his notes; it feels productive. Sofia studies for less time, but explains the ideas in her own words, quizzes herself and comes back to the material a few days later; it feels harder. A month later, Sofia remembers far more. This theme explains why: what students do with the material, whether that fits their age, and when they do it.'},
{t:'Chapter 2 · Reading 1: what you do with the material',svg:HD('ICAP: four modes of engagement (Chi & Wylie, 2014)')+
 [['😶','Passive','receiving',K.P],['✍️','Active','manipulating',K.N],['💡','Constructive','generating',K.C],['💬','Interactive','dialoguing',K.V]].map((p,i)=>{const x=24+i*140;return R(x,90-i*14,124,150+i*14,'#fff',p[3],14,'stroke-width="2"')+T(x+62,128-i*14,p[0],`${mid} font-size="26"`)+T(x+62,170-i*7,p[1],`${mid} font-weight="700" font-size="13" fill="${p[3]}"`)+T(x+62,190-i*7,p[2],`${mid} class="t-t"`)}).join('')+
 T(300,290,'Learning is predicted to grow: I > C > A > P',`${mid} class="t-g"`),
 txt:'Reading 1 (Chi and Wylie, 2014) gives a precise answer to "what counts as active learning?" The <b>ICAP framework</b> sorts what students visibly do into four modes: <b>passive</b> (receiving, such as listening), <b>active</b> (manipulating, such as highlighting), <b>constructive</b> (generating something new, such as explaining in your own words) and <b>interactive</b> (building on each other in dialogue). It predicts that learning deepens in that order: Interactive > Constructive > Active > Passive.'},
{t:'Chapter 3 · Reading 2: the work must fit the learner',svg:HD('Generative strategies across ages (Brod, 2021)')+
 [['🧪','Testing','works early',K.C],['🔮','Predicting','works early',K.C],['❓','Questioning','works later',K.R],['✏️','Drawing','works later',K.R]].map((p,i)=>{const x=40+i*140;return R(x,70,120,130,'#fff',p[3],14)+T(x+60,112,p[0],`${mid} font-size="28"`)+T(x+60,150,p[1],`${mid} font-weight="700" font-size="13" fill="${p[3]}"`)+T(x+60,172,p[2],`${mid} class="t-t"`)}).join('')+
 T(300,250,'All six work for university students; not all of them work for children',`${mid} class="t-g"`),
 txt:'Reading 2 (Brod, 2021) takes the constructive mode further. <b>Generative learning strategies</b> make learners produce something that goes beyond what they were given: a concept map, an explanation, a prediction, a question, an answer to a test question, a drawing. All six work for university students. For young children it differs: testing and predicting already work in lower elementary school, while questioning and drawing hardly work before secondary school. The reason lies in what each strategy demands: knowledge, reasoning and the ability to monitor your own learning.'},
{t:'Chapter 4 · Reading 3: when you study matters too',svg:HD('Massed versus spaced practice (Gerbier & Toppino, 2015)')+
 R(30,64,255,200,'#fbecea',K.R,16)+T(157,98,'📚 Massed',`${mid} font-weight="700" font-size="15" fill="${K.R}"`)+T(157,130,'one long block,',`${mid} class="t-t"`)+T(157,150,'repetition right away',`${mid} class="t-t"`)+T(157,200,'feels easy, fades fast',`${mid} font-weight="700" font-size="12" fill="${K.R}"`)+
 R(315,64,255,200,'#e2f1e6',K.C,16)+T(442,98,'🗓️ Spaced',`${mid} font-weight="700" font-size="15" fill="${K.C}"`)+T(442,130,'short sessions,',`${mid} class="t-t"`)+T(442,150,'with gaps between them',`${mid} class="t-t"`)+T(442,200,'feels harder, lasts longer',`${mid} font-weight="700" font-size="12" fill="${K.C}"`)+
 T(300,305,'Retrieval after a gap strengthens the memory',`${mid} class="t-g"`),
 txt:'Reading 3 (Gerbier and Toppino, 2015) adds <b>time</b>. More than a century of research shows that <b>spaced</b> practice (the same total study time, split into sessions with gaps in between) beats <b>massed</b> practice (all in one block) for long-term memory. The article explains this at three levels: what happens in the brain cells, what happens in memory (retrieving something after a gap strengthens it, and testing yourself works the same way), and what it means for teachers and students.'},
{t:'Chapter 5 · Your case: design the study app',svg:HD('One design rule per reading')+
 [['📘','ICAP','make users generate',K.N],['📗','Brod','fit the strategy to age',K.C],['📙','Spacing','space and test',K.V]].map((p,i)=>{const x=36+i*180;return R(x,70,160,150,'#fff',p[3],14,'stroke-width="2"')+T(x+80,112,p[0],`${mid} font-size="28"`)+T(x+80,152,p[1],`${mid} font-weight="700" font-size="14" fill="${p[3]}"`)+T(x+80,176,p[2],`${mid} class="t-t"`)}).join('')+
 T(300,270,'📱 Engaging, grounded in research, deep and lasting',`${mid} class="t-g"`),
 txt:'In the meeting you are the <b>designer of a learning tool</b>. Your app should help students of one age group study effectively. Each reading gives one rule: make users <b>generate</b> rather than just read (ICAP), choose strategies that <b>fit their age</b> and support them where needed (Brod), and <b>space and test</b> what they learn (Gerbier and Toppino). The Compare and apply page puts the three together with you.'}
];
function TS(x,y,s,c){const w=s.split(' ');return w.length>1?T(x,y,w[0],`${mid} font-weight="700" font-size="12" fill="${c}"`)+T(x,y+16,w.slice(1).join(' '),`${mid} font-weight="700" font-size="12" fill="${c}"`):T(x,y+8,s,`${mid} font-weight="700" font-size="12" fill="${c}"`)}
