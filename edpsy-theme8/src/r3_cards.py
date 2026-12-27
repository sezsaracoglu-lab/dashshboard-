# Theme 8 · Reading 3 · Cheung & Kulasegaram (2022) · review · teaching cards, approved v2 format
STEPS3=[]
_GUIDE3=['Read the situation at the top: you are the educator or the trainee.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.']
_CAP3=' The meters show our illustration of the reading\'s ideas, not data.'

# ---------- 1 ----------
STEPS3.append(dict(t='Adaptive expertise',k='Who wrote it, routine and non-routine problems, and the transfer problem',
h2='Experts who can solve problems nobody trained them for',
vq='What is adaptive expertise, how does it relate to transfer, and why is transfer such a persistent problem in professional education?',
scene='aeScene',cap='Claims taken from Cheung &amp; Kulasegaram (2022, pp. 1293–1295), plus statements that are not in the reading.',
guide=['Read the claim in the box.','<b>Tap</b> whether the reading shows it in a study, presents it as theory or claim, or does not say it.','Read why, then judge the next claim.','At the end, see how many you judged right.'],
cards=[QS('Two experienced doctors both handle the usual cases perfectly. Then a patient arrives with something neither has seen. Why does one cope and the other freeze?',
 'Readings 1 and 2 asked how learning travels from the classroom or training to a new place. This reading asks the next question: how do experts become flexible enough to invent a solution for a truly new problem? The authors are medical educators, so the examples come from health care, but the ideas apply to any profession.',
 ['Who wrote it, and what kind of text it is','What adaptive expertise is','How it is usually set against older views of transfer','Why transfer is a lasting problem in education']),
('Who wrote it, and what kind of text is this?',
 ''+A('An invited review paper by Jeffrey Cheung (University of Illinois College of Medicine, Chicago) and Kulamakan Kulasegaram (University of Toronto), published in 2022 in <i>Advances in Health Sciences Education</i>.')+
 'It describes several theories of transfer, shows how they relate to adaptive expertise, and ends with three instructional principles. It reports no new study (p. 1293). Its central claim: the way transfer works in adaptive expertise has important things in common with traditional accounts of transfer, and understanding those shared parts helps educators and researchers (p. 1293). '+
 SO('read it as a bridge between the transfer theories of Reading 1 and the question of how experts innovate.')+BR('Next: what adaptive expertise is.')+''),
('What is adaptive expertise?',
 ''+A('Adaptive expertise is the ability of some experts to innovate on their existing knowledge to develop novel solutions to novel problems, while still solving routine problems efficiently.')+
 'The idea comes from Hatano and Inagaki (1986). Experts use two approaches (p. 1294). For <b>routine problems</b>, adaptive experts apply familiar heuristics and solutions quickly, with a high degree of automaticity and consistency. For <b>non-routine problems</b>, which are novel, ambiguous or complex, they innovate on their prior knowledge to produce creative, new solutions. Schwartz et al. (2005) call these two sides <b>efficiency</b> and <b>innovation</b>: good instruction must develop both (p. 1294). '+
 SO('an adaptive expert is fast on the familiar and inventive on the new.')+BR('Next: how this view is set against older views.')+''),
('How is adaptive expertise usually set against older views of transfer?',
 ''+A('It is often presented as an alternative to traditional views, but the authors argue the views are connected, not contradictory.')+
 'Bransford and Schwartz (1999) introduced <b>preparation for future learning (PFL)</b>: instead of testing whether learners can directly apply what they learned, test whether their prior knowledge helps them learn new things. They framed PFL in contrast to the traditional paradigm (p. 1294). The authors warn that stressing the differences hides important similarities, and that instructional design for transfer is not an either-or choice. The key questions become: what knowledge do adaptive experts bring that routine experts lack, and how do they transfer it to routine and non-routine problems (pp. 1294–1295)? '+
 SO('the reading looks for the shared "what" and "how" of transfer behind the different labels.')+BR('Next: why transfer is such a lasting problem.')+''),
('Why is transfer a lasting problem in education?',
 ''+A('Because learners routinely fail to solve problems that, in the teacher\'s eyes, they should have been able to solve from earlier instruction.')+
 'Transfer is arguably the prime goal of education, especially of professional education, and has been discussed since Plato; it stays in focus because learners so often do not transfer (Day &amp; Goldstone, 2012; p. 1295). An example from medicine: curricula assume that early basic science teaching will transfer to later clinical teaching. Despite more than 110 years of this model (Flexner et al., 1910), integrating basic science remains a concern. Transfer problems also appear in simulation training, the move from classroom to clinic, and from one clinical case to a new one (p. 1295). '+
 SO('if even medical schools struggle to make knowledge travel, transfer needs deliberate design.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Adaptive expertise = efficient on routine problems and innovative on non-routine ones; the authors argue its transfer shares key mechanisms with traditional views, which can help educators.',
 [('What kind of text?','An invited review (2022) by two medical educators; no new data.'),('Adaptive expertise?','Innovating on prior knowledge for novel problems (Hatano &amp; Inagaki, 1986); efficiency and innovation.'),('PFL?','Using prior knowledge to learn new knowledge (Bransford &amp; Schwartz, 1999).'),('Why a problem?','Learners often fail to transfer; for example basic science to the clinic, for over 110 years.')],
 'tell routine from non-routine problem solving; define adaptive expertise and PFL.',
 'Next step: ② the distance of transfer: near, far, and why it is fuzzy.'))],
trap=('Adaptive expertise means always inventing a new solution.','Adaptive experts are efficient on routine problems (applying known solutions automatically) and innovate only for non-routine ones.')))

# ---------- 2 ----------
STEPS3.append(dict(t='The distance of transfer',k='Near and far, mental discipline, and why distance is fuzzy',
h2='How far does knowledge have to travel?',
vq='What is the distance of transfer, what does the evidence say about far transfer, and why is distance not an exact measure?',
scene='dtScene',cap='The Latin, driving and novice-expert examples are from Cheung &amp; Kulasegaram (2022, p. 1296); the bars are illustrative.',
guide=['Read what the study did.','<b>Predict</b> the result before you see it.','The bars appear: compare them with your prediction and read why.','Bars are illustrative where the reading gives no numbers.'],
cards=[QS('Does learning Latin make you better at everything else?',
 'Step 1 showed that learners often fail to transfer. One reason is distance: some new situations are close to the learning, others are far away. This step shows what that means, what the evidence says, and a surprising twist: distance depends on who is looking.',
 ['What the distance of transfer is','Near and far transfer','The mental discipline view and its evidence','Why distance is not an exact measure']),
('What is the distance of transfer?',
 ''+A('The perceived gap that knowledge must cross from the earlier context to the current one: the more the content and the context differ, the farther and harder the transfer.')+
 '<b>Content</b> is what is transferred; <b>context</b> is when and where transfer is assessed (Barnett &amp; Ceci, 2002; p. 1296). The farther the distance, the more the mechanisms of transfer may differ, and so do the teaching strategies that support it. '+
 SO('distance is often why learners struggle to transfer.')+BR('Next: near and far transfer.')+''),
('What are near and far transfer here?',
 ''+A('Near transfer: tasks where prior knowledge is expected to be readily applied. Far transfer: tasks where it is less expected to be applied.')+
 'The authors\' examples (p. 1296): an experienced driver driving a new model of car for the first time is <b>near transfer</b>; the same driver operating a large truck is <b>far transfer</b>. (Careful: in Reading 1, a small truck after a sedan feels similar, so Hajian uses it for low road transfer; here a large truck is far transfer. Distance depends on how different the task is, and for whom.) The evidence for near transfer, problem solving in related or similar contexts, is much stronger than for far transfer (p. 1296). '+
 SO('near transfer is well supported; far transfer is where the doubts begin.')+BR('Next: the boldest far-transfer claim, and its evidence.')+''),
('What is the mental discipline view, and is it true?',
 ''+A('The view that rigorous study of certain subjects trains "good thinking" in general; the evidence has largely disproven that this far transfer occurs for novices and learners.')+
 'The idea goes back to Plato\'s arguments about mathematics. More recent versions expect Latin, critical thinking or philosophy to improve learning in unrelated domains (Monteiro et al., 2020). It seemed reasonable that mastering Latin would help students learn other Romance languages, but this was eventually proven incorrect (Thorndike, 1923; p. 1296). So adaptive expertise may have clear limits, set by how transfer actually works across contexts. '+
 SO('studying a "hard" subject does not automatically make you smarter everywhere.')+BR('Next: why distance is fuzzy.')+''),
('Why is distance not an exact measure?',
 ''+A('Because distance depends on the reference point of the learner and a fuzzy idea of similarity: a task that is far transfer for a novice can be near transfer for an expert.')+
 'Distance is a general gauge of whether we expect transfer to succeed, not a precise measure (p. 1296). People with more experiences and contexts to draw on see tasks very differently from novices. So near and far transfer may differ in <i>what</i> is transferred and may rely on different <i>mechanisms</i>. With these caveats, the authors keep the near and far labels (p. 1296). '+
 SO('the same task can be close for one person and distant for another; expertise shrinks distance.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('The distance of transfer is the gap between learning and the new situation; near transfer is well supported, far transfer much less, and distance depends on the learner\'s experience.',
 [('Distance?','Gap in content (what) and context (when and where) (Barnett &amp; Ceci, 2002).'),('Near and far?','New car model (near) versus a large truck (far).'),('Mental discipline?','Hard subjects train general thinking; largely disproven (Latin: Thorndike, 1923).'),('Fuzzy?','Far for a novice can be near for an expert.')],
 'classify a case as near or far; explain why the same task differs for novice and expert.',
 'Next step: ③ the five perspectives on transfer in Table 1.'))],
trap=('Near and far transfer are fixed properties of a task.','Distance is a fuzzy gauge that depends on the learner: far transfer for a novice can be near transfer for an expert (p. 1296).')))

# ---------- 3 ----------
STEPS3.append(dict(t='Five perspectives on transfer',k='Table 1: behaviourist to situativist',
h2='Five ways of explaining what transfers, and how',
vq='How do the behaviourist, cognitivist, cognitive-constructivist, constructivist and interactionist and situativist perspectives define transfer, and what does each suggest for teaching?',
scene='peScene',cap='The five perspectives, theorists and interventions are from Table 1 (Cheung &amp; Kulasegaram, 2022, pp. 1298–1301); the training decisions are our examples.'+_CAP3,
guide=_GUIDE3,
cards=[QS('Is transfer about behaviour, memory, deep understanding, meaning or the environment?',
 'Step 2 showed that distance matters. But theories disagree on what is transferred and how. The authors sort them into five perspectives in Table 1, and ask you to see them as a continuum that informs each other, not as opposing camps (p. 1297).',
 ['Behaviourist','Cognitivist','Cognitive-constructivist','Constructivist','Interactionist and situativist']),
('What is the behaviourist perspective?',
 ''+A('Transfer is the replication and application of learned behaviour; it is limited to near transfer and depends on similar elements between learning and transfer contexts.')+
 'Key theory: <b>identical elements</b> (Thorndike &amp; Woodworth). Transfer is hard because most situations do not have obviously similar elements. For adaptive expertise: some skills need direct application and consistent replication, such as CPR; matching elements serves these routine problems. Interventions: high-fidelity simulation and repeated practice in realistic contexts (Table 1, p. 1298). '+
 SO('for skills that must be performed the same way every time, make practice match the real thing.')+BR('Next: the cognitivist perspective.')+''),
('What is the cognitivist perspective?',
 ''+A('Transfer is fundamentally the successful retrieval of memory: it works when the mental processes during learning match those needed at transfer.')+
 'During learning we encode both the content and its context. Theories: memory and information processing, <b>transfer-appropriate processing</b> and <b>encoding specificity</b> (Morris &amp; Franks; Tulving; Craik &amp; Lockhart; Baddeley). Transfer is hard because memorisation activities often do not match what the transfer situation demands. Near transfer is easier than far. Teaching: manage mental effort, orient learners to problem solving rather than memorisation; use instructions or cues to use prior examples, and worked problems (Table 1, p. 1298). '+
 SO('learn it the way you will need to use it, and give cues that point to what you already know.')+BR('Next: the cognitive-constructivist perspective.')+''),
('What is the cognitive-constructivist perspective?',
 ''+A('Transfer is retrieving the abstract deep structure of a problem despite changes in its surface features.')+
 'Theories: <b>analogical reasoning</b>, schema formation, and low and high road transfer (Holyoak, Gentner, Ross, Duncker, Salomon &amp; Perkins), all familiar from Reading 1. <b>Deep structure</b> stays the same across many versions of a problem; <b>surface features</b> are contextual details that can change without changing the deep structure. Far transfer is possible but very difficult. Teaching: analogies, multiple examples, activities that make learners abstract the deep structure, and practice to automaticity with relevant variation; focus learners on conceptual deep structure (Table 1, p. 1299). '+
 SO('see past the surface: the same problem can wear many costumes.')+BR('Next: the constructivist perspective.')+''),
('What is the constructivist perspective?',
 ''+A('Transfer is making meaningful links with past experience, so prior knowledge helps you learn new things: preparation for future learning (PFL).')+
 'Theories: efficiency and innovation, PFL (Bransford &amp; Schwartz). What transfers: conceptual knowledge, ways of knowing, metacognitive learning strategies. Far transfer is possible with some difficulty if instruction builds conceptual understanding across contexts. Unlike analogy, successful far transfer here is <i>learning with</i> knowledge, not solving a disguised problem. The danger is <b>overzealous transfer</b>: applying old routines where they do not fit. Teaching: guided discovery, invention, comparing and contrasting cases to find the shared structure (Table 1, p. 1300). '+
 SO('the goal is not just to reuse old answers, but to learn the next thing faster and better.')+BR('Next: the interactionist and situativist perspective.')+''),
('What is the interactionist and situativist perspective?',
 ''+A('Learning and transfer are about the relationships between a person and a context: knowledge is embedded in practices, and transfer depends on understanding what an environment affords.')+
 'Theories: affordance theory, situated learning, distributed cognition, actor network theory (Gibson, Greeno, Hutchins, Lave, Wenger, Lobato). An <b>affordance</b> is what an environment makes possible for a person, which sets the range of strategies available. Transfer is hard because it takes time to understand the social and environmental relationships. Far transfer is rare and usually appears as new learning, not problem solving. Teaching: apprenticeship and workplace-based learning; orient learners to the elements of environments and collaborators that enable expertise (Table 1, p. 1301). '+
 SO('expertise lives partly in the setting and the team, not only in one head.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Five perspectives, from behaviour to environment: each defines transfer, what transfers and how differently, and each suggests different teaching.',
 [('Behaviourist?','Replicate behaviour; identical elements; near only; high-fidelity simulation (CPR).'),('Cognitivist?','Retrieval of memory; matched processing; cues and worked problems.'),('Cognitive-constructivist?','Deep structure despite surface features; analogies and multiple examples.'),('Constructivist?','PFL; conceptual knowledge; guided discovery; beware overzealous transfer.'),('Situativist?','Person-context relationships; affordances; apprenticeship.')],
 'match a claim or intervention to its perspective; say which perspectives allow far transfer.',
 'Next step: ④ two ways to test transfer, and the knowledge adaptive experts use.'))],
trap=('The five perspectives are rival camps; you must pick one.','The authors ask you to see them as a continuum that informs each other (p. 1297), and to borrow principles from all of them.')))

# ---------- 4 ----------
STEPS3.append(dict(t='Apply, or learn anew?',k='Two ways to test transfer, conceptual knowledge, and overzealous transfer',
h2='"See the old in the new", or "see the new in the old"',
vq='How do the cognitivist and PFL views test transfer differently, what is conceptual knowledge, and what makes adaptive experts avoid overzealous transfer?',
scene='pfScene',cap='The heart murmur examples, the hammer and the management reasoning example are from Cheung &amp; Kulasegaram (2022, pp. 1297, 1302–1304); the student situations are our examples.'+_CAP3,
guide=['Read the case at the top.','<b>Tap</b> the moment that fits the question.','Read why, including what the other moments show.','At the end, see how many you spotted; play again for a new order.'],
cards=[QS('After learning heart sounds from recordings, should we test whether students recognise them on a real patient, or whether they now learn new heart conditions faster?',
 'Step 3 laid out five perspectives. The most important difference for adaptive expertise is how each one <i>tests</i> transfer (p. 1297). This step compares the two main ways, then asks what knowledge experts have that makes them flexible.',
 ['Transfer as applying: "see the old in the new"','Transfer as PFL: "see the new in the old"','Conceptual versus procedural knowledge, and overzealous transfer','What all views share, and the knowledge experts bring']),
('What is transfer as applying?',
 ''+A('The cognitivist test: can learners apply previously learned content to a new context despite surface differences, "seeing the old in the new"?')+
 'Example (p. 1297): after learning to identify heart murmurs from a digital file, how well do learners identify the same sounds on a real patient? A critique: this view often counts as success only the solution an expert would give, and overlooks the subtler ways learners use their knowledge while trying to solve a problem (Lobato, 2006; p. 1297). '+
 SO('the classic test asks whether the old answer still works when the costume changes.')+BR('Next: transfer as preparation for future learning.')+''),
('What is transfer as PFL?',
 ''+A('The PFL test: does prior knowledge help learners acquire new knowledge, transforming and expanding what they understood, "seeing the new in the old"?')+
 'Example (p. 1302): how well can learners diagnose heart murmurs after learning the pathophysiology and anatomy of congenital heart defects? The first view requires learners to overcome the context-specificity of learning; the second requires them to shift out of old routines and adapt their knowledge to a new problem. Whether these are really two forms of transfer with different mechanisms is still open to debate and research (p. 1302). '+
 SO('PFL asks whether what you know makes you a faster, better learner of the next thing.')+BR('Next: the kinds of knowledge involved.')+''),
('What is conceptual knowledge, and what is overzealous transfer?',
 ''+A('Conceptual knowledge is "knowing why": the principles and relationships underlying a domain. Procedural knowledge is "knowing how" to perform the steps of a task. Overzealous transfer is applying an old routine too quickly, without checking whether it fits.')+
 'Definitions: Hiebert &amp; Lefevre (1986); Baroody et al. (2007). Conceptual knowledge can be applied directly, but it also helps learners adapt, refine and elaborate their knowledge, which supports future learning. Ideal instruction balances innovation and efficiency: room to explore a problem, and chances to learn and practise expert solutions (Schwartz et al., 2005). The authors\' image of overzealous transfer (Schwartz et al., 2012): to the eager novice given a new hammer, every problem may begin to look like a nail (p. 1302). '+
 SO('knowing why lets you adapt; knowing only how tempts you to hammer everything.')+BR('Next: what all views share, and what experts know.')+''),
('What do all views share, and what knowledge do adaptive experts bring?',
 ''+A('Almost all views say transfer improves when the perceived distance shrinks, and that knowledge must be stored and organised so it can be mobilised. Adaptive experts\' conceptual knowledge also includes the context.')+
 'Cues help in behaviourist and cognitivist accounts (hints, feedback, materials, similar situations); meaning-making builds richer schemas; situativists stress cues in the workplace itself, such as wards and team members (pp. 1302–1303). For far transfer, the key is abstract conceptual knowledge connecting domains and situations (p. 1303). Adaptive experts notice when their frame does not fit the problem: they stop, reflect and revise (Moulton et al., 2007; p. 1304). Example: <b>management reasoning</b>, combining clinical information with patient preferences, values, the situation and limited resources, is often seen as "contextual" and left untaught. The authors argue that contextual knowledge that organises information for future problems works as conceptual knowledge and should be treated as such (p. 1304). '+
 SO('part of expertise is knowing how the context changes what your knowledge means.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Transfer can be tested as applying ("see the old in the new") or as PFL ("see the new in the old"); conceptual knowledge, including knowledge of context, lets adaptive experts adapt and avoid overzealous transfer.',
 [('Applying?','Use learned content in a new context despite surface differences (heart sounds on a real patient).'),('PFL?','Prior knowledge helps learn new knowledge (diagnosis after learning pathophysiology).'),('Conceptual versus procedural?','Knowing why versus knowing how.'),('Overzealous transfer?','Every problem looks like a nail; experts stop, reflect and revise.')],
 'say which kind of transfer test a case uses; explain why context can be conceptual knowledge.',
 'Next step: ⑤ two principles: variability and integration.'))],
trap=('PFL simply means applying old knowledge to a disguised new problem.','That is the cognitivist test. PFL asks whether prior knowledge helps you learn new knowledge (p. 1302).')))

# ---------- 5 ----------
STEPS3.append(dict(t='Variability and integration',k='Principles 1 and 2 for training adaptive expertise',
h2='Vary the practice, and teach the why with the how',
vq='How can meaningful variability and the integration of conceptual and procedural knowledge support transfer and adaptive expertise, and what is the evidence?',
scene='vaScene',cap='The studies are from Cheung &amp; Kulasegaram (2022, pp. 1306–1307); the bars are illustrative because no numbers are given.',
guide=['Read what the study did.','<b>Predict</b> the result before you see it.','The bars appear: compare them with your prediction and read why.','Bars are illustrative where the reading gives no numbers.'],
cards=[QS('Should a surgeon-in-training practise the same procedure on the same mannequin a hundred times?',
 'Step 4 showed that conceptual knowledge is the key. The authors now turn to training. Their starting point: similarity between training and the real task matters, but it should be similarity at a <i>conceptual</i> level, not maximum realism (p. 1305). They propose three principles. This step covers the first two.',
 ['Principle 1: meaningful variability','Why variability alone is not enough','Principle 2: integrating conceptual and procedural knowledge','Meta-concepts and cues']),
('What is meaningful variability?',
 ''+A('Practice with examples that keep the same deep structure but differ in surface features, so learners repeatedly abstract the deep structure and see meaningful variation in context.')+
 'Example (p. 1305): performing a lumbar puncture (a needle procedure in the lower back) on patients with different anatomy, different tool kits, different patient positions and different assistance improves the abstract understanding of the critical steps. The learner\'s mental picture of the procedure becomes less tied to one context, which supports transfer. '+
 SO('change the surface, keep the core: that is how learners find the core.')+BR('Next: why variability alone is not enough.')+''),
('Why is variability alone not enough?',
 ''+A('Because adaptive experts also show far transfer when the deep structure itself has changed, and in real life surface and deep structure are not always clearly separated.')+
 'Example (p. 1306): the heart is usefully compared to a pump to explain circulation, but the analogy breaks down and must be revised when learning about the heart\'s electrical signalling. So adaptive expertise requires adapting prior knowledge or switching to another source of knowledge, such as a different analogy. The authors\' advice: before adding variability, first decide which conceptual knowledge the variability should develop, including knowledge once thought to be "contextual", such as how physicians adapt care to individual patients (p. 1306). '+
 SO('variation only teaches the right thing if you know which concept it is meant to reveal.')+BR('Next: principle 2.')+''),
('What is integration, and what is the evidence?',
 ''+A('Teaching conceptual knowledge closely together with procedural training, so the "why" organises the "how"; experiments show it improves retention, transfer and future learning.')+
 'Conceptual knowledge acts as an organising principle that helps learners abstract, store and retrieve knowledge when it is needed (p. 1306). Evidence: instruction that explains clinical signs and symptoms with basic science improves diagnostic retention and transfer, and the more the instruction highlights cause and effect, the bigger the benefit (Woods et al., 2006; Kulasegaram et al., 2015). Students given integrated instruction on upper motor neuron diseases learned and diagnosed more specific motor neuron diseases significantly better later (Mylopoulos &amp; Woods, 2014; p. 1306). And a <b>conceptually-explicit simulation</b> of lumbar puncture, with transparent tissue showing how needle position and angle relate to the vertebrae, improved retention and transfer compared with a typical simulator (Cheung et al., 2021; p. 1307). '+
 SO('show the hidden "why" while learners practise the "how", even if the simulator looks less real.')+BR('Next: meta-concepts and cues.')+''),
('What are meta-concepts, and how do cues help?',
 ''+A('Meta-concepts are broad concepts that organise many others, such as human memory limits or evolution; cues such as checklists, signs and classroom customs remind learners that a concept is relevant.')+
 'A robust understanding of human working memory, which underpins many learning theories, would presumably transfer to related areas; evolution is called the unifying theory of biology (p. 1307). Such knowledge may support the flexible "protean" problem solving linked to PFL. Embedding cues (checklists, signage, alerts) in training and practice encourages integration. Example: consistently asking students how lessons from a previous class apply to a new topic, and making that a norm from the start of each class (p. 1307). '+
 SO('teach a few big organising ideas, and build in reminders to use them.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Principle 1: vary surface features around the same deep structure, but first decide which concept the variation should reveal. Principle 2: integrate the why with the how, which improves retention, transfer and future learning.',
 [('Variability?','Same deep structure, different surface features (lumbar puncture).'),('Its limit?','Deep structure can change too (heart-as-pump breaks down); choose the concept first.'),('Integration evidence?','Basic science explanations; Mylopoulos and Woods (2014); transparent simulator (Cheung et al., 2021).'),('Meta-concepts and cues?','Memory, evolution; checklists, signs, classroom norms.')],
 'recognise variability versus integration in a training design; know the transparent-simulator study.',
 'Next step: ⑥ the third principle, assessment, and what educators should do.'))],
trap=('The more realistic the simulation, the better the transfer.','Similarity should be conceptual, not maximal realism; a deliberately unrealistic, transparent simulator improved transfer (Cheung et al., 2021; pp. 1305, 1307).')))

# ---------- 6 ----------
STEPS3.append(dict(t='Assessment and teaching for transfer',k='Principle 3, dynamic assessment, and implications',
h2='Test in a way that builds transfer, and never assume it happens',
vq='How can assessment support transfer, what is dynamic assessment, and what should educators do to foster adaptive expertise?',
scene='daScene',cap='Dynamic assessment, guided discovery and the course advice are from Cheung &amp; Kulasegaram (2022, pp. 1305–1309).',
guide=['Read what you have to build.','<b>Tap</b> the cards on the right in the right order; they move into your sequence on the left.','A wrong tap shows a hint; finish the sequence to see why it works this way.','Play again for a new order of cards.'],
cards=[QS('Can a test do more than measure what you know? Could it make you better at transfer?',
 'Step 5 gave two principles for training. The third is about assessment, because assessment drives learning. The step ends with the authors\' advice to educators and their conclusion.',
 ['Principle 3: assessments that require transfer','Dynamic assessment','What educators should do','Open questions and the conclusion']),
('How can assessment support transfer?',
 ''+A('By asking learners to generate and apply knowledge in context-rich problems, and by giving feedback that explains why an answer is right or wrong.')+
 'Assessment drives learning: summative tests of transfer show depth of understanding, and formative tests can promote future transfer, for example through <b>test-enhanced learning</b> (Larsen et al., 2008; p. 1307). But assessment in the health professions is criticised for valuing short-term recall and replication. Two better choices (p. 1308): questions that apply knowledge to clinical scenarios (<b>context-rich</b>) instead of stand-alone knowledge questions can improve transfer (McConnell et al., 2015); and feedback that emphasises the conceptual reason for a correct or incorrect answer benefits transfer more than right-or-wrong feedback (Ryan et al., 2020). '+
 SO('test in context, and explain the why in the feedback.')+BR('Next: a bolder change, dynamic assessment.')+''),
('What is dynamic assessment?',
 ''+A('An assessment in which learners are tested, then given a learning intervention matched to their results, then re-tested, to see how well they use new learning.')+
 'Bransford and Schwartz (1999) criticised not the format but the <b>terminal timing</b> of typical tests: a single attempt to apply a taught solution, which they call <b>sequestered problem solving</b>, cannot show how past learning will shape future learning (p. 1308). Dynamic assessment (Daneshfar &amp; Moharami, 2018) fits the PFL view: learning becomes a continual process that assessments guide. It is ideal for formative feedback and could also be summative. Examples in health professions education are still limited, probably because of unfamiliarity, scale and feasibility, though workplace-based and competency-based assessment and new technology may make it more feasible (p. 1308). '+
 SO('dynamic assessment measures how well you learn, not only what you already know.')+BR('Next: what educators should do.')+''),
('What should educators do?',
 ''+A('Never assume transfer will happen automatically; take deliberate steps, and direct learners\' limited attention to the deep structure of problems.')+
 'Attention is a finite resource and the rate-limiting ingredient of learning (Naismith et al., 2019; p. 1309). Strategies the authors recommend (p. 1309): <b>guided-discovery learning</b>, supported by emerging evidence, which inverts "tell then do": learners first try a problem with limited guidance before getting the standard solution; <b>mixed or interleaved practice</b>, especially combined with comparing and contrasting cases (Schwartz &amp; Bransford, 1998); and simulations that purposely deviate from real tasks to highlight conceptual relationships, which may enhance learning and transfer (Cheung et al., 2021). All features of instruction should direct attention to deep structure so learners abstract, encode and retrieve the knowledge that makes them adaptive experts (p. 1309). '+
 SO('try first, compare cases, mix problem types, and let every design choice point at the deep structure.')+BR('Next: open questions and the conclusion.')+''),
('What is still open, and what is the conclusion?',
 ''+A('Open: which types and degrees of variation learners need at each stage, how best to integrate conceptual and procedural knowledge, and how to make dynamic assessment feasible. Conclusion: educators should expose relevant conceptual knowledge through meaningful variation, integration and assessments of transfer.')+
 'Research often uses transfer as an outcome with little thought about how it is defined; what counts as transfer varies widely (Barnett &amp; Ceci, 2002; p. 1309). Questions remain for each stage from classroom to clinic, and about the timing, content and medium of dynamic assessment (pp. 1309–1310). In their conclusion (p. 1310), applying the principles requires educators to have conceptual knowledge (theories of transfer), procedural knowledge (instructional strategies) and contextual knowledge (the affordances of different settings). There may be many roads to adaptive expertise, but it takes wisdom to know what works best, when and why; the many approaches to transfer can help build that wisdom. '+
 SO('the authors apply their own message to teachers: educators also need the why, the how and the context.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Principle 3: assess transfer with context-rich questions, conceptual feedback and dynamic assessment; educators should never assume transfer, and should direct attention to deep structure.',
 [('Assessment?','Context-rich questions (McConnell et al., 2015); conceptual feedback (Ryan et al., 2020).'),('Dynamic assessment?','Test, learning intervention, re-test; answers sequestered problem solving.'),('Educators?','Guided discovery, interleaving with case comparison, conceptually-explicit simulations.'),('Conclusion?','Expose conceptual knowledge through variation, integration and assessment of transfer.')],
 'describe dynamic assessment in three steps; name the strategies educators can use.',
 'You have finished reading 3 and the theme\'s readings.'))],
trap=('Dynamic assessment is just giving students more practice tests.','It is test, then a learning intervention matched to the results, then a re-test, to judge how well learners make use of new learning (p. 1308).')))
