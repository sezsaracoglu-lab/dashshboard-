/* ================= THEME 7 · READING 1 · THE ROLE OF ASSESSMENT (McMillan, 2017, pp. 1–14) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PICK=S=>S.r&&S.r.pick&&!S.ans&&!S.end;
const ZB=(S,k,x,y,w,h,on,c,f,r=12)=>`<g ${S.z(k)}>`+BX(x,y,w,h,on?f:'#fff',on?c:(PICK(S)?'#34466b':'#c9cfd9'),on?2:1.5,r,(!on&&PICK(S))?'stroke-dasharray="6 4"':'');
const TX=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const TB=(x,y,t,c='#2f3542',sz=11.5,w=700)=>`<text x="${x}" y="${y}" ${mid} font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;

/* ---------- step 1 · Abby or John? ---------- */
(function(){
const R=[
 {k:'a',ic:'🔍',lab:'see each student\'s errors',c:['Ms Lopez wants to see exactly which steps each student gets','wrong when dividing fractions. (our example)'],pick:'ab',cue:'Tap the assessment that gives this teacher what she or he needs',say:`<b>Abby's task:</b> open problems scored with a rubric show students' thinking and errors; this is one of Abby's main arguments (p. 2).`},
 {k:'b',ic:'📊',lab:'compare with the state test',c:['Mr Okafor wants scores he can compare across classes and that','look like the end-of-year state test. (our example)'],pick:'jo',cue:'Tap the assessment that gives this teacher what she or he needs',say:`<b>John's test:</b> standardised, reliable, quickly analysed, and good practice for the high-stakes test (p. 2).`},
 {k:'c',ic:'💪',lab:'keep students motivated',c:['Ms Chen wants students to stay engaged, choose problems and','get credit for effort. (our example)'],pick:'ab',cue:'Tap the assessment that gives this teacher what she or he needs',say:`<b>Abby's task:</b> choice, real-life pizza problems and a rubric that rewards effort are her motivation arguments.`},
 {k:'d',ic:'⚡',lab:'fast data for remediation',c:['Mr Petrov wants results within a day, item by item, to plan','which pupils need remediation. (our example)'],pick:'jo',cue:'Tap the assessment that gives this teacher what she or he needs',say:`<b>John's test:</b> the computerised test gives fast data analysis to drive immediate remediation (p. 2).`},
 {k:'e',ic:'🤝',c:['John proposes: Abby gives the computerised test at the end, and','builds her own assessment ideas into the unit.'],q:'What does the compromise do?',o:[['Lets assessment during the unit guide','teaching; the test documents the end'],['Replaces the test with','the pizza task at the end'],['Makes both tasks count','equally for the final grade']],say:`Part of the assessment now happens during teaching, where it can guide instruction; the test still documents learning at the end (p. 3).`},
 {k:'f',ic:'🤸',c:['Ryann\'s gymnastics team improved strongly after coaches gave','specific corrections instead of constant "good" (p. 3).'],q:'What kind of evidence is this story?',o:[['An anecdote that','illustrates the point'],['A case study that','proves the point'],['A correlational','finding']],say:`It is an anecdote. McMillan uses it to illustrate that assessment and feedback integrated with instruction can change learning, not to prove it.`}];
SEQ('abScene','abOut',{title:'Abby\'s task or John\'s test?',hook:'Hook: each assessment does a different job',unit:'Need',
 draw(S){let s='';
  [['ab','🍕 Abby\'s task','8 of 10 pizza problems + 2 own; rubric','#2f8a57','#e2f1e6'],['jo','💻 John\'s test','30 computerised items, like the state test','#34466b','#e3ecf7']].forEach((b,i)=>{const x=14+i*312,it=R.filter(r=>r.pick===b[0]&&DONE(S,r.k));
   s+=ZB(S,b[0],x,54,300,150,it.length>0,b[3],b[4])+TB(x+150,80,b[1],b[3],14)+TX(x+150,98,b[2],`${mid} class="t-s"`)+it.map((r,j)=>TB(x+150,128+j*20,'✓ '+r.lab,'#2f3542',11.5,600)).join('')+'</g>'});
  s+=BX(14,214,612,34,DONE(S,'e')?'#f6eedd':'#fbf8f1',DONE(S,'e')?'#c9a96e':'#e8e1d3',1.3,10)+TB(320,236,DONE(S,'e')?'Compromise: Abby\'s ideas during the unit, John\'s test at the end':'Compromise: ?',DONE(S,'e')?'#a8854a':'#9aa3ad',11.5);
  return s},
 rounds:R,end:['Each assessment serves a different purpose: seeing','thinking and motivating, or documenting and comparing.'],
 endOut:`<b>🏁 The opening lesson:</b> the question is not "which test is best?" but "what is this assessment for?". Assessment woven into teaching can change learning; the stories illustrate this, they do not prove it.`,extras:[]});
})();

/* ---------- step 2 · six factors ---------- */
(function(){
const F=[{k:'skl',nm:['21st-century','skills'],ic:'🌐'},{k:'tec',nm:['Technology'],ic:'💻'},{k:'lrn',nm:['Learning and','motivation'],ic:'🧠'},{k:'std',nm:['Standards-based','education'],ic:'📏'},{k:'hst',nm:['High-stakes','testing'],ic:'🎯'},{k:'dat',nm:['Data','literacy'],ic:'📈'}];
const R=[
 {k:'a',ic:'🏢',c:['Employers say graduates cannot solve problems, work in teams','or show perseverance. (our example)'],pick:'skl',say:`<b>21st-century knowledge, skills and dispositions:</b> problem solving, collaboration and dispositions such as perseverance (p. 4).`},
 {k:'b',ic:'🖥️',c:['A school buys a test system that picks harder or easier items','depending on each answer. (our example)'],pick:'tec',say:`<b>Technology:</b> an adaptive test adjusts item difficulty to the student's level (Bennett, 2015).`},
 {k:'c',ic:'🧩',c:['Research shows students build new knowledge on what they','already know and learn best with specific feedback.'],pick:'lrn',say:`<b>Cognitive and sociocultural learning and motivation:</b> the factor where theory meets practice (pp. 6–7).`},
 {k:'d',ic:'📋',c:['The state publishes a list of what every grade 5 pupil should','know and be able to do in maths. (our example)'],pick:'std',say:`<b>Standards-based education:</b> commonly accepted objectives that frame what is taught and assessed (p. 7).`},
 {k:'e',ic:'🏫',c:['A school may lose its accreditation if too few pupils score','proficient on the annual state test. (our example)'],pick:'hst',say:`<b>High-stakes testing:</b> a test with important consequences for students, schools or teachers (p. 9).`},
 {k:'f',ic:'🗂️',c:['Teachers are asked to combine test scores, attendance and','behaviour records to plan support. (our example)'],pick:'dat',say:`<b>Data literacy:</b> using multiple sources of data, broader than assessment literacy (pp. 10–11).`}];
SEQ('fxScene','fxOut',{title:'Which force is pushing on this teacher\'s assessment?',hook:'Hook: Figure 1.1, six forces around one circle',unit:'Event',cue:'Tap the factor in the picture this event comes from',
 draw(S){const op=openSet(S,R);let s=`<circle cx="320" cy="150" r="44" fill="#34466b"/>`+TB(320,146,'CLASSROOM','#fff',10.5)+TB(320,161,'ASSESSMENT','#fff',10.5);
  const P=[[320,74],[512,112],[512,196],[320,226],[128,196],[128,112]];
  F.forEach((f,i)=>{const [cx,cy]=P[i];s+=`<line x1="320" y1="150" x2="${cx}" y2="${cy}" stroke="#e8dcc4" stroke-width="2"/>`});
  s+=`<circle cx="320" cy="150" r="44" fill="#34466b"/>`+TB(320,146,'CLASSROOM','#fff',10.5)+TB(320,161,'ASSESSMENT','#fff',10.5);
  F.forEach((f,i)=>{const [cx,cy]=P[i],on=op.has(f.k);s+=TILE(S,on,{k:f.k,x:cx-72,y:cy-27,w:144,h:54,f:'#f6eedd',c:'#a8854a',ic:f.ic,nm:f.nm,q:['?']},{ty:36,icy:20,ics:16,fs:10.8,lh:12,qs:12})});
  return s},
 rounds:R,end:['Six factors shape classroom assessment;','alignment means assessment fits all of them.'],
 endOut:`<b>🏁 Figure 1.1 complete:</b> 21st-century skills, technology, learning and motivation principles, standards, high-stakes testing and data literacy. Ask of any assessment: is it aligned with them?`,extras:[],top:262});
})();

/* ---------- step 3 · principles and Table 1.1 ---------- */
(function(){
const P=[['cog','Cognitive theory','assess prior knowledge; application'],['dif','Differentiation','choice, time, retesting'],['gol','Goal setting','standards and examples first'],['srg','Self-regulation','self-assessment, during teaching'],['eff','Self-efficacy','feedback linking effort to success']];
const R=[
 {k:'a',ic:'📝',c:['Before the unit, Ms Ito gives a short task to find out what','students already know about ratios. (our example)'],pick:'cog',say:`<b>Cognitive theory:</b> learning builds on prior knowledge, so assess current knowledge to target teaching (Table 1.1).`},
 {k:'b',ic:'🔁',c:['Mr Silva gives slower pupils extra time and lets anyone retake','the test after revising. (our example)'],pick:'dif',say:`<b>Differentiation:</b> students vary, so offer choice, enough time, revision and retesting (Table 1.1).`},
 {k:'c',ic:'🎯',c:['Before teaching, Ms Haddad shows a weak, a good and an excellent','essay and explains the standard. (our example)'],pick:'gol',say:`<b>Goal setting:</b> make standards explicit before teaching and show examples at different levels (Table 1.1).`},
 {k:'d',ic:'🪞',c:['Each week students fill in a progress-monitoring chart on a real-life','problem and decide their own next step. (our example)'],pick:'srg',say:`<b>Self-regulation:</b> self-assessment and assessment during instruction help students monitor and manage their learning (Table 1.1).`},
 {k:'e',ic:'💬',c:['Mr Novak writes: "Your extra practice paid off: your graphs are','now labelled correctly." (our example)'],pick:'eff',say:`<b>Self-efficacy:</b> individual feedback linking effort and performance, encouraging internal attributions such as effort (Table 1.1).`},
 {k:'f',ic:'⚠️',c:['A teacher replaces all project work with weekly multiple-choice','quizzes, marked only right or wrong. (our example)'],q:'Which Table 1.1 advice does this go against most?',o:[['Limit objectively scored tests;','give progress-monitoring feedback'],['Show examples at','different levels'],['Allow revision','and retesting']],say:`For self-regulation, Table 1.1 advises limiting objectively scored assessments and giving progress-monitoring feedback. Right-or-wrong marks give no specific feedback.`},
 {k:'g',ic:'🧭',c:['McMillan summarises 20 years of research in two findings (p. 7).'],q:'Which is one of them?',o:[['Assessment influences learning,','not only documents it'],['Formal tests are the most','accurate evidence teachers have'],['Feedback matters mainly','for low achievers']],say:`Good teachers assess continually and adjust, and assessment influences learning: assessment that enhances learning matters as much as assessment that documents it.`}];
SEQ('prScene','prOut',{title:'Which principle is this teacher using?',hook:'Hook: Table 1.1, from learning theory to assessment',unit:'Move',cue:'Tap the principle in the table this move puts into practice',
 draw(S){const op=openSet(S,R);let s=TB(320,63,'Table 1.1 (p. 8): principle → what it means for assessment','#34466b',11.5);
  P.forEach((p,i)=>{const y=72+i*37,on=op.has(p[0]);s+=ZB(S,p[0],14,y,612,32,on,'#2f8a57','#e2f1e6',10)+TX(30,y+21,p[1],'font-weight="700" font-size="12" fill="#34466b"')+TX(200,y+21,on?'→ '+p[2]:'→ ?',`font-size="11.5" fill="${on?'#2f8a57':'#9aa3ad'}" font-weight="${on?600:400}"`)+'</g>'});
  return s},
 rounds:R,end:['Assess during teaching, use self-assessment, and give','individual, specific feedback: motivation depends on it.'],
 endOut:`<b>🏁 Table 1.1 filled in:</b> each principle of how students learn has a consequence for assessment. The thread: assessment that enhances learning is as important as assessment that documents it.`,extras:[],top:262});
})();

/* ---------- step 4 · standards, high-stakes testing, data ---------- */
(function(){
const R=[
 {k:'a',ic:'📜',c:['2002: the No Child Left Behind Act (NCLB) is passed in the US.'],q:'What did it require?',o:[['Annual tests and rising','% proficient (AYP)'],['National standards and','testing in major subjects'],['More state flexibility','in testing']],say:`NCLB required annual reading and maths tests (grades 3–8, once in 10–12) by 2005–2006, science from 2008–2009, and adequate yearly progress (AYP): rising percentages of proficient students (p. 9). National standards were Race to the Top (2009); flexibility came with ESSA (2015).`},
 {k:'b',ic:'🏁',c:['2015: Congress passes the Every Student Succeeds Act (ESSA).'],q:'What did ESSA change?',o:[['More flexibility for states,','with new testing demands'],['Stricter yearly targets','for every school'],['A national test','for all states']],say:`ESSA gave states more flexibility in testing and standards (p. 9).`},
 {k:'c',ic:'🏫',c:['A school\'s rating depends on its state test results. What do','teachers do with their own classroom tests? (our example)'],q:'Predict the most likely effect.',o:[['Copy the state test format;','more test prep'],['More open, authentic','tasks like Abby\'s'],['Fewer tests, more','informal observation']],say:`McMillan describes more items from online databases, more test preparation, teaching to the test and copying the state test formats (p. 10).`},
 {k:'d',ic:'🌤️',c:['A principal asks: if we focus on assessment that promotes','learning, will our state scores drop?'],q:'What would McMillan answer?',o:[['No: it also raises','accountability scores'],['Yes, unless items mirror','the state test format'],['Scores stay the same;','only motivation rises']],say:`His silver lining (p. 10): assessments chosen to promote learning also lead to higher accountability test results. This is his claim; no study is given here.`},
 {k:'e',ic:'📈',c:['A teacher combines test scores, attendance, behaviour and family','information to plan support. (our example)'],q:'Which skill is this?',o:[['Data literacy'],['Assessment literacy'],['Standards-based','education']],say:`Data literacy is broader than assessment literacy: it includes data on climate, attendance, behaviour and family (p. 11).`}];
const M=[['a',2002,'NCLB','annual tests, AYP'],['',2009,'Race to the Top','national standards'],['b',2015,'ESSA','more flexibility']];
SEQ('hsScene','hsOut',{title:'High stakes: what happens to classroom tests?',hook:'Hook: more testing, then some flexibility',unit:'Card',
 draw(S){let s=`<line x1="80" y1="84" x2="560" y2="84" stroke="#c9cfd9" stroke-width="4" stroke-linecap="round"/>`;
  M.forEach((m,i)=>{const x=120+i*200,on=m[0]===''?DONE(S,'a'):DONE(S,m[0]);s+=`<circle cx="${x}" cy="84" r="9" fill="${on?'#2f8a57':'#fff'}" stroke="${on?'#2f8a57':'#34466b'}" stroke-width="2"/>`+TB(x,66,m[1],'#34466b',12.5);
   s+=on?TB(x,108,m[2],'#2f3542',11.5)+TX(x,124,m[3],`${mid} class="t-s"`):TX(x,108,'?',`${mid} font-size="12" fill="#9aa3ad"`)});
  const c=DONE(S,'c'),d=DONE(S,'d');
  s+=BX(14,146,300,100,c?'#fbecea':'#fff',c?'#c0392b':'#c9cfd9',1.5,12)+TB(164,168,'Effect on classrooms','#c0392b',12)+(c?TL(164,190,['database items, test prep,','teaching to the test,','copying the state format'],`${mid} font-size="11" fill="#2f3542"`,15):TB(164,200,'?','#9aa3ad',13,400));
  s+=BX(326,146,300,100,d?'#e2f1e6':'#fff',d?'#2f8a57':'#c9cfd9',1.5,12)+TB(476,168,'🌤️ Silver lining (claim)','#2f8a57',12)+(d?TL(476,190,['assessment that promotes','learning also raises','accountability scores'],`${mid} font-size="11" fill="#2f3542"`,15):TB(476,200,'?','#9aa3ad',13,400));
  return s},
 rounds:R,end:['High stakes push classroom tests towards the state format;','McMillan argues learning-focused assessment pays off anyway.'],
 endOut:`<b>🏁 Two pulls:</b> accountability pulls towards test-like assessment, learning theory towards assessment during teaching. McMillan's silver lining says the second also raises scores, but present it as his argument.`,extras:[],top:262});
})();

/* ---------- step 5 · Doyle's five features ---------- */
(function(){
const D=[{k:'mul',nm:['Multi-','dimensionality'],ic:'🧺'},{k:'sim',nm:['Simultaneity'],ic:'🤹'},{k:'imm',nm:['Immediacy'],ic:'⏱️'},{k:'unp',nm:['Unpredict-','ability'],ic:'🎲'},{k:'his',nm:['History'],ic:'📚'}];
const R=[
 {k:'a',ic:'🙋',c:['Michelle waits for Lucy to answer, while the rest of the group','grows restless and loses interest. (our example)'],pick:'mul',say:`<b>Multidimensionality:</b> many students and tasks compete for limited time; waiting for one student can hurt another's motivation (p. 13).`},
 {k:'b',ic:'👀',c:['While helping one reading group, Michelle keeps an eye on two','other groups and a pupil at the computer. (our example)'],pick:'sim',say:`<b>Simultaneity:</b> many things happen at once, and teachers monitor several activities at the same time.`},
 {k:'c',ic:'⚡',c:['Answers come one after another, and Michelle must decide within','seconds whether to probe or move on. (our example)'],pick:'imm',say:`<b>Immediacy:</b> the fast pace leaves little time to reflect before deciding.`},
 {k:'d',ic:'🚒',c:['A fire drill and a pupil feeling sick upset the planned','assessment activity. (our example)'],pick:'unp',say:`<b>Unpredictability:</b> events take unexpected turns and distractions are frequent.`},
 {k:'e',ic:'🗓️',c:['By October, pupils expect a quiz every Friday and know how','Michelle reacts to mistakes. (our example)'],pick:'his',say:`<b>History:</b> after a few weeks, routines and norms for behaviour are set; McMillan asks what expectations for assessment the teacher communicates (p. 14).`},
 {k:'f',ic:'🔢',c:['Research cited in the chapter estimates how many interactions a','teacher has with students each day (p. 13).'],q:'About how many?',o:[['1,000 to 1,500'],['200 to 300'],['3,000 to 5,000']],say:`1,000 to 1,500 interactions a day (Billups &amp; Rauth, 1987; Jackson, 1990), often with incomplete or inaccurate information.`}];
SEQ('dyScene','dyOut',{title:'Why is this classroom decision hard?',hook:'Hook: Doyle\'s five features of classrooms',unit:'Moment',cue:'Tap the feature that makes this moment hard',
 draw(S){const op=openSet(S,R);let s='';
  D.forEach((d,i)=>{const on=op.has(d.k);s+=TILE(S,on,{k:d.k,x:14+i*124,y:60,w:116,h:96,f:'#e3ecf7',c:'#34466b',ic:d.ic,nm:d.nm,q:['?']},{ty:60,icy:30,ics:22,fs:11,lh:13})});
  s+=BX(14,170,612,76,'#f6eedd','#c9a96e',1.3,12)+TB(320,194,'👩‍🏫 Michelle Barrow, 21 first graders (pp. 11–13)','#a8854a',12)+TB(320,216,DONE(S,'f')?'≈ 1,000 to 1,500 interactions a day':'How many interactions a day? ?',DONE(S,'f')?'#2f3542':'#9aa3ad',12)+TX(320,236,'every action is a decision; every decision needs evidence',`${mid} class="t-s"`);
  return s},
 rounds:R,end:['Five features make decisions hard, so teachers need','accurate assessment all day long.'],
 endOut:`<b>🏁 Doyle's five features:</b> multidimensionality, simultaneity, immediacy, unpredictability and history. In this setting, good decisions depend on accurate assessment, reasoning and experience.`,extras:[],top:262});
})();

/* ---------- step 6 · before, during, after ---------- */
(function(){
const R=[
 {k:'a',ic:'🎯',lab:'sets the unit\'s goals',c:['Ms Ruiz decides what students should be able to do by the end','of the unit. (our example)'],pick:'bef',say:`<b>Before instruction:</b> setting learning goals, choosing activities and preparing materials (p. 14).`},
 {k:'b',ic:'🐢',lab:'slows the pace',c:['Seeing puzzled faces, Ms Ruiz slows down and explains the step','again with a drawing. (our example)'],pick:'dur',say:`<b>During instruction:</b> decisions about delivery and pace, attention and adjustments to the plan.`},
 {k:'c',ic:'📝',lab:'grades, evaluates activities',c:['After the unit, she grades the projects and evaluates which','activities worked. (our example)'],pick:'aft',say:`<b>After instruction:</b> evaluating learning, the activities and herself; grading; deciding what to teach next.`},
 {k:'d',ic:'🧰',lab:'prepares materials',c:['She picks the worksheets and examples she will use on Monday.','(our example)'],pick:'bef',say:`<b>Before instruction:</b> preparing materials and choosing activities.`},
 {k:'e',ic:'👂',c:['Ms Ruiz listens to a pupil explain a sum and realises he has','misunderstood carrying. (our example)'],q:'Which use of assessment is this?',o:[['Diagnosing','misunderstandings'],['Monitoring effort','and progress'],['Documenting','learning']],say:`Diagnosing strengths, weaknesses, misunderstandings and errors is the first of McMillan's seven uses (p. 14).`},
 {k:'f',ic:'☂️',c:['A colleague says: "Assessment just means the tests we give."'],q:'What would McMillan reply?',o:[['It is an umbrella concept,','much more than testing'],['Yes, but only if the','tests are standardised'],['It means tests plus','the grades they lead to']],say:`Classroom assessment is gathering, interpreting and using evidence of learning to support decisions; an umbrella concept covering many techniques and uses (p. 14).`}];
const C=[['bef','Before','goals, activities, materials','#34466b','#e3ecf7'],['dur','During','pace, attention, adjust','#a8854a','#f6eedd'],['aft','After','evaluate, grade, plan next','#2f8a57','#e2f1e6']];
SEQ('baScene','baOut',{title:'Gather, interpret, use: when does the teacher decide?',hook:'Hook: assessment supports decisions before, during and after teaching',unit:'Action',cue:'Tap when this decision happens',
 draw(S){let s='';
  C.forEach((c,i)=>{const x=14+i*208,it=R.filter(r=>r.pick===c[0]&&DONE(S,r.k));s+=ZB(S,c[0],x,54,196,140,it.length>0,c[3],c[4])+TB(x+98,78,c[1]+' instruction',c[3],13)+TX(x+98,96,c[2],`${mid} class="t-s"`)+it.map((r,j)=>TB(x+98,124+j*20,'✓ '+r.lab,'#2f3542',11,600)).join('')+'</g>';if(i<2)s+=TB(x+202,128,'▶','#c9a96e',14)});
  s+=BX(14,204,612,44,'#fff','#e8e1d3',1.2,12)+TB(320,224,'Classroom assessment = gathering, interpreting and using evidence of learning','#34466b',11.5)+TX(320,240,'to support teacher decisions (p. 14)',`${mid} class="t-s"`);
  return s},
 rounds:R,end:['Assessment supports decisions before, during and after','teaching, and is much more than testing.'],
 endOut:`<b>🏁 The definition in action:</b> gather evidence, interpret it, use it, at every moment of teaching. That is why McMillan calls assessment an umbrella concept.`,extras:[],top:262});
})();

Object.assign(TT,{
'r-mc-1':{fit:'The theme asks how classroom assessment can improve learning and motivation, not only measure them. This step shows, through one case, that the choice of assessment matters.',
 key:'Assessment can serve different purposes: seeing students\' thinking and motivating them, or documenting and comparing. Assessment <b>integrated with instruction</b> can change how much is learned.',
 think:'A thermometer only tells you the temperature; a thermostat reads it and changes the heating. McMillan wants assessment to work like a thermostat.',
 tip:'If an option claims the chapter proves open tasks beat standard tests, it is wrong: the case is left open and the stories are anecdotes.'},
'r-mc-2':{fit:'The theme asks what shapes classroom assessment. This step names the six outside forces and the idea that ties them together: alignment.',
 key:'<b>Alignment</b>: goals, curriculum, instruction and assessment reinforce each other. Figure 1.1: <b>six factors</b> (21st-century skills, technology, learning and motivation, standards, high-stakes testing, data literacy).',
 think:'Like an orchestra: each instrument can be excellent, but the music only works when they play the same piece in the same key.',
 tip:'Learn the six factors as three pairs (our grouping): what society wants (skills, standards), accountability (high-stakes testing, data literacy), and tools and theory (technology, learning principles).'},
'r-mc-3':{fit:'The theme asks how assessment can improve learning and motivation. This step gives McMillan\'s answer: assess in line with how students learn, and give good feedback.',
 key:'Motivation depends heavily on the <b>nature of feedback</b>. Assessment that <b>enhances</b> learning is as important as assessment that <b>documents</b> it. Table 1.1 turns five principles into practice.',
 think:'A sat-nav that only tells you at the end that you are lost is useless; one that says "turn left in 200 metres" gets you there. Specific, timely feedback is the second kind.',
 tip:'Table 1.1 questions: match the practice to its principle. Self-regulation goes with self-assessment and limiting objectively scored tests; self-efficacy with feedback linking effort and success.'},
'r-mc-4':{fit:'The theme asks how assessment can improve learning when outside pressure pushes the other way. This step shows that pressure and McMillan\'s response.',
 key:'High-stakes testing (NCLB 2002, AYP; ESSA 2015) pushes classroom tests towards the state format and <b>teaching to the test</b>. McMillan\'s <b>silver lining</b>: learning-focused assessment also raises accountability scores (his claim).',
 think:'A runner who only practises the exact race route may run that route well, but a runner who trains properly will usually run the race well too.',
 tip:'Present the silver lining as McMillan\'s argument, not a finding. Know that ESSA gave states more flexibility after NCLB.'},
'r-mc-5':{fit:'The theme asks why assessment belongs inside teaching. This step shows that teaching is a stream of decisions that all need evidence.',
 key:'Teachers have about <b>1,000 to 1,500 interactions</b> a day, often with incomplete information. <b>Doyle\'s five features</b> (multidimensionality, simultaneity, immediacy, unpredictability, history) make decisions hard.',
 think:'Like an air-traffic controller: many planes, all at once, no time to think, surprises, and fixed routines; every call needs a quick but accurate read of the screen.',
 tip:'The classic mix-up is simultaneity (many things at once) versus immediacy (no time to reflect). Multidimensionality is about many tasks and students competing for limited resources.'},
'r-mc-6':{fit:'The theme asks what classroom assessment is. This step gives McMillan\'s definition and its uses.',
 key:'Classroom assessment = <b>gathering, interpreting and using</b> evidence of student learning to support teacher decisions; an <b>umbrella concept</b>, much more than testing, with seven uses and decisions before, during and after instruction.',
 think:'Like a doctor: taking the pulse, listening to the patient and ordering a scan are all assessment, as long as the doctor interprets the information and acts on it.',
 tip:'If an option defines assessment as testing or grading, it is wrong. Watch for all three verbs: gather, interpret, use.'}
});

Object.assign(GLOSS,{
align:['Alignment','Things configured so that they reinforce and support each other; in teaching, outside forces, curriculum and classroom practice, including assessment, pull in the same direction (McMillan, 2017, p. 4).'],
tbook:['Textbook chapter','A chapter that explains a field for students, with cases and summaries of research, but no study of its own.'],
anec:['Anecdote','A personal story that illustrates a point but is not systematic evidence.'],
metac:['Metacognition','Thinking about your own thinking: knowing and monitoring how you learn.'],
disp:['Disposition','A habitual tendency to act in a certain way, such as perseverance or responsibility (our gloss).'],
ibank:['Item bank','A large store of ready-made test questions that teachers can select from.'],
adapt:['Adaptive test','A test that adjusts the difficulty of the next question to the student\'s level, based on earlier answers.'],
scaff:['Scaffolding','Temporary support that helps a learner do a task she cannot yet do alone, removed as she improves.'],
transf:['Transfer','Using what you learned in a new situation.'],
seff:['Self-efficacy','A student\'s belief that she can succeed at a specific task.'],
infb:['Informative feedback','Specific, meaningful information about performance that shows a student what to do next.'],
objs:['Objectively scored assessment','A test with one right answer that anyone would score the same way, such as multiple choice.'],
iattr:['Internal attribution','Explaining a result by something inside yourself, such as effort, rather than luck or the teacher.'],
lstd:['Learning standards','Commonly accepted statements of what students should know and be able to do.'],
hst:['High-stakes test','A test with important consequences, for example for graduation, school accreditation or teacher evaluation.'],
nclb:['NCLB','No Child Left Behind Act (US, 2002): annual testing and adequate yearly progress targets.'],
ayp:['Adequate yearly progress (AYP)','NCLB\'s requirement that the percentage of proficient students rise every year.'],
essa:['ESSA','Every Student Succeeds Act (US, 2015): gave states more flexibility in testing and standards.'],
ttt:['Teaching to the test','Narrowing teaching to what, and how, a high-stakes test measures.'],
dlit:['Data literacy','Using many sources of data (tests, attendance, behaviour, climate, family) and technical measurement ideas such as reliability and validity.'],
alit:['Assessment literacy','What teachers need to know about assessment itself; narrower than data literacy.'],
relia:['Reliability','Whether a measure gives consistent results (our definition; the chapter only names it).'],
valid:['Validity','Whether a measure measures what it claims and supports the conclusions drawn (our definition; the chapter only names it).'],
doyle:['Doyle\'s five features','Multidimensionality, simultaneity, immediacy, unpredictability and history (Doyle, 1986).'],
casmt:['Classroom assessment','Gathering, interpreting and using evidence of student learning to support teacher decision making (McMillan, 2017, p. 14).'],
umbr:['Umbrella concept','A term that covers many techniques, strategies and uses; for assessment, much more than testing.']
});

/* ================= THEME 7 · READINGS 2 AND 3 · shared column game ================= */
function COLSEQ(id,outId,C){const R=C.R,K=C.cols.length,w=(612-8*(K-1))/K;
 SEQ(id,outId,{title:C.title,hook:C.hook,unit:C.unit||'Case',cue:C.cue,
  draw(S){let s='';C.cols.forEach((c,i)=>{const x=14+i*(w+8),it=R.filter(r=>r.pick===c[0]&&DONE(S,r.k));
    s+=ZB(S,c[0],x,54,w,150,it.length>0,c[3],c[4])+TB(x+w/2,76,c[1],c[3],K>3?11.5:13)+TX(x+w/2,93,c[2],`${mid} class="t-s" font-size="${K>3?9.8:10.5}"`)+(()=>{const fs=K>3?10:11,cap=Math.floor((w-14)/(fs*0.56));let y=116,o='';it.slice(-4).forEach(r=>{const t='✓ '+r.lab;let L=[t];if(t.length>cap){const m=t.lastIndexOf(' ',cap);L=[t.slice(0,m),t.slice(m+1)]}L.forEach(l=>{o+=TB(x+w/2,y,l,'#2f3542',fs,600);y+=fs+3});y+=5});return o})()+'</g>'});
   const b=C.band?C.band(S):null;if(b)s+=BX(14,214,612,34,b[2]?'#f6eedd':'#fbf8f1',b[2]?'#c9a96e':'#e8e1d3',1.3,10)+TB(320,236,b[2]?b[1]:b[0],b[2]?'#a8854a':'#9aa3ad',11.5);
   return s},
  rounds:R,end:C.end,endOut:C.endOut,extras:[],top:262})}

/* ---------- R2 step 1 · three components ---------- */
COLSEQ('faScene','faOut',{title:'Is this formative assessment? What is missing?',hook:'Hook: evidence + feedback + a change',unit:'Moment',cue:'Tap the component that is missing',
 cols:[['ev','🔍 Evidence','of understanding','#34466b','#e3ecf7'],['fb','💬 Feedback','its nature matters','#a8854a','#f6eedd'],['ch','🔁 A change','in teaching or learning','#2f8a57','#e2f1e6']],
 R:[{k:'a',ic:'📥',lab:'guesses from "bored" faces',c:['Ms Ito gives feedback and changes tomorrow\'s plan based on who "looks','bored", without checking anyone\'s understanding. (our example)'],pick:'ev',say:`Without <b>evidence</b> of understanding, the feedback and the change rest on guesswork.`},
 {k:'b',ic:'🙊',lab:'errors seen, nothing said',c:['Mr Silva sees that half the class confuses area and perimeter and re-plans','tomorrow, but never tells students what they got wrong. (our example)'],pick:'fb',say:`He has evidence, but students get no <b>feedback</b>, so they cannot correct their errors.`},
 {k:'c',ic:'➡️',lab:'feedback, same plan',c:['Ms Haddad tells students exactly what went wrong, then carries','on with tomorrow\'s plan exactly as written. (our example)'],pick:'ch',say:`Evidence and feedback, but no <b>instructional corrective</b> and no new learning tactic: the change is missing.`},
 {k:'d',ic:'📄',lab:'comments, then move on',c:['A test is marked with detailed comments on each error; then the next unit','starts as planned, with no chance to revise. (our example)'],pick:'ch',say:`Evidence and feedback, but nothing <b>changes</b> in teaching or learning.`},
 {k:'e',ic:'🔄',c:['Which list gives the four reasons why students learn more','from formative assessment (p. 2)?'],q:'Choose the four reasons',o:[['Frequent, immediate, specific,','constructivist'],['Formal, standardised,','reliable, comparable'],['Graded, public,','competitive, final']],say:`Frequent and ongoing, immediate, specific rather than global, and consistent with constructivist theories of learning and motivation.`}],
 band:S=>['The formative cycle: ?','The cycle (Figure 1): assessment → feedback → correctives → engagement, motivation at the centre',DONE(S,'e')],
 end:['Formative assessment needs all three: evidence,','feedback, and a change in teaching or learning.'],
 endOut:`<b>🏁 The definition in action:</b> if any of the three components is missing, it is not formative assessment in the full sense. The same test can be summative or formative; what decides it is what happens next.`});

/* ---------- R2 step 2 · low or high ---------- */
COLSEQ('lhScene','lhOut',{title:'Low-level or high-level formative assessment?',hook:'Hook: Table 1, a dimmer not a switch',unit:'Practice',cue:'Tap the column this practice belongs to',
 cols:[['lo','🔅 Low-level','rudimentary, partly missing','#6b7280','#f1f2f4'],['hi','🔆 High-level','fully integrated','#2f8a57','#e2f1e6']],
 R:[{k:'a',ic:'📋',lab:'formal test after the unit',c:['A planned, standardised test after the unit; the teacher','scores it alone. (our example)'],pick:'lo',say:`Mostly formal, planned, after instruction, by the teacher: the <b>low-level</b> column of Table 1.`},
 {k:'b',ic:'🗣️',lab:'spontaneous check in class',c:['Mid-lesson, the teacher asks two quick questions, hears a','misconception and re-explains on the spot. (our example)'],pick:'hi',say:`Informal, "at the moment", during instruction, flexible adjustment: <b>high-level</b>.`},
 {k:'c',ic:'🪞',lab:'students self-evaluate',c:['Students rate their draft against the rubric before the teacher','looks at it. (our example)'],pick:'hi',say:`Students as participants and self-evaluation as integral: <b>high-level</b>.`},
 {k:'d',ic:'🍀',lab:'"lucky" or "teacher helped"',c:['Students explain a good mark with "I was lucky" or "the teacher','made it easy". (our example)'],pick:'lo',say:`External attributions (teacher, luck) belong to the <b>low-level</b> column; high-level aims at internal, unstable causes such as moderate effort.`},
 {k:'e',ic:'⏱️',c:['A teacher gives her top students delayed feedback, and her','weakest students immediate, specific feedback.'],q:'What does Table 1 say about this?',o:[['It matches high-level','formative assessment'],['It is low-level: all students','need immediate feedback'],['Feedback timing is not','part of Table 1']],say:`Table 1: mostly immediate and specific for low achievers, delayed for high achievers (pp. 2–3). That is the surprising row.`},
 {k:'f',ic:'🤝',c:['A teacher uses every high-level practice, but students fear','being laughed at when they make mistakes.'],q:'Why may it still not work well?',o:[['A supportive, trusting','climate is missing'],['There are too few','formal tests'],['Feedback is too','specific']],say:`High-level formative assessment has the most positive effect when the classroom climate is supportive and trusting (p. 2).`}],
 end:['High-level: varied, informal, during instruction, students','involved, self-evaluation, effort attributions, trust.'],
 endOut:`<b>🏁 Table 1 in one line:</b> the more characteristics are built in, the higher the level, and the bigger the effect, in a trusting climate. Remember the feedback row: delayed for high achievers.`});

/* ---------- R2 step 3 · mastery or performance ---------- */
COLSEQ('mgScene','mgOut',{title:'Which goal does this teacher move push students towards?',hook:'Hook: feedback tells students what "doing well" means',unit:'Move',cue:'Tap the goal this move promotes',
 cols:[['ma','🌱 Mastery goal','learn, improve, master','#2f8a57','#e2f1e6'],['pe','🏆 Performance goal','compare ability (ego)','#c0392b','#fbecea']],
 R:[{k:'a',ic:'📢',lab:'scores read aloud',c:['The teacher reads all test scores aloud, from highest to','lowest. (our example)'],pick:'pe',say:`Public evaluation and comparison promote <b>performance goals</b> (p. 3).`},
 {k:'b',ic:'📈',lab:'progress since last time',c:['The teacher writes: "You solved 3 more problem types than','last week." (our example)'],pick:'ma',say:`Evaluating progress towards individual goals promotes <b>mastery goals</b> (Ames, 1992).`},
 {k:'c',ic:'🧠',lab:'"you\'re a natural"',c:['The teacher explains a top mark with "you are just naturally','good at maths". (our example)'],pick:'pe',say:`Explaining performance by individual ability promotes <b>performance goals</b>.`},
 {k:'d',ic:'🔁',lab:'mistakes = chance to improve',c:['Students may redo an assignment after feedback; mistakes are','discussed as part of learning. (our example)'],pick:'ma',say:`Chances to improve and treating mistakes as part of learning promote <b>mastery goals</b>.`},
 {k:'e',ic:'🥇',lab:'prize for the top scorer',c:['A prize goes to the student who beats everyone else on the','weekly quiz. (our example)'],pick:'pe',say:`Rewarding those who outperform others promotes <b>performance goals</b>.`},
 {k:'f',ic:'🔬',c:['Which pattern does the article report for mastery-oriented','students (p. 3)?'],q:'Choose the reported pattern',o:[['Deeper strategies and more','persistence on hard tasks'],['More procrastination and','superficial strategies'],['Higher anxiety about how','others judge them']],say:`Mastery: deeper strategies, linking to prior knowledge, persistence (Anderman et al., 2002; Meece et al., 2006). The other two describe performance-oriented students. The article reports these as associations, without study designs.`}],
 end:['Private, progress-based feedback → mastery goals;','public, comparative, ability-based → performance goals.'],
 endOut:`<b>🏁 The engine:</b> feedback shapes the goals students adopt, and goals go with how deeply they learn. Formative assessment is built to promote mastery goals.`});

/* ---------- R2 step 4 · feedback that helps or backfires ---------- */
COLSEQ('fbScene','fbOut',{title:'Does this feedback build motivation, or risk backfiring?',hook:'Hook: what the student hears is what counts',unit:'Response',cue:'Tap: builds motivation, or risks backfiring',
 cols:[['ok','✅ Builds motivation','targets, progress, effort','#2f8a57','#e2f1e6'],['risk','⚠ Risks backfiring','comparison, low-ability cues','#c0392b','#fbecea']],
 R:[{k:'a',ic:'📝',lab:'specific comment on essay',c:['"Your examples are strong; now find one more unusual example','for the second argument." (our example)'],pick:'ok',say:`A task-specific comment keeps attention on the work (Butler &amp; Nisan, 1986).`},
 {k:'b',ic:'😔',lab:'pity after failure',c:['After a failed test: "Oh, I\'m so sorry, don\'t worry, maths','just isn\'t for everyone." (our example)'],pick:'risk',say:`Pity after failure can signal low ability (Graham, 1990).`},
 {k:'c',ic:'🙋',lab:'unasked help',c:['The teacher takes over a student\'s calculation before he asked','for any help. (our example)'],pick:'risk',say:`Unsolicited help can signal "she thinks I can\'t do it" (Graham, 1990).`},
 {k:'d',ic:'💪',lab:'credit to extra effort',c:['"Your extra practice with the new strategy paid off: look at','question 4." (our example)'],pick:'ok',say:`Attributing success to effort, which the student controls (practice 3).`},
 {k:'e',ic:'📊',lab:'"below class average"',c:['"You scored below the class average again." (our example)'],pick:'risk',say:`Normative feedback compares students: it promotes performance goals and can lower expectations of success (p. 4).`},
 {k:'f',ic:'🔬',c:['Butler (1987): what happened when high- and low-achieving','students got grades and praise on their written work?'],q:'Choose what was reported',o:[['Ego-involved orientation','increased in both groups'],['Interest rose in high','achievers only'],['Praise cancelled the','effect of grades']],say:`Both groups showed more ego-involved (performance) orientation, contributing to extrinsic motivation; task-specific comments raised interest more than grades or praise (Butler &amp; Nisan, 1986).`},
 {k:'g',ic:'⭐',c:['A student gets the easiest question right and the teacher','praises her warmly in front of the class.'],q:'What might the student conclude?',o:[['"She thinks I\'m not','very capable"'],['"I am clearly','the best"'],['Nothing: praise','is always neutral']],say:`Praise for success on an easy task is one of Graham's (1990) three low-ability cues.`}],
 end:['Specific progress feedback and effort attributions build','motivation; comparison and low-ability cues backfire.'],
 endOut:`<b>🏁 Practices 2 and 3:</b> comment on the task and on progress, credit effort, and watch the hidden messages: pity, easy praise and unsolicited help.`});

/* ---------- R2 step 5 · the chain ---------- */
COLSEQ('chScene','chOut',{title:'Which practice is this? Build the chain',hook:'Hook: target → feedback → effort → self-assess → goal',unit:'Moment',cue:'Tap the practice this moment belongs to',
 cols:[['p1','🎯 1 Targets','clear, with examples','#34466b','#e3ecf7'],['p2','💬 2 Feedback','on progress','#a8854a','#f6eedd'],['p3','💪 3 Effort','attributions','#6d5a9e','#efeaf7'],['p4','🪞 4 Self-','assessment','#2f8a57','#e2f1e6'],['p5','🏁 5 Goals','attainable','#c0392b','#fbecea']],
 R:[{k:'a',ic:'📑',lab:'weak + strong examples',c:['Before writing, students compare a weak and a stellar','paragraph and list what makes the difference.'],pick:'p1',say:`<b>Practice 1:</b> clear targets, with examples of weak and stellar work (Sadler, 1989).`},
 {k:'b',ic:'🚶',lab:'quick-and-quiet',c:['Walking around, the teacher whispers a clue about the missing','borrowing step to one student.'],pick:'p2',say:`<b>Practice 2:</b> quick-and-quiet feedback on one aspect of the work (pp. 3–4).`},
 {k:'c',ic:'🧩',lab:'credit to extra effort',c:['"Your extra effort with the diagram strategy is what made the','difference." (our example)'],pick:'p3',say:`<b>Practice 3:</b> linking success to the student's effort and strategy.`},
 {k:'d',ic:'❓',lab:'compare with the rubric',c:['"How does your work compare with the rubric, and which strategy','worked best?" (prompt after McTighe &amp; O\'Connor, 2005)'],pick:'p4',say:`<b>Practice 4:</b> a self-assessment prompt: judge the work, find the gap, act.`},
 {k:'e',ic:'✍️',lab:'topic sentence + 3 details',c:['A student sets: "Next paragraph: a clear topic sentence and three','supporting details." (our example)'],pick:'p5',say:`<b>Practice 5:</b> an attainable goal tied to a specific standard (Schunk &amp; Swartz, 1993).`},
 {k:'f',ic:'📈',c:['Why do goals tied to specific standards raise self-efficacy','(Schunk &amp; Swartz, 1993)?'],q:'Choose the reason',o:[['Students can observe their','progress towards them'],['They are easier, so','students always succeed'],['They let students compare','themselves with others']],say:`Self-efficacy grows as students observe their progress towards the goal; progress signals a rising skill level.`}],
 end:['Targets → progress feedback → effort → self-assessment →','attainable goals: mastery goals and self-efficacy.'],
 endOut:`<b>🏁 The authors' chain:</b> formative assessment, especially feedback and instructional correctives, can powerfully support motivation and achievement (p. 5).`});

/* ---------- R3 step 1 · two gaps ---------- */
COLSEQ('gpScene','gpOut',{title:'Which gap does this point to?',hook:'Hook: two gaps, one framework',unit:'Card',cue:'Tap the gap this card belongs to',
 cols:[['g1','🧩 Gap 1','theory covers only assessment for learning','#34466b','#e3ecf7'],['g2','🎓 Gap 2','SRL is rarely taught','#a8854a','#f6eedd']],
 R:[{k:'a',ic:'📒',lab:'grading not described',c:['Teachers turn many pieces of evidence into one grade, and AfL','theory cannot describe that shift.'],pick:'g1',say:`<b>Gap 1:</b> AfL leaves out summative purposes such as grading and reporting (p. 374).`},
 {k:'b',ic:'🧑‍🏫',lab:'generic strategy knowledge',c:['Future teachers know strategies only in general terms and cannot','say why they work (Lawson et al., 2018).'],pick:'g2',say:`<b>Gap 2:</b> SRL is rarely taught; teachers\' strategy knowledge is generic (pp. 374–375).`},
 {k:'c',ic:'📉',lab:'faulty strategies persist',c:['Without explicit teaching, students keep using partial and','sometimes faulty strategies as they get older.'],pick:'g2',say:`<b>Gap 2:</b> students do not naturally develop better strategies (p. 374).`},
 {k:'d',ic:'⚖️',lab:'AfL effects vary',c:['Reviews agree that AfL helps a bit, but disagree on how much,','and effects vary a lot.'],pick:'g1',say:`<b>Gap 1:</b> the evidence for AfL alone is mixed, which calls for a more nuanced view.`},
 {k:'e',ic:'✔️',c:['Fyfe and Rittle-Johnson (2016) gave immediate right-or-wrong','feedback. Predict the result.'],q:'What did they find?',o:[['Hurt students with prior','knowledge, helped novices'],['Helped everyone','equally'],['Hurt novices, helped','students with prior knowledge']],say:`Negative effects for students with prior knowledge, positive for those without (p. 374): the same feedback can help one student and hurt another.`},
 {k:'f',ic:'👥',c:['Könings et al. (2019) scaffolded peer assessment. Predict','the result.'],q:'What did they find?',o:[['Better accuracy during learning,','slightly worse test performance'],['Better judging and','better test scores'],['No effect on','anything']],say:`Positive effect on accuracy during learning, small negative effect on test tasks; peer assessment may inhibit learning when introduced too early (p. 374).`}],
 end:['Gap 1: only assessment for learning. Gap 2: SRL rarely','taught. CA:SRL covers all purposes and builds in SRL.'],
 endOut:`<b>🏁 Why CA:SRL:</b> a framework that includes grades and summative purposes, and that teaches SRL through the way assessment is designed.`});

/* ---------- R3 step 2 · phases and social self ---------- */
COLSEQ('zrScene','zrOut',{title:'Which SRL phase is this?',hook:'Hook: plan, do and watch, judge and react',unit:'Moment',cue:'Tap the phase this belongs to',
 cols:[['fo','🧭 Forethought','task analysis, beliefs','#34466b','#e3ecf7'],['pf','⚙️ Performance','self-control, self-observation','#a8854a','#f6eedd'],['sr','🪞 Self-reflection','self-judgment, self-reaction','#2f8a57','#e2f1e6']],
 R:[{k:'a',ic:'🗺️',lab:'plans: outline first',c:['Before the essay: "Three sources, outline first; I think I can','do this." (our example)'],pick:'fo',say:`<b>Forethought:</b> goal setting, strategic planning and self-efficacy.`},
 {k:'b',ic:'📊',lab:'graphs quiz scores',c:['While studying, a student writes down each practice-quiz score','in a graph. (our example)'],pick:'pf',say:`<b>Performance:</b> self-recording, deliberate systematic tracking (Zimmerman, 2008).`},
 {k:'c',ic:'💭',lab:'"weak: skipped outline"',c:['After the mark: "The structure was weak because I skipped the','outline." (our example)'],pick:'sr',say:`<b>Self-reflection:</b> a causal attribution (internal, controllable).`},
 {k:'d',ic:'📵',lab:'phone in another room',c:['While writing, she puts her phone in another room to keep','focused. (our example)'],pick:'pf',say:`<b>Performance:</b> self-control, here structuring the environment and focusing attention.`},
 {k:'e',ic:'😤',lab:'refuses to change',c:['After a poor grade, a student refuses to try a new strategy.','(our example)'],pick:'sr',say:`<b>Self-reflection:</b> a defensive self-reaction.`},
 {k:'f',ic:'👩‍🏫',c:['A teacher prompts: "What will you check first?" The student','keeps her own goal; the teacher has hers.'],q:'Which kind of regulation?',o:[['Co-regulation','(goals may differ)'],['Socially shared','regulation'],['Pure self-','regulation']],say:`Co-regulation: others, such as teachers, influence a learner\'s SRL; their goals are not necessarily the same (p. 378).`},
 {k:'g',ic:'🧑‍🤝‍🧑',c:['A group plans together, monitors the group\'s progress and','reflects on the group\'s result for one shared goal.'],q:'Which kind of regulation?',o:[['Socially shared','regulation'],['Co-regulation'],['Self-recording']],say:`Socially shared regulation: a group regulates together towards the same goal (pp. 377–378). The authors call these constructs nascent.`}],
 end:['Zimmerman\'s three phases, with a "self" that includes','teachers (co-regulation) and groups (shared regulation).'],
 endOut:`<b>🏁 The backbone:</b> a social-cognitive, cyclical model, chosen because classrooms are social and assessment repeats.`});

/* ---------- R3 step 3 · four stages ---------- */
COLSEQ('stScene','stOut',{title:'Which CA:SRL stage is this?',hook:'Hook: Figure 2, four stages in one cycle',unit:'Event',cue:'Tap the stage where this happens',
 cols:[['s1','1 Pre-assess','forethought','#34466b','#e3ecf7'],['s2','2 Learn, do, assess','performance','#a8854a','#f6eedd'],['s3','3 Formal','performance, alone','#6d5a9e','#efeaf7'],['s4','4 Summarise','self-reflection','#2f8a57','#e2f1e6']],
 R:[{k:'a',ic:'🧪',lab:'checks prior knowledge',c:['Before the unit, a short task shows what students already know','and which misconceptions they hold. (our example)'],pick:'s1',say:`<b>Stage 1:</b> pre-assessment narrows the domain and sets the pace (p. 380).`},
 {k:'b',ic:'✔️',lab:'checklist while practising',c:['During practice, students tick a checklist of steps and the','teacher circulates with prompts. (our example)'],pick:'s2',say:`<b>Stage 2:</b> frequent, informal checkpoints; self-observation with tools such as checklists (p. 383).`},
 {k:'c',ic:'📝',lab:'unit test, no notes',c:['At the end of the unit, a complex task across several objectives,','done alone, scored with a rubric. (our example)'],pick:'s3',say:`<b>Stage 3:</b> formal assessment at closure, without scaffolds (p. 384).`},
 {k:'d',ic:'📒',lab:'grade + reflection talk',c:['The teacher combines all evidence into a grade and talks with','each student about the result. (our example)'],pick:'s4',say:`<b>Stage 4:</b> summarise and evaluate, with interactive reflection for fairness (p. 385).`},
 {k:'e',ic:'🎯',lab:'students set goals',c:['Students look at the coming topic, set a goal and choose a','strategy. (our example)'],pick:'s1',say:`<b>Stage 1:</b> a good pre-assessment ignites forethought in students.`},
 {k:'f',ic:'🔁',lab:'re-teach, re-check',c:['With unfamiliar content, the teacher teaches, checks and re-','teaches several times. (our example)'],pick:'s2',say:`<b>Stage 2:</b> many iterations, more for unfamiliar content (p. 383).`},
 {k:'g',ic:'🚲',c:['Training wheels and an adult running beside the child, then','one ride alone. Which two stages is this?'],q:'Choose the pair',o:[['Stage 2, then','Stage 3'],['Stage 1, then','Stage 2'],['Stage 3, then','Stage 4']],say:`The authors' bike image (pp. 384–385): scaffolded tries in Stage 2, performance without support in Stage 3.`}],
 end:['1 pre-assessment, 2 informal cycles, 3 formal assessment,','4 summary and reflection; then a new Stage 1.'],
 endOut:`<b>🏁 Figure 2 complete:</b> each stage matches an SRL phase, and teacher and student are active in all four.`});

/* ---------- R3 step 4 · calibration ---------- */
COLSEQ('caScene','caOut',{title:'Is she calibrated? (invented students)',hook:'Hook: "how sure I am" versus "how well I did"',unit:'Student',cue:'Tap: overconfident, well calibrated, or underconfident',
 cols:[['ov','📈 Overconfident','sure, but scores low','#c0392b','#fbecea'],['wc','🎯 Well calibrated','confidence ≈ score','#2f8a57','#e2f1e6'],['un','📉 Underconfident','unsure, but scores high','#34466b','#e3ecf7']],
 R:[{k:'a',ic:'👩',lab:'Amira: 90% sure, 50%',c:['Amira predicts 90% before the task; she scores 50%.'],pick:'ov',say:`<b>Overconfident:</b> confidence far above performance; she may stop using the strategies she needs.`},
 {k:'b',ic:'👦',lab:'Leo: 40% sure, 85%',c:['Leo predicts 40%; he scores 85%.'],pick:'un',say:`<b>Underconfident:</b> confidence far below performance.`},
 {k:'c',ic:'👧',lab:'Sofia: 70% sure, 72%',c:['Sofia predicts 70%; she scores 72%.'],pick:'wc',say:`<b>Well calibrated:</b> confidence matches performance; such students are more likely to reach their goals.`},
 {k:'d',ic:'🧑',lab:'Daniel: 95% sure, 60%',c:['After the final test, Daniel says he is 95% sure; he scores 60%.'],pick:'ov',say:`<b>Overconfident,</b> shown by a postdiction judgment (Stage 4). Poorly calibrated students tend to be overconfident (p. 381).`},
 {k:'e',ic:'⬆️',c:['A student thinks: "I don\'t understand this example yet."'],q:'Monitoring or control?',o:[['Monitoring: information','goes up to the meta-level'],['Control: directions go','down to the object-level']],say:`Monitoring tells the meta-level the state of knowledge (Nelson &amp; Narens; p. 382).`},
 {k:'f',ic:'⬇️',c:['The same student decides: "I\'ll reread the worked example','and draw a diagram."'],q:'Monitoring or control?',o:[['Control: directions go','down to the object-level'],['Monitoring: information','goes up to the meta-level']],say:`Control tells the object-level what to do; both run at the same time and are goal-driven.`}],
 end:['Calibration = confidence matching performance; monitoring','goes up, control goes down.'],
 endOut:`<b>🏁 Metacognition in the cycle:</b> prediction judgments in Stage 1, postdiction in Stage 4, monitoring and control throughout Stage 2.`});

/* ---------- R3 step 5 · glue ---------- */
COLSEQ('glScene','glOut',{title:'Which glue process is this?',hook:'Hook: the arrows are as important as the boxes',unit:'Moment',cue:'Tap: inference, feedback, or use',
 cols:[['in','🔎 Inference','one performance → general skill','#34466b','#e3ecf7'],['fe','💬 Feedback','teacher, peers, self','#a8854a','#f6eedd'],['us','🔧 Use','adjustments actually happen','#2f8a57','#e2f1e6']],
 R:[{k:'a',ic:'🥽',lab:'goggles: knows the rule?',c:['The teacher wonders whether a student wore goggles because she','knew the rule, or copied a classmate.'],pick:'in',say:`<b>Inference:</b> from today\'s performance to what she generally does (p. 387).`},
 {k:'b',ic:'👥',lab:'peers comment on drafts',c:['Students swap drafts and write two suggestions for each other.','(our example)'],pick:'fe',say:`<b>Feedback</b> comes from peers too, not only from the teacher (p. 388).`},
 {k:'c',ic:'🔄',lab:'regroups for re-teaching',c:['After the checkpoint, the teacher regroups students and re-','teaches fractions to one group. (our example)'],pick:'us',say:`<b>Use:</b> an informed adjustment actually happens.`},
 {k:'d',ic:'❔',lab:'confusing item?',c:['A student gets a multiple-choice item wrong: did she not know,','or was the question confusing?'],pick:'in',say:`<b>Inference:</b> every performance must be interpreted before feedback can follow.`},
 {k:'e',ic:'👨‍👩‍👧',lab:'parents respond to grade',c:['After the report card, the student and her parents plan extra','reading at home. (our example)'],pick:'us',say:`<b>Use:</b> responses to grades at Stage 4 are learning actions too, which is part of the authors\' case.`},
 {k:'f',ic:'🔬',c:['Heritage et al. (2009) studied teachers working with assessment','evidence.'],q:'What did they find?',o:[['Teachers interpret evidence better','than they turn it into actions'],['Teachers act well but','misread evidence'],['Teachers ignore','evidence entirely']],say:`Teachers may interpret evidence but are not similarly able to generate instructional actions in response (p. 388).`},
 {k:'g',ic:'🧠',c:['Students remember more after a quiz, even though the teacher','did nothing with the results.'],q:'Which idea explains this?',o:[['The testing effect','(Roediger &amp; Karpicke, 2006)'],['Instructional','sensitivity'],['Socially shared','regulation']],say:`The testing effect: students learn from being assessed itself, even without teacher action (p. 388).`}],
 end:['Inference, interactive feedback and use connect all four','stages, and Stage 4 back to Stage 1.'],
 endOut:`<b>🏁 The glue:</b> inference decides the feedback, feedback is interactive, and use is the weak point in practice (Heritage et al., 2009).`});

/* ---------- R3 step 6 · false dichotomy ---------- */
COLSEQ('fdScene','fdOut',{title:'The authors\' claim, an overstatement, or a limit?',hook:'Hook: state the claim strongly, but as a claim',unit:'Statement',cue:'Tap: claim, overstatement, or limit',
 cols:[['cl','📣 Authors\' claim','what they argue','#34466b','#e3ecf7'],['ov','🚫 Overstatement','goes beyond the article','#c0392b','#fbecea'],['li','🧱 Limit','what is still open','#a8854a','#f6eedd']],
 R:[{k:'a',ic:'🧠',lab:'same processes for grades',c:['Students process graded work with the same mental processes','as low-stakes tasks.'],pick:'cl',say:`<b>The authors\' claim</b> (p. 389): the basis of the false dichotomy.`},
 {k:'b',ic:'🧪',lab:'"proven in classrooms"',c:['CA:SRL has been shown to improve achievement in classrooms.'],pick:'ov',say:`<b>Overstatement:</b> it is a proposal with no empirical test yet.`},
 {k:'c',ic:'🌱',lab:'nascent constructs',c:['Co-regulation and shared regulation are still nascent, with','scarce research.'],pick:'li',say:`<b>A limit</b> the authors name themselves (p. 377).`},
 {k:'d',ic:'🗑️',lab:'"abolish summative"',c:['Summative assessment should be replaced by formative','assessment.'],pick:'ov',say:`<b>Overstatement,</b> in fact the opposite of their position: the split is false, and grades are part of the cycle.`},
 {k:'e',ic:'💬',lab:'communication decides',c:['Whether reflection focuses on improvement depends on how results','are communicated and used.'],pick:'cl',say:`<b>The authors\' claim</b> (p. 389).`},
 {k:'f',ic:'❓',lab:'little evidence for some steps',c:['There are no studies yet on instructional sensitivity in','classroom assessment.'],pick:'li',say:`<b>A limit</b> (p. 382).`},
 {k:'g',ic:'🌍',c:['Why does including formal assessment strengthen the framework?'],q:'Choose the reason',o:[['Ecological validity: it fits','real classrooms with grades'],['It makes the framework','easier to test'],['It removes the need','for feedback']],say:`By including formal assessment, CA:SRL gains ecological validity and must face the formative–summative tension (p. 390).`}],
 end:['Formative versus summative is a false dichotomy; the','framework is a proposal awaiting tests.'],
 endOut:`<b>🏁 The verdict:</b> terms coined by Scriven (1967) are misnomers; design balanced systems that narrow the gap between learning and evaluation.`});

Object.assign(TT,{
'r-cm-1':{fit:'The theme asks how classroom assessment can improve learning and motivation. This step defines the kind of assessment that does it: formative assessment.',key:'Formative assessment = <b>evidence</b> + <b>feedback</b> + a <b>change</b> in teaching or learning, mostly during instruction (after Popham, 2008).',think:'A thermostat, not a thermometer: it reads the temperature and then changes the heating.',tip:'If an option defines formative assessment as "collecting information", it misses the change.'},
'r-cm-2':{fit:'The theme asks how assessment can improve learning. This step shows that formative assessment comes in degrees, and when it works best.',key:'Table 1: <b>high-level</b> = varied, informal, during instruction, students involved, self-evaluation, intrinsic motivation, effort attributions; best in a <b>trusting climate</b>.',think:'A dimmer switch: the more characteristics you add, the brighter the light.',tip:'The trap row: delayed feedback for high achievers, immediate for low achievers.'},
'r-cm-3':{fit:'The theme asks how assessment affects motivation. This step gives the mechanism: feedback shapes goals.',key:'Comparison and public, ability-based evaluation → <b>performance goals</b>; private, progress-based feedback → <b>mastery goals</b>.',think:'A scoreboard makes players watch each other; a coach\'s notebook makes them watch their own game.',tip:'Performance = ego-involved = comparison. Outcome findings are reported as associations, not as causes.'},
'r-cm-4':{fit:'The theme asks what teachers can do. This step gives the first three practices and the studies behind them.',key:'Clear targets, <b>task-specific progress feedback</b> (Butler), and <b>effort attributions</b>; pity, easy praise and unsolicited help signal low ability (Graham).',think:'Kindness can backfire: the message the student hears may be "she thinks I can\'t do it".',tip:'Grades and praise raised ego orientation (Butler, 1987); comments raised interest (Butler &amp; Nisan, 1986).'},
'r-cm-5':{fit:'The theme asks how students become partners in assessment. This step hands them the last two practices.',key:'<b>Self-assessment</b>: judge, find the gap, act. <b>Attainable goals</b> tied to specific standards build <b>self-efficacy</b> (Schunk &amp; Swartz, 1993).',think:'Being your own coach, with a goal small enough to see yourself reach it.',tip:'Know the chain in order: targets → feedback → effort → self-assessment → goals.'},
'r-cb-1':{fit:'The theme asks how assessment and learning fit together. This step explains why a new framework was needed.',key:'Gap 1: theory covered only <b>assessment for learning</b>, not grades. Gap 2: <b>SRL is rarely taught</b>. Effects depend on learner and timing (Fyfe; Könings).',think:'A map of a city that leaves out the main road: it works until you need to drive on it.',tip:'Remember the direction of both nuance studies; and that the article reports no new data.'},
'r-cb-2':{fit:'The theme links assessment to self-regulation. This step gives the SRL model underneath, with a social self.',key:'Zimmerman: <b>forethought, performance, self-reflection</b>. <b>Co-regulation</b> = others shape your SRL (goals may differ); <b>shared regulation</b> = a group, one goal.',think:'A cyclist (self), a coach on a bike beside her (co-regulation), a team riding in formation (shared).',tip:'Self-monitoring is mental; self-recording is written or graphed.'},
'r-cb-3':{fit:'The theme asks how all assessment, including grades, supports learning. This step gives the framework\'s four stages.',key:'<b>1</b> pre-assessment (forethought), <b>2</b> informal cycles (performance), <b>3</b> formal assessment (performance, alone), <b>4</b> summary and reflection (self-reflection).',think:'Learning to ride a bike: check, training wheels, solo ride, talk it over.',tip:'Stage 3 is still performance, but without scaffolds; fairness requires an opportunity to learn.'},
'r-cb-4':{fit:'The theme links assessment to self-regulation. This step adds metacognition: knowing how well you know.',key:'<b>Calibration</b> = confidence matching performance; prediction (Stage 1) and postdiction (Stage 4) judgments train it. <b>Monitoring</b> up, <b>control</b> down.',think:'A sat-nav that knows where you are (monitoring) and tells you where to turn (control).',tip:'Poorly calibrated students tend to be overconfident.'},
'r-cb-5':{fit:'The theme asks how assessment changes learning. This step shows what travels between the stages.',key:'<b>Inference</b> (one performance → general skill), <b>interactive feedback</b>, and <b>use</b>; teachers interpret better than they act (Heritage et al., 2009).',think:'The arrows between the boxes are the roads; without them the four towns are isolated.',tip:'Testing effect: being assessed is itself a learning event.'},
'r-cb-6':{fit:'The theme asks whether grades and learning conflict. This step gives the authors\' sharpest answer.',key:'The formative–summative split is a <b>false dichotomy</b>: the same SRL processes work on graded and low-stakes tasks; communication and use decide the effect.',think:'A thermometer reading can scare you or help you dress warmly: it depends on what you do with it.',tip:'They do not want to abolish summative assessment; and the framework is untested.'}
});

Object.assign(GLOSS,{
fass:['Formative assessment','A process in which evidence of learning is gathered and instruction or learning tactics are changed in response to feedback (Cauley & McMillan, 2010, after Popham, 2008).'],
icor:['Instructional correctives','Changes in teaching or learning, by teachers and students, aimed at fixing identified errors or misunderstandings.'],
summ:['Summative assessment','Assessment whose evidence only records current achievement, for example at the end of a unit.'],
cons:['Constructivist theory','The view that learners actively build their own understanding.'],
mast:['Mastery goal','A focus on learning, understanding, improving and mastering new skills.'],
perf:['Performance goal','Also ego-involved goal: a focus on comparing one\'s ability with others.'],
attr:['Attributions','The reasons students give to explain their successes or failures, such as ability, luck or effort.'],
qq:['Quick-and-quiet feedback','Short, spontaneous, individual comments on one aspect of the work, given while the teacher walks around.'],
norm:['Normative feedback','Feedback that compares students with each other.'],
sass:['Self-assessment','Monitoring and evaluating one\'s own thinking to find strategies that improve understanding.'],
afl:['Assessment for learning (AfL)','Information gathering that gives feedback for direct support of learning.'],
casrl:['CA:SRL','Chen and Bonner\'s four-stage, iterative framework linking classroom assessment to self-regulated learning.'],
coreg:['Co-regulation','Others, such as teachers, influence a learner\'s self-regulation; their goals need not be the same.'],
shreg:['Socially shared regulation','A group of learners jointly plans, monitors and reflects towards one common goal.'],
calib:['Calibration','The match between a person\'s confidence judgments and her actual performance (Hacker et al., 2008).'],
isens:['Instructional sensitivity','The extent to which performance on a task reflects the instruction received (Polikoff, 2010).'],
infer:['Inference','The mental step from one observed performance to a broader construct.'],
ecov:['Ecological validity','How well a model or study fits real-life settings, here real classrooms with grades.'],
cnstr:['Construct','The skill, knowledge or trait an assessment is meant to measure.']
});
