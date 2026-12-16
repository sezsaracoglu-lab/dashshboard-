# Theme 1 · Reading 2 · Brod (2021) · Generative learning: which strategies for what age?
STEPS2=[]

# ---------- 1 ----------
STEPS2.append(dict(t='The question',k='Who wrote it, and what counts as generative',
h2='Do learning strategies that work for students also work for children?',
vq='What is a generative learning strategy, and why does its age matter?',
scene='glsDefScene',cap='Our study activities, sorted with Brod\'s definition (pp. 1295–1296).',
guide=['A study activity appears.','<b>Decide</b>: does the learner produce something meaningful that goes beyond the information given?','It lands in the generative or the not-generative bin, with Brod\'s reasoning.'],
cards=[QS('A strategy that helps university students: will it help an 8-year-old too?',
 'Reading 1 showed that producing something new (the constructive mode) deepens learning. Brod takes six such strategies and asks a question most research skips: for which ages has each one actually been shown to work?',
 ['Who wrote it, and what kind of article it is','What a generative learning strategy is','Which strategies count, and which do not','The six strategies and the main finding']),
('Who wrote it, and what kind of article is this?',
 '<p>'+A('A review by Garvin Brod (2021), DIPF Leibniz Institute and Goethe University Frankfurt, in <i>Educational Psychology Review</i>.')+
 'It reports no new experiment: it reviews existing studies and meta-analyses (studies that statistically combine many studies) on six strategies, focusing on studies with school-age students. Brod\'s starting point: "teaching an 8-year-old is different from teaching a 16-year-old" (p. 1295), yet most strategy research was done with university students, so we do not know whether the "best" strategies work equally well at every age.'+
 SO('read it as a map of the evidence per strategy and per age group, ending with a call for new research.')+BR('Next: what "generative" means.')+'</p>'),
('What is a generative learning strategy?',
 '<p>'+A('An activity in which learners create something meaningful of their own that goes beyond what the teacher gave them.')+
 'To do this, learners must activate <b>prior knowledge</b> (what they already know) and link it to the new information, which is assumed to integrate the new information into their existing knowledge. The idea comes from the <b>constructivist</b> view: learning is an active construction based on prior knowledge (p. 1296). Brod notes that this is nearly the same distinction as Chi\'s between active and constructive activities: generative learning strategies (GLSs) are examples of constructive activities (reading 1).'+
 SO('highlighting or paraphrasing are active, not generative: nothing new is produced.')+BR('Next: the tricky cases.')+'</p>'),
('Which strategies count, and which do not?',
 '<p>'+A('Practice testing counts, even with wrong answers; summarizing and enacting are left out because they are hard to classify.')+
 TL([('✔ Testing','generating answers to test questions goes beyond the information given, so it counts, whether the answer is right or not'),('? Summarizing','counts only if learners enrich the text with new content, not if they only paraphrase or condense: left out'),('? Enacting','using models to show a story, or making gestures, may or may not go beyond the information: left out')])+
 'The review also covers only strategies used <b>individually</b> (not collaborative generation, which is not assumed to be worse), only <b>school-age</b> children and older, and only <b>declarative knowledge</b> (knowing that, such as facts and concepts), not procedural knowledge (pp. 1296–1297).'+
 SO('Brod draws the border at "produces something new", like ICAP\'s border between active and constructive.')+BR('Next: the six strategies and the main finding.')+'</p>'),
('What are the six strategies, and what is the main finding?',
 '<p>'+A('All six work for university students; for younger students the evidence is mixed: testing and predicting seem to work early, drawing and questioning seem largely ineffective before secondary school.')+
 'The six: generating <b>concept maps</b>, <b>explanations</b>, <b>predictions</b>, <b>questions</b>, <b>answers</b> (practice testing) and <b>drawings</b>. For each, Brod asks (1) how it is supposed to work, (2) for which ages it has been shown to work, and (3) whether there are age differences (abstract, p. 1295).'+
 SO('"Does this strategy work?" is incomplete: the right question is "for whom?".')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('A generative learning strategy makes learners produce something meaningful beyond the given information; Brod reviews six of them and finds all work for university students, but not all for children.',
 [('Who and what?','Brod (2021), a review in <i>Educational Psychology Review</i>, focused on age.'),('Definition?','Produce something meaningful beyond the information given; activates prior knowledge.'),('In or out?','Testing in; summarizing and enacting out; individual, school age, declarative knowledge.'),('Main finding?','All six favourable for university students; testing and predicting early; questioning and drawing late.')],
 'decide whether an activity is a generative learning strategy; link GLSs to ICAP\'s constructive mode.',
 'Next step: ② why age should matter at all.'))],
trap=('Summarizing is one of the six generative strategies Brod reviews.','Summarizing is left out: it is generative only when learners add new content, which is hard to tell, so Brod excludes it (as he does enacting).')))

# ---------- 2 ----------
STEPS2.append(dict(t='Why age should matter',k='Three deficiencies, three developmental processes',
h2='Children use strategies less, and gain less from them',
vq='Why should the same strategy work differently at different ages?',
scene='glsDevScene',cap='Our children, diagnosed with the three deficiencies and three developmental processes (pp. 1297–1299).',
guide=['A child and a strategy appear.','<b>Diagnose</b> what goes wrong, or which developing ability is missing.','The deficiency or developmental process is named.'],
cards=[QS('If a child is told to use a good strategy and still does not learn more, what is going on?',
 'Before reviewing the strategies, Brod sets up the developmental reasons to expect age differences. These terms explain every later finding, and they are typical exam material.',
 ['Three ways strategy use goes wrong in children','Increasing knowledge','Increasing cognitive capacities','Increasing metacognition']),
('In which three ways can strategy use go wrong in children?',
 '<p>'+A('Production deficiency (not using it spontaneously), mediation deficiency (not profiting even when prompted) and utilization deficiency (using it, but gaining less than older learners).')+
 TL([('Production','the child does not spontaneously apply an appropriate strategy in the first place (the most prominent difficulty)'),('Mediation','prompted to use it, the child lacks the cognitive prerequisites to profit, even after extensive training'),('Utilization','the child uses the strategy spontaneously, but it helps less than it helps older children or adults')])+
 '<i>Our example:</i> Noah (7) never thinks of drawing a map of a story (production); when told to, his map does not help him (mediation); Emma (8) draws maps on her own, but gains less from them than her teenage sister (utilization). Elaboration and organization strategies become more efficient through childhood and well into adolescence (p. 1297).'+
 SO('telling a child to use a strategy solves only the first problem.')+BR('Next: why these deficiencies shrink with age.')+'</p>'),
('How does growing knowledge help?',
 '<p>'+A('More world knowledge gives a richer network to link new material to, and frees up capacity for elaborating.')+
 'In the first two decades, age and world knowledge are closely correlated. Knowledge helps directly (strategies that use prior knowledge need prior knowledge) and indirectly: a richer semantic network makes it easier to relate new material to known concepts, and known material costs less effort, which frees cognitive capacity (Bjorklund, 1987). But studies that controlled for knowledge still found age differences, so knowledge is not the only source (p. 1298).'+
 SO('a child with little knowledge has little to activate, and that is exactly what generative strategies rely on.')+BR('Next: cognitive capacities.')+'</p>'),
('How do cognitive capacities and metacognition help?',
 '<p>'+A('Executive functions make reasoning possible; metacognition lets learners monitor and adjust their strategy.')+
 '<b>Executive functions</b> are working memory, inhibition (stopping an automatic response) and shifting between tasks; they mature with the prefrontal cortex and underlie the ability to reason and to test and revise mental models. Every GLS needs at least basic reasoning, so weak executive functions should limit all of them. <b>Metacognition</b> means monitoring (knowing how well you understand) and control (adjusting what you do). It matures late, like executive functions, and is needed to understand why a strategy helps and to adapt it (p. 1298).'+
 SO('knowledge, cognitive capacity and metacognition are the three prerequisites; strategies differ in which of them they need most.')+BR('Next: the hopeful side.')+'</p>'),
('Is there a hopeful side?',
 '<p>'+A('Yes: any strategy that does work for elementary-school children should help them even more than older learners, who use strategies spontaneously anyway.')+
 'Brod turns the bleak picture around (p. 1299): because children rarely use strategies on their own, a strategy that works for them adds more than it adds for adults. The real questions are which strategies work for children, whether some need a certain level of capacity first, and whether strategies can be adapted to work better for young learners.'+
 SO('the review is not "children cannot learn this way", but "find out which ways, and how to adapt them".')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Children show production, mediation and utilization deficiencies; strategy use grows with knowledge, executive functions and metacognition, which is why age differences are expected.',
 [('Deficiencies?','Production (not spontaneous), mediation (no benefit when prompted), utilization (less benefit when used).'),('Knowledge?','Richer network to link to; frees capacity; not the only reason.'),('Capacities?','Executive functions: working memory, inhibition, shifting; needed to reason.'),('Metacognition?','Monitoring and control; late-maturing; needed to use and adapt strategies.')],
 'match a described child to the right deficiency; name the developmental process a strategy depends on.',
 'Next step: ③ concept mapping.'))],
trap=('A mediation deficiency means the child does not use the strategy spontaneously.','That is a production deficiency. Mediation deficiency means the child does not profit even when prompted to use the strategy.')))

# ---------- 3 ----------
STEPS2.append(dict(t='Generating concept maps',k='Works from grade 4, with the right support',
h2='Concept maps: anchor the new in the known',
vq='How do concept maps work, for which ages, and how can they be adapted for different learners?',
scene='glsMapScene',cap='Effect sizes from Schroeder et al. (2018) as reported on p. 1300; the support levels follow Gurlitt and Renkl (2008) and Karpicke et al. (2014), p. 1301. Our layout.',
guide=['A learner and a concept-map task appear.','<b>Choose</b> the version that fits: full map, fill-in map, or labels only.','The study shows what happened, and the effect sizes fill in.'],
cards=[QS('Should a 10-year-old and a university student get the same concept-map assignment?',
 'Concept mapping is one of the meeting\'s examples of adapting a strategy to learners. This step shows when it works and how the support must change with age.',
 ['How it is supposed to work','For which ages it works','How support must change with age','What this means for adapting it']),
('How are concept maps supposed to work?',
 '<p>'+A('They activate prior knowledge so new concepts can be anchored to it (Ausubel\'s assimilation theory).')+
 'A <b>concept map</b> shows concepts as nodes, linked by labelled lines that show how they relate. Following Ausubel (1960), meaningful learning means anchoring new ideas in previously acquired knowledge, and Novak developed concept maps to support exactly that. Because the review is about generation, Brod only counts maps that students at least partly generate (modify or build). Meta-analyses also suggest that self-generating a map works better than studying a provided one, though not all reviews agree. Maps are often used as <b>advance organizers</b>: before new material, to activate relevant prior knowledge (pp. 1299–1300).'+
 SO('the map is a tool to connect new to known, not just a nice picture of the content.')+BR('Next: for which ages.')+'</p>'),
('For which ages does concept mapping work?',
 '<p>'+A('From grade 4 onwards, with similar effects at every age; below grade 4 there is not enough evidence.')+
 'In the meta-analysis of Schroeder et al. (2018), generating concept maps improved achievement by <b>0.72 SDs</b> overall: 1.05 against passive conditions (such as hearing a lecture) and 0.48 against active ones (such as summarizing). By grade: 4th to 8th graders 0.68, 9th to 12th 0.74, college 0.73. An <b>effect size in SDs</b> (standard deviations) expresses how far the average learner moves: 0.72 is a medium-to-large gain. The youngest children in the studies were fourth graders; Novak says from experience that maps work only from grade 4, without data, and maps need writing skills (pp. 1300–1301).'+
 SO('this is "Favorable" from grade 4 and "Insufficient" below it in Table 1. Note how the comparison condition changes the effect size (our link: this is what ICAP predicts).')+BR('Next: support and age.')+'</p>'),
('How should the support change with age?',
 '<p>'+A('Younger learners need more structure: a partly built map works better for them, while older students profit from building more themselves.')+
 '<b>Gurlitt and Renkl (2008)</b> compared high-school and university students: university students learned more from a <b>low-coherence</b> map (they had to draw and label the lines themselves), high-school students from a <b>high-coherence</b> map (only labelling existing lines). This is an interaction: the best version depends on age. Prior knowledge was not measured, so it may partly explain the interaction. <b>Karpicke et al. (2014)</b>: late-elementary children who had to build the whole map alone made poor maps and gained nothing; children who only filled in parts of an existing map did better than both the no-support and the no-map children (p. 1301).'+
 SO('a badly fitted version can make a good strategy useless for a particular age group.')+BR('Next: what this means for adapting it.')+'</p>'),
('How can concept mapping be adapted for different learners?',
 '<p>'+A('Adjust how much the learner must generate: give more of the map, or only the lines to label, to learners with less knowledge or capacity.')+
 'Building a map demands prior knowledge, working memory and self-regulation, and the demand depends on how complex the topic is and how much structure is given. <i>Our example:</i> for a grade 4 class, give the map with concepts placed and ask them to fill in the missing links; for grade 10, give the concepts and let them draw and label the links; for university, give only the topic. Brod calls for studies that vary the amount to be generated within and across age groups (p. 1301).'+
 SO('adapting is turning a support dial, not choosing a different strategy.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Concept mapping activates prior knowledge to anchor new concepts; it works from grade 4 at every age (0.72 SDs overall), but younger learners need a partly built map to profit.',
 [('Mechanism?','Ausubel: anchor new concepts in prior knowledge; often an advance organizer.'),('Ages?','Grade 4 onwards (0.68, 0.74, 0.73 SDs); insufficient evidence below grade 4.'),('Comparison matters?','1.05 against passive, 0.48 against active conditions.'),('Adapting?','More given structure for younger learners (Gurlitt &amp; Renkl; Karpicke et al.).')],
 'read the effect sizes; explain the map-coherence × age interaction; adapt a mapping task to an age group.',
 'Next step: ④ generating explanations.'))],
trap=('Generating a whole concept map yourself is always best, because it is the most generative.','For younger learners a whole map can be too demanding and gives no benefit; partly given maps worked better (Karpicke et al., 2014).')))

# ---------- 4 ----------
STEPS2.append(dict(t='Generating explanations',k='Works widely, mixed for young children',
h2='Explaining: elaborative interrogation and self-explanation',
vq='How does explaining work, and why is the evidence mixed for elementary-school children?',
scene='glsExplScene',cap='Effect sizes from Bisra et al. (2018) and Rittle-Johnson et al. (2017), and the age studies, as reported on pp. 1302–1303. Our layout.',
guide=['A study on explaining appears.','<b>Predict</b> the result: did explaining help, and for which age?','The result appears, with what it means for age differences.'],
cards=[QS('If a child explains why something happens, does she learn more than a child who just reads?',
 'Explaining was central in reading 1 (self-explaining). Brod adds age: explaining requires reasoning, so it might work less for young children.',
 ['How explaining is supposed to work, in two forms','What the meta-analyses show','What happens with young children','The overall pattern']),
('How is explaining supposed to work?',
 '<p>'+A('It activates prior knowledge, integrates and organizes the new information, and prompts inferences beyond the text, so it requires reasoning.')+
 'Two forms (p. 1302): <b>elaborative interrogation</b> means answering "Why?" questions about the material, explaining to other people; <b>self-explanation</b> means explaining to yourself, with a wider range of questions, often silently while reading. Brod treats them together, noting that explaining to others may be more demanding. Explaining also encourages processing similarities and differences, which helps memory.'+
 SO('explaining is generative because the reasons are not in the text: the learner must infer them.')+BR('Next: the meta-analyses.')+'</p>'),
('What do the meta-analyses show?',
 '<p>'+A('Self-explanation helps on average (0.55 SDs; 0.41 when time is equated), a little less in school than at university.')+
 'Bisra et al. (2018): 0.55 SDs overall; 0.41 when time on task was equated (because explaining also takes longer). By age: elementary 0.48 (10 studies), high school 0.43 (13 studies), university 0.61, but most studies did not equate time, so these are overestimates. In mathematics (Rittle-Johnson et al., 2017): 0.33 SDs for short-term conceptual knowledge, and none of the elementary-school studies showed <b>lasting</b> benefits (p. 1302).'+
 SO('time on task is an alternative explanation: part of the gain may come from simply spending longer.')+BR('Next: young children.')+'</p>'),
('What happens with young children?',
 '<p>'+A('The results are mixed: some studies with young children find benefits, others find none, and the benefit seems to increase with age.')+
 'Reasoning limits: children only consistently draw inferences from deep structural similarity around <b>age 9</b> (Gentner &amp; Toupin, 1986). Yet explaining helped children as young as 3 in the lab (Legare &amp; Lombrozo, 2014) and in elementary classrooms (Pine &amp; Messer, 2000). In grades 2 to 4, self-explaining beat solving fewer problems but equalled solving extra problems in the same time (McEldoon et al., 2013); because extra problem solving is itself generative, Brod reads this rigorous control as some evidence that explaining helps even in elementary school. Elaborative interrogation helped grades 4 to 8 (Wood et al., 1990, which did not analyse age), but studies with younger children found no benefit (Miller &amp; Pressley, 1989; Wood et al., 1993); Pressley et al. (1992) concluded its benefit likely increases from early childhood to adulthood, perhaps through more accessible prior knowledge (p. 1303).'+
 SO('an age-related increase is suggested, but Brod calls it speculative: research comparing the same task across ages is lacking.')+BR('Next: the overall pattern.')+'</p>'),
('What is the overall pattern for explaining?',
 '<p>'+A('Favorable for university and secondary students, mixed for grades 4 and 5 and below (Table 1).')+
 'Explaining clearly works in many situations; for elementary-school children the evidence is mixed and the benefit seems to grow with age, possibly because explanation needs reasoning and accessible prior knowledge (p. 1303). <i>Our example:</i> asking a grade 2 child "why does the ice melt?" may work if she has relevant knowledge; asking her to explain an abstract science concept may not.'+
 SO('explaining is a "middle" strategy: not as early as testing, not as late as drawing.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Explaining (elaborative interrogation and self-explanation) needs reasoning; it helps on average (0.55; 0.41 time-equated), but evidence for elementary-school children is mixed.',
 [('Two forms?','Elaborative interrogation (why-questions, to others) and self-explanation (to oneself).'),('Meta-analyses?','0.55 overall, 0.41 time-equated; 0.48 elementary, 0.43 high school, 0.61 university; maths 0.33, no lasting effect in elementary.'),('Young children?','Mixed: benefits from age 3 in some studies; deep analogies around age 9.'),('Table 1?','Favorable, favorable, mixed, mixed.')],
 'explain why time on task matters; place explaining in Table 1; identify the reasoning prerequisite.',
 'Next step: ⑤ the two strategies that already work early.'))],
trap=('Explaining works equally well at all ages because even 3-year-olds benefited.','Some studies with young children found benefits, others none; overall evidence for elementary-school children is mixed and the benefit likely grows with age.')))

# ---------- 5 ----------
STEPS2.append(dict(t='Predicting and testing',k='The two strategies that work early',
h2='Guess first, retrieve often',
vq='Why do predicting and practice testing already work for young children?',
scene='glsEarlyScene',cap='Studies and effect sizes as reported on pp. 1303–1308. Our layout.',
guide=['A study with children of a certain age appears.','<b>Predict</b> whether the strategy helped, and why.','The result appears, with the mechanism behind it.'],
cards=[QS('Can a first grader already learn more by testing herself or by guessing first?',
 'Steps 3 and 4 showed strategies that need more support for young children. Two strategies stand out because they already work in the early grades. Understanding why is the key to the review.',
 ['How predicting works, and for which ages','Its age differences','How practice testing works, and for which ages','Its age differences']),
('How does predicting work, and for which ages?',
 '<p>'+A('A prediction activates prior knowledge and creates curiosity and surprise; it has helped learners from grade 2 to university.')+
 'The learner guesses an outcome before seeing it (in science: hypothesizing). Making the guess activates prior knowledge; it also stirs <b>curiosity</b> about the answer, and a wrong guess causes <b>surprise</b>; both are epistemic emotions that increase attention. Learning from it requires processing the <b>feedback</b> on the prediction, which needs basic executive functions. Evidence: fourth graders in physics (Inagaki &amp; Hatano, 1977), third and seventh graders in reading, grades 3 to 5 in belief revision (Brod et al., 2019), second graders learning facts (Marsh et al., 2012). Many classroom studies combined predicting with other tasks, and there is no meta-analysis, so how robust the effect is remains unclear (pp. 1303–1304).'+
 SO('predicting is Favorable in all four age groups of Table 1.')+BR('Next: age differences in predicting.')+'</p>'),
('Does predicting change with age?',
 '<p>'+A('No clear age differences have been found, although using feedback improves with age.')+
 'Sixth graders and college students both learned definitions better after generating a (mostly wrong) definition first (Metcalfe &amp; Kornell, 2007). In Breitwieser and Brod (2020), university students learned facts equally well after predicting or giving an example, but children in grades 4 and 5 learned clearly more after predicting (there was no passive control, so this says nothing about predicting versus doing nothing). In preschool to grade 3, guessing the second word of a pair helped more with age, because older children could better use corrective feedback and inhibit their wrong guess (Carneiro et al., 2018). Brod: tempting to speculate on an age increase, but the evidence is insufficient (pp. 1304–1305).'+
 SO('predicting works early; feedback processing may make it work even better later.')+BR('Next: practice testing.')+'</p>'),
('How does practice testing work, and for which ages?',
 '<p>'+A('Retrieving an answer activates related knowledge and strengthens the memory trace; testing works at all ages, independent of prior knowledge.')+
 '<b>Practice testing</b> (self-testing, retrieval practice) means repeatedly answering questions about material learned earlier, to practise, not to grade. Searching memory co-activates related knowledge that gets bound to the target, so there are more cues for later retrieval; even failed attempts help. Corrective feedback makes it most effective: the benefit of both early strategies depends on using feedback, which needs basic executive functions. Meta-analyses: <b>0.50 SDs</b> against restudying (Rowland, 2014), <b>0.60 to 0.70</b> including no-activity controls (Adesope &amp; Trevisan, 2017), with negligible differences between elementary, secondary and post-secondary students, and independent of prior knowledge (p. 1307).'+
 SO('testing is Favorable in all four age groups of Table 1, and it is the strategy reading 3 returns to.')+BR('Next: age differences in testing.')+'</p>'),
('Does testing change with age?',
 '<p>'+A('It works robustly from grade 1; one variant, the forward testing effect, works only for older children.')+
 'First and third graders both gained more from testing than from restudying (Lipowski et al., 2014); the gain was larger in third graders, but not significantly. The <b>forward testing effect</b> (testing on earlier material helps you learn the next material) appeared in college students, less in upper-elementary and not in lower-elementary children (Aslan &amp; Bäuml, 2016), probably because young children struggle to block interference from what they studied before, an executive function (pp. 1307–1308).'+
 SO('testing works early, with signs of an additional increase with age.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Predicting and practice testing seem to work already in lower elementary school, probably because they mainly require retrieving prior knowledge (Brod\'s tentative explanation); both depend on processing feedback, which improves with age.',
 [('Predicting?','Prior knowledge, curiosity, surprise, feedback; favorable from grade 2; no meta-analysis.'),('Age and predicting?','No clear differences; children gain more from predicting than from examples (Breitwieser &amp; Brod, 2020).'),('Testing?','Retrieval binds related knowledge; 0.50 versus restudy, 0.60–0.70 overall; all ages.'),('Age and testing?','Works from grade 1; the forward testing effect only in older learners.')],
 'explain why testing and predicting work for young children; recognise curiosity, surprise and feedback as mechanisms.',
 'Next step: ⑥ the two strategies that work late.'))],
trap=('Practice testing only helps if the learner gives the correct answer.','Even failed retrieval attempts can help, by structuring knowledge; testing is most effective with corrective feedback.')))

# ---------- 6 ----------
STEPS2.append(dict(t='Questioning and drawing',k='The two strategies that work late',
h2='Asking good questions and drawing good pictures are hard',
vq='Why do generating questions and drawings hardly work before secondary school?',
scene='glsLateScene',cap='Studies and effect sizes as reported on pp. 1305–1306 and 1308–1310. Our layout.',
guide=['A study with children of a certain age appears.','<b>Predict</b> whether questioning or drawing helped them.','The result appears, with the prerequisite that was missing.'],
cards=[QS('Why can\'t most third graders learn by asking their own questions?',
 'These two strategies are the opposite of step 5: they work for university students, but hardly for elementary-school children. Seeing what they demand explains the difference.',
 ['How questioning works','The evidence by age','How drawing works','The evidence by age']),
('How is generating questions supposed to work?',
 '<p>'+A('A good question requires elaborating prior knowledge and spotting gaps in your own understanding, so it needs metacognition.')+
 'Brod considers only questioning yourself (not questioning in pairs). Questions guide attention to the main ideas and help learners and teachers monitor understanding; question quality reflects both knowledge and how well learners judge their own understanding. Teaching students to ask questions also teaches them a self-regulatory strategy (p. 1305).'+
 SO('you can only ask a good question about what you don\'t understand if you notice what you don\'t understand.')+BR('Next: the evidence.')+'</p>'),
('For which ages does questioning work?',
 '<p>'+A('Favorable for university students, mixed for grades 4 to 9, and unfavorable for third graders, even after training.')+
 'Rosenshine et al. (1996), intervention studies: 0.35 SDs on standardized and 0.82 on non-standardized tests. College students consistently benefited, but only 1 of 4 studies with third graders did; a large third-grade study also found no benefit (Souvignier &amp; Kronenberger, 2007). Grades 4 and 5 benefited only with generic questions or question stems, which may no longer be true generation (King, 1994). Comparing grades 5, 8 and 11, self-generated questions were less effective than provided questions and no better than rereading at any age; their effect relative to rereading and the share of conceptual questions did rise with age, and only eleventh graders mostly asked about main ideas, while younger students asked factual questions about details (Denner &amp; Rickards, 1987). Ninth graders did benefit in King (1991) (pp. 1305–1306).'+
 SO('questioning needs high metacognition and prior knowledge, or heavy scaffolding from the teacher.')+BR('Next: drawing.')+'</p>'),
('How is generating drawings supposed to work?',
 '<p>'+A('Drawing means translating a text into a picture of spatial relations, which demands selecting, organizing, building a picture in your head, analogical reasoning and monitoring.')+
 'Following Van Meter and Garner (2005), drawing requires three processes: <b>selecting</b> relevant information, <b>organizing</b> it into a verbal representation, and <b>constructing</b> a matching nonverbal (picture) representation. A good drawing must be structurally similar to the text, so learners keep comparing the two (analogical reasoning), going back and forth between words and picture (monitoring). Unlike concept maps, drawings physically resemble what they show (p. 1308).'+
 SO('drawing to learn is a lot more than drawing: it is translating and checking.')+BR('Next: the evidence.')+'</p>'),
('For which ages does drawing work?',
 '<p>'+A('Favorable for university and secondary students (secondary only with high support); likely not effective for elementary-school children unless support is extremely high, which leaves little to generate.')+
 'Fiorella and Zhang (2018), a meta-analysis across a wide age range: drawing beat just reading for comprehension (0.46 SDs) and transfer (0.75), but beat provided illustrations only with very high support. Eighth graders given background parts for their drawings beat reading-only students (Schmeck et al., 2014). Fourth graders versus sixth graders: only sixth graders benefited, most when prompted to compare their drawing with a provided illustration; fourth graders did not benefit even then, not because of less knowledge (Van Meter et al., 2006). First and second graders did not benefit from drawing for arithmetic word problems, fifth graders did (Van Essen &amp; Hamaker, 1990) (pp. 1308–1310).'+
 SO('Brod expects drawing to have a slowly rising age trajectory that peaks only in early adulthood, because it needs analogical reasoning and monitoring. How it is done (accuracy, self-checking) matters as much as age.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Questioning and drawing need metacognition, prior knowledge and analogical reasoning, so they hardly work before secondary school and need strong support even then.',
 [('Questioning?','Spot gaps, elaborate knowledge; metacognition.'),('Evidence?','University favorable; grades 4–9 mixed (with stems); grade 3 unfavorable.'),('Drawing?','Select, organize, construct; analogy and monitoring.'),('Evidence?','0.46 (comprehension) and 0.75 (transfer) SDs versus reading, across ages; only 6th, not 4th graders benefited; grades 1–2 no benefit.')],
 'identify the missing prerequisite when a young child does not benefit; place questioning and drawing in Table 1.',
 'Next step: ⑦ Table 1, and why strategies differ.'))],
trap=('Fourth graders failed to benefit from drawing because they knew less about the topic.','In Van Meter et al. (2006), prior knowledge and comprehension were comparable; fourth graders did not benefit even with high support.')))

# ---------- 7 ----------
STEPS2.append(dict(t='Table 1, and why strategies differ',k='Retrieving versus constructing mediators',
h2='Some strategies need guesses, others need diagnosis',
vq='How do the six strategies compare across ages, and why do their age patterns differ?',
scene='glsTableScene',cap='Redrawn from Table 1 (p. 1298): evidence per strategy and age group. The explanation is from pp. 1310–1312.',
guide=['A question about the table appears, with the cells still hidden.','<b>Predict</b> the answer: which strategy, which age, which reason.','The rows fill in; the last two questions ask why the pattern differs and how certain it is.'],
cards=[QS('Why do all six strategies work for university students, but only some for children?',
 'Steps 3 to 6 reviewed the strategies one by one. Table 1 puts them side by side, and the discussion gives Brod\'s explanation, which is the heart of the meeting\'s question about development.',
 ['How to read Table 1','How certain the table is','Why the strategies differ','The one study that tested this']),
('How do you read Table 1?',
 '<p>'+A('Rows are the six strategies, columns are four age groups, and each cell says how good the evidence for that strategy is at that age.')+
 TL([('Concept mapping','favorable · favorable · favorable · insufficient'),('Explaining','favorable · favorable · mixed · mixed'),('Predicting','favorable in all four'),('Questioning','favorable · mixed · mixed · unfavorable'),('Testing','favorable in all four'),('Drawing','favorable · favorable · unfavorable · unfavorable')])+
 'Columns: university, secondary school, grades 4 and 5, below grade 4. The table uses grades rather than ages because most studies were done in classrooms; grades 4 and 5 get their own column because many studies were done there. That all six work at university is unsurprising: most were developed and tested there (p. 1310).'+
 SO('read across a row for a strategy\'s age pattern, down a column for what works at one age.')+BR('Next: how certain it is.')+'</p>'),
('How certain is the table?',
 '<p>'+A('Tentative: it rests on few studies, mostly published ones, so it probably overestimates effectiveness.')+
 'Brod lists the reasons (p. 1310): many cells rest on very few studies; studies without a benefit are less likely to be published (the <b>file-drawer problem</b>), so the table likely overestimates effects; there are very few studies below grade 4, perhaps because written tests are hard for young children, or because GLSs need self-regulation and inhibition that mature slowly. Few studies compared age groups directly, which limits conclusions about age differences.'+
 SO('treat the table as the current best summary, not as a settled law.')+BR('Next: why the strategies differ.')+'</p>'),
('Why do some strategies work early and others late?',
 '<p>'+A('Brod\'s tentative explanation: predicting and testing mainly need effortful retrieval of prior knowledge; questioning and drawing need constructing diagnostic questions or drawings, which takes more knowledge and metacognition.')+
 'All strategies rely partly on activating prior knowledge, but each also has its own prerequisites: some need basic reasoning, others good metacognitive monitoring. The general rise with age fits development: around age 10, abstract self-reflection emerges, which allows efficient use of knowledge-based strategies. But that alone cannot explain why strategies differ; their different prerequisites, which mature at different times, might (pp. 1310–1312). A guess or an answer can be produced from what you know; a good question or drawing must work as an explicit <b>mediator</b> (a tool for later retrieval), which you must design.'+
 SO('Brod calls this explanation tentative: the mechanisms are assumed, and rarely tested.')+BR('Next: the one study that tested it.')+'</p>'),
('Has this explanation been tested?',
 '<p>'+A('Only partly: one study linked children\'s pattern of benefit to their reasoning ability.')+
 'Breitwieser and Brod (2020) compared children in grades 4 and 5 with university students, generating either predictions or examples before seeing numerical facts, and measured reasoning. Students learned equally well in both conditions; children learned more after predicting. The more adult-like a child\'s pattern, the higher the child\'s reasoning scores. Brod names two gaps: few studies compare age groups, and even fewer study the mechanisms (for example by manipulating prior knowledge directly). The ideal test is longitudinal: a rise in a prerequisite should come before a rise in a strategy\'s effect. The less ambitious route compares age groups at one moment, as Breitwieser and Brod did (pp. 1311–1312).'+
 SO('different strategies can work differently for children, and this seems linked to how far their prerequisites have developed.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Table 1 shows all six strategies favorable at university, testing and predicting favorable at every age, and questioning and drawing unfavorable in young children; the likely reason is that strategies differ in their prerequisites.',
 [('Reading the table?','Strategies by four grade groups; favorable, mixed, unfavorable, insufficient.'),('Certainty?','Tentative; few studies; file-drawer problem; overestimates.'),('Why differences?','Retrieval (predict, test) versus constructing diagnostic mediators (question, draw).'),('Tested?','Breitwieser &amp; Brod (2020): children\'s benefit pattern linked to reasoning.')],
 'fill in or read a Table 1 cell; explain the retrieval versus mediator difference; name the table\'s limitations.',
 'Next step: ⑧ making it work for children, and for each learner.'))],
trap=('Table 1 proves that drawing does not work for children.','The table is tentative, based on few, mostly published studies; with very high support some limited drawing can help, and more research is needed.')))

# ---------- 8 ----------
STEPS2.append(dict(t='Making it work for every learner',k='Support, its limits, and beyond age',
h2='Turn the support dial, but keep it generative',
vq='How can generative strategies be adapted for younger or weaker learners, and why is age only a rough guide?',
scene='glsSupScene',cap='Our learners, matched with the support studies and the conclusion (pp. 1312–1313).',
guide=['A learner and a generative task appear.','<b>Choose</b> how much support to give, or which strategy to pick.','See whether it stays generative and what the review suggests.'],
cards=[QS('If a strategy is too hard for a child, should you give up on it?',
 'The meeting asks how strategies can be adapted for different learners and how development shapes their effect. Brod ends with practical answers and one important limit.',
 ['How support makes strategies work for children','Where support stops working','Why age is only a rough guide','The conclusion']),
('How can support make a strategy work for younger learners?',
 '<p>'+A('Give part of the material to be generated, or give metacognitive prompts.')+
 'Three studies show it: parts of a concept map instead of the full map (Gurlitt &amp; Renkl, 2008; Karpicke et al., 2014), and prompts for sixth graders to compare their drawing with a provided illustration (Van Meter et al., 2006). Giving part of the material frees cognitive capacity for the task and for retrieving prior knowledge; a <b>metacognitive prompt</b> (a cue that reminds learners to check their understanding) compensates for weaker monitoring (p. 1313).'+
 SO('younger learners, or learners with weaker prerequisites, need more support during generative tasks.')+BR('Next: the limit.')+'</p>'),
('Where does support stop working?',
 '<p>'+A('When learners are given everything, nothing is left to generate, so the strategy stops being generative and probably stops helping.')+
 'Support helps only up to a limit (p. 1313). <i>Our example:</i> a fill-in concept map with two missing links is still generative; a complete map to copy is not, it is active at best (reading 1). The same concern appeared with questioning: question stems may turn generating into applying given questions (step 6).'+
 SO('the design rule: give as much support as needed, but leave the key generation to the learner.')+BR('Next: beyond age.')+'</p>'),
('Why is age only a rough guide?',
 '<p>'+A('Age is not the cause: what matters is a learner\'s knowledge, cognitive and metacognitive capacities, which differ a lot between children of the same age.')+
 'The problem is not being 8 years old, but the prerequisites that 8-year-olds usually have not yet developed. Age is only a crude proxy for those prerequisites, so it gives only a rough heuristic. The distant goal: choose the best strategy for each learner individually, based on that person\'s prerequisites (p. 1312).'+
 SO('"what is the best strategy?" has different answers for different learners.')+BR('Next: the conclusion.')+'</p>'),
('What is the conclusion?',
 '<p>'+A('Generative strategies differ strongly in how well they work for young children; knowing their prerequisites helps select the best strategy and support for each student.')+
 'Some seem to work already for first graders, others not well before late high school. Development research has identified prerequisites and their trajectories, but more research is needed on how strategies differ in mechanisms and prerequisites (p. 1313).'+
 SO('our example: in a study app for young children, testing and predicting are the safest core; questioning and drawing need older users or heavy support.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Support (partial material, metacognitive prompts) helps younger learners use generative strategies, up to the point where nothing is left to generate; age is only a proxy for prerequisites.',
 [('Support?','Partial concept maps; prompts to compare drawing with an illustration.'),('Limit?','If everything is given, it is no longer generative.'),('Beyond age?','Prerequisites differ within an age; individualized selection is the goal.'),('Conclusion?','Strategies differ in effectiveness for children; prerequisites guide selection and support.')],
 'adapt a strategy for a younger learner without removing the generation; explain why age is a proxy.',
 'Then: the verdict of the whole review, and Lock it in.'))],
trap=('The more support you give a young learner, the better the generative strategy works.','Support helps only up to a limit: if learners no longer have to generate anything, the strategy stops being generative and is unlikely to help.')))
