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
{k:'r-inc',ready:1,by:'Lambert &amp; Frederickson (2023)',type:'Textbook chapter',col:K.N,ico:'📘',cite:'Lambert, N., & Frederickson, N. (2023). Inclusion for children with special educational needs: How can psychology help? (Chapter 4). In an educational psychology textbook. https://doi.org/10.4324/9780429322815-6',short:'Inclusion for children with SEN',n:1,role:'THE WHOLE DEBATE · FOUR THEORIES',what:'What inclusion is, how it became policy, what the research says about outcomes for children with SEN, classmates and teachers, and four theories about how peers treat children with SEN.'},
{k:'r-con',ready:1,by:'McKay (2018)',type:'Article',col:K.C,ico:'📗',cite:'McKay, C. (2018). The value of contact: Unpacking Allport\'s contact theory to support inclusive education. Palaestra, 32(1), 21–25.',short:'The value of contact',n:2,role:'CONTACT THEORY IN PRACTICE',what:'Allport\'s four conditions for contact, unpacked one by one, with theory-to-practice ideas for inclusive classrooms and physical education.'},
{k:'r-sys',ready:1,by:'Rademaker, de Boer, Kupers &amp; Minnaert (2020)',type:'Article',col:K.V,ico:'📙',cite:'Rademaker, F., de Boer, A., Kupers, E., & Minnaert, A. (2020). Applying the contact theory in inclusive education: A systematic review on the impact of contact and information on the social participation of students with disabilities. Frontiers in Education, 5, 602414.',short:'Contact and information',n:3,role:'SYSTEMATIC REVIEW · INTERVENTIONS',what:'A systematic review of programmes that used contact, information or both to improve the social participation of students with disabilities.'}
];

/* ---------- reading map ---------- */
$('#rmap').innerHTML=READ.map(r=>`<button class="rcard" data-go="${r.k}" style="--c:${r.col}"><span class="rt">${r.type.toUpperCase()} · ${r.role}</span><b>${r.ico} ${r.n} · ${r.short}</b><span class="rc">${r.by}</span><span class="rw">${r.what}</span><span class="rl">${r.ready?'Walk-through ready →':'Walk-through is being built next'}</span></button>`).join('');

/* ---------- reading placeholder panels ---------- */
$('#readingPanels').outerHTML=READ.filter(r=>!document.getElementById('p-'+r.k)).map(r=>`<section class="panel" id="p-${r.k}"><div class="hero" style="padding:22px 26px;border-left:6px solid ${r.col}"><div class="eyebrow">${r.type} · ${r.role}</div><h1 style="font-size:2rem">${r.ico} ${r.n} · ${r.short}</h1><p class="mini" style="margin:.3em 0 .8em">${r.cite}</p><p>${r.what}</p></div>
<div class="lede" style="max-width:none"><p>The full walk-through for this reading is being built next, in the same layout as reading 1: Learn and Play at every step, and the four tiles below.</p></div>
<p><button class="lgtag" data-go="start">← Back to Start here</button> <button class="lgtag" data-go="r-inc">📘 Reading 1 · Inclusion for children with SEN</button></p></section>`).join('');

/* ---------- story ---------- */
const chip=(x,y,w,t,c,f='#fff')=>R(x,y,w,30,f,c,15)+T(x+w/2,y+20,t,`${mid} font-weight="700" font-size="12" fill="${c}"`);
const STORY=[
{t:'Chapter 1 · The puzzle: in the class, but part of the group?',svg:HD('Same classroom, different places in the group (our example)')+
 R(60,60,480,200,'#fff',K.N,18,'stroke-width="2"')+[[150,120],[230,100],[310,125],[390,105],[200,190],[290,200],[370,185]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="16" fill="${K.C}" opacity=".25"/>`).join('')+
 `<circle cx="470" cy="215" r="16" fill="${K.G}"/>`+T(470,250,'Adam',`${mid} font-weight="700" font-size="12" fill="${K.D}"`)+
 T(300,300,'He is in the room. Is he in the group?',`${mid} class="t-g"`),
 txt:'Start with a picture (our example). Adam has special educational needs and has just joined a regular class. He sits in the same room, follows many of the same lessons, and yet at break he often plays alone. This theme asks three things: what inclusive education really is, whether it helps children like Adam to learn and to belong, and what classmates, teachers and schools can do so that he is accepted.'},
{t:'Chapter 2 · Inclusion: the school adapts, not the child',svg:HD('Integration versus inclusion')+
 R(40,70,240,170,'#f6eedd',K.D,16)+T(160,110,'🧍 Integration',`${mid} font-weight="700" font-size="15" fill="${K.D}"`)+T(160,145,'the child gets help',`${mid} class="t-t"`)+T(160,165,'to fit an unchanged school',`${mid} class="t-t"`)+
 R(320,70,240,170,'#e2f1e6',K.C,16)+T(440,110,'🏫 Inclusion',`${mid} font-weight="700" font-size="15" fill="${K.C}"`)+T(440,145,'the school changes',`${mid} class="t-t"`)+T(440,165,'to fit all its pupils',`${mid} class="t-t"`)+
 T(300,290,'Ask: who changes?',`${mid} class="t-g"`),
 txt:'Reading 1 (Lambert and Frederickson) starts by separating two ideas. In <b>integration</b>, a child with SEN is placed in a regular school and helped to fit in with how it already works. In <b>inclusion</b>, the school itself adapts its rules, lessons and culture so that all pupils can take part. Inclusion became international policy with the Salamanca Statement (1994), yet many arrangements called inclusion are closer to integration, and in England the share of pupils in special schools has even risen again since 2005.'},
{t:'Chapter 3 · Does it work? A little, and not socially',svg:HD('What the reviews find')+
 [['📚','Learning','small, positive',K.N],['👫','Belonging','less accepted, fewer friends',K.R],['👥','Classmates','neutral to positive',K.C]].map((p,i)=>{const x=40+i*180;return R(x,70,160,170,'#fff',p[3],14,'stroke-width="2"')+T(x+80,115,p[0],`${mid} font-size="28"`)+T(x+80,155,p[1],`${mid} font-weight="700" font-size="14" fill="${p[3]}"`)+T(x+80,185,p[2],`${mid} class="t-t"`)}).join('')+
 T(300,290,'With no clear findings, the case for inclusion rests on rights',`${mid} class="t-g"`),
 txt:'Reviews of the research find a <b>marginal advantage</b> of inclusive placements for the learning and social outcomes of children with SEN, but the research is hard to do well. Socially, children with SEN in mainstream classes are less accepted and have fewer friends than their classmates. Classmates without SEN are not held back. Because the evidence is not clear-cut, the main case for inclusion rests on children\'s rights. So the real question becomes: how do we help peers accept children with SEN?'},
{t:'Chapter 4 · Why peers react as they do: four theories',svg:HD('Four theories about peers')+
 [['🗓️','Planned behaviour','attitude, norm, control → intention'],['🤝','Contact','meeting under four conditions'],['❓','Attribution','whose fault is it?'],['⚖️','Social exchange','costs and benefits']].map((p,i)=>{const x=20+(i%2)*290,y=60+Math.floor(i/2)*110;return R(x,y,270,96,'#fff',i===1?K.D:K.N,14,'stroke-width="2"')+T(x+40,y+56,p[0],`${mid} font-size="26"`)+T(x+160,y+42,p[1],`font-weight="700" font-size="14" fill="${i===1?K.D:K.N}" ${mid}`)+T(x+160,y+66,p[2],`${mid} class="t-t"`)}).join('')+
 T(300,300,'Contact theory runs through all three readings',`${mid} class="t-g"`),
 txt:'Reading 1 brings four theories to the question of how peers treat children with SEN. The <b>theory of planned behaviour</b> explains choices through attitudes, norms and perceived control. <b>Contact theory</b> says meeting each other improves attitudes, but only under four conditions: equal status, common goals, no competition, and support from authority. <b>Attribution theory</b> explains anger or sympathy through perceived responsibility. <b>Social exchange theory</b> sees relationships as weighing costs and benefits.'},
{t:'Chapter 5 · From theory to the classroom',svg:HD('Readings 2 and 3: making contact work')+
 R(30,64,255,220,'#e2f1e6',K.C,16)+T(157,98,'📗 McKay',`${mid} font-weight="700" font-size="14" fill="${K.C}"`)+T(157,130,'each of Allport\'s four',`${mid} class="t-t"`)+T(157,150,'conditions, turned into',`${mid} class="t-t"`)+T(157,170,'classroom practice',`${mid} class="t-t"`)+
 R(315,64,255,220,'#efeaf7',K.V,16)+T(442,98,'📙 Rademaker et al.',`${mid} font-weight="700" font-size="14" fill="${K.V}"`)+T(442,130,'which programmes of contact',`${mid} class="t-t"`)+T(442,150,'and information improved',`${mid} class="t-t"`)+T(442,170,'social participation?',`${mid} class="t-t"`)+
 T(300,325,'The theme ends with applying it to a real case',`${mid} class="t-g"`),
 txt:'Readings 2 and 3 zoom into contact theory. McKay unpacks Allport\'s four conditions one by one and shows how a teacher can build them into lessons. Rademaker and colleagues (2020) review the studies that tested programmes of contact, information, or both, on the social participation of students with disabilities. The meeting ends where practice begins: given a child like Sophia or Adam, which instructional practice would you choose, and why?'}
];
function TS(x,y,s,c){const w=s.split(' ');return w.length>1?T(x,y,w[0],`${mid} font-weight="700" font-size="12" fill="${c}"`)+T(x,y+16,w.slice(1).join(' '),`${mid} font-weight="700" font-size="12" fill="${c}"`):T(x,y+8,s,`${mid} font-weight="700" font-size="12" fill="${c}"`)}
