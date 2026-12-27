/* ================= THEME 8 · READING 1 · HOW TRANSFER WORKS (Hajian, 2019) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PICK=S=>S.r&&S.r.pick&&!S.ans&&!S.end;
const ZB=(S,k,x,y,w,h,on,c,f,r=12)=>`<g ${S.z(k)}>`+BX(x,y,w,h,on?f:'#fff',on?c:(PICK(S)?'#34466b':'#c9cfd9'),on?2:1.5,r,(!on&&PICK(S))?'stroke-dasharray="6 4"':'');
const TX=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const TB=(x,y,t,c='#2f3542',sz=11.5,w=700)=>`<text x="${x}" y="${y}" ${mid} font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;
function COLSEQ(id,outId,C){const R=C.R,K=C.cols.length,w=(612-8*(K-1))/K;
 SEQ(id,outId,{title:C.title,hook:C.hook,unit:C.unit||'Case',cue:C.cue,
  draw(S){let s='';C.cols.forEach((c,i)=>{const x=14+i*(w+8),it=R.filter(r=>r.pick===c[0]&&DONE(S,r.k));
    s+=ZB(S,c[0],x,54,w,150,it.length>0,c[3],c[4])+TB(x+w/2,76,c[1],c[3],K>3?11.5:13)+TX(x+w/2,93,c[2],`${mid} class="t-s" font-size="${K>3?9.8:10.5}"`)+(()=>{const fs=K>3?10:11,cap=Math.floor((w-14)/(fs*0.56));let y=116,o='';it.slice(-4).forEach(r=>{const t='✓ '+r.lab;let L=[t];if(t.length>cap){const m=t.lastIndexOf(' ',cap);L=[t.slice(0,m),t.slice(m+1)]}L.forEach(l=>{o+=TB(x+w/2,y,l,'#2f3542',fs,600);y+=fs+3});y+=5});return o})()+'</g>'});
   const b=C.band?C.band(S):null;if(b)s+=BX(14,214,612,34,b[2]?'#f6eedd':'#fbf8f1',b[2]?'#c9a96e':'#e8e1d3',1.3,10)+TB(320,236,b[2]?b[1]:b[0],b[2]?'#a8854a':'#9aa3ad',11.5);
   return s},
  rounds:R,end:C.end,endOut:C.endOut,extras:[],top:262})}

/* ---------- step 1 · spot the transfer ---------- */
SPOT('trScene',{title:'Mila\'s week: where is the transfer?',hook:'Hook: transfer = old learning, new situation',
 R:[{ic:'📚',c:['Mila learned percentages in her maths class this week.','(our example)'],q:'Which moment is TRANSFER to a novel context?',concept:'A new domain.',parts:[
   [['She solves the same worksheet type','again in maths class.'],0,['Same task, same setting: ordinary learning.']],
   [['She uses percentages to check a','"30% off" price in a shop.'],1,['A new domain (shopping): the productive use of prior learning in a novel','context (Hajian, 2019, p. 95).']],
   [['She re-reads her notes on','percentages at home.'],0,['Revising the same material is not using it somewhere new.']],
   [['She repeats yesterday\'s homework','problems for practice.'],0,['Practising the same problems: ordinary learning.']]]},
 {ic:'📝',c:['Omar practised multiple-choice questions on photosynthesis.','(our example)'],q:'Which moment counts as transfer, by being ASSESSED DIFFERENTLY?',concept:'A different assessment.',parts:[
   [['He answers an OPEN question on','photosynthesis in the exam.'],1,['Being assessed differently counts as a novel context (Barnett &amp; Ceci, 2002;','Pan &amp; Rickard, 2018; p. 95).']],
   [['He does the same multiple-choice set','a second time.'],0,['Same questions, same format: ordinary learning.']],
   [['He reads the textbook chapter','again.'],0,['Reading again is not applying.']],
   [['He memorises the definitions','word for word.'],0,['Memorising is learning, not transfer.']]]},
 {ic:'💼',c:['Lena learned to write essays for grades at university.','(our example)'],q:'Which moment is transfer through a NEW GOAL?',concept:'A new goal.',parts:[
   [['She writes another essay for','the same course.'],0,['Same goal, same setting.']],
   [['She uses her essay skills to write','a strong job application.'],1,['The same skill aligned with a new goal counts as transfer (Barnett &amp; Ceci, 2002;','Pan &amp; Rickard, 2018; p. 95).']],
   [['She studies the grading rubric','again.'],0,['Studying the rubric is not a novel context.']],
   [['She copies the structure of a','model essay for class.'],0,['Still the class setting and goal.']]]}],
 end:['Transfer = prior learning used productively in a novel context:','a new domain, a new goal, or being assessed differently (p. 95).']});

/* ---------- step 2 · read the graphs of transfer ---------- */
GRAPH('tyScene',{title:'Read the graph: what kind of transfer?',hook:'Hook: does old learning help or hinder?',
 R:[{c:['Group T practised task A; group U did not. Both then do a very similar task B.','Bars show the score on task B (illustrative).'],q:'Which graph shows POSITIVE NEAR TRANSFER?',a:0,concept:'Positive transfer.',
   g:[{bars:[['T',80,'#2f8a57','trained'],['U',50,'#c9cfd9','untrained']]},{bars:[['T',50,'#a8854a','trained'],['U',50,'#c9cfd9','untrained']]},{bars:[['T',30,'#c0392b','trained'],['U',50,'#c9cfd9','untrained']]}],
   say:['Earlier learning improves performance in the new, very similar context: positive','near transfer (p. 103). Equal bars = no transfer; lower = negative transfer.'],note:'Illustrative data, our example.'},
  {c:['Ava speaks one language and learns a related one. Errors on the new language','are compared with learners without the first language (illustrative).'],q:'Which graph shows NEGATIVE TRANSFER on pronunciation?',a:2,concept:'Negative transfer.',
   g:[{max:60,bars:[['Ava',15,'#2f8a57','fewer errors'],['Others',40,'#c9cfd9','']]},{max:60,bars:[['Ava',40,'#a8854a','same'],['Others',40,'#c9cfd9','']]},{max:60,bars:[['Ava',55,'#c0392b','more errors'],['Others',40,'#c9cfd9','']]}],
   say:['Related languages often help (positive), but differences in pronunciation, vocabulary','and grammar can hinder (negative): more errors than learners without that prior learning.'],note:'Illustrative data, built on Hajian\'s language example (p. 103).'},
  {c:['Errors caused by old habits are counted as learners gain experience in a new','domain: early, middle and late (illustrative).'],q:'Which graph fits what Hajian says about negative transfer?',a:1,concept:'Why research focuses on positive transfer.',
   g:[{max:60,bars:[['Early',15,'#c9cfd9'],['Middle',30,'#a8854a'],['Late',50,'#c0392b']]},{max:60,bars:[['Early',50,'#c0392b'],['Middle',28,'#a8854a'],['Late',10,'#2f8a57']]},{max:60,bars:[['Early',30,'#a8854a'],['Middle',30,'#a8854a'],['Late',30,'#a8854a']]}],
   say:['Negative transfer is mostly a problem early in a new domain; learners usually correct their','misconceptions as they gain experience, so research focuses on positive transfer (p. 103).'],note:'Illustrative data.'}],
 end:['Positive transfer helps, negative transfer hinders; near and far are judged intuitively.','Negative transfer fades with experience, so research focuses on positive transfer.']});

/* ---------- step 3 · TRAINING LAB: design a training, predict, run, read the result ---------- */
(function(){const svg=document.getElementById('lhScene');if(!svg)return;
const M=[
 {ic:'🎧',t:'Mission 1 · Call centre',d:['Next week, new staff handle standard customer calls','that follow exactly the script they will practise.'],need:{n:75},goal:'near test at least 75'},
 {ic:'🛠️',t:'Mission 2 · New machine',d:['Engineers must fix faults in a new machine that nobody','has seen yet, so you cannot practise the real faults.'],need:{f:65},goal:'far test at least 65'},
 {ic:'🩺',t:'Mission 3 · Junior doctors',d:['They must do routine checks quickly AND cope with','unusual cases nobody can predict.'],need:{n:60,f:50},goal:'near at least 60 and far at least 50'}];
let S={m:0,h:1,b:1,pred:null,run:false,score:0,anim:0};
const NEAR=(h,b)=>30+15*h+6*b, FAR=(h,b)=>15+4*h+16*b;
const T=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const C=(x,y,t,c='#2f3542',sz=12,w=700,anc='middle')=>`<text x="${x}" y="${y}" text-anchor="${anc}" font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;
const BTN=(a,x,y,w,h,label,on,c='#34466b',f='#e3ecf7',sz=12)=>`<g data-a="${a}" style="cursor:pointer">`+BX(x,y,w,h,on?c:'#fff',c,2,h/2,'filter="drop-shadow(0 2px 2px rgba(0,0,0,.12))"')+C(x+w/2,y+h/2+4,label,on?'#fff':c,sz)+'</g>';
function met(n,f){const q=M[S.m].need;return (q.n==null||n>=q.n)&&(q.f==null||f>=q.f)}
function draw(){const m=M[S.m],end=S.m>=M.length;let s=HH('Training lab: design it, predict, then test it','Your choices are on the left; the two tests on the right');
 if(end){s+=BX(40,90,560,300,'#f6eedd','#c9a96e',2,18)+C(320,140,'🏁 '+S.score+' of 3 missions met','#a8854a',20)+
  C(320,185,'Copying the real task (hugging) builds automatic, low road transfer:','#2f3542',13,500)+C(320,205,'it wins when the new situation looks like the practice (near transfer).','#2f3542',13,500)+
  C(320,240,'Prompts to find the principle (bridging) build high road transfer:','#2f3542',13,500)+C(320,260,'it wins when nobody can predict the new situation (far transfer).','#2f3542',13,500)+
  C(320,300,'With limited time, the right mix depends on how far the new situation is.','#34466b',13,700)+
  C(320,350,'The scores are our illustration of Perkins and Salomon\'s idea, not data from the reading.','#6b7280',11,500)+
  BTN('again',230,410,180,40,'↻ Play again',true);svg.innerHTML=s;return}
 s+=BX(14,52,612,62,'#fbf8f1','#c9a96e',1.5,12)+T(30,86,m.ic,'font-size="26"')+C(66,74,m.t,'#a8854a',13,700,'start')+C(66,92,m.d[0],'#2f3542',11.5,500,'start')+C(66,107,m.d[1],'#2f3542',11.5,500,'start');
 // controls
 s+=BX(14,124,300,176,'#fff','#e8e1d3',1.5,14)+C(164,144,'Your training · 4 blocks of time','#34466b',12.5);
 const row=(y,k,lab1,lab2,val,c)=>{let r=C(30,y,lab1,c,12,700,'start')+C(30,y+15,lab2,'#6b7280',10.5,500,'start');
  r+=S.run?'':BTN(k+'-',30,y+24,34,30,'−',false,c);
  for(let i=0;i<4;i++)r+=`<circle cx="${92+i*30}" cy="${y+39}" r="11" fill="${i<val?c:'#fff'}" stroke="${c}" stroke-width="2"/>`;
  r+=S.run?'':BTN(k+'+',218,y+24,34,30,'+',false,c);return r};
 s+=row(166,'h','🛣️ Practise the real task (hugging)','e.g. mock calls, sample questions',S.h,'#a8854a');
 s+=row(232,'b','🧭 Find the principle (bridging)','e.g. "why does this work? where else?"',S.b,'#6d5a9e');
 const used=S.h+S.b;s+=C(164,296,used+' of 4 blocks used'+(used>=4?' · budget full':''),used>=4?'#c0392b':'#6b7280',11,600);
 // results
 s+=BX(326,124,300,176,'#fff','#e8e1d3',1.5,14)+C(476,144,'The two tests after training','#34466b',12.5);
 const n=NEAR(S.h,S.b),f=FAR(S.h,S.b),k=S.run?Math.min(1,S.anim):0,base=280,H=110;
 const bar=(x,lab,sub,v,c,need)=>{let r=BX(x,base-H,70,H,'#f6f7f9','#e8e1d3',1,8)+`<rect x="${x}" y="${base-H*v/100*k}" width="70" height="${H*v/100*k}" rx="8" fill="${c}"/>`;
  if(need!=null)r+=`<line x1="${x-6}" x2="${x+76}" y1="${base-H*need/100}" y2="${base-H*need/100}" stroke="#c0392b" stroke-width="2" stroke-dasharray="5 4"/>`+C(x+80,base-H*need/100+4,'goal '+need,'#c0392b',10,700,'start');
  r+=C(x+35,base+14,lab,'#2f3542',11.5)+C(x+35,base+27,sub,'#6b7280',9.5,500);if(S.run&&k>=1)r+=C(x+35,base-H*v/100-6,Math.round(v),'#2f3542',13);return r};
 const q=m.need;s+=bar(366,'Near test','same kind of task',n,'#a8854a',q.n)+bar(516,'Far test','a new situation',f,'#6d5a9e',q.f);
 // prediction + run
 if(!S.run){s+=C(320,332,'1. Before you run it: which test will go better with your training?','#34466b',12.5);
  [['pn','Near test'],['pf','Far test'],['pe','About equal']].forEach((o,i)=>s+=BTN(o[0],86+i*164,344,140,34,o[1],S.pred===o[0]));
  s+=C(320,404,'2. Then run the training','#34466b',12.5)+(S.pred&&used>0?BTN('run',220,414,200,40,'▶ Run the training',true,'#2f8a57'):C(320,438,S.pred?'Place at least one block':'Make your prediction first','#9aa3ad',11.5,600))}
 else if(k>=1){const ok=met(n,f),pr=(n-f>8?'pn':f-n>8?'pf':'pe'),pok=S.pred===pr;
  s+=BX(14,312,612,128,ok?'#e2f1e6':'#fbecea',ok?'#2f8a57':'#c0392b',1.8,14)+C(320,336,(ok?'✅ Mission met':'❌ Mission not met')+' · goal: '+m.goal,ok?'#2f8a57':'#c0392b',13.5);
  s+=C(320,356,'Your prediction was '+(pok?'right':'off')+': the '+(pr==='pn'?'near test':pr==='pf'?'far test':'two tests came out about equal')+(pr==='pe'?'.':' came out higher.'),'#2f3542',11.5,600);
  const L=S.h>S.b?['More hugging: practice that copies the task makes responses automatic (low road).','That lifts the near test most, but carries less to new situations.']:S.b>S.h?['More bridging: abstracting the principle is high road transfer (Perkins and Salomon).','That lifts the far test most; Hendrickson and Schroeder also found principles beat similar tasks.']:['A balance: hugging lifts the near test, bridging lifts the far test.','Each road supports a different kind of transfer.'];
  s+=C(320,380,L[0],'#2f3542',11.5,500)+C(320,397,L[1],'#2f3542',11.5,500)+C(320,418,ok?'':'Try again: think about how far the new situation is from the practice.','#c0392b',11,600);
  s+=(ok?BTN('next',420,448,200,36,S.m<2?'Next mission ▶':'See the summary ▶',true,'#2f8a57'):'')+BTN('retry',ok?20:220,448,200,36,'↺ Change my design',false,'#34466b')}
 s+=C(320,502,'Scores are our illustration of the theory, not data from the reading.','#9aa3ad',9.5,500);
 svg.innerHTML=s}
function anim(){S.anim+=.08;draw();if(S.anim<1)requestAnimationFrame(anim)}
svg.addEventListener('click',e=>{const g=e.target.closest('[data-a]');if(!g)return;const a=g.dataset.a,used=S.h+S.b;
 if(a==='h+'&&used<4&&S.h<4)S.h++;if(a==='h-'&&S.h>0)S.h--;if(a==='b+'&&used<4&&S.b<4)S.b++;if(a==='b-'&&S.b>0)S.b--;
 if(a[0]==='p'&&a.length===2)S.pred=a;
 if(a==='run'){S.run=true;S.anim=0;requestAnimationFrame(anim);return}
 if(a==='retry'){S.run=false;S.pred=null}
 if(a==='next'){if(met(NEAR(S.h,S.b),FAR(S.h,S.b)))S.score++;S.m++;S.run=false;S.pred=null;S.h=1;S.b=1}
 if(a==='again'){S={m:0,h:1,b:1,pred:null,run:false,score:0,anim:0}}
 draw()});
draw()})();

/* ---------- step 4 · build an analogy ---------- */
ORD('anScene',{title:'Solve it by analogy, step by step',hook:'Hook: retrieve, map, transfer, generalise',
 R:[{q:'A student meets x − 4 = 9 after solving x + 4 = 9. Order her steps.',concept:'The four components (Gentner, 1997).',items:[
   ['🔎 Retrieval','she recalls the addition problem she solved','The first step is finding a familiar case in memory: retrieval.'],
   ['🗺 Mapping','she lines up the structure of both equations','Before carrying a solution over, the structures must be lined up.'],
   ['➡️ Transferring the solution','she applies the same idea: undo the operation','The solution is carried over after mapping.'],
   ['🧩 Generalisation','she forms a rule for any operation','A general rule (new schema) comes last.']],
  say:['Retrieval, mapping, transferring the solution, generalisation (Gentner, 1997; McFate &amp;','Forbus, 2016; p. 97). Retrieval is the hardest step: hints and cues help.']},
 {q:'Order what Hajian advises against overgeneralisation in comparisons',concept:'"Same A, same B" (p. 103).',items:[
   ['📐 Compare similar cases','learn a rule by analogical encoding','Comparison comes first: it is how the rule is learned.'],
   ['⚠️ Notice the intuitive rule','"same area, same volume?"','The risk appears once a rule has been formed.'],
   ['💬 Explain and justify the rule','prompted: why, how, what evidence?','Prompts at the right moment come after the intuitive answer appears.']],
  say:['Analogical encoding helps form rules, but learners may overgeneralise "same A, same B" (Ronen\'s','cylinders); prompting them to explain why and how they abstracted the rule helps (p. 103).']}],
 end:['Analogy: retrieval, mapping, transferring the solution, generalisation.','Retrieval is hardest; explaining the rule guards against overgeneralisation.']});

/* ---------- step 5 · judge the claims about situated learning ---------- */
JUDGE('slScene',{title:'Situated learning: shown, theory, or wrong?',hook:'Hook: learn in the real place, from the edge to the centre',role:'Hajian, pp. 98–99',
 R:[{claim:['Lave\'s apprentice tailors started with errands and cleaning,','then moved on to cutting, sewing and designing.'],a:'study',concept:'Lave\'s observations.',why:['Lave observed apprentice tailors moving from peripheral tasks to central ones','(p. 98): legitimate peripheral participation.']},
 {claim:['Learning and cognition develop through authentic activity','in social contexts.'],a:'theory',concept:'Situated learning (Lave, 1988).',why:['The core claim of situated learning theory (Lave, 1988); Brown et al. (1989) add "observe','and practise in situ". Presented as theory in the reading (p. 98).']},
 {claim:['In situated learning, learning is mainly a deliberate,','mindful process of abstraction.'],a:'wrong',concept:'Not situated learning.',why:['Situated learning describes learning as unintentional rather than deliberate; mindful','abstraction is high road transfer (p. 98).']},
 {claim:['Participation in a community of practice can only','be informal, outside lessons.'],a:'wrong',concept:'Community of practice.',why:['Participation can also be arranged in formal lessons, laboratory experiments, scientific','conversations and workshops (Wenger, 1999; p. 99).']},
 {claim:['Context-aware systems helped language learners track','their progress beyond the classroom.'],a:'study',concept:'Preston et al. (2015).',why:['Cited as a study in the reading (pp. 98–99), without numbers.']}],
 end:['Situated learning: authentic, social, unintentional; newcomers move from edge to centre.','A community of practice can also live in formal lessons.']});

/* ---------- step 6 · predict the teaching studies ---------- */
PRED('ipScene',{title:'Predict the results of authentic teaching',hook:'Hook: coaching, scaffolding, reflecting in authentic contexts',role:'Hajian, pp. 100–102',
 R:[{c:['Wedelin and Adawi (2014): a mathematical modelling course where students work','in expert–novice pairs on real projects (cognitive apprenticeship).'],q:'What did they find?',concept:'Cognitive apprenticeship.',
  o:[['Significant changes in mathematical thinking and modelling',1],['No change: projects were too hard for novices',0],['Students rated the course as the least useful',0]],
  bars:[['Mathematical thinking',75,'#2f8a57','significant change'],['Course rating',80,'#34466b','among the most productive']],barNote:'Illustrative bars: the reading reports the findings without numbers.',
  say:['Students showed significant changes in mathematical thinking and modelling in real projects,','and rated the course among the most productive of their programme (p. 100).']},
 {c:['Chiu, Chou and Liu (2002): grade 10 students learn chemical equilibrium through','cognitive apprenticeship, or in the usual way.'],q:'What happened?',concept:'Modelling, coaching, fading.',
  o:[['They understood it better and solved problems better',1],['They memorised more but understood less',0],['Both groups did the same',0]],
  bars:[['Usual teaching',45,'#c9cfd9',''],['Cognitive apprenticeship',72,'#2f8a57','better understanding']],barNote:'Illustrative bars: direction as reported in the reading.',
  say:['Students who learned this way understood chemical equilibrium better and solved','problems better (p. 101).']},
 {c:['Kim and Shin (2015): students in an urban geography course build cities in','SimCity and compare their designs with real cities.'],q:'What did the authors conclude?',concept:'Games and simulations.',
  o:[['More creativity and originality; effective for transfer in geography',1],['The game distracted from the theory',0],['Only the best gamers learned anything',0]],
  bars:[['Creativity and originality',75,'#2f8a57','more'],['Applying theories',70,'#34466b','yes']],barNote:'Illustrative bars: the reading reports the conclusion, not numbers.',
  say:['Students applied theories, compared designs with real ones and showed more creativity','and originality; immersive environments were judged effective for transfer (p. 101).']}],
 end:['Authentic models (cognitive apprenticeship, games) supported understanding and transfer.','Hajian: transfer grows with coaching, scaffolding, assessing and reflecting in context.']});

Object.assign(TT,{
'r-ha-1':{fit:'The theme asks how transfer of learning happens and why it is difficult. This step defines transfer and shows why it is the weak spot of education.',key:'Transfer = the <b>productive application of prior learning in a novel context</b>: a new domain, a new goal, or a different way of being assessed.',think:'A key that only opens the door you practised on is not much of a key: transfer is the key working on new doors.',tip:'If an option describes using knowledge in the same setting where it was learned, it is ordinary learning, not transfer.'},
'r-ha-2':{fit:'The theme asks for the types of transfer. This step gives the two dimensions exams use.',key:'<b>Near</b> = very similar contexts; <b>far</b> = remote contexts; <b>positive</b> helps, <b>negative</b> hinders. Near and far are judged intuitively.',think:'Near transfer is driving a different car; far transfer is using the skill of reading the road to read a negotiation.',tip:'Know Hajian\'s examples: similar engine (near), chess to investing (far), related languages (positive and negative).'},
'r-ha-3':{fit:'The theme asks how different theories explain transfer. This step gives the first two theories and their teaching strategies.',key:'<b>Identical elements</b>: transfer needs similar tasks. <b>Low road</b>: practice makes it automatic (hugging). <b>High road</b>: mindful abstraction (bridging).',think:'Low road is a path worn smooth by walking it daily; high road is reading the map to find a new route.',tip:'Mock interviews and sample questions are hugging; building a strategy from past experience is bridging.'},
'r-ha-4':{fit:'The theme asks how transfer happens. This step shows the mechanism behind high road transfer: abstraction through analogy.',key:'Analogy has four components: <b>retrieval, mapping, transferring the solution, generalisation</b>; retrieval is the hardest, and hints help.',think:'Like recognising a song in a new key: the notes changed, the melody did not.',tip:'Watch for the overgeneralisation trap: "same A, same B" (the rolled rectangles).'},
'r-ha-5':{fit:'The theme asks how transfer happens in real practice. This step gives the social answer: learning by taking part.',key:'<b>Situated learning</b>: knowledge develops through authentic activity in a community; newcomers move from the edge to the centre (<b>legitimate peripheral participation</b>).',think:'A new kitchen helper who starts by washing vegetables and ends as head chef.',tip:'Lave\'s tailors: the first small tasks are not trivial; they teach the basics of the community.'},
'r-ha-6':{fit:'The theme asks how transfer can be supported. This step gives four teaching models and the reading\'s conclusion.',key:'<b>PBL</b>, <b>communities of practice</b>, <b>cognitive apprenticeship</b> (model, coach, fade) and <b>games and simulations</b> make learning authentic.',think:'Four ways to bring the real world into the classroom, instead of hoping students carry the classroom into the real world.',tip:'Cognitive apprenticeship works but needs a small teacher-to-learner ratio.'}
});

Object.assign(GLOSS,{
hope:['Hoped-for transfer','Perkins and Salomon (1992): the desired transfer beyond the original context, for example using test vocabulary in daily speech.'],
trf:['Transfer of learning','The productive application of prior learning and experiences in novel contexts (Hajian, 2019, p. 95).'],
novc:['Novel context','A situation different from the one in which learning took place: another domain, goal or type of assessment.'],
socc:['Social constructivism','The view that people build knowledge through social, real-life activity.'],
near:['Near transfer','Applying the same knowledge in very similar contexts.'],
far:['Far transfer','Using knowledge in remote and dissimilar contexts.'],
neg:['Negative transfer','When learning in one context harms performance in another.'],
idel:['Theory of identical elements','Thorndike and Woodworth (1901): transfer depends on how many elements two activities share.'],
lowr:['Low road transfer','Automatic transfer between very similar activities, built by long practice.'],
highr:['High road transfer','Transfer through mindful abstraction of general principles and a deliberate search for connections.'],
hug:['Hugging','Making learning resemble the target performance, to promote automatic transfer.'],
brdg:['Bridging','Prompting learners to abstract general rules and connect experiences, to promote high road transfer.'],
abst:['Abstraction','Becoming aware of similarities among experiences (Skemp, 1986).'],
anlg:['Analogy','Comparing cases to extract their shared structure; components: retrieval, mapping, transferring the solution, generalisation.'],
schm:['Schema','An organised structure of knowledge about a kind of situation or problem.'],
situ:['Situated learning','Lave (1988): learning and cognition develop through authentic activity in social contexts.'],
lpp:['Legitimate peripheral participation','Newcomers learn by starting with small, accepted tasks at the edge of a community and moving to the centre.'],
cop:['Community of practice','People with shared interests and goals who regularly take part together in a practice.'],
capp:['Cognitive apprenticeship','An expert models strategies, coaches and gradually fades support, focusing on thinking skills.'],
pbl:['Problem-based learning','Learning driven by ill-structured real problems: constructive, self-directed, collaborative and contextual.'],
sdl:['Self-directed learning','Learners steer their own learning; in PBL it needs reasoning and analysis and builds the flexibility for far transfer (pp. 99–100).']
});
