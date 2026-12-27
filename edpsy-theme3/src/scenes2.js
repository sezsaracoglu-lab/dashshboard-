/* ================= THEME 3 · READING 2 · SELF-REGULATED LEARNING IN READING (Thiede & de Bruin, 2017) ================= */
/* ---------- step 2 · Table 8.1 ---------- */
(function(){
const PRED=[7,7,6,5,3],ACT={1:[7,7,6,5,3],2:[4,4,3,2,0],3:[3,5,6,7,7],4:[0,2,3,4,4]},RES={1:['bias 0','relative +1.0'],2:['bias +3','relative +1.0'],3:['bias 0','relative −1.0'],4:['bias +3','relative −1.0']};
const OPT=[['Bias 0','relative +1.0'],['Bias +3','relative +1.0'],['Bias 0','relative −1.0'],['Bias +3','relative −1.0']];
const opt=n=>[OPT[n-1]].concat(OPT.filter((_,j)=>j!==n-1));
const R=[
 {k:'s1',ic:'1️⃣',c:['Student 1 predicted 7, 7, 6, 5, 3 and scored 7, 7, 6, 5, 3.','Average gap between prediction and score? Same order?'],q:'Her absolute and relative accuracy:',o:opt(1),say:`<b>Perfect on both.</b> No bias (average predicted = average actual) and perfect relative accuracy: the rank order of her predictions equals the rank order of her scores (+1.0).`},
 {k:'s2',ic:'2️⃣',c:['Student 2 predicted 7, 7, 6, 5, 3 and scored 4, 4, 3, 2, 0.'],q:'Her absolute and relative accuracy:',o:opt(2),say:`<b>Over-confident, but a perfect ranker.</b> Every score is 3 below her prediction: bias +3, poor absolute accuracy. Yet her predictions put the texts in exactly the right order: relative accuracy +1.0.`},
 {k:'s3',ic:'3️⃣',c:['Student 3 predicted 7, 7, 6, 5, 3 and scored 3, 5, 6, 7, 7.'],q:'Her absolute and relative accuracy:',o:opt(3),say:`<b>No bias, but backwards.</b> Over-confident on texts 1 and 2, under-confident on texts 4 and 5; the errors cancel, so bias 0. But her ranking is the exact opposite of her scores: relative accuracy −1.0. She would reread the wrong texts.`},
 {k:'s4',ic:'4️⃣',c:['Student 4 predicted 7, 7, 6, 5, 3 and scored 0, 2, 3, 4, 4.'],q:'Her absolute and relative accuracy:',o:opt(4),say:`<b>Poor on both:</b> bias +3 and relative accuracy −1.0. Together the four students show that the two kinds of accuracy are independent (orthogonal).`},
 {k:'dk',ic:'📚',c:['Griffin, Jee and Wiley (2009) studied how domain knowledge','(knowing a lot about the subject) affects accuracy.'],q:'Which kind of accuracy did it influence?',o:[['Absolute accuracy,','not relative'],['Relative accuracy,','not absolute'],['Both kinds','equally']],say:`<b>Absolute only.</b> A variable can influence one kind of accuracy and not the other, so researchers must say which kind they study. This is why the two must be kept apart.`},
 {k:'fo',ic:'🎯',c:['The chapter chooses one kind of accuracy for the rest of its review.'],q:'Which one, and why does it matter for rereading?',o:[['Relative: it tells which','texts to reread'],['Absolute: it shows','over-confidence'],['Neither: it uses','test scores only']],say:`<b>Relative accuracy.</b> The chapter focuses on relative accuracy from here on. Our reasoning for why it fits regulation: to choose what to reread, a reader needs to know which texts she understood less well, not her exact score.`}];
SEQ('accScene','accOut',{title:'Table 8.1: four students, five texts',hook:'Absolute = how much · relative = which one',unit:'Student',
 draw(S){const g=S.got;let s='';[1,2,3,4].forEach((n,j)=>{const x=12+(j%2)*312,y=56+Math.floor(j/2)*96,on=g['s'+n]||S.end;
  s+=BX(x,y,304,90,on?'#fff':'#fff',on?'#34466b':'#c9cfd9',on?1.8:1.3,12)+`<text x="${x+10}" y="${y+17}" font-weight="700" font-size="11.5" fill="#34466b">Student ${n}</text>`+(on?`<text x="${x+294}" y="${y+17}" text-anchor="end" font-weight="700" font-size="11" fill="#2f8a57">${RES[n][0]} · ${RES[n][1]}</text>`:`<text x="${x+294}" y="${y+17}" text-anchor="end" font-size="11" fill="#9aa3ad">accuracy ?</text>`);
  for(let t=0;t<5;t++){const bx=x+20+t*56,base=y+84,sc=7.5;const hp=PRED[t]*sc,ha=ACT[n][t]*sc;
   s+=`<rect x="${bx}" y="${base-hp}" width="18" height="${hp}" fill="#f6eedd" stroke="#c9a96e"/><rect x="${bx+20}" y="${base-ha}" width="18" height="${Math.max(ha,1)}" fill="#34466b"/><text x="${bx+19}" y="${base+0}" ${mid} font-size="10.5" fill="#6b7280" dy="0"></text>`}
});
  s+=`<rect x="200" y="246" width="12" height="10" fill="#f6eedd" stroke="#c9a96e"/><text x="216" y="255" font-size="10.5" fill="#6b7280">predicted</text><rect x="290" y="246" width="12" height="10" fill="#34466b"/><text x="306" y="255" font-size="10.5" fill="#6b7280">actual · texts 1 to 5 in each panel</text>`;
  return s},
 rounds:R,end:['Absolute accuracy asks whether your confidence has the right size; relative','accuracy asks whether you can tell your better and worse texts apart.'],
 endOut:`<b>🏁 Two independent kinds of accuracy</b> (Dunlosky &amp; Thiede, 2013). Absolute accuracy is reported as confidence bias (average predicted minus average actual); relative accuracy as the correlation within one person between predicted and actual scores across texts. In each panel the five pairs of bars are texts 1 to 5.`,
 extras:[['📏 The standard method',`Glenberg and Epstein (1985): participants read a series of short texts, judge their understanding of each, and then answer an inference question for each text. Metacomprehension accuracy is how well the judgments relate to the test performance.`]]});
})();

/* ---------- step 3 · cues and levels ---------- */
(function(){
const BK=[{k:'best',ic:'💡',nm:['Best clue'],q:['Can I explain it?'],sub:['comprehension-based'],c:'#2f8a57',f:'#e2f1e6'},{k:'oth',ic:'❔',nm:['Other clues'],q:['Knowledge, interest,','recall'],sub:['less accurate'],c:'#a8854a',f:'#f6eedd'},{k:'surf',ic:'🪞',nm:['Surface clue'],q:['How the text','looked or felt'],sub:['least accurate'],c:'#c0392b',f:'#fbecea'}];
BK.forEach((t,i)=>{t.x=330;t.y=56+i*66;t.w=298;t.h=60});
const LV=[['sm','🧠','Situation model','text + prior knowledge, inferences'],['tb','🔗','Textbase','propositions and their links'],['lx','🔤','Surface (lexical)','the words and phrases']];
const R=[
 {k:'c1',ic:'🗣️',c:['"I could explain the main idea to a friend without looking."'],pick:'best',say:`<b>💡 Comprehension-based cue</b> (type A: the ability to explain meaning). Students who judged by whether they could understand or explain the text were more accurate than students using any other cue (Thiede et al., 2010).`},
 {k:'c2',ic:'📄',c:['"The text was short and easy to read, so I got it."'],pick:'surf',say:`<b>🪞 Surface-feature cue</b> (type E: difficulty, ease of processing, length, vocabulary). Students who leaned on features of the text itself judged less accurately than the others.`},
 {k:'c3',ic:'📚',c:['"I already knew a lot about this topic."'],pick:'oth',say:`<b>❔ Prior knowledge</b> (type C). Judgments are influenced by prior knowledge or domain familiarity, but accuracy was greater for students who used comprehension-based cues than for those who used other cues.`},
 {k:'c4',ic:'✨',c:['"The topic was really interesting to me."'],pick:'oth',say:`<b>❔ Interest</b> (type D), one of the five cue types students reported. Not the comprehension-based cue that went with the best accuracy.`},
 {k:'c5',ic:'🧾',c:['"I can still remember lots of the details."'],pick:'oth',say:`<b>❔ Recall</b> (type B: the ability to recall information about the text). It influences judgments, but comprehension tests depend mainly on the situation model, and recalling details is not the same as being able to explain.`},
 {k:'c6',ic:'🔤',c:['"I knew all the words, nothing difficult in the vocabulary."'],pick:'surf',say:`<b>🪞 Surface feature</b> (specific vocabulary, part of type E). It reflects the lexical level, not the situation model.`},
 {k:'lv',ic:'🧠',c:['Comprehension tests ask for inferences.'],q:'Which level of the text mainly determines your score?',o:[['The situation','model'],['The textbase'],['The surface','(lexical) level']],set:{lv:1},say:`<b>The situation model</b> (Kintsch, 1988): text information connected to your prior knowledge and used to draw inferences. Performance on comprehension tests depends largely on it (McNamara et al., 1996), so judgments based on situation-model cues should be more accurate.`},
 {k:'vl',ic:'⚖️',c:['Van Loon et al. (2014) measured how predictive each cue is (diagnosticity)','and how strongly readers rely on it (utilization).'],q:'Which explained differences in accuracy more?',o:[['Cue utilization','(what readers rely on)'],['Cue diagnosticity','(what predicts the test)']],say:`<b>Utilization.</b> Differences in accuracy were explained more by which cues readers actually used than by how diagnostic the cues were. So the job is to get readers to <b>use</b> the good cues.`}];
SEQ('cueScene','cueOut',{title:'What tells you that you understood a text?',hook:'Hook: explain it, do not just feel it',unit:'Reader',cue:'Tap the basket where this clue belongs',
 draw(S){const op=openSet(S,R);let s=`<text x="160" y="70" ${mid} class="t-b" font-size="11.5">THREE LEVELS (Kintsch, 1988)</text>`;
  LV.forEach((l,j)=>{const y=80+j*58,hl=(S.lv||S.end)&&j===0;s+=BX(12+j*14,y,296-j*28,50,j===0?'#e2f1e6':'#f7f5f0',hl?'#2f8a57':'#d8d3c6',hl?2.2:1.2,12)+`<text x="${34+j*14}" y="${y+31}" ${mid} font-size="18">${l[1]}</text><text x="${54+j*14}" y="${y+21}" font-weight="700" font-size="11.5" fill="#34466b">${l[2]}</text><text x="${54+j*14}" y="${y+37}" font-size="10.5" fill="#6b7280">${l[3]}</text>`});
  s+=`<text x="160" y="258" ${mid} font-size="10.5" fill="#6b7280">deeper ▲ · comprehension tests depend on the top level</text>`;
  BK.forEach(t=>{const on=op.has(t.k)||S.end,pick=S.r&&S.r.pick&&!S.ans&&!S.end;s+=`<g ${S.z(t.k)}>`+BX(t.x,t.y,t.w,t.h,on?t.f:'#fff',on?t.c:(pick?'#34466b':'#c9cfd9'),on?2.2:1.5,12,(!on&&pick)?'stroke-dasharray="6 4"':'')+`<text x="${t.x+26}" y="${t.y+38}" ${mid} font-size="20">${t.ic}</text>`+(on?`<text x="${t.x+50}" y="${t.y+26}" font-weight="700" font-size="12.5" fill="${t.c}">${t.nm[0]}</text><text x="${t.x+50}" y="${t.y+44}" font-size="10.5" fill="#6b7280">${t.q.join(' ')} · ${t.sub[0]}</text>`:TL(t.x+50,t.y+(t.q.length>1?26:35),t.q,'font-weight="700" font-size="11.5" fill="#34466b"',15))+'</g>'});
  return s},
 rounds:R,end:['Judgments are only as good as their clues: the best clue is whether you','can explain the text, because tests depend on the situation model.'],
 endOut:`<b>🏁 Cue-utilization</b> (Koriat, 1997) plus <b>construction-integration</b> (Kintsch, 1988): judgments are inferred from cues, and cues from the situation model are diagnostic of comprehension tests. The three baskets are our way of showing the result of Thiede et al. (2010): comprehension-based cues best, surface cues worst.`,
 extras:[['🗂️ The five cue types',`From 30 cues reported by college students (Thiede et al., 2010): (A) ability to explain meaning; (B) ability to recall information; (C) prior knowledge of the topic; (D) interest in the topic; (E) features of the text, including difficulty, ease of processing, length and vocabulary.`]]});
})();

/* ---------- step 4 · delayed retrieval ---------- */
PRED('delScene',{title:'Predict: test yourself before judging, but later',hook:'Hook: delay makes the cues diagnostic',role:'Thiede &amp; de Bruin (2017)',
 R:[{c:['Six texts. A control group reads and judges; one group summarises each text','right after reading; another reads all six first, then summarises.'],q:'Which group judged its comprehension most accurately?',concept:'Delayed summaries.',
  o:[['The delayed-summary group',1],['The immediate-summary group',0],['The control group',0]],
  bars:[['Delayed summary',75,'#2f8a57','most accurate'],['Immediate summary',40,'#c9cfd9',''],['Control',38,'#c9cfd9','']],barNote:'Illustrative bars (Thiede &amp; Anderson, 2003).',
  say:['Accuracy was greater after delayed summaries: right after reading, well and poorly understood','texts feel alike, so the cues do not tell them apart.']},
 {c:['Thiede et al. (2005) varied two gaps: reading → writing keywords, and keywords →','judging.'],q:'Which gap turned out to be crucial?',concept:'The crucial delay.',
  o:[['Between reading and writing the keywords',1],['Between keywords and judging',0],['Neither',0]],
  bars:[['Delay before keywords',75,'#2f8a57','robust effect'],['Delay before judging',40,'#c9cfd9','']],barNote:'Illustrative bars.',
  say:['Generating keywords after a delay from reading, when textbase information had faded, produced','a robust positive effect.']},
 {c:['Students fill in a cause-and-effect diagram of a text, immediately or after a','delay; a third group makes no diagram.'],q:'Which group judged most accurately?',concept:'Delayed diagramming.',
  o:[['The delayed-diagram group',1],['The immediate-diagram group',0],['No diagram',0]],
  bars:[['Delayed diagram',72,'#2f8a57','most accurate'],['Immediate diagram',45,'#c9cfd9',''],['No diagram',40,'#c9cfd9','']],barNote:'Illustrative bars (van Loon et al., 2014).',
  say:['Delayed diagramming worked best, attributed to better use of diagnostic cues. Retrieval tasks','help from about 6th grade; they may not work in 4th grade.']}],
 end:['Self-test after a delay: summaries, keywords or diagrams.','Delay lets the textbase fade, so the cues reflect the situation model.']});


/* ---------- step 5 · building the situation model ---------- */
SPOT('sitScene',{title:'Which activity builds the deep level?',hook:'Hook: generate it, explain it, expect inference tests',
 R:[{ic:'🗺',c:['Students read texts and then judge how well they understood them.','(findings from several studies in the chapter)'],q:'Which group did NOT improve its accuracy over the control group?',concept:'Generating is crucial.',parts:[
   [['Students who constructed concept','maps while reading.'],0,['Constructing maps improved accuracy.']],
   [['Students given ready-made maps to','look at while reading.'],1,['No better than the control group: generating the map appears to be crucial.']],
   [['Students who explained each','sentence to themselves.'],0,['Self-explanation improved accuracy (Griffin, Wiley &amp; Thiede, 2008).']],
   [['Students told to expect','inference tests.'],0,['Inference expectancy improved accuracy (Thiede et al., 2011).']]]},
 {ic:'🔁',c:['College students: self-explain each sentence, read twice, or read once.','(Griffin, Wiley &amp; Thiede, 2008)'],q:'Why include the read-twice group?',concept:'A time control.',parts:[
   [['To rule out that the effect is only','due to more study time.'],1,['The read-twice group had equivalent study time, so the self-explanation advantage is not','just time.']],
   [['To show that rereading is the','best strategy.'],0,['Not the purpose.']],
   [['To test memory instead of','comprehension.'],0,['Not the purpose.']],
   [['To have a group with no','texts.'],0,['Both groups read the texts.']]]}],
 end:['Build the situation model: construct maps, self-explain, expect inference tests.','Ready-made maps do not help monitoring.']});


/* ---------- step 6 · the chain ---------- */
ORD('chainScene',{title:'Build the chain from judging to understanding',hook:'Hook: monitor, regulate, comprehend',
 R:[{q:'Order the chain shown in Thiede et al. (2003)',concept:'The chain.',items:[
   ['🎯 Link 1 · Accurate monitoring','the delayed-keyword group judged more accurately','Accurate judgment comes first.'],
   ['🔁 Link 2 · Effective regulation','they reread the less-learned texts','Regulation follows from accurate judgments.'],
   ['📈 Link 3 · Better comprehension','overall comprehension was better after rereading','Better comprehension is the result.']],
  say:['The first evidence that metacomprehension accuracy affects comprehension. Regulation (link 2)','appears early, so the link that needs help most is monitoring accuracy (link 1).']}],
 end:['Accurate monitoring → effective regulation → better comprehension.','Teachers should target monitoring accuracy.']});


/* ---------- step 7 · advice for teachers ---------- */
ALLOC('tchScene',{title:'Plan your reading lessons',hook:'Hook: improve monitoring, not rereading choices',budget:6,
 opts:[['⏳ Delayed keywords or summaries','self-testing after a delay',{acc:9,comp:3}],['🗺 Students construct concept maps','builds the situation model',{acc:8,comp:4}],['📄 Hand out ready-made maps','saves time',{acc:0,comp:1}],['🔁 Train choosing what to reread','regulation practice',{acc:0,comp:1}]],
 meters:[['acc','🎯 Monitoring accuracy','#6d5a9e'],['comp','📖 Comprehension','#2f8a57']],base:{acc:20,comp:30},
 R:[{goal:'Your students judge their understanding badly. Raise monitoring accuracy. (our example)',target:{acc:65},say:['Promote delayed self-testing and constructing maps: both improved accuracy. Ready-made maps','did not, and young students already regulate rereading well.'],hint:['Ready-made maps did not raise accuracy; the chapter says rereading choices need no training.']}],
 end:['Keep: delayed self-testing, constructed maps, tests of deep understanding.','Drop: ready-made maps, training rereading choices, fact-only tests.'],note:'The meter values are our illustration of the chapter\'s advice, not data.'});


/* ---------- teaching extras, reading 2 ---------- */
Object.assign(TT,{
'r-read-1':{fit:'The theme asks how a learner takes charge of her own learning. Reading shows the loop in action: the reader monitors her understanding and uses it to decide what to reread.',
 key:'Self-regulated reading is a loop of <b>monitoring</b> and <b>regulation</b>, and the loop is only as good as the <b>accuracy</b> of the monitoring.',
 think:'A car\'s fuel gauge. You decide when to refuel (regulation) by looking at the gauge (monitoring). If the gauge is wrong, you stop at the wrong time or run dry, however good a driver you are.',
 friend:'"When you read, you keep checking whether you understand and reread what you don\'t. That only works if your sense of \'I get it\' is right, and very often it isn\'t."',
 hook:'<b>Judge right, then reread right.</b>',
 tip:'If a question asks why monitoring matters, name the two failures: rereading the wrong texts, and stopping before the text is understood.'},
'r-read-2':{fit:'To help a learner judge her understanding better, we first need to measure how good her judgments are, and there are two different ways to be good.',
 key:'<b>Absolute accuracy</b> (is the confidence the right size?) and <b>relative accuracy</b> (can you tell your better and worse texts apart?) are <b>independent</b>. The chapter focuses on relative accuracy.',
 think:'Two judges at a baking contest. One gives every cake 3 points too many but ranks the cakes in exactly the right order (poor absolute, good relative). The other gets the average score right but ranks the worst cake first (good absolute, poor relative).',
 friend:'"You can be wrong about how well you did overall, but still know which text you understood best, or the other way round. Researchers measure both, and they don\'t go together."',
 hook:'<b>How much</b> (absolute, bias) versus <b>which one</b> (relative, correlation).',
 tip:'Table 8.1 questions: subtract average actual from average predicted for bias; compare rank orders for relative accuracy. Student 3 is the classic trap: bias 0 but relative −1.0.'},
'r-read-3':{fit:'The learner takes charge by judging her own understanding; this step explains why those judgments so often go wrong and what a good judgment is based on.',
 key:'Judgments are <b>inferred from cues</b>. Comprehension tests depend on the <b>situation model</b>, so the diagnostic cue is whether you can <b>explain</b> the text, not how easy or familiar it felt.',
 think:'Judging a cake by its icing. The surface looks perfect, but only a slice tells you whether it is baked through. "It read easily" is the icing; "I can explain it" is the slice.',
 friend:'"We guess whether we understood something from clues, like how easy it felt or how much we already knew. The only good clue is whether you can explain it, because that\'s what a comprehension test asks."',
 hook:'<b>Surface · textbase · situation model.</b> Explain it, do not just feel it.',
 tip:'Know the five cue types (explain, recall, prior knowledge, interest, text features) and which went with the best and worst accuracy. And van Loon et al. (2014): utilization explained accuracy more than diagnosticity.'},
'r-read-4':{fit:'First practical answer to "how can learners judge their understanding better?": test yourself before you judge, but only after some time has passed.',
 key:'Retrieval before judging improves accuracy <b>only after a delay</b>: then only long-term memory is left, and texts you understood poorly yield little.',
 think:'Checking whether a song stuck. Right after hearing it, you can hum every song on the album. The next day, only the ones that really stuck come back, and that is the honest test.',
 friend:'"If you want to know which texts you really understood, write a few keywords or a summary later, not right after reading. Then you notice which ones you can\'t reproduce."',
 hook:'<b>Warm memory fools you, cold memory tells the truth.</b>',
 tip:'In every retrieval study the winner is the <b>delayed</b> group: summaries (Thiede &amp; Anderson, 2003), keywords (Thiede et al., 2003), diagrams (van Loon et al., 2014). The crucial delay is between reading and retrieving.'},
'r-read-5':{fit:'Second practical answer: change how students read, so that they build the deep situation model and then judge from it.',
 key:'Reading tasks that build the situation model (<b>making</b> a concept map, <b>self-explaining</b>, <b>expecting</b> a deep test) make the right cues stand out, and accuracy improves.',
 think:'Assembling furniture with or without looking at the finished picture. Building it yourself shows you which joints you understood; looking at someone else\'s finished piece does not.',
 friend:'"If you make your own concept map, or explain each paragraph to yourself, or know the test will ask you to explain, you get better at knowing what you really understood."',
 hook:'<b>Make the map · explain it · expect the deep test.</b>',
 tip:'Remember the controls: a group given ready-made maps (no better than control) and a group that read twice with equal time (self-explanation still won). Test expectancy has two results, one for each kind of test.'},
'r-read-6':{fit:'The point of better judgments is better learning. This step shows the whole chain, and which link is weak.',
 key:'Accurate monitoring → better restudy choices (discrepancy reduction) → better comprehension. <b>Regulation is in place early; monitoring is the weak link.</b>',
 think:'A GPS that knows how to route you but has a faulty location sensor. The routing (regulation) is fine; fix the sensor (monitoring) and you arrive.',
 friend:'"Even young kids reread what they don\'t know yet. The trouble is they\'re bad at knowing what they don\'t know. Fix that, and their rereading pays off."',
 hook:'<b>Judge right · reread right · understand more.</b>',
 tip:'Thiede et al. (2003) is the first evidence for the full chain. The discrepancy-reduction model predicts that harder material is restudied more.'},
'r-read-7':{fit:'The theme\'s last question is how professionals can support self-regulation. For reading the answer is specific: help students monitor, by making the test and the cues clear.',
 key:'Teachers should work on <b>monitoring</b>, not regulation: assess deep comprehension and <b>say so</b>, promote <b>delayed self-testing</b>, have students <b>make</b> maps and link them to the test.',
 think:'A driving examiner who tells candidates exactly what the exam tests. Candidates then practise the right things and know when they are ready.',
 friend:'"Teachers don\'t need to teach kids what to reread; they already do that. They need to make clear what the test asks and let kids test themselves later, so kids know what they really understand."',
 hook:'<b>Say what the test asks · test yourself later · make your own map.</b>',
 tip:'Watch for the open questions: uninformative pictures inflate judgments (especially for low performers), and calibration is worse on screen than on paper.'}
});
Object.assign(GLOSS,{
metamon:['Metacognitive monitoring','Keeping track of your own learning or understanding while you learn, for example judging whether you have understood a text.'],
metacomp:['Metacomprehension accuracy','How well a reader\'s judgments of her comprehension relate to her actual performance on comprehension tests.'],
absacc:['Absolute accuracy','Whether the size of your judgments matches the size of your performance; reported as confidence bias (average predicted minus average actual).'],
relacc:['Relative accuracy','Whether your judgments tell apart better and worse understood texts; reported as the correlation within one person between predicted and actual scores across texts.'],
cueutil:['Cue-utilization framework','Koriat\'s (1997) view that metacognitive judgments are inferred from available cues; they are accurate to the extent that the cues are diagnostic of performance.'],
sitmod:['Situation model','The deepest level of text representation (Kintsch, 1988): text information connected to prior knowledge and used to draw inferences. Comprehension tests depend largely on it.'],
discred:['Discrepancy-reduction model','The idea that students study until the gap between their current and desired level of learning is zero, so they restudy harder material more.']
});

/* ---------- reading 2 · step 1 · the loop and why accuracy matters (Lina is ours) ---------- */
(function(){
const R=[
 {k:'l1',ic:'📄',c:['Lina reads text A and feels: "Got it." In fact she understood little','of it.'],q:'What will she probably do with text A?',o:[['Stop reading it, too','early'],['Reread it until','she understands'],['Ask a friend','to explain it']],say:`<b>She stops too early.</b> Readers reread until their monitoring says the text is mastered, then stop. If the judgment says "mastered" too soon, the reader stops before she has understood.`},
 {k:'l2',ic:'📄',c:['Text B feels hard to her, but she actually understood it well.'],q:'Where will her rereading time go?',o:[['To text B, which she','already understands'],['To text A, which she','understands least'],['Nowhere: she','rereads nothing']],say:`<b>Misdirected effort.</b> She rereads the wrong text. The chapter names exactly these two failures of inaccurate monitoring.`},
 {k:'l3',ic:'🔍',c:['Lina is diligent: she always rereads what she thinks she does not','know yet.'],q:'So what is her real problem?',o:[['Her judgment of what she','understood is wrong'],['She does not reread','enough'],['She reads','too slowly']],set:{fix:1},say:`<b>The judgment, not the effort.</b> Accurate monitoring is crucial for the loop (Winne &amp; Perry, 2000). The chapter calls this <b>metacomprehension accuracy</b>: how well a reader's judgments of her understanding match how she actually scores on a test of it.`}];
SEQ('loopScene','loopOut',{title:'Lina rereads: monitor, then regulate',hook:'Hook: judge right, then reread right',unit:'Prediction',
 draw(S){const g=S.got,f=g.l3||S.end;let s='';[['📖','Read','#c9cfd9','#fff'],['🔍','Monitor',f?'#c0392b':'#34466b',f?'#fbecea':'#e3ecf7'],['🔁','Regulate','#2f8a57','#e2f1e6']].forEach((n,i)=>{const x=40+i*200;s+=BX(x,58,160,52,n[3],n[2],f&&i==1?2.4:1.6,12)+`<text x="${x+30}" y="90" ${mid} font-size="20">${n[0]}</text><text x="${x+54}" y="89" font-weight="700" font-size="12.5" fill="#34466b">${n[1]}</text>`+(i<2?`<path d="M${x+162} 84 L${x+196} 84" stroke="#c9a96e" stroke-width="3"/><path d="M${x+196} 84 l-9 -6 v12z" fill="#c9a96e"/>`:'')});
  s+=`<path d="M560 112 C560 126 120 126 120 114" fill="none" stroke="#2f8a57" stroke-width="2" stroke-dasharray="5 4"/><path d="M120 112 l-6 9 h12z" fill="#2f8a57"/>`;if(f)s+=`<text x="320" y="136" ${mid} font-weight="700" font-size="11.5" fill="#c0392b">the weak link: accuracy of monitoring</text>`;
  [['A','"Got it" ✓','understood little ✗','stops too early',g.l1],['B','"Too hard" ✗','understood well ✓','rereads it for nothing',g.l2]].forEach((t,i)=>{const x=12+i*316,on=t[4]||S.end;s+=BX(x,144,300,110,on?'#fbecea':'#fff',on?'#c0392b':'#c9cfd9',1.5,14)+`<text x="${x+16}" y="166" font-weight="700" font-size="12.5" fill="#34466b">📄 Text ${t[0]}</text><text x="${x+16}" y="188" font-size="11" fill="#6b7280">She thinks: <tspan font-weight="700" fill="#34466b">${t[1]}</tspan></text><text x="${x+16}" y="208" font-size="11" fill="#6b7280">Really: <tspan font-weight="700" fill="#34466b">${t[2]}</tspan></text><text x="${x+16}" y="236" font-weight="700" font-size="11.5" fill="${on?'#c0392b':'#9aa3ad'}">${on?'→ '+t[3]:'→ what will she do?'}</text>`});return s},
 rounds:R,end:['Readers regulate by their own judgment. If the judgment is wrong, they stop','too early or reread the wrong text: accurate monitoring is the key.'],
 endOut:`<b>🏁 The model of the chapter:</b> self-regulated reading is an interplay of monitoring and regulation, and it works well only when monitoring is accurate. The rest of the chapter asks how to measure that accuracy, why it fails, and how to improve it.`,
 extras:[]});
})();
