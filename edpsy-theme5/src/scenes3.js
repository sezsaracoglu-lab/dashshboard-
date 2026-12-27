/* ================= THEME 5 · READING 3 · AUDIO-SUPPORT AND DYSLEXIA (Knoop-van Campen et al., 2022) ================= */

/* ---------- step 1 · dyslexia and audio-support ---------- */
(function(){
const R=[
 {k:'a',ic:'🔤',lab:'effortful decoding',c:['Reading each word aloud costs Noor a lot of effort.'],pick:'help',cue:'Tap: does audio-support help with this, or may it hinder?',say:`<b>Helps:</b> audio compensates for inaccurate and slow decoding, the core of dyslexia.`},
 {k:'b',ic:'🔍',lab:'jumping to the right paragraph',c:['Looking for one fact, Noor wants to skip straight to the','paragraph with the answer.'],pick:'hind',cue:'Tap: does audio-support help with this, or may it hinder?',say:`<b>May hinder:</b> audio guides readers linearly, from beginning to end, which may hinder flexible strategies such as scanning headings or searching keywords.`},
 {k:'c',ic:'🐢',lab:'inaccurate, non-fluent decoding',c:['Noor often misreads words and decodes without fluency.'],pick:'help',cue:'Tap: does audio-support help with this, or may it hinder?',say:`<b>Helps:</b> audio compensates for a lack of accurate and fluent decoding. (Whether it saves time is a question this study tests.)`},
 {k:'d',ic:'🗂️',lab:'scanning headings first',c:['Before reading, Noor wants to scan the headings to see','where the answer could be.'],pick:'hind',cue:'Tap: does audio-support help with this, or may it hinder?',say:`<b>May hinder:</b> the voice starts at the top and reads on, which works against scanning.`},
 {k:'e',ic:'🧠',c:['What is dyslexia, according to the article?'],q:'Choose the best description.',o:[['A phonological reading disorder:','linking spelling to sounds is hampered'],['A general comprehension','problem with all language'],['A visual problem with seeing','letters clearly']],say:`<b>Dyslexia</b> is a phonological-based reading disorder in which the relation between orthography (spelling) and phonology (sounds) is hampered, not caused by a lack of intelligence or education (Lyon et al., 2003).`}];
SEQ('dysScene','dysOut',{title:'What audio-support can do',hook:'Hook: it reads for you, and it decides the order',unit:'Card',
 draw(S){let s=BIN2(S,R,['help','hind'],['✅ Audio compensates','⚠️ Audio may hinder'],['accurate, fluent decoding','flexible strategies'],['#2f8a57','#c0392b'],['#e2f1e6','#fbecea'],56,130);
  s+=PIL(14,198,612,DONE(S,'e')?'🧠 Dyslexia: phonological reading disorder; decoding stays effortful and slow':'dyslexia: ?',DONE(S,'e')?'#6d5a9e':'#b0b6bf',DONE(S,'e')?'#efeaf7':'#fff');
  s+=`<text x="320" y="248" ${mid} class="t-s">Introduction, pp. 342–344</text>`;return s},
 rounds:R,end:['Audio takes over decoding, but leads every reader linearly through the','text: does that change strategy, time and comprehension?'],
 endOut:`<b>🏁 The research question:</b> what is the impact of audio-support on reading comprehension strategies, reading time and comprehension in secondary school students with dyslexia, compared with typically developing peers?`,extras:[]});
})();

/* ---------- step 2 · selective vs intensive ---------- */
SPOT('strScene',{title:'Selective or intensive? Spot the right moment',hook:'Hook: fit the strategy to the task',
 R:[{ic:'🚚',c:['Students get four reading assignments on short texts.','(based on the study\'s tasks)'],q:'Which assignment calls for INTENSIVE reading?',concept:'Intensive reading.',parts:[
   [['List the advantages named in the','text (all in paragraph 2).'],0,['Selective: the answer sits in one paragraph.']],
   [['Fill in 13 missing words of a summary','of the whole text.'],1,['Intensive: the information is spread over the whole text.']],
   [['True or false about one fact','in one paragraph.'],0,['Selective.']],
   [['Find one fact in one paragraph','(our example).'],0,['Selective.']]]},
 {ic:'👁',c:['An eye tracker records a student\'s reading. (our example)'],q:'Which recording shows SELECTIVE reading?',concept:'Reading it from the eyes.',parts:[
   [['Fixations spread evenly over all','paragraphs.'],0,['Intensive reading.']],
   [['Fixations bunched on one','paragraph.'],1,['Fixations concentrated on one section show selective reading.']],
   [['The student recognises each word','at once.'],0,['That is a skill (automatic), not a strategy.']],
   [['The voice-over plays from start','to end.'],0,['Audio guides reading linearly.']]]}],
 end:['Selective: find specific information, skip the rest. Intensive: the whole text.','A strategy is conscious and reader-oriented; a skill is automatic.']});


/* ---------- step 3 · earlier findings and hypotheses ---------- */
PRED('ah3Scene',{title:'Predict what earlier studies found',hook:'Hook: audio helps decoding, but may slow the eyes',role:'Knoop-van Campen et al., 2022',
 R:[{c:['Wood et al. (2018): a meta-analysis of text-to-speech for students with decoding','difficulties.'],q:'What did it find?',concept:'Potential.',
  o:[['Audio has the potential to improve comprehension',1],['Audio harms comprehension',0],['Audio has no effect at all',0]],
  bars:[['Effect on comprehension',65,'#2f8a57','potential to improve']],barNote:'Illustrative bar.',
  say:['Audio-support has the potential to improve comprehension in students with decoding','difficulties.']},
 {c:['Knoop-van Campen et al. (2018; 2019): primary school children with dyslexia read','with and without audio.'],q:'What did audio add to comprehension?',concept:'Primary school.',
  o:[['No additional benefit',1],['A large benefit',0],['Lower comprehension',0]],
  bars:[['Without audio',55,'#c9cfd9',''],['With audio',55,'#a8854a','no additional benefit']],barNote:'Illustrative bars.',
  say:['No additional benefit on comprehension in primary school children with dyslexia.']},
 {c:['Knoop-van Campen et al. (2020): university students with and without dyslexia.'],q:'What happened with audio?',concept:'University students.',
  o:[['Different reading behaviour and lower comprehension',1],['Faster reading and higher comprehension',0],['No change at all',0]],
  bars:[['Without audio',65,'#c9cfd9',''],['With audio',50,'#c0392b','lower']],barNote:'Illustrative bars.',
  say:['With audio they looked more at the illustration, less at the text, and comprehended less.','So the authors expected audio to hinder selective reading, especially in typical readers.']}],
 end:['Audio can help decoding, but may change how the eyes move.','Prediction: audio hinders selective reading and adds time.']});


/* ---------- step 4 · method ---------- */
(function(){
const T=[['1','Power of bamboo','summary','whole text','intensive'],['2','100% slave free chocolate','summary','whole text','intensive'],['3','Trucks without driver','open-ended','2nd paragraph','selective'],['4','Climate change','open-ended','3rd paragraph','selective'],['5','Could it be a bit less?','statement','2nd paragraph','selective'],['6','Delft Hyperloop','statement','3rd paragraph','selective']];
const R=[
 {k:'p',ic:'👥',c:['43 students started; who was analysed?'],q:'Choose.',o:[['35: 18 with dyslexia, 17 without'],['43: 21 with dyslexia, 22 without'],['21: only the students with dyslexia']],say:`<b>35</b>: seven were excluded for a tracking ratio below 70% and one for a computer malfunction.`},
 {k:'f',ic:'🔤',c:['Word reading fluency: 64.33 (dyslexia) versus 85.59 (controls);','Dutch grade: 6.4 versus 6.8 (p &gt; .05).'],q:'What does this tell you?',o:[['The groups differ in decoding,','not in school achievement in Dutch'],['The groups differ in','both'],['The groups do not differ','in decoding']],say:`As expected for dyslexia, word and pseudoword reading fluency were much lower (d = 1.77 and 1.62), while age and Dutch grade did not differ.`},
 {k:'w',ic:'🔁',c:['Every student did three assignments with audio and three','without, in a randomized order.'],q:'What kind of design is this?',o:[['Within-subject (condition)'],['Between-subject (condition)'],['Correlational survey']],say:`<b>Within-subject</b> for condition and assignment type; group (dyslexia or not) was between subjects; 24 randomized orders.`},
 {k:'t3',ic:'❓',c:['Text 3, "Trucks without driver": list the advantages named in','the text. The answer is in paragraph 2.'],q:'Which strategy fits?',o:[['Selective'],['Intensive'],['Either, it makes no difference']],say:`<b>Selective</b>: the answer sits in one paragraph (Table 1).`},
 {k:'au',ic:'🔊',c:['Students could pause, skip or repeat the voice-over.'],q:'What did most of them do?',o:[['Over 72% never controlled it'],['Most skipped to the answer'],['Most paused it often']],say:`More than <b>72%</b> did not control the audio at all; those who did, used it less than once per text on average.`}];
SEQ('m3Scene','m3Out',{title:'Table 1 and the design',hook:'Hook: everyone reads with and without the voice',unit:'Card',
 draw(S){let s='';['text','assignment','answer in','strategy'].forEach((h,j)=>{s+=`<text x="${[100,330,440,560][j]}" y="64" ${mid} font-size="10.5" font-weight="700" fill="#6b7280">${h}</text>`});
  T.forEach((r,i)=>{const on=i<2?DONE(S,'w'):i<4?DONE(S,'t3'):DONE(S,'au'),y=72+i*24;s+=BX(14,y,612,21,'#fff',on?'#c9cfd9':'#e8e1d3',1,6)+`<text x="26" y="${y+15}" font-size="10.5" fill="#2f3542">${r[0]} · ${r[1]}</text><text x="330" y="${y+15}" ${mid} font-size="10.5" fill="#2f3542">${r[2]}</text><text x="440" y="${y+15}" ${mid} font-size="10.5" fill="#2f3542">${on?r[3]:'?'}</text><text x="560" y="${y+15}" ${mid} font-size="10.5" font-weight="700" fill="${on?(r[4]==='intensive'?'#34466b':'#a8854a'):'#9aa3ad'}">${on?r[4]:'?'}</text>`});
  s+=PIL(14,222,300,DONE(S,'p')?'👥 18 dyslexia + 17 controls, grade 8':'participants: ?',DONE(S,'p')?'#6d5a9e':'#b0b6bf',DONE(S,'p')?'#efeaf7':'#fff');
  s+=PIL(326,222,300,DONE(S,'f')?'🔤 decoding differs; Dutch grade does not':'groups compared: ?',DONE(S,'f')?'#6d5a9e':'#b0b6bf',DONE(S,'f')?'#efeaf7':'#fff');return s},
 rounds:R,end:['35 eighth graders each did six assignments, three with audio, in a','randomized within-subject design; Table 1 sets the strategy each task calls for.'],
 endOut:`<b>🏁 Reading Table 1:</b> the two summaries need the whole text (intensive); the four question tasks have their answer in one paragraph (selective). Texts averaged about 350 words, three paragraphs and an image.`,extras:[]});
})();

/* ---------- step 5 · disparity score ---------- */
GRAPH('dispScene',{title:'Read the attention split: selective or intensive?',hook:'Hook: disparity score, cut-off 14',
 R:[{c:['Bars: share of a student\'s attention on paragraphs 1, 2 and 3.','Disparity 14 and below = intensive; above 14 = selective.'],q:'Which student read SELECTIVELY (disparity about 57)?',a:1,concept:'Fully selective.',
   g:[{max:100,bars:[['P1',33,'#34466b','33%'],['P2',33,'#34466b','33%'],['P3',34,'#34466b','34%']]},{max:100,bars:[['P1',0,'#34466b','0%'],['P2',0,'#34466b','0%'],['P3',100,'#c0392b','100%']]},{max:100,bars:[['P1',48,'#34466b','48%'],['P2',31,'#34466b','31%'],['P3',21,'#34466b','21%']]}],
   say:['All attention on one paragraph gives the maximum, about 57: fully selective. Even attention','gives about 0.6 (intensive); 48/31/21 gives about 13.7, just under the cut-off: intensive.'],note:'Even and 100% splits from the study; the others are our examples.'},
  {c:['Same bars. Which split is INTENSIVE reading?'],q:'Choose the graph.',a:0,concept:'Intensive reading.',
   g:[{max:100,bars:[['P1',33,'#2f8a57','33%'],['P2',33,'#2f8a57','33%'],['P3',34,'#2f8a57','34%']]},{max:100,bars:[['P1',10,'#34466b','10%'],['P2',75,'#c0392b','75%'],['P3',15,'#34466b','15%']]},{max:100,bars:[['P1',0,'#34466b','0%'],['P2',100,'#c0392b','100%'],['P3',0,'#34466b','0%']]}],
   say:['Even attention gives a disparity close to 0: intensive reading. 10/75/15 gives about 36, well','above 14: selective. The cut-off came from expert adults\' summaries (maximum 13.88).'],note:'Even and 100% splits from the study; the others are our examples.'}],
 end:['Disparity near 0 = intensive; about 57 = fully selective; border at 14.','Hand coding agreed well with the score (kappa = 0.746).']});


/* ---------- step 6 · strategy and time ---------- */
PRED('res3Scene',{title:'Predict Table 3: strategy and time',hook:'Hook: the voice drags the eyes along',role:'Knoop-van Campen et al., 2022',
 R:[{c:['Open-ended assignments: disparity (selectivity) without audio was 22.59.'],q:'What happened with audio?',concept:'More intensive reading.',
  o:[['It dropped to 14.70: more intensive reading',1],['It rose: even more selective',0],['No change',0]],
  bars:[['Without audio',22.59,'#34466b','22.59'],['With audio',14.70,'#a8854a','14.70']],max:30,barNote:'Means as reported (Table 3).',
  say:['Disparity dropped to 14.70 (p = .006): attention spread over the whole text where selective','reading fits the task. Summary and statement tasks: no significant change.']},
 {c:['Reading time on open-ended tasks, with and without audio (minutes).'],q:'Predict.',concept:'Time.',
  o:[['Longer with audio',1],['Shorter with audio',0],['The same',0]],
  bars:[['Without audio',1.96,'#34466b','1.96 min'],['With audio',2.84,'#c0392b','2.84 min']],max:3.5,barNote:'Means as reported.',
  say:['Main effect of condition (p &lt; .001): students read longer with audio.']},
 {c:['Did audio change strategy or time differently for students with dyslexia?'],q:'Choose.',concept:'Group differences.',
  o:[['No: same effect in both groups; dyslexia only read longer overall',1],['Yes: audio helped only the dyslexia group',0],['Yes: audio hurt only the dyslexia group',0]],
  bars:[['Group × audio interaction',4,'#c9cfd9','none']],barNote:'Illustrative: no interaction was found.',
  say:['No group interactions; students with dyslexia read longer overall (p = .003), with no','significant group difference in strategy (p = .109).']}],
 end:['With audio: more intensive reading on open-ended tasks, and more time.','The same in both groups.']});


/* ---------- step 7 · comprehension and explanations ---------- */
JUDGE('exp3Scene',{title:'Why comprehension did not change',hook:'Hook: process changed, outcome did not',role:'Knoop-van Campen et al., 2022',
 R:[{claim:['Audio had no significant effect on comprehension','in any task.'],a:'study',concept:'The result.',why:['No effect of condition (p = .353) or group (p = .193); only task type mattered.']},
 {claim:['Students may have been dragged along by the voice,','because interrupting it takes a conscious act.'],a:'theory',concept:'An explanation.',why:['The authors\' suggestion; most students hardly controlled the audio.']},
 {claim:['Once reading is faster than speech (about ages 11 to 13),','audio no longer speeds up reading.'],a:'theory',concept:'The tipping point.',why:['The authors\' explanation for why eighth graders got slower while primary children got faster.']},
 {claim:['Audio clearly lowered cognitive load','for students with dyslexia.'],a:'wrong',concept:'Not measured.',why:['Cognitive load was not measured; the authors say it is unclear whether audio raises or','eases load in dyslexia.']},
 {claim:['Scores near 0.90 on summary and statement tasks may','reflect ceiling effects.'],a:'theory',concept:'A limitation.',why:['Easy tasks leave little room to show an effect of audio.']}],
 end:['Audio changed the reading process, not comprehension.','Explanations: dragged by the voice, the tipping point, ceiling effects.']});


/* ---------- step 8 · implications ---------- */
ACT('imp3Scene',{title:'Keep the audio, teach the steering',hook:'Hook: awareness and active control',role:'👩‍🏫 You teach students with and without dyslexia.',unit:'Decision',
 meters:[['acc','🎧 Access to text','#2f8a57'],['str','🎯 Strategic reading','#6d5a9e']],start:{acc:40,str:35},
 R:[{ic:'🎧',c:['You hear that audio slows students down. Should you stop offering it?'],q:'What do you decide?',concept:'Keep it.',o:[
  [['Keep it, and make students aware of how it changes their reading'],{acc:15,str:10},['Audio compensates for decoding and may raise engagement, confidence and motivation;','raise awareness of its impact.'],1],
  [['Stop offering it to everyone'],{acc:-20},['Removes the compensation for decoding.'],0],
  [['Keep it, but say nothing about it'],{acc:5,str:-5},['Students may be dragged along by the voice.'],0]]},
 {ic:'❓',c:['Before an open-ended question about one paragraph.'],q:'What do you teach?',concept:'Metacognitive strategy instruction.',o:[
  [['Find the paragraph with the answer first, then use the audio only there'],{str:20},['Our application: awareness, active use of the controls, and explicit strategy instruction','(how, why, when), with modeling and scaffolding.'],1],
  [['Always listen to the whole text first'],{str:-10},['That is the intensive pattern that cost time on selective tasks.'],0],
  [['Turn the audio speed to maximum'],{str:-5},['Not in the authors\' advice.'],0]]},
 {ic:'🔬',c:['You want to know whether students chose intensive reading on purpose.'],q:'Which method do you use?',concept:'Think-aloud.',o:[
  [['Retrospective think-aloud interviews on their own eye movements'],{str:10},['Eye tracking cannot show whether a choice was conscious; think-aloud could.'],1],
  [['More eye tracking only'],{},['Eye movements alone cannot show awareness.'],0],
  [['A grade on the final test'],{str:-5},['Does not reveal the reading process.'],0]]}],
 end:['Keep audio-support; teach students to steer it.','Harder tasks and think-aloud would show more.']});

Object.assign(TT,{
'r-aud-1':{fit:'The meeting asks what different modalities mean for learners with dyslexia. This step sets up the question.',
 key:'<b>Dyslexia</b> is a phonological reading disorder (effortful, slow decoding); <b>audio-support</b> compensates for decoding but guides readers linearly, which may hinder flexible strategies.',
 think:'A tour bus with a guide: you see everything without walking, but you cannot leave the route to go straight to the one museum you wanted.',
 tip:'Know the definition of dyslexia (orthography-phonology link hampered, not due to intelligence) and the three outcomes: strategy, time, performance.'},
'r-aud-2':{fit:'The meeting asks how modalities change the way learners process text. Strategy is the process measure here.',
 key:'<b>Selective</b> reading finds one part and skips the rest; <b>intensive</b> reading takes in the whole text; the task decides which fits; a strategy is a conscious choice.',
 think:'Looking up a phone number in a directory (selective) versus reading a novel (intensive).',
 tip:'Summary assignments call for intensive reading; open-ended and statement questions about one paragraph call for selective reading.'},
'r-aud-3':{fit:'The meeting asks what research says about comprehension across modalities. Earlier audio findings depend on age.',
 key:'Audio: potential benefit (meta-analysis), no extra benefit in primary school, lower comprehension at university; predicted here: selective reading hindered, time up, scores down.',
 think:'Training wheels: a big help at five, a nuisance at twelve.',
 tip:'Remember the predicted group difference (strongest effects in typically developing students), because it did not appear.'},
'r-aud-4':{fit:'The meeting\'s questions need a fair test. This step shows the design.',
 key:'35 eighth graders (18 dyslexia, 17 controls), six assignments, three with audio, <b>within-subject</b> randomized design; Table 1 links each task to a strategy.',
 think:'A taste test where each judge tries every dish with and without the sauce.',
 tip:'Within-subject: condition and assignment type; between-subject: group. Over 72% never controlled the audio.'},
'r-aud-5':{fit:'The meeting asks how modalities affect processing. The disparity score turns eye movements into a strategy.',
 key:'<b>Disparity</b> = SD of attention over three paragraphs (0–57); 14 and below = intensive, above 14 = selective, based on expert readers; checked by hand coding.',
 think:'Watching where someone\'s torch shines in a dark room: an even sweep means looking at everything, a fixed beam means searching one spot.',
 tip:'Low disparity = spread attention (intensive); high = focused (selective). The cut-off of 14 comes from expert readers\' summaries (max 13.88).'},
'r-aud-6':{fit:'The meeting asks what audio does for learners with dyslexia. Here: same strategy shift and time cost for everyone.',
 key:'With audio, <b>open-ended</b> reading became more intensive (22.59 → 14.70) and reading took <b>longer</b>; no group interactions: students with dyslexia reacted the same way.',
 think:'Walking at a guide\'s pace: even if you walk slowly, a slower guide still holds you back.',
 tip:'Interaction condition × task: only open-ended changed. Time: main effects of condition, task and group, no interactions.'},
'r-aud-7':{fit:'The meeting asks whether modality changes comprehension. This step says: not here, and why.',
 key:'Comprehension did not change: load trade-off (redundancy vs effortless decoding), older students compensating, <b>ceiling effects</b>. Separately: strategy = possibly dragged by the voice; time = voice probably slower than reading (<b>tipping point</b> ~11–13).',
 think:'Taking a slower, scenic route: you arrive at the same place, just later.',
 tip:'Cognitive Load Theory: identical spoken and written text can add load; for dyslexia audio may also relieve decoding load. Load was not measured.'},
'r-aud-8':{fit:'The meeting\'s objective asks for practical support plans. This step gives the authors\' advice.',
 key:'Keep audio-support (it compensates decoding, may raise engagement), but raise <b>awareness</b> and teach strategies explicitly so students use audio actively.',
 think:'A sat-nav is useful, but a good driver knows when to ignore the "continue straight on".',
 tip:'Conclusion: audio affects strategy and time in all students, not performance. Limits: small groups, ceiling effects, conscious choice unknown.'}
});
Object.assign(GLOSS,{
dysl:['Dyslexia','A phonological-based reading disorder in which the link between spelling and sounds is hampered; decoding stays effortful and slow; not caused by low intelligence or lack of education.'],
auds:['Audio-support','Narration of written text by software (reading software or text-to-speech) to compensate for decoding problems.'],
selr:['Selective reading','A strategy to find a specific piece of information and skip the rest of the text.'],
intr:['Intensive reading','A strategy to extract the meaning of the whole text, used for summarizing or recalling.'],
disp:['Disparity score','The standard deviation of the attention percentages over three paragraphs (0–57): low = attention spread (intensive), high = focused (selective).'],
aoi:['Area of interest (AOI)','A part of the screen tracked in an eye-tracking analysis, here each paragraph and the image.'],
ceil:['Ceiling effect','Scores so close to the maximum that differences between conditions cannot show.']
});
