# Theme 5 · Reading 3 · Knoop-van Campen, ter Doest, Verhoeven & Segers (2022) · v2 teaching cards
STEPS3=[]

# ---------- 1 ----------
STEPS3.append(dict(t='The question',k='Who wrote it, what dyslexia and audio-support are, and the research question',
h2='Text read aloud: help or hindrance for students with dyslexia?',
vq='What is dyslexia, what is audio-support, why might it also hinder reading, and what does this study ask?',
scene='dysScene',cap='Our board on the introduction (pp. 342–344). The two sides are the authors\' reasoning: what audio-support compensates for, and what it may hinder.',
guide=['A statement about audio-support appears.','<b>Sort it:</b> is it something audio-support helps with, or something it may hinder?','The two sides fill in; then the research question appears.'],
cards=[QS('If a student with dyslexia gets the text read aloud, does she read better, or just differently?',
 'Reading 1 tested listening with young beginning readers; reading 2 gave the theory that comprehension is one skill across media. This reading takes modality to older students with dyslexia, who often get audio-support. It answers the meeting\'s question about what different modalities mean for learners with dyslexia.',
 ['Who wrote it, and what kind of study it is','What dyslexia is','What audio-support is, and why it might hinder','The research question']),
('Who wrote it, and what kind of study is this?',
 '<p>'+A('An eye-tracking experiment with Dutch eighth graders with and without dyslexia, by Knoop-van Campen, ter Doest, Verhoeven and Segers (2022).')+
 'Carolien Knoop-van Campen, D. ter Doest, Ludo Verhoeven and Eliane Segers (Radboud University Nijmegen; Segers also University of Twente) published it in <i>Annals of Dyslexia</i> (2022, volume 72, pages 341–360). Students did reading assignments on a computer, sometimes with the text also read aloud, while an <b>eye tracker</b> (a camera that records where the eyes look and for how long) recorded their eye movements. It is an <b>experiment</b>: the researchers varied audio-support on purpose.'+
 SO('a different age and a different group from reading 1: secondary school students with dyslexia, compared with classmates without it.')+BR('Next: what dyslexia is.')+'</p>'),
('What is dyslexia?',
 '<p>'+A('A phonological reading disorder in which linking letters to sounds is hampered, not caused by low intelligence or lack of education.')+
 '<b>Dyslexia</b> is a phonological-based reading disorder: the relation between <b>orthography</b> (spelling) and <b>phonology</b> (sounds) is hampered (Lyon et al., 2003). Decoding stays effortful and reading speed stays slow. In line with the Simple View of Reading (Hoover &amp; Gough, 1990), these decoding problems may seriously affect reading comprehension, because ineffective decoding takes resources needed for understanding. Students with dyslexia also tend to use fewer reading comprehension strategies (Chevalier et al., 2017); for example, they had more difficulty deriving key points from a text (Kirby et al., 2008).'+
 SO('dyslexia is a decoding problem first; comprehension can suffer as a consequence, as in reading 1\'s beginning readers.')+BR('Next: audio-support.')+'</p>'),
('What is audio-support, and why might it hinder?',
 '<p>'+A('Audio-support reads the text aloud to compensate for decoding, but it leads readers through the text from start to end, which may hinder smart strategies.')+
 '<b>Audio-support</b> means narration of the written text by software (reading software or text-to-speech), the most common tool for students with dyslexia in higher education. It can often be activated per word, sentence or paragraph, but the most common default is to read the text from beginning to end. That linear guidance may hinder more flexible strategies for <b>expository texts</b> (informational texts), such as scanning headings or searching for keywords, and might also affect reading time and comprehension. <i>Our example:</i> looking for one date in a long article, you jump straight to the right paragraph; the voice reads every paragraph in order.'+
 SO('audio removes the decoding burden, but it may also take away the reader\'s control over where to look.')+BR('Next: the research question.')+'</p>'),
('What does the study ask?',
 '<p>'+A('What is the impact of audio-support on reading comprehension strategies, reading time and reading comprehension performance in secondary school students with dyslexia, compared with typically developing peers?')+
 'Three outcomes: <b>strategy</b> (how students divide their attention over the text, from eye tracking), <b>reading time</b>, and <b>performance</b> (scores on the assignments). Two groups: students with dyslexia and <b>typically developing</b> classmates (without reading difficulties). Two conditions: text only, and text with audio.'+
 SO('one manipulation (audio or not), two groups, three outcomes. Every result in this reading fits that frame.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('An eye-tracking experiment with eighth graders with and without dyslexia asks what audio-support does to their reading strategy, reading time and comprehension.',
 [('Who and what?','Knoop-van Campen et al. (2022), Annals of Dyslexia: an eye-tracking experiment.'),('Dyslexia?','A phonological reading disorder: effortful decoding, slow reading; fewer strategies; not due to intelligence.'),('Audio-support?','Text read aloud to compensate decoding; default linear, which may hinder flexible strategies.'),('Question?','Impact of audio on strategy, time and performance, dyslexia versus typically developing.')],
 'define dyslexia; explain why audio-support could hinder strategy use; name the three outcomes.',
 'Next step: ② reading comprehension strategies: selective and intensive.'))],
trap=('Dyslexia is caused by low intelligence or poor education.','Dyslexia is a phonological-based reading disorder in which the link between spelling and sounds is hampered; it is not caused by a lack of intelligence or education (Lyon et al., 2003).')))

# ---------- 2 ----------
STEPS3.append(dict(t='Reading strategies',k='What a reading comprehension strategy is, and selective versus intensive reading',
h2='Read it all, or find the part you need?',
vq='What is a reading comprehension strategy, how does it differ from a reading skill, and when do readers use selective or intensive reading?',
scene='strScene',cap='Assignments and eye-tracking logic from Knoop-van Campen et al. (2022).',
guide=['Read the case at the top.','<b>Tap</b> the moment that fits the question.','Read why, including what the other moments show.','At the end, see how many you spotted; play again for a new order.'],
cards=[QS('Is reading a text from top to bottom always the smart way to answer a question about it?',
 'Step 1 said audio-support may hinder strategies. This step explains what those strategies are, because the study\'s main measure is which strategy students use.',
 ['Strategy versus skill','The two strategies','Which task calls for which strategy','How eye tracking can show the strategy']),
('How is a reading strategy different from a reading skill?',
 '<p>'+A('A strategy is a deliberate action to reach a reading goal; a skill is applied automatically.')+
 'The distinction is debated, but there is consensus on three points (Liu, 2010): (1) strategies are reader-oriented, skills are text-oriented; (2) strategies are <b>conscious decisions</b>, skills are used unconsciously; (3) strategies are a response to a problem. So a strategy is a deliberate action a reader carries out to reach a reading objective (Afflerbach et al., 2008). <i>Our example:</i> recognizing words is a skill; deciding to skim the headings first to find the answer is a strategy.'+
 SO('a strategy is a choice. That will matter when the authors ask whether students chose their strategy or were "dragged" by the audio.')+BR('Next: the two strategies.')+'</p>'),
('What are selective and intensive reading?',
 '<p>'+A('Selective reading looks for one specific piece of information and skips the rest; intensive reading extracts the meaning of the whole text.')+
 TL([('🎯','<b>selective reading</b>: detecting a specific subset of information within a wide array of information (Guthrie &amp; Mosenthal, 1987); used to find, say, the answer to a question without needing to understand the rest; irrelevant parts are skipped'),('📖','<b>intensive reading</b>: extracting complete meanings, up to the level of the entire text (Katalayi &amp; Sivasubramaniam, 2013); used to summarize or recall a text; the reader decides to read and use the whole text')])+
 'Which one a reader chooses depends largely on the <b>reading objective</b> (Guthrie &amp; Mosenthal, 1987).'+
 SO('neither strategy is better in general; the good reader picks the one that fits the task.')+BR('Next: which task needs which strategy.')+'</p>'),
('Which task calls for which strategy?',
 '<p>'+A('Making a summary calls for intensive reading; answering a question about one part of the text calls for selective reading.')+
 'The study used three types of assignments with expository texts: <b>summary</b> assignments (information spread over the whole text: intensive), <b>open-ended</b> questions and <b>statement</b> (true or false) questions (answer in one paragraph: selective). Regulating your strategy use matters (Andreassen et al., 2017): students who use more different strategies generally score higher on reading comprehension (Salmerón et al., 2017).'+
 SO('audio fits intensive reading well (the voice reads everything), but may clash with selective reading.')+BR('Next: how you can see a strategy.')+'</p>'),
('How can eye tracking show which strategy a reader uses?',
 '<p>'+A('By where the eyes rest: intensive reading spreads fixations over the whole text, selective reading concentrates them on one part.')+
 'Eye movements consist of <b>fixations</b> (moments the eye rests on a spot) and <b>saccades</b> (quick jumps between them), together a <b>scan path</b>: where, how long and in what order a reader looked. Eye tracking measures strategies objectively (Van Gog &amp; Jarodzka, 2013): selective reading shows most fixations on one section; intensive reading shows fixations across the whole text (following Liu, 2010). The authors note that there was no easy, transparent eye-tracking measure of strategy yet; they develop one (step 5).'+
 SO('the eyes reveal the strategy without asking the student.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('A strategy is a conscious, goal-directed reading action; selective reading targets one part, intensive reading the whole text; the task decides which fits; eye tracking can show it.',
 [('Strategy vs skill?','Strategy: reader-oriented, conscious, a response to a problem; skill: text-oriented, automatic.'),('Selective?','Find specific information, skip the rest.'),('Intensive?','Extract the meaning of the whole text (summarize, recall).'),('Which task?','Summary: intensive; open-ended and statement questions about one paragraph: selective.'),('Eye tracking?','Fixations spread (intensive) or concentrated (selective).')],
 'match a reading task to the fitting strategy; distinguish a strategy from a skill.',
 'Next step: ③ dyslexia, audio-support, and what the authors expected.'))],
trap=('Intensive reading is always the better strategy because you read everything.','The better strategy depends on the reading objective: for a question about one part of the text, selective reading is more efficient.')))

# ---------- 3 ----------
STEPS3.append(dict(t='What was known',k='Earlier findings on audio-support, and the hypotheses',
h2='Mixed evidence, and what the authors expected',
vq='What did earlier studies find about audio-support, and what did the authors predict for strategy, time and performance?',
scene='ah3Scene',cap='Earlier studies as described by Knoop-van Campen et al. (2022); the bars are illustrative.',
guide=['Read what the study did.','<b>Predict</b> the result before you see it.','The bars appear: compare them with your prediction and read why.','Bars are illustrative where the reading gives no numbers.'],
cards=[QS('Does audio-support help students with dyslexia understand texts better? Earlier studies do not agree.',
 'Step 2 explained the strategies. This step shows what was known about audio-support at different ages, and what the authors predicted for their three outcomes.',
 ['Strategy use in poor readers','Earlier findings on audio-support','What the authors predicted']),
('How do poor readers use strategies?',
 '<p>'+A('Poor readers use fewer reading comprehension strategies and have trouble choosing the most efficient one for a reading goal.')+
 'Reading strategy research in students with dyslexia is scarce, especially for longer texts, but related research shows that poor readers use fewer strategies (Haberlandt et al., 1989; Hawelka et al., 2015) and have problems choosing the most efficient strategy for the reading objective (e.g., Lau &amp; Chan, 2003). Eye-movement studies show that decoding itself looks different in students with dyslexia.'+
 SO('there is a gap: how students with dyslexia use strategies when reading whole texts, with and without audio.')+BR('Next: what earlier studies found about audio-support.')+'</p>'),
('What did earlier studies find about audio-support?',
 '<p>'+A('Mixed results: a meta-analysis found potential to improve comprehension, but primary school children with dyslexia got no extra benefit, and university students even comprehended less.')+
 TL([('Meta-analysis','Wood et al. (2018): text-to-speech has the potential to improve comprehension in students with decoding difficulties'),('Primary school','children with dyslexia: no additional benefit on comprehension (Knoop-van Campen et al., 2018; 2019)'),('University','students with and without dyslexia: audio led to different reading behaviour (more focus on the illustration, less on the text) and <b>lower</b> comprehension (Knoop-van Campen et al., 2020)')])+
 'For secondary school students, the effect was unclear. Narration may also cost more time than silent reading.'+
 SO('audio is not simply good: its effect may depend on age and reading skill. This study fills the secondary school gap.')+BR('Next: the predictions.')+'</p>'),
('What did the authors predict?',
 '<p>'+A('Audio would not affect intensive reading, but would hinder selective reading, slow reading down and lower performance, especially in typically developing students.')+
 TL([('Strategy','no effect in summary assignments (intensive); a negative effect on selective reading in open-ended and statement assignments, especially in typically developing students, who were expected to read more selectively'),('Time','longer reading time with audio, mainly in open-ended and statement assignments, especially in typically developing students (faster readers)'),('Performance','lower comprehension with audio, especially in open-ended and statement assignments and in typically developing students')])+
 SO('the predicted pattern was an interaction: audio would hurt most where selective reading pays off and for the faster readers. Watch whether it appears.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Poor readers use fewer and less fitting strategies; earlier audio studies were mixed (potential benefit, no benefit, or lower comprehension); the authors predicted that audio hinders selective reading, adds time and lowers performance, most for typically developing students.',
 [('Poor readers?','Fewer strategies; trouble picking the efficient one.'),('Earlier audio findings?','Meta-analysis: potential benefit; primary school: no extra benefit; university: different behaviour and lower comprehension.'),('Predictions?','Strategy: selective hindered; time: longer; performance: lower; especially in typically developing students and selective tasks.')],
 'name the earlier finding for a given age group; state the predicted effect of audio on each outcome.',
 'Next step: ④ how the study was done.'))],
trap=('Earlier research consistently showed that audio-support improves comprehension for students with dyslexia.','The evidence was mixed: a meta-analysis found potential to improve comprehension, but primary school children showed no extra benefit and university students even comprehended less with audio.')))

# ---------- 4 ----------
STEPS3.append(dict(t='How they tested it',k='Participants, design and materials (Table 1)',
h2='Six texts, two blocks, every student with and without audio',
vq='Who took part, how was the experiment designed, and what were the assignments (Table 1)?',
scene='m3Scene',cap='Table 1 (p. 347) and the design (pp. 345–348) redrawn by us. The texts and their answer locations are the authors\'.',
guide=['A part of the design appears.','<b>Decide</b>: which strategy does this assignment call for, or which design feature is this?','Table 1 and the design board fill in.'],
cards=[QS('How do you test what audio does to reading, fairly, with only a few dozen students?',
 'Step 3 gave the predictions. This step shows the participants, the within-subject design and the six assignments, so the results in steps 6 and 7 can be read.',
 ['Who took part','The groups compared on reading skill','The design','The assignments (Table 1)','How the audio worked']),
('Who took part?',
 '<p>'+A('35 eighth graders from six Dutch schools: 18 with dyslexia and 17 typically developing classmates.')+
 '43 students started (21 with dyslexia, 22 typically developing); seven were excluded because the eye tracker recorded too little (<b>tracking ratio</b>, the share of time eye movements were measured, below 70%), and one for a computer malfunction. Mean age 13.2. All students with dyslexia had an official diagnosis by a certified child psychologist (Protocol Dyslexia Diagnosis and Treatment). Only monolingual children took part; the control group came from the same classrooms, matched where possible on gender.'+
 SO('a small sample: keep that in mind when you read "no difference".')+BR('Next: how the groups compared on reading skill.')+'</p>'),
('How did the two groups compare on reading skill?',
 '<p>'+A('As expected, the students with dyslexia read words and pseudowords much less fluently, but had similar Dutch grades.')+
 'Word reading fluency (EMT, one-minute test): 64.33 for dyslexia versus 85.59 for controls; pseudoword reading (Klepel; <b>pseudowords</b> are pronounceable non-words, which test pure decoding): 63.00 versus 87.12; both differences significant and large (d = 1.77 and 1.62). Age did not differ, nor did their Dutch grade at the end of seventh grade (6.4 versus 6.8 out of 10).'+
 SO('the groups differ in decoding, as a dyslexia diagnosis predicts, not in age or school achievement in Dutch.')+BR('Next: the design.')+'</p>'),
('What was the design?',
 '<p>'+A('Within-subject: every student did all six assignments, three with audio and three without, in a randomized order.')+
 'Every student did one block of three assignments with audio and one block without: each block had a summary, an open-ended and a statement assignment. Which block had audio, the order of the blocks, and the order of assignment types within a block were randomized (a randomized block design with 24 possible orders). Each block began with a practice assignment. So the three factors were <b>condition</b> (text versus text-audio, within subjects), <b>assignment type</b> (summary, open-ended, statement, within subjects) and <b>group</b> (dyslexia versus typically developing, between subjects).'+
 SO('each student is compared with herself, with and without audio, which helps with a small sample.')+BR('Next: the assignments.')+'</p>'),
('What were the assignments?',
 '<p>'+A('Six expository texts of about 350 words, two each for summary, open-ended and statement assignments.')+
 '<b>Table 1</b>:'+
 TL([('Summary','"Power of bamboo", "100% slave free chocolate": fill in the 13 missing words in a summary (scored out of 14 and 13); answer spread over the whole text: <b>intensive</b>'),('Open-ended','"Trucks without driver", "What can you do against climate change?": list the arguments from the text, for example the advantages of self-steering trucks; answer in one paragraph: <b>selective</b>'),('Statement','"Could it be a bit less?", "Delft Hyperloop": say whether a statement is true or false; answer in one paragraph: <b>selective</b>')])+
 'Each assignment had three slides: the question, then the text, then the question again with the answer box; students could not go back. Each text had three paragraphs and an image. Scores were converted to 0 to 1. The assignments were chosen from 17 tried in a pilot study with 52 students, keeping those of medium difficulty.'+
 SO('the task type, not the student, sets which strategy is appropriate.')+BR('Next: how the audio worked.')+'</p>'),
('How did the audio work?',
 '<p>'+A('A professional voice read the text aloud as soon as it appeared; students could control it, but hardly did.')+
 'In the audio condition, a female voice-over started reading when the text slide appeared. Students could pause, repeat, skip or choose where it should continue, but more than 72% did not control the audio at all, and those who did used it less than once per text on average.'+
 SO('in practice, the audio led almost everyone linearly through the text, exactly the risk named in step 1.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('35 eighth graders (18 with dyslexia, 17 typically developing) each did six expository assignments, half with audio, in a randomized within-subject design; summaries called for intensive reading, open-ended and statement questions for selective reading.',
 [('Participants?','35 of 43 eighth graders; 18 dyslexia, 17 controls; exclusions for low tracking ratio.'),('Groups?','Dyslexia much less fluent in word and pseudoword reading; same age and Dutch grade.'),('Design?','Within-subject: condition and assignment type; group between subjects; 24 randomized orders.'),('Table 1?','Summary (whole text, intensive); open-ended and statement (one paragraph, selective).'),('Audio?','Voice-over from the start; over 72% never controlled it.')],
 'name the within- and between-subject factors; say which strategy each assignment type calls for.',
 'Next step: ⑤ measuring strategy with eye tracking: the disparity score.'))],
trap=('Students with dyslexia did the assignments with audio and the controls without.','Both groups did all six assignments, three with and three without audio (within-subject); group was the between-subjects factor.')))

# ---------- 5 ----------
STEPS3.append(dict(t='Measuring strategy',k='Eye tracking, areas of interest and the disparity score (Figures 1 and 2)',
h2='Turning eye movements into a strategy: the disparity score',
vq='How did the authors turn eye movements into a measure of strategy, and where did they draw the line between intensive and selective reading?',
scene='dispScene',cap='Attention splits from the authors\' explanation of the disparity score (Knoop-van Campen et al., 2022).',
guide=['Read the situation and the question.','<b>Tap</b> the graph that matches.','Read why the other graphs do not fit.','Check the note under the graphs: real values or illustrative.'],
cards=[QS('How can you tell, from where the eyes looked, whether a student read the whole text or hunted for one part?',
 'Step 2 said eye tracking can show strategy. This step shows exactly how the authors measured it, because the main strategy result depends on this score.',
 ['Areas of interest','Weighted fixation duration','The disparity score','The cut-off from expert readers','Checking the measure']),
('What are areas of interest?',
 '<p>'+A('The parts of the screen the analysis tracks: the three paragraphs and the image.')+
 'Each text was split into four <b>areas of interest (AOIs)</b>: paragraph 1 (top left), paragraph 2 (bottom left), paragraph 3 (bottom right) and the image (top right) (Figure 1). The SMI RED500 eye tracker recorded the <b>fixations</b> in each area.'+
 SO('the question becomes: how was the reader\'s attention shared over the three paragraphs?')+BR('Next: weighted fixation duration.')+'</p>'),
('What is a weighted fixation duration?',
 '<p>'+A('The share of reading attention a paragraph received, corrected for how many words it has.')+
 'For each paragraph, the fixation time per word was calculated (so a longer paragraph does not count more just for being long), then expressed as a percentage of the total over the three paragraphs. 0% means the paragraph was not looked at; 100% means only that paragraph was looked at.'+
 SO('three percentages that add up to 100: the attention profile of one reader on one text.')+BR('Next: the disparity score.')+'</p>'),
('What is the disparity score?',
 '<p>'+A('The standard deviation of the three percentages: 0 means attention spread evenly, 57 means all attention on one paragraph.')+
 'The <b>disparity score</b> is the <b>standard deviation</b> (how much values differ from their average) of the three weighted fixation durations. Equal attention (33%, 33%, 33%) gives 0; all attention on one paragraph (0%, 0%, 100%) gives 57. A low score means attention was divided over the whole text (intensive); a high score means it was focused on one part (selective).'+
 SO('one number per reader per text: low is reading it all, high is zooming in.')+BR('Next: where the line was drawn.')+'</p>'),
('Where is the line between intensive and selective?',
 '<p>'+A('At a disparity score of 14, based on how expert adult readers read.')+
 'Nine adult expert readers (fluent readers without dyslexia) did all six assignments without audio. On the summary assignments their disparity averaged 8.20, with a maximum of 13.88; on the selective assignments it averaged 26.65. So the authors set the border at <b>14</b>: 14 and below counts as intensive reading, above 14 as selective. A score of 14 can mean, for example, 48%, 31% and 21%. <b>Figure 2</b> shows one example gaze display of each strategy.'+
 SO('the cut-off comes from how skilled adults actually read, which gives the number a meaning.')+BR('Next: was the measure checked?')+'</p>'),
('Was the measure checked?',
 '<p>'+A('Yes: hand coding of the students\' gaze displays agreed well with the cut-off of 14.')+
 'Two coders (the second author and a Dutch teacher) classified the students\' gaze displays by hand. They agreed on 93% (kappa = 0.809; <b>kappa</b> is agreement corrected for chance), and their coding matched the cut-off of 14 well (kappa = 0.746).'+
 SO('the number and human judgement tell the same story, so the disparity score can be trusted as a strategy measure.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Attention over three paragraphs (AOIs) is expressed as weighted percentages; their standard deviation, the disparity score (0–57), shows strategy; 14 and below is intensive, above 14 selective, based on expert readers and checked by hand coding.',
 [('AOIs?','Three paragraphs and an image (Figure 1).'),('Weighted fixation?','Fixation time per word per paragraph, as a percentage.'),('Disparity?','SD of the three percentages: 0 = even, 57 = one paragraph.'),('Cut-off?','14, from expert readers (summary maximum 13.88).'),('Check?','Hand coding: 93% agreement; kappa 0.746 with the cut-off.')],
 'interpret a disparity score; say which strategy a score of 8 or 30 shows; explain where the cut-off came from.',
 'Next step: ⑥ what audio did to strategy and time (Table 3, Figure 3).'))],
trap=('A high disparity score means the student read the whole text carefully.','A high disparity score means attention was focused on one part of the text (selective reading); a low score means attention was spread over the whole text (intensive reading).')))

# ---------- 6 ----------
STEPS3.append(dict(t='Strategy and time',k='Results for strategy and reading time (Table 3, Figure 3)',
h2='With audio, students read more of the text, and took longer',
vq='What did audio-support do to students\' reading strategy and reading time, and did students with dyslexia differ?',
scene='res3Scene',cap='Means as reported in Table 3 (Knoop-van Campen et al., 2022).',
guide=['Read what the study did.','<b>Predict</b> the result before you see it.','The bars appear: compare them with your prediction and read why.','Bars are illustrative where the reading gives no numbers.'],
cards=[QS('Did audio change how students read, how long they read, and did it differ for students with dyslexia?',
 'Step 5 built the strategy measure. This step reads the first two outcomes in Table 3 and Figure 3, using a repeated measures analysis (GLM) with condition and assignment type within subjects and group between subjects.',
 ['Did students fit strategy to task?','What audio did to strategy','What audio did to reading time','Did dyslexia make a difference?']),
('Did students fit their strategy to the task?',
 '<p>'+A('Mostly yes: mainly intensive reading for summaries, mainly selective reading for the open-ended and statement questions.')+
 'There was a main effect of assignment type on the disparity score (F(1.71, 56.40) = 7.93, p = .002). Averaged over both groups, disparity was lowest for summaries (11.97 without audio) and higher for open-ended (22.59) and statement questions (20.16), as expected. The authors add that many students did not use the most efficient strategy, even without audio.'+
 SO('the measure behaves as it should: the task changes the strategy.')+BR('Next: what audio did to strategy.')+'</p>'),
('What did audio do to strategy?',
 '<p>'+A('In open-ended assignments, students spread their attention more over the whole text with audio instead of focusing on the relevant part.')+
 'There was a main effect of condition (p = .035) and a significant <b>interaction</b> between condition and assignment type (p = .024). Follow-up tests: for <b>open-ended</b> assignments, disparity was lower with audio (14.70) than without (22.59), p = .006, a shift towards intensive reading; for summary and statement assignments, there was no significant difference. Because the answer to an open-ended question sits in one paragraph, this means less efficient reading.'+
 SO('the prediction held only partly: audio hindered selective reading in open-ended assignments, not in statement assignments.')+BR('Next: reading time.')+'</p>'),
('What did audio do to reading time?',
 '<p>'+A('Students took longer with audio, students with and without dyslexia alike.')+
 'Main effects: <b>condition</b> (p &lt; .001; partial eta squared 0.445): longer reading with audio, for example 2.84 minutes with audio versus 1.96 without on open-ended assignments; <b>assignment type</b> (p &lt; .001): longer for summary and open-ended than for statement assignments; <b>group</b> (p = .003): students with dyslexia read longer. There were <b>no interactions</b>: audio added time equally in both groups. The authors describe the increase as visible on most tasks.'+
 SO('audio slowed everyone down, even students with dyslexia, which tells you something about the speed of the voice compared with their own reading.')+BR('Next: did dyslexia make a difference?')+'</p>'),
('Did dyslexia make a difference?',
 '<p>'+A('No significant difference for strategy: students with and without dyslexia did not differ in strategy or in how audio affected them; they only read more slowly.')+
 'Contrary to the hypotheses, there was no main effect of group on strategy (p = .109), and no difference in how audio affected the two groups. The authors suggest that at the level of overall strategies, students with dyslexia show the same strategic reading behaviour. With only 18 and 17 students, a small group difference could have been missed (our note; descriptively, Table 3 shows sizeable gaps). Time pressure was low; under real time pressure, a faster selective strategy might pay off more.'+
 SO('the predicted extra harm for typically developing students did not appear: audio changed strategy and time for everyone.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Students fit strategy to task; with audio they read open-ended texts more intensively (22.59 to 14.70) and took longer on the assignments; students with dyslexia read longer, with no significant difference in strategy or in the effect of audio.',
 [('Strategy fits task?','Yes: summary low disparity, open-ended and statement higher.'),('Audio and strategy?','Open-ended: more intensive with audio (p = .006); summary and statement: no difference.'),('Audio and time?','Longer with audio (p &lt; .001); no interaction with group.'),('Dyslexia?','Longer reading times; same strategies; same effect of audio.')],
 'read Table 3 to say where audio changed strategy; explain why lower disparity with audio means less efficient reading in an open-ended task.',
 'Next step: ⑦ comprehension, and why audio did not change it.'))],
trap=('Audio-support changed the strategy of students with dyslexia but not of typically developing students.','There was no group difference: audio shifted open-ended reading towards intensive reading, and lengthened reading time, in both groups alike.')))

# ---------- 7 ----------
STEPS3.append(dict(t='Comprehension',k='Results for comprehension, and how the authors explain all three outcomes',
h2='Same scores with or without audio: why?',
vq='Did audio-support change comprehension, and how do the authors explain the strategy, time and performance results?',
scene='exp3Scene',cap='Statements built on Knoop-van Campen et al. (2022), plus statements that are not in the article.',
guide=['Read the statement in the box.','<b>Tap</b> what kind of statement it is.','Read why, then judge the next one.','At the end, see how many you judged right.'],
cards=[QS('If audio changed how and how long students read, why did it not change how well they understood?',
 'Step 6 showed changes in strategy and time. This step gives the third outcome, comprehension, and the authors\' explanations, including cognitive load, which links back to reading 1.',
 ['What happened to comprehension','Pulled through the text, or a conscious choice?','Why audio slowed everyone down','Why comprehension did not change']),
('What happened to comprehension?',
 '<p>'+A('No significant effect: audio did not change comprehension in any assignment, and the two groups did not differ significantly.')+
 'Performance (0 to 1) showed only a main effect of <b>assignment type</b> (p &lt; .001): higher for summaries (about 0.90) and statements (about 0.90) than for open-ended assignments (about 0.55 without audio). No effect of condition (p = .353) or group (p = .193), and no interactions. The performance analyses in Table 3 include 32 students (16 per group); the paper does not say why. So, contrary to the predictions, audio did not lower performance, and students with dyslexia did not comprehend less.'+
 SO('audio changed the process (strategy, time) but not the product (comprehension).')+BR('Next: did students choose their strategy?')+'</p>'),
('Did students choose intensive reading, or were they pulled along?',
 '<p>'+A('The authors suggest students may have been pulled along through the whole text by the audio, since breaking away from the voice takes a conscious choice.')+
 'Reading selectively with audio means interrupting the narration, a conscious act; following the voice can be automatic, especially for students with reading problems. Students could control the audio but hardly did. The shift appeared only in open-ended and not in statement questions, possibly because producing an open answer takes more mental effort than checking true or false (Gwizdka, 2008). This fits a Danish study of six students with dyslexia whose reading process changed with literacy technology (Svendsen, 2016).'+
 SO('the audio may take over the steering wheel unless the student actively takes it back.')+BR('Next: why audio slowed everyone.')+'</p>'),
('Why did audio slow everyone down?',
 '<p>'+A('The authors infer that the voice was probably slower than the students\' own reading, even for the students with dyslexia.')+
 'The finding matches university students (Knoop-van Campen et al., 2020) but contrasts with primary school children, who became faster with audio (Knoop-van Campen et al., 2019). Audio benefits weak readers most (Dunsworth &amp; Atkinson, 2007, cited by the authors); for relatively good readers the audio may be too slow, causing a mismatch between the voice\'s pace and their own. The authors place the <b>tipping point</b>, where reading becomes faster than speaking and audio stops helping efficiency, roughly between ages 11 and 13.'+
 SO('whether audio helps depends on development: what speeds up a young reader slows down an older one.')+BR('Next: why comprehension did not change.')+'</p>'),
('Why did comprehension not change?',
 '<p>'+A('Two forces may cancel out: hearing and seeing the same text adds load, but audio removes the effort of decoding; and the tasks were easy.')+
 '<b>Cognitive Load Theory</b> (Paas et al., 2003) says that presenting identical written and spoken text at the same time burdens working memory (a <b>redundancy</b> effect, our term), which could lower comprehension. But for students with dyslexia, audio may also <b>reduce</b> load, because decoding becomes effortless (Gerbier et al., 2018). Other reasons: these older students may compensate for comprehension problems (Bråten et al., 2010), and some tasks were easy: filling in words from a list is easier than writing a summary, giving <b>ceiling effects</b> (scores near the maximum, leaving no room to show differences).'+
 SO('no difference does not prove audio is neutral: the effects may cancel, and easy tasks may hide them.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Audio did not change comprehension; students may have been possibly dragged through the text (strategy); audio probably slower than the students\' own reading (time; tipping point about age 11–13, inferred across studies); comprehension may be unchanged because extra load and reduced decoding effort cancel, and tasks were easy.',
 [('Comprehension?','Only assignment type mattered; no effect of audio or group.'),('Dragged along?','Breaking away from the voice needs a conscious choice; students hardly controlled the audio.'),('Slower?','The voice was slower than students\' reading; primary school children got faster with audio, older students slower.'),('Why no effect?','Cognitive load: extra burden versus effortless decoding; compensation; easy tasks, ceiling effects.')],
 'explain why audio can slow a good reader; give two reasons why comprehension did not change.',
 'Next step: ⑧ limitations, implications and the conclusion.'))],
trap=('Because comprehension did not change, audio-support had no effect at all.','Audio changed reading strategy (in open-ended tasks) and lengthened reading time; only comprehension performance was unaffected.')))

# ---------- 8 ----------
STEPS3.append(dict(t='What it concludes',k='Limitations, practical implications and the conclusion',
h2='Keep the audio, but teach students to steer it',
vq='What are the limitations, what should teachers do with audio-support, and what do the authors conclude?',
scene='imp3Scene',cap='Advice from Knoop-van Campen et al. (2022); the decisions are our examples. The meters show our illustration of the reading\'s ideas, not data.',
guide=['Read the situation at the top.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.'],
cards=[QS('Should students with dyslexia keep using audio-support, and if so, how?',
 'This step closes the reading and turns it into practical advice, the meeting\'s objective of support plans for learners\' comprehension.',
 ['The limitations','What audio-support still offers','What teachers and students should do','The conclusion']),
('What are the limitations?',
 '<p>'+A('Small groups, ceiling effects on easy tasks, no way to tell from the eyes whether a strategy was chosen, and a global strategy measure.')+
 TL([('Size','relatively small groups (partly offset by matching and a within-subject design)'),('Ceiling','high scores on summary and statement assignments; harder tasks may show effects'),('Conscious?','eye tracking cannot show whether intensive reading was a choice or just skill; retrospective think-aloud interviews could'),('Global','only two overall strategies; the classification could be refined'),('Individuals','large variation in disparity; individual differences such as strategy knowledge, motivation, vocabulary and background knowledge deserve a larger study')])+
 SO('the null effect on comprehension may partly reflect easy tasks and small groups (our note).')+BR('Next: what audio still offers.')+'</p>'),
('Should audio-support be dropped?',
 '<p>'+A('No: it can still compensate for decoding problems and may raise engagement, confidence and motivation.')+
 'In students with dyslexia, audio-support may increase engagement and involvement, confidence, and reading stamina and motivation (studies cited by the authors). The drawbacks found here are about time and strategy in open-ended questions. The authors stress that this is no reason to discourage audio-support (p. 357), as it can still compensate for decoding problems.'+
 SO('the advice is not "less audio" but "smarter audio".')+BR('Next: what teachers and students should do.')+'</p>'),
('What should teachers and students do?',
 '<p>'+A('Make students aware of how audio changes their reading, and teach strategies explicitly.')+
 'Raise students\' awareness of, and actively support them in, the impact audio-support has on their reading behaviour (Svendsen, 2016): students who see that audio makes them read less efficiently may learn to use it more actively, for example pausing or jumping to the right paragraph (our example). More generally, many students did not use the most efficient strategy even without audio, so <b>metacognitive instruction</b> about how, why and when to use strategies (Afflerbach et al., 2008), with explicit instruction, modeling and scaffolding (Okkinga et al., 2018), could help. <i>Our example:</i> before an open-ended question, a teacher shows how to read the question first, jump to the paragraph with the answer, and use the audio only there.'+
 SO('compare reading 2: support works through scaffolding the process, not just through a change of medium.')+BR('Next: the conclusion.')+'</p>'),
('What do the authors conclude?',
 '<p>'+A('Audio-support pushed students towards intensive reading in open-ended assignments and increased reading time, with similar performance: it affects strategy and time in all students.')+
 'In the authors\' words: audio-support "impacts reading strategy and reading time in all students" (p. 357), with and without dyslexia, while performance scores were similar.'+
 SO('changing the modality changed the reading process, not the result; and it did so in the same way for students with and without dyslexia.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Audio-support shifts open-ended reading to less efficient intensive reading and adds time for all students, without changing comprehension; keep it, but make students aware and teach strategies explicitly.',
 [('Limitations?','Small groups, ceiling effects, conscious choice unknown, global measure, individual differences.'),('Keep audio?','Yes: compensates decoding; may raise engagement, confidence, motivation.'),('What to do?','Raise awareness; metacognitive, explicit strategy instruction with modeling and scaffolding.'),('Conclusion?','Audio affects strategy and time in all students; performance similar.')],
 'choose the practical implication that follows; name a limitation that could explain the null effect on performance.',
 'Then: the verdict of the whole article, and Lock it in.'))],
trap=('The study recommends stopping audio-support for secondary school students with dyslexia.','It recommends keeping audio-support, which compensates for decoding, while raising students\' awareness of its effect and teaching them to use it actively.')))
