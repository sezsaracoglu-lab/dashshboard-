# Theme 8 · Reading 1 · Hajian (2019) · review article · teaching cards, approved v2 format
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
STEPS.append(dict(t='What transfer is',k='Who wrote it, the definition, and why transfer is hard',
h2='Transfer: using what you learned in a new situation',
vq='What is transfer of learning, what counts as a "new situation", and why is transfer so often a problem?',
scene='trScene',cap='The three kinds of novel context are from Hajian (2019, p. 95); the situations are our examples.',
guide=['Read the case at the top.','<b>Tap</b> the moment that fits the question.','Read why, including what the other moments show.','At the end, see how many you spotted; play again for a new order.'],
cards=[QS('If you can do something in class, can you also do it in real life?',
 'This is the first reading of the last theme. All earlier themes were about how people learn; this one asks whether that learning shows up later, somewhere else. That is what education and training are ultimately for.',
 ['What kind of text this is','What transfer means','What counts as a "new situation"','Why transfer is so often a problem']),
('Who wrote it, and what kind of text is this?',
 ''+A('A review article by Shiva Hajian (2019, Simon Fraser University) in the <i>IAFOR Journal of Education</i>: it compares transfer theories and teaching methods from earlier research, and reports no new study of its own.')+
 'Hajian chooses a few traditional and newer theories (she says discussing all of them is beyond the scope) and then describes teaching methods mainly from <b>social constructivist</b> approaches, the view that people build knowledge by taking part in social, real-life activity. She chose these because contextual and inquiry methods are widely used in science and technology research and have empirical support (p. 95). So the reading is a guided tour, not a test of one theory. '+
 SO('trust it as a map of the main ideas; the studies it mentions are told briefly, mostly without numbers.')+BR('Next: what transfer means.')+''),
('What is transfer of learning?',
 ''+A('Transfer is the productive application of prior learning and experiences in novel contexts.')+
 'Many researchers define it this way (Gass &amp; Selinker, 1983; Gick &amp; Holyoak, 1987; Roediger, 2007; p. 95). "Productive" means the old learning actually helps you do something in the new place. <i>Our example:</i> you learn percentages in maths, and later use them to check whether a "30% off" price in a shop is right. Hajian also notes that the line between learning and transfer is not sharp (Perkins &amp; Salomon, 1992): transfer becomes interesting when learning is used beyond the place where it was learned, the <b>hoped-for transfer</b> (p. 102). A student may know the words on the English test (ordinary learning) but not use them in daily speech (the desired transfer); or solve the worksheet problems (ordinary learning) but not similar questions in an authentic problem-solving context (the desired transfer) (pp. 102–103). '+
 SO('transfer is the moment learning travels; passing the test in the same setting is not yet transfer.')+BR('Next: what counts as a new situation.')+''),
('What counts as a "novel context"?',
 ''+A('Any situation that is different from the one in which the learning took place: a different domain, a new goal, or a different way of being assessed.')+
 'This sounds vague, Hajian admits, but most studies treat a novel context as a situation that is potentially different from the original learning situation (McDaniel, 2007). Applying knowledge to a <b>different domain</b>, aligning it with a <b>new goal</b>, or being <b>assessed differently</b> all count (Barnett &amp; Ceci, 2002; Pan &amp; Richard, 2018; p. 95). <i>Our examples:</i> using statistics from a psychology course in a marketing job (new domain); learning to write essays for grades and using that skill to write a job application (new goal); practising multiple-choice questions and then facing an open question on the same topic (assessed differently). '+
 SO('the new situation does not have to be dramatic: a new kind of test already counts.')+BR('Next: why transfer so often fails.')+''),
('Why is transfer a problem?',
 ''+A('Because students often find it very hard to transfer knowledge to situations other than the one in which it was learned, and research findings on how to help them vary a lot.')+
 'A large body of research shows this difficulty (Gilbert et al., 2011; p. 95). Researchers therefore look at the cognitive and metacognitive processes during learning (thinking, and thinking about one\'s own thinking) to find what helps later use of knowledge. The result is a huge literature with many perspectives and large variability among findings (Blume et al., 2010). Hajian\'s goal is to find the factors that consistently help, and examples of teaching that gives learners the best chance to apply what they learn (p. 95). Her conclusion, which you will meet at the end: if transfer fails, the whole learning system should be questioned, because there are no quick fixes (p. 104). '+
 SO('transfer is the weak spot of education, which is why a whole meeting is devoted to it.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Transfer = the productive application of prior learning in a novel context (new domain, new goal, or a different assessment); it is hard and does not happen by itself.',
 [('What kind of text?','A review of theories and teaching practices; no new data.'),('What is transfer?','Productive application of prior learning and experiences in novel contexts.'),('Novel context?','A different domain, a new goal, or being assessed differently.'),('Why a problem?','Students often fail to transfer; findings on how to help vary widely.')],
 'recognise whether a case is transfer; name what makes a context "novel".',
 'Next step: ② the types of transfer: near and far, positive and negative.'))],
trap=('Doing well on a test in the course where you learned the material shows transfer.','That is ordinary learning in the same context. Transfer means using it in a novel context: another domain, goal or type of assessment.')))

# ---------- 2 ----------
STEPS.append(dict(t='Types of transfer',k='Near and far, positive and negative',
h2='Near or far? Positive or negative?',
vq='What is the difference between near and far transfer, and between positive and negative transfer?',
scene='tyScene',cap='Definitions from Hajian (2019, p. 103); the graphs are illustrative, built on her language example.',
guide=['Read the situation and the question.','<b>Tap</b> the graph that matches.','Read why the other graphs do not fit.','The data are illustrative: they show the direction the reading describes.'],
cards=[QS('Is using your homework method on the exam the same kind of transfer as using chess strategy in business?',
 'Step 1 defined transfer. But transfer comes in kinds, and exams love to ask you to classify a case. Two dimensions matter: how far the new situation is from the old one, and whether the old learning helps or hinders.',
 ['Near transfer','Far transfer','Positive and negative transfer','Why research focuses on positive transfer']),
('What is near transfer?',
 ''+A('Near transfer is applying the same knowledge in very similar contexts.')+
 'Hajian links near and far to the difference between ordinary and desired transfer (Perkins &amp; Salomon, 1992; Kassai et al., 2019; p. 103). Her examples of near transfer: students meeting problems similar to the ones they practised in their homework, or a mechanic fixing an engine similar to older designs of the same model. <i>Our example:</i> a nurse who learned to take blood pressure on one machine uses a newer model of the same machine. '+
 SO('near = the new situation looks a lot like the old one.')+BR('Next: far transfer.')+''),
('What is far transfer?',
 ''+A('Far transfer is using knowledge in remote and dissimilar contexts.')+
 'Hajian\'s examples: a chess player applies basic strategic principles of the game, such as controlling the centre, to investing or to sport; an engineer applies trigonometric principles to a modern design (p. 103). <i>Our note:</i> far transfer usually needs the learner to see the deeper principle behind the surface. One important caution: the definition of near and far is <b>highly intuitive</b>; there is no specific measurement of how near or far two situations are (p. 103). '+
 SO('near and far are two ends of a scale, judged by how different the situations look and work, not measured in units.')+BR('Next: positive and negative transfer.')+''),
('What are positive and negative transfer?',
 ''+A('Transfer is positive when earlier learning improves performance in the new context, and negative when earlier learning harms it.')+
 'We usually mean positive transfer, but negative transfer also happens (Chen &amp; Daehler, 1989; Cormier &amp; Hagman, 2014; Perkins &amp; Salomon, 1992; p. 103). Hajian\'s example: speakers of one language often find related foreign languages easier to learn (positive), but differences in pronunciation, vocabulary and grammar can confuse them and hinder learning (negative). <i>Our example:</i> someone used to driving on the right steers into the wrong lane in the UK. The two dimensions combine: a case is near or far, and positive or negative. '+
 SO('the same earlier learning can help in one respect and hinder in another.')+BR('Next: why research focuses on positive transfer.')+''),
('Why does research focus on positive transfer?',
 ''+A('Because negative transfer is mostly a problem in the early stages of learning a new domain, and learners usually correct their misconceptions as they gain experience.')+
 'Hajian says negative transfer can be real and problematic, but it does not seem as significant in education as positive transfer. So the main focus of transfer research is to know when, where and how the desired positive transfer occurs (p. 103). '+
 SO('negative transfer exists and you must know it, but the big question of the field is how to make positive transfer happen.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Near transfer = very similar contexts; far transfer = remote, dissimilar contexts (judged intuitively); positive transfer helps, negative transfer hinders.',
 [('Near transfer?','Same knowledge in very similar contexts (homework-like problems; similar engine).'),('Far transfer?','Knowledge in remote contexts (chess principles in investing; trigonometry in design).'),('Positive versus negative?','Earlier learning helps, or interferes (language example).'),('Why focus on positive?','Negative transfer is mostly an early-stage problem that experience corrects.')],
 'classify a case as near or far and positive or negative; spot the claim that near and far can be measured precisely.',
 'Next step: ③ the first theories: identical elements, and the low and high road.'))],
trap=('Near and far transfer are measured by the number of shared elements between two tasks.','Hajian stresses that near and far are highly intuitive: there is no specific measurement of how near or far two situations are.')))

# ---------- 3 ----------
STEPS.append(dict(t='Identical elements, low and high road',k='Thorndike, then Perkins and Salomon',
h2='From shared elements to two roads of transfer',
vq='What do the theory of identical elements and the theory of low and high road transfer say, and what do hugging and bridging mean for teaching?',
scene='lhScene',cap='The theory is Perkins and Salomon\'s, as described by Hajian (2019, p. 96); the missions and the scores are our illustration, not data from the reading.',
guide=['Read the mission: what will the trainees face after the training?','Spend your 4 blocks of training time on <b>practising the real task</b> (hugging) or <b>finding the principle</b> (bridging) with − and +.','Predict which test will go better, then run the training and read the two bars against the goal line.','Meet all three missions: one near, one far, one both.'],
cards=[QS('Does learning Latin make you a better thinker in general?',
 'Step 2 gave the types of transfer. Now the first two theories explain how transfer happens. The oldest says it depends on similarity; the next says there are two different routes, one through practice and one through deliberate thinking.',
 ['The theory of identical elements','Thorndike\'s study and its critics','Low road and high road transfer','Hugging and bridging in teaching']),
('What does the theory of identical elements say?',
 ''+A('Learning transfers from one activity to another (for example from training to performance) only if the two are highly similar and share many common elements; the more similar, the more transfer.')+
 'Thorndike and Woodworth proposed this in 1901, and it made transfer a major topic in educational psychology (Schunk, 2004; Singley &amp; Anderson, 1989; p. 95). The level of transfer depends on how similar the training context is to the target context of performance. <i>Our example:</i> a pilot trains in a simulator that copies the real cockpit, because the more elements are identical, the better the skills carry over. '+
 SO('in this view, to get transfer you make the learning situation look like the use situation.')+BR('Next: Thorndike\'s evidence, and its critics.')+''),
('What did Thorndike find?',
 ''+A('In a study of 8,564 high school students, Thorndike found that subjects such as maths, physics, chemistry, Latin and French had very little effect on problem-solving and strategic thinking.')+
 'The courses had built general learning skills and intellectual abilities, but not the efficient problem-solving needed for real-life problems. So Thorndike stressed the link between what school teaches and the demands of real life (p. 95). His theory of identical elements challenged teacher-centred teaching and became one of the pioneers of active learning theories. It was followed by Dewey\'s pragmatic view and his inquiry classrooms: classrooms should represent real-life situations and let students take part flexibly in different activities and social contexts (pp. 95–96). '+
 SO('studying a hard subject does not automatically make you a better problem solver in real life: what you learn must connect to what you will need.')+BR('Next: what critics said about the theory.')+''),
('What did critics say about identical elements?',
 ''+A('Hendrickson and Schroeder (1941) showed empirically that being able to formulate a general principle helped transfer more than practising highly similar tasks.')+
 'Their example was the principle of water refraction. They also noted that individual differences, such as the habit of verifying a judgment or the ability to generalise a principle for oneself, strongly influenced how much was transferred (p. 102). Hajian raises this criticism in her Discussion, not where she introduces the theory. More broadly, early transfer research focused on how much the "conditions of learning" resembled the "conditions of transfer" (Bransford et al., 2000), a focus that later theories questioned (p. 102). '+
 SO('similarity helps, but it is not the whole story: understanding the principle is a second route, which the next theory builds on.')+BR('Next: the low and high road.')+''),
('What are low road and high road transfer?',
 ''+A('Two connected mechanisms (Perkins &amp; Salomon, 1989): low road transfer happens automatically between very similar activities after much practice; high road transfer happens through mindful abstraction of general principles and a deliberate search for connections.')+
 '<b>Low road</b>: driving a small truck for the first time feels like driving a sedan, a habitual, reflexive response built by countless hours of practice. <b>High road</b>: a student who finishes a C++ programming course must deliberately search for connections between what was learned and a new game-design project; applying Newton\'s laws to building a model aircraft needs flexible adaptation of principles to a new environment. High road takes time for exploration, discovery and asking questions such as: what is the problem, which principles apply, how should the outcome be assessed (p. 96). So the theory offers two ways to increase transfer: <b>effective practice</b> and <b>mindful abstraction</b>. '+
 SO('low road = automatic, through practice and similarity; high road = deliberate, through understanding the principle.')+BR('Next: what this means for teaching.')+''),
('What are hugging and bridging?',
 ''+A('Hugging makes the learning look like the target performance, to promote automatic (low road) transfer; bridging prompts learners to abstract general rules and connect experiences, to promote high road transfer.')+
 'Perkins and Salomon (1992, p. 10) name these two strategies (p. 96). <b>Hugging</b>: giving students sample exam questions instead of only explaining exam strategies; a university job counsellor running mock interviews instead of giving general rules. <b>Bridging</b>: an instructor asks students to build an exam strategy from their previous exam experiences, so they reflect on strengths and weaknesses and make a general plan. To maximise high road transfer, designers should build generic skills usable in many situations (Winn, 1993). '+
 SO('hug when the target is known and similar; bridge when learners must carry a principle into situations you cannot predict.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Identical elements: transfer needs similar tasks (Thorndike); low road: automatic transfer through practice; high road: mindful abstraction; hugging and bridging teach each road.',
 [('Identical elements?','Transfer depends on shared elements between learning and performance.'),('Thorndike and critics?','School subjects barely improved problem-solving; general principles beat similar tasks (Hendrickson &amp; Schroeder, 1941).'),('Low versus high road?','Practice and similarity, versus deliberate abstraction and connection.'),('Hugging versus bridging?','Mock interviews and sample questions, versus abstracting a strategy from experience.')],
 'classify a teaching move as hugging or bridging; recognise low or high road in a case; know Thorndike\'s finding.',
 'Next step: ④ analogy and abstraction.'))],
trap=('Mock interviews are an example of bridging.','Mock interviews hug the target performance (low road). Bridging asks learners to abstract a general rule from their experiences.')))

# ---------- 4 ----------
STEPS.append(dict(t='Analogy and abstraction',k='Seeing the same structure under different surfaces',
h2='Analogy: the engine of abstraction, and its trap',
vq='What are abstraction and analogy, which four components does analogical problem solving have, and where can comparison go wrong?',
scene='anScene',cap='The four components and the overgeneralisation advice are from Hajian (2019, pp. 97, 103); the equations are our example.',
guide=['Read what you have to build.','<b>Tap</b> the cards on the right in the right order; they move into your sequence on the left.','A wrong tap shows a hint; finish the sequence to see why it works this way.','Play again for a new order of cards.'],
cards=[QS('Why can an expert see at a glance what a beginner cannot?',
 'Step 3 showed that high road transfer rests on abstraction. This step explains how abstraction works through analogy, why it is hard to do spontaneously, and how comparing examples can also mislead.',
 ['What abstraction is','Analogy and its four components','Why retrieval is the hard part','Experts and chess','The trap of overgeneralising']),
('What is abstraction?',
 ''+A('Abstraction is "an activity by which we become aware of similarities among our experiences" (Skemp, 1986, p. 21).')+
 'By seeing the underlying principle of actions and problems, we can transfer knowledge to situations that look completely different (Gick &amp; Holyoak, 1980; Hayes &amp; Simon, 1977; pp. 96–97). Hajian\'s examples: in biology the goal is to understand the genetic laws behind generations of pea plants, not the properties of particular plants; in physics, the principle of conservation of energy, not what happens to one spring (Chi et al., 1981). Science progresses because phenomena that look different on the surface share deep principles (p. 97). '+
 SO('abstraction looks past the surface to the structure, and the structure is what transfers.')+BR('Next: analogy, the main tool of abstraction.')+''),
('What is analogy, and what are its four components?',
 ''+A('Analogy is an effective mechanism for abstraction: comparing cases to extract what they share; problem solving by analogy has four components: retrieval, mapping structures, transferring solutions and generalisation.')+
 'Analogy may feel natural, but it relies on complex mechanisms that extract commonalities and discard unrelated information (Gentner, 1983; p. 97). Hajian\'s example: someone who can solve linear equations with added unknowns can probably solve ones with subtraction, multiplication or division by analogical comparison. The four components (Gentner, 1997; McFate &amp; Forbus, 2016):'+TL([('1','<b>Retrieval</b>: finding a familiar case (the source analogue) in memory.'),('2','<b>Mapping</b>: lining up the structure of the old and new case.'),('3','<b>Transferring the solution</b>: carrying the solution over.'),('4','<b>Generalisation</b>: forming a general rule (a new schema) from both.')])+
 SO('analogy is a chain of four steps, and transfer fails if any link breaks.')+BR('Next: which step is hardest.')+''),
('Which step is hardest, and what helps?',
 ''+A('Retrieval, finding a suitable source analogue, seems the most challenging step; explicit scaffolding such as hints and cues helps learners find it.')+
 'Many university students fail to use structurally similar analogies spontaneously (Gick &amp; Holyoak, 1980; Hayes &amp; Simon, 1977), even though analogies greatly help in forming new <b>schemas</b> (organised knowledge structures) (Gentner &amp; Hoyos, 2017; p. 97). Because structural similarity and mapping are so important, Hajian recommends including analogy as a support in instruction. Other robust mechanisms she names are self-explanation and the testing effect (p. 97). '+
 SO('students often have the right case in memory but do not think of it; a teacher\'s hint can unlock transfer.')+BR('Next: what experts do differently.')+''),
('What do experts do differently?',
 ''+A('Experts recognise the structural similarities between situations quickly and work with a few meaningful chunks, where novices are overwhelmed by details.')+
 'A novice looking at a chessboard in the middle of a game is overwhelmed by the amount of information; a chess expert quickly recognises structural similarities among positions and relations and works with manageable, meaningful pieces (Chase &amp; Simon, 1973; p. 97). Analogies can also serve as exploratory and creative tools for solving complex problems (p. 97). '+
 SO('expertise is largely seeing the structure, which is exactly what analogy and abstraction train.')+BR('Next: why abstract knowledge is still not enough.')+''),
('Why is abstract knowledge not enough?',
 ''+A('Because abstract knowledge does not guarantee transfer: studies from the 1980s found that contextual similarity often decides whether transfer happens, so knowledge must also be learned in context (Day &amp; Goldstone, 2011; pp. 97–98).')+
 'This view criticised school learning models as <b>decontextualised and individualised</b>: knowledge treated as abstract and separate from any context, owned by the individual learner (Wilson &amp; Myers, 2000). Acquiring abstract knowledge without being able to use it is, in Hajian\'s image, like having quality tools but being unable to use them. The result is a <b>gap between knowing and doing</b> that stops learners from using their knowledge in the right context (Bransford et al., 2000; Brown, Collins &amp; Duguid, 1989; p. 98). '+
 SO('abstraction is powerful, but knowledge also needs a context in which it is learned and used, which leads to situated learning.')+BR('Next: the trap of comparison.')+''),
('Where can comparison go wrong?',
 ''+A('Comparing examples can lead to overgeneralisation through the intuitive rule "same A, same B"; prompting students to explain and justify their rule helps.')+
 'Analogical encoding, learning by comparing similar cases, is effective for forming concepts and rules (Gentner et al., 2003; p. 103). But learners may overgeneralise, applying the intuitive rule "same A, same B" (Stavy &amp; Tirosh, 2000). Hajian\'s example (Ronen, 2012, as cited in Ronen, 2018): two rectangles with the same area but different lengths and widths are rolled into two cylinders; they keep the same area, but the volumes differ, yet many learners assume both area and volume stay the same. The remedy: make students aware of their intuitive wrong answers, using prompts and scaffolding at the right moment, for example asking them to explain why and how they abstracted a rule and what evidence supports it (p. 103). '+
 SO('comparison builds rules, but a rule built too fast can be wrong; ask "why does this rule hold?".')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Abstraction = seeing similarities among experiences; analogy = retrieval, mapping, transferring the solution, generalisation; retrieval is hardest; comparison can overgeneralise.',
 [('Abstraction?','Becoming aware of similarities among experiences (Skemp, 1986).'),('Four components?','Retrieval, mapping, transferring solutions, generalisation.'),('Hardest step and help?','Retrieval of a source analogue; hints and cues.'),('Experts?','See structure and work with meaningful chunks (chess).'),('Trap?','"Same A, same B" overgeneralisation; ask learners to justify their rule.')],
 'name the component in a case; say why students fail to use analogies; recognise overgeneralisation.',
 'Next step: ⑤ situated learning: learning by taking part.'))],
trap=('The hardest part of analogical problem solving is carrying the solution over to the new problem.','Hajian names retrieval, finding a suitable source analogue, as the most challenging component; hints and cues help.')))

# ---------- 5 ----------
STEPS.append(dict(t='Situated learning',k='Lave\'s tailors, communities of practice, apprenticeship',
h2='Learning by taking part: situated learning',
vq='What does situated learning theory say about learning and transfer, and what are legitimate peripheral participation and a community of practice?',
scene='slScene',cap='Claims taken from Hajian (2019, pp. 98–99), plus statements that are not in the reading.',
guide=['Read the claim in the box.','<b>Tap</b> whether the reading shows it in a study, presents it as theory or claim, or does not say it.','Read why, then judge the next claim.','At the end, see how many you judged right.'],
cards=[QS('How does a new tailor become a master without a textbook?',
 'Step 4 ended with a problem: abstract knowledge is not enough if learners never use it in context. Situated learning answers by putting learning inside real activity, among people who already do the work.',
 ['What situated learning says','Legitimate peripheral participation: the tailors','Communities of practice','Cognitive apprenticeship and the evidence']),
('What does situated learning theory say?',
 ''+A('Learning and cognition are situated: they develop through purposeful, authentic activities in social contexts, so learning and transfer happen when learners can "observe and practice in situ" (Brown et al., 1989, p. 34).')+
 'Hajian presents situated learning (Lave, 1988) as the theory that integrated many separate branches of research into a more complete theory of learning and transfer (p. 98). Knowledge is constructed when the learner becomes an active participant in a connected community where knowledge and culture are integrated. Learning is described as an unintentional rather than deliberate process. <b>In situ</b> means "in the real place". Hajian\'s comparison: a foreign language is learned by using words and grammar "within" society, not by memorising isolated words from the dictionary (p. 98). <b>Do not mix it up:</b> high road transfer is mindful and deliberate, whereas situated learning describes learning as unintentional, happening through participation (p. 98). '+
 SO('the unit of learning is not a person with a book but a person taking part in a practice.')+BR('Next: how newcomers become experts.')+''),
('What is legitimate peripheral participation?',
 ''+A('The way newcomers become experts: they start with small but real tasks at the edge of a community and gradually take on more central work (Lave &amp; Wenger, 1991).')+
 'Lave observed apprentice tailors. Newcomers started with seemingly trivial tasks, running errands, preparing materials and cleaning the workspace; then helped the masters finish details of the clothes; then helped with more and more advanced jobs (cutting, sewing, designing) until they became experts themselves. The early tasks are not trivial at all: they familiarise novices with the basic knowledge of the community (p. 98). "Legitimate" means the newcomer\'s place is accepted; "peripheral" means at the edge, at first. '+
 SO('learning happens by moving from the edge to the centre of a real practice.')+BR('Next: the community itself.')+''),
('What is a community of practice?',
 ''+A('A group of people with shared interests, goals and passions who regularly take part together in a sociocultural practice (Lave and Wenger).')+
 'Cognition develops in this kind of practice, and novices become experts by moving from peripheral participation to the central role (Chaiklin &amp; Lave, 1996; Lave, 1988; p. 98). Participation does not only mean informal activity: it can also be arranged in formal lessons, laboratory experiments, scientific conversations and workshops within the same community (Wenger, 1999; p. 99). '+
 SO('a classroom can be a community of practice too, if students take part in real activity of the field.')+BR('Next: cognitive apprenticeship and the evidence.')+''),
('What is cognitive apprenticeship, and what is the evidence?',
 ''+A('A teaching model in which an expert shows how to do a complex thinking task, coaches the learner and gradually withdraws support (Brown et al., 1989); studies show it works for maths, reading and writing, genetics, chemistry, clinical skills and web-based problem solving.')+
 'The studies all suggest that learners should immerse themselves in authentic learning environments and gain expertise by participating in the community of practice (p. 99). The reading gives these studies only as citations, without numbers; one example is Preston et al. (2015), where context-aware systems helped language learners track their progress beyond the classroom (pp. 98–99). You will see how cognitive apprenticeship works in step 6. '+
 SO('the evidence is a list of fields where apprenticeship-style learning worked, not one decisive experiment.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Situated learning: knowledge develops through authentic activity in a community; newcomers move from peripheral to central participation (LPP); a community of practice shares goals and practice.',
 [('Situated learning?','Learning and transfer through authentic social activity, "observe and practice in situ".'),('LPP?','Newcomers start with small real tasks and move to the centre (Lave\'s tailors).'),('Community of practice?','People with shared interests and goals in a regular practice; can be formal too.'),('Evidence?','Cognitive apprenticeship shown in many fields (cited without numbers).')],
 'recognise LPP in a case; define a community of practice; contrast situated with abstract, decontextualised learning.',
 'Next step: ⑥ four ways of teaching for transfer.'))],
trap=('In Lave\'s tailors, the first tasks were trivial and taught the apprentices nothing.','Lave argues these tasks are not trivial at all: they familiarise newcomers with the fundamental knowledge of the community.')))

# ---------- 6 ----------
STEPS.append(dict(t='Teaching for transfer',k='PBL, communities of practice, cognitive apprenticeship, games',
h2='Four ways of teaching that support transfer',
vq='Which instructional practices put situated learning into action, what does each involve, and what is the reading\'s conclusion?',
scene='ipScene',cap='The studies are from Hajian (2019, pp. 100–102); the bars are illustrative because she reports no numbers.',
guide=['Read what the study did.','<b>Predict</b> the result before you see it.','The bars appear: compare them with your prediction and read why.','Bars are illustrative where the reading gives no numbers.'],
cards=[QS('What should a lesson look like if we want students to use what they learn?',
 'Step 5 described learning by taking part. Hajian ends with four teaching models that build that into real courses. She also adds an honest note: it is hard to combine all the good ingredients in one programme.',
 ['What an authentic learning environment needs','Problem-based learning','Communities of practice in class','Cognitive apprenticeship','Games and simulations, and the conclusion']),
('What does a transfer-friendly learning environment need?',
 ''+A('An authentic environment with authentic activities, access to expert performance, scaffolding at critical times, support for building knowledge together, and monitoring (Herrington &amp; Oliver, 1995, 2000).')+
 'This prepares learners for the complex problems of real life (Brown &amp; Duguid, 1993; p. 99). Although few programmes combine all of these, models such as problem-based learning (PBL), communities of practice (CoP), cognitive apprenticeship (CA) and game-based learning (GBL) integrate many of them: collaboration, coaching, practice, problem solving and reflection (p. 99). '+
 SO('the four models are four practical recipes for situated learning.')+BR('Next: problem-based learning.')+''),
('What is problem-based learning?',
 ''+A('Learning driven by ill-structured, real-life problems, built on four principles: constructive, self-directed, collaborative and contextual learning (Dolmans et al., 2005).')+
 'In plain words: <i>constructive</i> means learners build their own understanding; <i>self-directed</i>, they steer their own learning; <i>collaborative</i>, they work together; <i>contextual</i>, learning is tied to a real situation. Ill-structured problems (problems without one clear path or answer) help learners connect theory and practice (Hung, 2013; Savery, 2015). <b>Reflection</b> is critical: learners keep monitoring their understanding, which helps them discover the structural relations between concepts. <b>Self-directed learning</b> is fundamental to developing <b>far transfer</b>: it requires reasoning and analysis, and builds the cognitive flexibility needed for unexpected new problems (pp. 99–100). PBL has been used in physics, mathematics and medical education. <i>Our note:</i> your own course at Erasmus University Rotterdam uses this format. '+
 SO('PBL trains far transfer by making students work through real, messy problems and reflect on them.')+BR('Next: communities of practice in class.')+''),
('How does a community of practice work in a course?',
 ''+A('People with similar interests tackle shared challenges through collaboration, and an effective leader (coach or tutor) facilitates participation; it also works online.')+
 'In a classroom, the teacher takes the leadership role by facilitating the group\'s actions and decisions (Shields, 2003; Wenger, 2000). Online, a group project in a shared document such as Google Docs lets learners discuss in real time, evaluate and edit together, and set new goals; virtual communities may even offer features physical ones lack (p. 100). '+
 SO('what makes a community of practice work is leadership that keeps everyone participating.')+BR('Next: cognitive apprenticeship.')+''),
('What is cognitive apprenticeship, and what did studies find?',
 ''+A('An expert makes tacit knowledge explicit, models strategies in an authentic task, then coaches and gradually fades support ("modeling, coaching, and fading", Brown et al., 1989, p. 39); studies found better understanding and problem solving.')+
 'Unlike traditional apprenticeship, which focuses on physical skills, it targets the cognitive and metacognitive processes of mastery. Example: graduate students learn research by doing an authentic project with their supervisor, who monitors, guides, coaches and gives feedback (p. 100). <b>Wedelin and Adawi (2014)</b>: in a mathematical modelling course, students working in expert–novice pairs showed significant changes in mathematical thinking and modelling in real projects, and rated the course among the most productive of their programme. <b>Chiu, Chou and Liu (2002)</b>: grade 10 students who learned chemical equilibrium this way understood it better and solved harder problems than a control group (pp. 100–101). Cognitive apprenticeship rests on six elements: <b>modelling, coaching, scaffolding, discovery, articulation and reflection</b> (Schoenfeld, 1985), and Hajian highly recommends it for transfer and problem solving in science and engineering. The challenge: it needs a small teacher-to-learner ratio, often impossible in large classes (p. 101). '+
 SO('apprenticeship works, but it is expensive in teacher time.')+BR('Next: games and simulations, and the conclusion.')+''),
('What do games and simulations add?',
 ''+A('Simulations let learners test their understanding of real-world phenomena through observing, modelling, comparing, testing and reasoning, with repeated practice and real-time feedback.')+
 'Educational games can support learning under the right conditions (Clark et al., 2016). In <b>Spore</b>, players repeatedly design creatures that evolve, applying and checking what they know about evolution (despite some scientific imprecision). In an urban geography course, students who built cities in <b>SimCity</b> applied theories, critically compared their designs with real ones, and showed more creativity and originality; the authors concluded that such immersive environments are effective for transfer in geography and civil engineering education (Kim &amp; Shin, 2015; pp. 101–102). Immersive settings also allow peer coaching and legitimate peripheral participation (Dunleavy et al., 2009; p. 102). '+
 SO('a good simulation is a safe practice world where every choice gets feedback.')+BR('Next: Hajian\'s conclusion.')+''),
('What does Hajian conclude?',
 ''+A('Transfer is an active, dynamic, multi-dimensional process that can occur at any stage of learning and is enhanced by coaching, scaffolding, interacting, assessing and reflecting in authentic contexts; if it fails, question the whole learning system.')+
 'Her Discussion contrasts two views. The <b>traditional view</b>: instruction, guidance and practice in one context give mastery, and that mastery is all you need to use knowledge. The <b>constructivist view</b>: learning is a whole, integrative process in which learners are actively engaged and receive instruction, guidance, feedback and social interaction in authentic experiences; learning is also about how people evolve and change (p. 102). Each theory uses strategies such as comparison, assessment, reflection and generalisation, and each has limitations in practice. Applying them is hard because of learners\' motivation, engagement, attention and prior knowledge; novices and experts may profit from the same training in different ways (pp. 103–104). If transfer fails, the entire system should be questioned, because there are no quick fixes (p. 104). Open questions: do all skills need a social context? How does situated learning work online? What support do learners with different prior knowledge and self-regulation need? How can in-situ learning fit a school system with much material to cover (p. 104)? '+
 SO('no single trick produces transfer; the whole design of learning has to support it.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Four models put situated learning into practice: PBL (ill-structured problems, reflection, self-directed learning), communities of practice (led collaboration), cognitive apprenticeship (modelling, coaching, fading) and games and simulations (practice with feedback).',
 [('Authentic environment?','Authentic tasks, expert models, scaffolding, collaboration, monitoring.'),('PBL?','Constructive, self-directed, collaborative, contextual; reflection and SDL build far transfer.'),('CoP?','Shared interests, collaboration, a facilitating leader; also online.'),('CA?','Modelling, coaching, fading; Wedelin &amp; Adawi; Chiu et al.; needs a small ratio.'),('Conclusion?','Transfer is multi-dimensional and can be enhanced by coaching, scaffolding, interacting, assessing and reflecting.')],
 'match a course design to its model; name the limitation of cognitive apprenticeship; state the conclusion.',
 'Next reading: Yamnill and McLean, transfer of training at work.'))],
trap=('Cognitive apprenticeship is easy to scale up to large lecture courses.','Hajian names its challenge: it requires a small teacher-to-learner ratio, which may not be possible in large classes.')))
