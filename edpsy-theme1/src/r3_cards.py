# Theme 1 · Reading 3 · Gerbier & Toppino (2015) · The effect of distributed practice
STEPS3=[]

# ---------- 1 ----------
STEPS3.append(dict(t='The question',k='Massed or spaced: one of the most general effects in memory',
h2='Study once for long, or several times with gaps?',
vq='What is distributed practice, and how general is its benefit?',
scene='dpQScene',cap='Our week planner for the authors\' history-lesson example (pp. 49–50). The 35% result is Bloom and Shuell, as reported on p. 50.',
guide=['A study plan or a finding appears.','<b>Predict</b> which schedule wins, or how general the effect is.','The answer appears, with the study behind it.'],
cards=[QS('You have one week and a history test: cram the evening before, or spread it out?',
 'Readings 1 and 2 were about <i>what</i> to do while studying. This review is about <i>when</i>: how to schedule the same study time. The authors open with that exact history-lesson dilemma (pp. 49–50).',
 ['Who wrote it, and what kind of article it is','What massed and spaced practice are','How strong and general the effect is','What the review sets out to explain']),
('Who wrote it, and what kind of article is this?',
 '<p>'+A('A review by Emilie Gerbier (University of Lyon) and Thomas Toppino (Villanova University) in <i>Trends in Neuroscience and Education</i> (2015).')+
 'It reports no new experiment. It combines three kinds of evidence: <b>behavioral</b> studies (what people remember), <b>neuroimaging</b> (brain activity measured with fMRI or EEG) and <b>neurophysiological</b> studies (what happens in brain cells, mostly in animals). From these it builds theoretical explanations and ends with advice for education (abstract, p. 49).'+
 SO('the article travels from brain cells to classrooms, so expect both neuroscience and practical tips.')+BR('Next: the two ways to schedule study.')+'</p>'),
('What are massed and spaced practice?',
 '<p>'+A('Massed practice repeats material in immediate succession; spaced (distributed) practice repeats it with time in between.')+
 '<b>Distributed practice</b> means relatively short study sessions repeated after an appropriate period, instead of the same total time in one session or in sessions right after each other. The benefit is called the <b>spacing effect</b>. Researchers test it in two ways (Fig. 1, p. 50): within one session, varying how many other items come between two presentations of an item; or across two sessions, varying the interval (the <b>lag</b>) between them.'+
 SO('the total study time stays the same: only the scheduling changes.')+BR('Next: how strong the effect is.')+'</p>'),
('How strong and how general is the effect?',
 '<p>'+A('Very general: spacing two presentations can double their effect compared with presenting them back to back, for almost all materials, ages and even species.')+
 'More than 100 years of research show it for words, word pairs, faces, pictures, texts, motor skills, grammar and maths (p. 50). In school: high-school students learned foreign vocabulary in one 30-minute session or three 10-minute sessions over 3 days; four days later, retention was <b>35% better</b> after spacing (Bloom &amp; Shuell, 1981). It appears from infancy (5 months) through preschool, elementary and middle school to old age, and in fruit flies, sea slugs, bees and rodents. The authors conclude it probably reflects a fundamental principle of memory, shaped by evolution, which calls for a very general explanation.'+
 SO('a strategy that works for babies and bees is not a study trick: it reflects how memory itself works.')+BR('Next: what the review sets out to explain.')+'</p>'),
('What does the review set out to explain?',
 '<p>'+A('Why spacing works, at three levels: less processing of quick repeats, cellular processes that need time, and retrieval of the earlier memory.')+
 'The authors also note that distributed practice is under-used in real life, perhaps because it is counter-intuitive, although it is easy to implement (p. 50). The review then asks how to use it in classrooms and by learners themselves.'+
 SO('watch for a turn halfway: the first explanations cannot explain everything, and retrieval takes over.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Spacing repetitions over time beats massing them in immediate succession, for nearly all materials, ages and species; the review explains why, from brain cells to classrooms.',
 [('Who and what?','Gerbier &amp; Toppino (2015), a review combining behavior, brain imaging and cell studies.'),('Massed versus spaced?','Immediate repetition versus repetition after a lag; same total time.'),('How general?','Up to twice as effective; 35% better vocabulary retention (Bloom &amp; Shuell); infants to elderly; many species.'),('Why under-used?','Perhaps because it is counter-intuitive.')],
 'define distributed practice and the spacing effect; describe the two experimental designs (Fig. 1).',
 'Next step: ② the first explanation, deficient processing.'))],
trap=('Spaced practice works because learners spend more total time studying.','The total study time is the same; only its distribution over time differs.')))

# ---------- 2 ----------
STEPS3.append(dict(t='Deficient processing',k='A quick repeat gets less attention, in mind and brain',
h2='"I just saw this": the second time gets less processing',
vq='Why does an immediate repetition lead to weaker memory?',
scene='dpDefScene',cap='Our layout of the studies as reported on pp. 50–51.',
guide=['A measurement during a massed or spaced repeat appears.','<b>Predict</b> which repeat shows more processing.','The result appears, and the evidence piles up on the scale.'],
cards=[QS('When you reread a page right away, why does it feel easy, and why is that a problem?',
 'The first explanation of the spacing effect is about the moment of repetition itself. It is supported by behavior and by brain imaging, and it is a typical exam topic because of one caveat about correlation.',
 ['What the deficient processing hypothesis says','The behavioral evidence','Priming and repetition suppression in the brain','Why the evidence has limits']),
('What does the deficient processing hypothesis say?',
 '<p>'+A('A second occurrence that comes immediately gets less processing than a spaced one, so it is encoded less efficiently and remembered less well.')+
 '<b>Encoding</b> is getting information into memory. The behavioral evidence (p. 50): pupils dilate less (a sign of effort) for a massed than for a spaced repeat (Magliero); reaction times to a tone are shorter during massed repeats, so less attention is used (Johnston &amp; Uhl); and learners who choose their own study time spend less time on a massed repeat (Shaughnessy et al.).'+
 SO('a quick repeat feels familiar, and familiarity tells you "no need to work on this".')+BR('Next: is it just a choice the learner makes?')+'</p>'),
('Is the reduced processing a voluntary choice?',
 '<p>'+A('Only partly: involuntary processes also play an important role.')+
 'Familiarity may create the impression that the material is already learned (voluntary). But the spacing effect stays the same when people get incentives to study massed repeats harder, appears when learning is <b>incidental</b> (unintentional), and appears in very young children who do not yet study strategically (p. 50).'+
 SO('trying harder on a massed repeat does not remove the problem: part of it is automatic.')+BR('Next: what happens in the brain.')+'</p>'),
('What happens in the brain during a quick repeat?',
 '<p>'+A('A quick repeat shows priming and repetition suppression: the item is processed faster, with less brain activation, and is later remembered worse.')+
 '<b>Priming</b> means an item is processed more quickly and easily after an earlier presentation; it fades as the interval grows. <b>Repetition suppression</b> is its brain correlate: activation in certain areas is lower on a repeat than the first time, most strongly for massed repeats (p. 51). Xue et al. (2010) showed faces four times, massed or spaced: in the fusiform cortex (the face-processing area), activation was higher for faces later recognized, fell with each repetition, and fell less with spacing, which went with better recognition. EEG findings point the same way (Van Strien et al.).'+
 SO('the brain literally does less work on a repeat that comes too soon.')+BR('Next: the limit of this evidence.')+'</p>'),
('Why does this evidence have limits?',
 '<p>'+A('The link between suppression and later memory is correlational, and the effects may involve several mechanisms on different timescales.')+
 'Wagner et al. (2000) repeated words after 2 minutes or 25 hours: suppression was larger after 2 minutes, recognition better after 25 hours, and more priming went with poorer recognition. But <b>correlation does not imply causation</b>: the effect of the lag on priming and on memory might run in parallel, and Stark et al. replicated the overall results but not the correlations. Priming studies range from seconds to days, so several mechanisms may operate (Henson) (p. 51).'+
 SO('deficient processing is supported, but not proven as the cause.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Deficient processing: an immediate repeat gets less processing (priming, repetition suppression), so it is encoded less well; supported by behavior and imaging, but the link is correlational.',
 [('The idea?','Second occurrence of a massed item gets less processing.'),('Behavior?','Smaller pupil dilation, faster reactions, less self-paced study time.'),('Voluntary?','Partly; effect remains with incentives, incidental learning and young children.'),('Brain?','Repetition suppression is strongest when massed (Xue et al., 2010); correlations only (Wagner et al., 2000).')],
 'explain repetition suppression; spot why a correlation between suppression and memory does not prove a cause.',
 'Next step: ③ what spacing does to brain cells.'))],
trap=('The deficient processing account says learners simply choose to pay less attention to repeats.','Voluntary choices may contribute, but involuntary processes play an important role: the effect remains with incentives, incidental learning and young children.')))

# ---------- 3 ----------
STEPS3.append(dict(t='Spacing in brain cells',k='Consolidation and long-term potentiation',
h2='Memories need time to set, and spacing gives it',
vq='How does spacing change what happens in brain cells?',
scene='dpCellScene',cap='Animal and cell studies as reported on pp. 51–52. Our illustration of a synapse.',
guide=['An animal or cell experiment appears.','<b>Predict</b> what spaced versus massed stimulation does.','The synapse in the picture changes with the result.'],
cards=[QS('If memories are made of connections between brain cells, what does spacing add?',
 'This step goes down to the cellular level. The terms are new, but the logic is simple: building a lasting memory takes time, and massing does not give it.',
 ['Synaptic plasticity and consolidation','Long-term potentiation (LTP)','What spacing does to LTP','Other cellular gains of spacing']),
('What are synaptic plasticity and consolidation?',
 '<p>'+A('Learning changes the connections between neurons; to last, these changes must be stabilized over time (consolidation).')+
 '<b>Synaptic plasticity</b> means that connections (synapses) between neurons change with experience, so the next activation passes more easily. Whether a change lasts depends on gene expression and protein synthesis that take time. New memories are labile (easily disrupted) and become stable through <b>consolidation</b>, which has two phases: <b>synaptic consolidation</b> (minutes to hours, lasting changes at the synapse) and <b>systems consolidation</b> (days to years, memory shifts from e.g. the hippocampus to the neocortex) (p. 51).'+
 SO('a memory is not made in an instant: it sets over time, like concrete.')+BR('Next: how researchers study this in cells.')+'</p>'),
('What is long-term potentiation?',
 '<p>'+A('LTP is a lasting strengthening of the connection between two neurons, used as a model of how memories form.')+
 'After strong stimulation, the receiving neuron responds more easily to the sending neuron. <b>Early LTP</b> uses protein kinases but no new proteins and is short-lived. <b>Late LTP</b> needs protein synthesis and gene expression and lasts much longer; its processes are essentially those of synaptic consolidation (pp. 51–52).'+
 SO('lasting memory needs late LTP, which needs new proteins.')+BR('Next: what spacing does to LTP.')+'</p>'),
('What does spacing do to LTP?',
 '<p>'+A('Spaced stimulation produces more LTP than massed stimulation, apparently by recruiting protein synthesis.')+
 'Scharf et al. (2002) stimulated mouse hippocampal slices with 20-second (massed) or 5-minute (spaced) gaps: spaced gave larger LTP, and the advantage shrank when protein synthesis was blocked. Raising CREB (a factor that drives protein synthesis) in rats made massed training much more effective (Josselyn et al., 2001). In mice, short spacing raised PP1, a protein that reduces protein synthesis; blocking PP1 rescued memory after short spacing, while long spacing was unaffected (Genoux et al., 2002). So short gaps may tilt the balance towards factors that inhibit memory formation (p. 52).'+
 SO('at the cellular level, too, massing can be a form of deficient processing.')+BR('Next: other cellular gains.')+'</p>'),
('What else does spacing do in the brain?',
 '<p>'+A('Spacing lets more synapses be recruited, grows lasting dendrites and helps new neurons survive.')+
 'A first stimulation also sensitizes other synapses, which a well-spaced second stimulation can then strengthen (Kramár et al.). Spaced stimulation of hippocampal cells grew durable new dendrite branches, suggesting new synapses (Wu et al.). Rats trained with spaced trials in a water maze learned better and kept more newborn hippocampal neurons alive; in another study, retention two weeks later was best after spacing and correlated with cell survival (Sisti et al.) (p. 52). The authors summarize: spacing triggers a cascade of cellular processes that massing does not, and these mechanisms are thought to contribute to the behavioral effect.'+
 SO('this evidence comes mostly from animals and cells: it supports a mechanism, not a classroom finding.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Spacing gives cellular processes time: spaced stimulation produces stronger, protein-synthesis-dependent LTP, more recruited synapses, new dendrites and surviving neurons.',
 [('Consolidation?','Synaptic (minutes to hours) and systems (days to years).'),('LTP?','Early (no new proteins, short) versus late (protein synthesis, lasting).'),('Key studies?','Scharf et al. 2002 (LTP); Josselyn et al. 2001 (CREB); Genoux et al. 2002 (PP1).'),('Other gains?','More synapses (Kramár), dendrites (Wu), neuron survival (Sisti).')],
 'explain why late LTP and protein synthesis link spacing to lasting memory; interpret the PP1 study.',
 'Next step: ④ spacing over days.'))],
trap=('The cellular studies prove that students learn better with spacing.','They come mostly from animals and cell cultures: they show mechanisms that are thought to contribute to the behavioral spacing effect.')))

# ---------- 4 ----------
STEPS3.append(dict(t='Spacing over days',k='Longer gaps, different mechanisms',
h2='What changes when the gap is a day or more?',
vq='Why do gaps of days work, and why do they need other explanations?',
scene='dpDaysScene',cap='The four differences as listed on p. 52; the history example is the authors\'; the layout is ours.',
guide=['A process appears.','<b>Decide</b> whether it is stronger with a gap of minutes or a gap of days.','The timeline fills in.'],
cards=[QS('If you review your notes tomorrow instead of in ten minutes, what changes in your memory?',
 'Steps 2 and 3 mostly concerned short gaps within one day. But school reviews come days apart. This step explains why that is different, and it prepares the turn to retrieval.',
 ['Whether spacing works over days','Four things that change','What gets encoded after a long gap']),
('Does spacing also work over days?',
 '<p>'+A('Yes: in Cepeda et al. (2009, Exp. 2), memory improved substantially as the gap between sessions grew from 1 to 28 days.')+
 'Participants learned unfamiliar facts and object names, with inter-study intervals measured in days. This matters in practice, because in schools reviews usually come days apart (p. 52).'+
 SO('spacing is useful on the timescale of school, not only in the lab.')+BR('Next: why different mechanisms are needed.')+'</p>'),
('What changes when the gap is a day or more?',
 '<p>'+A('Four things: less deficient processing, more forgetting, more consolidation, and sleep.')+
 TL([('1 · Deficient processing','much weaker or absent after 24 hours'),('2 · Forgetting','much more is forgotten between learning and repeat'),('3 · Consolidation','synaptic consolidation is complete; systems consolidation can progress'),('4 · Sleep','one or more nights of sleep, which helps consolidation')])+
 'So the authors think different processes are responsible for spacing over days than over minutes or hours (p. 52).'+
 SO('one explanation cannot cover all gaps; this is why the review turns to retrieval later.')+BR('Next: what gets encoded.')+'</p>'),
('What gets encoded after a long gap?',
 '<p>'+A('Probably more durable meaning (gist), less shallow detail.')+
 'Systems consolidation is thought to integrate new information with prior knowledge and abstract its structure. After a gap of days, the repeat is likely to rest mainly on the meaningful, stable information, so the repeat strengthens that. After minutes, encoding can lean on shallow cues such as the font, the place on the page or an irrelevant recent event, which will not help later retrieval (pp. 52–53). <i>The authors\' example:</i> rereading the history lesson a day later may foster encoding of its meaningful content.'+
 SO('a long gap filters out the noise: what survives is what is worth strengthening.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Spacing works over days (Cepeda et al., 2009), but probably by other mechanisms: less deficient processing, more forgetting, more consolidation and sleep, with encoding of durable meaning.',
 [('Over days?','Gains from 1 to 28 days between sessions.'),('Four changes?','Deficient processing weaker; more forgetting; consolidation; sleep.'),('What is encoded?','Durable semantic gist, not shallow cues.'),('Why it matters?','School reviews come days apart.')],
 'list why long gaps need other mechanisms; explain gist versus shallow cues.',
 'Next step: ⑤ the complication: gaps can be too long.'))],
trap=('Deficient processing explains spacing over days just as well as over minutes.','After 24 hours deficient processing is much weaker or absent; longer gaps involve forgetting, consolidation and sleep.')))

# ---------- 5 ----------
STEPS3.append(dict(t='How long should the gap be?',k='The inverted U, and the retention interval',
h2='There is a best gap, and it depends on when you need it',
vq='Is a longer gap always better, and what decides the best gap?',
scene='dpLagScene',cap='Inspired by Fig. 2 (p. 53), based on Cepeda et al. (2008): the curve shapes are illustrative; the optimal lags are those reported on p. 53.',
guide=['A test date (retention interval) is set.','<b>Choose</b> the gap between sessions you think works best.','The curve for that test date appears and shows the best gap.'],
cards=[QS('Is it always better to wait longer before reviewing?',
 'So far: more spacing is better. This step adds the important limit, and it is the article\'s figure, so it is likely exam material.',
 ['The inverted U','What decides the best gap','How to read Fig. 2','What this means for cramming']),
('Is a longer gap always better?',
 '<p>'+A('No: memory rises with spacing up to an optimal gap, then declines, an inverted-U-shaped function.')+
 'In Cepeda et al. (2009, Exp. 2), sessions were 0, 1, 7, 28, 84 or 168 days apart and the final test came 168 days after the second session: memory was best with a <b>28-day</b> gap. The inverted U appears for seconds and minutes as well as for days, for texts and for school vocabulary, in infants and even in rats. A pattern seems to emerge: gaps that are too short hurt more than gaps that are too long (p. 53). Note that most spacing research was done with college-age adults and simple lab materials, although classroom studies exist (pp. 50, 55).'+
 SO('when in doubt, space more rather than less.')+BR('Next: what decides the best gap.')+'</p>'),
('What decides the best gap?',
 '<p>'+A('The retention interval: the longer you need to remember, the longer the best gap.')+
 'The <b>retention interval</b> is the time between the last study session and the test. Cepeda et al. (2009): for a 10-day retention interval the best gap was 1 day (Exp. 1); for 168 days, 28 days (Exp. 2). Glenberg and Lehmann: for a test after minutes, a gap of minutes beat 1 or 7 days; for a test after 7 days, a 1-day gap was best (p. 53).'+
 SO('there is no single best gap: it depends on when you need the knowledge.')+BR('Next: the figure.')+'</p>'),
('How do you read Fig. 2?',
 '<p>'+A('Each curve is one retention interval: recall goes up and then down as the gap grows, and the peak moves right for longer retention intervals.')+
 'Cepeda et al. (2008) combined gaps from 0 to 105 days with retention intervals from 7 to 350 days. The x-axis is the gap (days), the y-axis the percentage recalled, one line per retention interval. Best gap: <b>1 day</b> for a 7-day retention interval, <b>21 days</b> for 350 days. In the figure, the lines for longer retention intervals also sit lower (our reading of the figure: more is forgotten over a longer wait).'+
 SO('three looks: where is each peak, how does it shift, and why is the left side steeper than the right?')+BR('Next: what this means for cramming.')+'</p>'),
('What does this mean for cramming?',
 '<p>'+A('For a test very soon, short gaps can work best; for long-term memory, they do not.')+
 'The authors\' history example: to retain the lesson longer, space the repetitions more; if you only aim at short-term success, short intervals may be more effective (p. 53). Later they add that cramming may be a reasonable choice for students who only care about tomorrow\'s grade, because massed practice helps most at very short retention intervals (p. 57).'+
 SO('cramming is not irrational, but it trades long-term memory for a short-term score.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Memory is an inverted-U function of the gap: too short hurts more than too long, and the best gap grows with the retention interval (1 day for 7 days; 21 days for 350 days).',
 [('Inverted U?','Better up to an optimal gap, then decline; 28 days best for a 168-day test.'),('What decides?','The retention interval.'),('Fig. 2?','One curve per retention interval; peak shifts right; lines lower for longer retention.'),('Cramming?','Can work for a very short retention interval only.')],
 'read Fig. 2; predict the best gap for a given test date; explain the asymmetry.',
 'Next step: ⑥ why: the retrieval explanation.'))],
trap=('The longer the gap between study sessions, the better, whatever the test date.','Memory is an inverted-U function: beyond the optimal gap it declines, and the optimal gap depends on the retention interval.')))

# ---------- 6 ----------
STEPS3.append(dict(t='The retrieval explanation',k='Study-phase retrieval versus encoding variability',
h2='The repeat must remind you of the first time',
vq='Which theory explains the inverted U, and why does retrieval matter?',
scene='dpSprScene',cap='Our layout of the theories and evidence as reported on pp. 53–54.',
guide=['A finding appears.','<b>Decide</b> which theory it supports: study-phase retrieval or encoding variability.','The finding lands on that theory\'s side of the scale.'],
cards=[QS('Why would a gap that is too long make spacing less useful?',
 'Deficient processing predicts that more spacing is always better or levels off. It cannot explain the decline after the optimal gap, nor why the optimal gap depends on the retention interval (p. 53). Two other theories compete.',
 ['Why deficient processing is not enough','The study-phase retrieval hypothesis','The encoding variability hypothesis','Which theory the evidence favors']),
('Why is deficient processing not enough?',
 '<p>'+A('It predicts that memory improves with spacing or levels off, so it cannot explain the decline after the optimal gap or the role of the retention interval.')+
 'A function that only goes up (or up and then flat) is called <b>monotonic</b>. The inverted U is not monotonic. So deficient processing may contribute, but it is not sufficient for the full range of spacing effects (p. 53).'+
 SO('a good theory must explain both the rise and the fall of the curve.')+BR('Next: the leading explanation.')+'</p>'),
('What does the study-phase retrieval hypothesis say?',
 '<p>'+A('A repeat only helps if it reminds you of the earlier experience, and a harder but successful reminder helps more.')+
 '<b>Study-phase retrieval</b> means that, during the repeat, you retrieve the memory of the earlier occurrence. A harder retrieval that still succeeds is assumed to strengthen memory more, partly by slowing forgetting. This predicts the inverted U: longer gaps make retrieval harder (good) but also more likely to fail (bad); beyond some gap, failures outweigh the gains. Modeling links the shift of the best gap to retention interval to longer gaps slowing forgetting (pp. 53–54).'+
 SO('the best gap is the longest one at which you still recognize the material.')+BR('Next: the rival theory.')+'</p>'),
('What does the encoding variability hypothesis say, and what speaks against it?',
 '<p>'+A('It says spaced repeats are encoded in more varied contexts, giving more routes to the memory; several findings contradict it.')+
 'Glenberg\'s component-levels theory predicts the best memory when the two encodings are fully independent. Evidence against (p. 54): (1) spacing helps only items that are <b>recognized</b> when repeated; (2) repeating after long gaps in the <b>same</b> context beats a different context; (3) recall after spacing often <b>exceeds</b> the maximum possible if the encodings were independent; (4) Xue et al. (2010, a second study) found that the more <b>similar</b> the brain activity patterns across repeats, the better the later memory.'+
 SO('the evidence favors study-phase retrieval: what links the repeats matters more than what differs.')+BR('Next: a direct test.')+'</p>'),
('Is there a direct test of study-phase retrieval?',
 '<p>'+A('Yes: Modigliani (1976) found three patterns, all consistent with the hypothesis.')+
 'He varied the gap between learning words and a practice test without feedback, then measured free recall. Final recall followed an inverted U. Behind it: (1) practice-test recall fell as the gap grew (retrieval harder); (2) items not retrieved on the practice test were recalled poorly, whatever the gap; (3) items that were retrieved were recalled better the longer the gap (p. 54).'+
 SO('successful but difficult retrieval is the engine of the spacing effect.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Study-phase retrieval explains the inverted U: longer gaps make the reminder harder (better) but more likely to fail (worse); the evidence favors it over encoding variability.',
 [('Deficient processing?','Monotonic prediction; cannot explain the decline.'),('Study-phase retrieval?','Repeat must remind you; harder but successful is better.'),('Encoding variability?','Varied encodings; contradicted by recognition, same-context, ceiling and fMRI similarity findings.'),('Direct test?','Modigliani (1976): three predicted patterns.')],
 'explain the inverted U with study-phase retrieval; give evidence against encoding variability.',
 'Next step: ⑦ testing and reconsolidation.'))],
trap=('According to the evidence, spacing works because repetitions are encoded as differently as possible.','That is the encoding variability hypothesis, which several findings contradict; the evidence favors study-phase retrieval, where the repeat must remind you of the earlier occurrence.')))

# ---------- 7 ----------
STEPS3.append(dict(t='Testing and reconsolidation',k='Retrieval strengthens and reopens memories',
h2='Retrieving a memory changes it',
vq='Why does testing help, and how might reconsolidation link retrieval to the brain?',
scene='dpReconScene',cap='Our layout of the studies as reported on pp. 54–55.',
guide=['A testing or reconsolidation study appears.','<b>Predict</b> what happened to memory.','The result appears, with what it shows about retrieval.'],
cards=[QS('Is a test only a way to check what you know, or does it change what you know?',
 'If retrieval drives the spacing effect, then retrieval itself should strengthen memory. That is the testing effect. Reconsolidation then offers a possible brain mechanism.',
 ['The testing effect','What makes retrieval more effective','Reconsolidation','How it might explain spacing, with a caution']),
('What is the testing effect?',
 '<p>'+A('Practice tests usually lead to better final memory than restudying, mainly after long retention intervals.')+
 'Studies compared repeats that were restudy or practice tests without feedback. Tests usually won, especially after long retention intervals, which suggests (but does not prove) that retrieval practice slows forgetting. Without feedback, the benefit is limited to items that are successfully retrieved (p. 54); with the correct answer shown afterwards, even a failed attempt can help (p. 57).'+
 SO('a test is a learning event, not only a measurement.')+BR('Next: what makes retrieval more effective.')+'</p>'),
('What makes retrieval more effective?',
 '<p>'+A('More difficult retrieval: after a longer interval, by recall rather than recognition, and with fewer cues.')+
 'This matches study-phase retrieval: effortful retrieval strengthens memory more (p. 54). <i>Our example:</i> writing down everything you remember about a chapter a week later helps more than ticking the right option in a quiz right after reading.'+
 SO('if a self-test feels easy, it is probably too soon or too cued.')+BR('Next: reconsolidation.')+'</p>'),
('What is reconsolidation?',
 '<p>'+A('Reactivating a consolidated memory can make it labile again, so it must be re-stabilized and can be changed.')+
 'Nader et al. (2000) taught rats to fear a tone; 24 hours later, part of them heard the tone again as a reminder. A protein-synthesis blocker given right after the reminder impaired the memory; without reminder, or given hours later, it did not. In humans, Hupbach et al. (2007): people reminded of list 1 before learning list 2 later recalled more list 2 intrusions into list 1, but not when tested immediately. Strange et al. (2010): words that had just preceded a negative emotional face during reminders were recalled less often a day later. In both human studies the effect disappeared when the test came right after the reminder, which points to a process that unfolds over time (pp. 54–55).'+
 SO('remembering may not just read a memory: it can reopen it for updating. Reconsolidation resembles consolidation and uses a similar molecular cascade, but the two are considered distinct processes.')+BR('Next: how this might explain spacing.')+'</p>'),
('How might reconsolidation explain spacing, and what is the caution?',
 '<p>'+A('Retrieval during a spaced repeat may reactivate and reconsolidate the memory, strengthening its stable, relevant parts; but this is still a hypothesis.')+
 'Memories may be reconsolidated repeatedly, which may serve updating and strengthening, and reconsolidation has been proposed to underlie the testing effect. In the authors\' scenario (Toppino &amp; Gerbier, 2014), after a longer gap the shared information that allows retrieval is the more stable kind, and reconsolidation may emphasize exactly that. The caution: much more research is needed; not all studies find reconsolidation, little research is in humans, and other memory mechanisms may explain the human findings (p. 55).'+
 SO('reconsolidation is a promising bridge between psychology and neuroscience, not an established explanation.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Retrieval strengthens memory (testing effect), most when difficult; reconsolidation, reopening a memory when it is reactivated, may link retrieval and spacing to synaptic plasticity, but this needs much more research.',
 [('Testing effect?','Tests beat restudy, mainly at long retention intervals; only for retrieved items.'),('Effective retrieval?','Longer interval, recall not recognition, fewer cues.'),('Reconsolidation?','Nader et al. 2000; Hupbach et al. 2007; Strange et al. 2010.'),('Caution?','Boundary conditions, few human studies, alternative explanations.')],
 'explain the testing effect and reconsolidation; describe the Nader study; hedge the reconsolidation account.',
 'Next step: ⑧ what this means for schools and students.'))],
trap=('Reconsolidation has been shown to cause the spacing effect in humans.','It is a proposed mechanism; much more research is needed, especially in humans, and other mechanisms may explain the findings.')))

# ---------- 8 ----------
STEPS3.append(dict(t='Using it in education',k='Recommendations, exceptions and practical tips',
h2='Schedule it, test it, keep coming back',
vq='How should teachers and learners use distributed practice and testing?',
scene='dpEduScene',cap='Our cases, judged with the recommendations on pp. 55–57.',
guide=['A teacher\'s or student\'s plan appears.','<b>Judge</b> it: does it follow the evidence?','See which recommendation, trap or exception applies.'],
cards=[QS('If spacing and testing work so well, why do so few schools and students use them?',
 'The final part translates the research into advice. It is practical, but exam questions often ask about the exceptions and the traps.',
 ['Why it matters for schools, and its limits','Three recommendations and two traps','Exceptions and expanding schedules','In the classroom and for learners']),
('What are the promise and the limits for education?',
 '<p>'+A('Spacing and testing work in real classrooms and for complex learning, but applied research on how best to use them is still needed.')+
 'Spacing was discovered over 100 years ago, yet Dempster (1988) lamented that it was rarely used in education, and the authors see little change; students cram for weekly tests. Much research used simple lab materials, but the effects also appear with texts and in real classrooms (vocabulary, statistics, history facts, psychology, reading, science) and extend to inference and application, not only rote memory (pp. 55–56).'+
 SO('we know enough to use it, but not yet exactly how in each setting.')+BR('Next: the recommendations.')+'</p>'),
('What are the three recommendations and the two traps?',
 '<p>'+A('Avoid massed practice, make the gaps as long as possible, and include practice tests; beware of trusting easy learning and of never reviewing.')+
 TL([('Recommendation 1','avoid massed practice: it leads to deficient processing and poor retention'),('Recommendation 2','make intervals between practice opportunities as long as possible'),('Recommendation 3','include formal or informal practice tests: effortful retrieval'),('Trap 1','easy, fast learning is not necessarily a sign of long-term retention'),('Trap 2','perfect performance does not protect against forgetting: keep reviewing')])+
 '(p. 56)'+
 SO('if studying feels easy, check whether it is massed.')+BR('Next: the exceptions.')+'</p>'),
('What are the exceptions, and what is an expanding schedule?',
 '<p>'+A('In limited cases massing may help early with complex material, and gaps can be too long; an expanding schedule starts with short gaps that grow longer.')+
 'Gaps that are too long mean information is forgotten before the repeat, which then helps little. An <b>expanding schedule</b> secures encoding and successful retrieval with short early gaps, then bridges ever longer gaps. Their efficacy has been somewhat controversial, but recent research suggests they work when forgetting is too fast to bridge long gaps at the start. They seem especially useful when forgetting is fast (high interference), when learners are limited by age or working memory, and to reach very long intervals. Best: start with the longest gap that does not produce much forgetting; then multiply encounters over weeks, months and years. Within-day spacing seems less useful for long-term retention than between-day spacing, but better than massing (p. 56).'+
 SO('expanding schedules may help learners whose memory is limited, for example by age or working memory (p. 56); our link: like Brod, this suggests matching the method to the learner.')+BR('Next: the classroom and the learner.')+'</p>'),
('How can teachers and learners apply it?',
 '<p>'+A('Teachers: review earlier lessons, quiz before summarizing, use cumulative tests and mixed homework. Learners: plan spaced sessions and self-test after a delay.')+
 'Teachers (pp. 56–57): summarize the previous lesson at the start of the next class, ideally after a quiz; spread several review periods instead of one big review at the end; use <b>cumulative</b> quizzes and homework that includes older material, because rare tests encourage cramming. Questions help even when the answer is not found, if the correct answer follows. Varied rather than identical repetitions can also help, as long as they still let the learner recognize the earlier material (p. 55, note 2). Learners (p. 57): students prefer massing and may still believe massing works better after experiencing spacing; they test themselves too soon and overestimate what they will remember; self-tests should come after a longer delay. Computer programs that set the next review per item (longer after success, shorter after failure) can help.'+
 SO('the advice mostly changes the schedule, not the teaching method.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Avoid massing, space as long as possible, test with effortful retrieval; use expanding schedules when forgetting is fast or learners are limited; build reviews, cumulative tests and delayed self-tests into teaching and studying.',
 [('Promise and limits?','Works in classrooms and for transfer; applied research still needed.'),('Recommendations?','No massing; long gaps; practice tests.'),('Traps?','Easy is not lasting; perfect is not permanent.'),('Exceptions?','Massing may help early with complex material (limited cases); gaps too long; expanding schedules.')],
 'advise a teacher or student; recognise the traps; explain when an expanding schedule fits.',
 'Then: the verdict of the whole review, and Lock it in.'))],
trap=('Students who reach a perfect score no longer need to review the material.','Even perfect performance does not protect against forgetting: to keep it, keep reviewing at spaced moments, even once it feels fully learned.')))
