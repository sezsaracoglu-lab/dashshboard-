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
{k:'r-mc',ready:1,by:'McMillan (2017)',type:'Textbook chapter',col:K.N,ico:'📘',cite:'McMillan, J. H. (2017). Classroom assessment: Principles and practice that enhance student learning and motivation (7th ed.), Chapter 1, pp. 1–14 (required part). Pearson.',short:'The role of assessment',n:1,role:'THE BIG PICTURE',what:'What classroom assessment is, the six forces that shape it, how learning theory and feedback should guide it, and why teachers need it all day long.'},
{k:'r-cm',ready:0,by:'Cauley &amp; McMillan (2010)',type:'Article',col:K.C,ico:'📗',cite:'Cauley, K. M., & McMillan, J. H. (2010). Formative assessment techniques to support student motivation and achievement. The Clearing House, 83(1), 1–6.',short:'Formative assessment and motivation',n:2,role:'THE CLASSROOM HOW',what:'What formative assessment is, low versus high level, mastery versus performance goals, and five practices that make it motivate.'},
{k:'r-cb',ready:0,by:'Chen &amp; Bonner (2020)',type:'Article',col:K.V,ico:'📙',cite:'Chen, P. P., & Bonner, S. M. (2020). A framework for classroom assessment, learning, and self-regulation. Assessment in Education: Principles, Policy & Practice, 27(4), 373–393.',short:'Assessment and self-regulation',n:3,role:'THE FULL SYSTEM',what:'The CA:SRL framework: four stages of classroom assessment linked to Zimmerman\'s self-regulation phases, with inference, feedback and use as the glue.'}
];

/* ---------- reading map ---------- */
$('#rmap').innerHTML=READ.map(r=>`<button class="rcard" data-go="${r.k}" style="--c:${r.col}"><span class="rt">${r.type.toUpperCase()} · ${r.role}</span><b>${r.ico} ${r.n} · ${r.short}</b><span class="rc">${r.by}</span><span class="rw">${r.what}</span><span class="rl">${r.ready?'Walk-through ready →':'Walk-through is being built next'}</span></button>`).join('');

/* ---------- reading placeholder panels ---------- */
$('#readingPanels').outerHTML=READ.filter(r=>!document.getElementById('p-'+r.k)).map(r=>`<section class="panel" id="p-${r.k}"><div class="hero" style="padding:22px 26px;border-left:6px solid ${r.col}"><div class="eyebrow">${r.type} · ${r.role}</div><h1 style="font-size:2rem">${r.ico} ${r.n} · ${r.short}</h1><p class="mini" style="margin:.3em 0 .8em">${r.cite}</p><p>${r.what}</p></div>
<div class="lede" style="max-width:none"><p>The full walk-through for this reading is being built next, in the same layout as reading 1: Learn and Play at every step, and the four tiles below.</p></div>
<p><button class="lgtag" data-go="start">← Back to Start here</button> <button class="lgtag" data-go="r-mc">📘 Reading 1 · The role of assessment</button></p></section>`).join('');

/* ---------- story ---------- */
const chip=(x,y,w,t,c,f='#fff')=>R(x,y,w,30,f,c,15)+T(x+w/2,y+20,t,`${mid} font-weight="700" font-size="12" fill="${c}"`);
const STORY=[
{t:'Chapter 1 · The puzzle: measuring or teaching?',svg:HD('Two teachers, one unit (the chapter\'s opening case)')+
 R(40,70,240,170,'#e2f1e6',K.C,16)+T(160,110,'🍕 Abby',`${mid} font-weight="700" font-size="15" fill="${K.C}"`)+T(160,145,'open task, rubric,',`${mid} class="t-t"`)+T(160,165,'shows thinking',`${mid} class="t-t"`)+
 R(320,70,240,170,'#e3ecf7',K.N,16)+T(440,110,'💻 John',`${mid} font-weight="700" font-size="15" fill="${K.N}"`)+T(440,145,'standard test,',`${mid} class="t-t"`)+T(440,165,'like the state test',`${mid} class="t-t"`)+
 T(300,290,'What is assessment for?',`${mid} class="t-g"`),
 txt:'Reading 1 opens with two maths teachers. Abby wants an open task that shows how students think and keeps them motivated; John wants a standard computerised test that gives reliable data and practice for the state test. McMillan uses the case to ask the question of the whole theme: does assessment only measure learning, or can it also change it?'},
{t:'Chapter 2 · Assessment is part of teaching',svg:HD('McMillan: assessment is an umbrella concept')+
 `<circle cx="300" cy="160" r="60" fill="${K.N}"/>`+T(300,156,'CLASSROOM',`${mid} font-weight="700" font-size="12" fill="#fff"`)+T(300,172,'ASSESSMENT',`${mid} font-weight="700" font-size="12" fill="#fff"`)+
 [['🌐',150,80],['💻',450,80],['🧠',510,170],['📏',450,250],['🎯',150,250],['📈',90,170]].map(p=>T(p[1],p[2],p[0],`${mid} font-size="28"`)).join('')+
 T(300,305,'Six forces, one idea: alignment',`${mid} class="t-g"`),
 txt:'McMillan defines classroom assessment as gathering, interpreting and using evidence of learning to support teacher decisions. It happens all day, informally as well as through tests, and it is shaped by six forces: 21st-century skills, technology, learning and motivation theory, standards, high-stakes testing and data literacy. His key claim: assessment that enhances learning matters as much as assessment that documents it, and motivation depends on the nature of feedback.'},
{t:'Chapter 3 · Formative assessment that motivates',svg:HD('Reading 2: the formative cycle')+
 [['🔎','assess',150,90],['💬','feedback',450,90],['🛠️','correct',450,230],['📈','engage',150,230]].map(p=>R(p[2]-70,p[3]-34,140,68,'#fff',K.C,14,'stroke-width="2"')+T(p[2]-34,p[3]+8,p[0],`${mid} font-size="22"`)+T(p[2]+18,p[3]+6,p[1],`${mid} font-weight="700" font-size="13" fill="${K.C}"`)).join('')+
 T(300,166,'motivation',`${mid} font-weight="700" font-size="15" fill="${K.D}"`)+
 T(300,305,'Five practices turn feedback into motivation',`${mid} class="t-g"`),
 txt:'Reading 2 (Cauley and McMillan) zooms into formative assessment: checking learning during teaching and changing teaching or studying in response. With five practices (clear targets, feedback on progress, effort attributions, self-assessment and attainable goals) it pushes students towards mastery goals and self-efficacy.'},
{t:'Chapter 4 · Every assessment is a chance to self-regulate',svg:HD('Reading 3: four stages, one cycle')+
 [['1','pre-assess',150,90,K.N],['2','learn and check',450,90,K.D],['3','formal test',450,230,K.N],['4','reflect',150,230,K.C]].map(p=>R(p[2]-80,p[3]-34,160,68,'#fff',p[4],14,'stroke-width="2"')+T(p[2],p[3]-4,p[0],`${mid} font-weight="700" font-size="18" fill="${p[4]}"`)+T(p[2],p[3]+18,p[1],`${mid} class="t-t"`)).join('')+
 T(300,305,'Grades are part of learning too',`${mid} class="t-g"`),
 txt:'Reading 3 (Chen and Bonner) builds a framework, CA:SRL, that links all classroom assessment, including formal tests and grades, to Zimmerman\'s self-regulation cycle from Theme 3: forethought, performance and self-reflection. Teachers and students co-regulate, and inference, feedback and use connect the stages. Their sharpest claim: the split between formative and summative assessment is a false dichotomy.'}
];
function TS(x,y,s,c){const w=s.split(' ');return w.length>1?T(x,y,w[0],`${mid} font-weight="700" font-size="12" fill="${c}"`)+T(x,y+16,w.slice(1).join(' '),`${mid} font-weight="700" font-size="12" fill="${c}"`):T(x,y+8,s,`${mid} font-weight="700" font-size="12" fill="${c}"`)}
