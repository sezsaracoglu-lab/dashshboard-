/* ================= THEME 7 · READING 1 · THE ROLE OF ASSESSMENT (McMillan, 2017, pp. 1–14) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PICK=S=>S.r&&S.r.pick&&!S.ans&&!S.end;
const ZB=(S,k,x,y,w,h,on,c,f,r=12)=>`<g ${S.z(k)}>`+BX(x,y,w,h,on?f:'#fff',on?c:(PICK(S)?'#34466b':'#c9cfd9'),on?2:1.5,r,(!on&&PICK(S))?'stroke-dasharray="6 4"':'');
const TX=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const TB=(x,y,t,c='#2f3542',sz=11.5,w=700)=>`<text x="${x}" y="${y}" ${mid} font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;

/* ================= ACT: you decide, the classroom reacts, then the concept (Theme 7 v2 games) ================= */
/* ---------- step 1 · Abby or John: plan the unit's assessment ---------- */
ACT('abScene',{title:'Plan the assessment for a fractions unit',hook:'Hook: each assessment does a different job',role:'👩‍🏫 You teach maths with Abby and John. Every choice changes your class.',unit:'Decision',
 meters:[['ins','🔍 Insight into thinking','#34466b'],['mot','🔥 Motivation','#a8854a'],['cmp','📊 Comparable data','#6d5a9e']],start:{ins:40,mot:45,cmp:40},
 R:[{ic:'🍕',c:['You want to see exactly which steps each student gets wrong','when dividing fractions. (our example)'],q:'What do you use?',concept:'Abby\'s view.',o:[
  [['An open task: students solve a real problem and explain each step,','scored with a rubric'],{ins:20,mot:10},['Abby\'s choice: she believes an authentic task with a rubric shows students\' thinking','and keeps them motivated (our note: its scores are harder to compare).'],1],
  [['A standard computerised multiple-choice test'],{cmp:15,ins:-5},['Gives reliable, comparable scores (John\'s view), but shows little of','the reasoning behind a wrong answer.'],0],
  [['Ask the class "any questions?" and move on'],{ins:-10},['You learn almost nothing about individual thinking.'],0]]},
 {ic:'📋',c:['The principal wants scores she can compare across classes, in the','format of the end-of-year state test. (our example)'],q:'What do you use?',concept:'John\'s view.',o:[
  [['The standard computerised test'],{cmp:20},['John\'s choice: reliable data, and practice in the format of the','high-stakes test.'],1],
  [['Your own open project with a home-made rubric'],{ins:10,cmp:-5},['Rich, but not comparable across classes or like the state test.'],0],
  [['Let students mark each other\'s work'],{cmp:-10},['Useful for learning, but not for comparable data.'],0]]},
 {ic:'🤝',c:['Abby and John have to agree on one plan for the unit.'],q:'Which plan do you back?',concept:'John\'s compromise.',o:[
  [['The standard test at the end, AND Abby\'s tasks built into the unit'],{ins:10,mot:10,cmp:10},['John\'s suggestion, and one defensible plan; the chapter leaves the case open.','One test documents learning, Abby\'s ideas guide teaching during the unit.'],1],
  [['Only the computerised test'],{ins:-10,mot:-5},['Comparable, but you lose insight into thinking and some motivation.'],0],
  [['Only Abby\'s open project'],{cmp:-10},['Rich insight, but no comparable data for the school.'],0]]},
 {ic:'🤸',c:['A coach says "good" after almost every routine. Ryann\'s gym was','like this before new coaches arrived (p. 3).'],q:'What should the coach change?',concept:'The family stories.',o:[
  [['Give specific corrections on each routine'],{ins:15,mot:10},['With detailed corrections and suggestions, Ryann\'s team became the best','in the state (p. 3): the kind of assessment can change how much is learned.'],1],
  [['Praise even more enthusiastically'],{mot:-5},['Constant general praise gives no information about what to improve.'],0],
  [['Stop giving feedback altogether'],{ins:-10,mot:-10},['Without feedback, nobody knows what to change.'],0]]}],
 end:['Different assessments do different jobs: Abby\'s open task shows','thinking and motivates, John\'s test gives comparable data.','One test need not do every job, and the kind of assessment can','change how much students learn.']});

/* ---------- step 2 · alignment and the forces ---------- */
SPOT('fxScene',{title:'Alignment check: which part pulls the other way?',hook:'Hook: alignment, Figure 1.1',
 R:[{ic:'🎯',c:['Ms Ruiz plans a unit where students learn to explain their reasoning','in maths. (our example)'],q:'Which part is NOT aligned?',concept:'Alignment.',parts:[
   [['Goal: students explain their','reasoning in maths.'],0,['The goal everything else should serve.']],
   [['Lessons: students talk through','their solutions in pairs.'],0,['Teaching that reinforces the goal.']],
   [['Test: 30 recall items with','one-word answers.'],1,['The test pulls the other way: it cannot show reasoning. Alignment means things are','configured so they reinforce and support each other (p. 4).']],
   [['Feedback: comments on how','clear each explanation is.'],0,['Feedback that supports the goal.']]]},
 {ic:'🌐',c:['A school wants students ready for a connected, information-based world.','(our example)'],q:'Which part ignores that force?',concept:'21st-century knowledge, skills and dispositions.',parts:[
   [['Projects where teams solve a','real problem together.'],0,['Assesses problem solving and collaboration.']],
   [['Every test checks only memorised','facts.'],1,['Assessment must also cover thinking skills and dispositions such as persistence','(McMillan, pp. 4–5).']],
   [['Students reflect on how they','persevered on hard tasks.'],0,['Attends to dispositions.']],
   [['Online research tasks with','sources to judge.'],0,['Fits an information-based world.']]]},
 {ic:'💻',c:['A school buys an adaptive test system. (our example)'],q:'Which choice goes beyond what the chapter supports?',concept:'Technology.',parts:[
   [['Use its item bank for quick','checks.'],0,['Item banks are one of the tools the chapter names (pp. 5–6).']],
   [['Let it pick easier or harder','items after each answer.'],0,['Adaptive testing, named in the chapter.']],
   [['Replace every other kind of','assessment with it.'],1,['One tool cannot do every assessment job (our advice); the chapter lists what technology','offers, not that it should replace all else.']],
   [['Use simulations as new item','types.'],0,['New item types such as simulations (pp. 5–6).']]]}],
 end:['Alignment = goals, teaching and assessment reinforce each other.','Classroom assessment must also fit six outside forces (Figure 1.1).']});

/* ---------- step 3 · learning principles: redesign the unit ---------- */
ACT('prScene',{title:'Redesign a unit with learning theory',hook:'Hook: Table 1.1, principles and their assessment practices',role:'👩‍🏫 You rebuild your ratio unit. Watch three things grow.',unit:'Decision',
 meters:[['lrn','🧠 Learning','#2f8a57'],['eff','💪 Self-efficacy','#a8854a'],['srg','🧭 Self-regulation','#6d5a9e']],start:{lrn:40,eff:40,srg:35},
 R:[{ic:'🧩',c:['The first lesson of the ratio unit is tomorrow.'],q:'How do you start?',concept:'Cognitive theory: build on prior knowledge.',o:[
  [['A short task to find out what students already know about ratios'],{lrn:15},['Learning builds on prior knowledge, so assess it first (Table 1.1).'],1],
  [['Start with chapter 1 straight away'],{lrn:-5},['You may teach what they know already, or skip what they lack.'],0],
  [['Give the final test on day one'],{eff:-10},['Too early, and discouraging; it is not designed to show prior knowledge.'],0]]},
 {ic:'⏳',c:['Some students need more time than others to master ratios.'],q:'What do you do?',concept:'Differentiation.',o:[
  [['Extra time, and a chance to retake the test after revising'],{lrn:10,eff:10},['Differentiation: choice, time and retesting (Table 1.1).'],1],
  [['Same time for everyone, no retakes'],{eff:-10},['Students who need more time are judged before they could master it.'],0],
  [['Quietly give slower students an easier test'],{lrn:-5},['Lowers the standard instead of supporting them to reach it.'],0]]},
 {ic:'📑',c:['Students will write a ratio-problem report next week.'],q:'What do you do first?',concept:'Goal setting.',o:[
  [['Show a weak, a good and an excellent report, and explain the standard'],{lrn:10,srg:10},['Goal setting: share standards and examples before students start (Table 1.1).'],1],
  [['Just say "do your best"'],{srg:-5},['Students do not know what good work looks like.'],0],
  [['Hand out the criteria after grading'],{srg:-10},['Too late to steer the work.'],0]]},
 {ic:'📈',c:['You want students to steer their own learning during the unit.'],q:'What do you add?',concept:'Self-regulation.',o:[
  [['Weekly self-assessment: students chart progress and choose their next step'],{srg:20},['Self-regulation: self-assessment during teaching (Table 1.1).'],1],
  [['You track everyone\'s progress privately'],{srg:-5},['Useful for you, but students do not learn to monitor themselves.'],0],
  [['No tracking until the final test'],{srg:-10,lrn:-5},['No chance to adjust along the way.'],0]]},
 {ic:'💬',c:['A student\'s graphs are finally labelled correctly after extra practice.'],q:'What do you write?',concept:'Self-efficacy.',o:[
  [['"Your extra practice paid off: your graphs are now labelled correctly."'],{eff:20},['Self-efficacy: feedback that links effort to success, individual and specific','(Table 1.1).'],1],
  [['"7 out of 10."'],{eff:-5},['A score alone says nothing about what worked or what to do next.'],0],
  [['"Good."'],{},['Friendly, but not specific, and it does not link effort to success.'],0]]}],
 end:['How students learn decides how to assess: build on prior knowledge,','differentiate, share goals, let students self-assess, and give','feedback that links effort to success. Three practices recur:','assess during teaching, self-assessment, specific feedback.']});

/* ---------- step 4 · standards, high stakes, data ---------- */
JUDGE('hsScene',{title:'Standards, high stakes and data: fact, argument, or wrong?',hook:'Hook: standards, high-stakes tests and data',role:'McMillan, pp. 7–11',q:'What is this statement?',
 cats:[['study','📘 A fact the chapter reports','#2f8a57','#e2f1e6'],['theory','💭 McMillan\'s argument or claim','#6d5a9e','#efeaf7'],['wrong','🚫 Not what the chapter says','#c0392b','#fbecea']],
 R:[{claim:['NCLB (2002) required annual testing and adequate yearly','progress towards "proficient" targets.'],a:'study',concept:'No Child Left Behind.',why:['The chapter describes NCLB\'s annual testing and adequate yearly progress (AYP) (p. 9).']},
 {claim:['ESSA (2015) gave states more flexibility','in testing and standard-setting.'],a:'study',concept:'Every Student Succeeds Act.',why:['ESSA places much less emphasis on a one-size-fits-all federal process (p. 9).']},
 {claim:['Classroom assessment chosen to promote learning','also leads to higher accountability test results.'],a:'theory',concept:'The silver lining.',why:['McMillan\'s claim ("it turns out that...") (p. 10); the chapter gives no study here.']},
 {claim:['ESSA ended high-stakes testing, so teachers','no longer feel pressure.'],a:'wrong',concept:'Not ended.',why:['ESSA eases pressure in one sense but brings new testing demands; high stakes remain (p. 9).']},
 {claim:['Data literacy means using one source: the','state test score.'],a:'wrong',concept:'Data literacy.',why:['Data literacy means using multiple sources of data, and it is broader than assessment','literacy (pp. 10–11).']},
 {claim:['High-stakes tests push teachers towards test prep','and test-like item formats.'],a:'study',concept:'High-stakes testing.',why:['The chapter describes much emphasis on test prep, teaching to the test and using state','test formats in classroom tests (p. 10).']}],
 end:['Standards say what to assess; high stakes push towards test-like assessment.','McMillan\'s claim: assessment that promotes learning also raises test scores.']});

/* ---------- step 5 · a day as Michelle ---------- */
ACT('dyScene',{title:'A day as Michelle: decide in seconds',hook:'Hook: Doyle\'s five features of classrooms',role:'👩‍🏫 You are Michelle, with 21 first graders (pp. 11–13).',unit:'Moment',
 meters:[['eng','🙌 Class engagement','#a8854a'],['inf','🔍 Quality of your information','#34466b']],start:{eng:55,inf:45},
 R:[{ic:'🙋',c:['Sarah struggles with a higher-level question, and the rest of the','group grows restless. (our example)'],q:'What do you do?',concept:'Multidimensionality.',o:[
  [['Give Sarah a quick hint, note her difficulty, and involve the group'],{eng:10,inf:10},['Many students and tasks compete for limited time: waiting for one','student can hurt another\'s motivation (p. 13).'],1],
  [['Wait as long as Sarah needs'],{eng:-15,inf:5},['Fair to Sarah, but the others lose interest.'],0],
  [['Skip Sarah without comment'],{inf:-10},['You lose information about what Sarah does not understand.'],0]]},
 {ic:'👀',c:['You help one reading group while two other groups work, and a','pupil is at the computer. (our example)'],q:'What do you do?',concept:'Simultaneity.',o:[
  [['Scan the room regularly while you help the group'],{eng:10,inf:10},['Many things happen at once, so good teachers monitor several activities','at the same time.'],1],
  [['Focus only on your group'],{eng:-10,inf:-5},['The rest of the class drifts and you do not notice.'],0],
  [['Stop all groups to supervise one at a time'],{eng:-10},['Learning stops for everyone else.'],0]]},
 {ic:'⚡',c:['Answers come one after another, and you have seconds to decide','whether to probe or move on. (our example)'],q:'What helps most?',concept:'Immediacy.',o:[
  [['Clear goals and a quick sign you planned to check understanding'],{inf:15},['The pace is rapid, leaving little time for reflection (p. 14); knowing','in advance what to look for helps (our advice).'],1],
  [['Take every decision slowly'],{eng:-10},['The pace of a classroom does not allow it.'],0],
  [['Never probe; keep moving'],{inf:-10},['Quick, but you miss misunderstandings.'],0]]},
 {ic:'🚒',c:['A fire drill and a pupil feeling sick upset your planned','assessment activity. (our example)'],q:'What do you do?',concept:'Unpredictability.',o:[
  [['Move the activity and use a short check later in the day'],{eng:5,inf:10},['Events take unanticipated turns and distractions are frequent (p. 14);','a flexible plan helps (our advice).'],1],
  [['Cancel the assessment for good'],{inf:-10},['You lose the evidence you needed.'],0],
  [['Rush through it in five minutes'],{inf:-5,eng:-5},['Rushed evidence is poor evidence.'],0]]},
 {ic:'🗓️',c:['It is October. Pupils expect a quiz every Friday and know how you','react to mistakes. (our example)'],q:'Which feature is this?',concept:'History.',o:[
  [['History: routines and expectations are set after a few weeks'],{inf:10},['McMillan asks what expectations for assessment the teacher communicates','in those first weeks (p. 14).'],1],
  [['Immediacy'],{},['Immediacy is about the fast pace of decisions.'],0],
  [['Simultaneity'],{},['Simultaneity is about many things happening at once.'],0]]}],
 end:['A teacher may have as many as 1,000 or even 1,500 interactions a day,','often with incomplete or inaccurate information (p. 13). Doyle\'s five features make','decisions hard: multidimensionality, simultaneity, immediacy,','unpredictability and history. Accurate assessment makes them better.']});

/* ---------- step 6 · before, during, after: one unit ---------- */
ORD('baScene',{title:'Gather, interpret, use: build one unit',hook:'Hook: assessment supports decisions before, during and after',
 R:[{q:'Ms Ruiz teaches adding big numbers. Order her decisions (our example)',concept:'Before, during, after (p. 14).',items:[
   ['🎯 Set goals and choose activities','before the unit','Goals and activities are decided before instruction.'],
   ['🤔 Slow down: puzzled faces at carrying','during a lesson','Adjusting pace happens during instruction.'],
   ['👂 Diagnose a pupil\'s carrying error','during a lesson, from his explanation','Diagnosing errors happens while teaching, after you have seen the work.'],
   ['📝 Grade and evaluate what worked','after the unit','Grading and evaluating come after instruction.']],
  say:['Classroom assessment supports decisions before (goals, activities), during (pace, diagnosis)','and after instruction (grades, evaluating teaching, what comes next) (p. 14).']},
 {q:'Order McMillan\'s definition of classroom assessment',concept:'An umbrella concept.',items:[
   ['📥 Gather','evidence of student learning','First you collect evidence.'],
   ['🔎 Interpret','what the evidence means','Evidence must be interpreted before it can be used.'],
   ['🔧 Use','to support teachers\' decisions','The interpreted evidence is used for decisions.']],
  say:['Assessment is gathering, interpreting and using evidence of learning to support decisions:','an umbrella concept, far more than testing, with seven uses (p. 14).']}],
 end:['Gather, interpret, use: before, during and after teaching.','Assessment is an umbrella concept with seven uses.']});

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
 key:'Teachers may have <b>as many as 1,000 or even 1,500 interactions</b> a day, often with incomplete or inaccurate information. <b>Doyle\'s five features</b> (multidimensionality, simultaneity, immediacy, unpredictability, history) make decisions hard.',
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

/* ---------- R2 step 1 · build the formative cycle ---------- */
ORD('faScene',{title:'Build formative assessment',hook:'Hook: evidence + feedback + a change',
 R:[{q:'Order the formative assessment cycle of Figure 1 (motivation sits in the centre)',concept:'Figure 1, p. 2.',items:[
   ['🔍 Ongoing assessment','evidence of what students understand','The cycle starts with gathering evidence.'],
   ['💬 Ongoing feedback','students learn what to correct','Feedback follows from the evidence.'],
   ['🔁 Instructional correctives','by teachers and students','Correctives are the change that feedback leads to.'],
   ['📈 Engagement, work and achievement','then assessed again','Student work and achievement come after the correctives, and feed the next assessment.']],
  say:['Assessment → feedback → instructional correctives by teachers and students → ongoing','engagement, work and achievement, with student motivation in the centre (Figure 1, p. 2).']},
 {q:'Ms Haddad marks a test. Order what makes it formative, not only summative (our example)',concept:'The three components (Popham, 2008).',items:[
   ['📝 She finds what each student misunderstands','evidence of understanding','Evidence comes first: what do students understand?'],
   ['🗣 She tells each student what to fix','the nature of the feedback','Feedback needs the evidence first.'],
   ['🔄 She re-teaches, and students revise','a shift in teaching and learning','Only then does teaching or learning change.']],
  say:['Formative assessment needs all three: evidence, feedback, and a change in the way students','learn or the teacher teaches (pp. 1–2). The same test can be summative or formative.']}],
 end:['The cycle: assessment → feedback → correctives → engagement and achievement.','Students learn more: frequent, immediate, specific, constructivist (p. 2).']});

/* ---------- R2 step 2 · spot the low-level move ---------- */
SPOT('lhScene',{title:'A dimmer, not a switch: spot the low-level move',hook:'Hook: Table 1, low-level to high-level',
 R:[{ic:'🔆',c:['Mr Ito tries to run high-level formative assessment in his science class.','(our example, built on Table 1, p. 2)'],q:'Which moment is still LOW-LEVEL?',concept:'Table 1.',parts:[
   [['Mid-lesson he asks two quick','questions and re-explains on the spot.'],0,['Informal, "at the moment", during instruction: high-level.']],
   [['Students rate their draft against','the rubric first.'],0,['Students as participants, self-evaluation: high-level.']],
   [['He tells a student her good mark','means "you were lucky this time".'],1,['External attributions (luck, the teacher) are low-level; high-level aims at internal','causes such as moderate effort (Table 1).']],
   [['He varies the ways of checking','understanding each week.'],0,['Varied assessment: high-level.']]]},
 {ic:'⏱️',c:['Ms Okafor plans feedback timing for her class.','(our example)'],q:'Which moment goes AGAINST Table 1?',concept:'The feedback row.',parts:[
   [['Weaker students get immediate,','specific feedback.'],0,['Table 1: mostly immediate and specific for low achievers.']],
   [['Top students get their feedback','a little later.'],0,['Table 1: delayed for high achievers, the surprising row.']],
   [['She gives every student only a','grade, a week later.'],1,['Delayed, global feedback for all is low-level; specific feedback lets students see how to','improve (p. 2).']],
   [['Feedback names one concrete','next step.'],0,['Specific rather than global: high-level.']]]},
 {ic:'🤝',c:['Mr Silva uses every high-level practice in his class.','(our example)'],q:'Which moment will weaken the effect most?',concept:'Climate.',parts:[
   [['Classmates laugh when someone','makes a mistake.'],1,['High-level formative assessment has the most positive effect in a supportive, trusting','climate (p. 2).']],
   [['Students explain their reasoning','aloud.'],0,['Fits high-level practice.']],
   [['He adjusts tomorrow\'s lesson to','what he heard.'],0,['Flexible adjustment: high-level.']],
   [['Students set their own next','goal.'],0,['Student involvement: high-level.']]]}],
 end:['High-level: varied, informal, during instruction, students involved,','effort attributions, feedback timed to the learner, in a trusting climate.']});

/* ---------- R2 step 3 · judge the motivation claims ---------- */
JUDGE('mgScene',{title:'Feedback and goals: what does the article report?',hook:'Hook: feedback tells students what "doing well" means',role:'Cauley & McMillan, p. 3',
 cats:[['study','🔬 Reported from research in the article','#2f8a57','#e2f1e6'],['theory','💭 The authors\' advice or theory','#6d5a9e','#efeaf7'],['wrong','🚫 Not what the article says','#c0392b','#fbecea']],
 R:[{claim:['Mastery-oriented students use deeper strategies','and persist longer on hard tasks.'],a:'study',concept:'Anderman et al. (2002); Meece et al. (2006).',why:['Reported from research as associations (p. 3); the article gives no study designs.']},
 {claim:['Public evaluation and comparison of students','promote performance goals.'],a:'study',concept:'Ames (1992); Patrick et al. (2001).',why:['The article links public evaluation and rewarding those who outperform others','to performance goals, citing research (p. 3).']},
 {claim:['Performance-oriented students are the ones who','use the deepest learning strategies.'],a:'wrong',concept:'The reverse.',why:['Deeper strategies and persistence go with mastery goals; performance orientation goes with','more superficial strategies (p. 3).']},
 {claim:['Formative assessment is built to promote','mastery goals.'],a:'theory',concept:'The authors\' argument.',why:['This is the authors\' reasoning about why formative assessment motivates, built on the','goal research they cite (p. 3).']},
 {claim:['Explaining a top mark by natural ability','promotes mastery goals.'],a:'wrong',concept:'Ability attributions.',why:['Explaining performance by ability promotes performance goals, not mastery goals (p. 3).']}],
 end:['Private, progress-based feedback → mastery goals; public, comparative → performance goals.','The links are reported as associations.']});

/* ---------- R2 step 4 · predict the feedback studies ---------- */
PRED('fbScene',{title:'Predict the feedback studies',hook:'Hook: what the student hears is what counts',role:'Cauley & McMillan, pp. 3–4',
 R:[{c:['Butler and Nisan (1986): students get task-specific comments, grades, or praise on','their work.'],q:'Which raised interest most?',concept:'Practice 2: progress feedback.',
  o:[['Task-specific comments',1],['Grades',0],['Praise',0]],
  bars:[['Task-specific comments',78,'#2f8a57','most interest'],['Grades',45,'#c9cfd9',''],['Praise',48,'#c9cfd9','']],barNote:'Illustrative bars: the article reports the direction, not numbers.',
  say:['Task-specific comments raised interest more than grades or praise (Butler &amp; Nisan, 1986;','p. 4); our reading: they keep attention on the work.']},
 {c:['Butler (1987): high- and low-achieving students receive grades and praise on','their written work.'],q:'What happened to their orientation?',concept:'Grades and praise.',
  o:[['Ego-involved orientation increased in both groups',1],['Only low achievers became ego-involved',0],['Praise cancelled the effect of grades',0]],
  bars:[['High achievers: ego-involvement',70,'#c0392b','increased'],['Low achievers: ego-involvement',70,'#c0392b','increased']],barNote:'Illustrative bars: the article reports the direction, not numbers.',
  say:['Both groups showed more ego-involved (performance) orientation, contributing to extrinsic','motivation (Butler, 1987; p. 4).']},
 {c:['Graham (1990): a teacher shows pity after failure, praises success on an easy','task, or offers help nobody asked for.'],q:'What can students conclude?',concept:'Practice 3: low-ability cues.',
  o:[['"My teacher thinks I have low ability"',1],['"My teacher thinks I am the best"',0],['Nothing: these signals are neutral',0]],
  bars:[['Pity after failure',70,'#c0392b','low-ability cue'],['Praise for easy success',70,'#c0392b','low-ability cue'],['Unasked help',70,'#c0392b','low-ability cue']],barNote:'Illustrative bars: three cues the article lists, not measured values.',
  say:['All three can signal that the teacher thinks the student has low ability (Graham, 1990;','p. 4). Attribute success to effort the student controls instead.']}],
 end:['Comment on the task and on progress; grades and praise push towards ego involvement.','Watch the hidden low-ability cues: pity, easy praise, unasked help.']});

/* ---------- R2 step 5 · run the chain ---------- */
ACT('chScene',{title:'Run the five practices in one writing unit',hook:'Hook: target → feedback → effort → self-assess → goal',role:'✍️ You teach paragraph writing. Each choice shapes motivation.',unit:'Moment',
 meters:[['mas','🌱 Mastery goals','#2f8a57'],['eff','💪 Self-efficacy','#6d5a9e'],['ach','📈 Achievement','#34466b']],start:{mas:40,eff:40,ach:40},
 R:[{ic:'🎯',c:['Before writing, students do not know what a good paragraph looks like.'],q:'What do you do?',concept:'Practice 1: clear targets.',o:[
  [['Show a weak and a stellar paragraph and let students list the differences'],{mas:10,ach:10},['Clear learning targets with examples of weak and strong work (Sadler, 1989; p. 3).'],1],
  [['Say "just do your best"'],{ach:-5},['Students cannot aim at a target they cannot see.'],0],
  [['Show only the best paragraph of the class'],{eff:-5},['Without contrast, students do not see what makes the difference.'],0]]},
 {ic:'🚶',c:['While they write, you see one student skip a supporting detail.'],q:'What do you do?',concept:'Practice 2: feedback on progress.',o:[
  [['Quietly point out the missing detail and one way to add it'],{mas:10,ach:10},['Quick-and-quiet feedback on one aspect of the work (pp. 3–4).'],1],
  [['Announce her mistake to the class as an example'],{mas:-10,eff:-10},['Public evaluation promotes performance goals and can hurt.'],0],
  [['Wait and give a grade at the end'],{ach:-5},['A late grade gives no chance to improve now.'],0]]},
 {ic:'💪',c:['A student\'s second paragraph is much better than her first.'],q:'What do you say?',concept:'Practice 3: effort attributions.',o:[
  [['"Your extra work on the outline is what made the difference."'],{eff:15,mas:5},['Attribute success to effort and strategy, which students control (p. 4).'],1],
  [['"You are a natural writer."'],{mas:-10},['Ability attributions promote performance goals.'],0],
  [['"That one was easy, well done!"'],{eff:-10},['Praise for an easy task can signal low ability (Graham, 1990).'],0]]},
 {ic:'🪞',c:['Students finish a draft.'],q:'What do you ask them to do?',concept:'Practice 4: self-assessment.',o:[
  [['Compare the draft with the rubric and decide which strategy worked best'],{mas:10,eff:10},['A self-assessment prompt: judge the work, find the gap, act (after McTighe &amp;','O\'Connor, 2005; p. 5).'],1],
  [['Hand it in and wait for your mark'],{mas:-5},['No self-assessment, so no ownership of the gap.'],0],
  [['Compare their mark with a classmate\'s'],{mas:-10},['Comparison promotes performance goals.'],0]]},
 {ic:'🏁',c:['Students set a goal for the next paragraph.'],q:'Which goal do you encourage?',concept:'Practice 5: attainable goals.',o:[
  [['"A clear topic sentence and three supporting details."'],{eff:15,ach:10},['A specific, attainable goal lets students see progress, which raises self-efficacy','(Schunk &amp; Swartz, 1993; p. 5).'],1],
  [['"Be the best writer in the class."'],{mas:-10},['A comparative goal promotes performance goals.'],0],
  [['"Write better."'],{eff:-5},['Too vague to observe progress.'],0]]}],
 end:['Targets → progress feedback → effort → self-assessment → attainable goals.','The authors: formative assessment can powerfully support motivation and achievement (p. 5).']});

/* ---------- R3 step 1 · judge the claims about the two gaps ---------- */
PRED('gpScene',{title:'Why a new framework? Predict what earlier studies found',hook:'Hook: two gaps, one framework',role:'Chen & Bonner, pp. 373–375',
 R:[{c:['Fyfe and Rittle-Johnson (2016): students get immediate right-or-wrong feedback while','solving problems. Some start with prior knowledge, some without.'],q:'Who did this feedback help?',concept:'The same feedback, two effects.',
  o:[['It helped students without prior knowledge, but hurt those with it',1],['It helped everyone equally',0],['It hurt students without prior knowledge',0]],
  bars:[['No prior knowledge',70,'#2f8a57','helped'],['With prior knowledge',35,'#c0392b','hurt']],barNote:'Illustrative bars: the article reports the direction.',
  say:['The same feedback can help one student and hurt another (p. 374): theory must explain how','assessment works for each learner, not only whether it works.']},
 {c:['Könings et al. (2019): students learn with scaffolded peer assessment. Researchers','check accuracy during learning, and later performance on test tasks.'],q:'What did they find?',concept:'Timing matters.',
  o:[['Better accuracy during learning, a small negative effect on test tasks',1],['Better on everything',0],['Worse on everything',0]],
  bars:[['Accuracy during learning',70,'#2f8a57','improved'],['Test tasks',42,'#c0392b','small negative effect']],barNote:'Illustrative bars.',
  say:['Peer assessment may inhibit learning when introduced too early (p. 374): one of the mixed','results behind the authors\' call for a new framework.']},
 {c:['Many classrooms never explicitly teach students how to regulate their own learning.'],q:'What happens to students\' strategies without explicit teaching?',concept:'Gap 2.',
  o:[['They keep using partial and sometimes faulty strategies',1],['They naturally develop expert strategies with age',0],['They stop using strategies at all',0]],
  bars:[['Effective strategies without teaching',30,'#c0392b','partial, sometimes faulty']],barNote:'Illustrative bar.',
  say:['Without explicit teaching students keep partial and sometimes faulty strategies (p. 374). Gap 1:','assessment-for-learning theory leaves out grading. CA:SRL is built to close both gaps.']}],
 end:['Gap 1: theory covers only assessment for learning. Gap 2: SRL is rarely taught.','CA:SRL covers all purposes of assessment and builds in self-regulation.']});

/* ---------- R3 step 2 · order Zimmerman's phases ---------- */
ORD('zrScene',{title:'Build a cycle of self-regulated learning',hook:'Hook: plan, do and watch, judge and react',
 R:[{q:'Maya writes an essay. Order her moments into Zimmerman\'s cycle (our example)',concept:'Zimmerman\'s three phases.',items:[
   ['🧭 "Outline first; I think I can do this."','forethought: goal, plan, self-efficacy','Planning and beliefs come before doing: forethought.'],
   ['📵 Phone in another room; she logs her progress','performance: self-control, self-observation','Self-control and self-recording happen while working.'],
   ['💭 "Weak structure: I skipped the outline."','self-reflection: self-judgment, attribution','Judging the result comes after performance.'],
   ['🔁 Next essay: "Outline first, always."','back to forethought','Self-reflection feeds the next forethought phase.']],
  say:['Forethought (task analysis, beliefs), performance (self-control, self-observation), self-reflection','(self-judgment, self-reaction), which feeds the next cycle (Zimmerman; pp. 376–377).']},
 {q:'Order the four CA:SRL stages of Figure 2',concept:'Figure 2.',items:[
   ['1 · Pre-assessment','what students already know; ignites forethought','Stage 1 starts the cycle: pre-assessment.'],
   ['2 · Learn, do, assess (informal)','frequent checkpoints, scaffolds','Informal cycles come before the formal assessment.'],
   ['3 · Formal assessment','at closure, without scaffolds','Formal assessment comes at the end of the unit.'],
   ['4 · Summarise and evaluate','grade plus interactive reflection','Summarising and reflecting come last, then a new Stage 1.']],
  say:['Pre-assessment, informal learn-do-assess cycles, formal assessment, then summary and reflection','(Figure 2, pp. 379–386). The bike image: training wheels in Stage 2, riding alone in Stage 3.']}],
 end:['Zimmerman: forethought, performance, self-reflection.','CA:SRL: pre-assess, informal cycles, formal assessment, summarise.']});

/* ---------- R3 step 3 · teach through the four stages ---------- */
ACT('stScene',{title:'Teach one unit through the four stages',hook:'Hook: Figure 2, four stages in one cycle',role:'🧪 You teach a chemistry unit using CA:SRL.',unit:'Stage',
 meters:[['srl','🧭 Students\' self-regulation','#6d5a9e'],['inf','🔍 Quality of evidence','#34466b']],start:{srl:35,inf:35},
 R:[{ic:'🧪',c:['The unit is about to start. You do not know what students already know.'],q:'Stage 1: what do you do?',concept:'Pre-assessment.',o:[
  [['A short task on prior knowledge and misconceptions, and students set a goal'],{srl:15,inf:15},['Pre-assessment narrows the domain and sets the pace; it can ignite forethought','(p. 380).'],1],
  [['Start the textbook at chapter 1'],{inf:-5},['You lose the information that should shape the unit.'],0],
  [['Give the final test on day one'],{srl:-10},['A formal test is for closure, not the start.'],0]]},
 {ic:'✔️',c:['Students practise. The content is new to most of them.'],q:'Stage 2: what do you do?',concept:'Informal cycles.',o:[
  [['Frequent checkpoints, checklists for self-observation, re-teach where needed'],{srl:15,inf:10},['Many informal iterations, more for unfamiliar content, with tools such as checklists','(p. 383).'],1],
  [['Teach everything, then test once'],{inf:-10},['No checkpoints means no informal evidence or adjustment.'],0],
  [['Grade every practice task formally'],{srl:-5},['Stage 2 is informal and scaffolded.'],0]]},
 {ic:'📝',c:['The unit ends. You need to know what students can do on their own.'],q:'Stage 3: what do you do?',concept:'Formal assessment.',o:[
  [['A complex task across objectives, done alone, scored with a rubric'],{inf:15},['Formal assessment at closure, without scaffolds: riding the bike alone (p. 384).'],1],
  [['Keep the scaffolds on during the test'],{inf:-10},['Scaffolds hide what students can do alone.'],0],
  [['Skip it: informal checks are enough'],{inf:-10},['CA:SRL includes formal assessment on purpose.'],0]]},
 {ic:'📒',c:['You have all the evidence from the unit.'],q:'Stage 4: what do you do?',concept:'Summarise and evaluate.',o:[
  [['Combine it into a grade and talk with each student about the result'],{srl:15,inf:5},['Summarise and evaluate, with interactive reflection for fairness (p. 385); it feeds','the next Stage 1.'],1],
  [['Post the grades and move on'],{srl:-10},['No reflection, so no link to the next cycle.'],0],
  [['Average only the best marks, without telling students'],{inf:-5},['Not transparent, no reflection.'],0]]}],
 end:['Pre-assess → informal cycles → formal assessment → summarise and reflect.','Each stage links to a phase of self-regulated learning.']});

/* ---------- R3 step 4 · read the calibration graphs ---------- */
GRAPH('caScene',{title:'Read the calibration graph',hook:'Hook: "how sure I am" versus "how well I did"',
 R:[{c:['Gold bar = how sure the student was before the task; navy bar = her actual score.','(invented students)'],q:'Which graph shows an OVERCONFIDENT student?',a:0,concept:'Calibration.',
   g:[{bars:[['Sure',90,'#a8854a','90%'],['Score',50,'#34466b','50%']]},{bars:[['Sure',70,'#a8854a','70%'],['Score',72,'#34466b','72%']]},{bars:[['Sure',40,'#a8854a','40%'],['Score',85,'#34466b','85%']]}],
   say:['Overconfident: confidence far above performance; poorly calibrated students tend to be','overconfident (p. 381).'],note:'Invented students.'},
  {c:['Same bars: confidence (gold) and score (navy).','(invented students)'],q:'Which student is WELL CALIBRATED?',a:1,concept:'Calibration.',
   g:[{bars:[['Sure',95,'#a8854a','95%'],['Score',60,'#34466b','60%']]},{bars:[['Sure',75,'#a8854a','75%'],['Score',78,'#34466b','78%']]},{bars:[['Sure',35,'#a8854a','35%'],['Score',80,'#34466b','80%']]}],
   say:['Well calibrated: confidence matches performance; such students are more likely to reach','their goals.'],note:'Invented students.'},
  {c:['After the final test, a student says how sure she is that she did well','(a postdiction), then sees her score. (invented)'],q:'Which graph shows UNDERCONFIDENCE?',a:2,concept:'Postdiction.',
   g:[{bars:[['Sure',85,'#a8854a','85%'],['Score',55,'#34466b','55%']]},{bars:[['Sure',60,'#a8854a','60%'],['Score',62,'#34466b','62%']]},{bars:[['Sure',30,'#a8854a','30%'],['Score',80,'#34466b','80%']]}],
   say:['Underconfident: confidence far below performance. Judgments can be predictions before a','task or postdictions after it, as in Stage 4.'],note:'Invented students.'}],
 end:['Calibration = confidence matching performance.','Monitoring sends information up; control sends directions down (Nelson &amp; Narens).']});

/* ---------- R3 step 5 · spot the missing glue ---------- */
SPOT('glScene',{title:'Spot where the glue breaks',hook:'Hook: inference, feedback, use',
 R:[{ic:'🥽',c:['A teacher checks a lab session. (our example)'],q:'Which moment skips INFERENCE: interpreting what the performance means?',concept:'Inference.',parts:[
   [['She assumes a student knows the safety rule','because he wore goggles once.'],1,['Inference must ask what today\'s performance says about general skill: did he know the','rule, or copy a classmate (p. 387)?']],
   [['Students swap reports and write','two suggestions each.'],0,['Feedback from peers.']],
   [['She regroups students and re-teaches','one step.'],0,['Use: an adjustment actually happens.']],
   [['She asks a student why he chose','that method.'],0,['Gathering evidence to interpret.']]]},
 {ic:'🔢',c:['A maths teacher uses a checkpoint quiz. (our example)'],q:'Which moment shows the USE step missing?',concept:'Use.',parts:[
   [['She notes which students confuse','fractions and decimals.'],0,['Inference from the evidence.']],
   [['She gives each student a comment','on their error.'],0,['Feedback.']],
   [['She then teaches tomorrow\'s plan','exactly as written.'],1,['Without use, nothing changes. Heritage et al. (2009): teachers interpret evidence better','than they turn it into actions (p. 388).']],
   [['Students correct one problem','after the comment.'],0,['Use by students.']]]},
 {ic:'🧠',c:['A teacher gives a short quiz and does nothing with the results.','(our example)'],q:'Which moment is still a learning gain?',concept:'The testing effect.',parts:[
   [['Students remember more of the material','a week later.'],1,['The testing effect: students learn from being assessed itself (Roediger &amp; Karpicke,','2006; p. 388).']],
   [['The teacher learns which students','struggle.'],0,['She did nothing with the results, so no inference.']],
   [['Lessons are adjusted.'],0,['No adjustment happened.']],
   [['Students receive comments.'],0,['No feedback was given.']]]}],
 end:['Inference, interactive feedback and use connect the four stages.','Even being assessed teaches (the testing effect).']});

/* ---------- R3 step 6 · claim, overstatement or limit ---------- */
JUDGE('fdScene',{title:'The authors\' claim, an overstatement, or a limit?',hook:'Hook: state the claim strongly, but as a claim',role:'Chen & Bonner, pp. 377–390',q:'What is this statement?',
 cats:[['study','📣 The authors\' claim','#34466b','#e3ecf7'],['theory','🧱 A limit the authors name','#a8854a','#f6eedd'],['wrong','🚫 An overstatement: goes beyond the article','#c0392b','#fbecea']],
 R:[{claim:['Students process graded work with the same mental processes','as low-stakes tasks.'],a:'study',concept:'The false dichotomy.',why:['The authors\' claim, the basis of calling formative versus summative a false dichotomy','(pp. 388–389).']},
 {claim:['CA:SRL has been shown to improve achievement','in classrooms.'],a:'wrong',concept:'A proposal.',why:['Overstatement: the framework is a proposal with no empirical test yet.']},
 {claim:['Co-regulation and shared regulation are still nascent,','with scarce research.'],a:'theory',concept:'Nascent constructs.',why:['A limit the authors name themselves (p. 377).']},
 {claim:['Summative assessment should be replaced','by formative assessment.'],a:'wrong',concept:'The opposite of their view.',why:['They argue the split is false and grades are part of the cycle.']},
 {claim:['Whether reflection focuses on improvement depends on how','results are communicated and used.'],a:'study',concept:'Communication.',why:['The authors\' claim (p. 389).']},
 {claim:['The authors know of no studies on instructional sensitivity','in classroom assessment.'],a:'theory',concept:'An open question.',why:['A gap the authors name: they know of no such studies (p. 382).']}],
 end:['Formative versus summative is a false dichotomy, the authors argue.','Including formal assessment gives ecological validity; tests are still to come.']});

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
