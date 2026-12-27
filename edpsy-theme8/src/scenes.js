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

/* ---------- step 1 · ordinary learning or transfer ---------- */
COLSEQ('trScene','trOut',{title:'Ordinary learning, or transfer?',hook:'Hook: transfer = old learning, new situation',unit:'Situation',cue:'Tap: same situation, or a novel context',
 cols:[['ord','📚 Ordinary learning','same situation as learned','#6b7280','#f1f2f4'],['tr','🔁 Transfer','a novel context','#2f8a57','#e2f1e6']],
 R:[{k:'a',ic:'📝',lab:'same worksheet type',c:['Mila solves the same type of fraction worksheet she practised','yesterday, in the same maths class. (our example)'],pick:'ord',say:`Same task, same setting: <b>ordinary learning</b>, not yet transfer.`},
 {k:'b',ic:'🛒',lab:'percentages in a shop',c:['Mila uses the percentages from maths to check a "30% off"','price in a shop. (our example)'],pick:'tr',say:`A <b>new domain</b> (shopping instead of maths class): transfer.`},
 {k:'c',ic:'📄',lab:'essay skill, job letter',c:['Omar learned to write essays for grades and uses that skill to','write a job application. (our example)'],pick:'tr',say:`A <b>new goal</b>: the same skill serves a different purpose, so it counts as transfer.`},
 {k:'d',ic:'❓',lab:'MC practice, open question',c:['Omar practised multiple-choice questions and now gets an open','question on the same topic. (our example)'],pick:'tr',say:`Being <b>assessed differently</b> already makes a novel context (p. 95).`},
 {k:'e',ic:'🗣️',lab:'test words, not in speech',c:['A student knows all the words on the English test, but does','not use them when she speaks. Which is the hoped-for transfer?'],q:'Which part is the hoped-for (desired) transfer?',o:[['Using the words in','daily speech'],['Knowing the words','on the test'],['Both are ordinary','learning']],say:`Perkins and Salomon (1992), as cited on pp. 102–103: the test is ordinary learning; using the words in daily speech is the desired transfer, and it often fails.`},
 {k:'f',ic:'🔍',c:['What does a large body of research say about students','transferring knowledge?'],q:'Choose what the reading reports',o:[['They often find it highly','challenging'],['It happens automatically','after good teaching'],['It only fails for','weak students']],say:`Students often find transferring knowledge to other situations highly challenging (Gilbert et al., 2011; p. 95).`}],
 end:['Transfer = productive use of prior learning in a novel','context: a new domain, goal or type of assessment.'],
 endOut:`<b>🏁 The definition in action:</b> passing the test where you learned it is ordinary learning; using it somewhere new is transfer, and that is where learning often stops.`});

/* ---------- step 2 · near, far, negative ---------- */
COLSEQ('tyScene','tyOut',{title:'Which type of transfer is this?',hook:'Hook: how far, and does it help or hinder?',unit:'Case',cue:'Tap: near, far, or negative transfer',
 cols:[['nr','🏠 Near (positive)','very similar context','#34466b','#e3ecf7'],['fr','🌍 Far (positive)','remote, dissimilar context','#2f8a57','#e2f1e6'],['ng','⛔ Negative','old learning hinders','#c0392b','#fbecea']],
 R:[{k:'a',ic:'🔧',lab:'similar engine model',c:['A mechanic fixes an engine similar to older designs of the','same model.'],pick:'nr',say:`Hajian's own example of <b>near transfer</b> (p. 103).`},
 {k:'b',ic:'♟️',lab:'chess centre → investing',c:['A chess player applies "control the centre" to her investment','decisions.'],pick:'fr',say:`Hajian's example of <b>far transfer</b>: a principle carried into a remote domain (p. 103).`},
 {k:'c',ic:'🗣️',lab:'grammar mix-ups',c:['A Spanish speaker learning Italian keeps using Spanish words','and grammar that are wrong in Italian. (our example)'],pick:'ng',say:`Differences between related languages can confuse learners: <b>negative transfer</b> (Hajian's language example, p. 103).`},
 {k:'d',ic:'📐',lab:'trigonometry → design',c:['An engineer applies trigonometric principles to a modern','design.'],pick:'fr',say:`<b>Far transfer</b> (p. 103).`},
 {k:'e',ic:'📘',lab:'like the homework',c:['On the exam, Lena meets problems very similar to the ones in','her homework. (our example)'],pick:'nr',say:`<b>Near transfer</b>: almost the same kind of problem.`},
 {k:'f',ic:'🚗',lab:'wrong lane abroad',c:['Used to driving on the right, Tom steers into the wrong lane','in the UK. (our example)'],pick:'ng',say:`Old habits harm performance in the new context: <b>negative transfer</b>.`},
 {k:'g',ic:'📏',c:['How do researchers decide exactly how "near" or "far" two','situations are?'],q:'Choose what the reading says',o:[['There is no specific measure;','the definition is intuitive'],['By counting shared','elements'],['With a standard','distance scale']],say:`Hajian: the definition of near and far is highly intuitive; there is no specific measurement (p. 103).`}],
 end:['Near = similar contexts; far = remote contexts; negative =','earlier learning gets in the way.'],
 endOut:`<b>🏁 Two dimensions:</b> how far the new context is, and whether the old learning helps (positive) or hinders (negative). Research focuses on positive transfer, because negative transfer is mostly an early-stage problem.`});

/* ---------- step 3 · low road or high road ---------- */
COLSEQ('lhScene','lhOut',{title:'Low road or high road?',hook:'Hook: practise it until automatic, or understand the principle',unit:'Moment',cue:'Tap the road this moment uses',
 cols:[['lo','🛣️ Low road · hugging','practice, similarity, automatic','#a8854a','#f6eedd'],['hi','🧭 High road · bridging','mindful abstraction, connections','#6d5a9e','#efeaf7']],
 R:[{k:'a',ic:'🚚',lab:'truck feels like sedan',c:['Driving a small truck for the first time feels just like driving','a sedan.'],pick:'lo',say:`Reflexive, habitual response from long practice: <b>low road</b> (p. 96).`},
 {k:'b',ic:'💻',lab:'C++ → game project',c:['After a C++ course, a student deliberately looks for links between','what she learned and a new game-design project.'],pick:'hi',say:`A deliberate search for connections: <b>high road</b> (p. 96).`},
 {k:'c',ic:'🤝',lab:'mock interviews',c:['A job counsellor runs mock interviews instead of giving general','rules for interviews.'],pick:'lo',say:`<b>Hugging</b>: the learning looks like the target performance, for automatic transfer (p. 96).`},
 {k:'d',ic:'🧠',lab:'strategy from past exams',c:['An instructor asks students to build an exam strategy from their','previous exam experiences.'],pick:'hi',say:`<b>Bridging</b>: students abstract a general plan from their experiences (p. 96).`},
 {k:'e',ic:'✈️',lab:'Newton → model aircraft',c:['A student applies Newton\'s laws to building a model aircraft.'],pick:'hi',say:`Flexible adaptation of a principle to a new environment: <b>high road</b> (p. 96).`},
 {k:'f',ic:'📝',lab:'sample exam questions',c:['A teacher gives sample exam questions instead of only explaining','exam strategies.'],pick:'lo',say:`<b>Hugging</b> (p. 96).`},
 {k:'g',ic:'🏫',c:['Thorndike studied 8,564 high school students. What did maths,','physics, Latin and French do for their problem-solving?'],q:'Choose the finding',o:[['Very little','effect'],['A large','improvement'],['Only Latin','helped']],say:`They had very little effect on strategic thinking and problem-solving, so Thorndike stressed the link between school content and real-life demands (p. 95).`},
 {k:'h',ic:'💧',c:['Hendrickson and Schroeder (1941) criticised the theory of identical','elements. What helped transfer more than very similar tasks?'],q:'Choose the finding',o:[['Being able to formulate','the general principle'],['More repetition of the','same task'],['Longer training','sessions']],say:`Formulating the general principle (water refraction) was more effective than highly similar tasks (p. 102).`}],
 end:['Low road: practice makes similar tasks automatic (hugging).','High road: abstract the principle and connect (bridging).'],
 endOut:`<b>🏁 Two roads:</b> similarity and practice (identical elements, low road), or understanding and deliberate connection (high road). Teachers hug for the first and bridge for the second.`});

/* ---------- step 4 · the four components of analogy ---------- */
COLSEQ('anScene','anOut',{title:'Solving by analogy: which component is this?',hook:'Hook: retrieve, map, transfer, generalise',unit:'Moment',cue:'Tap the component this moment shows',
 cols:[['re','1 Retrieval','find a known case','#34466b','#e3ecf7'],['ma','2 Mapping','line up the structure','#a8854a','#f6eedd'],['so','3 Transfer','carry the solution over','#2f8a57','#e2f1e6'],['ge','4 Generalise','form a general rule','#6d5a9e','#efeaf7']],
 R:[{k:'a',ic:'💭',lab:'"seen one like this"',c:['Facing a new equation, Sara thinks: "This reminds me of the one','we did with addition last week." (our example)'],pick:'re',say:`Finding the source analogue in memory: <b>retrieval</b>, the hardest step.`},
 {k:'b',ic:'↔️',lab:'matches the parts',c:['She lines up the parts: this term plays the role of the added','number in the old problem. (our example)'],pick:'ma',say:`<b>Mapping</b> the structure of old onto new.`},
 {k:'c',ic:'➡️',lab:'uses the old method',c:['She applies the same steps that solved the old equation.','(our example)'],pick:'so',say:`<b>Transferring the solution</b>.`},
 {k:'d',ic:'🧩',lab:'rule for all four',c:['She concludes: "Whatever the operation, do the inverse on both','sides." (our example)'],pick:'ge',say:`<b>Generalisation</b>: a new schema that covers many cases.`},
 {k:'e',ic:'🔑',c:['Which component does the reading call the most challenging,','and what helps?'],q:'Choose the answer',o:[['Retrieval; hints and cues','help find the source'],['Mapping; more','practice helps'],['Generalisation; tests','help']],say:`Retrieval and access to the source analogue seems the most challenging; explicit scaffolding such as hints and cues helps (p. 97).`},
 {k:'f',ic:'🥫',c:['Two equal rectangles with different sides are rolled into two','cylinders. A student says area AND volume must stay equal.'],q:'What went wrong?',o:[['Overgeneralising: the rule','"same A, same B"'],['Negative transfer from','another language'],['A retrieval','failure']],say:`The intuitive rule "same A, same B" leads to overgeneralisation: the areas stay equal, but the volumes differ (Stavy &amp; Tirosh, 2000; Ronen, 2012, as cited in Ronen, 2018; p. 103).`}],
 end:['Analogy: retrieve, map, transfer, generalise. Retrieval is','hardest; "same A, same B" is the trap.'],
 endOut:`<b>🏁 Analogy in action:</b> experts see structure (like chess masters seeing patterns); learners need hints to retrieve the right case, and prompts to justify the rules they form.`});

/* ---------- step 5 · from the edge to the centre ---------- */
COLSEQ('slScene','slOut',{title:'How far into the community is this task?',hook:'Hook: legitimate peripheral participation',unit:'Task',cue:'Tap: the edge, helping, or the centre',
 cols:[['pe','🚪 The edge','small real tasks','#6b7280','#f1f2f4'],['he','🤝 Helping','with parts of real work','#a8854a','#f6eedd'],['ce','🎯 The centre','full expert work','#2f8a57','#e2f1e6']],
 R:[{k:'a',ic:'🧹',lab:'cleans the workspace',c:['A new apprentice tailor runs errands and cleans the workspace.'],pick:'pe',say:`Peripheral, but legitimate: these tasks teach the basics of the community (p. 98).`},
 {k:'b',ic:'🪡',lab:'finishes details',c:['The apprentice helps the master finish the details of the clothes.'],pick:'he',say:`More responsibility: <b>helping</b> with real work (p. 98).`},
 {k:'c',ic:'✂️',lab:'cuts and designs',c:['The former apprentice now cuts, sews and designs clothes.'],pick:'ce',say:`The <b>centre</b>: an expert of the community (p. 98).`},
 {k:'d',ic:'🧪',lab:'prepares lab materials',c:['A first-year research assistant prepares materials and labels','samples in the lab. (our example)'],pick:'pe',say:`Small real tasks at the edge of a research community.`},
 {k:'e',ic:'📊',lab:'runs part of a study',c:['A year later she runs participant sessions for a study.','(our example)'],pick:'he',say:`<b>Helping</b> with central work.`},
 {k:'f',ic:'👥',c:['Which statement about a community of practice is correct?'],q:'Choose the statement',o:[['Participation can also be','arranged in formal lessons'],['It only exists in informal,','unplanned activity'],['It needs no shared','goals']],say:`Participation can also be arranged in formal lessons, lab experiments, scientific conversations and workshops (Wenger, 1999; p. 99).`},
 {k:'g',ic:'🌍',c:['What does situated learning theory say learning and transfer','need?'],q:'Choose the answer',o:[['To observe and practise in situ,','in authentic social activity'],['Abstract rules learned','alone first'],['Memorising isolated','facts']],say:`Learning and cognition develop through purposeful, authentic activity in social contexts: "observe and practice in situ" (Brown et al., 1989; p. 98).`}],
 end:['Newcomers move from the edge to the centre of a','community of practice: that is how they learn.'],
 endOut:`<b>🏁 Situated learning:</b> learning is taking part. Lave's tailors show that even the first small tasks build the knowledge of the community.`});

/* ---------- step 6 · teaching models ---------- */
COLSEQ('ipScene','ipOut',{title:'Which teaching model is this?',hook:'Hook: four ways to make learning authentic',unit:'Course',cue:'Tap the model this course uses',
 cols:[['pbl','🧩 PBL','ill-structured problems','#34466b','#e3ecf7'],['cop','👥 Community','led collaboration','#a8854a','#f6eedd'],['ca','🎓 Apprentice','model, coach, fade','#2f8a57','#e2f1e6'],['gbl','🎮 Games','simulate, test, feedback','#6d5a9e','#efeaf7']],
 R:[{k:'a',ic:'🩺',lab:'messy case, reflect',c:['Medical students get a messy patient case with no single answer,','set their own learning goals and reflect on what they know.'],pick:'pbl',say:`<b>Problem-based learning</b>: constructive, self-directed, collaborative, contextual; reflection and SDL build far transfer.`},
 {k:'b',ic:'🏙️',lab:'builds a city',c:['Geography students build cities in SimCity and compare them with','real designs (Kim &amp; Shin, 2015).'],pick:'gbl',say:`<b>Game-based learning</b>: practice and feedback in a simulated world (pp. 101–102).`},
 {k:'c',ic:'🔬',lab:'research with supervisor',c:['A supervisor shows how she does research, then coaches a graduate','student on a real project and gradually steps back.'],pick:'ca',say:`<b>Cognitive apprenticeship</b>: modelling, coaching and fading (p. 100).`},
 {k:'d',ic:'📝',lab:'shared doc, tutor leads',c:['A tutor guides an online group that writes a shared Google Doc,','discussing and editing together. (our example)'],pick:'cop',say:`A <b>community of practice</b> with a facilitating leader, here online (p. 100).`},
 {k:'e',ic:'⚗️',lab:'equilibrium, expert model',c:['Grade 10 students learn chemical equilibrium with an expert who','models and coaches (Chiu, Chou &amp; Liu, 2002).'],pick:'ca',say:`<b>Cognitive apprenticeship</b>: better understanding and harder problems solved than the control group (p. 101).`},
 {k:'f',ic:'⚖️',c:['What is the main practical challenge of cognitive','apprenticeship?'],q:'Choose the challenge',o:[['It needs a small teacher-to-','learner ratio'],['It ignores metacognitive','skills'],['It has no evidence','behind it']],say:`It requires a small teacher-to-learner ratio, which may not be possible in large classes (p. 101).`},
 {k:'g',ic:'🏁',c:['Transfer fails in a training programme. What does the author','conclude should happen?'],q:'Choose the conclusion',o:[['Question the whole learning','system: no quick fixes'],['Add one extra test','at the end'],['Blame the learners\'','motivation']],say:`If transfer fails, the entire learning system needs to be questioned, because many things might have gone wrong and there are no quick-fix strategies (p. 104).`}],
 end:['PBL, communities of practice, cognitive apprenticeship and','games all make learning authentic, social and reflective.'],
 endOut:`<b>🏁 The conclusion:</b> transfer is multi-dimensional and can be enhanced through coaching, scaffolding, interacting, assessing and reflecting in authentic contexts.`});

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
