# Theme 4 · Reading 2 · Joshi, Woodward & Woltering (2023) · v2 teaching cards
# uses A, SO, BR, QS, RECAP, TL from r1_cards.py
STEPS2=[]

# ---------- 1 ----------
STEPS2.append(dict(t='The question',k='Who wrote it, and the question: does the phone only harm, or can it also help?',
h2='Harm or help? Two things a phone can do during academic work',
vq='What do the authors want to find out, and what are the two kinds of cell phone use they compare?',
scene='q2Scene',cap='Our scene on the introduction and "Emerging mechanisms" (pp. 27071–27074). The phone activities come from the authors\' two scales (Appendix B); the student is our example.',
guide=['A phone activity appears.','<b>Sort it:</b> is it switching to the phone during class or study (multitasking), or using the phone to organize your learning (self-regulated learning behaviour)?','The two columns fill up; read why after each one.'],
cards=[QS('Is a phone during academic work only a distraction, or can it also be a tool that helps students regulate their learning?',
 'Reading 1 showed the cost of media multitasking and ended with self-regulation as the answer. This reading tests both sides on the phone itself, in one study: the harmful use (switching to the phone in class) and a possibly helpful use (the phone as a self-regulation tool). It answers the theme\'s question about how phone use for self-regulated learning relates to performance.',
 ['Who wrote it, and what kind of study it is','Why phones matter for students','The two kinds of phone use, defined','The two research questions']),
('Who wrote it, and what kind of study is this?',
 '<p>'+A('A survey study of 525 undergraduates at one large US university, by Joshi, Woodward and Woltering (2023).')+
 'Suresh C. Joshi, Jay Woodward and Steven Woltering (Department of Educational Psychology, Texas A&amp;M University; Joshi also at the University of Petroleum and Energy Studies, India) published it in <i>Current Psychology</i> (2023, volume 42, pages 27071–27087). Students filled in online questionnaires about their phone use and their grades. It is a <b>correlational</b> study: it measures how things go together, not what causes what. The authors abbreviate cell phone use as <b>CPU</b>; we write "phone use" where we can.'+
 SO('remember from the start: a survey can show links, not causes. The authors say so themselves at the end.')+BR('Next: why phones matter so much for students.')+'</p>'),
('Why do phones matter so much for students?',
 '<p>'+A('Because students use them for hours a day, also for study, and believe they help, while research links them to lower grades.')+
 'College students spend 8 to 10 hours a day on their phones, women (10 h) more than men (8 h) (Roberts et al., 2014), and this rose by 20 to 30% on average during the COVID-19 pandemic (Meyer et al., 2020). Over two-thirds of students use phones to complete academic tasks (Jacobsen &amp; Forste, 2011), and 83% use them "for course-related activities" in one or more courses (Seilhamer et al., 2018). Students are positive: 71% believe phone use for learning makes them more productive (Fernandez, 2018), and 94% want to use phones in class (Kelly, 2017). <b>But</b> in Tossell et al. (2015), students who first thought a smartphone would help their studies later found it more of a distraction than a help. Lower academic achievement has been linked to phone use inside and outside the classroom (Le Roux &amp; Parry, 2021; Rosen et al., 2013).'+
 SO('students like their phones for learning, but the evidence on what phones do to learning points both ways. That is the gap this study wants to close.')+BR('Next: the two kinds of phone use the authors separate.')+'</p>'),
('What are the two kinds of phone use?',
 '<p>'+A('Phone multitasking (switching to the phone during class or study) and phone use for self-regulated learning behaviour (using the phone to organize your learning).')+
 'Earlier research mixed positive and negative phone use together. The authors separate two <b>mechanisms</b> (ways in which phone use could affect grades):'+
 TL([('Harm','<b>CPU_Multitasking</b>: switching back and forth between the phone and academic tasks during a class, lecture, lab or study session. Expected to relate <b>negatively</b> to performance.'),('Help','<b>CPU_SRLBehavior</b>: using the phone for self-regulated learning behaviours such as an alarm, calendar, calculator, notes, Google Docs, timer, e-mails and texts. Expected to relate <b>positively</b> to performance.')])+
 '<i>Our example:</i> during a lecture Lea checks Instagram three times (multitasking); that evening she uses her phone calendar to plan her study week (self-regulated learning behaviour). Same phone, two very different uses.'+
 SO('the study does not ask "phone: yes or no?" but "phone for what?", the same distinction as on-task versus off-task in reading 1.')+BR('Next: the two research questions.')+'</p>'),
('What are the two research questions?',
 '<p>'+A('How does each kind of phone use correlate with academic performance?')+
 TL([('RQ1','How does the frequency of phone checking during a class, lecture, lab or study session (CPU_Multitasking) correlate with undergraduates\' academic performance?'),('RQ2','How does the use of phones for self-regulated learning behaviours (CPU_SRLBehavior) correlate with undergraduates\' academic performance?')])+
 'The authors also want to "uncover theoretical mechanisms": each kind of use is tied to its own theory, which the next steps explain.'+
 SO('two uses, two questions, two theories, and in the end two very different answers.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('This survey study separates harmful phone use (multitasking) from possibly helpful phone use (self-regulated learning behaviour) and asks how each relates to grades.',
 [('Who and what?','Joshi, Woodward and Woltering (2023), Current Psychology: a correlational survey of 525 undergraduates.'),('Why phones?','8 to 10 hours a day; 83% use them for courses; students think phones help; research links phone use to lower achievement.'),('Two kinds?','CPU_Multitasking (switching during class or study, expected negative) and CPU_SRLBehavior (alarm, calendar, notes and so on, expected positive).'),('Research questions?','How each kind of use correlates with academic performance.')],
 'classify a described phone activity as multitasking or self-regulated learning behaviour; recognize that a correlational survey cannot show cause.',
 'Next step: ② what earlier studies found, on both sides.'))],
trap=('Using the phone during study is always phone multitasking.','Only switching back and forth between the phone and the academic task counts as CPU_Multitasking. Using the phone to plan, take notes or set a study timer is CPU_SRLBehavior.')))

# ---------- 2 ----------
STEPS2.append(dict(t='What was known',k='The literature review: negative and positive aspects of phone use',
h2='What earlier studies found: the phone costs grades, and sometimes helps',
vq='What did earlier research find about the negative and positive sides of students\' phone use?',
scene='lt2Scene',cap='Our scene on the literature review (pp. 27072–27074). Every finding is a study the authors cite; the two piles are our way of sorting them.',
guide=['Read the earlier finding.','<b>Decide</b> whether it shows a negative side or a positive side of phone use.','The two piles grow; watch which one is heavier.'],
cards=[QS('Before this study, what did research say about phones and grades?',
 'Every study builds on earlier ones. The authors review both sides: findings that phones cost grades, and findings that phones can help. Knowing both sides makes the hypotheses in step 3 and 4 logical.',
 ['How phone use relates to grades','When and where it costs most','What students do and believe in class','The positive side']),
('How does phone use relate to grades?',
 '<p>'+A('Negatively: more phone use, especially during class or study, goes with lower grades.')+
 'In Felisoni and Godoi (2018), academic achievement dropped by <b>6.3 points</b> (on a 0–100 scale) for every 100 minutes of phone use, and phone use during class or study time had almost <b>double</b> the impact of phone use in free time. Lepp et al. (2015) found that in-class phone use and phone use at night were negatively related to overall GPA, after controlling for demographics, self-efficacy and high school GPA. Frequent checking of notifications and long hours of texting, social networking and gaming are potential causes of declining performance (Hong et al., 2012; Rosen et al., 2013); notifications from texting, social media and gaming drive daily phone hours (Jacobsen &amp; Forste, 2011).'+
 SO('the cost is clearest when the phone is used while learning, which is exactly what the study calls multitasking.')+BR('Next: does it matter when and what?')+'</p>'),
('Does it matter when, and for what, the phone is used?',
 '<p>'+A('Yes: use during class or study hurts, some other uses do not, and social media hurts more than texting.')+
 'Phone use during class or study related negatively to GPA, while phone use at night was unrelated to performance in Li et al. (2015) (note that Lepp et al., 2015, did find a negative link for night use). Daily in-class phone use was negatively associated with test scores, irrespective of the actual in-class phone time (Bjornsen &amp; Archer, 2015). Texting and Facebook use during academic tasks went with lower overall GPA (Junco &amp; Cotten, 2012), and social media use such as Facebook and Twitter affected GPA more severely than texting (Bjornsen &amp; Archer, 2015), possibly because students spend more time on social media (Wood, 2018).'+
 SO('"phone use" is not one thing. When (during learning) and what (social media) matter, which is why the authors measure a specific kind of use.')+BR('Next: what do students actually do and believe in class?')+'</p>'),
('What do students do and believe about phones in class?',
 '<p>'+A('Almost all bring a phone, few leave class to check it, most are not bothered by others\' phones, and many think phones help them learn.')+
 'Almost all students bring their phones to class (Tindell &amp; Bohlander, 2012), most on vibrate or silent (Berry &amp; Westfall, 2015). Of the 10.3% of students who leave the classroom for some reason, 32% said they had an emergency and 24% that they were bored or "just had to check"; 89.7% do not leave just to check notifications (Pettijohn et al., 2015). Students text in class to check for emergencies, out of boredom, and to resolve conflicts. 90 to 97% notice classmates\' phone use, and about 77% are not bothered by it. One-third of students believe classroom phone use improved their ability to learn and retain information (Kelly, 2017).'+
 SO('phone use in class feels normal and harmless to students, which is part of why it is hard to change (reading 1 found the same misjudgement).')+BR('Next: the positive side of phone use.')+'</p>'),
('What is the positive side?',
 '<p>'+A('Accessibility, easy information and communication, and better self-efficacy when phones are used on purpose as learning tools.')+
 'The positive aspects in the literature: <b>accessibility and mobility</b>, an "anytime-anywhere" device (Zhang et al., 2014; Lepp et al., 2014); easy <b>information gathering and communication</b> (Chen &amp; Ji, 2015; Lepp et al., 2015); and psychological gains: in <b>Han and Yi (2018)</b>, students\' intentions to use phones for learning improved their self-efficacy, which in turn improved their achievement. Students with high self-efficacy who use phones judiciously for academic tasks benefited more. The authors sum it up: phone use helps performance when used wisely, and harms it with misuse or overuse. Empirical studies of phone use for self-regulated learning mostly support a positive relationship (Han &amp; Yi, 2018; Troll et al., 2021), but some find no relationship (Hartley et al., 2020).'+
 SO('the positive side exists but is thinner and less consistent. Reading 3 (Troll et al., 2021) is one of the studies cited here.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Earlier research links phone use, especially during learning and on social media, to lower grades, and finds a thinner, mixed positive side when phones are used wisely.',
 [('Phone use and grades?','6.3 points lower per 100 minutes, about double during class or study (Felisoni &amp; Godoi, 2018); in-class use and lower GPA after controls (Lepp et al., 2015).'),('When and what?','In-class use hurts; night use was unrelated in Li et al. (2015); social media hurts more than texting (Bjornsen &amp; Archer, 2015).'),('In class?','Almost all bring phones; 89.7% do not leave to check; about 77% not bothered by others\' phones.'),('Positive side?','Accessibility, information, communication; intentions to use phones for learning improved self-efficacy and achievement (Han &amp; Yi, 2018); mixed evidence for phone use and self-regulated learning.')],
 'place an earlier finding on the negative or positive side; explain why the moment of use matters.',
 'Next step: ③ the theory behind the harm: switch-load theory.'))],
trap=('Earlier research shows that all phone use lowers grades.','Earlier research shows that use during class or study, and social media use, go with lower grades; phone use at night was unrelated in one study, and wise use for learning can help.')))

# ---------- 3 ----------
STEPS2.append(dict(t='Switch-load theory',k='The theory behind the harm: switch-load theory, and hypothesis 1',
h2='Why switching to the phone costs: switch-load theory',
vq='What does switch-load theory say, why should phone multitasking relate to lower grades, and what is hypothesis 1?',
scene='swScene',cap='Our drawing of "Underlying theory for CPU multitasking" (p. 27074), after Rubinstein, Meyer and Evans (2001) as the authors describe them. The timeline and the tasks are our illustration.',
guide=['A study session starts on the timeline.','<b>Predict</b> what each switch to the phone costs, and when the cost grows.','Watch the lost time pile up on the timeline.'],
cards=[QS('Why would switching to your phone during class or study lower your grades?',
 'Reading 1 explained the cost of multitasking with limited attention and the bottleneck. This reading uses a close relative: switch-load theory. It is the theory behind the first hypothesis.',
 ['What a switch cost is','When switch costs grow','How this leads to hypothesis 1']),
('What is a switch cost?',
 '<p>'+A('A switch cost is the time and efficiency you lose each time you switch between tasks.')+
 'The authors base the harm of phone multitasking on <b>switch-load theory</b> (Adler &amp; Benbunan-Fich, 2013; Rubinstein, Meyer &amp; Evans, 2001). Students switch back and forth between the phone and the academic task. Each switch brings <b>time loss</b> and a <b>switch cost</b>: the loss of efficiency in responding, caused by the switch itself. Task switching <b>dilates</b> (stretches) response time, even when switching between two predictable tasks, and that lowers productivity. <i>Our example:</i> every time you come back from your phone to a text, you need a moment to find your place and your thought again.'+
 SO('it is the switching itself that costs, not only the minutes on the phone. Reading 1 found the same: reading with chats took longer even after subtracting the chat time.')+BR('Next: when do switch costs grow?')+'</p>'),
('When do switch costs grow?',
 '<p>'+A('When the tasks are complex or unfamiliar, and when you switch many times.')+
 'The switch cost increases significantly when switching between <b>complex</b> tasks, and shows clearly when switching between relatively <b>unfamiliar</b> tasks (Rubinstein et al., 2001). In the discussion the authors add that the cost <b>adds up</b> when you switch many times, which may make it hard to focus on complex tasks such as a lecture or studying. <i>Our example:</i> switching between brushing your teeth and humming costs little; switching between a statistics lecture and a group chat costs a lot.'+
 SO('academic work is exactly the kind of complex task where switching is expensive.')+BR('Next: the hypothesis that follows.')+'</p>'),
('What is hypothesis 1?',
 '<p>'+A('Hypothesis 1: following switch-load theory, more phone checking during class or study (CPU_Multitasking) will relate negatively to GPA.')+
 'The logic chain (our summary): more checks → more switches → more switch costs → less efficient learning → lower grades. Earlier studies support the direction: phone-based classroom multitasking distracts students (Patterson, 2016; Junco &amp; Cotten, 2012) and steals study time inside and outside class (Rosen et al., 2013); texting alone had a significant impact on actual GPA (Berry &amp; Westfall, 2015; Gingerich &amp; Lineweaver, 2014; Lepp et al., 2014).'+
 SO('if hypothesis 1 holds, students who check more often should have lower GPAs. Step 6 shows whether they do.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Switch-load theory says every switch costs time and efficiency, more so for complex, unfamiliar tasks and many switches; so phone multitasking should go with lower GPA (hypothesis 1).',
 [('Switch cost?','The time and efficiency lost by the switch itself; task switching dilates response time (Rubinstein et al., 2001).'),('When larger?','Complex and unfamiliar tasks; many switches add up.'),('Hypothesis 1?','More phone checking during class or study relates negatively to GPA.')],
 'explain a switch cost in plain words; predict which situation has the largest switch cost; link switch-load theory to the bottleneck idea from reading 1.',
 'Next step: ④ the theory behind the help: Zimmerman\'s self-regulated learning.'))],
trap=('The cost of phone multitasking is only the time spent on the phone.','Switch-load theory adds a switch cost: each switch itself costs time and efficiency, on top of the minutes spent on the phone.')))

# ---------- 4 ----------
STEPS2.append(dict(t='Phone as SRL tool',k='The theory behind the help: Zimmerman\'s self-regulated learning, and hypothesis 2',
h2='Can the phone help you regulate your learning? Zimmerman\'s theory',
vq='How could phone use support self-regulated learning, how can phone activities be categorized by self-regulation strategy, and what is hypothesis 2?',
scene='srScene',cap='Our sorting board on pp. 27074 and 27080. The strategy types are Zimmerman\'s, as the authors describe them; the categorization of phone activities is the authors\' proposal in their implications.',
guide=['A phone activity appears.','<b>Tap the strategy type</b> it supports: metacognitive, motivational or behavioural.','The board fills up; read the authors\' reasoning after each one.'],
cards=[QS('If a phone can be used to plan, time and take notes, could it help students regulate their own learning?',
 'Theme 3 taught self-regulated learning. Here it returns as the theory behind the hopeful side of the phone, and it answers the theme\'s question about how phone activities can be categorized by self-regulation strategy.',
 ['What self-regulated learning theory says','The three kinds of strategies','Which phone activities count as self-regulated learning behaviour','How the authors categorize phone activities by strategy','Hypothesis 2']),
('What does self-regulated learning theory say?',
 '<p>'+A('Self-regulated learners actively steer their own learning: they activate, alter and sustain their learning practices.')+
 'The authors use <b>Zimmerman\'s theory of self-regulated learning</b> (Zimmerman, 1989). It is about "how students personally activate, alter, and sustain their learning practices in specific contexts" (Zimmerman, 1986, p. 307): students control their cognitive, emotional and physical learning processes, with selectivity and structure. Such strategies help students actively participate in their own learning (Zimmerman &amp; Moylan, 2009) and relate to better academic performance (Usher &amp; Schunk, 2018; Zimmerman &amp; Martinez-Pons, 1986).'+
 SO('this is the same theory as in Theme 3; the new question is whether a phone can serve as one of the learner\'s tools.')+BR('Next: the three kinds of strategies.')+'</p>'),
('What are the three kinds of strategies?',
 '<p>'+A('Metacognitive, motivational and behavioural strategies.')+
 TL([('🧠 Metacognitive','self-instruct, self-monitor and self-evaluate: steering and checking your own thinking'),('🔥 Motivational','being self-efficacious and autonomous: believing you can do it, and choosing for yourself'),('🛠️ Behavioural','select, structure and create learning environments: arranging where and how you learn')])+
 'The authors reason that phone operations of different kinds may help students regulate these metacognitive, motivational and behavioural learning behaviours, and so improve performance.'+
 SO('three strategy types give three ways a phone could help; keep them in mind for the categorization below.')+BR('Next: which phone activities count?')+'</p>'),
('Which phone activities count as self-regulated learning behaviour?',
 '<p>'+A('Phone uses that serve learning: reminders, notes, communication and calculation.')+
 'In the literature review the authors list four groups:'+
 TL([('1','task reminders: alarm, calendar, timer, stopwatch or clock function'),('2','note writing: notes and Google Docs'),('3','communication: texting and e-mailing'),('4','mathematical functions: a calculator')])+
 'Their nine questionnaire items ask how often, on a daily basis, students use the phone to: use an alarm to regulate sleeping and waking; use a calendar for important dates, goals or a schedule; use notes to write strategies, monitor progress or evaluate themselves; use a timer to stick to a study schedule; use a search engine or learning tool for course information; use Google Docs to review or revise notes; use e-mail or social media to seek academic help; use texts to clarify information or collaborate; and use a calculator for assignments.'+
 SO('these are deliberate, goal-serving uses, the opposite of checking a notification in the middle of a lecture.')+BR('Next: how the authors link these activities to the three strategy types.')+'</p>'),
('How can phone activities be categorized by self-regulation strategy?',
 '<p>'+A('Alarm, calendar and timer support metacognitive strategies (self-instruct, self-monitor); notes and Google Docs support behavioural strategies (select, structure, create learning environments).')+
 'In their implications, the authors propose to define and categorize phone activities in terms of the three strategy types, so they can be measured:'+
 TL([('🧠','alarm, calendar and timer → strategies of self-instruction and self-monitoring (metacognitive)'),('🛠️','notes and Google Docs → selecting, structuring and creating learning environments (behavioural)'),('🔥','motivational strategies regulate self-efficacy and autonomy; the authors name no phone activity for this type (our note)')])+
 'They add that such categorized apps could also help measure behaviour related to health, mood, exercise, eating, social activities and academic performance, and even the determinants in Bandura\'s model, such as judgment of one\'s behaviour.'+
 SO('this categorization is the authors\' proposal for future research and design, not a finding of the study.')+BR('Next: hypothesis 2.')+'</p>'),
('What is hypothesis 2?',
 '<p>'+A('Hypothesis 2: following Zimmerman\'s theory, using the phone for self-regulated learning behaviours will relate positively to GPA.')+
 'The logic chain (our summary): phone tools for planning, monitoring and organizing → better self-regulation → better learning → higher grades. Earlier evidence was mixed: in Han and Yi (2018) familiarity with cell-phone-mediated communication improved self-efficacy and intentions, and less use of phones as learning tools went with lower performance; in Fernandez (2018) self-efficacy and self-regulated behaviour improved students\' perceptions of phone-based learning and so their performance; but phone-based self-regulated learning focused on <b>resource management</b> had no direct impact on achievement (Hartley et al., 2020).'+
 SO('if hypothesis 2 holds, students who use their phones more for self-regulated learning should have higher GPAs. Step 6 shows whether they do.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Zimmerman\'s theory suggests phones could support metacognitive, motivational and behavioural strategies, so phone use for self-regulated learning should go with higher GPA (hypothesis 2).',
 [('Theory?','Self-regulated learners activate, alter and sustain their learning practices (Zimmerman).'),('Three strategy types?','Metacognitive (self-instruct, monitor, evaluate), motivational (self-efficacy, autonomy), behavioural (select, structure, create environments).'),('Which phone activities?','Reminders, notes, communication, calculator; nine daily-use items.'),('Categorization?','Alarm, calendar, timer → self-instruct and self-monitor; notes, Google Docs → select, structure, create environments.'),('Hypothesis 2?','Phone use for self-regulated learning relates positively to GPA.')],
 'match a phone activity to a self-regulation strategy type; state hypothesis 2 and the theory behind it.',
 'Next step: ⑤ how the study was done.'))],
trap=('Using a phone calendar is a motivational strategy.','The authors link alarm, calendar and timer to self-instruction and self-monitoring, which are metacognitive strategies. Motivational strategies are about self-efficacy and autonomy.')))

# ---------- 5 ----------
STEPS2.append(dict(t='How they tested it',k='Method: participants, measures and analyses',
h2='How the study was done: 525 students, two scales, and the analyses',
vq='Who took part, how were phone use and performance measured, and which analyses did the authors use?',
scene='mtScene',cap='Our survey builder on the Methods section (pp. 27075–27077) and Appendix B. The items and numbers are the authors\'; the boxes are our drawing.',
guide=['Read each survey item or analysis choice.','<b>Choose</b> which scale it belongs to, or what the number means.','The two scale boxes and the analysis labels fill in as you go.'],
cards=[QS('How did the authors measure phone use and grades, and how did they analyse the links?',
 'Results are only as good as the measures behind them. This step explains the participants, the two phone scales, the grade measure and the analyses, so that the tables in step 6 make sense.',
 ['Who took part','How performance was measured','How the two kinds of phone use were measured','Whether the scales are reliable and valid','Which analyses were used']),
('Who took part?',
 '<p>'+A('525 undergraduates aged 18 to 29 from one large university in the southwestern United States, surveyed in fall 2019.')+
 'Average age 20 (SD = 3.18); 83% were 18 to 21. 75% were female, 24% male, 1% preferred not to say. The sample was ethnically diverse (49% Caucasian, 24% Latinx, 19% Asian, 3% African American, 1% Native American, 3% other) and came from fourteen colleges and majors, with engineering (29%) the largest, and from all years: 38% incoming freshmen. All enrolled undergraduates were invited by e-mail; the online survey (Qualtrics, phone-friendly) started with informed consent. The authors state that the sample largely reflects the university\'s population, with a margin of error of ±4.25% at 95% confidence.'+
 SO('a large sample, but one university and three-quarters women. Step 7 comes back to this as a limitation.')+BR('Next: how was academic performance measured?')+'</p>'),
('How was academic performance measured?',
 '<p>'+A('With self-reported GPA (grade point average); incoming freshmen reported their high school GPA.')+
 'Self-reported GPA is considered a valid measure of performance (Kuncel et al., 2005). To reduce deliberately inflated answers, participants were told that GPA is purely self-reported and that they gain nothing from misrepresenting it, and no identifying information was collected. For incoming freshmen, high school GPA was used, because self-reported high school grades correlate highly with actual grades (Sticca et al., 2017).'+
 SO('the outcome is a self-report, so it can contain recall errors; and GPA is a broad measure across all courses (step 7 explains why that matters).')+BR('Next: how were the two kinds of phone use measured?')+'</p>'),
('How were the two kinds of phone use measured?',
 '<p>'+A('With a 19-item questionnaire: 10 items on phone multitasking and 9 items on phone use for self-regulated learning.')+
 TL([('10 items','<b>CPU_Multitasking</b>: "During a 60-min class/lecture, lab, and/or study session, how often do you switch to…" checking or replying to texts, commercial notifications, social media and e-mails, checking reminders, and surfing the Internet; answered as a number of times from <b>0 to 40</b>. The average gives the score.'),('9 items','<b>CPU_SRLBehavior</b>: "On a daily basis, how often do you use your cell phone to…" (alarm, calendar, notes, timer, search engine, Google Docs, e-mail or social media for help, texts, calculator); answered from <b>1 (never) to 4 (always)</b>. The average gives the score.')])+
 'Most items were adapted from earlier validated scales (for example Li et al., 2015; Elder, 2013; Bjornsen &amp; Archer, 2015; Zimmerman et al., 1992; Han &amp; Yi, 2018; Yot-Domínguez &amp; Marcelo, 2017). One change: the authors asked separately about <b>checking</b> and <b>responding</b>.'+
 SO('note the two different scales: multitasking counts switches in a typical session, self-regulated learning rates daily frequency. They are not on the same scale.')+BR('Next: are the scales reliable and valid?')+'</p>'),
('Are the scales reliable and valid?',
 '<p>'+A('The authors report good reliability: Cronbach\'s alpha 0.93 for multitasking, 0.75 for self-regulated learning use, and 0.89 overall.')+
 '<b>Cronbach\'s alpha</b> measures internal consistency: whether the items of a scale measure the same thing (closer to 1 is better). The authors call 0.93 excellent and 0.75 good. Two pilot studies also gave good alphas (0.90 and 0.83), and KMO measures (0.89 and 0.78; a check that the data suit factor analysis) supported the scales. <b>Face validity</b> (does it look right?) was checked by two professional development specialists, and <b>content validity</b> (does it cover what it should?) by two faculty experts from English and Communication.'+
 SO('the multitasking scale is very consistent; the self-regulated learning scale is acceptable but weaker, which is worth remembering when its result turns out null (our note).')+BR('Next: which analyses were used?')+'</p>'),
('Which analyses were used?',
 '<p>'+A('Spearman correlations to test the links with GPA, and hierarchical regression to test prediction after accounting for background variables.')+
 TL([('Spearman\'s rho','a <b>nonparametric</b> correlation: it works on rank orders, so it does not assume normally distributed scores. Used for RQ1 and RQ2.'),('Hierarchical regression','adds variables in blocks: first the demographics (sex, age, ethnicity, college, year), then the two phone variables. It asks whether phone use predicts GPA beyond the background variables.'),('VIF','variance inflation factor: checks that predictors are not too strongly related to each other (multicollinearity). Values of 1.30 and 1.19 were fine.'),('ANOVA','compared groups (sex, ethnicity, year, college) on the phone scores, with effect size partial eta squared (0.01 small, 0.06 medium, 0.14 large).')])+
 SO('a correlation and a regression can give different answers: one asks "do they go together?", the other "does it predict, once other variables are in the model?" Step 6 shows exactly that difference.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('525 students from one US university filled in a 19-item phone questionnaire and reported their GPA; the authors used Spearman correlations and hierarchical regression.',
 [('Participants?','525 undergraduates, age 18 to 29 (mean 20), 75% female, one large southwestern US university, fall 2019.'),('Performance?','Self-reported GPA; high school GPA for incoming freshmen.'),('Phone scales?','10 multitasking items (switches per 60-minute session, 0 to 40); 9 self-regulated learning items (daily use, 1 to 4).'),('Reliable?','Alpha 0.93 and 0.75 (overall 0.89); pilots; face and content validity checked.'),('Analyses?','Spearman\'s rho for links; hierarchical regression for prediction after demographics; VIF; ANOVA for group differences.')],
 'read what a Cronbach\'s alpha means; explain why a nonparametric correlation was used; say what hierarchical regression adds to a correlation.',
 'Next step: ⑥ the results, and how to read Tables 1 to 3.'))],
trap=('A Cronbach\'s alpha of 0.93 shows that phone multitasking lowers GPA.','Alpha only shows that the ten items measure the same thing consistently (reliability). It says nothing about the link with GPA.')))

# ---------- 6 ----------
STEPS2.append(dict(t='What they found',k='Results: descriptives, Table 2 (correlations) and Table 3 (regression)',
h2='The results: a small negative link for multitasking, no link for self-regulated learning use',
vq='What did students report, and what do Tables 1, 2 and 3 show about the two hypotheses?',
scene='rsScene',cap='Tables 1, 2 and 3 (pp. 27077–27078) redrawn by us, with the authors\' numbers. The cells appear as you answer.',
guide=['Read the question about a table.','<b>Predict</b> the number or its meaning before it appears.','The tables fill in; read how to interpret each cell.'],
cards=[QS('Did phone multitasking go with lower grades, and did phone use for self-regulated learning go with higher grades?',
 'This is the moment of truth for the two hypotheses. Exams often ask about tables, so this step teaches you to read the three tables of the article, not just the conclusion.',
 ['What students reported (Table 1)','Hypothesis 1 in Table 2 and Table 3','Hypothesis 2 in Table 2','The link between the two kinds of use','Who uses the phone more for self-regulated learning']),
('What did students report? (Table 1)',
 '<p>'+A('About three to four switches to the phone in a 60-minute session, self-regulated learning use "often", and a mean GPA of 3.32.')+
 TL([('3.52','switches per 60-minute class or study session on average (SD = 4.18, range 0 to 40; the most common score was 1.10)'),('2.84','average phone use for self-regulated learning on the 1–4 scale (SD = 0.56): between "occasionally" and "often"; the authors describe it as "often"'),('3.32','average GPA (SD = 0.47, range 1.63 to 4.00)')])+
 'Multitasking did not differ significantly by sex, ethnicity, year or college.'+
 SO('a large SD compared with the mean (4.18 against 3.52) tells you that most students switch a few times and a few switch very often (our reading of the numbers). Our note: 3.52 is strictly the average across the ten activity items, each answered 0 to 40; the authors read it as three to four switches per session.')+BR('Next: did hypothesis 1 hold?')+'</p>'),
('Did hypothesis 1 hold?',
 '<p>'+A('Partly: phone multitasking correlated negatively with GPA, but it did not significantly predict GPA in the regression.')+
 '<b>Table 2 (Spearman correlations):</b> phone multitasking and GPA, ρ = <b>−0.094</b>, significant at p &lt; .05. More switching went with a slightly lower GPA; the authors write that hypothesis 1 was supported. <b>Table 3 (hierarchical regression):</b> the model as a whole was significant (R² = 0.02, F(12, 511) = 1.92, p &lt; .05), but the authors state that the beta for multitasking (β = −0.05) was <b>not</b> statistically significant (in the discussion, p = 0.117). Note that Table 3 itself marks this beta with an asterisk; the text says not significant (our observation of an inconsistency in the article). Their combined conclusion: multitasking correlates negatively with GPA but cannot be used as a predictor of GPA.'+
 SO('a very small link that disappears as a predictor once background variables are in the model. ρ = −0.094 is weak: phone multitasking explains well under 1% of the differences in GPA (our calculation: 0.094² ≈ 0.009).')+BR('Next: did hypothesis 2 hold?')+'</p>'),
('Did hypothesis 2 hold?',
 '<p>'+A('No: phone use for self-regulated learning was unrelated to GPA.')+
 '<b>Table 2:</b> phone use for self-regulated learning and GPA, ρ = <b>0.002</b>, p = 0.961, practically zero. Using the phone for alarms, calendars, notes, Google Docs, timers, e-mails and texts did not correlate with students\' academic performance. In Table 3, its beta was 0.02, not significant. Hypothesis 2 was <b>not supported</b>.'+
 SO('the hopeful side did not show up in grades. Step 7 explains how the authors interpret that.')+BR('Next: how do the two kinds of use relate to each other?')+'</p>'),
('How do the two kinds of use relate to each other?',
 '<p>'+A('Positively: students who use the phone more for self-regulated learning also switch to it more during class or study (ρ = 0.309).')+
 'In Table 2, phone multitasking and phone use for self-regulated learning correlated <b>0.309</b>, significant at p &lt; .01, the strongest link in the table. The authors call the two "highly correlated" (by usual standards a moderate correlation, our note) and call for more research. <i>Our reading:</i> students who use their phones a lot, use them a lot for both; and some items overlap in content (e-mail, social media and texts appear on both scales), which may partly explain the link.'+
 SO('the two "mechanisms" are not separate groups of students; they live in the same phones and the same people.')+BR('Next: who uses the phone more for self-regulated learning?')+'</p>'),
('Who uses the phone more for self-regulated learning?',
 '<p>'+A('Women more than men, and Asian students more than Caucasian and Latinx students, both small effects.')+
 'One-way ANOVAs showed small differences in phone use for self-regulated learning: female students (2.88 ± 0.53) scored higher than male students (2.73 ± 0.62), F(2, 522) = 4.588, eta squared = 0.02, especially for alarm, timer and e-mail or social media; Asian students (3.04 ± 0.55) scored higher than Caucasian (2.81 ± 0.55) and Latinx (2.80 ± 0.55) students, F(6, 518) = 4.102, eta squared = 0.05, especially for calendars, notes, Google Docs, e-mail or social media and texts. In the regression, ethnicity also had a small significant beta for GPA (−0.12).'+
 SO('group differences exist in how students use their phones for learning, but they are small (eta squared 0.02 and 0.05) and they do not change the main answer: no link with grades.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Phone multitasking correlated weakly and negatively with GPA (ρ = −0.094) but did not predict it in the regression; phone use for self-regulated learning was unrelated to GPA (ρ = 0.002).',
 [('Table 1?','3.52 switches per 60-minute session; self-regulated learning use 2.84 out of 4; GPA 3.32.'),('Hypothesis 1?','Supported as a correlation (ρ = −0.094, p &lt; .05); not a significant predictor in the regression (β = −0.05; p = 0.117 in the text).'),('Hypothesis 2?','Not supported: ρ = 0.002, p = 0.961.'),('Two uses together?','ρ = 0.309 (p &lt; .01): more self-regulated learning use goes with more multitasking.'),('Group differences?','Small: women and Asian students used the phone more for self-regulated learning.')],
 'read a correlation table and say which link is significant and how strong; explain how a variable can correlate with GPA but not predict it in a regression; say which hypothesis was supported.',
 'Next step: ⑦ what the authors make of it, and the limitations.'))],
trap=('Because ρ = −0.094 is significant, phone multitasking is a strong cause of lower GPA.','It is a weak correlation (well under 1% of GPA differences), it did not predict GPA in the regression, and a correlational survey cannot show cause.')))

# ---------- 7 ----------
STEPS2.append(dict(t='What it means',k='Discussion and limitations',
h2='What the results mean: habits, not learning processes, and what limits the study',
vq='How do the authors explain the two results, and what are the limitations of the study?',
scene='dsScene',cap='Our scene on the Discussion and Limitations (pp. 27078–27079). Bandura\'s three subfunctions are quoted by the authors from Bandura (1991); the three gauges are our drawing.',
guide=['Read the claim or the critique.','<b>Choose</b> the explanation the authors give, or the limitation it points to.','The gauges and the limitation list fill in.'],
cards=[QS('Why did multitasking only weakly relate to grades, and why did self-regulated learning use not relate at all?',
 'Results need interpretation. This step gives the authors\' explanations, using Bandura\'s self-regulation theory (reading 3 of Theme 3), and the limits that tell you how much weight the results can carry.',
 ['How the authors explain hypothesis 1','Why the regression result differs from earlier studies','How they explain hypothesis 2: habits, not learning','The limitations of the study']),
('How do the authors explain the multitasking result?',
 '<p>'+A('With switch costs: switching between a lecture and the phone, two relatively unfamiliar tasks, makes students less efficient, and the costs add up over many switches.')+
 'Students checked their phones around four times in a 60-minute session. The negative correlation is consistent with earlier studies (Jacobsen &amp; Forste, 2011; Rosen et al., 2013). Switching between relatively unfamiliar tasks possibly made students less efficient (Rubinstein et al., 2001), and with many switches the cost adds up, which may make it hard to focus on complex tasks such as a lecture or study. The authors say the study "endorses" earlier research: switching between phone and class correlates negatively with GPA.'+
 SO('the switch-load explanation fits the direction of the result, but note: the study never measured a switch cost; it measured how often students switch and their GPA. Switch-load theory is offered as an explanation, not tested (our note). Hence the careful words "possibly" and "may".')+BR('Next: why did the regression differ from earlier studies?')+'</p>'),
('Why does the regression result differ from earlier studies?',
 '<p>'+A('The authors do not settle it: they describe their results as not completely in line with earlier studies, which found prediction with both overall GPA and one-course test grades.')+
 'Earlier studies found phone multitasking a significant predictor of performance (Bjornsen &amp; Archer, 2015; Li et al., 2015). Li et al. (2015) used overall college GPA, just like this study, and still found in-class phone use a negative predictor. <b>Bjornsen and Archer (2015)</b> used test grades from <b>one course</b>: understanding of class content and interest in the class predicted those grades positively, social media and games negatively, while Internet use and organizing tools (such as updating a calendar) did not predict test grades. The authors argue their outcomes were "not completely in line" with earlier work.'+
 SO('the difference is not explained in the article. One possible reason (our reading, not the authors\' claim): a broad outcome such as overall GPA is shaped by many courses and causes. Note that Bjornsen and Archer\'s finding that calendar updating did not predict grades fits this study\'s null result for hypothesis 2.')+BR('Next: why was self-regulated learning use unrelated to grades?')+'</p>'),
('Why was self-regulated learning use unrelated to grades?',
 '<p>'+A('Because phone activities may help regulate habits, but not the learning processes that drive grades.')+
 'The result matches Yot-Domínguez and Marcelo (2017): even students who use digital technology a lot tend not to use it to regulate their own learning process. Students believe phones make them more productive (Fernandez, 2018), but perceptions differ from actual use. The authors then use <b>Bandura (1991)</b>: self-regulation works through three subfunctions:'+
 TL([('1','<b>self-monitoring</b> of one\'s behaviour, its determinants and its effects'),('2','<b>judgment</b> of one\'s behaviour against personal standards and circumstances'),('3','<b>affective self-reaction</b>: how you feel about your performance')])+
 'Their argument: phone activities such as alarms and calendars may help with <b>monitoring</b> (habits), but do not reach <b>judgment</b> and <b>self-reaction</b>, the parts that change how you learn. Hence their conclusion: phone use for self-regulated learning "may help regulate habits but not learning processes". They call for measures of phone activities tied to metacognitive, motivational and behavioural <b>learning processes</b>.'+
 SO('setting a study alarm is not the same as studying well. The phone can organize your day without improving your learning.')+BR('Next: the limitations.')+'</p>'),
('What are the limitations?',
 '<p>'+A('One university, too many women, self-report measures, and a correlational design that cannot show cause.')+
 TL([('Sample','one public university in the southwestern US, so results may reflect that region\'s socio-economic and cultural specifics; 75% women; not representative of the US racial composition (African American students under-represented; Asian students possibly over-represented).'),('Self-report','recall bias; honesty and image management, introspection, understanding of rating scales, response and sampling bias (Abernethy, 2015); other factors at the time of the survey (workload, leisure, family) cannot be ruled out.'),('Design','correlational: causality cannot be inferred.')])+
 '<i>Our note:</i> the authors also claim the outcomes are generalizable to the larger undergraduate population; read that claim together with these limits.'+
 SO('the findings describe links in one group of students, measured by their own reports. They point a direction; they do not prove it.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('The authors explain the small negative link with switch costs (offered, not measured); phone use for self-regulated learning seems to regulate habits, not learning processes; and the single university, self-reports and correlational design limit the conclusions.',
 [('Multitasking explained?','Switching between unfamiliar tasks lowers efficiency; costs add up (Rubinstein et al., 2001).'),('Why no prediction?','Not settled: Li et al. (2015) found prediction with overall GPA and Bjornsen and Archer (2015) with one-course test grades; this study did not.'),('Why no SRL link?','Phones help self-monitoring (habits) but not judgment and affective self-reaction (Bandura, 1991): habits, not learning processes.'),('Limitations?','One university, 75% women, self-report and recall bias, correlational design.')],
 'name Bandura\'s three subfunctions and which one phones may support; pick the limitation that best explains a weakness; explain why a correlational survey cannot show that phones cause lower grades.',
 'Next step: ⑧ the conclusion and what to do with it.'))],
trap=('The study shows that using the phone for planning has no value at all.','It shows no link with GPA. The authors argue the phone may still help regulate habits (self-monitoring); it just does not reach the learning processes that drive grades.')))

# ---------- 8 ----------
STEPS2.append(dict(t='What it concludes',k='Conclusion, implications and recommendations',
h2='What the study concludes, and what students, teachers and designers can do',
vq='What do the authors conclude, what are the practical implications, and what do they recommend for future research?',
scene='im2Scene',cap='Our board on the Conclusion, Practical significance and Recommendations (pp. 27079–27081). The advice is the authors\'; the situations are our examples.',
guide=['Read the situation.','<b>Choose</b> the advice that follows from this study.','The board of implications fills in; read the source of each.'],
cards=[QS('What does this study add up to, and what should change because of it?',
 'This is the reading\'s answer to two theme questions: how phone use for self-regulated learning relates to performance, and which strategies reduce the negative effects of media multitasking.',
 ['The conclusion','What it means for students and teachers','What it means for phone design and research','What the study recommends next']),
('What do the authors conclude?',
 '<p>'+A('Switching to the phone during academic work goes with slightly lower grades, which the authors explain with switch costs; using the phone for self-regulated learning may help regulate habits but not learning processes.')+
 'In the authors\' words, phone use for self-regulated learning "may help regulate habits but not learning processes" (p. 27080). They add that more research is needed. They see three contributions: a clearer picture of the link between phone use and performance by measuring a specific mechanism; findings tied to two theories (switch-load theory and self-regulated learning theory); and a theory-driven approach that they describe as the first of its kind in this literature.'+
 SO('the harm side held up (weakly), the help side did not, at least not in grades.')+BR('Next: what this means for students and teachers.')+'</p>'),
('What does it mean for students and teachers?',
 '<p>'+A('Students can make informed choices about their phones during class and study, and teachers can set guidelines restricting phone use during class and study.')+
 'For the negative side, the authors say the results teach the harm of switching back and forth between phone and academic task, and the recurring effect of many switches on efficiency. This should help students make informed decisions about phone use, especially during class and study, and help teachers create instructional guidelines that restrict phone use during class and study sessions. Knowing how often students switch for texting, calling, e-mailing, shopping, banking, social media and gaming shows academics and policymakers how serious the problem is.'+
 SO('the practical advice of this reading points to limiting switches during learning, which fits reading 1\'s advice to teachers and students.')+BR('Next: phone design and research.')+'</p>'),
('What does it mean for phone design and research?',
 '<p>'+A('Phones could be designed as "mini" educational systems with apps that limit use and reduce distraction, and phone activities should be categorized by self-regulation strategy.')+
 'The authors suggest that developing phones with more apps that limit phone use and reduce distraction and cognitive load, or having students use such apps or settings during class or study, "may be one of the best ways" to raise performance. On the positive side they propose to define and categorize phone activities in terms of metacognitive, motivational and behavioural strategies (step 4), so that apps could measure targeted behaviours, and even the determinants of Bandura\'s model, such as judgment of one\'s behaviour. For switch-load theory, future research could test the theory at different levels of task complexity.'+
 SO('the authors look for solutions in design as well as in behaviour: change the phone, not only the student.')+BR('Next: what they recommend for future studies.')+'</p>'),
('What do the authors recommend for future research?',
 '<p>'+A('Combine self-reports with objective phone records, measure learning processes rather than behaviours, and use more diverse samples.')+
 TL([('Measures','use both subjective and objective measures, such as the phone\'s own records of real-time classroom switching, social interaction and mobility'),('Processes','base measures on self-regulation of the learning process rather than learning behaviours'),('Samples','diverse, representative samples from college and non-college settings and across majors'),('Updates','new measures for the latest phone activities, linked to existing theories; studies on COVID-19 quarantine and virtual platforms such as Teams and Zoom')])+
 SO('each recommendation answers a limitation: objective records against self-report bias, diverse samples against one university, process measures against "habits, not learning".')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Phone multitasking has a small negative link with grades, which the authors explain with switch costs; phone use for self-regulated learning seems to organize habits rather than learning; practical answers are limiting switches, guidelines and distraction-limiting apps.',
 [('Conclusion?','Switch costs may lower grades; phone SRL use "may help regulate habits but not learning processes" (p. 27080).'),('Students and teachers?','Informed choices about phones during learning; guidelines restricting phone use in class and study.'),('Design?','Apps or settings that limit use and reduce distraction; categorize phone activities by SRL strategy.'),('Future research?','Objective phone records, process measures, diverse samples, newest activities, COVID-19 context.')],
 'choose the implication that follows from the results; match a recommendation to the limitation it addresses.',
 'Then: the verdict of the whole article, and Lock it in.'))],
trap=('The study shows that phones should be banned from education.','It recommends guidelines that restrict phone use during class and study, and apps or settings that limit distraction; it does not call for a ban.')))
