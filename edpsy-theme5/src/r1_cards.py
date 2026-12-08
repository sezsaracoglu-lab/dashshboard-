# Theme 5 · Reading 1 · van Zeijts et al. (2024) · teaching cards in the approved v2 format
# Each step: id, data-t, k (kicker), h2, vq, scene id, caption, guide (how to play), qstart card, [(label, card)], trap (wrong, right)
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
STEPS.append(dict(t='The question',k='Who wrote it, what an inference is, and why young readers find it hard',
h2='Filling in what the story does not say: inference-making',
vq='What is inference-making, why is it hard for beginning readers, and what does this study want to find out?',
scene='infScene',cap='Our mini-story and answers, built on the article\'s definitions (pp. 2202, 2207–2208). The three question types are the ones the authors used in their comprehension test (Cain &amp; Oakhill, 1999).',
guide=['Read the two-line story at the top.','A question about the story appears. <b>Decide</b> what it takes to answer it: is the answer written in the text, or do you have to work it out?','The three bins fill up: facts, text-connecting inferences and gap-filling inferences.'],
cards=[QS('Can young children understand a story better if they practise "reading between the lines" while listening instead of while reading?',
 'Themes 1 to 4 were about how students learn and regulate their learning. Theme 5 zooms in on the most basic school skill of all: understanding what you read. This first reading tests a hopeful idea for children who are still learning to read, in three experiments.',
 ['Who wrote it, and what kind of study it is','What an inference is, and the two kinds','Why inferences are hard for beginning readers','The question of the study']),
('Who wrote it, and what kind of study is this?',
 '<p>'+A('Three experiments with Dutch second grade children, by van Zeijts, Ganushchak, de Koning and Tabbers (2024).')+
 'Brechtje van Zeijts, Lesya Ganushchak, Bjorn de Koning and Huib Tabbers (Department of Psychology, Education and Child Studies, Erasmus University Rotterdam) published it in <i>Reading and Writing</i> (2024, volume 37, pages 2201–2227). It reports <b>three experiments</b>: in each, children read some short stories and listened to others, and for some stories they were asked questions along the way. An <b>experiment</b> means the researchers changed something on purpose (reading or listening; questions or no questions) and measured what happened, so unlike the surveys of Theme 4 it can say something about cause.'+
 SO('three experiments that build on each other: each one changes something because of what the previous one found. Keep track of what changes.')+BR('Next: what an inference is.')+'</p>'),
('What is an inference?',
 '<p>'+A('An inference is a connection the reader has to make herself, because the text does not state it.')+
 '<b>Inference-making</b> means identifying the implicit relations between parts of a text, and between the text and your background knowledge (Cain &amp; Oakhill, 1999). The authors measure two kinds:'+
 TL([('🔗','<b>text-connecting inference</b>: combining two pieces of information that are both in the text'),('🧩','<b>gap-filling inference</b>: combining information in the text with your own background knowledge')])+
 'A question that asks for something literally written in the text is a <b>factual</b> question: no inference needed. <i>Our example:</i> "Luuk climbed the high oak tree. Stef counted to twenty and searched everywhere. Then a girl looked up, and Stef found Luuk." <b>How come Stef found Luuk?</b> You connect two sentences: the girl looked up, and Luuk was in the tree (text-connecting). <b>What game are they playing?</b> The text never says; you add what you know about counting, searching and hiding (gap-filling).'+
 SO('understanding a story is not copying it into your head; it is building the links the writer left out.')+BR('Next: why inferences matter so much.')+'</p>'),
('Why does inference-making matter for comprehension?',
 '<p>'+A('Because understanding a text means building a coherent mental picture of it, and most of the links in that picture are inferences.')+
 'Cognitive theories of reading say that to comprehend a text, you must construct a coherent <b>mental representation</b> of it (McNamara &amp; Magliano, 2009): a model in your mind of who did what, and why. Building it means finding relations between pieces of information in the text, and between the text and what you already know (Kintsch &amp; van Dijk, 1978), and these relations are often inferential (Oakhill et al., 2003). Inference-making is called the cornerstone of language comprehension (Kendeou et al., 2016), and it is highly predictive of reading comprehension (Cain &amp; Oakhill, 1999).'+
 SO('a child who decodes every word but makes no inferences has the words, not the story.')+BR('Next: why this is hard for beginning readers.')+'</p>'),
('Why is inference-making hard for beginning readers?',
 '<p>'+A('Because decoding the words still takes up the mental resources that inference-making needs.')+
 'Younger children make fewer, and fewer kinds of, inferences than older children (van den Broek et al., 2013). One reason is <b>cognitive resources</b>: older readers have automatized lower-level skills such as <b>decoding</b> (turning written letters into words and sounds), which frees resources for higher-level processes such as inference-making (Kendeou et al., 2014). Beginning readers still need their resources for decoding individual words, which may hinder inference-making and compromise comprehension. Beginning readers <i>can</i> make inferences, but they do so less spontaneously than older readers (Oakhill et al., 2003). <i>Our example:</i> learning to drive, you are so busy with the pedals that you miss the road signs.'+
 SO('if decoding is the bottleneck, taking it away might free the child to make inferences. That is the idea behind this study.')+BR('Next: the question of the study.')+'</p>'),
('What does the study want to find out?',
 '<p>'+A('Whether stimulating inference-making is more effective and less demanding for beginning readers when they listen to a story than when they read it.')+
 'Listening to a story needs no decoding, so it could offer a less demanding context to practise inferences. The authors stimulated inference-making by asking <b>inferential questions</b> during the story, and compared this with a <b>no-questioning control condition</b>, both in reading and in listening. After each story they measured comprehension and <b>cognitive load</b>: how much a task demands of a child\'s mental capacity.'+
 SO('two things are varied (reading or listening; questions or none) and two things are measured (comprehension and cognitive load). Every result in this reading fits in that frame.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Inference-making is filling in what a text does not say; beginning readers find it hard because decoding takes their resources; this study asks whether listening is a better place to stimulate it.',
 [('Who and what?','van Zeijts et al. (2024), Reading and Writing: three experiments with Dutch second graders.'),('Inference?','Identifying implicit relations within the text (text-connecting) or between text and background knowledge (gap-filling).'),('Why hard?','Decoding is not yet automatic, so it uses the resources inferences need.'),('The question?','Is stimulating inferences more effective and less demanding when listening than when reading?')],
 'classify a question as factual, text-connecting or gap-filling; explain why beginning readers make fewer inferences.',
 'Next step: ② what earlier research and theory say.'))],
trap=('A factual question about a story tests inference-making.','A factual question asks for information literally stated in the text. Inference questions require combining parts of the text (text-connecting) or the text and background knowledge (gap-filling).')))

# ---------- 2 ----------
STEPS.append(dict(t='Reading versus listening',k='The theory: inference across media, and the Simple View of Reading',
h2='Same comprehension, different doors: reading and listening',
vq='Why could listening be a good place to practise inferences, and what does the Simple View of Reading add?',
scene='svrScene',cap='Our scale model of the Simple View of Reading (Hoover &amp; Gough, 1990) as the authors use it (pp. 2202–2203). The children are our examples; the findings come from the studies the authors cite.',
guide=['A child and a story appear.','<b>Predict</b>: will she understand the story better by reading it or by hearing it?','The two scales show what each route demands, and the finding appears.'],
cards=[QS('If inference is the same skill whether you read, listen or watch, can children practise it without reading?',
 'Step 1 said decoding blocks inference-making for beginning readers. This step gives the two ideas that make listening attractive: comprehension processes are shared across media, and listening skips decoding.',
 ['Inference-making across media','The evidence from young children','The Simple View of Reading','Listening versus reading in the first grades']),
('Is inference-making the same in reading, listening and watching?',
 '<p>'+A('Several researchers argue yes: higher-level comprehension processes are modality-independent, so they work the same across media.')+
 'Inference-making matters not only for written text but also for films and audio (Florit et al., 2011; Magliano et al., 2013; Tibus et al., 2013). Researchers have argued that higher-level comprehension processes are <b>modality-independent</b> (the same whatever the medium; Gernsbacher et al., 1990; Kendeou et al., 2014). The <b>inferential Language Comprehension (iLC) framework</b> states that language comprehension depends on a general inference skill that can transfer across contexts and media (Kendeou et al., 2020; this is reading 2 of the theme).'+
 SO('if the skill is general, practising it in one medium could help in another.')+BR('Next: what young children show.')+'</p>'),
('What does research with young children show?',
 '<p>'+A('Comprehension in non-reading contexts early on predicts later reading comprehension, and four-year-olds already make inferences much like older readers.')+
 'Several longitudinal studies (following the same children over years) find that comprehension skills in non-reading contexts in preschool and the early grades predict later reading comprehension (for example Kendeou et al., 2005). And the inferential processes of 4-year-olds listening to spoken stories or watching televised stories are very similar to those of older children when reading (Kendeou et al., 2008). The authors conclude that inference skills can be supported at a young age with non-written media, preparing children for reading comprehension.'+
 SO('children do not need to read to learn to make inferences; that is the opportunity this study tries to use.')+BR('Next: the one big difference between reading and listening.')+'</p>'),
('What is the Simple View of Reading?',
 '<p>'+A('Reading comprehension needs both basic reading skills, such as decoding, and higher-level language comprehension; listening needs only the second.')+
 'The <b>Simple View of Reading</b> (Hoover &amp; Gough, 1990) says reading comprehension is the product of decoding and language comprehension. Decoding converts written letters or words into sounds. So reading puts an extra demand on a beginning reader that listening does not: the words arrive ready-made when you listen. <i>Our example:</i> Emma hears the story about the mouse and can spend all her attention on what happens; when she reads it, half her attention goes to sounding out every word.'+
 SO('for a beginning reader, listening removes the decoding demand, so it should be the less demanding route to the same story.')+BR('Next: does listening comprehension really run ahead?')+'</p>'),
('Is listening comprehension higher than reading comprehension in the early grades?',
 '<p>'+A('Yes, in the first grades of primary school, until decoding becomes automatic.')+
 'Research shows that in the first grades, listening comprehension is often higher than reading comprehension (Diakidoy et al., 2005; Verlaan et al., 2017). Once decoding becomes more automatized, the two levels become comparable. The authors read this as evidence that for beginning readers, listening comprehension is less cognitively demanding, because understanding spoken text requires no decoding, which lets children focus on comprehension.'+
 SO('this is the basis of hypothesis 1 (better comprehension when listening) and hypothesis 3 (lower cognitive load when listening) in step 4.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Inference is a shared, modality-independent skill (iLC), and listening skips decoding (Simple View of Reading), so listening should be the easier place for beginning readers to practise inferences.',
 [('Across media?','Higher-level comprehension is modality-independent; iLC: one general inference skill that transfers.'),('Young children?','Non-reading comprehension early predicts later reading; 4-year-olds infer like older readers (Kendeou et al., 2008).'),('Simple View?','Reading comprehension = decoding × language comprehension (Hoover &amp; Gough, 1990).'),('Early grades?','Listening comprehension runs ahead of reading comprehension until decoding is automatic.')],
 'explain with the Simple View why listening should be easier for a beginning reader; name the framework that says inference transfers across media.',
 'Next step: ③ what earlier studies did to stimulate inferences, and what they missed.'))],
trap=('Listening comprehension and reading comprehension use completely different skills.','Higher-level comprehension, including inference-making, is seen as modality-independent; the difference is that reading also needs decoding (Simple View of Reading).')))

# ---------- 3 ----------
STEPS.append(dict(t='What was known',k='Earlier studies on stimulating inference-making, and the gap',
h2='Questions during a story: help or hindrance?',
vq='What did earlier studies find about asking inferential questions during reading and listening, and what was missing from them?',
scene='gapScene',cap='Our design board for the studies the authors describe (pp. 2203–2204). The boxes show which conditions each study compared; the empty boxes are the gap this study fills.',
guide=['An earlier study appears on the board.','<b>Decide</b> what its result means, or which comparison it is missing.','The design board fills in; the empty cells show the gap.'],
cards=[QS('If you ask a child questions while she reads or listens, does she understand the story better?',
 'Steps 1 and 2 gave the hope: listening could free resources for inferences. This step gives the earlier studies that tested questions during a story, a puzzling age difference, and the gap this study fills.',
 ['Do beginning readers make inferences spontaneously?','Questions during reading: the age difference','Questions during listening','What was missing']),
('Do beginning readers make inferences by themselves?',
 '<p>'+A('They can, but they do so less spontaneously than older readers, so researchers try to stimulate it.')+
 'Beginning readers are able to make inferences (Kendeou et al., 2008; van den Broek et al., 1996), but are less likely to do so spontaneously (Oakhill et al., 2003). Interventions and strategies to stimulate inferences generally appear effective for inferencing and reading comprehension (reviews: Elleman, 2017; Hall, 2016). <b>But</b> a meta-analysis found lower effect sizes for elementary school children than for middle and high school students (on researcher-developed tests; Berkeley et al., 2010).'+
 SO('strategies that help older students work less well for the youngest readers. Why? The next card offers one answer.')+BR('Next: questions during reading, at different ages.')+'</p>'),
('What happens when children answer questions during reading?',
 '<p>'+A('In van den Broek et al. (2001), questions during reading lowered comprehension for fourth graders but improved it for college students.')+
 'Van den Broek and colleagues (2001) asked inferential questions during reading to fourth, seventh and tenth graders and college students. For fourth graders, comprehension scores were <b>lower</b>; for proficient readers (college students), the questions <b>improved</b> comprehension. They suggested the questioning interfered with young readers\' inference-making because it added cognitive demands, for example switching attention between tasks. Van den Broek et al. (2001) is one example of studies in which in-text prompting had negative effects in beginning readers.'+
 SO('the same strategy can help a skilled reader and hurt a beginning one, because the beginning reader has no spare capacity. That is why the authors want to try it without decoding.')+BR('Next: questions during listening.')+'</p>'),
('What happens when children answer questions during listening?',
 '<p>'+A('Earlier studies found that questions during listening led to better comprehension than the same questions after listening.')+
 'Several intervention studies found positive effects of audio-based training programmes on reading comprehension (Aarnoutse et al., 1998; Brand-Gruwel et al., 1998; Carretti et al., 2014; Clarke et al., 2010). Studies that asked inferential questions while children listened to a story, with kindergartners (Butterfuss et al., 2021), toddlers and third graders (van den Broek et al., 2011), and third and fifth graders (Freed &amp; Cain, 2017), found that questions <b>during</b> listening supported comprehension better than the same questions <b>after</b> listening. According to the iLC framework, a question activates the information needed for the inference and helps integrate it.'+
 SO('promising, but compared only "questions during" with "questions after". The next card shows why that is not enough.')+BR('Next: what was missing.')+'</p>'),
('What was missing from these studies?',
 '<p>'+A('A no-questioning control condition, and a direct comparison with reading.')+
 'The listening studies did not include a condition <b>without</b> questions, so they cannot show that questioning during listening beats not questioning at all. Nor did they compare listening with reading, to check whether questions help with spoken text but not with written text. The present study adds both: a <b>no-questioning control</b> for each modality, and a <b>direct comparison</b> of reading and listening. <i>Our example:</i> showing that a medicine taken in the morning works better than taken at night says nothing about whether it beats no medicine.'+
 SO('this is the contribution of the study: the control group. Remember it, because it is what changes the conclusion (step 8).')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Questions during reading hurt young readers but helped skilled ones; questions during listening beat questions after listening; but no study had a no-questioning control or compared reading with listening.',
 [('Spontaneous inferences?','Beginning readers can, but make fewer by themselves; strategies have smaller effects in elementary school.'),('During reading?','Lower comprehension for fourth graders, higher for college students (van den Broek et al., 2001).'),('During listening?','Better than the same questions after listening (Butterfuss et al., 2021; Freed &amp; Cain, 2017; van den Broek et al., 2011).'),('The gap?','No no-questioning control; no reading versus listening comparison.')],
 'identify which comparison an earlier study lacked; explain why questioning could hurt beginning readers.',
 'Next step: ④ Experiment 1: the design and the four hypotheses.'))],
trap=('Earlier studies showed that asking questions during listening is better than not asking questions.','They showed that questions during listening beat the same questions after listening; they had no no-questioning control condition.')))

# ---------- 4 ----------
STEPS.append(dict(t='Experiment 1: design',k='The design of Experiment 1, the measures and the four hypotheses',
h2='Experiment 1: four stories, four conditions, every child',
vq='How was Experiment 1 designed, how were comprehension and cognitive load measured, and what did the authors predict?',
scene='dsnScene',cap='Our drawing of the 2 × 2 within-subjects design and the measures of Experiment 1 (pp. 2205–2210). The crossing lines in the prediction board are illustrative, not data.',
guide=['A part of the design or a hypothesis appears.','<b>Decide</b> or <b>predict</b>: which condition, which measure, which direction.','The design grid and the prediction board fill in.'],
cards=[QS('How do you test whether questions help more when listening than when reading?',
 'Step 3 showed the gap: no control and no direct comparison. Experiment 1 fills it. Its design is used again, with changes, in Experiments 2 and 3, so knowing it well makes the rest easy.',
 ['The 2 × 2 within-subjects design','The stories and the questions during the story','How comprehension was measured','How cognitive load and decoding were measured','The four hypotheses']),
('What was the design?',
 '<p>'+A('A 2 × 2 within-subjects design: every child read two stories and heard two, with questions for half of them.')+
 'Forty second graders (aged 7 to 8; 19 boys, 21 girls) took part, after three of 43 were excluded for missing answers. The two <b>independent variables</b> (what the researchers vary) were <b>modality</b> (reading or listening) and <b>inference-stimulation</b> (questioning or no questioning); the <b>dependent variables</b> (what they measure) were comprehension and cognitive load. <b>Within-subjects</b> means every child took part in all four conditions, each with a different story. A <b>Latin square</b> design counterbalanced the order of conditions and which story went with which condition, giving eight orders to which children were randomly assigned.'+
 TL([('📖❓','reading with questions'),('📖','reading without questions'),('🎧❓','listening with questions'),('🎧','listening without questions')])+
 SO('each child is her own comparison, so differences between children (decoding, vocabulary) cannot explain differences between conditions.')+BR('Next: the stories and the questions during the story.')+'</p>'),
('What were the stories and the questions during the story?',
 '<p>'+A('Four short stories at second-grade level, split into fragments, with four inferential questions per story asked between fragments in the questioning conditions.')+
 'The four stories (from Kraal et al., 2018; 2019) were about a little mouse and a cat, elephant Okke, two brothers and an iPad, and hide-and-seek in the schoolyard. Children read them from a screen or heard a recording with a pause button and a slider to go back, to mimic rereading. Each story was split into four or five fragments, each needing at least one inference. The questions targeted <b>causal inferences</b>: how events lead to or depend on each other, which are especially important in stories, because a story is a chain of causally related events (Trabasso &amp; van den Broek, 1985). Between fragments an alarm clock appeared with "It\'s time for a question!", and the child answered aloud, for example "Why do you think he climbed that high tree?" (to infer that the tree is a good hiding spot). Afterwards children could <b>not go back</b> in the story, and got no feedback. Two raters scored the answers 1, 0.5 or 0, with high agreement (ICC = 0.95, an intra-class correlation: 1 means perfect agreement).'+
 SO('the questions during the story targeted the same causal links as the comprehension test afterwards, worded differently to avoid a practice effect.')+BR('Next: how comprehension was measured.')+'</p>'),
('How was comprehension measured?',
 '<p>'+A('With six open questions per story after it ended: two factual and four inference questions, of which only the four inference questions were analysed.')+
 'The questions (adapted from Kraal et al.) were two <b>factual</b> questions, three <b>text-connecting</b> inference questions and one <b>gap-filling</b> inference question (Cain &amp; Oakhill, 1999). The test leader asked them aloud, gave no feedback, and scored answers 1, 0.5 or 0. For example: "How come Stef saw Luuk?" Correct: Stef saw a girl looking up at Luuk, who was hiding in a tree. Half correct: the girl betrayed Luuk\'s hiding place, without saying how. Agreement between raters was high (ICC = 0.89). The analyses used only the four inference questions, called "comprehension questions" (0 to 4); factual scores (0 to 2) were reported but not analysed.'+
 SO('"comprehension" in Experiments 1 and 2 means answering inference questions about the story afterwards. In Experiment 3 this measure changes, which matters a lot.')+BR('Next: cognitive load and decoding.')+'</p>'),
('How were cognitive load and decoding measured?',
 '<p>'+A('Cognitive load with a 9-point picture scale of invested mental effort; decoding with the school\'s Three Minutes Test.')+
 '<b>Cognitive load</b> is the load a task puts on a child\'s cognitive system (Cognitive Load Theory; Paas et al., 2019). It was measured as <b>mental effort</b>, the amount of cognitive processing a child invests in a task: "How much effort did you invest in understanding the narrative?", from 1 (very little) to 9 (very much), based on Paas (1992). To suit children, the scale (Figure 1) had a relaxed smiling girl at one end and a very concentrated girl at the other, and a movable pointer instead of numbers. <b>Decoding</b> was measured with the Three Minutes Test (Drie Minuten Toets): reading aloud as many unrelated words as possible in three minutes. Scores were converted to <b>DLE-scores</b> (didactic age equivalents): 1 point per month of education, so a child finishing second grade should score about 20.'+
 SO('DLE lets you check whether the children really were beginning readers. In Experiment 1 that check holds a surprise (step 5).')+BR('Next: the four hypotheses.')+'</p>'),
('What did the authors predict?',
 '<p>'+A('Better comprehension and lower load when listening; questions hurting reading but helping listening; and questions raising load.')+
 TL([('H1','comprehension higher when listening than when reading'),('H2a','questions during <b>reading</b> lower comprehension (too demanding: decoding plus understanding plus answering)'),('H2b','questions during <b>listening</b> raise comprehension (attention directed to the causal links)'),('H3','cognitive load higher when reading than when listening (decoding)'),('H4','cognitive load higher with questions than without (an extra task)')])+
 'H2a and H2b together predict an <b>interaction</b>: the effect of questioning depends on modality. In a graph, the two lines would go in opposite directions: questions pushing reading down and listening up.'+
 SO('the key prediction is the interaction. Watch for it in every experiment: it is the test of the whole idea.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Experiment 1 had 40 second graders in a 2 × 2 within-subjects design (reading or listening × questions or not), measuring inference-question comprehension and mental-effort ratings; the key prediction was an interaction.',
 [('Design?','2 × 2 within-subjects; Latin square counterbalancing; four stories.'),('During the story?','Four causal inference questions per story, between fragments; no going back, no feedback.'),('Comprehension?','Four inference questions per story (0–4), afterwards; factual questions not analysed.'),('Load and decoding?','Mental effort 1–9 (Paas, 1992) with pictures; DLE from the Three Minutes Test.'),('Hypotheses?','H1 listening better; H2a questions hurt reading; H2b questions help listening; H3 reading higher load; H4 questions higher load.')],
 'name the independent and dependent variables; say what within-subjects and counterbalancing protect against; draw the predicted interaction.',
 'Next step: ⑤ the results of Experiment 1 (Table 1).'))],
trap=('In Experiment 1, half of the children listened and the other half read.','Experiment 1 was within-subjects: every child read two stories and listened to two, with questions for half of them.')))

# ---------- 5 ----------
STEPS.append(dict(t='Experiment 1: results',k='The results of Experiment 1 (Table 1), and why they surprised the authors',
h2='Experiment 1: questions raised effort, nothing else changed',
vq='What did Experiment 1 find for comprehension and cognitive load, and how did the authors explain it?',
scene='e1Scene',cap='Table 1 (p. 2210) redrawn by us with the authors\' numbers. Bars show means; the statistics are from the repeated measures ANOVAs (pp. 2210–2211).',
guide=['A question about Table 1 appears.','<b>Predict</b> the result before the bars appear.','The bar chart fills in; read whether the difference was significant.'],
cards=[QS('Did listening help, and did questions help or hurt, in Experiment 1?',
 'Step 4 set up four hypotheses and one key interaction. This step reads Table 1, the first test of all of them, and the surprising check on how well these children could decode.',
 ['The decoding check','Comprehension: any differences?','Cognitive load: what rose?','How the authors explained it']),
('Were these children really beginning readers?',
 '<p>'+A('Not quite: their decoding was at the level of early third grade, higher than expected.')+
 'The children\'s DLE-scores averaged 22.83 (SD = 14.75; range 7 to 55), considerably higher than expected after 18 months of education, and more typical of the beginning of third grade. They were tested at the end of second grade. During the stories, children answered most inferential questions correctly (2.91 out of 4), equally during reading (3.08) and listening (2.74; t(39) = 1.18, p = .247).'+
 SO('if decoding is no longer hard, the reason to expect listening to be easier largely disappears. Keep this in mind for the results.')+BR('Next: comprehension.')+'</p>'),
('How do you read the statistics in these experiments?',
 '<p>'+A('Look first at p: below .05 means the difference is significant, unlikely to be chance; then look at the size of the effect.')+
 'Each experiment compares means with an <b>ANOVA</b> (analysis of variance), which gives an F value and a p value. <b>p</b> is the probability of finding a difference this large if there were really none; below .05 the difference counts as <b>significant</b>. <b>Partial eta squared</b> says how large the effect is (by common rules of thumb about .01 small, .06 medium, .14 large). In a 2 × 2 design there are three tests: a <b>main effect</b> of modality (reading versus listening, averaged over questioning), a main effect of questioning, and the <b>interaction</b> (does the effect of questioning differ between reading and listening?). <b>r</b> is a correlation (−1 to 1), and <b>ICC</b> measures how well two raters agree.'+
 SO('for each result, ask: which of the three tests is this, and is p below .05?')+BR('Next: comprehension in Experiment 1.')+'</p>'),
('Did reading, listening or questions change comprehension?',
 '<p>'+A('No: none of the effects on comprehension was significant, including the predicted interaction.')+
 'A <b>repeated measures ANOVA</b> (an analysis comparing conditions within the same children) found:'+
 TL([('Modality','reading 2.74 versus listening 2.61 (out of 4): not significant, F(1, 39) = 0.81, p = .374'),('Questions','questioning 2.68 versus no questioning 2.67: not significant, p = .914'),('Interaction','not significant, F(1, 39) = 1.84, p = .182')])+
 'In Table 1: reading with questions 2.68, reading without 2.80, listening with questions 2.69, listening without 2.54.'+
 SO('H1, H2a and H2b were not supported: no listening advantage, and questions neither hurt reading nor helped listening.')+BR('Next: cognitive load.')+'</p>'),
('What happened to cognitive load?',
 '<p>'+A('Questions raised cognitive load; reading and listening did not differ.')+
 'Children reported more mental effort with questions (2.35) than without (1.89): F(1, 39) = 11.84, p = .001, partial eta squared = 0.23 (a large effect by the usual rules of thumb, our label). Reading (2.08) and listening (2.16) did not differ (p = .645), and the interaction was not significant (p = .074). All ratings were low on the 1 to 9 scale (1.80 to 2.53).'+
 SO('only H4 was supported: questions made the task more effortful, but that extra effort did not change comprehension.')+BR('Next: how the authors explained it.')+'</p>'),
('How did the authors explain the results?',
 '<p>'+A('The children decoded too well: the second-grade stories were relatively easy for them, so reading was not much harder than listening.')+
 'The authors\' expectations assumed beginning readers whose decoding was not yet automatic. These children decoded at an early third-grade level, probably because they were tested at the end of second grade, so the stories were relatively easy. That could explain both the missing listening advantage and the missing harm of questions during reading; the low effort ratings in all four conditions fit this. Their next step: test younger children with lower decoding skills (Experiment 2).'+
 SO('a null result can mean "the idea is wrong" or "the test was too easy". The authors chose to check the second explanation first.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('In Experiment 1, questions raised mental effort, but nothing affected comprehension: no listening advantage and no interaction; the children decoded at an early third-grade level.',
 [('Decoding check?','DLE 22.83: early third-grade level, above the expected 18.'),('Comprehension?','No significant effects of modality, questioning or their interaction.'),('Load?','Questioning higher (2.35 vs 1.89, p = .001); no modality difference.'),('Explanation?','Decoding too good, stories too easy; next, test younger children.')],
 'read Table 1 and say which hypothesis was supported; explain why the decoding level matters for the hypotheses.',
 'Next step: ⑥ Experiment 2: younger children.'))],
trap=('In Experiment 1, listening led to better comprehension than reading.','Reading (2.74) and listening (2.61) did not differ significantly; the only significant effect was higher cognitive load with questions.')))

# ---------- 6 ----------
STEPS.append(dict(t='Experiment 2: younger readers',k='Experiment 2: the same design with younger children (Table 2), and a new suspicion',
h2='Experiment 2: reading became harder, comprehension still did not change',
vq='What changed in Experiment 2, what did it find (Table 2), and why did the authors start to suspect the comprehension test?',
scene='e2Scene',cap='Table 2 (p. 2213) redrawn by us with the authors\' numbers: cognitive load and comprehension. Statistics from pp. 2212–2213.',
guide=['A question about Experiment 2 appears.','<b>Predict</b> how younger readers will differ from Experiment 1.','The two charts of Table 2 fill in; compare them with Experiment 1 in your head.'],
cards=[QS('With children who really are beginning readers, does listening make the difference?',
 'Step 5 ended with a suspicion: the children of Experiment 1 decoded too well. Experiment 2 repeats Experiment 1 exactly, at the start of second grade, and ends with a second suspicion, about the test itself.',
 ['What changed','The decoding and validity checks','What Table 2 shows','Why the test may have hidden an effect']),
('What changed in Experiment 2?',
 '<p>'+A('Mainly the children: a younger sample, tested at the start of second grade, plus a check of the comprehension test.')+
 'Experiment 2 exactly replicated Experiment 1 with 18 second graders from one school (15 boys, 3 girls; aged 7 to 8), after four of 22 were excluded for missing answers. The design (2 × 2 within-subjects), stories, questions and measures were the same. New: the school\'s standardized reading comprehension test (Cito, reliability 0.86) was used to check the comprehension test. Decoding was tested at the end of first grade; the experiment ran at the start of second grade.'+
 SO('a replication with a different sample: if younger readers show the predicted pattern, decoding level was the explanation.')+BR('Next: the checks.')+'</p>'),
('Were these children beginning readers, and was the comprehension test valid?',
 '<p>'+A('Yes: their decoding was at the expected level, and the comprehension test correlated well with the standardized reading test.')+
 'DLE-scores averaged 9.90 (SD = 7.02), at the expected level for 9 to 10 months of education. Scores on the inferential questions were lower than in Experiment 1 (2.56 out of 4), again equal during reading and listening (p = .932). <b>Validity</b> (does the test measure what it should?) was checked by correlating the comprehension scores with the Cito reading comprehension test: r = .67 (p = .003) in the reading conditions and r = .51 (p = .036) in the listening conditions, which the authors call strong.'+
 SO('this time the sample fits the theory, and the test seems to measure comprehension. So the results should be a fair test.')+BR('Next: what Table 2 shows.')+'</p>'),
('What did Experiment 2 find?',
 '<p>'+A('Reading was more effortful than listening, and questions raised effort, but comprehension still did not differ.')+
 TL([('Load: modality','reading 3.59 versus listening 2.39: significant, F(1, 21) = 5.99 as printed (18 children), p = .023 (H3 supported)'),('Load: questions','with questions 3.23 versus without 2.75: significant, p = .039 (H4 supported)'),('Comprehension','modality p = .855, questioning p = .579, interaction p = .153: none significant')])+
 'In Table 2: reading with questions 1.92, reading without 2.11, listening with questions 2.25, listening without 1.86 (out of 4). <i>Our note:</i> the pattern in the means looks like the predicted crossing, but the interaction was not significant with 18 children.'+
 SO('reading cost these children more effort, but not so much that it impaired comprehension (the authors\' interpretation).')+BR('Next: why the test may have hidden an effect.')+'</p>'),
('Why might the comprehension test have hidden an effect?',
 '<p>'+A('Because the test questions themselves asked for the same inferences, so children without questions during the story could make them at the test.')+
 'The open comprehension questions targeted the same causal links as the questions during the story. Children in the no-questioning condition were therefore prompted to generate those inferences during the test, from memory, and may have succeeded. The test may not distinguish inferences made <b>during</b> reading or listening from inferences made <b>at the test</b>. Van den Broek et al. (2001; 2011) instead used <b>free recall</b>: children tell everything they remember, without being prompted to infer. <i>Our example:</i> asking "why did Luuk climb the tree?" hands every child the hint, whether or not they thought about it during the story.'+
 SO('the next experiment changes the measure, not the children.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('With younger readers (DLE 9.90), reading took more effort than listening and questions raised effort, but comprehension still did not differ; the authors suspected their test prompted the inferences for everyone.',
 [('What changed?','Only the sample: 18 children at the start of second grade.'),('Checks?','DLE at expected level; comprehension test valid (r = .67 and .51 with Cito).'),('Table 2?','Load: reading 3.59 > listening 2.39; questions 3.23 > none 2.75. Comprehension: no significant effects.'),('Test problem?','Inference questions afterwards prompt inferences in all children; free recall does not.')],
 'compare Experiments 1 and 2 and explain what changed in the load results; explain why open inference questions can mask a questioning effect.',
 'Next step: ⑦ Experiment 3: free recall.'))],
trap=('In Experiment 2, the higher cognitive load of reading lowered reading comprehension.','Reading took more effort (3.59 vs 2.39), but comprehension did not differ between reading and listening.')))

# ---------- 7 ----------
STEPS.append(dict(t='Experiment 3: free recall',k='Experiment 3: a different design and a different measure (Tables 3 and 4)',
h2='Experiment 3: with free recall, questions made children remember less',
vq='How did Experiment 3 change the design and the comprehension measure, and what did it find (Table 4)?',
scene='e3Scene',cap='Table 4 (p. 2218) redrawn by us with the authors\' numbers. Statistics from pp. 2218–2219.',
guide=['A part of Experiment 3 appears: a recalled sentence, or a question about Table 4.','<b>Decide</b> how it is scored, or predict the result.','The two charts of Table 4 fill in; the line under them adds the design and scoring.'],
cards=[QS('When children simply tell what they remember, do questions during the story help, and does listening help?',
 'Step 6 ended with the suspicion that the open questions hid the effect. Experiment 3 uses free recall, the measure of van den Broek et al., and changes the design to match theirs. This is the experiment that produced the reading\'s main finding.',
 ['What changed in the design','How free recall was scored','Were the groups comparable?','What Table 4 shows','Why questions might lower recall']),
('What changed in the design?',
 '<p>'+A('Questioning became a between-subjects variable: one group always got questions, the other never did.')+
 'Fifty-eight second graders from four schools took part (29 boys, 29 girls; aged 7 to 8), after two were excluded for failed recordings. The design was still 2 × 2, but now <b>modality</b> was <b>within-subjects</b> (every child read two stories and heard two) and <b>inference-stimulation</b> was <b>between-subjects</b> (children were randomly assigned to the questioning group, N = 30, or the no-questioning group, N = 28), to align with van den Broek et al. (2001). Stories were paired by difficulty and presented in a fixed order, with reading and listening alternating. Data were collected at the end of second grade. <b>New predictions:</b> no differences between reading and listening (in comprehension or load, as in Experiment 1); questions lowering comprehension when reading (as in van den Broek et al., 2001) but raising it when listening; and questions raising load.'+
 SO('a between-subjects factor compares different children, so the authors had to check that the two groups started out equal (next cards).')+BR('Next: how free recall was scored.')+'</p>'),
('How was free recall scored?',
 '<p>'+A('Children told everything they remembered; their recall was split into idea units and scored as the proportion of the story\'s idea units they recalled.')+
 'After each story a light bulb appeared with "What do you recall from the narrative?", and children told as much as they could, with neutral encouragement and no feedback. Raters divided the responses, and the original stories, into <b>idea units</b> (subject-verb clauses; Trabasso &amp; van den Broek, 1985). <b>Total recall</b> = recalled idea units ÷ all idea units in the story. <b>Question-related recall</b> = recalled idea units relevant to the questions ÷ all question-related idea units. Rater agreement was high (ICC = 0.90 and 0.80), and recall correlated with the Cito reading comprehension test (r = .31 to .47). Cognitive load used the same 9-point scale, now with bear pictures (Figure 2).'+
 SO('free recall does not hand the child any hints: it shows what the child built in her mind during the story.')+BR('Next: were the two groups comparable?')+'</p>'),
('Were the questioning and no-questioning groups comparable?',
 '<p>'+A('Yes: the groups did not differ in decoding or in reading comprehension skill, so randomization worked.')+
 'Table 3: decoding (0 to 7 scale) 2.98 in the questioning group and 3.39 in the no-questioning group; reading comprehension (Cito, 1 to 5 scale) 3.59 and 3.64; none of the differences significant (all p &gt; .05). Decoding averaged 3.18, representative of the middle of second grade. Because reading comprehension skill correlated with recall, it was added as a <b>covariate</b> (a variable statistically held constant) in <b>mixed ANCOVAs</b>. Children answered most questions during the story correctly (3.10 out of 4; reading 3.01, listening 3.19, p = .195).'+
 SO('a difference between the groups cannot be blamed on one group simply being better readers.')+BR('Next: what Table 4 shows.')+'</p>'),
('What did Experiment 3 find?',
 '<p>'+A('Children who got questions recalled less of the story, in both reading and listening; listening led to slightly better recall of question-related parts.')+
 '<b>Total recall.</b> Children who got questions recalled a smaller share of the story (0.29) than children who did not (0.37): F(1, 56) = 5.48, p = .023. This held for reading and for listening alike (no interaction, p = .363), so questions did not help listening, as predicted, but hurt both. Reading and listening themselves did not differ (0.33 each), as predicted. <b>Question-related recall.</b> Here modality mattered: children recalled more of the question-related parts after listening (0.41) than after reading (0.37), p = .028, whether or not they got questions; this was not predicted. Questioning made no difference here (p = .262). <b>Cognitive load.</b> No significant differences, not for modality (p = .064) and not for questioning (p = .346); the authors suggest that children in a between-subjects design had no other condition to compare their effort with.'+
 SO('the predicted interaction failed again. Instead, questions hurt total recall in <b>both</b> modalities.')+BR('Next: why questions might lower recall.')+'</p>'),
('Why might questions lower recall?',
 '<p>'+A('Most likely because children who got questions focused on what the questions were about, and left out other parts of the story.')+
 'One possibility: children who had already answered the questions thought they need not repeat that information. But then their question-related recall should be lower, and it was not. So the authors find a different explanation more likely: questioned children focused only on recalling information relevant to the questions and left out the rest. The finding matches van den Broek et al. (2001) for reading: questions during reading hurt beginning readers\' comprehension. New is that questions during <b>listening</b> did not help either, compared with no questions.'+
 SO('questions can act like a spotlight: what they light up is kept, the rest of the story fades.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('With free recall and questioning between subjects (N = 58), questions lowered total recall in both reading and listening (0.29 vs 0.37); listening improved question-related recall slightly; no interaction.',
 [('Design?','Modality within, questioning between subjects (30 vs 28).'),('Free recall?','Idea units recalled ÷ total; question-related recall separately.'),('Comparable groups?','Yes (Table 3); reading comprehension as covariate.'),('Table 4?','Questions lowered total recall (p = .023); listening raised question-related recall (p = .028); load no differences.'),('Why lower?','Children focused on question-relevant information and left out the rest (the authors\' preferred explanation).')],
 'explain free recall and idea units; say why randomization and a covariate matter in a between-subjects design; read Table 4.',
 'Next step: ⑧ what all three experiments add up to.'))],
trap=('In Experiment 3, questions during listening improved recall, as predicted.','Questions lowered total recall in both reading and listening; the only listening advantage was slightly better question-related recall, regardless of questioning.')))

# ---------- 8 ----------
STEPS.append(dict(t='What it concludes',k='General discussion, limitations and conclusion',
h2='What the three experiments add up to',
vq='What do the three experiments conclude together, why might questioning have failed, why did reading and listening hardly differ, and what are the limitations?',
scene='gdScene',cap='Our summary board of the three experiments (pp. 2219–2223). The explanations are the authors\'; the board is our drawing.',
guide=['Read the claim or the finding.','<b>Choose</b> the explanation or conclusion the authors give.','The summary board of the three experiments fills in.'],
cards=[QS('Is listening a better place than reading to stimulate inference-making in beginning readers?',
 'This step brings the three experiments together. It answers the theme\'s questions about how comprehension can be supported in young readers, and whether other media than text help.',
 ['The overall answer','Why the questioning may not have worked','Why reading and listening hardly differed','The limitations','The conclusion and what to do next']),
('What do the three experiments show together?',
 '<p>'+A('Questions raised effort (Experiments 1 and 2) but did not improve comprehension, in reading or in listening; the predicted interaction never appeared.')+
 TL([('Exp 1','questions raised load; comprehension unchanged'),('Exp 2','reading and questions raised load; comprehension unchanged'),('Exp 3','questions lowered total recall in both modalities')])+
 'So stimulating inference-making in a listening context was not necessarily more effective or less demanding than in a reading context. This extends earlier work: questions during listening beat questions after listening, but here they did not beat <b>no</b> questions. The children\'s scores without questions (2.67 and 1.99 out of 4; 37% recall) show there was room to improve.'+
 SO('the control condition changed the story: compared with not asking at all, questioning did not help.')+BR('Next: why the questioning may not have worked.')+'</p>'),
('Why might the questioning not have worked?',
 '<p>'+A('Children who answered the questions well did not necessarily understand the story better, and the questions came without going back, without feedback, and as interruptions.')+
 'The common thread: the questions interrupted the story but gave the children little back. Exploratory correlations between answers during the story and comprehension afterwards were mostly weak: r = .44 (p = .004) in Experiment 1, but r = .24 (ns) in Experiment 2 and r = .02 and .15 (ns) in Experiment 3. The authors suggest:'+
 TL([('Transfer','children may not see the link between the questions and the later test or recall task'),('No going back','children could not look back in the story to find the answer'),('No feedback','the iLC framework says questioning helps with <b>scaffolding</b> (step-by-step support that is gradually removed) and <b>feedback</b>; Butterfuss et al. (2021) suggest immediate feedback explaining why is valuable'),('Online','the questions were asked <b>online</b>, during the story, at <b>coherence breaks</b> (points where an inference is needed to keep the story connected); this interrupted the story and raised load; <b>offline</b> questions after the story might differ'),('Too short','one session; earlier positive effects came from multiple lessons (McMaster et al., 2012)')])+
 'They suggest future research on going back, feedback, and a <b>self-questioning</b> strategy children can use alone (Joseph et al., 2016).'+
 SO('asking a question is not the same as teaching inference-making; how the question is asked matters.')+BR('Next: why reading and listening hardly differed.')+'</p>'),
('Why did reading and listening hardly differ?',
 '<p>'+A('Possibly because Dutch is easy to decode, because children read aloud, and because listening has its own load: spoken words disappear.')+
 'The only modality differences were higher load for reading in Experiment 2 and better question-related recall for listening in Experiment 3. Possible reasons the authors give: children <b>read aloud</b>, making reading more like listening (though decoding was still needed); Dutch has a <b>transparent orthography</b> (a consistent mapping between letters and sounds), so decoding is mastered earlier than in a <b>deep orthography</b> such as English, where most studies finding listening advantages were done; and spoken text is <b>transient</b>, so listeners must keep earlier information active in working memory, which may make local, text-based inferences easier when reading (Freed &amp; Cain, 2021).'+
 SO('listening removes decoding but adds memory demands; it is not automatically the easier route.')+BR('Next: the limitations.')+'</p>'),
('What are the limitations?',
 '<p>'+A('Small samples, a one-item subjective load measure, a distracting question signal, specific materials and a comprehension test with low internal consistency.')+
 TL([('Samples','small, especially Experiment 2 (18 children); within-subjects designs help'),('Load','one subjective item (Paas, 1992); young children may not estimate effort well; other or physiological measures may differ'),('Signal','the alarm clock before each question may have disrupted building the <b>situation model</b> (the mental picture of the story)'),('Materials','causal narratives only; other genres and inference types may differ; low internal consistency of the comprehension test')])+
 SO('the null results are informative, but with small samples a small real effect could have been missed (our note).')+BR('Next: the conclusion.')+'</p>'),
('What do the authors conclude?',
 '<p>'+A('Inferential questioning did not improve narrative comprehension in reading or in listening, so listening is not necessarily an easier context to practise inference-making.')+
 'The study was the first to evaluate inferential questioning in both reading and listening with a no-questioning control group. With that control group, questioning was not beneficial, unlike what earlier studies suggested. The practical implication, in the authors\' words: listening "is not necessarily an easier context" to practise inference-making for beginning readers than reading (p. 2223). They call for more research on how to support inference-making, and on whether other media can improve reading comprehension.'+
 SO('the hopeful idea is not disproved, but it does not work simply by asking questions while children listen. Reading 2 offers a richer version: questioning with scaffolding and feedback, with visual stories.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Across three experiments, questions during the story raised effort but did not help comprehension in reading or listening; listening was hardly easier; questioning may need going back, feedback and practice to work.',
 [('Overall?','No interaction in any experiment; questioning not beneficial versus no questioning; load raised in Experiments 1 and 2.'),('Why questioning failed?','Weak link between answers and comprehension; no going back; no feedback; interruptions; one session.'),('Why modality hardly mattered?','Reading aloud; transparent Dutch orthography; transient speech loads working memory.'),('Limitations?','Small samples; one-item load measure; alarm-clock signal; specific materials.'),('Conclusion?','Listening is not necessarily an easier context to practise inference-making.')],
 'choose the conclusion that matches all three experiments; explain why a no-questioning control changes the conclusion; name a reason Dutch children may show no listening advantage.',
 'Then: the verdict of the whole article, and Lock it in.'))],
trap=('The study shows that asking children questions about stories is useless.','It shows that questions during the story, without going back or feedback, in one session, did not beat no questions; the authors suggest feedback, scaffolding and longer practice might work.')))
