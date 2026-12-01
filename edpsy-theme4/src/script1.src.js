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
{k:'r-mm',ready:1,by:'May &amp; Elder (2018)',type:'Article',col:K.N,ico:'📘',cite:'May, K. E., & Elder, A. D. (2018). Efficient, helpful, or distracting? A literature review of media multitasking in relation to academic performance. International Journal of Educational Technology in Higher Education, 15, 13.',short:'Media multitasking and academic performance',n:1,role:'THE MAP · WHAT MULTITASKING DOES',what:'A literature review of 38 studies: why doing two media at once could harm learning (three theories of attention, plus working memory), what it does in class and while studying, and why students misjudge it.'},
{k:'r-cpu',ready:0,by:'Joshi, Woodward &amp; Woltering (2023)',type:'Article',col:K.C,ico:'📗',cite:'Joshi, S. C., Woodward, J., & Woltering, S. (2023). Cell phone use distracts young adults from academic work with limited benefit to self-regulatory behavior. Current Psychology, 42, 27071–27087.',short:'Cell phone use: distraction or self-regulation tool?',n:2,role:'PHONES · HARM AND HELP',what:'A survey of 525 undergraduates: does phone use while studying (multitasking) go with lower grades, and does using the phone for self-regulated learning (planning, reminders) go with higher ones?'},
{k:'r-sc',ready:0,by:'Troll, Friese &amp; Loschelder (2021)',type:'Article',col:K.V,ico:'📙',cite:'Troll, E. S., Friese, M., & Loschelder, D. D. (2021). How students’ self-control and smartphone-use explain their academic performance. Computers in Human Behavior, 117, 106624.',short:'Self-control and smartphone use',n:3,role:'SELF-CONTROL · HOW YOU HANDLE THE PHONE',what:'Three studies: students high in self-control are less distracted and perform better, and the reason is not how much they use their phone but how they handle it.'}
];

/* ---------- reading map ---------- */
$('#rmap').innerHTML=READ.map(r=>`<button class="rcard" data-go="${r.k}" style="--c:${r.col}"><span class="rt">${r.type.toUpperCase()} · ${r.role}</span><b>${r.ico} ${r.n} · ${r.short}</b><span class="rc">${r.by}</span><span class="rw">${r.what}</span><span class="rl">${r.ready?'Walk-through ready →':'Walk-through is being built next'}</span></button>`).join('');

/* ---------- reading placeholder panels ---------- */
$('#readingPanels').outerHTML=READ.filter(r=>!document.getElementById('p-'+r.k)).map(r=>`<section class="panel" id="p-${r.k}"><div class="hero" style="padding:22px 26px;border-left:6px solid ${r.col}"><div class="eyebrow">${r.type} · ${r.role}</div><h1 style="font-size:2rem">${r.ico} ${r.n} · ${r.short}</h1><p class="mini" style="margin:.3em 0 .8em">${r.cite}</p><p>${r.what}</p></div>
<div class="lede" style="max-width:none"><p>The full walk-through for this reading is being built next, in the same layout as reading 1: Learn and Play at every step, and the four tiles below.</p></div>
<p><button class="lgtag" data-go="start">← Back to Start here</button> <button class="lgtag" data-go="r-mm">📘 Reading 1 · Media multitasking</button></p></section>`).join('');

/* ---------- story ---------- */
const chip=(x,y,w,t,c,f='#fff')=>R(x,y,w,30,f,c,15)+T(x+w/2,y+20,t,`${mid} font-weight="700" font-size="12" fill="${c}"`);
const STORY=[
{t:'Chapter 1 · The puzzle: same lecture, one phone',svg:HD('Same lecture, same seat row, two different tests')+
 [[150,'Maria',K.C,'listens and takes notes,','phone in her bag','SCORES HIGHER'],[450,'Omar',K.R,'listens, and answers','messages as they come','SCORES LOWER']].map(p=>R(p[0]-125,60,250,230,'#fff',p[2],16,'stroke-width="2"')+`<circle cx="${p[0]}" cy="115" r="30" fill="${p[2]}" opacity=".18"/>`+T(p[0],123,p[1],`${mid} font-size="20" font-weight="700" fill="${p[2]}"`)+T(p[0],180,p[3],`${mid} class="t-t"`)+T(p[0],200,p[4],`${mid} class="t-t"`)+chip(p[0]-80,240,160,p[5],p[2])).join('')+
 T(300,180,'?',`${mid} font-size="44" font-weight="700" fill="#c9a96e"`)+
 T(300,330,'Omar feels he followed everything. Why does his test say otherwise? (our example)',`${mid} class="t-g"`),
 txt:'Start with a puzzle (our example). Maria and Omar sit in the same lecture. Maria keeps her phone in her bag; Omar answers messages as they come in. Omar feels he followed the lecture just fine, yet on the test afterwards he scores lower. This theme asks what is going on: what a second screen does to attention and learning, why students so often misjudge it, and what self-regulation and self-control have to do with it.'},
{t:'Chapter 2 · Attention is a narrow bridge',svg:HD('Three ideas about attention')+
 [['🚧','Bottleneck','one task at a time;','"multitasking" is switching',K.N,'#e3ecf7'],['🌪️','Scattered attention','long-term multitasking','wears control down',K.R,'#fbecea'],['🏋️','Trained attention','long-term multitasking','trains control up',K.C,'#e2f1e6']].map((p,i)=>{const x=20+i*190;return R(x,70,180,200,p[5],p[4],14)+T(x+90,110,p[0],`${mid} font-size="30"`)+T(x+90,150,p[1],`${mid} font-weight="700" font-size="14" fill="${p[4]}"`)+T(x+90,185,p[2],`${mid} class="t-t"`)+T(x+90,205,p[3],`${mid} class="t-t"`)}).join('')+
 T(300,310,'Reading 1, May and Elder (2018): the evidence favours the scattered attention view',`${mid} class="t-s"`),
 txt:'Reading 1 starts from theory. Attention is limited: in <b>bottleneck theory</b> only one task can pass at a time, so "multitasking" is really fast switching. Two opposite hypotheses ask what years of media multitasking do. The <b>scattered attention hypothesis</b> says it wears our control over attention down; the <b>trained attention hypothesis</b> says it could train it up. The research reviewed in reading 1 mostly supports the scattered view, with a few interesting exceptions.'},
{t:'Chapter 3 · What the research found',svg:HD('Media multitasking and learning: where it costs')+
 [['🎓','In class','test scores, recall, notes,','grades, even for neighbours',K.R],['🏠','While studying','GPA and exams lower;','tasks take much longer',K.D]].map((p,i)=>{const x=40+i*270;return R(x,64,250,210,'#fff',p[4],16,'stroke-width="2"')+T(x+125,110,p[0],`${mid} font-size="30"`)+T(x+125,150,p[1],`${mid} font-weight="700" font-size="15" fill="${p[4]}"`)+T(x+125,190,p[2],`${mid} class="t-t"`)+T(x+125,210,p[3],`${mid} class="t-t"`)}).join('')+
 T(300,312,'But: messages about the lecture itself did not do the same harm',`${mid} class="t-g"`),
 txt:'In class, students who text, chat or browse during a lecture score lower on tests, recall less and take poorer notes, and a laptop can even lower the score of the student who can see its screen. Outside class, texting and social media while studying go with lower grades, and reading or homework takes much longer. One twist: students who texted <b>about</b> the lecture did much better than students who texted about other things, so what you use the phone for matters.'},
{t:'Chapter 4 · Students misjudge it, and self-regulation is the key',svg:HD('What students think, and what happens')+
 R(40,66,240,190,'#e3ecf7',K.N,14)+T(160,104,'🤔 What they believe',`${mid} font-weight="700" font-size="14" fill="${K.N}"`)+T(160,140,'"I can follow the lecture',`${mid} class="t-t"`)+T(160,160,'and text at the same time"',`${mid} class="t-t"`)+
 R(320,66,240,190,'#fbecea',K.R,14)+T(440,104,'📉 What happens',`${mid} font-weight="700" font-size="14" fill="${K.R}"`)+T(440,140,'lower grades, and the cost',`${mid} class="t-t"`)+T(440,160,'is larger than they predict',`${mid} class="t-t"`)+
 T(300,300,'Students with more self-regulation text less and keep their attention on the class',`${mid} class="t-g"`),
 txt:'Many students believe they can do both, and they underestimate what multitasking costs them. Reading 1 argues that self-regulation, steering your own learning (Theme 3), is the key: students who regulate themselves well text less in class and keep their attention on learning, and students who monitor their understanding can partly repair the damage by rereading.'},
{t:'Chapter 5 · The phone as tool, self-control, and guidelines',svg:HD('Where the theme goes next')+
 R(30,64,255,220,'#e2f1e6',K.C,16)+T(157,98,'📗 READING 2',`${mid} class="t-ok" font-size="13"`)+T(157,130,'Can the phone also help',`${mid} class="t-t"`)+T(157,150,'self-regulated learning?',`${mid} class="t-t"`)+T(157,190,'multitasking versus',`${mid} class="t-s"`)+T(157,206,'self-regulation uses',`${mid} class="t-s"`)+
 R(315,64,255,220,'#efeaf7',K.V,16)+T(442,98,'📙 READING 3',`${mid} font-weight="700" font-size="13" fill="#6d5a9e"`)+T(442,130,'Self-control, and how',`${mid} class="t-t"`)+T(442,150,'students handle the phone',`${mid} class="t-t"`)+T(442,190,'procrastination, habits,',`${mid} class="t-s"`)+T(442,206,'screen time',`${mid} class="t-s"`)+
 T(300,325,'The theme ends with guidelines for responsible phone use in class',`${mid} class="t-g"`),
 txt:'The theme then takes two more steps. Reading 2 (Joshi, Woodward and Woltering, 2023) asks whether the phone can also be a tool for self-regulated learning, not only a distraction. Reading 3 (Troll, Friese and Loschelder, 2021) looks at self-control as a trait, and finds that how students handle their phone matters more than how much they use it. Together they lead to the meeting\'s task: guidelines for responsible use of mobile phones in the classroom.'}
];
function TS(x,y,s,c){const w=s.split(' ');return w.length>1?T(x,y,w[0],`${mid} font-weight="700" font-size="12" fill="${c}"`)+T(x,y+16,w.slice(1).join(' '),`${mid} font-weight="700" font-size="12" fill="${c}"`):T(x,y+8,s,`${mid} font-weight="700" font-size="12" fill="${c}"`)}
