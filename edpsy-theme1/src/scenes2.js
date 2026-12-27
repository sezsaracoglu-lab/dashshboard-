/* ================= THEME 1 · READING 2 · GENERATIVE LEARNING BY AGE (Brod, 2021) ================= */

/* ---------- step 1 · is it generative? ---------- */
SPOT('glsDefScene',{title:'Does the learner produce something new?',hook:'Hook: generative = producing beyond the given',
 R:[{ic:'📚',c:['Four students prepare for a biology test. (our examples, after Brod, 2021)'],q:'Which moment is GENERATIVE?',concept:'Generative learning.',parts:[
   [['Mia highlights the key terms in','her chapter.'],0,['Active but produces nothing new.']],
   [['Lucas covers his flashcard answers and','tries to recall them, sometimes wrongly.'],1,['Generating answers (practice testing) counts, even when the answer is wrong.']],
   [['Sara condenses each paragraph using','the text\'s own words.'],0,['Summarising that only condenses adds nothing new.']],
   [['Emma reads the whole chapter','aloud.'],0,['Nothing is produced beyond the text.']]]},
 {ic:'🌋',c:['Another four moments. (our examples)'],q:'Which moment is NOT generative?',concept:'Not generative.',parts:[
   [['Ali writes what he thinks happens when','two plates collide, before reading.'],0,['Predicting from prior knowledge is generative.']],
   [['Adam draws the water cycle with','arrows showing what happens where.'],0,['Drawing translates text into spatial relations: generative.']],
   [['Noor copies the textbook diagram','line by line.'],1,['Copying reproduces the given; nothing new is generated.']],
   [['Yara explains to herself why each','step follows.'],0,['Self-explanation is generative.']]]}],
 end:['Generative strategies produce something beyond the given: predicting, testing, drawing, explaining.','Highlighting, rereading and copying are not.']});


/* ---------- step 2 · deficiencies and prerequisites ---------- */
(function(){
const R=[
 {k:'p',ic:'🙈',c:['Noah (7) never thinks of making a map of a story by himself,','even though it would help.'],q:'Which deficiency?',o:[['Production deficiency'],['Mediation deficiency'],['Utilization deficiency']],say:`<b>Production:</b> not spontaneously applying an appropriate strategy in the first place.`},
 {k:'m',ic:'🧩',c:['Told and even trained to make story maps, Noah still','learns nothing more from them.'],q:'Which deficiency?',o:[['Mediation deficiency'],['Production deficiency'],['Utilization deficiency']],say:`<b>Mediation:</b> prompted to use it, he lacks the cognitive prerequisites to profit.`},
 {k:'u',ic:'📉',c:['Emma (8) makes story maps on her own, but gains less','from them than her teenage sister does.'],q:'Which deficiency?',o:[['Utilization deficiency'],['Mediation deficiency'],['Production deficiency']],say:`<b>Utilization:</b> using the strategy spontaneously, but it helps less than it does older learners.`},
 {k:'k',ic:'📚',c:['A child cannot link a new fact about whales to anything,','because she knows almost nothing about the sea.'],q:'Which developmental process is missing?',o:[['Knowledge'],['Cognitive capacities','(executive functions)'],['Metacognition']],say:`<b>Knowledge:</b> a poor semantic network gives little to relate new material to.`},
 {k:'c',ic:'🧠',c:['A child cannot hold two ideas in mind and test which','one fits the evidence.'],q:'Which developmental process is missing?',o:[['Cognitive capacities','(executive functions)'],['Knowledge'],['Metacognition']],say:`<b>Executive functions:</b> working memory, inhibition and shifting underlie reasoning and revising mental models.`},
 {k:'g',ic:'🪞',c:['A child does not notice that she has not understood the','text, so she does not change how she studies.'],q:'Which developmental process is missing?',o:[['Metacognition'],['Knowledge'],['Cognitive capacities','(executive functions)']],say:`<b>Metacognition:</b> monitoring your understanding and controlling (adjusting) your strategy; it matures late.`}];
SEQ('glsDevScene','glsDevOut',{title:'What goes wrong, and what is still growing?',hook:'Hook: telling a child is not enough',unit:'Child',
 draw(S){return ROWS(S,[['p','🙈 Production','does not use it spontaneously','#c0392b','#fbecea',190,'deficiency: ?'],['m','🧩 Mediation','no benefit even when prompted','#c0392b','#fbecea',190,'deficiency: ?'],['u','📉 Utilization','uses it, but gains less','#c0392b','#fbecea',190,'deficiency: ?'],['k','📚 Knowledge','a rich network to link to','#34466b','#e3ecf7',190,'process: ?'],['c','🧠 Executive functions','working memory, inhibition, shifting','#34466b','#e3ecf7',190,'process: ?'],['g','🪞 Metacognition','monitoring and control','#34466b','#e3ecf7',190,'process: ?']],52,28,5)+`<text x="320" y="262" ${mid} class="t-s">Our children · terms from pp. 1297–1298</text>`},
 rounds:R,end:['Three deficiencies shrink as three prerequisites grow: knowledge,','executive functions and metacognition.'],
 endOut:`<b>🏁 The hopeful side:</b> a strategy that does work for young children should add even more for them than for adults, who use strategies anyway (p. 1299).`,extras:[]});
})();

/* ---------- step 3 · concept maps ---------- */
(function(){
const R=[
 {k:'o',ic:'🗺️',c:['Meta-analysis (Schroeder et al., 2018): generating concept','maps versus other conditions.'],q:'Against which comparison is the effect largest?',o:[['Against passive conditions','(1.05 SDs)'],['Against active conditions','(0.48 SDs)'],['The same against both','(0.72 SDs)']],say:`<b>1.05 against passive, 0.48 against active,</b> 0.72 overall: the comparison condition changes the effect size, as ICAP predicts.`},
 {k:'a',ic:'🎓',c:['Does the effect differ for grades 4–8, 9–12 and college?'],q:'Predict.',o:[['No: about 0.7 SDs in','every group'],['Yes: it grows strongly','with age'],['Yes: only college','students benefit']],say:`<b>Similar at every age:</b> 0.68 (grades 4–8), 0.74 (grades 9–12), 0.73 (college).`},
 {k:'h',ic:'🏫',c:['High-school students get either a map where they must draw','and label the lines, or one where they only label lines.'],q:'Which works better for them?',o:[['Only labelling lines','(high coherence)'],['Drawing and labelling','(low coherence)'],['No difference']],say:`<b>High coherence for high school,</b> low coherence for university students: a map coherence × age interaction (Gurlitt &amp; Renkl, 2008).`},
 {k:'k',ic:'🧒',c:['Late-elementary children build a whole concept map alone,','or fill in parts of an existing map.'],q:'Who learned more?',o:[['Children filling in parts','of an existing map'],['Children building the','whole map alone'],['No difference']],say:`<b>Filling in parts:</b> whole maps were poor and gave no benefit; partial maps beat both no support and no map (Karpicke et al., 2014).`},
 {k:'y',ic:'🐣',c:['What does the evidence say about concept maps below','grade 4?'],q:'Choose.',o:[['Insufficient: almost','no studies'],['Unfavorable: they','do not work'],['Favorable, like','grade 4']],say:`<b>Insufficient:</b> the youngest children studied were fourth graders; writing skills also limit young children.`}];
SEQ('glsMapScene','glsMapOut',{title:'Concept maps: which version for whom?',hook:'Hook: turn the support dial',unit:'Study',
 draw(S){let s='';[['grades 4–8',0.68,'a'],['grades 9–12',0.74,'a'],['college',0.73,'a'],['vs passive',1.05,'o'],['vs active',0.48,'o']].forEach((b,i)=>{const on=DONE(S,b[2]),x=20+i*60,h=on?b[1]*88:10;s+=BX(x,182-h,44,h,on?(i<3?'#34466b':'#a8854a'):'#f3f1ec','none',0,4)+`<text x="${x+22}" y="${178-h}" ${mid} font-size="10" font-weight="700" fill="#2f3542">${on?b[1]:''}</text><text x="${x+22}" y="198" ${mid} font-size="9.5" fill="#6b7280">${b[0]}</text>`});
  s+=`<text x="160" y="58" ${mid} font-size="11" font-weight="700" fill="#34466b">Effect sizes (SDs), Schroeder et al. 2018</text>`;
  [['h','🏫 high school: label lines only'],['k','🧒 late elementary: fill in parts'],['y','🐣 below grade 4: insufficient']].forEach((r,i)=>{s+=PIL(330,70+i*38,296,DONE(S,r[0])?r[1]:'?',DONE(S,r[0])?'#2f8a57':'#b0b6bf',DONE(S,r[0])?'#e2f1e6':'#fff')});
  return s+`<text x="320" y="240" ${mid} class="t-s">Effect sizes as reported on p. 1300 · support studies p. 1301</text>`},
 rounds:R,end:['Concept maps work from grade 4 at every age, but late-elementary','learners need more of the map given to them.'],
 endOut:`<b>🏁 Adapting concept maps:</b> university students build and label links; high-school students label given links; young children fill in parts of a map.`,extras:[]});
})();

/* ---------- step 4 · explaining ---------- */
GRAPH('glsExplScene',{title:'Read the self-explanation data',hook:'Hook: who benefits, and how much?',
 R:[{c:['Bisra et al. (2018): self-explanation vs no instruction to explain, in standard','deviations (SDs): all studies, then only studies that equated time on task.'],q:'Which graph shows their result?',a:1,concept:'Time on task.',
   g:[{max:0.7,bars:[['All',0.41,'#34466b','0.41'],['Time-equated',0.55,'#34466b','0.55']]},{max:0.7,bars:[['All',0.55,'#34466b','0.55'],['Time-equated',0.41,'#34466b','0.41']]},{max:0.7,bars:[['All',0.48,'#34466b','0.48'],['Time-equated',0.48,'#34466b','0.48']]}],
   say:['0.55 overall, 0.41 time-equated: part of the gain may come from simply spending longer.'],note:'Effect sizes as reported.'},
  {c:['Bisra et al. by school level (SDs). Most of these studies did not equate time on task.'],q:'Which graph shows the reported values?',a:0,concept:'By age.',
   g:[{max:0.7,bars:[['Elem.',0.48,'#6d5a9e','0.48'],['High sch.',0.43,'#6d5a9e','0.43'],['Univ.',0.61,'#6d5a9e','0.61']]},{max:0.7,bars:[['Elem.',0.61,'#6d5a9e','0.61'],['High sch.',0.48,'#6d5a9e','0.48'],['Univ.',0.43,'#6d5a9e','0.43']]},{max:0.7,bars:[['Elem.',0.2,'#6d5a9e','0.2'],['High sch.',0.4,'#6d5a9e','0.4'],['Univ.',0.6,'#6d5a9e','0.6']]}],
   say:['Elementary 0.48, high school 0.43, university 0.61; probably overestimated, because most','studies did not equate time on task.'],note:'Effect sizes as reported.'}],
 end:['Self-explanation helps, but part of the effect is extra time.','Explanations based on deep structure are likely hampered before about age 9.']});


/* ---------- step 5 · predicting and testing ---------- */
PRED('glsEarlyScene',{title:'Guess first, retrieve often: predict the studies',hook:'Hook: predicting and testing work early',role:'Brod (2021)',
 R:[{c:['Second graders guess an answer before seeing the correct fact, or just see the','fact (Marsh et al., 2012).'],q:'What happened to memory?',concept:'Predicting.',
  o:[['Guessing first improved memory',1],['Guessing first confused them',0],['No difference',0]],
  bars:[['Guess first',70,'#2f8a57','better memory'],['Just see the fact',50,'#c9cfd9','']],barNote:'Illustrative bars.',
  say:['Guessing first helped: predicting works already in lower elementary school.']},
 {c:['Practice testing versus restudying (Rowland, 2014).'],q:'Predict the effect size.',concept:'The testing effect.',
  o:[['About 0.50 SDs',1],['About 0.05 SDs',0],['About 1.50 SDs',0]],
  bars:[['Testing vs restudying',0.50,'#2f8a57','0.50'],['Incl. no-activity controls',0.65,'#2f8a57','0.60–0.70']],max:1,barNote:'As reported (Adesope &amp; Trevisan, 2017, for the second bar, approximate midpoint).',
  say:['0.50 SDs against restudying; 0.60 to 0.70 with no-activity controls; negligible differences','between school levels.']},
 {c:['Forward testing effect: does testing earlier material help lower-elementary','children learn new material?'],q:'Predict.',concept:'Interference.',
  o:[['No: only in older children and adults',1],['Yes, strongly',0],['Yes, only in young children',0]],
  bars:[['Young children',10,'#c9cfd9','no benefit'],['Older children and adults',60,'#2f8a57','benefit']],barNote:'Illustrative bars (Aslan &amp; Bäuml, 2016).',
  say:['Not in lower elementary: young children struggle to block interference from earlier material.']}],
 end:['Predicting and practice testing seem to work from lower elementary school on.','Some benefits (forward testing) need older learners.']});


/* ---------- step 6 · questioning and drawing ---------- */
(function(){
const R=[
 {k:'q3',ic:'❓',c:['Third graders are trained to ask their own questions about','texts (Rosenshine et al., 1996, studies with grade 3).'],q:'How many of the four studies found a benefit?',o:[['One of four'],['All four'],['Three of four']],say:`<b>Only one of four;</b> a large third-grade study also found no benefit. Table 1: unfavorable below grade 4.`},
 {k:'qs',ic:'🧩',c:['Grades 4–5 asked questions with or without generic question','stems (King, 1994).'],q:'Predict.',o:[['Only questioning with','stems helped'],['Only unguided','questioning helped'],['Both helped equally']],say:`<b>Only with stems,</b> although Brod doubts this is still true generation, since students only applied given questions.`},
 {k:'qa',ic:'📈',c:['Grades 5, 8 and 11 generate questions about a text','(Denner & Rickards, 1987).'],q:'Who mostly asked about the main ideas?',o:[['Only the eleventh','graders'],['All three grades'],['Only the fifth graders']],say:`<b>Only eleventh graders</b> mostly asked about main ideas; younger students asked factual questions. Even so, self-generated questions were no better than rereading at any age. (Ninth graders did benefit in King, 1991.)`},
 {k:'d',ic:'✏️',c:['Fourth and sixth graders draw from a text, with high support:','compare your drawing with a provided illustration.'],q:'Who benefited?',o:[['Only the sixth graders'],['Only the fourth','graders'],['Both groups']],say:`<b>Only sixth graders,</b> most with the comparison prompt; fourth graders not even then, with equal prior knowledge (Van Meter et al., 2006).`},
 {k:'u',ic:'🎓',c:['Drawing versus just reading, in a meta-analysis across','ages (Fiorella & Zhang, 2018).'],q:'Which result?',o:[['Better comprehension (0.46)','and transfer (0.75)'],['No difference'],['Worse than','reading']],say:`<b>0.46 and 0.75 SDs,</b> but against provided illustrations, drawing only helped with very high support.`}];
SEQ('glsLateScene','glsLateOut',{title:'Questions and drawings: who can do it?',hook:'Hook: these need metacognition',unit:'Study',
 draw(S){let s='';const AG=['grade 3','grades 4–5','grade 6','grades 8–11','university'];AG.forEach((a,i)=>{s+=`<text x="${150+i*96}" y="66" ${mid} font-size="10.5" font-weight="700" fill="#6b7280">${a}</text>`});
  const row=(y,lab,cells,keys)=>{let t=`<text x="20" y="${y+18}" font-weight="700" font-size="11.5" fill="#34466b">${lab}</text>`;cells.forEach((c,i)=>{const na=!keys[i],on=na||DONE(S,keys[i]),col=c==='✓'?'#2f8a57':c==='✗'?'#c0392b':'#a8854a';t+=BX(108+i*96,y,84,28,on?(c==='✓'?'#e2f1e6':c==='✗'?'#fbecea':'#f6eedd'):'#fff',on?col:'#c9cfd9',1.3,8)+`<text x="${150+i*96}" y="${y+19}" ${mid} font-weight="700" font-size="12" fill="${on?col:'#b0b6bf'}">${na?'·':on?c:'?'}</text>`});return t};
  s+=row(80,'❓ Questions',['✗','~ stems','·','✓ grade 9','✓'],['q3','qs',null,'qa','qa']);
  s+=row(124,'✏️ Drawings',['·','✗ grade 4','✓ grade 6','·','✓ overall'],[null,'d','d',null,'u']);
  return s+`<text x="320" y="186" ${mid} class="t-s">✓ benefit · ✗ no benefit · ~ only with question stems · · not tested here</text><text x="320" y="246" ${mid} class="t-s">Studies as reported on pp. 1305–1310 · our layout</text>`},
 rounds:R,end:['Asking diagnostic questions and drawing analogous pictures need knowledge','and metacognition, so they work late and need strong support.'],
 endOut:`<b>🏁 Table 1:</b> questioning: favorable, mixed, mixed, unfavorable; drawing: favorable, favorable, unfavorable, unfavorable.`,extras:[]});
})();

/* ---------- step 7 · Table 1 ---------- */
(function(){
const T=[['Concept mapping',['F','F','F','I']],['Explaining',['F','F','M','M']],['Predicting',['F','F','F','F']],['Questioning',['F','M','M','U']],['Testing',['F','F','F','F']],['Drawing',['F','F','U','U']]];
const C={F:['Favorable','#2f8a57','#e2f1e6'],M:['Mixed','#a8854a','#f6eedd'],U:['Unfavorable','#c0392b','#fbecea'],I:['Insufficient','#7d8799','#f1f2f4']};
const KEY={'Predicting':'a','Testing':'a','Drawing':'b','Questioning':'b','Concept mapping':'c','Explaining':'d'};
const R=[
 {k:'a',ic:'🧒',c:['Below grade 4: which two strategies are favorable?'],q:'Choose.',o:[['Predicting and testing'],['Concept mapping and','explaining'],['Questioning and','drawing']],say:`<b>Predicting and testing:</b> favorable in all four columns.`},
 {k:'b',ic:'🚫',c:['Grades 4–5: which strategy is unfavorable there, and also','below grade 4?'],q:'Choose.',o:[['Drawing'],['Concept mapping'],['Predicting']],say:`<b>Drawing:</b> unfavorable in grades 4–5 and below. Questioning is mixed in grades 4–5 and unfavorable below.`},
 {k:'c',ic:'❔',c:['Which cell says "insufficient" rather than "unfavorable"?'],q:'Choose.',o:[['Concept mapping,','below grade 4'],['Drawing, below','grade 4'],['Questioning, below','grade 4']],say:`<b>Concept mapping below grade 4:</b> too little evidence, so no verdict; that is different from evidence that it does not work.`},
 {k:'d',ic:'🧭',c:['Why do predicting and testing work earlier than questioning','and drawing, according to Brod?'],q:'Choose.',o:[['They mainly need retrieval;','the others need diagnostic mediators'],['They are easier to','test in classrooms'],['They need more','metacognition']],say:`<b>Retrieval versus constructing mediators:</b> a guess or answer comes from what you know; a good question or drawing must be designed as a tool for later retrieval (tentative).`},
 {k:'e',ic:'🗄️',c:['Why does Table 1 probably overestimate how well','the strategies work?'],q:'Choose.',o:[['Studies without effects are','less likely to be published'],['Effects were measured','after a long delay'],['Effect sizes were','not reported']],say:`<b>The file-drawer problem:</b> the table rests mostly on published studies, and on few studies per cell.`}];
SEQ('glsTableScene','glsTableOut',{title:'Table 1: which strategy for what age?',hook:'Hook: read across, read down',unit:'Question',
 draw(S){let s='';['university','secondary','grades 4–5','below 4'].forEach((h,j)=>{s+=`<text x="${236+j*104}" y="62" ${mid} font-size="10.5" font-weight="700" fill="#6b7280">${h}</text>`});
  T.forEach((r,i)=>{const on=DONE(S,KEY[r[0]])||S.end,y=70+i*27;s+=`<text x="20" y="${y+16}" font-weight="700" font-size="11" fill="#34466b">${r[0]}</text>`;r[1].forEach((c,j)=>{const z=C[c];s+=BX(188+j*104,y,96,22,on?z[2]:'#fff',on?z[1]:'#c9cfd9',1.2,6)+`<text x="${236+j*104}" y="${y+15}" ${mid} font-size="10" font-weight="700" fill="${on?z[1]:'#b0b6bf'}">${on?z[0]:'?'}</text>`})});
  s+=PIL(14,238,300,DONE(S,'d')?'🧭 retrieval vs diagnostic mediators':'why the difference: ?',DONE(S,'d')?'#6d5a9e':'#b0b6bf',DONE(S,'d')?'#efeaf7':'#fff')+PIL(326,238,300,DONE(S,'e')?'🗄️ tentative: file-drawer problem':'how certain: ?',DONE(S,'e')?'#c0392b':'#b0b6bf',DONE(S,'e')?'#fbecea':'#fff');
  return s},top:268,
 rounds:R,end:['All six work at university; testing and predicting work at every age;','questioning and drawing only later. The table is tentative.'],
 endOut:`<b>🏁 Redrawn from Table 1 (p. 1298).</b> Read across for a strategy's age pattern, down for what works at one age.`,extras:[]});
})();

/* ---------- step 8 · support ---------- */
ACT('glsSupScene',{title:'Turn the support dial',hook:'Hook: enough support to generate, not so much that nothing is generated',role:'👩‍🏫 You adapt generative strategies to your pupils.',unit:'Case',
 meters:[['gen','🧩 Still generative','#6d5a9e'],['ok','✅ Pupils can do it','#2f8a57']],start:{gen:50,ok:35},
 R:[{ic:'🗺',c:['A grade 4 class struggles to build concept maps about plants. (our case)'],q:'What do you do?',concept:'Partial maps.',o:[
  [['Give a map with some links missing to fill in'],{ok:20,gen:5},['Support frees capacity but keeps the generation.'],1],
  [['Give the complete map to study'],{ok:10,gen:-25},['A complete map is no longer generative.'],0],
  [['Drop maps for this age forever'],{gen:-10},['Support can make it workable.'],0]]},
 {ic:'❤️',c:['Sixth graders draw a diagram of the heart from a text. (after Van Meter et al., 2006)'],q:'Which support do you add?',concept:'Metacognitive prompts.',o:[
  [['Prompt them to compare their drawing with a given illustration'],{ok:15,gen:5},['A metacognitive prompt likely compensated for weaker monitoring and gave the largest gains.'],1],
  [['Let them trace the illustration'],{gen:-20},['Tracing is not generative.'],0],
  [['No support at all'],{ok:-10},['Younger learners need help monitoring.'],0]]},
 {ic:'📱',c:['Your study app is for 8-year-olds. (our case)'],q:'Which two strategies are the safest core?',concept:'Age-proof strategies.',o:[
  [['Practice testing and predicting'],{ok:15,gen:10},['Testing and predicting seem effective already in lower elementary school; the others','need older users or heavy support.'],1],
  [['Self-explanation and concept maps'],{ok:-10},['These need older learners or heavy support.'],0],
  [['Highlighting and rereading'],{gen:-15},['Not generative.'],0]]}],
 end:['Support should free capacity, not remove the generating.','Choose by each learner\'s prerequisites; age is only a crude proxy.']});


Object.assign(TT,{
'gls-1':{fit:'The theme asks which studying works. Brod adds: for whom, at which age.',
 key:'A <b>generative learning strategy</b> makes learners produce something meaningful beyond the given information; all six reviewed work at university, not all for children.',
 think:'Cooking with what is in the fridge (generating) versus reheating a ready meal (not generating).',
 tip:'Practice testing counts as generative, even with wrong answers; summarizing and enacting are left out.'},
'gls-2':{fit:'The meeting asks how development shapes strategy use. This step gives the vocabulary.',
 key:'<b>Production, mediation and utilization deficiencies</b> shrink as <b>knowledge, executive functions and metacognition</b> grow.',
 think:'A child with a tool box: not opening it (production), not able to use the tools (mediation), using them clumsily (utilization).',
 tip:'Mediation = no benefit even when prompted; production = not using it spontaneously.'},
'gls-3':{fit:'The meeting asks how concept mapping can be adapted for different learners.',
 key:'Concept mapping works from grade 4 at every age (<b>0.72 SDs</b>), but younger learners need <b>partly built maps</b>.',
 think:'Training wheels: same bike, different support for different riders.',
 tip:'High-school students did better with high-coherence maps, university students with low-coherence maps (an interaction).'},
'gls-4':{fit:'The theme asks which strategies help children. Explaining is the middle case.',
 key:'Explaining helps on average (<b>0.55; 0.41</b> with equal time), but evidence for elementary-school children is <b>mixed</b>.',
 think:'Explaining a joke requires understanding why it is funny: harder for a young child than laughing at it.',
 tip:'Watch for time on task: equating it shrinks the effect.'},
'gls-5':{fit:'The theme asks what works for young learners. These two strategies do.',
 key:'<b>Predicting</b> and <b>practice testing</b> seem to work from the early grades, probably because they mainly need retrieving what you know (Brod\'s tentative explanation).',
 think:'Guessing the end of a film before it ends, and quizzing yourself on song lyrics: anyone can do it.',
 tip:'Testing: 0.50 SDs versus restudy, similar at all ages; the forward testing effect only in older learners.'},
'gls-6':{fit:'The theme asks why some strategies fail for children. These two show it.',
 key:'<b>Questioning</b> and <b>drawing</b> need metacognition and analogical reasoning, so they work late and need strong support.',
 think:'Asking a good question in a lecture is only possible once you know what you don\'t know.',
 tip:'Only sixth, not fourth graders benefited from drawing, even with support and equal prior knowledge.'},
'gls-7':{fit:'The meeting asks how development influences the effectiveness of strategies.',
 key:'<b>Table 1</b>: all favorable at university; testing and predicting at every age. Likely reason: <b>retrieval</b> versus constructing <b>diagnostic mediators</b>.',
 think:'Answering a quiz versus writing the quiz: the second needs you to know what matters.',
 tip:'"Insufficient" (too little evidence) is not "unfavorable" (evidence that it does not work); the table is tentative.'},
'gls-8':{fit:'The meeting asks how strategies can be adapted for different learners.',
 key:'Give <b>partial material</b> or <b>metacognitive prompts</b>, but leave something to generate; choose by <b>prerequisites</b>, not age.',
 think:'A crossword with some letters filled in is still a puzzle; with all letters filled in, it is just reading.',
 tip:'Too much support makes a strategy non-generative.'}
});
Object.assign(GLOSS,{
gls:['Generative learning strategy','An activity in which learners create something meaningful of their own that goes beyond what they were given (Brod, 2021).'],
prk:['Prior knowledge','What a learner already knows about a topic, which new information can be linked to.'],
prod:['Production deficiency','Not spontaneously applying an appropriate learning strategy.'],
medd:['Mediation deficiency','Not profiting from a strategy even when prompted or trained to use it.'],
util:['Utilization deficiency','Using a strategy spontaneously, but gaining less from it than older learners.'],
ef:['Executive functions','Working memory, inhibition and shifting; they underlie reasoning and revising mental models.'],
meta:['Metacognition','Monitoring your own understanding and controlling (adjusting) how you learn.'],
es:['Effect size (SDs)','How far the average learner moves, in standard deviations; around 0.5 is medium, 0.8 large.'],
ptest:['Practice testing','Repeatedly answering questions about earlier material to strengthen memory (retrieval practice).'],
fde:['File-drawer problem','Studies without an effect are less often published, so reviews tend to overestimate effects.']
});
