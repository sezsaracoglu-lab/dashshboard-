/* ================= THEME 4 · READING 2 · CELL PHONE USE (Joshi, Woodward & Woltering, 2023) ================= */
const TWOBIN=(S,R,keys,labs,cols,fills,y0,hh=180)=>{let s='';keys.forEach((k,i)=>{const x=14+i*312,pick=S.r&&S.r.pick&&!S.ans&&!S.end,items=R.filter(r=>r.pick===k&&(S.got[r.k]||S.end));
 s+=`<g ${S.z(k)}>`+BX(x,y0,300,hh,fills[i],pick?'#34466b':cols[i],pick?2:1.6,14,pick?'stroke-dasharray="6 4"':'')+`<text x="${x+150}" y="${y0+24}" ${mid} font-weight="700" font-size="12.5" fill="${cols[i]}">${labs[i]}</text>`+items.map((r,j)=>`<text x="${x+14}" y="${y0+48+j*19}" font-size="11" fill="#2f3542">${r.ic} ${r.lab}</text>`).join('')+`</g>`});return s};

/* ---------- step 1 · the question ---------- */
(function(){
const R=[
 {k:'a',ic:'📸',lab:'Instagram check in lecture',c:['During a lecture, Omar checks his Instagram notifications','three times. (our example)'],pick:'mt',cue:'Tap the right column',say:`<b>CPU_Multitasking:</b> switching back and forth between the phone and the academic task during a class, lecture, lab or study session.`},
 {k:'b',ic:'⏰',lab:'alarm to wake up on time',c:['Lea uses her phone alarm to get up in time for her','9 o\'clock lecture. (our example)'],pick:'sr',cue:'Tap the right column',say:`<b>CPU_SRLBehavior:</b> an alarm to regulate sleeping and waking is one of the nine self-regulated learning items.`},
 {k:'c',ic:'💬',lab:'WhatsApp reply while studying',c:['In the middle of a study session, Sam writes a reply','to a WhatsApp message. (our example)'],pick:'mt',cue:'Tap the right column',say:`<b>Multitasking:</b> writing a reply to a text during a study session is one of the ten multitasking items ("switch to… write a reply to a text message").`},
 {k:'d',ic:'📅',lab:'calendar for a study plan',c:['Maria puts her exam dates and weekly study blocks in','her phone calendar. (our example)'],pick:'sr',cue:'Tap the right column',say:`<b>Self-regulated learning behaviour:</b> using a calendar to indicate important dates, set goals or keep a schedule.`},
 {k:'e',ic:'🛍️',lab:'shopping offer during a lab',c:['During a lab, Ali checks a promotional offer from','his favourite shop. (our example)'],pick:'mt',cue:'Tap the right column',say:`<b>Multitasking:</b> the authors added two items on checking and responding to commercial notifications such as promotional offers.`},
 {k:'f',ic:'📝',lab:'Google Docs to revise notes',c:['Lea revises her class notes in Google Docs on her','phone on the bus home. (our example)'],pick:'sr',cue:'Tap the right column',say:`<b>Self-regulated learning behaviour:</b> using Google Docs to review, rehearse or revise class notes.`},
 {k:'g',ic:'🔬',c:['525 students fill in online questionnaires about phone','use and their GPA, once.'],q:'What kind of study is this?',o:[['A correlational survey:','links, not causes'],['An experiment with','random assignment'],['A literature review']],say:`A <b>correlational survey</b>: it measures how phone use and GPA go together. The authors write that causality cannot be inferred.`}];
SEQ('q2Scene','q2Out',{title:'One phone, two uses',hook:'Hook: phone for what?',unit:'Activity',
 draw(S){let s=TWOBIN(S,R,['mt','sr'],['↔️ CPU_Multitasking: switching','🧭 CPU_SRLBehavior: organizing'],['#c0392b','#2f8a57'],['#fbecea','#e2f1e6'],58);
  s+=`<text x="320" y="252" ${mid} class="t-s">${DONE(S,'g')?'A correlational survey of 525 undergraduates: links, not causes':'Expected: switching relates negatively, organizing positively, to GPA'}</text>`;return s},
 rounds:R,end:['Switching to the phone during class or study is multitasking; using it to','plan, time and take notes is self-regulated learning behaviour.'],
 endOut:`<b>🏁 Two uses, two questions.</b> RQ1: how does phone multitasking correlate with academic performance? RQ2: how does phone use for self-regulated learning correlate with it?`,extras:[]});
})();

/* ---------- step 2 · what was known ---------- */
JUDGE('lt2Scene',{title:'Earlier evidence: which pile?',hook:'Hook: the phone as distraction or as tool',role:'Joshi et al.',q:'Which side of the evidence is this?',
 cats:[['study','📉 Negative side: phone use goes with lower achievement','#c0392b','#fbecea'],['theory','📈 Positive side: the phone as a learning tool','#2f8a57','#e2f1e6'],['wrong','✗ Not what the article reports','#6b7280','#f1f2f4']],
 R:[{claim:['Achievement dropped 6.3 points (0–100) per','100 minutes of phone use.'],a:'study',concept:'Felisoni and Godoi (2018).',why:['And phone use during class or study had almost double the impact of free-time use.']},
 {claim:['Intentions to use phones for learning improved','self-efficacy, which improved achievement.'],a:'theory',concept:'Han and Yi (2018).',why:['Used deliberately as a learning tool, the phone went with higher self-efficacy and achievement.']},
 {claim:['Social media use affected GPA more severely','than texting.'],a:'study',concept:'Bjornsen and Archer (2015).',why:['Possibly because students spend more time on social media.']},
 {claim:['Phones give "anytime-anywhere" access to','information and communication.'],a:'theory',concept:'Accessibility.',why:['Accessibility and mobility (Zhang et al., 2014; Lepp et al., 2014; Chen &amp; Ji, 2015).']},
 {claim:['Phone use at night was strongly related to lower','performance in Li et al. (2015).'],a:'wrong',concept:'When matters.',why:['In Li et al. (2015), night use was unrelated; use during class or study related negatively.']}],
 end:['Two piles: distraction (negative) and tool (positive).','When and how the phone is used matters.']});


/* ---------- step 3 · switch-load theory ---------- */
ORD('swScene',{title:'Build the switch-load argument',hook:'Hook: every switch costs',
 R:[{q:'Order the chain behind hypothesis 1',concept:'Switch-load theory (Rubinstein et al., 2001).',items:[
   ['📱 A student checks the phone in class','phone multitasking','The chain starts with checking the phone.'],
   ['🔁 Attention switches task','lecture → phone → lecture','Each check is a switch.'],
   ['⏱ Each switch has a cost','lost time and efficiency, more for complex, unfamiliar tasks','A switch cost follows every switch.'],
   ['➕ The costs add up','many switches per session','Costs accumulate over many switches.'],
   ['📉 Hypothesis 1: lower GPA','more phone multitasking → lower GPA','The outcome comes last.']],
  say:['Switch costs grow for complex and unfamiliar tasks and add up over many switches; hence H1:','more phone multitasking relates negatively to GPA.']}],
 end:['Every switch costs time and efficiency; the costs add up.','H1: more phone multitasking relates negatively to GPA.']});


/* ---------- step 4 · phone as SRL tool ---------- */
(function(){
const R=[
 {k:'a',ic:'⏰',lab:'alarm',c:['A phone alarm to get up and start studying on time.'],pick:'me',cue:'Tap the strategy type it supports',say:`The authors place alarm, calendar and timer under strategies of <b>self-instruction and self-monitoring</b>: metacognitive strategies.`},
 {k:'b',ic:'📝',lab:'notes',c:['Phone notes where Lea organizes her lecture notes into','a structured overview.'],pick:'be',cue:'Tap the strategy type it supports',say:`The authors place notes and Google Docs under <b>selecting, structuring and creating learning environments</b>: behavioural strategies.`},
 {k:'c',ic:'⏱️',lab:'study timer',c:['A timer to stick to a 50-minute study block.'],pick:'me',cue:'Tap the strategy type it supports',say:`A timer, like an alarm and a calendar, supports <b>self-instruction and self-monitoring</b> (metacognitive).`},
 {k:'d',ic:'📄',lab:'Google Docs',c:['Google Docs to organize and revise class notes.'],pick:'be',cue:'Tap the strategy type it supports',say:`Google Docs supports <b>selecting and structuring</b> your learning material and environment (behavioural).`},
 {k:'e',ic:'💪',lab:'self-efficacy, autonomy',c:['A strategy that regulates believing you can do it,','and choosing for yourself.'],pick:'mo',cue:'Tap the strategy type it supports',say:`<b>Motivational strategies</b> regulate self-efficacy and autonomy. The authors name no phone activity for this type (our note).`},
 {k:'f',ic:'📅',lab:'calendar',c:['A calendar with exam dates and weekly goals.'],pick:'me',cue:'Tap the strategy type it supports',say:`Calendar: <b>self-instruction and self-monitoring</b> (metacognitive), in the authors' categorization.`},
 {k:'h2',ic:'🎯',c:['If the phone supports these strategies, what should','the study find?'],q:'What is hypothesis 2?',o:[['Phone use for SRL relates','positively to GPA'],['Phone use for SRL relates','negatively to GPA'],['No relation is expected']],say:`<b>Hypothesis 2</b>, according to Zimmerman's theory: phone use for self-regulated learning behaviours relates positively to GPA.`}];
SEQ('srScene','srOut',{title:'Which self-regulation strategy does it support?',hook:'Hook: monitor, motivate, arrange',unit:'Activity',
 draw(S){let s='';const B=[['me','🧠 Metacognitive','self-instruct, monitor,','evaluate','#34466b','#e3ecf7'],['mo','🔥 Motivational','self-efficacy,','autonomy','#a8854a','#f6eedd'],['be','🛠️ Behavioural','select, structure,','create environments','#2f8a57','#e2f1e6']];
  B.forEach((b,i)=>{const x=14+i*208,pick=S.r&&S.r.pick&&!S.ans&&!S.end,it=R.filter(r=>r.pick===b[0]&&(S.got[r.k]||S.end));s+=`<g ${S.z(b[0])}>`+BX(x,58,196,170,b[5],pick?'#34466b':b[4],pick?2:1.6,14,pick?'stroke-dasharray="6 4"':'')+`<text x="${x+98}" y="80" ${mid} font-weight="700" font-size="12.5" fill="${b[4]}">${b[1]}</text><text x="${x+98}" y="97" ${mid} class="t-s">${b[2]}</text><text x="${x+98}" y="111" ${mid} class="t-s">${b[3]}</text>`+it.map((r,j)=>`<text x="${x+98}" y="${136+j*20}" ${mid} font-size="11.5" font-weight="700" fill="#2f3542">${r.ic} ${r.lab}</text>`).join('')+`</g>`});
  s+=`<text x="320" y="250" ${mid} class="t-s">${DONE(S,'h2')?'H2: more phone use for self-regulated learning → higher GPA':'The authors\' categorization, p. 27080; strategy types from Zimmerman, p. 27074'}</text>`;return s},
 rounds:R,end:['Alarm, calendar and timer support self-instruction and monitoring; notes and','Google Docs support structuring; so H2 predicts a positive link with GPA.'],
 endOut:`<b>🏁 Zimmerman's theory</b> is the theory behind the help side: self-regulated learners activate, alter and sustain their learning practices. The categorization of phone activities is the authors' proposal for future measures.`,extras:[['📋 The four groups of phone SRL use',`Task reminders (alarm, calendar, timer, stopwatch, clock), note writing (notes, Google Docs), communication (texting, e-mail) and mathematical functions (calculator), as listed in the literature review.`]]});
})();

/* ---------- step 5 · method ---------- */
(function(){
const R=[
 {k:'a',ic:'🔢',lab:'"switch to read a text" (0–40 times)',c:['"During a 60-min class/lecture, lab, and/or study session,','how often do you switch to… read a text message?"'],pick:'A',cue:'Tap the scale this item belongs to',say:`<b>Multitasking scale:</b> ten items, each answered as a number of times from 0 to 40 per 60-minute session.`},
 {k:'b',ic:'📊',lab:'"use a calendar" (never–always)',c:['"On a daily basis, how often do you use your cell phone','to… use a calendar to keep a schedule?"'],pick:'B',cue:'Tap the scale this item belongs to',say:`<b>Self-regulated learning scale:</b> nine items on daily use, answered 1 (never), 2 (occasionally), 3 (often) or 4 (always).`},
 {k:'c',ic:'🔢',lab:'"respond to a promotional offer"',c:['"…how often do you switch to… respond to commercial','notifications such as promotional offers?"'],pick:'A',cue:'Tap the scale this item belongs to',say:`<b>Multitasking scale.</b> The authors asked about <b>checking</b> and <b>responding</b> separately.`},
 {k:'al',ic:'🧪',c:['The ten multitasking items have Cronbach\'s alpha = 0.93.'],q:'What does that tell you?',o:[['The items measure the','same thing consistently'],['Multitasking lowers','GPA'],['93% of students','multitask']],say:`<b>Cronbach's alpha</b> measures internal consistency (reliability). 0.93 is excellent; the self-regulated learning scale had 0.75 (good), the whole questionnaire 0.89.`},
 {k:'gpa',ic:'🎓',c:['How was academic performance measured?'],q:'Choose the measure.',o:[['Self-reported GPA','(high school GPA for freshmen)'],['Grades from the','university records'],['A test in one course']],say:`<b>Self-reported GPA</b>, a valid measure (Kuncel et al., 2005); students knew it was anonymous and gave no benefit, to reduce inflated answers.`},
 {k:'sp',ic:'📐',c:['The authors chose Spearman\'s rho instead of a','Pearson correlation.'],q:'What is special about Spearman\'s rho?',o:[['It works on rank orders,','no normal distribution needed'],['It shows cause'],['It controls for','demographics']],say:`<b>Spearman's rho</b> is a nonparametric correlation: it uses rank orders and does not assume normally distributed scores.`},
 {k:'hr',ic:'🧱',c:['In the hierarchical regression, demographics go in first,','then the two phone variables.'],q:'What question does that answer?',o:[['Does phone use predict GPA','beyond the background variables?'],['Are the items','reliable?'],['Do the groups differ?']],say:`<b>Hierarchical regression</b> adds blocks of variables in order; the question is whether phone use explains GPA <b>after</b> accounting for sex, age, ethnicity, college and year.`}];
SEQ('mtScene','mtOut',{title:'Build the survey, choose the analysis',hook:'Hook: count switches, rate daily use',unit:'Item',
 draw(S){let s=TWOBIN(S,R,['A','B'],['🔢 CPU_Multitasking · 10 items, 0–40','📊 CPU_SRLBehavior · 9 items, 1–4'],['#c0392b','#2f8a57'],['#fbecea','#e2f1e6'],58,128);
  [['al','α .93 / .75'],['gpa','self-reported GPA'],['sp','Spearman\'s rho'],['hr','hierarchical regression']].forEach((p,i)=>{const on=DONE(S,p[0]);s+=PIL(14+i*155,200,146,on?p[1]:'?',on?'#34466b':'#b0b6bf',on?'#e3ecf7':'#fff')});
  s+=`<text x="320" y="252" ${mid} class="t-s">525 undergraduates, one large southwestern US university, fall 2019</text>`;return s},
 rounds:R,end:['Two scales on different response formats, a self-reported GPA, Spearman','correlations and a hierarchical regression.'],
 endOut:`<b>🏁 Read the measures before the results.</b> Multitasking is counted as switches per 60-minute session; self-regulated learning use is rated as daily frequency. Both are self-reports, like the GPA.`,extras:[]});
})();

/* ---------- step 6 · results ---------- */
PRED('rsScene',{title:'Predict the correlations (Table 2)',hook:'Hook: weak links, and a surprise',role:'Joshi et al.',
 R:[{c:['Spearman correlation between phone multitasking (switches per hour) and GPA,','525 students.'],q:'Which value did they find?',concept:'Hypothesis 1.',
  o:[['ρ = −0.094, p < .05: weak and negative',1],['ρ = −0.60: strong and negative',0],['ρ = +0.30: positive',0]],
  bars:[['|ρ| multitasking–GPA',9.4,'#c0392b','−0.094'],['A strong link would be',60,'#c9cfd9','e.g. 0.60']],max:70,barNote:'Bars show the size of ρ × 100; the sign is in the label.',
  say:['ρ = −0.094, significant: more switching went with a slightly lower GPA. H1 supported as a','correlation, but the link is weak.']},
 {c:['Spearman correlation between phone use for self-regulated learning and GPA.'],q:'Which value did they find?',concept:'Hypothesis 2.',
  o:[['ρ = 0.002, p = .961: practically zero',1],['ρ = 0.40: clearly positive',0],['ρ = −0.30: negative',0]],
  bars:[['|ρ| SRL use–GPA',0.2,'#c9cfd9','0.002']],max:70,barNote:'Bars show the size of ρ × 100.',
  say:['Practically zero: hypothesis 2 not supported.']},
 {c:['The correlation between the two kinds of phone use: for self-regulated learning','and multitasking.'],q:'Predict.',concept:'The surprise.',
  o:[['ρ = 0.309: more of one goes with more of the other',1],['Negative: planners switch less',0],['Zero',0]],
  bars:[['|ρ| SRL use–multitasking',30.9,'#a8854a','+0.309']],max:70,barNote:'Bars show the size of ρ × 100.',
  say:['ρ = 0.309 (p &lt; .01), the strongest link in the table: students who use the phone more for','self-regulated learning also switch to it more.']}],
 end:['Multitasking: a weak negative link with GPA. SRL use: no link.','Planners with phones also switch more.']});


/* ---------- step 7 · what it means ---------- */
JUDGE('dsScene',{title:'Habits, not learning processes: claim, limit, or wrong?',hook:'Hook: what the study can and cannot say',role:'Joshi et al.',q:'What is this statement?',
 cats:[['study','📣 The authors\' interpretation','#34466b','#e3ecf7'],['theory','🧱 A limitation of the study','#a8854a','#f6eedd'],['wrong','🚫 Goes beyond the study','#c0392b','#fbecea']],
 R:[{claim:['Phone SRL use "may help regulate habits but','not learning processes".'],a:'study',concept:'Bandura\'s subfunctions.',why:['Phone activities may support self-monitoring, but not judgment and self-reaction.']},
 {claim:['All 525 students came from one university,','75% of them women.'],a:'theory',concept:'Sample.',why:['Results may not generalise to other groups.']},
 {claim:['Checking your phone in class causes','a lower GPA.'],a:'wrong',concept:'Correlational design.',why:['Causality cannot be inferred from this correlational survey.']},
 {claim:['Phone use and GPA were both','self-reported.'],a:'theory',concept:'Self-report.',why:['Recall bias, honesty, image management and other biases.']},
 {claim:['Switching between unfamiliar tasks possibly made','students less efficient.'],a:'study',concept:'Switch costs.',why:['The authors\' explanation for the negative link (Rubinstein et al., 2001).']}],
 end:['Interpretation: phones may regulate habits, not learning processes.','Limitations: one sample, self-report, correlational design.']});


/* ---------- step 8 · conclusion ---------- */
ACT('im2Scene',{title:'What to do with it',hook:'Hook: fewer switches, better measures',role:'🎓 You advise teachers, designers and students.',unit:'Decision',
 meters:[['foc','🎯 Focus in class','#2f8a57'],['res','🔬 Research quality','#34466b']],start:{foc:35,res:35},
 R:[{ic:'👩‍🏫',c:['A teacher wants to act on this study.'],q:'What do you advise?',concept:'Classroom guidelines.',o:[
  [['Guidelines that restrict phone use during class and study sessions'],{foc:20},['The authors: the outcomes help practitioners create guidelines restricting phone use','during class and study.'],1],
  [['Require students to plan everything in phone apps'],{foc:-5},['Phone SRL use showed no link with GPA.'],0],
  [['Ignore phones: the link was weak'],{foc:-10},['Switching still costs efficiency.'],0]]},
 {ic:'📲',c:['A designer wants to help students.'],q:'What do you suggest?',concept:'Apps and settings.',o:[
  [['Apps or settings that limit use and reduce distraction during class or study'],{foc:15},['This "may be one of the best ways" to raise performance, the authors suggest.'],1],
  [['More notifications to remind students to study'],{foc:-10},['More notifications mean more switches.'],0],
  [['A faster phone'],{},['Speed does not reduce switching.'],0]]},
 {ic:'🔬',c:['A researcher plans a follow-up study.'],q:'What should she improve?',concept:'Measures.',o:[
  [['Add objective phone records and measure self-regulation of the learning process'],{res:20},['Use subjective and objective measures (real-time switching records), and measures built','on the learning process, not only behaviours.'],1],
  [['Use only a shorter self-report survey'],{res:-10},['Self-report was a limitation.'],0],
  [['Drop GPA as the outcome'],{res:-5},['Not what the authors recommend.'],0]]}],
 end:['Fewer switches during study; planning apps showed no link with grades.','Better research: objective records and process measures.']});


Object.assign(TT,{
'r-cpu-1':{fit:'The theme asks how phone use for self-regulated learning relates to performance. This reading tests the phone\'s harmful and helpful sides in one study.',
 key:'The study separates two uses of the same phone: <b>switching</b> to it during learning (multitasking) and using it to <b>organize</b> learning (self-regulated learning behaviour).',
 think:'A kitchen knife: the same tool can prepare a meal or cut your finger. The question is not "knife or no knife" but how it is used, and this study measures both uses.',
 tip:'Know both labels and their examples: CPU_Multitasking (checking or replying to texts, social media, e-mail, offers during class or study) versus CPU_SRLBehavior (alarm, calendar, notes, timer, Google Docs, calculator).'},
'r-cpu-2':{fit:'The theme asks how media multitasking affects performance. This step shows what was known about phones before this study.',
 key:'Earlier research is heavier on the harm side: phone use <b>during learning</b> and <b>social media</b> go with lower grades; the help side needs deliberate, wise use and is mixed.',
 think:'Sugar: harmless in small amounts at the right time, harmful in large amounts at the wrong time. When and how much matter more than whether.',
 tip:'Felisoni and Godoi (2018): 6.3 points lower per 100 minutes, about double during class or study. Li et al. (2015): night use unrelated. Bjornsen and Archer (2015): social media worse than texting.'},
'r-cpu-3':{fit:'The theme asks for the theories of media multitasking. Switch-load theory is this reading\'s explanation of the harm.',
 key:'Every switch has its own price, a <b>switch cost</b> in time and efficiency, which grows with complex, unfamiliar tasks and adds up over many switches.',
 think:'Changing gears while driving uphill. Each change costs a moment of momentum; on a steep, unknown road it costs more, and changing every few seconds wears you out.',
 tip:'Link the theories across readings: bottleneck (reading 1) says one task at a time; switch-load theory (reading 2) says what each switch between tasks costs.'},
'r-cpu-4':{fit:'The theme asks how phone activities can be categorized by self-regulation strategy. This step gives the authors\' categorization.',
 key:'Alarm, calendar and timer → self-instruction and self-monitoring (metacognitive); notes and Google Docs → selecting, structuring and creating learning environments (behavioural).',
 think:'A gym membership: it organizes when you go and keeps a log of your visits, but it does not lift the weights for you.',
 tip:'Expect a question that gives a phone activity and asks for the strategy type. Motivational strategies are about self-efficacy and autonomy; the authors name no phone activity for them.'},
'r-cpu-5':{fit:'The theme\'s questions are answered with evidence; this step shows how good that evidence is.',
 key:'Two self-report scales with different formats (switches per hour, 0–40; daily use, 1–4), self-reported GPA, Spearman correlations and a hierarchical regression.',
 think:'A bathroom scale and a tape measure: both reliable, but they measure different things on different units, so you cannot compare their numbers directly.',
 tip:'Cronbach\'s alpha is about reliability (items agree), not about results. Spearman\'s rho is nonparametric (rank orders). Hierarchical regression asks "beyond the background variables?"'},
'r-cpu-6':{fit:'The theme asks how phone multitasking and phone self-regulation relate to performance. This step gives the numbers.',
 key:'Multitasking: a weak negative correlation (ρ = −0.094) that does not hold as a predictor; self-regulated learning use: zero (ρ = 0.002); the two uses go together (ρ = 0.309).',
 think:'A faint footprint in sand: you can see something passed, but not how heavy it was, and once you account for the wind (other variables) it is hard to say who made it.',
 tip:'Read tables cell by cell: which variables, which number, which asterisk. Square a correlation to see how much it explains: 0.094² is under 1%.'},
'r-cpu-7':{fit:'The theme asks what roles self-regulated learning plays in media multitasking. This step explains why the phone as a tool did not raise grades.',
 key:'Phones may help <b>self-monitoring</b> (habits), but not <b>judgment</b> and <b>affective self-reaction</b>, so they regulate habits, not learning processes (Bandura, 1991).',
 think:'A fitness tracker counts your steps (monitoring) but does not tell you whether you trained well or make you proud of your effort (judgment and self-reaction).',
 tip:'Bandura\'s three subfunctions: self-monitoring, judgment, affective self-reaction. Limitations: one university and 75% women, self-report, correlational design.'},
'r-cpu-8':{fit:'The theme ends with strategies against the negative effects of media multitasking. This step gives this reading\'s practical answers.',
 key:'Limit switches during learning, through guidelines and distraction-limiting apps; and measure phone self-regulation of learning processes, with objective phone records.',
 think:'Turning a noisy open office into a quiet study room: fewer interruptions (guidelines, apps) help more than another planning tool.',
 tip:'Match each recommendation to the limitation it answers: objective records against self-report; diverse samples against one university; process measures against "habits, not learning".'}
});
Object.assign(GLOSS,{
cpum:['CPU_Multitasking','Switching back and forth between the cell phone and academic tasks during a class, lecture, lab or study session. Measured as switches per 60-minute session (0 to 40).'],
cpus:['CPU_SRLBehavior','Using the cell phone for self-regulated learning behaviours, such as an alarm, calendar, notes, timer, Google Docs, e-mail, texts or a calculator. Measured as daily use from 1 (never) to 4 (always).'],
swit:['Switch-load theory','Task-switching has a switch cost: time and efficiency lost by the switch itself. It grows for complex and unfamiliar tasks and adds up over many switches (Rubinstein et al., 2001).'],
alph:['Cronbach\'s alpha','A measure of internal consistency: whether the items of a scale measure the same thing. Closer to 1 is more reliable.'],
spear:['Spearman\'s rho','A nonparametric correlation based on rank orders; it does not assume normally distributed scores.'],
hreg:['Hierarchical regression','A regression that adds predictors in blocks, to test whether later variables explain the outcome beyond earlier ones.'],
band3:['Bandura\'s three subfunctions','Self-regulation works through self-monitoring, judgment of one\'s behaviour against standards, and affective self-reaction (Bandura, 1991).']
});
