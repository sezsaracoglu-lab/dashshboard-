/* ================= THEME 5 · READING 1 · INFERENCE-MAKING WHEN READING AND LISTENING (van Zeijts et al., 2024) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PIL=(x,y,w,t,c,f)=>BX(x,y,w,26,f,c,1.4,13)+`<text x="${x+w/2}" y="${y+17}" ${mid} font-weight="700" font-size="11" fill="${c}">${t}</text>`;
const ROWS=(S,rows,y0,h,gap)=>rows.map((p,i)=>{const on=DONE(S,p[0]),y=y0+i*(h+gap);return BX(14,y,612,h,on?p[4]:'#fff',on?p[3]:'#c9cfd9',1.5,10)+(on?`<text x="28" y="${y+h/2+4}" font-weight="700" font-size="11.5" fill="${p[3]}">${p[1]}</text><text x="${p[5]||200}" y="${y+h/2+4}" font-size="11" fill="#2f3542">${p[2]}</text>`:`<text x="320" y="${y+h/2+4}" ${mid} font-size="11" fill="#9aa3ad">${p[6]||'?'}</text>`)}).join('');
/* grouped bars for a 2 × 2 table: vals = [readQ, read, listenQ, listen] */
const GB=(x,y,w,h,title,vals,max,shown,fmt)=>{let s=BX(x,y,w,h,'#fff','#c9cfd9',1.3,12)+`<text x="${x+w/2}" y="${y+17}" ${mid} font-weight="700" font-size="11.5" fill="#34466b">${title}</text>`;
 const base=y+h-34,top=y+30,bw=(w-60)/4-8,cols=['#34466b','#9fb0cf','#2f8a57','#a9d4b8'];
 vals.forEach((v,i)=>{const bx=x+20+i*((w-60)/4)+(i>1?20:0),bh=(base-top)*v/max;
  s+=shown?BX(bx,base-bh,bw,bh,cols[i],'none',0,4)+`<text x="${bx+bw/2}" y="${base-bh-4}" ${mid} font-size="10.5" font-weight="700" fill="#2f3542">${fmt?fmt(v):v}</text>`:BX(bx,base-14,bw,14,'#f3f1ec','none',0,4)+`<text x="${bx+bw/2}" y="${base-20}" ${mid} font-size="11" fill="#9aa3ad">?</text>`;
  s+=`<text x="${bx+bw/2}" y="${base+13}" ${mid} font-size="9.8" fill="#6b7280">${i%2?'no Q':'with Q'}</text>`});
 s+=`<text x="${x+20+(w-60)/4-4}" y="${base+27}" ${mid} font-size="10.5" font-weight="700" fill="#34466b">📖 reading</text><text x="${x+40+3*(w-60)/4-4}" y="${base+27}" ${mid} font-size="10.5" font-weight="700" fill="#2f8a57">🎧 listening</text>`;
 return s};

/* ---------- step 1 · what is an inference ---------- */
(function(){
const R=[
 {k:'a',ic:'❓',lab:'Who counted to twenty?',c:['"Who counted to twenty?"'],pick:'fa',cue:'Tap the bin: what does it take to answer?',say:`<b>Factual:</b> the answer (Stef) is literally in the text. No inference needed.`},
 {k:'b',ic:'❓',lab:'How come Stef found Luuk?',c:['"How come Stef found Luuk in the end?"'],pick:'tc',cue:'Tap the bin: what does it take to answer?',say:`<b>Text-connecting inference:</b> combine "Luuk climbed the high oak tree" with "a girl looked up": she looked up at the tree where Luuk was hiding. (The article uses a question like this one, p. 2208.)`},
 {k:'c',ic:'❓',lab:'What game are they playing?',c:['"What game are the children playing?"'],pick:'gf',cue:'Tap the bin: what does it take to answer?',say:`<b>Gap-filling inference:</b> the text never names the game. You add what you know: counting, searching and hiding make it hide-and-seek.`},
 {k:'d',ic:'❓',lab:'Where did Stef search?',c:['"Where did Stef search for Luuk?"'],pick:'fa',cue:'Tap the bin: what does it take to answer?',say:`<b>Factual:</b> "the whole schoolyard" is written in the text.`},
 {k:'e',ic:'❓',lab:'Why did Stef count first?',c:['"Why did Stef count to twenty first?"'],pick:'gf',cue:'Tap the bin: what does it take to answer?',say:`<b>Gap-filling inference:</b> only background knowledge of the game tells you: to give the others time to hide.`},
 {k:'f',ic:'🧒',c:['Emma, a beginning reader, sounds out every word of this','story slowly, and still cannot say how Stef found Luuk.'],q:'What is the most likely reason, according to the article?',o:[['Decoding uses the resources','inference-making needs'],['She has no background','knowledge at all'],['Young children cannot','make inferences']],say:`Beginning readers still need their cognitive resources for <b>decoding</b>, which may hinder inference-making. They <b>can</b> make inferences, but less spontaneously than older readers.`}];
SEQ('infScene','infOut',{title:'Is the answer in the text, or in your head?',hook:'Hook: reading between the lines',unit:'Question',
 draw(S){let s=BX(14,50,612,62,'#f6eedd','#c9a96e',1.4,12)+`<text x="28" y="70" font-size="11.5" font-weight="700" fill="#a8854a">📖 Our story</text>`+TL(28,88,['Luuk climbed the high oak tree. Stef counted to twenty. He searched the whole','schoolyard, but he did not find Luuk. Then a girl looked up, and Stef found him.'],'font-size="11.5" fill="#2f3542"',15);
  const B=[['fa','📄 Factual','in the text','#6b7280','#f3f1ec'],['tc','🔗 Text-connecting','text + text','#34466b','#e3ecf7'],['gf','🧩 Gap-filling','text + knowledge','#2f8a57','#e2f1e6']],pick=S.r&&S.r.pick&&!S.ans&&!S.end;
  B.forEach((b,i)=>{const x=14+i*208,it=R.filter(r=>r.pick===b[0]&&(S.got[r.k]||S.end));s+=`<g ${S.z(b[0])}>`+BX(x,122,196,104,b[4],pick?'#34466b':b[3],pick?2:1.6,14,pick?'stroke-dasharray="6 4"':'')+`<text x="${x+98}" y="142" ${mid} font-weight="700" font-size="12.5" fill="${b[3]}">${b[1]}</text><text x="${x+98}" y="157" ${mid} class="t-s">${b[2]}</text>`+it.map((r,j)=>`<text x="${x+98}" y="${178+j*18}" ${mid} font-size="10.5" fill="#2f3542">${r.lab}</text>`).join('')+`</g>`});
  s+=`<text x="320" y="248" ${mid} class="t-s">${DONE(S,'f')?'Decoding takes the resources that inferences need':'Question types from the comprehension test (Cain &amp; Oakhill, 1999)'}</text>`;return s},
 rounds:R,end:['An inference fills in what the text does not say: by connecting parts','of the text, or by adding your own knowledge.'],
 endOut:`<b>🏁 The question of the study:</b> if decoding takes the resources that inference-making needs, is listening, with nothing to decode, a better place to stimulate inferences?`,extras:[]});
})();

/* ---------- step 2 · reading versus listening ---------- */
JUDGE('svrScene',{title:'Reading versus listening: shown, theory, or wrong?',hook:'Hook: reading = decoding × language',role:'van Zeijts et al., 2024',
 R:[{claim:['In the first grades, listening comprehension is often','higher than reading comprehension.'],a:'study',concept:'Diakidoy et al. (2005); Verlaan et al. (2017).',why:['Reported from research; once decoding is automatized the two become comparable.']},
 {claim:['Reading comprehension needs decoding and language','comprehension; listening skips the decoding.'],a:'theory',concept:'The Simple View of Reading.',why:['Hoover and Gough (1990): a model of reading, not a single study.']},
 {claim:['Four-year-olds\' inferences from spoken or TV stories are','very similar to older children\'s inferences when reading.'],a:'study',concept:'Kendeou et al. (2008).',why:['Inference skills can be supported early with non-written media.']},
 {claim:['Inference-making is a separate skill for each medium,','so it cannot transfer from film to text.'],a:'wrong',concept:'The iLC framework.',why:['iLC claims one general inference skill that can transfer across contexts and media.']},
 {claim:['Once decoding is automatic, listening stays far ahead','of reading comprehension.'],a:'wrong',concept:'The gap closes.',why:['Once decoding is automatized, reading comprehension catches up with listening.']}],
 end:['Reading = decoding × language comprehension; listening skips decoding.','Young listeners already make inferences much like older readers.']});


/* ---------- step 3 · the gap ---------- */
PRED('gapScene',{title:'Predict what earlier studies found',hook:'Hook: the same strategy can help or hurt',role:'van Zeijts et al., 2024',
 R:[{c:['van den Broek et al. (2001): inferential questions during reading, for fourth','graders.'],q:'What happened to their comprehension?',concept:'Questions and beginning readers.',
  o:[['It went down',1],['It went up',0],['No change',0]],
  bars:[['Without questions',60,'#c9cfd9',''],['With questions',42,'#c0392b','lower']],barNote:'Illustrative bars: the article reports the direction.',
  say:['Fourth graders\' comprehension was lower with questions, perhaps because of extra demands such','as switching attention between tasks.']},
 {c:['Same study, same questions, for college students.'],q:'What happened?',concept:'Questions and skilled readers.',
  o:[['Comprehension improved',1],['Comprehension went down',0],['No change',0]],
  bars:[['Without questions',60,'#c9cfd9',''],['With questions',75,'#2f8a57','higher']],barNote:'Illustrative bars.',
  say:['For proficient readers questioning improved comprehension: the same strategy helps a skilled','reader and hurts a beginning one.']},
 {c:['Several studies asked inferential questions while children listened to a story,','compared with the same questions after the story.'],q:'Which worked better?',concept:'Questions during listening.',
  o:[['Questions during listening',1],['Questions after the story',0],['Both the same',0]],
  bars:[['Questions after',50,'#c9cfd9',''],['Questions during',70,'#2f8a57','higher comprehension']],barNote:'Illustrative bars.',
  say:['Questions during listening led to higher comprehension (Butterfuss et al., 2021; Freed &amp; Cain,','2017; van den Broek et al., 2011); but no study had a no-questioning control or a reading comparison.']}],
 end:['Questions can hurt beginning readers and help skilled readers.','The gap: no no-questioning control and no reading comparison in listening studies.']});


/* ---------- step 4 · Experiment 1 design ---------- */
ORD('dsnScene',{title:'Run one session of Experiment 1',hook:'Hook: within-subjects, 2 × 2',
 R:[{q:'Order what happens for one story in the "questions" condition',concept:'The procedure.',items:[
   ['📖 The child reads or hears the story','modality: reading or listening','The story comes first.'],
   ['❓ Inference questions during the story','the inference-stimulation condition','Questions are asked during, not after, the story.'],
   ['🎚 Rate mental effort on a 1–9 picture scale','cognitive load (Paas, 1992)','Effort is rated right after the story.'],
   ['📝 Six open questions after the story','two factual, four inference','The comprehension test comes last.']],
  say:['Each child did all four conditions (within-subjects), with order and story counterbalanced by','a Latin square. Only the four inference questions (0–4) counted as comprehension.']},
 {q:'Order the logic of the key hypothesis test',concept:'H2a and H2b.',items:[
   ['🔧 Vary modality and questioning','the independent variables','The researchers first vary the conditions.'],
   ['📏 Measure comprehension and load','the dependent variables','Then they measure the outcomes.'],
   ['📈 Look for an interaction','questions hurt reading, help listening','Only with both measured can an interaction be tested.']],
  say:['H2a: questions lower comprehension when reading; H2b: they raise it when listening. Together:','an interaction, lines going in opposite directions.']}],
 end:['Within-subjects 2 × 2, Latin square counterbalancing.','The key test: an interaction between modality and questioning.']});


/* ---------- step 5 · Experiment 1 results ---------- */
GRAPH('e1Scene',{title:'Read the results of Experiment 1',hook:'Hook: Table 1',
 R:[{c:['Comprehension (0–4): reading 2.74 vs listening 2.61; questions 2.68 vs none 2.67.','Bars: mean comprehension.'],q:'Which graph shows Experiment 1\'s comprehension?',a:0,concept:'No effects.',
   g:[{max:4,bars:[['Read',2.74,'#34466b','2.74'],['Listen',2.61,'#34466b','2.61'],['Q',2.68,'#a8854a','2.68'],['No Q',2.67,'#a8854a','2.67']]},{max:4,bars:[['Read',1.8,'#34466b','1.8'],['Listen',3.4,'#34466b','3.4'],['Q',3.3,'#a8854a','3.3'],['No Q',1.9,'#a8854a','1.9']]},{max:4,bars:[['Read',3.5,'#34466b','3.5'],['Listen',1.5,'#34466b','1.5'],['Q',1.6,'#a8854a','1.6'],['No Q',3.4,'#a8854a','3.4']]}],
   say:['No significant effects at all (modality p = .374; questioning p = .914; interaction p = .182).','H1, H2a and H2b were not supported.'],note:'Values from the Results text (Exp. 1).'},
  {c:['Cognitive load (1–9): questions 2.35 vs none 1.89; reading 2.08 vs listening 2.16.'],q:'Which graph shows cognitive load?',a:1,concept:'Questions raised effort.',
   g:[{max:4,bars:[['Q',1.89,'#a8854a','1.89'],['No Q',2.35,'#a8854a','2.35'],['Read',2.9,'#34466b','2.9'],['Listen',1.5,'#34466b','1.5']]},{max:4,bars:[['Q',2.35,'#a8854a','2.35'],['No Q',1.89,'#a8854a','1.89'],['Read',2.08,'#34466b','2.08'],['Listen',2.16,'#34466b','2.16']]},{max:4,bars:[['Q',2.1,'#a8854a','2.1'],['No Q',2.1,'#a8854a','2.1'],['Read',3.2,'#34466b','3.2'],['Listen',1.4,'#34466b','1.4']]}],
   say:['Questions raised mental effort: F(1, 39) = 11.84, p = .001; reading and listening did not','differ. Only H4 was supported. The children decoded at an early third-grade level.'],note:'Values from the Results text (Exp. 1).'}],
 end:['Experiment 1: no comprehension effects; questions raised load.','Explanation: these children decoded well, so the stories were easy to read.']});


/* ---------- step 6 · Experiment 2 ---------- */
PRED('e2Scene',{title:'Predict Experiment 2: younger readers',hook:'Hook: beginning readers at the start of grade 2',role:'van Zeijts et al., 2024',
 R:[{c:['Children at the start of second grade rate their mental effort (1–9) after reading','and after listening.'],q:'Which was more effortful?',concept:'Decoding costs effort.',
  o:[['Reading: 3.59 vs 2.39',1],['Listening: 3.59 vs 2.39',0],['No difference',0]],
  bars:[['Reading',3.59,'#c0392b','3.59'],['Listening',2.39,'#34466b','2.39']],max:5,barNote:'Means as reported (scale 1–9).',
  say:['Reading 3.59 vs listening 2.39, p = .023: decoding cost these children effort; H3 supported.','Questions also raised load (3.23 vs 2.75, p = .039).']},
 {c:['Same children: comprehension (0–4) with and without questions, reading and','listening.'],q:'What did the ANOVA find?',concept:'Still no comprehension effects.',
  o:[['Still no significant effects',1],['Listening clearly better',0],['Questions clearly better',0]],
  bars:[['Modality effect',5,'#c9cfd9','p = .855'],['Questioning effect',5,'#c9cfd9','p = .579'],['Interaction',5,'#c9cfd9','p = .153']],barNote:'Illustrative: none of the effects was significant.',
  say:['Reading was more effortful, but not enough to impair comprehension (the authors\' reading).']},
 {c:['Children without questions during the story are later asked: "How come Stef saw','Luuk?"'],q:'Why might this hide an effect of questioning?',concept:'The test prompts the inference.',
  o:[['The test itself prompts the inference for every child',1],['The children were too young to answer',0],['The stories were too long',0]],
  bars:[['No-questions group at the test',60,'#a8854a','also prompted'],['Questions group at the test',62,'#a8854a','prompted earlier']],barNote:'Illustrative bars.',
  say:['Open test questions target the same causal links, so children without questioning can make','the inference at the test; free recall does not prompt inferences. Hence Experiment 3.']}],
 end:['Younger readers: reading costs more effort, but comprehension did not differ.','Open test questions may hide effects: Experiment 3 uses free recall.']});


/* ---------- step 7 · Experiment 3 ---------- */
GRAPH('e3Scene',{title:'Read the results of Experiment 3: free recall',hook:'Hook: total recall = recalled ÷ all idea units',
 R:[{c:['Total recall (0–1): questioning group 0.29 vs no-questioning group 0.37, in both','reading and listening.'],q:'Which graph shows total recall?',a:2,concept:'Questions lowered recall.',
   g:[{max:0.5,bars:[['Questions',0.37,'#a8854a','0.37'],['None',0.29,'#34466b','0.29']]},{max:0.5,bars:[['Questions',0.33,'#a8854a','0.33'],['None',0.33,'#34466b','0.33']]},{max:0.5,bars:[['Questions',0.29,'#a8854a','0.29'],['None',0.37,'#34466b','0.37']]}],
   say:['Questioning 0.29 vs none 0.37, p = .023; no interaction with modality (p = .363): opposite to','the prediction for listening.'],note:'Values as reported.'},
  {c:['Question-related recall: listening 0.41 vs reading 0.37, regardless of questioning.'],q:'Which graph shows question-related recall?',a:0,concept:'Listening a little higher.',
   g:[{max:0.5,bars:[['Listen',0.41,'#2f8a57','0.41'],['Read',0.37,'#34466b','0.37']]},{max:0.5,bars:[['Listen',0.37,'#2f8a57','0.37'],['Read',0.41,'#34466b','0.41']]},{max:0.5,bars:[['Listen',0.2,'#2f8a57','0.2'],['Read',0.45,'#34466b','0.45']]}],
   say:['Listening 0.41 vs reading 0.37, p = .028. Most likely, questioned children focused on','question-relevant information and left out other parts of the story.'],note:'Values as reported.'}],
 end:['Questions lowered free recall in both modalities.','Listening gave slightly higher question-related recall.']});


/* ---------- step 8 · general discussion ---------- */
JUDGE('gdScene',{title:'What the three experiments add up to',hook:'Hook: the predicted interaction never appeared',role:'van Zeijts et al., 2024',
 R:[{claim:['Questions hurt reading but helped listening, as predicted,','in at least one experiment.'],a:'wrong',concept:'No interaction.',why:['In none of the three experiments was the interaction found; questioning was not beneficial','in reading or listening.']},
 {claim:['Letting children go back in the story and giving feedback','might make questioning work.'],a:'theory',concept:'The authors\' suggestion.',why:['A suggestion, in line with iLC\'s scaffolding and feedback (Butterfuss et al., 2021); not tested here.']},
 {claim:['Dutch children may show no listening advantage because','Dutch spelling is transparent.'],a:'theory',concept:'An explanation.',why:['The authors\' explanation: decoding is mastered earlier in a transparent orthography.']},
 {claim:['Answering the questions well during the story strongly','predicted later comprehension in all experiments.'],a:'wrong',concept:'Weak correlations.',why:['Only Experiment 1 showed a medium correlation (r = .44); in 2 and 3 it was weak and','not significant.']},
 {claim:['Questions during the story raised children\'s','invested mental effort.'],a:'study',concept:'Cognitive load.',why:['Questions raised load in Experiments 1 and 2.']}],
 end:['No predicted interaction; questioning did not help comprehension.','Listening is not simply easier: speech is transient and taxes working memory.']});


Object.assign(TT,{
'r-inf-1':{fit:'The theme asks what reading comprehension takes and how to support it. This step names its cornerstone, inference-making, and why beginning readers struggle with it.',
 key:'An inference fills in what the text does not say: <b>text-connecting</b> (text + text) or <b>gap-filling</b> (text + background knowledge). Beginning readers make fewer because decoding uses their resources.',
 think:'A connect-the-dots drawing: the text gives the dots, the reader draws the lines. A child busy finding each dot has no hand free to draw.',
 tip:'Expect a question that gives a story question and asks its type: literally in the text (factual), combining text parts (text-connecting), or adding knowledge (gap-filling).'},
'r-inf-2':{fit:'The theme asks whether other media than text can support comprehension. This step gives the two ideas behind using listening.',
 key:'Inference is a <b>modality-independent</b> skill (iLC), and reading = decoding × language comprehension (<b>Simple View</b>), so listening skips decoding and should free resources.',
 think:'Learning to cook with ingredients already chopped: you can focus on the recipe, because the knife work is done for you.',
 tip:'Know the Simple View of Reading (Hoover &amp; Gough, 1990) and that listening comprehension runs ahead of reading comprehension in the first grades.'},
'r-inf-3':{fit:'The theme asks how inference-making can be stimulated. This step shows what earlier studies found, and what they could not show.',
 key:'Questions during reading hurt fourth graders but helped college students; questions during listening beat questions after; but no study had a <b>no-questioning control</b>.',
 think:'Proving that a medicine works better in the morning than at night does not prove it works at all: you need a group without the medicine.',
 tip:'Name the missing comparison: a control condition without questions, in both reading and listening. That is what this study adds.'},
'r-inf-4':{fit:'The theme\'s question needs a fair test. This step shows how Experiment 1 was built.',
 key:'A 2 × 2 <b>within-subjects</b> design (reading or listening × questions or not), counterbalanced with a Latin square; comprehension = four inference questions; load = mental effort 1–9.',
 think:'A taste test where every judge tastes all four dishes, in a different order, instead of each judge tasting only one.',
 tip:'Separate independent variables (modality, questioning) from dependent variables (comprehension, cognitive load), and know that the key prediction was an interaction.'},
'r-inf-5':{fit:'The theme asks whether listening helps young readers. Experiment 1 gives the first answer: not for these children.',
 key:'Only <b>questions raised load</b> (2.35 vs 1.89); comprehension showed no effects; the children decoded at an early third-grade level (DLE 22.83).',
 think:'Testing whether training wheels help on a bike path, with children who can already ride: you will not see a difference.',
 tip:'When a result is null, look for the authors\' explanation: here, decoding was too good for the second-grade stories.'},
'r-inf-6':{fit:'The theme asks what decoding demands of beginning readers. Experiment 2 shows the load difference appear.',
 key:'With younger readers (DLE 9.90), <b>reading took more effort</b> than listening (3.59 vs 2.39), yet comprehension still did not differ; the test may have prompted inferences for everyone.',
 think:'An exam that asks "why did the tree matter?" gives every student the hint, whether or not they thought about it while reading.',
 tip:'Compare Experiments 1 and 2: same design, different sample; reading now took more effort than listening, and comprehension scores were lower overall, but still no effect of questioning or modality.'},
'r-inf-7':{fit:'The theme asks how to support comprehension. Experiment 3 shows that the questions may even narrow it.',
 key:'With <b>free recall</b> and questioning between subjects, questions lowered total recall (0.29 vs 0.37) in both modalities; listening raised question-related recall (0.41 vs 0.37).',
 think:'A torch in a dark room: what it lights up you remember, the rest of the room stays dark.',
 tip:'Know how recall was scored (idea units ÷ total) and why the groups were checked for comparability (between-subjects design).'},
'r-inf-8':{fit:'The theme asks whether listening and other media help comprehension. This reading\'s answer: not by simply asking questions while children listen.',
 key:'No interaction in any experiment; questioning raised effort (Experiments 1 and 2) but not comprehension. Possible fixes: going back, <b>feedback</b>, scaffolding, more sessions, self-questioning.',
 think:'A coach who only asks "why did you miss?" during the match, without showing the replay or explaining, will not make the player better.',
 tip:'Link to reading 2: the iLC framework says questioning works with scaffolding and feedback, which this study did not include.'}
});
Object.assign(GLOSS,{
infm:['Inference-making','Identifying implicit relations between parts of a text, and between the text and background knowledge (Cain &amp; Oakhill, 1999).'],
tcon5:['Text-connecting inference','An inference that combines two pieces of information that are both in the text.'],
gapf:['Gap-filling inference','An inference that combines information in the text with the reader\'s background knowledge.'],
deco:['Decoding','Converting written letters or words into sounds and words; a basic reading skill.'],
svr:['Simple View of Reading','Reading comprehension is the product of decoding and language comprehension (Hoover &amp; Gough, 1990).'],
iLC:['iLC framework','The inferential Language Comprehension framework: language comprehension rests on a general inference skill that transfers across media (Kendeou et al., 2020).'],
cload:['Cognitive load','The load a task places on a person\'s cognitive system; here measured as invested mental effort on a 1 to 9 scale.'],
wsub:['Within-subjects','A design in which every participant takes part in every condition.'],
bsub:['Between-subjects','A design in which different participants take part in different conditions.'],
frec:['Free recall','Telling everything you remember about a text without prompts; scored as the proportion of idea units recalled.'],
orth:['Transparent orthography','A spelling system in which letters map consistently onto sounds, such as Dutch; English has a deep orthography.']
});
