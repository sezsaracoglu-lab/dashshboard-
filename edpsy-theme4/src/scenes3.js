/* ================= THEME 4 · READING 3 · SELF-CONTROL AND SMARTPHONE USE (Troll, Friese & Loschelder, 2021) ================= */
const ROWS=(S,rows,y0,h,gap)=>rows.map((p,i)=>{const on=DONE(S,p[0]),y=y0+i*(h+gap);return BX(14,y,612,h,on?p[4]:'#fff',on?p[3]:'#c9cfd9',1.5,10)+(on?`<text x="28" y="${y+h/2+4}" font-weight="700" font-size="11.5" fill="${p[3]}">${p[1]}</text><text x="${p[5]||200}" y="${y+h/2+4}" font-size="11" fill="#2f3542">${p[2]}</text>`:`<text x="320" y="${y+h/2+4}" ${mid} font-size="11" fill="#9aa3ad">${p[6]||'?'}</text>`)}).join('');

/* ---------- step 1 · the question ---------- */
(function(){
const R=[
 {k:'a',ic:'📸',lab:'a new Instagram notification',c:['While studying, Lea\'s phone lights up with a new','Instagram notification. (our example)'],pick:'now',cue:'Tap the plate this reward belongs on',say:`<b>Immediate reward:</b> social networking, communication, news and games tempt right now (Oulasvirta et al., 2012).`},
 {k:'b',ic:'🎓',lab:'a better grade in June',c:['If Lea keeps studying, her exam grade at the end of','the semester will be better. (our example)'],pick:'later',cue:'Tap the plate this reward belongs on',say:`<b>Distal reward:</b> studying offers only far-off rewards, such as a higher GPA at the end of the semester.`},
 {k:'c',ic:'💬',lab:'a WhatsApp chat with friends',c:['A friend asks in WhatsApp whether Lea is coming to','the party tonight. (our example)'],pick:'now',cue:'Tap the plate this reward belongs on',say:`<b>Immediate:</b> a message can be answered now, and the reward of contact comes at once.`},
 {k:'d',ic:'📈',lab:'mastering the material',c:['Understanding the chapter well enough to explain it.','(our example)'],pick:'later',cue:'Tap the plate this reward belongs on',say:`<b>Distal:</b> understanding and good grades pay off later, which is why studying needs self-control.`},
 {k:'m',ic:'🍬',c:['In the marshmallow test, children could have one marshmallow','now, or two if they waited.'],q:'Which children preferred to wait?',o:[['Children with higher','self-control'],['Children who were','most hungry'],['There was no','difference']],say:`Children with higher self-control preferred the larger, delayed reward (Mischel et al., 1989). The authors call the phone <b>the marshmallow of the digital age</b> (after Markowitz et al., 2019).`},
 {k:'t',ic:'🧠',c:['Trait self-control is a stable ability…'],q:'…to do what?',o:[['Override impulses, and start or','persist in boring or hard tasks'],['Do several tasks at','the same time'],['Remember more','information']],say:`<b>Trait self-control</b>: the ability to override impulses, and to make oneself initiate or persist in boring, difficult or disliked activity (Carver, 2019).`},
 {k:'g',ic:'❓',c:['Self-control robustly predicts better grades','(Duckworth & Seligman, 2005).'],q:'What is still unknown, according to the authors?',o:[['How people high in self-control','reach long-term goals'],['Whether self-control','exists'],['Whether grades can','be measured']],say:`It is not conclusively known <b>how</b> people high in self-control reach long-term goals more effectively (Galla &amp; Duckworth, 2015). This research tests whether phone use is part of the route.`}];
SEQ('q3Scene','q3Out',{title:'The marshmallow of the digital age',hook:'Hook: a small reward now, or a bigger one later?',unit:'Card',
 draw(S){let s=TWOBIN(S,R,['now','later'],['📱 NOW: what the phone offers','🎓 LATER: what studying offers'],['#c0392b','#2f8a57'],['#fbecea','#e2f1e6'],58,112);
  s+=PIL(14,184,300,DONE(S,'m')?'🍬 one now · 🍬🍬 two later (Mischel et al., 1989)':'the marshmallow test: ?',DONE(S,'m')?'#a8854a':'#b0b6bf',DONE(S,'m')?'#f6eedd':'#fff');
  s+=PIL(326,184,300,DONE(S,'t')?'🧠 trait self-control: override impulses':'trait self-control: ?',DONE(S,'t')?'#6d5a9e':'#b0b6bf',DONE(S,'t')?'#efeaf7':'#fff');
  s+=`<text x="320" y="236" ${mid} class="t-s">${DONE(S,'g')?'The open question: HOW does self-control lead to better grades? Through the phone?':'58 phone checks a day, about 3 hours (MacKay, 2019)'}</text>`;return s},
 rounds:R,end:['The phone offers small rewards now, studying offers bigger ones later:','every study session is a small marshmallow test.'],
 endOut:`<b>🏁 Two goals:</b> link trait self-control to phone distraction and problematic use (Studies 1 and 2), then test whether phone use explains why self-control goes with better grades (Study 3).`,extras:[]});
})();

/* ---------- step 2 · three aspects ---------- */
PRED('th3Scene',{title:'Predict the routes from self-control to grades',hook:'Hook: how and how much',role:'Troll et al.',
 R:[{c:['Meta-analysis (Steel, 2007): how are trait self-control and procrastination','related?'],q:'Predict the correlation.',concept:'Self-control and procrastination.',
  o:[['r = −0.58: strong and negative',1],['r = +0.58: strong and positive',0],['r = 0: unrelated',0]],
  bars:[['|r| self-control–procrastination',58,'#c0392b','−0.58']],max:70,barNote:'Bars show the size of r × 100; the sign is in the label.',
  say:['A robust negative correlation, r = −0.58: the lower the self-control, the more procrastination.']},
 {c:['How is procrastination related to academic performance?'],q:'Predict.',concept:'Procrastination and grades.',
  o:[['Negatively (r = −0.13 to −0.22)',1],['Positively',0],['Not at all',0]],
  bars:[['Kim and Seo (2015)',13,'#c0392b','−0.13'],['Richardson et al. (2012)',22,'#c0392b','−0.22']],max:70,barNote:'Bars show the size of r × 100.',
  say:['Procrastination goes with poorer performance: r = −0.13 and r = −0.22.']},
 {c:['Johannes et al. (2019): participants put their own phone visibly on the table,','with notifications switched off.'],q:'What happened to reported distraction?',concept:'Placement matters.',
  o:[['It was higher',1],['It was lower',0],['No change',0]],
  bars:[['Phone out of sight',35,'#c9cfd9',''],['Phone visible, notifications off',60,'#c0392b','higher distraction']],barNote:'Illustrative bars.',
  say:['Higher distraction even with notifications off: hence placement habits (phone in a bag) as','one beneficial habit, and setting habits (sound off) as the other.']}],
 end:['Self-control → less procrastination → better grades (expected).','Placement may matter more than settings.']});


/* ---------- step 3 · Study 1 ---------- */
GRAPH('s1Scene',{title:'Read Study 1: what keeps students from studying?',hook:'Hook: the top distractions',
 R:[{c:['17 sources rated from 1 (not at all) to 7 (a lot). Bars: the top four means.','Msgs = private messages; Tired = fatigue; Topic = lack of enthusiasm for the topic.'],q:'Which graph shows the real top four?',a:1,concept:'Sources of distraction.',
   g:[{max:7,bars:[['Social',5.15,'#34466b','5.15'],['Tired',4.98,'#34466b','4.98'],['Msgs',4.85,'#34466b','4.85'],['Topic',4.47,'#34466b','4.47']]},{max:7,bars:[['Msgs',5.15,'#c0392b','5.15'],['Tired',4.98,'#34466b','4.98'],['Topic',4.85,'#34466b','4.85'],['Social',4.47,'#34466b','4.47']]},{max:7,bars:[['Games',5.15,'#34466b','5.15'],['Msgs',4.98,'#34466b','4.98'],['Tired',4.85,'#34466b','4.85'],['Social',4.47,'#34466b','4.47']]}],
   say:['Private messages first (5.15), then fatigue (4.98), lack of enthusiasm for the topic (4.85)','and social media (4.47). Gaming was last (1.88).'],note:'Means as reported.'},
  {c:['Devices rated 0 (never distracts me) to 100 (distracts me constantly).'],q:'Which graph shows the real device ratings?',a:0,concept:'Devices.',
   g:[{max:100,bars:[['Phone',69.79,'#c0392b','69.79'],['Laptop',56.14,'#34466b','56.14'],['TV',35.62,'#34466b','35.62'],['Tablet',13.84,'#34466b','13.84']]},{max:100,bars:[['Phone',35.62,'#c0392b','35.62'],['Laptop',69.79,'#34466b','69.79'],['TV',56.14,'#34466b','56.14'],['Tablet',13.84,'#34466b','13.84']]},{max:100,bars:[['Phone',50,'#c0392b','50'],['Laptop',50,'#34466b','50'],['TV',50,'#34466b','50'],['Tablet',50,'#34466b','50']]}],
   say:['Smartphone 69.79, significantly more than laptop (56.14), TV (35.62) and tablet (13.84), also','after a Bonferroni correction.'],note:'Means as reported.'}],
 end:['Private messages and the smartphone top the list.','Lower self-control went with more distraction overall (r = −.47).']});


/* ---------- step 4 · Study 2 ---------- */
PRED('s2Scene',{title:'Predict Study 2: which problems go with low self-control?',hook:'Hook: frequent is not the same as linked',role:'Troll et al.',
 R:[{c:['"I am increasingly dependent on my smartphone to gather information" had the','highest mean (5.66).'],q:'How strongly is it related to self-control?',concept:'Frequent, but weakly linked.',
  o:[['Weakly (r = −.11)',1],['Strongly (r = −.60)',0],['Medium (r = −.35)',0]],
  bars:[['|r| with self-control',11,'#c9cfd9','−.11']],max:60,barNote:'Bars show the size of r × 100.',
  say:['Weak: the most frequent problem is not the one most linked to self-control.']},
 {c:['"I use my smartphone to actively keep myself from more pressing things"','(M = 4.50).'],q:'How strongly is it related to self-control?',concept:'Smartphone procrastination.',
  o:[['Medium (r = −.38)',1],['Not at all',0],['Positively',0]],
  bars:[['|r| with self-control',38,'#a8854a','−.38']],max:60,barNote:'Bars show the size of r × 100.',
  say:['Medium: r = −.38. Together with "I waste an unnecessary amount of time" (r = −.35), handed','on to Study 3 as procrastination and amount of use.']},
 {c:['Which item had the strongest link with self-control in the whole table?'],q:'Choose.',concept:'Strongest link.',
  o:[['"I am jittery and can\'t concentrate for long"',1],['"I feel stressed because I can be reached"',0],['"I am dependent on it for information"',0]],
  bars:[['Jittery, can\'t concentrate',46,'#c0392b','−.46'],['Stressed by reachability',9,'#c9cfd9','−.09 (n.s.)']],max:60,barNote:'Bars show the size of r × 100.',
  say:['Jittery: r = −.46, the strongest; being reachable (r = −.09) was not significant.']}],
 end:['Frequent problems are not always the ones linked to self-control.','Study 3 tests procrastination and amount of use.']});


/* ---------- step 5 · Study 3 method ---------- */
ORD('m3Scene',{title:'Build the timeline of Study 3',hook:'Hook: an exam period, week by week',
 R:[{q:'Put Study 3\'s measurements in time order',concept:'The design.',items:[
   ['📝 Trait self-control questionnaire','calendar week 3, then install the app','The study starts with the first questionnaire.'],
   ['📱 App tracks screentime and pickups','weeks 3–6, 24 days of study','Tracking runs during the study weeks.'],
   ['🖊 Exams and term papers','weeks 7–13','The exam period follows the tracking weeks.'],
   ['🔙 Second questionnaire','week 14: procrastination and habits, looking back','The retrospective questionnaire comes after the exams.'],
   ['🏛 GPA from the examination office','official grades, later','Objective grades come last.']],
  say:['Screentime and pickups (app) and GPA (office) were objective; self-control, procrastination,','habits and study time were self-reports.']}],
 end:['Objective: screentime, pickups, GPA. Self-report: the rest.','Habits were reported looking back on the study period.']});


/* ---------- step 6 · results (Table 3) ---------- */
JUDGE('r3Scene',{title:'What predicted grades? Helps, hurts, or no link',hook:'Hook: Table 3, all phone measures at once',role:'Troll et al.',q:'In Study 3, how did this relate to GPA?',
 cats:[['study','📈 Helped: positive and significant','#2f8a57','#e2f1e6'],['theory','📉 Hurt: negative and significant','#c0392b','#fbecea'],['wrong','➖ No significant link','#6b7280','#f1f2f4']],
 R:[{claim:['Phone procrastination'],a:'theory',concept:'β = −0.23, p = .028.',why:['More procrastination with the phone, worse academic performance.']},
 {claim:['Placement habits','(phone in a bag or another room)'],a:'study',concept:'β = 0.21, p = .041.',why:['More beneficial placement habits, better performance.']},
 {claim:['Setting habits','(sound off, do-not-disturb, switched off)'],a:'wrong',concept:'β = −0.03, p = .782.',why:['Silencing the phone was not enough.']},
 {claim:['Screentime, measured objectively','by the app'],a:'wrong',concept:'β = −0.03, p = .827.',why:['The how much did not matter beyond the other measures.']},
 {claim:['Pickups per day'],a:'wrong',concept:'β = 0.19, p = .078.',why:['Not significant.']},
 {claim:['Trait self-control on its own','(simple regression)'],a:'study',concept:'β = 0.22, p = .025.',why:['Higher self-control, better GPA (Duckworth &amp; Seligman, 2005).']}],
 end:['How you use the phone mattered (procrastination, placement); how much did not.','Silent mode alone was not enough.']});


/* ---------- step 7 · mediation ---------- */
(function(){
const R=[
 {k:'x',ic:'🗺️',c:['In the mediation model, trait self-control is X and GPA','is Y. What are procrastination and placement habits?'],q:'Choose.',o:[['Mediators: steps in','between X and Y'],['Control variables'],['Outcomes']],say:`<b>Mediators</b> (M): X → M → Y. They were chosen because they predicted GPA in Table 3. Analysis: PROCESS Model 4, 5,000 bootstrap samples.`},
 {k:'tot',ic:'🔀',c:['How much of the total effect of self-control on GPA','runs through the two mediators together?'],q:'Predict.',o:[['53.22%: more than half'],['About 5%'],['100%']],say:`Total indirect effect β = 0.12, bias-corrected CI [0.02, 0.22]: significant, and <b>53.22%</b> of the total effect.`},
 {k:'pro',ic:'⏳',c:['Which route carries the larger share?'],q:'Choose.',o:[['Procrastination (39.36%)'],['Placement habits (13.81%)'],['Exactly equal']],say:`<b>Procrastination 39.36%</b>, placement habits 13.81%. But the contrast between the two was <b>not significant</b>, so the difference is descriptive.`},
 {k:'dir',ic:'➡️',c:['With both mediators in the model, what happens to the','direct effect of self-control on GPA?'],q:'Choose.',o:[['No longer significant','(b = 0.10, p = .342)'],['It doubles'],['It turns negative']],say:`The <b>direct effect</b> is no longer significant (b = 0.10, p = .342): the phone routes take over much of the link.`},
 {k:'cau',ic:'⚖️',c:['A classmate concludes: "So procrastination causes the','self-control advantage."'],q:'What do the authors say?',o:[['Caution: a statistical mediator','is not proof of a cause'],['Yes, that is proven'],['Mediation shows','the reverse']],say:`The authors urge caution: the design cannot show whether the mediators are <b>true causes</b> (Fiedler et al., 2011); experiments are needed.`}];
SEQ('md3Scene','md3Out',{title:'The route map: self-control → phone → grades',hook:'Hook: more than half the traffic goes through the phone',unit:'Card',
 draw(S){const x=DONE(S,'x');let s=BX(14,128,128,54,'#efeaf7','#6d5a9e',1.8,14)+`<text x="78" y="150" ${mid} font-weight="700" font-size="11.5" fill="#6d5a9e">X · 🧠 trait</text><text x="78" y="167" ${mid} font-weight="700" font-size="11.5" fill="#6d5a9e">self-control</text>`+BX(498,128,128,54,'#e3ecf7','#34466b',1.8,14)+`<text x="562" y="160" ${mid} font-weight="700" font-size="11.5" fill="#34466b">Y · 🎓 GPA</text>`;
  [['⏳ procrastination',62,'#c0392b','#fbecea','39.36%','pro'],['📍 placement habits',196,'#2f8a57','#e2f1e6','13.81%','pro']].forEach(m=>{const on=x;s+=`<path d="M142 150 L232 ${m[1]+20}" stroke="${on?m[2]:'#c9cfd9'}" stroke-width="2.4"/><path d="M408 ${m[1]+20} L498 150" stroke="${on?m[2]:'#c9cfd9'}" stroke-width="2.4"/>`+BX(232,m[1],176,40,on?m[3]:'#fff',on?m[2]:'#c9cfd9',1.6,12)+`<text x="320" y="${m[1]+18}" ${mid} font-weight="700" font-size="11.5" fill="${on?m[2]:'#9aa3ad'}">${on?'M · '+m[0]:'M ?'}</text><text x="320" y="${m[1]+33}" ${mid} font-size="10.5" fill="#2f3542">${DONE(S,m[5])?m[4]+' of total':''}</text>`});
  const dr=DONE(S,'dir');s+=`<path d="M142 156 L498 156" stroke="${dr?'#9aa3ad':'#34466b'}" stroke-width="2" stroke-dasharray="${dr?'5 5':'0'}"/>`+BX(250,140,140,30,'#fff',dr?'#9aa3ad':'#c9cfd9',1.2,10)+`<text x="320" y="160" ${mid} font-size="10.5" font-weight="700" fill="${dr?'#6b7280':'#9aa3ad'}">${dr?'direct: b = 0.10 ns':'direct route ?'}</text>`;
  s+=`<text x="320" y="252" ${mid} class="t-s">${DONE(S,'tot')?'Total indirect β = 0.12 [0.02, 0.22]: 53.22% of the total effect':'Figure 2, p. 8 · effects from the text, p. 7'}${DONE(S,'cau')?' · not proof of cause':''}</text>`;return s},
 rounds:R,end:['More than half of the self-control advantage runs through the phone routes;','the direct route is no longer significant. A route map, not a proof of cause.'],
 endOut:`<b>🏁 Mediation, in plain words:</b> students high in self-control procrastinate less with their phone and keep it out of reach, and those go with better grades. Our note: the separate route intervals just include zero; the total indirect effect is the clearly significant one.`,extras:[]});
})();

/* ---------- step 8 · conclusion and strategies ---------- */
ACT('im3Scene',{title:'What to do with it',hook:'Hook: out of reach, out of sight',role:'📚 You coach students through an exam period.',unit:'Decision',
 meters:[['foc','🎯 Study focus','#2f8a57'],['evd','🔬 Evidence-based','#34466b']],start:{foc:35,evd:35},
 R:[{ic:'📵',c:['Lea studies with her phone face down on the desk, sound off.'],q:'What do you advise?',concept:'Placement habits.',o:[
  [['Put it in a bag or another room: out of reach and sight'],{foc:20,evd:10},['Placement habits predicted better grades; setting habits did not (the authors\' interpretation,','after Duckworth et al., 2016).'],1],
  [['Keep it face down: silent mode is enough'],{foc:-5},['Setting habits were not significant.'],0],
  [['Keep it visible to stay calm'],{foc:-10},['A visible phone increases distraction (Johannes et al., 2019).'],0]]},
 {ic:'⏳',c:['Omar sets an app limit to cut his daily screentime by an hour.'],q:'What does the study suggest?',concept:'How, not how much.',o:[
  [['Watch when the phone replaces the task, not only daily minutes'],{foc:15,evd:10},['Screentime and pickups did not predict grades; phone procrastination did.'],1],
  [['Minutes are all that matter'],{evd:-10},['Screentime was not significant.'],0],
  [['Count pickups only'],{evd:-5},['Pickups were not significant either.'],0]]},
 {ic:'🔬',c:['A researcher wants to know whether the habits really cause better grades.'],q:'Which study should she run?',concept:'Causal tests.',o:[
  [['A randomized intervention training self-control strategies'],{evd:20},['The authors call for intervention studies, e.g. goal-setting or implementation intentions','(Gollwitzer, 1999); mediation alone is not proof of cause.'],1],
  [['Another one-off survey'],{evd:-5},['Cannot show cause.'],0],
  [['A bigger correlation study'],{evd:-5},['Still not causal.'],0]]}],
 end:['Out of reach and sight beats silent mode.','Watch how the phone is used while studying, not only minutes.']});

Object.assign(TT,{
'r-sc-1':{fit:'The theme asks what role self-control plays in media use and achievement. This reading puts the person, and her self-control, at the centre.',
 key:'Trait self-control predicts better grades, but <b>how</b> is unclear. The phone, like the marshmallow, offers small rewards now against bigger ones later.',
 think:'A bakery next to the gym: the cake is there now, the fitness comes in months. Every study session with a phone is that walk past the bakery.',
 tip:'Know the definition of trait self-control (override impulses; initiate or persist in boring, difficult or disliked activity; Carver, 2019) and the marshmallow comparison.'},
'r-sc-2':{fit:'The theme asks for strategies against the negative effects of phone use. This step gives the three routes those strategies could act on.',
 key:'Three routes: <b>procrastination</b> (hinders), beneficial <b>habits</b> (help), and the <b>amount</b> of use (expected to hinder), measured objectively.',
 think:'Keeping no sweets at home instead of resisting them every evening: people high in self-control arrange their world so they need less willpower.',
 tip:'Procrastination is a voluntary delay despite expecting to be worse off (Steel, 2007). Placement habits are about where the phone is; setting habits about how it is set.'},
'r-sc-3':{fit:'The theme asks how media use affects learning. Study 1 places the phone among all the things that keep students from studying.',
 key:'Private messages are the top distraction (5.15), the smartphone the most distracting device (69.79/100), and lower self-control goes with more distraction (r = −.47).',
 think:'A shop window display: the brightest item draws the most eyes, and some passers-by stop at every window.',
 tip:'Read Table 1 by its two columns: the mean shows how distracting a source is; r shows how strongly it is linked to self-control. They are different questions.'},
'r-sc-4':{fit:'The theme asks what role self-control plays in phone use. Study 2 shows which problems go with low self-control.',
 key:'Most frequent problem: dependence for information (5.66, r = −.11). Most linked to self-control: feeling jittery (r = −.46). Wasting time (−.35) and avoiding tasks (−.38) go to Study 3.',
 think:'A doctor\'s waiting room: the most common complaint (a cold) is not the one that tells you most about the patient\'s underlying condition.',
 tip:'Frequency (mean) and link with self-control (r) are different things; the overall problem score correlated r = −.41.'},
'r-sc-5':{fit:'The theme\'s questions need strong evidence; Study 3 is the strongest design of the three studies in this reading.',
 key:'A time order (self-control first, phone tracking during preparation, grades last) with <b>objective</b> screentime, pickups and GPA; procrastination and habits are retrospective self-reports.',
 think:'A fitness tracker on your wrist instead of guessing your steps: the count is objective, but it does not say why you walked.',
 tip:'Expect a question on which measures were objective (app, examination office) and which self-reported; and on why table and pocket placement were reverse-scored.'},
'r-sc-6':{fit:'The theme asks how phone use relates to achievement. Table 3 answers: the how, not the how much.',
 key:'Self-control → GPA β = 0.22. In Model 1: procrastination −0.23*, placement 0.21*; setting habits, screentime and pickups not significant; R² = 13.5%.',
 think:'Two people both spend two hours in a kitchen: one cooks, one snacks. Counting the hours tells you nothing; what they do there does.',
 tip:'Read each beta as a link beyond the other predictors. Screentime not significant is a favourite trap. Model 2 is a robustness check with study time.'},
'r-sc-7':{fit:'The theme asks for the role of self-control in media use and achievement. The mediation analysis is this reading\'s answer.',
 key:'Total indirect effect 53.22% (procrastination 39.36%, placement 13.81%; the difference not significant); the direct effect is no longer significant (p = .342).',
 think:'Traffic from one city to another: most cars take the two ring roads (the mediators), and the road straight through town is now nearly empty.',
 tip:'Mediation: X → M → Y. "Direct effect no longer significant" means the mediators carry the link statistically; it does not prove cause (Fiedler et al., 2011).'},
'r-sc-8':{fit:'The theme ends with strategies and guidelines for responsible phone use. This step turns the findings into practice.',
 key:'Phones out of reach and sight, watch the escape moment, build habits instead of relying on willpower; causal proof needs randomized interventions.',
 think:'Locking the biscuit tin and putting the key in another room: you do not have to be strong at 10 pm, because you decided at 6 pm.',
 tip:'Link the readings: switch costs (reading 2), scattered attention and self-regulation (reading 1), and placement habits and procrastination (reading 3) all point to keeping the phone away during learning.'}
});
Object.assign(GLOSS,{
tsc:['Trait self-control','A stable ability to override impulses, and to make oneself start or keep going with boring, difficult or disliked activities (Carver, 2019).'],
proc:['Procrastination','Voluntarily delaying an intended course of action despite expecting to be worse off for the delay (Steel, 2007).'],
habit:['Habit','Behaviour started automatically by situational cues, developed by repeating an activity under stable conditions (Wood, 2017).'],
medi2:['Mediation','A test of whether the effect of X on Y runs partly through a step in between (M): X → M → Y, split into an indirect and a direct effect.']
});
