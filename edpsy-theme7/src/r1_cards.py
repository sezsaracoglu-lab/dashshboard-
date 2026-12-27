# Theme 7 · Reading 1 · McMillan (2017), Chapter 1, pp. 1–14 only · teaching cards, approved v2 format (chapter flow)
A=lambda s:'<span class="ans">⭐ '+s+'</span>'
SO=lambda s:'<span class="soth"><b>So this means:</b> '+s+'</span>'
BR=lambda s:'<span class="bridge">→ '+s+'</span>'
def QS(q,why,items,head='In this step you learn'):
    return ('<p class="zero qstart"><span class="qq">'+q+'</span><b>Why this matters.</b> '+why+
            '<span class="rm"><b>'+head+' '+['','one thing','two things','three things','four things','five things','six things','seven things'][len(items)]+':</b>'+
            ''.join('<span><i>'+str(i+1)+'</i>'+t+'</span>' for i,t in enumerate(items))+'</span></p>')
def RECAP(line,items,shapes,nxt):
    return ('<p class="recap">'+A(line)+'<span class="rm">'+''.join('<span><i>✓</i><b>'+q+'</b> '+a+'</span>' for q,a in items)+
            '</span><b>Typical exam shapes:</b> '+shapes+BR(nxt)+'</p>')
TL=lambda rows:'<span class="rm tl">'+''.join('<span><i>'+a+'</i>'+b+'</span>' for a,b in rows)+'</span>'
STEPS=[]

# ---------- 1 ----------
STEPS.append(dict(t='Assessment can change learning',k='Who wrote it, the opening case, and two stories',
h2='Two teachers, one test: what is assessment for?',
vq='Why does McMillan say that the kind of assessment a teacher chooses can change how much students learn?',
scene='abScene',cap='Our teacher needs, sorted with the arguments Abby and John give in the chapter\'s opening case (pp. 2–3). The meters show our illustration of the reading\'s ideas, not data.',
guide=['Read the situation at the top: you are the teacher.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.'],
cards=[QS('If two teachers both "assess" a unit, can it still matter which assessment they choose?',
 'Themes 1 to 6 were about how students learn, stay motivated, regulate themselves and belong. Theme 7 asks how assessment fits into all of that. This first reading is the opening chapter of a textbook for future teachers; it sets the scene for the whole meeting before readings 2 and 3 zoom into formative assessment and self-regulation.',
 ['Who wrote it, and what kind of text it is','What Abby and John disagree about','What John\'s compromise tells us','What the two family stories are meant to show']),
('Who wrote it, and what kind of text is this?',
 '<p>'+A('The first chapter of James McMillan\'s textbook on classroom assessment, written for future teachers; only pages 1 to 14 are required.')+
 'McMillan (2017) wrote <i>Classroom Assessment: Principles and Practice that Enhance Student Learning and Motivation</i>. Chapter 1 explains the role of assessment in teaching and learning. It is a <b>textbook chapter</b>: it explains ideas, uses short cases and stories, and summarises research with citations, but it reports no study of its own. So read its claims about effects as "the research suggests", not as results you can check. Only <b>pages 1 to 14</b> are required for this course; the rest of the chapter (types of assessment, the four components, standards for teachers, recent trends) is optional and not taught here.'+
 SO('this reading gives you the big picture and the vocabulary of the meeting; the evidence for specific techniques comes in readings 2 and 3.')+BR('Next: the case that opens the chapter.')+'</p>'),
('What do Abby and John disagree about?',
 '<p>'+A('Abby wants an open, authentic task that shows thinking and keeps students motivated; John wants a standard computerised test that gives reliable data and practice for the high-stakes test.')+
 'Two maths teachers plan the end of a fraction unit (p. 2). <b>Abby</b> wants students to choose eight of ten problems about cooking pizzas, write two problems of their own, and be scored with a rubric that also rewards effort. She thinks this shows where students\' thinking is strong or wrong, fits her teaching, and keeps them engaged; her students had already done such constructed-response, authentic tasks during the unit, with feedback on the learning targets. <b>John</b> prefers the school\'s computerised test of 30 multiple-choice, fill-in and technology-enhanced items: it is reliable and standardised, gives fast computer data analysis to drive immediate remediation, and gives practice for the end-of-year state test.'+
 SO('the disagreement is not about fractions; it is about what assessment is for: documenting what students know, or helping them learn and stay motivated.')+BR('Next: John\'s compromise.')+'</p>'),
('What does John\'s compromise tell us?',
 '<p>'+A('That one test need not do every job: the standard test can document learning at the end, while Abby\'s assessment ideas, built into the unit, guide teaching.')+
 'John suggests that Abby give the computerised test at the end and build her own assessment ideas into the unit itself (p. 3). McMillan leaves the case open on purpose: the chapter gives you the tools to judge it. Notice what the compromise does: it moves part of the assessment <b>into instruction</b>, so it can guide teaching while it happens. <i>Our example:</i> a driving instructor still uses the official test at the end, but corrects your steering in every lesson before that.'+
 SO('one test does not have to do every job; assessment during the unit and a test at the end can serve different purposes.')+BR('Next: the two stories McMillan tells.')+'</p>'),
('What do the two family stories show?',
 '<p>'+A('That the kind of assessment, and how it is woven into instruction, can have dramatic effects on how much is learned.')+
 'McMillan\'s daughter Ryann\'s gymnastics team got new coaches who replaced constant "good" with honest, specific corrections plus suggestions and practice; the team became the best in the state. His son Jon, a ceramics student, learned through continual public critique of his work and became a ceramics professor (p. 3). These are <b>anecdotes</b>, not evidence. The point is not harshness: mistakes were accepted, and honest corrections came with suggestions and practice, which changed the assessment culture. They illustrate the theme of the book: assessment that is integrated with instruction and gives specific feedback changes learning and performance.'+
 SO('do not cite the stories as proof; cite them as the chapter\'s illustration of why assessment matters for learning.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('The kind of assessment matters: assessment integrated with instruction and giving specific feedback can change how much students learn.',
 [('What kind of text?','A textbook chapter for future teachers (McMillan, 2017), pp. 1–14 required; no new data.'),('Abby versus John?','An open, authentic, rubric-scored task versus a standard computerised test like the state test.'),('The compromise?','Computerised test at the end, Abby\'s assessment ideas built into the unit: assessment inside instruction.'),('The stories?','Anecdotes (gymnastics, ceramics) showing that specific feedback integrated with teaching can change learning.')],
 'choose which assessment fits a stated purpose; recognise that the chapter illustrates rather than proves its claims.',
 'Next step: ② alignment and the six forces that shape classroom assessment.'))],
trap=('The chapter shows that open tasks like Abby\'s are better than standard tests like John\'s.','McMillan leaves the case open. His point is that assessment can serve different purposes, and that assessment integrated with instruction can change learning; the stories illustrate this, they do not prove it.')))

# ---------- 2 ----------
STEPS.append(dict(t='Alignment and six forces',k='Why one teacher\'s test depends on the world outside the classroom',
h2='Alignment: six forces that shape classroom assessment',
vq='What does alignment mean, and which six contextual factors shape classroom assessment (Figure 1.1)?',
scene='fxScene',cap='The six factors are McMillan\'s Figure 1.1 (p. 5), drawn by us. The events on the cards are our examples. The meters show our illustration of the reading\'s ideas, not data.',
guide=['Read the situation at the top: you are the teacher.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.'],
cards=[QS('Why should one teacher\'s end-of-unit test depend on laws, technology and business?',
 'Step 1 showed that Abby and John disagree. Part of the reason is that each is responding to different pressures from outside the classroom. McMillan names those pressures, and he connects them with one idea he uses throughout the book: alignment.',
 ['What alignment means','The six factors in Figure 1.1','Why 21st-century skills change what we assess','How technology changes assessment']),
('What does alignment mean?',
 '<p>'+A('Alignment means things are configured so that they reinforce and support each other; in teaching, the outside forces, the curriculum and what happens in class, including assessment, pull in the same direction.')+
 'McMillan uses <b>alignment</b> throughout the book (p. 4): configuring the parts of teaching so that they pull in the same direction. In science, research questions and methods must match; in gymnastics, the music must match the floor routine. In schools, when curriculum and instruction match state standards, students are likely to do well on state tests, and when teaching and assessment match how students learn, achievement and motivation go up. <i>Our example:</i> teaching students to write essays and then testing them only with multiple choice is out of alignment.'+
 SO('a good assessment is not good on its own; it is good when it fits the goals, the teaching and the context.')+BR('Next: the six factors assessment must be aligned with.')+'</p>'),
('Which six factors shape classroom assessment?',
 '<p>'+A('Six factors: 21st-century knowledge, skills and dispositions; technology; cognitive and sociocultural learning and motivation; standards-based education; high-stakes testing; and data literacy.')+
 'Figure 1.1 (p. 5) puts classroom assessment in the middle, with six factors around it. Each one pushes on how teachers assess. You can remember them as three pairs (our grouping): what society wants (21st-century skills, standards), accountability (high-stakes testing, data literacy), and tools and theory (technology, learning and motivation principles).'+
 SO('when a question names a pressure on a teacher\'s assessment, ask which of the six factors it belongs to.')+BR('Next: the first factor, 21st-century skills.')+'</p>'),
('Why do 21st-century skills change what we assess?',
 '<p>'+A('Because schools must now prepare students for a connected, information-based world, assessment has to cover thinking skills and dispositions, not only content.')+
 'Governments, business and policy makers want students ready for college and careers in an information-based world, and call for deep understanding of key concepts; cognitive skills such as problem solving, decision making, critical thinking and <b>metacognition</b> (thinking about your own thinking); creativity; communication; social skills; global understanding; and dispositions such as responsibility, flexibility, self-direction, determination, perseverance, risk taking and integrity (p. 4). A <b>disposition</b> is a habitual tendency to act in a certain way (our gloss). McMillan\'s challenge: assessments must foster all of these (p. 5).'+
 SO('a test that only checks remembered facts is out of alignment with what schools now say they want.')+BR('Next: technology.')+'</p>'),
('How does technology change assessment?',
 '<p>'+A('Technology gives teachers item banks, adaptive tests, new item types and automated scoring, and students arrive with their own expectations of and comfort with technology.')+
 'Teachers can draw questions from <b>item banks</b>, large stores of ready-made test items, and use <b>adaptive tests</b>, which adjust the difficulty of the next question to the student\'s level (Bennett, 2015). Simulations and other new item types demand active thinking, scoring can be automated, and grades and data are kept online or in apps (pp. 5–6). McMillan adds a caution: not all students are "digital natives".'+
 SO('technology makes fast, standardised testing easy, which is one reason John\'s test is so attractive; the question is still whether it fits the learning goals.')+BR('Last card: what you can now answer. Factors 3 to 6 follow in steps 3 and 4.')+'</p>'),
('What can you now answer?',RECAP('Classroom assessment must be aligned with goals, teaching and six contextual factors that shape it.',
 [('Alignment?','Goals, curriculum, instruction, assessment and context arranged to reinforce each other (p. 4).'),('Six factors?','21st-century skills, technology, learning and motivation principles, standards, high-stakes testing, data literacy (Figure 1.1).'),('21st-century skills?','Deep understanding, thinking skills, creativity, communication, social skills, global understanding and dispositions.'),('Technology?','Item banks, adaptive tests, new item types, automated scoring, online records.')],
 'match a described pressure to one of the six factors; spot an assessment that is out of alignment with the stated goals.',
 'Next step: ③ the factor where theory meets practice: how students learn and what motivates them.'))],
trap=('Alignment means making classroom tests look like the state test.','Alignment means goals, curriculum, instruction and assessment support each other, including how students learn and what motivates them; copying the state test format can even conflict with that.')))

# ---------- 3 ----------
STEPS.append(dict(t='Learning, motivation and feedback',k='Factor 3, Table 1.1, and why feedback is the heart of it',
h2='How students learn decides how we should assess',
vq='Which learning and motivation principles does McMillan list, and what do they mean for assessment (Table 1.1)?',
scene='prScene',cap='The principles and implications are McMillan\'s Table 1.1 (p. 8), shortened by us. The classroom moves on the cards are our examples. The meters show our illustration of the reading\'s ideas, not data.',
guide=['Read the situation at the top: you are the teacher.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.'],
cards=[QS('If students build knowledge themselves, what does that mean for the way we test them?',
 'Step 2 named six factors. McMillan calls this third one the point where theory meets practice, because it says how children actually learn and what keeps them going. It is the core of the chapter, and it explains why feedback matters so much.',
 ['What the learning principles say','Why motivation depends on feedback','The two research findings to know','Table 1.1: what each principle means for assessment']),
('What do the learning principles say?',
 '<p>'+A('Learning builds on prior knowledge, is actively constructed, is social, and works best when students regulate it themselves and are intrinsically motivated.')+
 'McMillan summarises the research (p. 6) as one connected story:'+TL([('1','new knowledge must connect to what students already know, including their experiences and interests'),('2','students actively construct it, using <b>metacognition</b> to monitor their strategies; learning progressions and <b>scaffolding</b> (temporary support) lead to <b>transfer</b> to new situations, and good assessment documents each level of understanding on the way to mastery'),('3','students learn best when they regulate their own progress and build <b>self-efficacy</b> (belief that they can succeed) through explanations that point to effort'),('4','learning is social: shaped by culture and interaction (the sociocultural view)'),('5','motivation is best when intrinsic, for example when students are challenged to revise misunderstandings, and meaningful content is motivating because it is relevant'),('6','self-assessment is needed for self-direction, self-reflection and monitoring')])+
 'Curriculum theory adds four beliefs (p. 7): all students can learn, standards should be high for all, equal opportunity is essential, and learning should connect to the world outside school. Together, learning and curriculum theory laid the foundation for changes in assessment (Penuel &amp; Shepard, 2016).'+
 SO('each principle has a consequence for assessment: you must find out what students already know, see their thinking, and involve them in judging their own work.')+BR('Next: why motivation depends on feedback.')+'</p>'),
('Why does motivation depend on feedback?',
 '<p>'+A('Because specific, meaningful feedback, together with encouragement to regulate their own learning, raises students\' self-efficacy and confidence.')+
 'If learning is active and self-regulated, teachers must assess constantly and give <b>informative feedback</b>, an essential part of the assessment process (pp. 6–7). Specific feedback plus encouragement to self-regulate raises self-efficacy and confidence (Brookhart, 2008). So assessment does not end when the score is written down: motivation depends heavily on the nature of the feedback. <i>Our example:</i> "6/10" tells you little; "your steps are right, but you forgot to simplify the fraction" tells you what to do next.'+
 SO('feedback is the bridge between assessment and motivation, which is the bridge reading 2 builds on.')+BR('Next: the two findings McMillan wants you to know.')+'</p>'),
('What has research found about assessment and learning?',
 '<p>'+A('Good teachers assess continually against learning goals and adjust, and assessment does not only document learning, it influences it.')+
 'McMillan summarises the last 20 years in two findings (p. 7). First, good teachers continually assess students against learning goals and adjust their teaching on that basis. Second, assessment influences learning, not only records it. His conclusion: assessment that enhances learning is as important as assessment that documents it. He gives these as research summaries without study details.'+
 SO('this is the key sentence of the chapter: assessment for learning matters as much as assessment of what was learned.')+BR('Next: Table 1.1, principle by principle.')+'</p>'),
('What does each principle mean for assessment?',
 '<p>'+A('Each of the five principles in Table 1.1 comes with its own assessment practices; three recur: assess during teaching, use self-assessment, and give individual, specific feedback.')+
 'Table 1.1 (p. 8, "Implications for assessment from cognitive learning theories") pairs five principles with their practices. Learn each by the practice that belongs to it alone, because exam questions hinge on that:'+TL([('Cognitive','knowledge is built on what students know: assess current knowledge, use multiple modes, require application, individualise feedback'),('Differentiation','students differ: give choice in how to show mastery, enough time, <b>revision and retesting</b>, multiple modes'),('Goal setting','students need to know the target: make standards explicit before teaching, show <b>examples at different levels</b>, link feedback to standards; also assess during instruction and use self-assessment'),('Self-regulation','students manage their own learning: real-life tasks, self-assessment, assess during instruction, <b>limit objectively scored</b> tests (one right answer, such as multiple choice), give <b>progress-monitoring</b> feedback'),('Self-efficacy','belief in success grows with effort: real-life tasks, individual feedback <b>linking effort and performance</b>, <b>internal attributions</b> (explaining results by something inside you), especially effort')])+
 SO('three implications keep returning: assess during teaching, involve students through self-assessment, and give individual, specific feedback.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('How students learn decides how to assess: during teaching, with self-assessment and individual, specific feedback, because motivation depends on feedback.',
 [('Learning principles?','Prior knowledge, active construction with metacognition, self-regulation and self-efficacy, social learning, intrinsic motivation.'),('Feedback and motivation?','Specific, meaningful feedback plus encouragement to self-regulate raises self-efficacy (Brookhart, 2008).'),('Two findings?','Good teachers assess and adjust continually; assessment influences learning (p. 7).'),('Table 1.1?','Cognitive theory, differentiation, goal setting, self-regulation, self-efficacy, each with assessment implications.')],
 'match a classroom practice to its principle in Table 1.1; choose the practice that best supports self-efficacy; recognise that assessment enhances as well as documents learning.',
 'Next step: ④ standards, high-stakes tests and data literacy.'))],
trap=('Table 1.1 recommends more objectively scored tests so feedback can be fast.','For self-regulation, Table 1.1 says to limit objectively scored assessments and to assess during instruction with self-assessment and progress feedback.')))

# ---------- 4 ----------
STEPS.append(dict(t='Standards, high-stakes tests and data',k='Factors 4, 5 and 6, and McMillan\'s silver lining',
h2='Standards, high-stakes testing and data literacy',
vq='How do standards, high-stakes testing and data literacy shape classroom assessment, and what is the silver lining?',
scene='hsScene',cap='The laws and dates are those in the chapter (pp. 7–10), on our timeline. The school events on the cards are our examples. The meters show our illustration of the reading\'s ideas, not data.',
guide=['Read the situation at the top: you are the teacher.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.'],
cards=[QS('When a lot depends on the state test, what happens to the tests teachers make themselves?',
 'Step 3 described assessment as it should be, based on how students learn. This step shows the pressure in the other direction: standards and accountability tests. It explains why John\'s test was so attractive, and why McMillan still sides with assessment that promotes learning.',
 ['What standards-based education is','What high-stakes tests are, and the US laws behind them','What they do to classroom assessment','McMillan\'s silver lining','What data literacy asks of teachers']),
('What is standards-based education?',
 '<p>'+A('Every US state has learning standards: agreed statements of what students should know and be able to do, which frame what is taught and assessed.')+
 '<b>Learning standards</b> are commonly accepted objectives, implemented through pacing guides and district curricula (p. 7). They formalise what gets taught and assessed, and they have become the benchmark for judging students, schools and, more recently, teachers.'+
 SO('standards tell teachers what to assess; the next factor, high-stakes testing, puts pressure on how.')+BR('Next: high-stakes tests and the laws behind them.')+'</p>'),
('What is a high-stakes test, and which laws drive it?',
 '<p>'+A('A high-stakes test has important consequences for students, schools or teachers; in the US, NCLB (2002) made annual testing and yearly progress targets the rule.')+
 'A <b>high-stakes test</b> decides important things, such as whether a student graduates, whether a school keeps its accreditation, or how a teacher is evaluated (p. 9). Three laws matter:'+TL([('2002','<b>No Child Left Behind (NCLB)</b>: reading and maths tested annually in grades 3–8 and once in grades 10–12 by 2005–2006 (science from 2008–2009), and <b>adequate yearly progress (AYP)</b>: rising percentages of students rated proficient each year; schools that failed faced sanctions'),('2009','<b>Race to the Top</b>: a push for national standards and testing'),('2015','<b>Every Student Succeeds Act (ESSA)</b>: more flexibility for states, because the earlier rules had become unworkable, though it brings new testing demands of its own')])+
 'Teacher evaluation is now also tied to student scores, including on "common" quarterly tests; McMillan grants this has some merit, but much of what affects scores is outside a teacher\'s control (pp. 9–10).'+
 SO('you do not need every date, but you need the direction: more testing, more consequences, then some flexibility.')+BR('Next: what this does to classroom assessment.')+'</p>'),
('What does high-stakes testing do to classroom assessment?',
 '<p>'+A('It brings more test items from databases, more test preparation and teaching to the test, and pressure to copy the state test format.')+
 'Teachers use more items from online databases instead of writing their own, spend more time on test preparation and <b>teaching to the test</b> (narrowing teaching to what and how the test measures), and feel pressure to copy the multiple-choice and technology-enhanced formats that almost all state tests use (p. 10). This often conflicts with assessment based on modern learning theory, which step 3 described.'+
 SO('this is the tension behind Abby and John: John\'s test mirrors the state test, Abby\'s task mirrors learning theory.')+BR('Next: McMillan\'s silver lining.')+'</p>'),
('What is McMillan\'s silver lining?',
 '<p>'+A('McMillan argues that classroom assessments chosen to promote learning, rather than only to show performance, also lead to higher accountability test scores.')+
 'McMillan argues that teachers do not have to choose between learning and test results: assessment that promotes learning will also raise scores on accountability tests (p. 10). The focus should therefore be on maximising motivation and learning, not on maximising the percentage of students rated proficient. Note that this is his claim; the chapter cites no specific study for it here.'+
 SO('in an exam, present the silver lining as McMillan\'s argument, not as a proven finding.')+BR('Next: data literacy.')+'</p>'),
('What does data literacy ask of teachers?',
 '<p>'+A('Data literacy means using multiple sources of data and understanding technical measurement ideas, and it is now expected of every teacher.')+
 'Schools now work with "big data" (p. 10), so teachers are expected to be <b>data literate</b>: able to use multiple sources of data and understand more technical ideas such as reliability, standard error, pre-test and post-test analyses, validity and good graphs (p. 11). Data literacy is written into the standards of teacher bodies (CAEP, CCSSO, NBPTS) and into state certification. The chapter only names the technical ideas; in plain words, <b>reliability</b> means a measure gives consistent results and <b>validity</b> means it measures what it claims (our definitions).'+
 SO('teachers now need technical skills to read data, not only to make tests.')+BR('Next: how data literacy differs from assessment literacy.')+'</p>'),
('How is data literacy different from assessment literacy?',
 '<p>'+A('Assessment literacy is what teachers need to know about assessment; data literacy is broader and also covers data on climate, attendance, behaviour and family.')+
 '<b>Assessment literacy</b> is the knowledge of assessment itself. McMillan calls it one, relatively small, component of data literacy, which also includes data on school climate, attendance, behaviour and family, and habits of mind for using data (Bocala &amp; Boudett, 2015; Mandinach, Friedman, &amp; Gummer, 2015). He admits that this is still unexplored ground for teachers (p. 11).'+
 SO('McMillan sums up the six factors: assessment is part of teaching all the time, informally as well as through tests, and how you assess directly shapes learning and motivation (p. 11).')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Standards say what to assess, high-stakes tests push towards test-like assessment, and data literacy asks teachers to use many data; yet assessment that promotes learning also raises test scores (McMillan\'s claim).',
 [('Standards?','Agreed objectives that frame what is taught and assessed.'),('High-stakes test?','A test with important consequences; NCLB (2002) and AYP, Race to the Top (2009), ESSA (2015).'),('Effects on classrooms?','Database items, test prep, teaching to the test, copying the state format.'),('Silver lining?','McMillan argues learning-focused assessment also raises accountability scores (p. 10).'),('Data literacy?','Using many data sources and technical measurement ideas; assessment literacy is one small part of it.')],
 'identify the effect of high-stakes testing in a described school; choose the statement McMillan would agree with about test scores; place NCLB and ESSA in the right order.',
 'Next step: ⑤ the realities of teaching: a day of decisions.'))],
trap=('McMillan argues that teachers must choose between preparing for high-stakes tests and promoting learning.','His silver lining says assessment chosen to promote learning also leads to higher accountability scores, so the focus should be on learning and motivation.')))

# ---------- 5 ----------
STEPS.append(dict(t='A day of decisions',k='Michelle\'s day, up to 1,500 interactions, and Doyle\'s five features',
h2='Teaching is a stream of decisions',
vq='Why does a teacher need assessment all day long, and what makes classroom decisions so hard?',
scene='dyScene',cap='Doyle\'s five features of classrooms (1986) as listed on pp. 13–14, drawn by us. The classroom moments are our examples. The meters show our illustration of the reading\'s ideas, not data.',
guide=['Read the situation at the top: you are the teacher.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.'],
cards=[QS('How many decisions does a teacher make in one day, and what are they based on?',
 'Steps 2 to 4 showed the forces around assessment. Now McMillan zooms into one classroom to show why assessment has to happen all the time: teaching is a long chain of quick decisions, and each decision needs some evidence about students.',
 ['A day with Michelle','How many interactions a teacher has','Doyle\'s five features of classrooms','What follows for assessment']),
('What does a day with Michelle show?',
 '<p>'+A('Every action in a teacher\'s day is a decision, and every decision depends on how well she has assessed her students.')+
 'Michelle Barrow teaches 21 first graders (pp. 11–13). Before school she reviews papers to see who grasped yesterday\'s concepts. In the morning she checks whether Dawn really reads the words or has memorised them, tells Lucy she has improved, notices that Kevin has poor fine-motor skills, sees that Sarah struggles with higher-level questions, and makes a mental note to split the gifted group. After school she grades, checks portfolios and calls parents.'+
 SO('assessment is not one event at the end; it is the evidence behind dozens of small judgments every day.')+BR('Next: how many interactions that adds up to.')+'</p>'),
('How many interactions does a teacher have?',
 '<p>'+A('Research cited in the chapter suggests as many as 1,000 or even 1,500 interactions with students per day, often with incomplete or inaccurate information.')+
 'McMillan cites Billups and Rauth (1987) and Jackson (1990): a teacher may have as many as 1,000 or even 1,500 interactions with students every day, and many decisions are made with incomplete or inaccurate information (p. 13). <i>Our arithmetic:</i> over a five-hour teaching day, that is roughly one interaction every 12 to 18 seconds.'+
 SO('teachers cannot stop and run a test before every decision; they rely on quick, informal assessment, so it had better be accurate.')+BR('Next: why these decisions are so hard.')+'</p>'),
('What makes classroom decisions hard?',
 '<p>'+A('Doyle (1986) names five features of classrooms: multidimensionality, simultaneity, immediacy, unpredictability and history.')+
 'McMillan uses Doyle (1986) to explain the complexity (pp. 13–14):'+TL([('1','<b>multidimensionality</b>: many tasks and students compete for limited resources; waiting for one student\'s answer can hurt another\'s motivation'),('2','<b>simultaneity</b>: many things happen at once, so good teachers monitor several activities at the same time'),('3','<b>immediacy</b>: the pace is fast, leaving little time to reflect'),('4','<b>unpredictability</b>: events take unexpected turns and distractions are frequent'),('5','<b>history</b>: after a few weeks, routines and norms for behaviour are set; McMillan asks what expectations for assessment the teacher communicates')])+
 SO('in this setting, accurate and appropriate assessment is what lets a teacher make better decisions (p. 14).')+BR('Next: what follows for assessment.')+'</p>'),
('What follows for assessment?',
 '<p>'+A('The effective teacher reaches decisions reflectively, based on evidence from assessment, reasoning and experience.')+
 'Because classrooms are complex and fast, good decisions need good evidence. McMillan concludes that an effective teacher makes decisions reflectively, drawing on evidence from assessment together with reasoning and experience (pp. 13–14). <i>Our example:</i> Michelle\'s quick check on Dawn\'s reading is only useful if it is accurate; a wrong judgment leads to the wrong book, the wrong group, the wrong help.'+
 SO('this is why the chapter treats assessment as part of teaching itself, which the definition in step 6 makes explicit.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Teaching is a stream of quick decisions in a complex classroom, so teachers need accurate assessment all day long.',
 [('Michelle\'s day?','Every action is a decision based on assessing students (pp. 11–13).'),('How many interactions?','As many as 1,000 or even 1,500 a day, often with incomplete or inaccurate information (p. 13).'),('Doyle\'s five features?','Multidimensionality, simultaneity, immediacy, unpredictability, history.'),('What follows?','Decide reflectively, using evidence from assessment, reasoning and experience.')],
 'match a classroom moment to one of Doyle\'s features; choose why assessment is needed during teaching.',
 'Next step: ⑥ what classroom assessment is, and when teachers decide.'))],
trap=('Immediacy means that many things happen in the classroom at the same time.','That is simultaneity. Immediacy means the pace is fast, so there is little time to reflect before deciding.')))

# ---------- 6 ----------
STEPS.append(dict(t='What classroom assessment is',k='The definition, seven uses, and decisions before, during and after teaching',
h2='Classroom assessment: gathering, interpreting and using evidence',
vq='How does McMillan define classroom assessment, what is it used for, and when do teachers make decisions?',
scene='baScene',cap='The definition, the seven uses and the before/during/after decisions are McMillan\'s (p. 14), drawn by us. The teacher actions are our examples. The meters show our illustration of the reading\'s ideas, not data.',
guide=['Read the situation at the top: you are the teacher.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.'],
cards=[QS('After all this, what exactly counts as classroom assessment?',
 'Step 5 showed that teachers decide all day long, based on evidence. McMillan now gives his definition, which follows directly from that idea, lists what assessment is used for, and starts to sort decisions by when they are made.',
 ['The definition of classroom assessment','Why it is an umbrella concept','The seven uses','Decisions before, during and after instruction']),
('How does McMillan define classroom assessment?',
 '<p>'+A('Classroom assessment is gathering, interpreting and using evidence of student learning to support teacher decision making.')+
 'McMillan\'s definition (p. 14): <b>classroom assessment</b> means gathering, interpreting and using evidence of student learning to support teacher decision making in a variety of ways. Three verbs matter: <b>gather</b> (collect clues, from tests but also from observation and questions), <b>interpret</b> (work out what the clues mean), and <b>use</b> (act on them). <i>Our example:</i> Michelle hears Dawn read (gather), realises she has memorised the words (interpret), and gives her a new book (use).'+
 SO('assessment that is gathered but never interpreted or used has not done its job.')+BR('Next: why it is an umbrella concept.')+'</p>'),
('Why is assessment an umbrella concept?',
 '<p>'+A('Because it covers many techniques, strategies and uses, so it is far more than testing.')+
 'McMillan stresses that assessment is an umbrella concept that covers many techniques, strategies and uses, "much more than simply testing" (p. 14). Observation, questions, homework, projects, portfolios and tests all count. This is the one sentence we quote from this reading.'+
 SO('when an exam option equates assessment with tests, it is wrong according to McMillan.')+BR('Next: what assessment is used for.')+'</p>'),
('What is classroom assessment used for?',
 '<p>'+A('For seven uses: diagnosing, monitoring, documenting, improving learning and motivation, grading, informing parents and improving instruction.')+
 'McMillan lists seven uses (p. 14). Uses 1 to 4 and 7 help learning and teaching while they happen; 5 and 6 report learning to others:'+TL([('1','diagnosing strengths, weaknesses, misunderstandings and errors'),('2','monitoring effort and progress'),('3','documenting learning'),('4','improving learning, motivation and 21st-century skills'),('5','assigning grades'),('6','giving feedback to parents'),('7','improving instruction')])+
 SO('only some of these uses are about grades; most are about helping students and teachers do better.')+BR('Next: when teachers make their decisions.')+'</p>'),
('When do teachers make assessment-based decisions?',
 '<p>'+A('Before instruction (goals, activities, materials), during instruction (pace, attention, adjustments) and after instruction (evaluating learning, activities and themselves).')+
 'The required pages end with the start of the section on instructional decision making (p. 14). McMillan sorts decisions by when they happen. <b>Before</b> instruction teachers set learning goals, choose activities and prepare materials. <b>During</b> instruction they decide on delivery and pace, attention, behaviour and adjustments to the plan. <b>After</b> instruction they evaluate student learning, the activities and themselves, grade, and decide what to teach next.'+
 SO('keep this timeline in mind: reading 3 (Chen and Bonner) builds its four stages of assessment on a similar before, during and after logic.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Classroom assessment is gathering, interpreting and using evidence of learning to support decisions, an umbrella concept with seven uses and decisions before, during and after teaching.',
 [('Definition?','Gathering, interpreting and using evidence of student learning to support teacher decision making (p. 14).'),('Umbrella concept?','Many techniques, strategies and uses; much more than testing.'),('Seven uses?','Diagnose, monitor, document, improve learning and motivation, grade, inform parents, improve instruction.'),('When?','Before, during and after instruction.')],
 'choose the definition of classroom assessment; classify a teacher action as before, during or after instruction; recognise that informal observation is assessment.',
 'Then: the verdict of the chapter, and Lock it in.'))],
trap=('Classroom assessment means the tests and exams a teacher gives.','McMillan defines it as gathering, interpreting and using any evidence of learning to support decisions; informal observation and questions count too.')))
