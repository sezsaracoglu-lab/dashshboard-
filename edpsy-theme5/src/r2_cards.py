# Theme 5 · Reading 2 · Kendeou et al. (2020) · iLC framework · v2 teaching cards
STEPS2=[]

# ---------- 1 ----------
STEPS2.append(dict(t='The question',k='Who wrote it, what kind of article it is, and its view of reading comprehension',
h2='Teaching comprehension before children can read',
vq='What is this article for, and what view of reading comprehension does it start from?',
scene='cvScene',cap='Our sorting board on the introduction (pp. 256–257). The skills are the ones the authors list under decoding and language comprehension (Simple View of Reading, Gough &amp; Tunmer, 1986).',
guide=['A reading skill appears.','<b>Sort it:</b> is it part of decoding, or part of language comprehension?','The two halves of the Simple View fill in; watch where inference-making lands.'],
cards=[QS('Can we teach children to understand stories at the same time as they learn to decode, instead of after?',
 'Reading 1 tested whether listening frees young readers to make inferences, and leaned on the iLC framework. This reading is that framework, explained by its authors. It answers the meeting\'s question "What is the iLC framework?" and gives the lens for judging readings 1 and 3.',
 ['Who wrote it, and what kind of article it is','Its goal','Its view of reading comprehension','Where inference-making fits']),
('Who wrote it, and what kind of article is this?',
 '<p>'+A('A theoretical article by Kendeou, McMaster, Butterfuss, Kim, Bresina and Wagner (2020), presenting the iLC framework and the evidence behind it.')+
 'Panayiota Kendeou and colleagues (Department of Educational Psychology, University of Minnesota) published it in <i>Topics in Cognitive Science</i> (2020, volume 12, pages 256–273), in a special issue on visual narratives. It is a <b>theoretical contribution</b>: it does not report one new experiment, but presents a framework, reviews studies that support each of its principles, and describes tools the authors built from it. <b>Visual narratives</b> are stories told in pictures: <b>static</b> (picture books, comics) or <b>dynamic</b> (films, videos).'+
 SO('read this article as an argument: a claim, the evidence for each part of it, and what follows for teaching.')+BR('Next: the goal of the framework.')+'</p>'),
('What is the goal of the framework?',
 '<p>'+A('To improve reading comprehension by teaching comprehension skills alongside decoding, not after it.')+
 'The authors developed the <b>inferential Language Comprehension (iLC) framework</b> to guide the use of visual narratives in education, specifically to teach and assess inference skills in young children. The ultimate goal: evidence-based approaches that let teachers train comprehension <b>concurrently with</b> decoding, as opposed to following it. <i>Our example:</i> a kindergartner who cannot read yet can still learn to work out why a character in a cartoon is crying.'+
 SO('if comprehension can be trained without text, young children do not have to wait until they decode well.')+BR('Next: the authors\' view of reading comprehension.')+'</p>'),
('What view of reading comprehension does the framework take?',
 '<p>'+A('A cognitive view: to understand a text, the reader connects words and sentences with background knowledge into a coherent mental model of what the text is about.')+
 'Reading comprehension is <b>multidimensional</b>: it depends on many cognitive processes working together. The authors adopt a "cognitive view", in line with the <b>Construction-Integration model</b> (Kintsch &amp; van Dijk, 1978): the reader uses background knowledge to process and connect words and sentences, and builds a coherent mental representation of what the text is about, a <b>situation model</b>. In that model, text information and background knowledge are linked by semantic relations, for example causal relations.'+
 SO('comprehension is building a model in your head, not storing the words. Reading 1 used the same idea.')+BR('Next: where inference-making fits.')+'</p>'),
('Where does inference-making fit?',
 '<p>'+A('Inference-making belongs to language comprehension, and it is the fundamental skill for building a coherent mental model.')+
 'Most models of reading name two components, as in the <b>Simple View of Reading</b> (here cited as Gough &amp; Tunmer, 1986), which treats reading comprehension as the product of the two: if either is zero, comprehension fails:'+
 TL([('🔤','<b>decoding</b>: deciphering written code, with phonological awareness, orthographic processing and word recognition'),('👂','<b>language comprehension</b>: building a coherent mental representation, with skills such as inference-making')])+
 'The semantic relations in the mental model are identified through inferential processes, so the authors call inference-making a fundamental skill for building coherent representations (p. 257).'+
 SO('inference-making sits on the language side, not the decoding side, so it can, in principle, be trained without reading.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('The iLC framework (Kendeou et al., 2020) is a theory for teaching and assessing inference skills with visual narratives, so that comprehension can be trained alongside decoding.',
 [('What kind?','A theoretical article: framework, evidence, tools.'),('Goal?','Train comprehension concurrently with decoding, using static and dynamic visual narratives.'),('View?','Cognitive view: a coherent situation model built from text and background knowledge (Construction-Integration).'),('Inference?','Part of language comprehension; the fundamental skill for a coherent model.')],
 'sort a reading skill into decoding or language comprehension; explain why inference can be trained without text.',
 'Next step: ② the framework itself: activation, integration, questioning (Figure 1).'))],
trap=('The iLC framework replaces decoding instruction with video.','It aims to teach comprehension concurrently with decoding, not instead of it: inference skills can be trained without text while children learn to decode.')))

# ---------- 2 ----------
STEPS2.append(dict(t='The iLC framework',k='The framework and Figure 1: activation, integration, questioning, scaffolding and feedback',
h2='How an inference is made, and how questions help',
vq='What does the iLC framework claim, and how does Figure 1 show the inference process with questioning, scaffolding and feedback?',
scene='ilcScene',cap='Figure 1 (p. 258) redrawn by us as a route a child\'s answer can take. The labels are the authors\'; the child and her answers are our examples.',
guide=['A question is asked about a story; the child answers.','<b>Route her answer</b>: was the information activated? integrated? What comes next: feedback, or scaffolding and feedback?','Follow her path through Figure 1 to comprehension.'],
cards=[QS('What happens in a child\'s head when she makes an inference, and where can a question help?',
 'Step 1 placed inference-making at the heart of language comprehension. This step gives the framework\'s core claim and its central picture, Figure 1, which you need to judge readings 1 and 3.',
 ['The core claim','Inference as activation plus integration','How questions prompt inferences','The full loop in Figure 1']),
('What is the core claim of the iLC framework?',
 '<p>'+A('Language comprehension depends on a general inference skill that can transfer across contexts and media.')+
 'The framework claims there is one <b>general inference skill</b>, used whether you read a text, listen to a story or watch a film, and that it <b>transfers</b>: skill built in one medium can carry over to another. The abstract sums up three supporting ideas: inference skills can be developed in non-reading contexts with different media; they can transfer across media; and they can be improved with questioning that includes <b>scaffolding</b> and specific <b>feedback</b>.'+
 SO('three principles to remember: develop without reading, transfer across media, improve with questions plus scaffolding plus feedback.')+BR('Next: what an inference is, in two stages.')+'</p>'),
('What are the two stages of an inference?',
 '<p>'+A('Activation, then integration: relevant information is brought to mind, and then connected with the current information.')+
 'Drawing an inference is a two-stage process (Oakhill, 1984). <b>Activation</b>: current information in the text activates previously acquired information into working memory, from earlier in the text or from long-term memory. <b>Integration</b>: the current information is connected with that activated information. Activation starts before integration, and <b>activation does not guarantee integration</b>. <i>Our example:</i> reading "the ice cream dripped down Omar\'s hand", you may remember it was a hot day (activation), but you still have to connect the two: the heat melted it (integration).'+
 SO('an inference can fail in two places: the needed information never comes to mind, or it comes to mind but is not connected.')+BR('Next: how questions help.')+'</p>'),
('How can questions prompt an inference?',
 '<p>'+A('A question cues the activation of the relevant information and pushes the child to integrate it, because integration is needed to answer.')+
 'This follows from the two stages, and from Graesser and Franklin\'s (1990) model of question answering: asking "why did the ice cream drip?" brings the hot day to mind (activation) and requires linking it to the dripping (integration).'+
 SO('the question is aimed at both stages. Reading 1 used exactly this idea for its questions during the story.')+BR('Next: the full loop in Figure 1.')+'</p>'),
('What does Figure 1 show?',
 '<p>'+A('Questioning activates information; scaffolding and feedback support integration; a successful inference builds comprehension.')+
 'In any medium (text, static or dynamic visual narrative):'+
 TL([('1','<b>questioning</b> activates the pieces of information needed ("information A" and "information B" in the figure; in our ice-cream example, the hot sun and the dripping)'),('2','the information is <b>integrated</b>, supported by scaffolding and feedback'),('✓','if the inference is <b>correct</b>, it is validated by explanatory feedback, and feeds comprehension'),('✗','if it is <b>incorrect</b> (activation or integration failed), the child gets explanatory feedback plus scaffolding to support activation and integration')])+
 '<b>Scaffolding</b> is support that helps the learner do what she cannot yet do alone (cues, prompts); <b>feedback</b> tells her whether the inference was right, and why. The authors use this loop to personalize inference training with visual narratives.'+
 SO('in iLC, a question alone is only the first arrow. The scaffolding and feedback arrows are part of the design, which is what reading 1 left out.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('iLC: one general inference skill, transferable across media; an inference is activation plus integration; questions cue both, and scaffolding and feedback complete the loop (Figure 1).',
 [('Core claim?','Language comprehension rests on a general inference skill that transfers across contexts and media.'),('Two stages?','Activation (bring information to mind), then integration (connect it); activation does not guarantee integration.'),('Questions?','Cue activation and require integration (Graesser &amp; Franklin, 1990).'),('Figure 1?','Questioning → integration with scaffolding and feedback → inference → comprehension; incorrect answers get scaffolding plus explanatory feedback.')],
 'trace a child\'s answer through Figure 1; say which stage failed in a described case; name the three principles.',
 'Next step: ③ why inferences matter, and where they fail.'))],
trap=('In the iLC framework, asking inferential questions is enough to improve inference-making.','Questioning is coupled with scaffolding and explanatory feedback; when an inference fails, the child gets scaffolding to support activation and integration.')))

# ---------- 3 ----------
STEPS2.append(dict(t='Why inferences fail',k='Principle 1: inference processes are critical, and where they can fail',
h2='Activation and integration: two places where an inference can break',
vq='What is an inference, how do activation and integration work, what are standards of coherence, and why do inferences fail?',
scene='failScene',cap='Our diagnosis game on section 2.1 (pp. 258–259). The children and their answers are our examples; the sources of failure are the authors\'.',
guide=['A child\'s answer to an inference question appears.','<b>Diagnose</b>: did the inference fail at activation or at integration, and why?','The two failure columns fill in.'],
cards=[QS('If a child fails to make an inference, where exactly did it go wrong?',
 'Step 2 named the two stages. This step gives the evidence that inferences are critical, and shows how each stage can fail, which tells a teacher what kind of help a child needs.',
 ['What an inference is','How activation and integration relate','Standards of coherence','The sources of failure']),
('What is an inference?',
 '<p>'+A('Information that is retrieved or generated to fill in what is left implicit during comprehension.')+
 'This is the authors\' definition (after Kintsch, 1998; McNamara &amp; Magliano, 2009; Oakhill, 1984). Inferences are critical because texts leave many links implicit: without them, the reader cannot build the coherent mental model that comprehension is (step 1). In the first stage, current information activates previously acquired information into working memory; in the second, the two are integrated.'+
 SO('compare reading 1, which defined inference-making as identifying implicit relations within the text and with background knowledge: the same idea, seen as a process here.')+BR('Next: how the two stages relate.')+'</p>'),
('How do activation and integration relate?',
 '<p>'+A('They are parallel, passive processes, activation starting first, and activation does not guarantee integration.')+
 'Activation and integration are <b>asynchronous, parallel</b> processes: activation begins before integration begins (O\'Brien &amp; Cook, 2016), so activation is independent of integration and cannot guarantee it. Both are seen as <b>passive</b> processes, meaning they happen automatically, through memory, without deliberate effort; but attention and deliberate strategies can influence them. Standards of coherence (next card) decide when a reader adds that deliberate effort. Even when readers have the information available, they differ in how far they integrate it to make an inference (Cain et al., 2001).'+
 SO('having the knowledge is not the same as using it: a child can know the fact and still not connect it.')+BR('Next: standards of coherence.')+'</p>'),
('What are standards of coherence?',
 '<p>'+A('The criteria a reader uses, implicitly or explicitly, to decide whether she has understood enough.')+
 '<b>Standards of coherence</b> (van den Broek et al., 2011) differ between people and within one person across situations. They are shaped by the reader, the text, the context and the task (Snow, 2002). They influence how far activation and integration are carried out. <i>Our example:</i> reading a bedtime story for fun, a child may accept "the dog ran away" without asking why; reading for a test, she may look for the reason.'+
 SO('whether an inference is made depends not only on ability, but on how much understanding the reader is aiming for.')+BR('Next: the sources of failure.')+'</p>'),
('Why do inferences fail?',
 '<p>'+A('Activation can fail through lack of knowledge, poor access to it, or working memory limits; integration can fail even when the information is active.')+
 TL([('Activation','lack of knowledge, lack of knowledge accessibility, or working memory limitations (Daneman &amp; Carpenter, 1980; Engle &amp; Conway, 1998); failing to reactivate the information blocks integration'),('Integration','the information is available but not connected; readers differ in this (Cain et al., 2001)')])+
 'Knowing where an inference fails helps explain individual differences and design support. <i>Our note:</i> the working memory limit links to reading 1: decoding and transient speech both load working memory.'+
 SO('a child who lacks the knowledge needs knowledge; a child who has it but does not connect it needs prompting to integrate. Scaffolding in iLC targets both.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('An inference fills in implicit information through activation and integration; activation does not guarantee integration; standards of coherence shape the effort; failures come from missing or inaccessible knowledge, working memory, or missing integration.',
 [('Inference?','Retrieved or generated information that fills in what is implicit.'),('Relation?','Parallel and asynchronous; activation first; no guarantee of integration.'),('Standards of coherence?','A reader\'s criteria for "understood enough"; vary by reader, text, context, task.'),('Failure?','Activation: knowledge, accessibility, working memory. Integration: not connecting available information.')],
 'diagnose a failed inference as an activation or integration problem; define standards of coherence.',
 'Next step: ④ inference as a general skill across media.'))],
trap=('If a child has the needed background knowledge, she will make the inference.','Activation does not guarantee integration: readers with the information available still differ in whether they connect it (Cain et al., 2001).')))

# ---------- 4 ----------
STEPS2.append(dict(t='A general skill',k='Principle 2: inference-making is a general skill that develops early and transfers across media',
h2='One skill across books, pictures and films',
vq='What evidence shows that inference-making is a general skill, and what differs between media?',
scene='genScene',cap='Our sorting board on section 2.2 (pp. 259–260). Back-end and front-end processes are the authors\' terms (after Magliano et al., 2013; Loschky et al.).',
guide=['A process or finding appears.','<b>Decide</b>: is it shared across media (back-end), or different per medium (front-end)? Or: at what age does it appear?','The timeline and the two columns fill in.'],
cards=[QS('Is the skill of making inferences the same when a child watches a film, looks at a picture book, hears a story or reads?',
 'Step 3 showed how an inference works. This step gives the evidence behind the framework\'s central claim, that it is one general skill, and the important limit: media differ in how information gets in.',
 ['Inferences develop early','Why the skill can transfer','What differs between media: front-end processes','Fluency with visual stories']),
('When do children start making inferences?',
 '<p>'+A('Very early: inference-making develops from infancy, well before reading.')+
 'Kendeou (2015) reviewed developmental evidence:'+
 TL([('Infants','infer from what they see and hear: locations of objects, emotions from faces'),('Age 2','infer relations between sequences of events (Bauer, 2007)'),('Age 4 and 6','infer causes and consequences of actions in various settings (van den Broek et al., 1996; Lynch &amp; van den Broek, 2007), including spoken stories (Trabasso &amp; Nickels, 1992)'),('Age 7–8','begin to understand the relations between sequences of pictures (Bornens, 1990)')])+
 SO('even very young children make inferences to understand their everyday lives, long before they can decode.')+BR('Next: why the skill can transfer.')+'</p>'),
('Why can inference skills transfer across media?',
 '<p>'+A('Because understanding any medium means building a coherent mental model with largely the same cognitive processes.')+
 'Two terms first. <b>Back-end processes</b> build the mental model (connecting information, making inferences) and are largely shared across media; <b>front-end processes</b> pick the information up (extracting it, selecting what to attend to) and differ per medium. Three lines of evidence for the shared back end: (1) understanding a story presented visually, aurally or in writing involves building a coherent representation with many of the <b>same processes</b>; for example, following a series of comic panels or film shots needs mapping akin to bridging between sentences (Magliano et al., 2013 call inference a key back-end process). (2) The <b>same structural factors</b>, such as the number of causal connections, explicit goals and event boundaries, predict what people remember from text and from visual narratives. (3) Other shared processes, such as semantic processing and event segmentation, can support transfer. Positive transfer of inference skills across media was found by Kendeou et al. (2008).'+
 SO('if the "back end" of comprehension is shared, practising inferences with a film can help with a book.')+BR('Next: what differs between media.')+'</p>'),
('What differs between media?',
 '<p>'+A('The front-end processes: how information is picked up and which information gets attention.')+
 'The general view does not deny <b>media-specific</b> influences. They come from <b>front-end processes</b>: information extraction and attentional selection, which vary a lot across media (Loschky et al., 2015; 2018). In films, short shots and lots of motion make viewers look at the same things at the same time (<b>attentional synchrony</b>), which affects whether relevant or irrelevant information is activated (Magliano et al., 2019). Relevant activation helps inferences; irrelevant activation hinders them. So, depending on what it activates, a medium can act as a <b>facilitator</b> or an <b>obstacle</b> for inferences and comprehension.'+
 SO('same back end, different front end. This is the key to reading the modality studies: changing the medium changes the front end, not the inference skill itself.')+BR('Next: fluency with visual stories.')+'</p>'),
('Does a child need to be familiar with visual stories?',
 '<p>'+A('Yes: familiarity with the "grammar" of picture stories and films is a prerequisite for using them to improve reading comprehension.')+
 'Static and dynamic visual narratives have their own structures (Cohn, 2018). A child\'s familiarity with, and fluency in following, these structures may influence her inferences, and is an important prerequisite for using visual narratives to improve reading comprehension (Schwan &amp; Ildirar, 2010). <i>Our example:</i> a child who has never seen comics may not know that two panels side by side show events in time order.'+
 SO('pictures are not automatically easier: you have to know how to read them, too (the authors refer to Coderre, 2019, on this assumption). They return to it as an open question.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Inference-making develops from infancy and shares its back-end processes across media, so it can transfer; front-end processes differ per medium and can help or hinder; fluency with visual stories is a prerequisite.',
 [('Early?','Infants, 2-year-olds, 4–6-year-olds and 7–8-year-olds already infer.'),('Transfer?','Same back-end processes, same structural factors, shared processes; positive transfer (Kendeou et al., 2008).'),('Media differ?','Front-end: information extraction and attentional selection; attentional synchrony in films.'),('Fluency?','Familiarity with visual narrative structure is a prerequisite.')],
 'classify a process as back-end (shared) or front-end (media-specific); give evidence that inference is a general skill.',
 'Next step: ⑤ the third principle: questioning with scaffolding and feedback.'))],
trap=('The general inference view means the medium makes no difference to inference-making.','The back-end processes are shared, but front-end processes (information extraction, attentional selection) differ by medium, so a medium can facilitate or hinder inferences.')))

# ---------- 5 ----------
STEPS2.append(dict(t='Questioning and feedback',k='Principle 3: inferences can be prompted by questioning, with scaffolding and immediate feedback',
h2='Not just asking: questions, scaffolding and feedback',
vq='What evidence shows that questioning prompts inferences, and why do scaffolding and immediate feedback matter?',
scene='qfScene',cap='Our replay of the intervention studies in section 2.3 (pp. 260–262). The readers are our examples; the comparisons and results are the studies the authors describe.',
guide=['A study and its conditions appear.','<b>Predict</b> which questioning approach worked best, or which reader benefits from which question type.','The evidence board fills in.'],
cards=[QS('How should you ask questions if you want a child to learn to make inferences?',
 'Steps 3 and 4 explained what an inference is and why it is general. This step gives the third principle, and the studies behind it. It matters directly for reading 1, whose questions came without scaffolding or feedback.',
 ['Why questions can prompt inferences','What scaffolding and feedback add','The early intervention studies','Which questions for which readers','Why immediate scaffolded feedback matters']),
('Why can questions prompt inferences?',
 '<p>'+A('Because questions cue activation of relevant information and require integration to answer them.')+
 'The idea goes back to Graesser and Franklin\'s (1990) model of question answering, <b>QUEST</b>. Question-based interventions are common in the elementary grades (McMaster &amp; Espin, 2017), and with preschoolers, questioning is used in shared book reading and <b>dialogic reading</b> (an adult reads with a child and asks questions to get the child talking about the story).'+
 SO('questions fit the two stages of an inference. But on their own they are only half of the iLC approach.')+BR('Next: what scaffolding and feedback add.')+'</p>'),
('What do scaffolding and feedback add?',
 '<p>'+A('Scaffolding re-activates the information a child needs; feedback tells her whether the inference succeeded.')+
 '<b>Scaffolding</b> typically includes cues, prompts and corrective feedback (Golke et al., 2015); it can reinstate in memory the information needed for the inference. <b>Feedback</b> is information about whether the inference was drawn successfully, and is an important part of questioning (Hattie &amp; Timperley, 2007). <i>Our example:</i> the child cannot say why Omar\'s ice cream dripped; the teacher asks "what was the weather like?" (a scaffold that re-activates the hot day), then "yes, the heat melted it" (feedback).'+
 SO('scaffolding helps both stages, re-activating information and supporting its integration; feedback tells the child whether the inference worked.')+BR('Next: the early intervention studies.')+'</p>'),
('What did the intervention studies find?',
 '<p>'+A('Guiding students to the inference with prompts worked far better than just asking and correcting, and feedback may add value.')+
 'Carnine, Kame\'enui and Woolfson (1982), with fifth graders: a prompting-and-questioning approach that <b>led students to</b> the inference was far more effective than simply asking the question and giving corrective feedback. In a second early study (Carnine, Stevens and colleagues, 1982, fourth to sixth graders), students in both questioning and feedback conditions did better than controls, which suggests there may be value in also giving feedback; other work points the same way (Winne, 1993). A more recent study builds on this: McKeown, Beck and Blake (2009), in fifth-grade classrooms, found that questions focusing attention on the <b>content</b> of the text worked better than prompting general strategies or asking textbook questions, because specific text-based questions focus attention on what is needed for a coherent mental model.'+
 SO('the best questions guide the child to the connection and focus on the content, not on a generic strategy.')+BR('Next: which questions for which readers.')+'</p>'),
('Do different readers need different questions?',
 '<p>'+A('Yes: struggling readers who over-use background knowledge did better with causal questions, and those who only paraphrase did better with general prompts.')+
 'McMaster et al. (2012) compared three question types during reading with fourth graders: <b>causal</b> ("why" questions about the text), <b>general</b> (prompts to make connections) and <b>"W"</b> (who, what, where, when). Overall there were no differences. But among struggling comprehenders, <b>elaborators</b> (who over-rely on background knowledge) did better with causal questions, which directed them to the text, and <b>paraphrasers</b> (who just repeat the text without making connections) did better with general questions, which pushed them to connect beyond the sentence.'+
 SO('one questioning approach does not fit all; this is why iLC tools personalize the scaffolding.')+BR('Next: why immediate scaffolded feedback matters.')+'</p>'),
('Why does immediate, scaffolded feedback matter?',
 '<p>'+A('It lets children fix wrong connections before they become entrenched, and helping them find the answer works better than just giving it.')+
 'McMaster et al. (2014, 2015) found immediate feedback critical for fourth-grade struggling comprehenders to identify causal connections, and <b>immediate scaffolded feedback</b> appeared more beneficial than direct feedback (just giving the answer). The reasoning: immediate feedback can repair missed or wrong connections before they become entrenched in the mental model. This matters especially for multiple-choice style questions, because students tend to remember their incorrect answers if they are not corrected (Butler &amp; Roediger, 2007). Most of this work was with upper-elementary readers; iLC proposes doing it with young children, before they decode, using visual narratives.'+
 SO('compare reading 1: its questions came during the story, but with no going back and no feedback. By iLC\'s own logic, a key ingredient was missing.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Questions prompt inferences by cueing activation and integration, but they work best with scaffolding and immediate, scaffolded feedback, focused on content and fitted to the reader.',
 [('Why questions?','They cue activation and require integration (QUEST; dialogic reading).'),('Scaffolding and feedback?','Cues and prompts re-activate information; feedback says whether the inference succeeded.'),('Intervention studies?','Guiding to the inference beat ask-and-correct (Carnine et al., 1982); content questions beat strategy prompts (McKeown et al., 2009, more recent).'),('Which reader?','Elaborators gain from causal questions, paraphrasers from general ones (McMaster et al., 2012).'),('Feedback timing?','Immediate scaffolded feedback beats direct feedback (McMaster et al., 2014, 2015).')],
 'match a reader profile to the question type that helped; explain why iLC predicts that questions without feedback may not work.',
 'Next step: ⑥ how media differ: Table 1.'))],
trap=('Giving students the correct answer straight away is the most effective feedback.','Immediate scaffolded feedback, helping students find the answer themselves, appeared more beneficial than direct feedback (McMaster et al., 2014, 2015).')))

# ---------- 6 ----------
STEPS2.append(dict(t='Media affordances',k='What each medium affords: unit of meaning, multimodality, vocabulary and knowledge (Table 1, Figure 2)',
h2='Text, picture book, film: what each one offers for inferences',
vq='How do text, static and dynamic visual narratives differ in unit of meaning, multimodality and vocabulary demands, and what does Table 1 predict for four kinds of inferences?',
scene='affScene',cap='Table 1 (p. 265) and Figure 2 (p. 263) in our own words. The authors call these predictions tentative.',
guide=['An inference type appears with a short example.','<b>Predict</b> which medium gives the most opportunities for it, or the fewest.','The Table 1 board fills in.'],
cards=[QS('Is a film better than a book for practising inferences? It depends on the kind of inference.',
 'Step 4 said media share the back end but differ at the front. This step makes the differences concrete, in three affordances and four inference types. It is the framework\'s link between modality and comprehension.',
 ['What an affordance is, and the three that differ','Unit of meaning and multimodality (Figure 2)','Vocabulary and knowledge demands','Four kinds of inferences in Table 1','How certain these predictions are']),
('What are the three affordances that differ?',
 '<p>'+A('Unit of meaning, multimodality, and vocabulary and knowledge demands.')+
 'An <b>affordance</b> is what a medium makes possible or easy. Mental models are the basis of comprehension in all media, but media differ in which parts of the model are made explicit and how easily certain processes happen (Hutson et al., 2018; Magliano et al., 2019). Three differences stand out (Magliano et al., 2013): the <b>unit of meaning</b> (a sentence, a panel, a shot), <b>multimodality</b> (one channel, such as language, or several, such as language, image and sound), and <b>vocabulary and knowledge demands</b>.'+
 SO('three dials, each with its own payoff for inferences (abstract, p. 256): a richer unit of meaning gives <b>more opportunities</b> for inferences; multimodality gives <b>more complex</b> inferences; lower vocabulary and knowledge demands give <b>support</b> to the child.')+BR('Next: unit of meaning and multimodality.')+'</p>'),
('How do unit of meaning and multimodality differ?',
 '<p>'+A('A picture panel or film shot packs more into one unit than a sentence, and combines channels, which gives more and more complex opportunities for inferences.')+
 'A sentence has clauses with verbs that convey events. A panel in a picture story often shows several characters and actions at once, so it offers more inference opportunities than a sentence. <b>Figure 2</b>: in the first image, one character is stuck under a fallen timber in a dark mine, one is ready to help, one looks shocked and worried; in the second, one of the characters is outside and visibly happy. You can infer that they probably all made it out, and that the character feels relief; text would need several sentences for each image. Visual narratives also combine channels (language, images, and in films sound), so they allow inferences of <b>higher complexity</b>: dialogue plus facial expression plus sad music can convey emotions that text alone struggles to.'+
 SO('pictures and films can carry richer information per moment, and more channels to connect.')+BR('Next: vocabulary and knowledge demands.')+'</p>'),
('How do vocabulary and knowledge demands differ?',
 '<p>'+A('Text demands more vocabulary and knowledge than a comparable picture story, which uses loose grammar, short sentences and pictures that support the meaning.')+
 'Text follows standard grammar, with dependent clauses and high vocabulary demands. Static visual narratives with text use a loose grammar and short sentences, with visuals that communicate and reinforce meaning. So comparable, age-appropriate text and picture stories differ in demands, higher for text (Magliano et al., 2013).'+
 SO('for a child with little vocabulary or decoding, pictures lower the entrance fee to the story.')+BR('Next: the four kinds of inferences in Table 1.')+'</p>'),
('What does Table 1 predict for anaphoric and bridging inferences?',
 '<p>'+A('For anaphoric inferences the medium matters little; for bridging inferences, films may offer the most opportunities and texts the fewest.')+
 '<b>Table 1</b> describes, for each medium, what a reader integrates for each inference type. <b>Anaphoric inferences</b> recognize that a person or object is the same one as before: in text by integrating information within and across sentences, in a picture book across panels (image to image), in a film across shots (dialogue, sound and image). They develop early (by age 6, children see that a character in one image is the same as in the previous one: the continuity constraint, Cohn, 2016), so the authors expect media affordances to have only small effects here (p. 264). <b>Bridging inferences</b> connect the current idea to an earlier one with little background knowledge: in text across sentences; in a picture book within and across panels (text to text, text to image, image to image); in a film within and across shots (dialogue, sound and image in many combinations). They are routine for adults but need explicit instruction for young children; films may offer far more opportunities than picture books and texts, texts the fewest.'+
 SO('the more channels and the more content per unit, the more there is to bridge.')+BR('Next: elaborative and emotion inferences.')+'</p>'),
('What does Table 1 predict for elaborative and emotion inferences?',
 '<p>'+A('Visual narratives may cue background knowledge and so reduce central elaborative inferences, and they may make emotion inferences easier than text.')+
 '<b>Elaborative inferences</b> connect the current idea to background knowledge: in text, the sentence plus knowledge; in picture books and films, panels or shots plus knowledge. Pictures and sound may cue the relevant knowledge explicitly, which may <b>reduce</b> the opportunities for elaborative inferences central to comprehension compared with text, while the many objects and events in one panel or shot add opportunities for non-central ones. <b>Emotion inferences</b> work out a character\'s mental state: images, sound and dialogue that show the consequences of feelings may readily facilitate them in both picture books and films; in text they may be harder, because they demand more background knowledge.'+
 SO('no medium is simply best: each may give more opportunities for some inference types and fewer for others.')+BR('Next: how certain these predictions are.')+'</p>'),
('How certain are these predictions?',
 '<p>'+A('Tentative: there is little research yet on how media affordances influence different types of inferences.')+
 'The authors say there is little research on how text, static and dynamic visual narratives influence the generation of different inference types (emerging work exists for bridging inferences in picture stories, Hutson et al., 2018). So the predictions in Table 1 "should be considered tentative" (p. 266), and future research should test how affordances affect both moment-by-moment processes and the probability of each inference type.'+
 SO('Table 1 is a set of hypotheses, not findings. Remember that when an exam calls it evidence.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Media differ in unit of meaning, multimodality and vocabulary/knowledge demands; Table 1 tentatively predicts different opportunities for anaphoric, bridging, elaborative and emotion inferences.',
 [('Three affordances?','Unit of meaning, multimodality, vocabulary and knowledge demands.'),('Figure 2?','One panel can convey what text needs several sentences for, including emotions (relief).'),('Demands?','Higher in text; loose grammar, short sentences and supportive images in picture stories.'),('Table 1?','Anaphoric: little effect; bridging: most in film; elaborative: visuals may reduce central ones; emotion: may be easier in visuals.'),('Certainty?','Tentative predictions; little research yet.')],
 'match an inference type to the medium Table 1 predicts gives it the most opportunities; recognize that Table 1 is a prediction, not a finding.',
 'Next step: ⑦ the tools: MIA, ELCII and TeLCI.'))],
trap=('Table 1 shows research findings that films produce more bridging inferences than texts.','Table 1 contains the authors\' tentative predictions; little research has tested them yet.')))

# ---------- 7 ----------
STEPS2.append(dict(t='Assessment and instruction',k='The tools built on iLC: MIA for assessment, ELCII and TeLCI for instruction (Figure 3)',
h2='From theory to tools: assessing and teaching inference without reading',
vq='How is iLC used to assess and to teach inference skills, and what does the question, scaffolding and feedback sequence in Figure 3 look like?',
scene='toolScene',cap='Our builder of a TeLCI-style module, after Figure 3 (p. 268) and section 3.3 (pp. 266–267). The story and the agent\'s words are our examples.',
guide=['You design a learning module step by step.','<b>Choose</b> what comes next: the question, a scaffold, feedback, or the second try.','The sequence of Figure 3 builds up; compare it with what reading 1 did.'],
cards=[QS('If inference is a general skill, how can a school test and train it in children who cannot yet read?',
 'Steps 2 to 6 gave the framework and its evidence. This step shows its two practical implications, assessment and instruction, and the tools the authors built. It is the concrete picture of "scaffolding and feedback".',
 ['Assessing inference: MIA','Teaching inference: ELCII and TeLCI','The question, scaffolding and feedback sequence (Figure 3)','The evidence so far']),
('How can inference skill be assessed before children read?',
 '<p>'+A('With the Minnesota Inference Assessment (MIA): short videos with inferential questions, needing no decoding.')+
 'Because inference skill generalizes across media, it can be assessed with visual narratives, even before formal reading instruction, to find children who struggle early. <b>MIA</b> is web-administered and uses age-appropriate fiction and non-fiction videos of about 5 minutes. Children answer inferential questions in one of two conditions: <b>online</b> (questions interrupt the video at each point where an inference is needed) or <b>offline</b> (questions right after the video, no interruption). A <b>pedagogical agent</b> (an animated character) asks the questions, and children choose one of four answers presented audio-visually. Preliminary evidence: MIA gives reliable scores that relate to established measures of language and reading comprehension. Because it needs no decoding, it may also suit English learners and adults learning to read.'+
 SO('online versus offline questioning is the same contrast reading 1 discussed: questions during the story interrupt it.')+BR('Next: the instruction tools.')+'</p>'),
('How can inference skill be taught before children read?',
 '<p>'+A('With two personalized computer programmes, ELCII for all kindergartners and TeLCI for first and second graders with comprehension difficulties.')+
 TL([('ELCII','Early Language Comprehension Individualized Instruction: for <b>all</b> students in kindergarten'),('TeLCI','Technology-Based Early Language Comprehension Intervention: for students with <b>comprehension difficulties</b> in grades 1–2')])+
 'Neither relies on decoding. Both have <b>24 modules</b>: children learn key vocabulary and needed prior knowledge, watch age-appropriate videos (12 fiction, 12 non-fiction), answer inferential questions by touch screen (bridging and elaborative inferences), and get <b>personalized scaffolding and feedback</b> for each question through conditional branching (the next step depends on the answer). To support transfer, teachers also lead whole-class or small-group book reading with picture books and parallel questions.'+
 SO('the tools follow Figure 1: questions, then scaffolding and feedback tuned to the child, in a medium without decoding.')+BR('Next: the sequence in Figure 3.')+'</p>'),
('What does the question, scaffolding and feedback sequence look like?',
 '<p>'+A('Ask, scaffold twice with sound and image, integrate the scaffolds, ask again, and give feedback.')+
 '<b>Figure 3</b> shows the sequence in ELCII and TeLCI:'+
 TL([('a','first question'),('b–c','first scaffold, audio then visual'),('d–e','second scaffold, audio then visual'),('f','integration of the two scaffolds, audio'),('g','the question asked a second time'),('h','visual response with audio feedback')])+
 'The <b>pedagogical agent</b> is the face and voice of the questions and feedback, designed as a fictional, more knowledgeable peer helping each child learn to make inferences. The software is cloud-based, fully automated and adaptive.'+
 SO('compare reading 1: one question, no scaffold, no second try, no feedback. Figure 3 is everything reading 1 left out.')+BR('Next: the evidence so far.')+'</p>'),
('What evidence is there that the tools work?',
 '<p>'+A('Preliminary: the tools can feasibly be used in classrooms and improve language comprehension outcomes.')+
 'Preliminary evidence shows that ELCII and TeLCI can be implemented feasibly in a classroom and improve language comprehension outcomes (McMaster &amp; Kendeou, 2018). The authors add that they may also suit English learners and adults with comprehension difficulties, since they need no decoding. <i>Our note:</i> the article does not report these results in detail; it describes them as preliminary.'+
 SO('promising but early evidence: treat "it works" with the same caution the authors do.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('iLC leads to MIA (assessing inference with short videos, online or offline questions) and to ELCII and TeLCI (24 modules with videos, questions and personalized scaffolding and feedback), with preliminary positive evidence.',
 [('MIA?','Web-based, ~5-minute videos, online or offline questions, pedagogical agent, four answer options; preliminary reliable scores.'),('ELCII and TeLCI?','ELCII: all kindergartners; TeLCI: grades 1–2 with comprehension difficulties; 24 modules; no decoding.'),('Figure 3?','Question, two audio-visual scaffolds, integration, second question, feedback.'),('Evidence?','Preliminary: feasible, and improves language comprehension outcomes.')],
 'distinguish MIA, ELCII and TeLCI; order the steps of Figure 3; contrast online and offline questioning.',
 'Next step: ⑧ open questions, and what iLC means for readings 1 and 3.'))],
trap=('ELCII and TeLCI teach decoding with videos.','Neither relies on decoding: they train inference-making with visual narratives, questions, scaffolding and feedback.')))

# ---------- 8 ----------
STEPS2.append(dict(t='Open questions',k='Conclusions, open questions, and how iLC frames the other readings',
h2='What iLC promises, what is still open, and how to use it as a lens',
vq='What do the authors conclude, which questions remain open, and how does iLC help you judge the modality studies of this meeting?',
scene='lensScene',cap='Our lens board: the framework\'s open questions (pp. 267–269) and its predictions applied to the meeting\'s two experiments. The links to readings 1 and 3 are our synthesis.',
guide=['A finding or a question appears.','<b>Decide</b>: does it support iLC, challenge it, or is it an open question?','The lens board fills in.'],
cards=[QS('What does iLC claim with confidence, what is still open, and how can you use it to judge the other two studies?',
 'This step closes the framework and prepares the meeting task: synthesising the two experimental studies with iLC and evaluating whether they support or challenge it.',
 ['The conclusion','Open question: who benefits?','Open question: transfer','Using iLC as a lens']),
('What do the authors conclude?',
 '<p>'+A('Tools built on iLC innovate assessment and instruction of general comprehension skills like inference-making, but many questions remain open.')+
 'The authors see the tools as innovations that use technology to offer high-quality assessment, instruction and intervention to many students, using the affordances of static and dynamic visual narratives. However, they write that many open questions remain (p. 267). They end confidently: the potential of visual narratives in this context, they write, cannot be overstated.'+
 SO('a strong claim, built on a framework and preliminary evidence; the open questions are where research is still needed.')+BR('Next: the first open question.')+'</p>'),
('Who benefits most?',
 '<p>'+A('It is open which factors moderate the effects: for whom, and under which conditions, inference skill grows.')+
 'A <b>moderator</b> is a factor that changes how strong an effect is. Candidates: <b>cross-cultural fluency</b> with picture stories and films, which depends on exposure (Cohn, 2016): the tools assume children have had enough exposure, and how much is enough is unknown; and <b>cognitive impairments</b>, which may make some aspects of visual narrative comprehension easier or harder (Coderre, 2019).'+
 SO('the framework does not yet say for whom it works best, a gap that matters for learners with dyslexia (reading 3).')+BR('Next: the second open question.')+'</p>'),
('Does the skill really transfer?',
 '<p>'+A('It is open under which conditions transfer from one medium to another happens: the affordances that help training may also limit transfer.')+
 'The interventions use both picture books and videos to make use of each medium\'s affordances. But the authors note these affordances may also limit transfer across contexts (p. 269). Understanding the conditions for effective transfer remains an important question, in this field and in education generally.'+
 SO('the core claim, transfer across media, is supported by some evidence but its conditions are not yet known.')+BR('Next: using iLC as a lens.')+'</p>'),
('How can you use iLC to judge the meeting\'s two experiments?',
 '<p>'+A('Ask whether a study tested iLC\'s full recipe (a medium without decoding plus questions plus scaffolding plus feedback) or only part of it.')+
 '<i>Our synthesis for the meeting task:</i>'+
 TL([('Reading 1','van Zeijts et al. tested listening (no decoding) and reading, with questions during the story but without scaffolding, feedback or going back. Questions raised cognitive load, did not improve answers to inference questions, and even lowered free recall. This challenges questioning on its own; iLC\'s full recipe was not tested, and the authors themselves suggest (without testing it) that iLC\'s scaffolding and feedback may be what was missing.'),('Reading 3','Knoop-van Campen et al. tested audio-support in secondary school students with and without dyslexia: sound added to text, a front-end change. iLC says such changes can help or hinder comprehension. Here audio changed the reading process (more intensive reading in open-ended tasks, longer reading time in both groups) but neither helped nor hurt comprehension; and audio alone offers none of the questioning, scaffolding or feedback that iLC sees as the route to better inferences.')])+
 SO('our reading for the case task: neither study tested iLC\'s full recipe; reading 1 challenges questioning without support, and reading 3 shows a change of medium can change the process without changing comprehension.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('iLC is a promising framework with preliminary tools; moderators (fluency with visual narratives, cognitive impairments) and the conditions for transfer are still open; as a lens, it asks whether a study used its full recipe.',
 [('Conclusion?','Innovative, technology-based tools for assessing and teaching general inference skill; open questions remain.'),('Who benefits?','Unknown moderators: exposure to visual narratives, cognitive impairments.'),('Transfer?','Conditions for transfer across media still unknown.'),('As a lens?','Reading 1: questions without scaffolding or feedback raised load, did not help, even lowered recall; reading 3: audio (front end) changed process, not comprehension.')],
 'say whether a described finding supports, challenges or does not test iLC; name an open question of the framework.',
 'Then: the verdict of the whole article, and Lock it in.'))],
trap=('The findings of reading 1 disprove the iLC framework.','Reading 1 tested questioning without scaffolding and feedback, so it challenges questioning alone; iLC\'s full recipe (with scaffolding and feedback) was not tested there.')))
