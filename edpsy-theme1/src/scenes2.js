/* ================= THEME 1 · READING 2 · GENERATIVE LEARNING BY AGE (Brod, 2021) ================= */

/* ---------- step 1 · is it generative? ---------- */
(function(){
const R=[
 {k:'a',ic:'🧪',lab:'self-quiz on flashcards',c:['Lucas covers the answers on his flashcards and tries to','recall each one, sometimes wrongly.'],pick:'y',cue:'Tap: generative, or not generative?',say:`<b>Generative:</b> generating answers (practice testing) counts, even when the answer is wrong.`},
 {k:'b',ic:'🖍️',lab:'highlights key terms',c:['Mia highlights the key terms in her biology chapter.'],pick:'n',cue:'Tap: generative, or not generative?',say:`<b>Not generative:</b> highlighting requires activity but produces nothing new (an active strategy in ICAP terms).`},
 {k:'c',ic:'🔮',lab:'guesses before reading',c:['Before reading about volcanoes, Ali writes what he thinks','will happen when two plates collide.'],pick:'y',cue:'Tap: generative, or not generative?',say:`<b>Generative:</b> a prediction is produced from prior knowledge before the information is given.`},
 {k:'d',ic:'📝',lab:'shortens the text',c:['Sara condenses each paragraph into one sentence, using the','text\'s own words.'],pick:'n',cue:'Tap: generative, or not generative?',say:`<b>Not generative here:</b> summarizing that only condenses or paraphrases adds nothing new. (Brod leaves summarizing out because it is so often like this.)`},
 {k:'e',ic:'✏️',lab:'draws the water cycle',c:['After reading about the water cycle, Adam draws it with','arrows showing what happens where.'],pick:'y',cue:'Tap: generative, or not generative?',say:`<b>Generative:</b> translating the text into a picture of spatial relations goes beyond the words given.`},
 {k:'f',ic:'🗣️',lab:'reads the text aloud',c:['Emma reads the whole chapter aloud to herself.'],pick:'n',cue:'Tap: generative, or not generative?',say:`<b>Not generative:</b> nothing is produced beyond the text itself.`}];
SEQ('glsDefScene','glsDefOut',{title:'Does the learner produce something new?',hook:'Hook: beyond the information given',unit:'Activity',
 draw(S){return BIN2(S,R,['y','n'],['💡 Generative','📄 Not generative'],['produces something meaningful and new','active or passive, nothing new'],['#2f8a57','#7d8799'],['#e2f1e6','#f1f2f4'],56,180)+`<text x="320" y="256" ${mid} class="t-s">Our examples · definition on p. 1296</text>`},
 rounds:R,end:['A generative strategy produces something meaningful beyond what was','given: an answer, a prediction, a map, an explanation, a question, a drawing.'],
 endOut:`<b>🏁 The six strategies reviewed:</b> concept maps, explanations, predictions, questions, answers (practice testing) and drawings.`,extras:[]});
})();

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
(function(){
const R=[
 {k:'b',ic:'📊',c:['Bisra et al. (2018): self-explanation versus no instruction to','explain. Then only studies that equated time on task.'],q:'What happens to the effect?',o:[['It drops: 0.55 to','0.41 SDs'],['It rises: 0.41 to','0.55 SDs'],['It disappears']],say:`<b>0.55 overall, 0.41 time-equated:</b> part of the gain may come from simply spending longer.`},
 {k:'a',ic:'🎒',c:['Bisra et al.: elementary 0.48, high school 0.43, university','0.61 SDs. Why are these probably too high?'],q:'Choose.',o:[['Most of these studies did','not equate time on task'],['The children were too','young to be tested'],['The studies used','standardized tests only']],say:`<b>Time on task:</b> most studies in this comparison did not control it, so the effects are overestimated.`},
 {k:'r',ic:'➗',c:['Maths self-explanation prompts (Rittle-Johnson et al., 2017):','did elementary-school studies show lasting benefits?'],q:'Choose.',o:[['No, none of them did'],['Yes, all of them did'],['Yes, but only for','fifth graders']],say:`<b>None</b> of the elementary-school studies showed lasting effects on conceptual knowledge (short-term effect overall 0.33).`},
 {k:'m',ic:'⚖️',c:['Grades 2–4: self-explaining versus solving extra problems','in the same time (McEldoon et al., 2013).'],q:'Predict.',o:[['No difference'],['Self-explaining clearly','better'],['Extra problems','clearly better']],say:`<b>No difference</b> against the time-equated control, which is itself generative. Against fewer problems, explaining won.`},
 {k:'g',ic:'🔍',c:['Around which age can children consistently draw inferences','from deep structural similarity?'],q:'Choose.',o:[['Around age 9'],['Around age 5'],['Around age 14']],say:`<b>Around age 9</b> (Gentner &amp; Toupin, 1986), which should limit explanations based on underlying properties.`}];
SEQ('glsExplScene','glsExplOut',{title:'Explaining: who benefits?',hook:'Hook: watch the time on task',unit:'Study',
 draw(S){return ROWS(S,[['b','📊 Meta-analysis','0.55 SDs; 0.41 with equal time','#34466b','#e3ecf7',170,'effect: ?'],['a','🎒 By age','0.48 · 0.43 · 0.61, likely overestimated','#a8854a','#f6eedd',170,'why too high: ?'],['r','➗ Maths','0.33 short-term; no lasting effect in elementary','#c0392b','#fbecea',170,'lasting: ?'],['m','⚖️ Grades 2–4','= extra problems in equal time','#7d8799','#f1f2f4',170,'result: ?'],['g','🔍 Reasoning','deep analogies from about age 9','#6d5a9e','#efeaf7',170,'age: ?']],56,32,6)+`<text x="320" y="252" ${mid} class="t-s">Studies as reported on pp. 1302–1303</text>`},
 rounds:R,end:['Explaining helps on average, but less clearly for young children; the','benefit likely grows with reasoning and accessible knowledge.'],
 endOut:`<b>🏁 Table 1 row:</b> favorable at university and secondary school, mixed in grades 4–5 and below.`,extras:[]});
})();

/* ---------- step 5 · predicting and testing ---------- */
(function(){
const R=[
 {k:'p',ic:'🔮',c:['Second graders guess an answer before seeing the correct','fact, or just see the fact (Marsh et al., 2012).'],q:'Predict.',o:[['Guessing first improved','memory'],['Seeing it directly was','better'],['No difference at','this age']],say:`<b>Guessing first helped:</b> predicting works already in lower elementary school.`},
 {k:'e',ic:'🧒',c:['Grades 4–5 and university students generate a prediction','or an example before seeing a fact.'],q:'Who learned more after predicting than after an example?',o:[['The children'],['The university students'],['Both groups equally']],say:`<b>The children:</b> students learned equally in both conditions; children gained more from predicting (Breitwieser &amp; Brod, 2020).`},
 {k:'f',ic:'🔁',c:['Guessing the second word of a pair helped more with age','(preschool to grade 3). Why?'],q:'Choose.',o:[['Older children could better use','feedback and inhibit wrong guesses'],['Older children made more','correct guesses'],['Older children studied','for longer']],say:`<b>Feedback processing:</b> with age, children used corrective feedback better and suffered less interference (Carneiro et al., 2018).`},
 {k:'t',ic:'🧪',c:['Practice testing versus restudying (Rowland, 2014).'],q:'Predict the effect size.',o:[['About 0.50 SDs'],['About 0.10 SDs'],['About 1.50 SDs']],say:`<b>0.50 SDs</b> against restudying; 0.60 to 0.70 when no-activity controls are included (Adesope &amp; Trevisan, 2017).`},
 {k:'g',ic:'🎒',c:['Does the testing effect differ between elementary, secondary','and post-secondary students?'],q:'Choose.',o:[['Negligibly'],['Strongly: only adults','benefit'],['Strongly: children','benefit most']],say:`<b>Negligible differences,</b> and independent of prior knowledge: testing works at all ages.`},
 {k:'w',ic:'➡️',c:['Forward testing effect: does testing earlier material help','learn new material in lower-elementary children?'],q:'Choose.',o:[['No, only in older children','and adults'],['Yes, as in adults'],['Yes, even more','than in adults']],say:`<b>Not in lower elementary:</b> young children struggle to block interference from earlier material (Aslan &amp; Bäuml, 2016).`}];
SEQ('glsEarlyScene','glsEarlyOut',{title:'Guess first, retrieve often',hook:'Hook: the strategies that work early',unit:'Study',
 draw(S){return ROWS(S,[['p','🔮 Predict','works from grade 2 (Marsh et al.)','#2f8a57','#e2f1e6',150,'grade 2: ?'],['e','🧒 Predict','children gain more than from examples','#2f8a57','#e2f1e6',150,'who gains: ?'],['f','🔁 Feedback','using feedback improves with age','#a8854a','#f6eedd',150,'why: ?'],['t','🧪 Test','0.50 vs restudy; 0.60–0.70 overall','#34466b','#e3ecf7',150,'effect: ?'],['g','🎒 Test','works at all ages, any prior knowledge','#34466b','#e3ecf7',150,'ages: ?'],['w','➡️ Forward','only older children and adults','#c0392b','#fbecea',150,'young: ?']],52,28,5)+`<text x="320" y="262" ${mid} class="t-s">Studies as reported on pp. 1303–1308</text>`},
 rounds:R,end:['Predicting and testing work early because they mainly need retrieving','what you know; using feedback improves with age.'],
 endOut:`<b>🏁 Table 1:</b> predicting and testing are favorable in all four age groups.`,extras:[]});
})();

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
(function(){
const R=[
 {k:'a',ic:'🗺️',c:['A grade 4 class struggles to build concept maps about','plants (our case).'],q:'What fits the review best?',o:[['Give a map with some links','missing to fill in'],['Give the complete map','to study'],['Drop concept maps','entirely']],say:`<b>Partial map:</b> support frees capacity but keeps the generation. A complete map is no longer generative.`},
 {k:'b',ic:'✏️',c:['Sixth graders draw a diagram of the heart from a text (our','case, after Van Meter et al., 2006).'],q:'Which support fits?',o:[['Prompt them to compare their','drawing with a given illustration'],['Give them the finished','drawing instead'],['Let them draw','without any prompt']],say:`<b>A metacognitive prompt:</b> comparing with an illustration compensated for weaker monitoring and gave the largest gains.`},
 {k:'c',ic:'❓',c:['A teacher gives third graders full question sheets to fill','in, so they no longer think of questions at all (our case).'],q:'What is the problem?',o:[['It is no longer generative'],['It is too generative'],['Nothing: more support','is always better']],say:`<b>Too much support:</b> if learners need not retrieve or generate anything, the strategy stops being generative and is unlikely to help.`},
 {k:'d',ic:'👧',c:['Two 8-year-olds: one has strong reasoning and rich','knowledge, the other does not (our case).'],q:'What does Brod suggest?',o:[['Choose strategies on each','learner\'s prerequisites'],['Use the same strategy,','since they are the same age'],['Wait until both','are 10']],say:`<b>Individualized selection:</b> age is only a crude proxy for knowledge, cognitive and metacognitive capacities.`},
 {k:'e',ic:'📱',c:['Your study app is for 8-year-olds (our case).'],q:'Which two strategies are the safest core?',o:[['Practice testing and','predicting'],['Questioning and','drawing'],['Concept maps built','from scratch']],say:`<b>Testing and predicting</b> are favorable at every age; the others need older users or heavy support.`}];
SEQ('glsSupScene','glsSupOut',{title:'Turn the support dial',hook:'Hook: support, but keep it generative',unit:'Case',
 draw(S){let s=BX(40,96,150,18,'#fbecea','none',0,9)+BX(190,96,260,18,'#e2f1e6','none',0,0)+BX(450,96,150,18,'#fbecea','none',0,9);
  s+=`<text x="40" y="140" font-size="10.5" fill="#c0392b">too little support: child cannot do it</text><text x="600" y="140" text-anchor="end" font-size="10.5" fill="#c0392b">too much: nothing left to generate</text><text x="320" y="70" ${mid} font-size="11" font-weight="700" fill="#2f8a57">the sweet spot: support + the key generation left</text>`;
  if(DONE(S,'a')||DONE(S,'b')||S.end)s+=`<path d="M320 84 L320 124" stroke="#2f8a57" stroke-width="4" stroke-linecap="round"/><circle cx="320" cy="105" r="9" fill="#2f8a57"/>`;
  [['a','🗺️ partial map'],['b','✏️ compare prompt'],['c','❓ full sheets: not generative'],['d','👧 by prerequisites, not age'],['e','📱 testing + predicting']].forEach((r,i)=>{s+=PIL(14+(i%3)*206,166+Math.floor(i/3)*34,198,DONE(S,r[0])?r[1]:'?',DONE(S,r[0])?(r[0]==='c'?'#c0392b':'#2f8a57'):'#b0b6bf',DONE(S,r[0])?(r[0]==='c'?'#fbecea':'#e2f1e6'):'#fff')});
  return s+`<text x="320" y="252" ${mid} class="t-s">Our cases · support and limits from pp. 1312–1313</text>`},
 rounds:R,end:['Give younger learners part of the material or a metacognitive prompt,','but leave them something to generate; choose by prerequisites, not age.'],
 endOut:`<b>🏁 Brod's conclusion:</b> knowing each strategy's prerequisites helps educators pick the best strategy and support for each student.`,extras:[]});
})();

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
