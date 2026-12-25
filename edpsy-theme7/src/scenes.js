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
