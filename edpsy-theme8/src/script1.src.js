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
{k:'r-ha',ready:1,by:'Hajian (2019)',type:'Review article',col:K.N,ico:'📘',cite:'Hajian, S. (2019). Transfer of learning and teaching: A review of transfer theories and effective instructional practices. IAFOR Journal of Education, 7(1), 93–111.',short:'How transfer works',n:1,role:'THE MAP',what:'What transfer is and why it is hard, near and far, positive and negative transfer, four theories of how transfer happens, and four ways of teaching that support it.'},
{k:'r-ym',ready:0,by:'Yamnill &amp; McLean (2001)',type:'Theory review',col:K.C,ico:'📗',cite:'Yamnill, S., & McLean, G. N. (2001). Theories supporting transfer of training. Human Resource Development Quarterly, 12(2), 195–208.',short:'Transfer of training at work',n:2,role:'THE WORKPLACE',what:'Why employees do or do not use their training at work: motivation to transfer, training design and the work environment.'},
{k:'r-ck',ready:0,by:'Cheung &amp; Kulasegaram (2022)',type:'Review article',col:K.V,ico:'📙',cite:'Cheung, J. J. H., & Kulasegaram, K. M. (2022). Beyond the tensions within transfer theories: Implications for adaptive expertise in the health professions. Advances in Health Sciences Education, 27(5), 1293–1315.',short:'Transfer and adaptive expertise',n:3,role:'THE EXPERT',what:'How transfer theories relate to adaptive expertise, and three instructional principles that support flexible, innovative use of knowledge.'},
];

/* ---------- reading map ---------- */
$('#rmap').innerHTML=READ.map(r=>`<button class="rcard" data-go="${r.k}" style="--c:${r.col}"><span class="rt">${r.type.toUpperCase()} · ${r.role}</span><b>${r.ico} ${r.n} · ${r.short}</b><span class="rc">${r.by}</span><span class="rw">${r.what}</span><span class="rl">${r.ready?'Walk-through ready →':'Walk-through is being built next'}</span></button>`).join('');

/* ---------- reading placeholder panels ---------- */
$('#readingPanels').outerHTML=READ.filter(r=>!document.getElementById('p-'+r.k)).map(r=>`<section class="panel" id="p-${r.k}"><div class="hero" style="padding:22px 26px;border-left:6px solid ${r.col}"><div class="eyebrow">${r.type} · ${r.role}</div><h1 style="font-size:2rem">${r.ico} ${r.n} · ${r.short}</h1><p class="mini" style="margin:.3em 0 .8em">${r.cite}</p><p>${r.what}</p></div>
<div class="lede" style="max-width:none"><p>The full walk-through for this reading is being built next, in the same layout as reading 1: Learn and Play at every step, and the four tiles below.</p></div>
<p><button class="lgtag" data-go="start">← Back to Start here</button> <button class="lgtag" data-go="r-ha">📘 Reading 1 · How transfer works</button></p></section>`).join('');

/* ---------- story ---------- */
const chip=(x,y,w,t,c,f='#fff')=>R(x,y,w,30,f,c,15)+T(x+w/2,y+20,t,`${mid} font-weight="700" font-size="12" fill="${c}"`);
const STORY=[
{t:'Chapter 1 · The puzzle: learning that stays behind',svg:HD('Learned here … used there?')+
 R(40,90,200,140,'#e3ecf7',K.N,16)+T(140,140,'🏫 Classroom',`${mid} font-weight="700" font-size="15" fill="${K.N}"`)+T(140,170,'worksheet: ✓',`${mid} class="t-t"`)+
 R(360,90,200,140,'#fbecea',K.R,16)+T(460,140,'🌍 Real life',`${mid} font-weight="700" font-size="15" fill="${K.R}"`)+T(460,170,'new problem: ?',`${mid} class="t-t"`)+
 AR(250,160,350,160)+T(300,145,'transfer',`${mid} font-weight="700" font-size="12" fill="${K.D}"`)+
 T(300,290,'The hoped-for transfer often fails',`${mid} class="t-g"`),
 txt:'Students often solve the worksheet but not the same kind of problem in real life; employees pass the training but work the old way afterwards. Transfer means applying what you learned in a new situation, and research shows that it is hard and does not happen by itself.'},
{t:'Chapter 2 · Four theories of how transfer happens',svg:HD('Reading 1: from shared elements to shared practice')+
 [['🧩','identical elements',120,110],['🛣️','low and high road',480,110],['🔗','analogy',120,220],['👥','situated learning',480,220]].map(p=>R(p[2]-95,p[3]-34,190,68,'#fff',K.N,14,'stroke-width="2"')+T(p[2]-62,p[3]+8,p[0],`${mid} font-size="22"`)+T(p[2]+18,p[3]+6,p[1],`${mid} font-weight="700" font-size="12.5" fill="${K.N}"`)).join('')+
 T(300,305,'Transfer can be trained, abstracted or lived',`${mid} class="t-g"`),
 txt:'Reading 1 (Hajian) walks from Thorndike\'s identical elements (transfer needs similar tasks), through Perkins and Salomon\'s low and high road (practice versus mindful abstraction) and analogy, to situated learning (learning by taking part in a real community). It ends with four ways of teaching that support transfer: problem-based learning, communities of practice, cognitive apprenticeship and games.'},
{t:'Chapter 3 · Transfer at work',svg:HD('Reading 2: three things decide transfer of training')+
 [['🔥','motivation',110],['🧰','training design',300],['🏢','work climate',490]].map(p=>`<circle cx="${p[2]}" cy="160" r="62" fill="#fff" stroke="${K.C}" stroke-width="2"/>`+T(p[2],152,p[0],`${mid} font-size="26"`)+T(p[2],184,p[1],`${mid} font-weight="700" font-size="12.5" fill="${K.C}"`)).join('')+
 T(300,290,'Coming next: reading 2',`${mid} class="t-g"`),
 txt:'Reading 2 (Yamnill and McLean) brings transfer to the workplace: whether employees use a training depends on their motivation to transfer, on how the training is designed, and on whether the work environment supports it.'},
{t:'Chapter 4 · Experts who can adapt',svg:HD('Reading 3: routine versus adaptive expertise')+
 R(60,90,210,140,'#f6eedd',K.D,16)+T(165,140,'⚙️ Routine',`${mid} font-weight="700" font-size="15" fill="${K.D}"`)+T(165,170,'fast and accurate',`${mid} class="t-t"`)+
 R(330,90,210,140,'#efeaf7',K.V,16)+T(435,140,'💡 Adaptive',`${mid} font-weight="700" font-size="15" fill="${K.V}"`)+T(435,170,'new solutions',`${mid} class="t-t"`)+
 T(300,290,'Coming next: reading 3',`${mid} class="t-g"`),
 txt:'Reading 3 (Cheung and Kulasegaram) asks how some experts manage to innovate on what they know when they meet a problem nobody trained them for, and what that means for how training should be designed.'}
];
function TS(x,y,s,c){const w=s.split(' ');return w.length>1?T(x,y,w[0],`${mid} font-weight="700" font-size="12" fill="${c}"`)+T(x,y+16,w.slice(1).join(' '),`${mid} font-weight="700" font-size="12" fill="${c}"`):T(x,y+8,s,`${mid} font-weight="700" font-size="12" fill="${c}"`)}
