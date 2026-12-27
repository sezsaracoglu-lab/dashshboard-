/* ================= THEME 7 · READING 1 · THE ROLE OF ASSESSMENT (McMillan, 2017, pp. 1–14) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PICK=S=>S.r&&S.r.pick&&!S.ans&&!S.end;
const ZB=(S,k,x,y,w,h,on,c,f,r=12)=>`<g ${S.z(k)}>`+BX(x,y,w,h,on?f:'#fff',on?c:(PICK(S)?'#34466b':'#c9cfd9'),on?2:1.5,r,(!on&&PICK(S))?'stroke-dasharray="6 4"':'');
const TX=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const TB=(x,y,t,c='#2f3542',sz=11.5,w=700)=>`<text x="${x}" y="${y}" ${mid} font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;

/* ================= ACT: you decide, the classroom reacts, then the concept (Theme 7 v2 games) ================= */
function ACT(id,C){const svg=document.getElementById(id);if(!svg)return;
 const T=(x,y,t,c='#2f3542',sz=12,w=700,anc='middle')=>`<text x="${x}" y="${y}" text-anchor="${anc}" font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 let S;const reset=()=>{S={i:0,m:Object.assign({},C.start),pick:null,best:0,anim:1,prev:null,ord:C.R.map(r=>shuf(r.o.map((_,j)=>j)))}};reset();
 function draw(){let s=HH(C.title,C.hook);const end=S.i>=C.R.length;
  s+=T(320,60,C.role,'#a8854a',12);
  const mw=C.meters.length,bw=(612-10*(mw-1))/mw;
  C.meters.forEach((m,k)=>{const x=14+k*(bw+10),v=Math.max(0,Math.min(100,S.prev?S.prev[m[0]]+(S.m[m[0]]-S.prev[m[0]])*S.anim:S.m[m[0]]));
   s+=BX(x,68,bw,46,'#fff','#e8e1d3',1.2,10)+T(x+10,85,m[1],m[2],11,700,'start')+`<rect x="${x+10}" y="94" width="${bw-20}" height="11" rx="5.5" fill="#eef0f3"/><rect x="${x+10}" y="94" width="${(bw-20)*v/100}" height="11" rx="5.5" fill="${m[2]}"/>`;
   if(S.pick!==null&&!end){const d=(C.R[S.i].o[S.pick][1]||{})[m[0]]||0;if(d)s+=T(x+bw-10,85,(d>0?'+':'')+d,d>0?'#2f8a57':'#c0392b',11.5,800,'end')}});
  if(end){const n=C.R.length;s+=BX(30,130,580,300,'#f6eedd','#c9a96e',2,18)+T(320,172,'🏁 '+S.best+' of '+n+' strongest choices',`#a8854a`,19);
   C.end.forEach((l,j)=>s+=T(320,212+j*22,l,j===C.end.length-1?'#34466b':'#2f3542',13,j===C.end.length-1?700:500));
   s+=T(320,412,'The meters are our illustration of the reading\'s ideas, not data.','#6b7280',10.5,500);
   s+=`<g data-a="again" style="cursor:pointer">`+BX(230,446,180,40,'#34466b','#34466b',2,20)+T(320,471,'↻ Play again','#fff',13)+'</g>';svg.innerHTML=s;return}
  const r=C.R[S.i];
  s+=BX(14,122,612,70,'#fbf8f1','#c9a96e',1.5,12)+`<text x="34" y="166" font-size="26">${r.ic}</text>`+T(70,140,(C.unit||'Moment')+' '+(S.i+1)+' of '+C.R.length,'#a8854a',10.5,700,'start')+T(70,159,r.c[0],'#2f3542',12.5,600,'start')+T(70,177,r.c[1]||'','#2f3542',12.5,600,'start');
  s+=T(320,212,r.q,'#34466b',12.5);
  S.ord[S.i].forEach((j,k)=>{const o=r.o[j],y=222+k*50,chosen=S.pick===j,shown=S.pick!==null,best=o[3];
   const st=shown?(best?'#2f8a57':chosen?'#c0392b':'#c9cfd9'):'#34466b',fill=shown?(best?'#e2f1e6':chosen?'#fbecea':'#fff'):'#fff';
   s+=`<g ${shown?'':'data-o="'+j+'"'} style="cursor:${shown?'default':'pointer'}">`+BX(14,y,612,42,fill,st,shown?1.6:2,12,shown?'':'filter="drop-shadow(0 2px 2px rgba(0,0,0,.10))"')+
    T(34,y+18,(shown?(best?'✓ ':chosen?'✗ ':''):'👆 ')+o[0][0],shown&&!best&&!chosen?'#9aa3ad':'#2f3542',12,700,'start')+T(34,y+34,o[0][1]||'',shown&&!best&&!chosen?'#9aa3ad':'#4b5563',11,500,'start')+'</g>'});
  if(S.pick!==null){const o=r.o[S.pick];s+=BX(14,370,612,100,o[3]?'#e2f1e6':'#f6eedd',o[3]?'#2f8a57':'#c9a96e',1.6,12);
   const L=o[2];s+=T(30,390,(o[3]?'✅ Strong choice. ':'⚖️ Not the strongest choice. ')+(r.concept||''),o[3]?'#2f8a57':'#a8854a',12.5,800,'start');
   if(o[3])L.forEach((l,j)=>s+=T(30,411+j*17,l,'#2f3542',11.3,500,'start'));else{const bo=r.o.find(x=>x[3]);s+=T(30,409,L[0],'#6b7280',11.3,500,'start')+T(30,427,'Stronger: '+bo[0][0],'#2f8a57',11.3,700,'start')+bo[2].map((l,j)=>T(30,444+j*15,l,'#2f3542',11,500,'start')).join('')}
   s+=`<g data-a="next" style="cursor:pointer">`+BX(440,474,186,30,'#2f8a57','#2f8a57',2,15)+T(533,494,S.i<C.R.length-1?'Next ▶':'See the result ▶','#fff',12.5)+'</g>'}
  else s+=T(320,400,'👆 Choose what you would do. The meters react, then you see the idea behind it.','#9aa3ad',11.5,600);
  svg.innerHTML=s}
 function anim(){S.anim=Math.min(1,S.anim+.1);draw();if(S.anim<1)requestAnimationFrame(anim)}
 svg.addEventListener('click',e=>{const g=e.target.closest('[data-o],[data-a]');if(!g)return;
  if(g.dataset.o!=null&&S.pick===null){const j=+g.dataset.o,o=C.R[S.i].o[j];S.prev=Object.assign({},S.m);S.pick=j;if(o[3])S.best++;for(const k in (o[1]||{}))S.m[k]=Math.max(0,Math.min(100,S.m[k]+o[1][k]));S.anim=0;requestAnimationFrame(anim);return}
  if(g.dataset.a==='next'){S.i++;S.pick=null;S.prev=null}
  if(g.dataset.a==='again')reset();
  draw()});
 draw()}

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
ACT('fxScene',{title:'Outside forces push on your tests',hook:'Hook: alignment, Figure 1.1',role:'👩‍🏫 You review your classroom assessment. Keep it aligned.',unit:'Situation',
 meters:[['ali','🧭 Alignment','#34466b'],['lrn','🧠 Learning','#2f8a57']],start:{ali:40,lrn:45},
 R:[{ic:'🎯',c:['Your goal: students explain their reasoning. Your test: 30 recall','items with one-word answers. (our example)'],q:'What do you do?',concept:'Alignment.',o:[
  [['Rewrite the test so students must explain their reasoning'],{ali:20,lrn:10},['Alignment: goals, teaching and assessment reinforce each other and pull','in the same direction.'],1],
  [['Keep the test; it is quick to mark'],{ali:-10},['Goal and test pull in different directions: the test does not show the goal.'],0],
  [['Change the goal to recall, so it fits the test'],{ali:5,lrn:-10},['Aligned on paper, but you gave up the learning you wanted.'],0]]},
 {ic:'🌐',c:['Employers say graduates cannot solve problems, work in teams or','persevere. Your tests only check facts. (our example)'],q:'What do you add?',concept:'21st-century knowledge, skills and dispositions.',o:[
  [['Tasks that assess problem solving, collaboration and persistence'],{ali:15,lrn:10},['Schools must prepare students for a connected, information-based world, so','assessment has to cover thinking skills and dispositions too.'],1],
  [['More factual items, to be thorough'],{ali:-10},['More of the same; the skills the world asks for stay unassessed.'],0],
  [['Nothing: skills cannot be assessed'],{ali:-10},['McMillan argues assessment must cover them.'],0]]},
 {ic:'💻',c:['Your school buys a test system that picks easier or harder items','after each answer. (our example)'],q:'How do you use it?',concept:'Technology.',o:[
  [['For quick, item-level diagnosis, alongside tasks that show thinking'],{ali:10,lrn:10},['Technology offers item banks, adaptive tests, new item types (simulations)','and automated scoring (pp. 5–6). Using it alongside other tasks is our advice.'],1],
  [['Replace all other assessment with it'],{ali:-5,lrn:-5},['Efficient, but one tool cannot do every assessment job (our advice).'],0],
  [['Refuse to use it'],{ali:-5},['You miss useful tools, and students\' comfort with technology.'],0]]},
 {ic:'🧠',c:['Research shows students build on what they already know and learn','best with specific feedback.'],q:'Which force is this?',concept:'Learning and motivation.',o:[
  [['Cognitive and sociocultural theories of learning and motivation'],{ali:10,lrn:10},['How students learn and stay motivated is one of the six factors; step 3','looks at it closely.'],1],
  [['Standards-based education'],{},['Standards say what to learn, not how learning works.'],0],
  [['Data literacy'],{},['Data literacy is about using many data sources.'],0]]}],
 end:['Classroom assessment sits inside six forces: 21st-century skills,','technology, learning and motivation, standards, high-stakes testing','and data literacy. Good assessment is aligned with all of them.']});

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
ACT('hsScene',{title:'Accountability pressure: what do you do?',hook:'Hook: standards, high-stakes tests and data',role:'🏫 Your school is judged on its state test results.',unit:'Situation',
 meters:[['scr','🎯 Test scores','#6d5a9e'],['lrn','🧠 Deep learning','#2f8a57'],['evd','📈 Use of evidence','#34466b']],start:{scr:45,lrn:45,evd:40},
 R:[{ic:'📏',c:['The state publishes what every grade 5 pupil should know and be','able to do in maths. (our example)'],q:'What do you do with your unit?',concept:'Standards-based education.',o:[
  [['Align your goals and tests with the standards'],{scr:10,lrn:5,evd:5},['Standards are agreed statements of what students should know and be','able to do; they frame what is taught and assessed.'],1],
  [['Keep teaching your favourite topics'],{scr:-10},['Your tests no longer match what students are expected to learn.'],0],
  [['Teach only the items likely to be on the test'],{scr:5,lrn:-10},['Narrows learning to the test.'],0]]},
 {ic:'⚠️',c:['If too few pupils score proficient, the school may lose its','accreditation. Colleagues start copying the test format. (our example)'],q:'What do you do in your own class?',concept:'High-stakes testing, and McMillan\'s silver lining.',o:[
  [['Choose classroom assessment that promotes learning'],{scr:10,lrn:15},['McMillan argues assessment chosen to promote learning, not only to show','performance, also leads to higher accountability scores.'],1],
  [['Copy the state test format into every test, with lots of test prep'],{scr:5,lrn:-10},['What high-stakes testing pushes teachers towards: test-like items and','teaching to the test.'],0],
  [['Drop classroom tests to save time for the state test'],{evd:-15,lrn:-5},['You lose the evidence you need to teach well.'],0]]},
 {ic:'📜',c:['It is 2016, and your state gets more freedom to shape its own','testing approach.'],q:'Which law made this possible?',concept:'The laws behind high stakes.',o:[
  [['ESSA, the Every Student Succeeds Act (2015)'],{evd:5},['ESSA gave states more flexibility, after NCLB (2002) made annual testing','and yearly progress targets the rule.'],1],
  [['NCLB, No Child Left Behind (2002)'],{},['NCLB introduced annual testing and adequate yearly progress, the','opposite of more freedom.'],0],
  [['Race to the Top (2009)'],{},['Race to the Top pushed towards national standards.'],0]]},
 {ic:'🗂️',c:['You must plan support for pupils who are falling behind.'],q:'What do you base it on?',concept:'Data literacy.',o:[
  [['Test scores, attendance, behaviour and family information together'],{evd:20},['Data literacy: using multiple sources of data, strongly promoted for all','educators (p. 10) and broader than assessment literacy (p. 11).'],1],
  [['The state test score only'],{evd:-5},['One number misses most of the picture.'],0],
  [['Your gut feeling'],{evd:-15},['Decisions without evidence.'],0]]}],
 end:['Standards say what to assess, high-stakes tests push towards','test-like assessment, and data literacy asks teachers to combine','many sources. McMillan\'s claim: assessment that promotes','learning also raises test scores.']});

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
ACT('baScene',{title:'Gather, interpret, use: one unit, many decisions',hook:'Hook: classroom assessment supports decisions before, during and after',role:'👩‍🏫 You are Ms Ruiz, teaching a unit on adding big numbers. (our example)',unit:'Decision',
 meters:[['bef','Before','#34466b'],['dur','During','#a8854a'],['aft','After','#2f8a57']],start:{bef:20,dur:20,aft:20},
 R:[{ic:'🎯',c:['Before the unit starts.'],q:'Which decision belongs here?',concept:'Before instruction.',o:[
  [['Decide what students should be able to do, and choose activities'],{bef:30},['Before instruction: setting goals, choosing activities and preparing','materials (p. 14).'],1],
  [['Slow down because faces look puzzled'],{},['That is a decision during instruction.'],0],
  [['Grade the projects'],{},['That is a decision after instruction.'],0]]},
 {ic:'🤔',c:['Mid-lesson, many pupils look puzzled at the carrying step.'],q:'What do you do?',concept:'During instruction.',o:[
  [['Slow down and explain the step again with a drawing'],{dur:30},['During instruction: decisions about pace, attention and adjusting the plan.'],1],
  [['Continue as planned; the test will show it'],{dur:-5},['The evidence is in front of you; using it now is assessment too.'],0],
  [['Give a surprise grade'],{},['Grading belongs after instruction, and does not help them now.'],0]]},
 {ic:'👂',c:['A pupil explains a sum aloud, and you realise he has','misunderstood carrying.'],q:'Which use of assessment is this?',concept:'Diagnosing.',o:[
  [['Diagnosing misunderstandings and errors'],{dur:15},['Diagnosing strengths, weaknesses, misunderstandings and errors is the','first of McMillan\'s seven uses (p. 14).'],1],
  [['Documenting learning for the report'],{},['Documenting records learning; here you found an error to fix.'],0],
  [['Informing parents'],{},['Not yet: first you need to fix the misunderstanding.'],0]]},
 {ic:'📝',c:['The unit is over.'],q:'What do you do now?',concept:'After instruction.',o:[
  [['Grade, evaluate which activities worked, and plan what is next'],{aft:30},['After instruction: evaluating learning, activities and yourself, grading,','and deciding what to teach next.'],1],
  [['Start the next unit without looking back'],{aft:-5},['You miss what this unit can teach you.'],0],
  [['Only file the grades'],{aft:5},['Grades are one use; evaluating your teaching is another.'],0]]},
 {ic:'☂️',c:['A colleague says: "Assessment just means the tests we give."'],q:'What do you answer?',concept:'An umbrella concept.',o:[
  [['It is gathering, interpreting and using evidence to support decisions'],{bef:5,dur:5,aft:5},['McMillan\'s definition: an umbrella concept, far more than testing, with','seven uses (p. 14).'],1],
  [['Yes, tests and the grades they lead to'],{},['Too narrow: observation, questions and self-assessment count too.'],0],
  [['Only standardised tests count'],{},['Far too narrow.'],0]]}],
 end:['Classroom assessment = gathering, interpreting and using evidence','of learning to support decisions, before, during and after','teaching: an umbrella concept with seven uses.']});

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
