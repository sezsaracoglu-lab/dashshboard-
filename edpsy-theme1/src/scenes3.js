/* ================= THEME 1 · READING 3 · DISTRIBUTED PRACTICE (Gerbier & Toppino, 2015) ================= */

/* ---------- step 1 · massed or spaced ---------- */
PRED('dpQScene',{title:'Cram it, or spread it? Predict',hook:'Hook: same time, different schedule',role:'Gerbier & Toppino (2015)',
 R:[{c:['High-school vocabulary: one 30-minute session vs three 10-minute sessions over','3 days. Test after four days (Bloom &amp; Shuell, 1981).'],q:'Predict the result.',concept:'Spacing in school.',
  o:[['35% better retention after spacing',1],['No difference: same total time',0],['Better after the single session',0]],
  bars:[['Gain from spacing',35,'#2f8a57','35% better']],max:50,barNote:'As reported.',
  say:['35% better retention after spacing: the effect holds in real school tasks.']},
 {c:['Two spaced presentations versus two massed ones.'],q:'How much more effective can spacing be?',concept:'Size.',
  o:[['It can be twice as effective',1],['At most 5% better',0],['It is usually worse',0]],
  bars:[['Massed',40,'#c9cfd9',''],['Spaced',80,'#2f8a57','up to twice as effective']],barNote:'Illustrative bars (p. 50).',
  say:['Spacing can be twice as effective; the effect holds for words, pictures, texts, motor skills,','grammar, maths and more (p. 50).']},
 {c:['Fruit flies, sea slugs, bees and rodents also show the spacing effect; so do','infants (e.g., at 5 months).'],q:'What do the authors conclude?',concept:'A fundamental principle.',
  o:[['It reflects a fundamental principle of memory',1],['It is a classroom artefact',0],['It only works for adults',0]],
  bars:[['Species and ages showing it',90,'#2f8a57','very many']],barNote:'Illustrative bar.',
  say:['A fundamental principle, probably shaped by evolution, which needs a very general explanation.']}],
 end:['Same total time, spread out: much better retention.','The spacing effect appears across species and the lifespan.']});


/* ---------- step 2 · deficient processing ---------- */
(function(){
const R=[
 {k:'p',ic:'👁️',c:['Pupil size (a sign of effort) during the second presentation','of an item: massed or spaced repeat?'],q:'Where is the pupil larger?',o:[['On the spaced repeat'],['On the massed repeat'],['No difference']],say:`<b>Spaced:</b> the pupil dilates less for a massed repeat, so less effort is spent (Magliero).`},
 {k:'t',ic:'⏱️',c:['Learners choose how long to study each item.'],q:'Which repeat gets less time?',o:[['The massed repeat'],['The spaced repeat'],['Both the same']],say:`<b>The massed repeat:</b> familiarity makes it feel already learned (Shaughnessy et al.).`},
 {k:'i',ic:'🎁',c:['People get a reward for studying massed repeats harder.'],q:'What happens to the spacing effect?',o:[['It stays the same'],['It disappears'],['It reverses']],say:`<b>Undiminished:</b> part of deficient processing is involuntary (also seen in incidental learning and young children).`},
 {k:'x',ic:'🧠',c:['Faces shown four times, massed or spaced (Xue et al., 2010).','Activity in the face area drops with each repeat.'],q:'When does it drop less?',o:[['With spacing, and those faces','were recognized better'],['With massing, and those','faces were recognized better'],['Equally in both']],say:`<b>Less repetition suppression with spacing,</b> which went with better recognition.`},
 {k:'w',ic:'🔗',c:['Wagner et al. (2000): more priming went with poorer later','recognition. Does priming cause the poorer memory?'],q:'Choose.',o:[['Not shown: it is a','correlation'],['Yes, this proves it'],['No, priming improves','memory']],say:`<b>Correlation, not causation:</b> both may depend on the lag in parallel; Stark et al. did not replicate the correlations.`}];
SEQ('dpDefScene','dpDefOut',{title:'Does the quick repeat get less processing?',hook:'Hook: familiar feels finished',unit:'Study',
 draw(S){let s='';const col=(x,lab,c,bg,h)=>BX(x,182-h,120,h,bg,c,1.4,10)+`<text x="${x+60}" y="198" ${mid} font-weight="700" font-size="11.5" fill="${c}">${lab}</text>`;
  const n=['p','t','i','x'].filter(k=>DONE(S,k)).length;
  s+=col(150,'massed repeat','#c0392b','#fbecea',36)+col(370,'spaced repeat','#2f8a57','#e2f1e6',36+n*17);
  s+=`<text x="320" y="64" ${mid} font-size="11" font-weight="700" fill="#34466b">processing on the second presentation</text>`;
  s+=PIL(170,212,300,DONE(S,'w')?'🔗 but: correlation is not causation':'caveat: ?',DONE(S,'w')?'#a8854a':'#b0b6bf',DONE(S,'w')?'#f6eedd':'#fff');
  return s+`<text x="320" y="252" ${mid} class="t-s">Bars grow with each piece of evidence (our illustration) · studies pp. 50–51</text>`},
 rounds:R,end:['An immediate repeat gets less processing, partly involuntarily;','brain imaging agrees, but the link is correlational.'],
 endOut:`<b>🏁 Deficient processing:</b> priming and repetition suppression are strongest when a repeat comes too soon.`,extras:[]});
})();

/* ---------- step 3 · cells ---------- */
(function(){
const R=[
 {k:'s',ic:'🧫',c:['Mouse hippocampal slices get stimulation with 20-second','or 5-minute gaps (Scharf et al., 2002).'],q:'Which gives more LTP?',o:[['5-minute (spaced) gaps'],['20-second (massed)','gaps'],['No difference']],say:`<b>Spaced gives larger LTP.</b>`},
 {k:'a',ic:'💊',c:['Same study, plus a drug that blocks protein synthesis.'],q:'What happens to the spaced advantage?',o:[['It shrinks'],['It grows'],['It stays the same']],say:`<b>It shrinks:</b> spacing seems to work by recruiting protein synthesis (late LTP).`},
 {k:'c',ic:'🧬',c:['Rats with extra CREB (drives protein synthesis) in the','amygdala get massed fear training (Josselyn et al., 2001).'],q:'Predict.',o:[['Massed training becomes','much more effective'],['Massed training stops','working'],['No change']],say:`<b>Much more effective:</b> raising a protein-synthesis factor greatly increased what massed training produced.`},
 {k:'g',ic:'🐭',c:['Short spacing raises PP1, which reduces protein synthesis.','Mice with PP1 blocked train with short gaps (Genoux et al., 2002).'],q:'Predict.',o:[['Memory much improved'],['Memory even worse'],['Only long gaps','improve']],say:`<b>Much improved</b> with short gaps; with long gaps no difference, suggesting only short spacing involved a PP1-related deficit in protein synthesis.`},
 {k:'n',ic:'🌱',c:['Rats learn a water maze with spaced or massed trials','(Sisti et al.).'],q:'What else differed?',o:[['More newborn neurons','survived with spacing'],['Fewer neurons','survived with spacing'],['Nothing in the','brain']],say:`<b>More neuron survival</b> with spacing; in another study, retention two weeks later correlated with it.`}];
SEQ('dpCellScene','dpCellOut',{title:'What does spacing do to a synapse?',hook:'Hook: memories set like concrete',unit:'Experiment',
 draw(S){let s='';const n=['s','a','c','g','n'].filter(k=>DONE(S,k)).length,w=2+n*1.8;
  s+=`<circle cx="190" cy="120" r="48" fill="#efeaf7" stroke="#6d5a9e" stroke-width="1.5"/><text x="190" y="118" ${mid} font-size="11" font-weight="700" fill="#6d5a9e">sending</text><text x="190" y="132" ${mid} font-size="11" font-weight="700" fill="#6d5a9e">neuron</text>`;
  s+=`<circle cx="450" cy="120" r="48" fill="#efeaf7" stroke="#6d5a9e" stroke-width="1.5"/><text x="450" y="118" ${mid} font-size="11" font-weight="700" fill="#6d5a9e">receiving</text><text x="450" y="132" ${mid} font-size="11" font-weight="700" fill="#6d5a9e">neuron</text>`;
  s+=`<path d="M238 120 L402 120" stroke="#2f8a57" stroke-width="${w}" stroke-linecap="round"/><text x="320" y="${108-w/2}" ${mid} font-size="10.5" fill="#2f8a57" font-weight="700">connection strength (LTP)</text>`;
  [['s','LTP ↑'],['a','needs proteins'],['c','CREB'],['g','PP1 brake'],['n','neurons survive']].forEach((r,i)=>{s+=PIL(14+i*124,190,116,DONE(S,r[0])?r[1]:'?',DONE(S,r[0])?'#2f8a57':'#b0b6bf',DONE(S,r[0])?'#e2f1e6':'#fff')});
  return s+`<text x="320" y="250" ${mid} class="t-s">Our illustration · studies as reported on pp. 51–52 (animals and cells)</text>`},
 rounds:R,end:['Spacing recruits the slow, protein-dependent processes that make','memories last; massing can put a brake on them.'],
 endOut:`<b>🏁 Cellular level:</b> spacing triggers a cascade of processes that massing does not (mostly animal and cell evidence).`,extras:[]});
})();

/* ---------- step 4 · days ---------- */
(function(){
const R=[
 {pick:'m',k:'d',ic:'🙈',lab:'deficient processing',c:['Deficient processing (less processing of a familiar repeat).'],cue:'Stronger with a gap of minutes, or of days?',say:`<b>Minutes:</b> after 24 hours it is much weaker or absent.`},
 {pick:'d',k:'f',ic:'🫥',lab:'forgetting',c:['How much is forgotten before the repeat.'],cue:'Stronger with a gap of minutes, or of days?',say:`<b>Days:</b> substantially more is forgotten.`},
 {pick:'d',k:'c',ic:'🧱',lab:'systems consolidation',c:['Systems consolidation between the sessions.'],cue:'Stronger with a gap of minutes, or of days?',say:`<b>Days:</b> synaptic consolidation is complete; systems consolidation can progress.`},
 {pick:'d',k:'s',ic:'😴',lab:'sleep',c:['Sleep between the sessions.'],cue:'Stronger with a gap of minutes, or of days?',say:`<b>Days:</b> one or more nights of sleep, which helps consolidation.`},
 {pick:'m',k:'q',ic:'🔤',lab:'shallow cues (font, page)',c:['Encoding based on shallow cues such as the font or the','place on the page.'],cue:'Stronger with a gap of minutes, or of days?',say:`<b>Minutes:</b> after days, encoding is likely to rest mostly on the meaningful gist.`}];
SEQ('dpDaysScene','dpDaysOut',{title:'Minutes or days: what changes?',hook:'Hook: a long gap filters the noise',unit:'Process',
 draw(S){return BIN2(S,R,['m','d'],['⏱️ Gap of minutes','📅 Gap of a day or more'],['within one session','across days'],['#a8854a','#34466b'],['#f6eedd','#e3ecf7'],56,180)+`<text x="320" y="256" ${mid} class="t-s">The four differences from p. 52 · gist versus shallow cues p. 53</text>`},
 rounds:R,end:['Over days, other processes probably drive spacing (forgetting,','consolidation, sleep), likely strengthening meaning, not surface cues.'],
 endOut:`<b>🏁 Cepeda et al. (2009):</b> memory improved substantially as the gap grew from 1 to 28 days.`,extras:[]});
})();

/* ---------- step 5 · inverted U (Fig. 2 inspired) ---------- */
GRAPH('dpLagScene',{title:'Find the best gap',hook:'Hook: an inverted U that moves right',
 R:[{c:['Cepeda et al. (2009, Exp. 2): test 168 days after the second session; gaps of 0, 1,','7, 28, 84 or 168 days between sessions. Bars: final recall.'],q:'Which graph fits their finding?',a:2,concept:'An inverted U.',
   g:[{bars:[['0',75,'#34466b'],['1',65,'#34466b'],['7',55,'#34466b'],['28',45,'#34466b'],['84',35,'#34466b'],['168',25,'#34466b']]},{bars:[['0',20,'#34466b'],['1',30,'#34466b'],['7',40,'#34466b'],['28',50,'#34466b'],['84',60,'#34466b'],['168',70,'#34466b']]},{bars:[['0',25,'#34466b'],['1',40,'#34466b'],['7',55,'#34466b'],['28',70,'#2f8a57','best'],['84',62,'#34466b'],['168',55,'#34466b']]}],
   say:['28 days was best: more spacing helped up to a point, then memory declined, an inverted U.','Too short a gap costs more than too long a gap.'],note:'Illustrative heights; the best gap (28 days) is as reported.'},
  {c:['Cepeda et al. (2008): the best gap for a test after 7 days vs after 350 days.','Bars: best gap in days.'],q:'Which graph fits?',a:0,concept:'The peak moves right.',
   g:[{max:25,bars:[['7-day test',1,'#34466b','1 day'],['350-day test',21,'#2f8a57','21 days']]},{max:25,bars:[['7-day test',21,'#34466b','21 days'],['350-day test',1,'#2f8a57','1 day']]},{max:25,bars:[['7-day test',7,'#34466b','7 days'],['350-day test',7,'#2f8a57','7 days']]}],
   say:['1 day for a 7-day retention interval, 21 days for 350 days: the longer you must remember,','the longer the best gap.'],note:'Values as reported.'}],
 end:['The best gap grows with how long you need to remember.','When unsure, err on the long side: too short costs more.']});


/* ---------- step 6 · which theory ---------- */
(function(){
const R=[
 {pick:'s',k:'r',ic:'🔍',lab:'only recognized items',c:['The spacing effect appears only for items that are','recognized when they are repeated.'],cue:'Which theory does this support?',say:`<b>Study-phase retrieval:</b> the repeat must remind you of the first occurrence.`},
 {pick:'s',k:'c',ic:'🏠',lab:'same context wins',c:['After long gaps, repeating in the same context beats','repeating in a different context.'],cue:'Which theory does this support?',say:`<b>Study-phase retrieval:</b> the same context makes the reminder succeed; encoding variability predicts the opposite.`},
 {pick:'s',k:'x',ic:'🧠',lab:'similar brain patterns',c:['The more similar the brain activity across repeats, the better','the item is remembered later (Xue et al., 2010).'],cue:'Which theory does this support?',say:`<b>Study-phase retrieval,</b> not encoding variability, which would favor different patterns.`},
 {pick:'v',k:'v',ic:'🌈',lab:'varied contexts give more routes',c:['Each spaced repeat is stored in a slightly different context,','giving more routes to the memory.'],cue:'Which theory is this idea?',say:`<b>Encoding variability</b> (Glenberg's component-levels theory): popular, but contradicted by the findings above.`},
 {pick:'s',k:'m',ic:'📉',lab:'Modigliani\'s three patterns',c:['Retrieved items: better with longer gaps. Not retrieved: poor','at any gap. Practice-test recall falls with the gap.'],cue:'Which theory predicted this?',say:`<b>Study-phase retrieval</b> (Modigliani, 1976): together these produce the inverted U.`}];
SEQ('dpSprScene','dpSprOut',{title:'Which theory explains the curve?',hook:'Hook: the repeat must remind you',unit:'Finding',
 draw(S){return BIN2(S,R,['s','v'],['🔁 Study-phase retrieval','🌈 Encoding variability'],['repeat reminds you of the first time','repeats encoded differently'],['#2f8a57','#a8854a'],['#e2f1e6','#f6eedd'],56,180)+`<text x="320" y="256" ${mid} class="t-s">Evidence as reported on pp. 53–54</text>`},
 rounds:R,end:['Harder but successful reminders strengthen memory; that explains why','the curve rises and then falls.'],
 endOut:`<b>🏁 Deficient processing</b> predicts only a rising (or levelling) curve, so it cannot explain the decline after the optimal gap.`,extras:[]});
})();

/* ---------- step 7 · testing and reconsolidation ---------- */
(function(){
const R=[
 {k:'t',ic:'📝',c:['Repeats are either restudy or a practice test without','feedback. When is the test advantage clearest?'],q:'Choose.',o:[['After long retention','intervals'],['Right after learning'],['Never: restudy wins']],say:`<b>After long retention intervals,</b> suggesting (not proving) that retrieval slows forgetting.`},
 {k:'h',ic:'💪',c:['Which retrieval helps later memory most?'],q:'Choose.',o:[['Recall after a long gap,','with few cues'],['Recognition right','after reading'],['Rereading the answers']],say:`<b>Difficult retrieval:</b> longer interval, recall rather than recognition, less cue support.`},
 {k:'n',ic:'🐀',c:['Rats fear a tone. A day later: reminder tone, then a protein-','synthesis blocker right away (Nader et al., 2000).'],q:'Predict.',o:[['The fear memory is impaired'],['Nothing: the memory','was consolidated'],['The fear grows']],say:`<b>Impaired:</b> reactivation made the consolidated memory labile again. Without reminder, or blocker hours later: intact.`},
 {k:'u',ic:'📋',c:['People are reminded of list 1, then learn list 2. Recall of','list 1 two days after it was learned (Hupbach et al., 2007).'],q:'Predict.',o:[['More list 2 intrusions'],['Fewer list 2 intrusions'],['Perfect list 1 recall']],say:`<b>More intrusions,</b> but not when tested immediately: the reopened memory was updated over time.`},
 {k:'k',ic:'🚧',c:['Is reconsolidation established as the cause of the spacing','effect in humans?'],q:'Choose.',o:[['No: a promising','hypothesis'],['Yes, it is proven'],['No: it was disproven']],say:`<b>A promising hypothesis:</b> not all studies find it, little human research, alternative explanations remain.`}];
SEQ('dpReconScene','dpReconOut',{title:'Does remembering change a memory?',hook:'Hook: retrieval reopens and strengthens',unit:'Study',
 draw(S){let s='';const st=[['📥 learn','#34466b','#e3ecf7',true],['🔒 consolidated','#34466b','#e3ecf7',DONE(S,'t')||DONE(S,'h')],['🔓 reopened: labile','#c0392b','#fbecea',DONE(S,'n')],['✏️ updated','#a8854a','#f6eedd',DONE(S,'u')],['🔒 reconsolidated','#2f8a57','#e2f1e6',DONE(S,'n')||DONE(S,'u')]];
  st.forEach((r,i)=>{const x=14+i*126;s+=BX(x,90,114,44,r[3]?r[2]:'#fff',r[3]?r[1]:'#c9cfd9',1.4,10)+`<text x="${x+57}" y="116" ${mid} font-size="10.5" font-weight="700" fill="${r[3]?r[1]:'#b0b6bf'}">${r[0]}</text>`+(i<4?`<text x="${x+120}" y="117" ${mid} font-size="12" fill="#9aa1ad">→</text>`:'')});
  s+=`<path d="M560 140 C 560 180, 220 180, 220 140" fill="none" stroke="#9aa1ad" stroke-dasharray="4 4"/><text x="390" y="190" ${mid} font-size="10.5" fill="#6b7280">each retrieval may start the loop again</text>`;
  return s+PIL(170,212,300,DONE(S,'k')?'🚧 still a hypothesis in humans':'how certain: ?',DONE(S,'k')?'#a8854a':'#b0b6bf',DONE(S,'k')?'#f6eedd':'#fff')+`<text x="320" y="256" ${mid} class="t-s">Our illustration · studies pp. 54–55</text>`},
 rounds:R,end:['Testing strengthens memory, most when retrieval is hard; reopening','and re-storing a memory may be how, but that is not yet established.'],
 endOut:`<b>🏁 The authors' caution:</b> much more research is needed on reconsolidation, especially in humans.`,extras:[]});
})();

/* ---------- step 8 · education ---------- */
JUDGE('dpEduScene',{title:'Does this plan follow the evidence?',hook:'Hook: spacing plus retrieval, at workable gaps',role:'Gerbier & Toppino (2015)',q:'How does this plan fit the evidence?',
 cats:[['study','✅ Follows the evidence','#2f8a57','#e2f1e6'],['theory','⚠ Weak: against the evidence','#c0392b','#fbecea'],['wrong','✗ Not covered by the reading','#6b7280','#f1f2f4']],
 R:[{claim:['A teacher reviews all material once, in the last','week of the semester.'],a:'theory',concept:'Weak.',why:['Recent material gets a short gap and all of it is reviewed rarely; better several spread reviews.']},
 {claim:['Each lesson starts with a short quiz on the last','lesson, then a summary.'],a:'study',concept:'Strong.',why:['Spacing plus effortful retrieval; questions help even when answers are wrong, if followed by','the answer.']},
 {claim:['Cumulative quizzes and homework that mix old','and new material.'],a:'study',concept:'Strong.',why:['Cumulative tests keep older material coming back; rare tests invite cramming.']},
 {claim:['A student tests herself right after studying,','scores 100% and stops reviewing.'],a:'theory',concept:'Two traps.',why:['Self-test after a delay, and keep reviewing even after learning seems complete.']},
 {claim:['For a learner who forgets fast: short first gaps,','then longer ones.'],a:'study',concept:'Expanding schedule.',why:['Secure retrieval first, then bridge longer gaps; useful when forgetting is fast.']}],
 end:['Spread reviews, quiz before summarising, keep it cumulative.','Self-test after a delay; perfect today is not permanent.']});

Object.assign(TT,{
'dp-1':{fit:'The theme asks how to study effectively. This reading adds when to study.',
 key:'<b>Distributed practice</b> beats massed practice with the same total time, for nearly all materials, ages and species.',
 think:'Watering a plant a little every few days instead of flooding it once a week.',
 tip:'Massed versus spaced is about scheduling, not about study time.'},
'dp-2':{fit:'The theme asks why some studying does not stick. A quick repeat is one reason.',
 key:'<b>Deficient processing:</b> an immediate repeat gets less processing (priming, repetition suppression).',
 think:'Rereading a page right away feels like reading it for the first time, but your brain is half asleep on it.',
 tip:'The suppression–memory link is correlational (Wagner et al., 2000).'},
'dp-3':{fit:'The theme asks what learning is. Here: changes in brain cells that need time.',
 key:'Spacing produces stronger <b>late LTP</b> by recruiting protein synthesis; massing can put a brake on it (PP1).',
 think:'Concrete needs time to set between layers; pour it all at once and it cracks.',
 tip:'Scharf (LTP), Josselyn (CREB), Genoux (PP1): mostly animal and cell evidence.'},
'dp-4':{fit:'The theme asks how to plan study over days, as in school.',
 key:'Over days, different processes seem to matter: <b>deficient processing fades</b>, while forgetting, consolidation and sleep come into play.',
 think:'A sieve: after a long gap only the meaningful pieces are left to strengthen.',
 tip:'Four differences: weaker deficient processing, more forgetting, consolidation, sleep.'},
'dp-5':{fit:'The theme asks how to schedule study for an exam. Fig. 2 answers it.',
 key:'Memory is an <b>inverted U</b> of the gap; the best gap grows with the <b>retention interval</b>.',
 think:'Toasting bread: too short and it is raw, too long and it burns, but raw is the worse mistake here.',
 tip:'7-day test: best gap 1 day; 350-day test: 21 days (Cepeda et al., 2008).'},
'dp-6':{fit:'The theme asks why spacing works. Retrieval is the leading answer.',
 key:'<b>Study-phase retrieval:</b> a repeat helps if it reminds you of the first time; harder but successful is better.',
 think:'Finding your way to a friend\'s house again after a month: effortful, so the route sticks; but after a year you get lost.',
 tip:'Evidence against encoding variability: recognized items, same context, above-independence recall, similar brain patterns.'},
'dp-7':{fit:'The theme asks why testing helps. Retrieval reopens and strengthens memory.',
 key:'The <b>testing effect</b> is clearest after long retention intervals; <b>reconsolidation</b> may link retrieval to synaptic plasticity.',
 think:'Taking a file out, editing it and saving it again: the saved version is the new one.',
 tip:'Nader et al. (2000): blocker right after the reminder impaired the memory.'},
'dp-8':{fit:'The theme asks how to design learning. Here the schedule is the design.',
 key:'<b>Avoid massing, space widely, test effortfully</b>; expanding schedules when forgetting is fast.',
 think:'A gym plan: regular sessions with rest in between, not one marathon before the race.',
 tip:'Two traps: easy is not lasting; perfect is not permanent.'}
});
Object.assign(GLOSS,{
dist:['Distributed practice','Repeating study in relatively short sessions separated by gaps, rather than massed in one block.'],
spe:['Spacing effect','Better long-term memory after spaced than after massed repetitions with the same total time.'],
lag:['Lag','The gap between two study occurrences of the same material.'],
ri:['Retention interval','The time between the last study occurrence and the test.'],
defp:['Deficient processing','An immediate repeat receives less processing than a spaced one, so it is encoded less well.'],
prim:['Priming','Faster, easier processing of an item after an earlier presentation; it fades with time.'],
rsup:['Repetition suppression','Lower brain activation on a repeated presentation; strongest for massed repeats.'],
cons:['Consolidation','Stabilizing a new, fragile memory over time: synaptic (minutes to hours), systems (days to years).'],
ltp:['Long-term potentiation (LTP)','A lasting strengthening of the connection between two neurons; late LTP needs protein synthesis.'],
spr:['Study-phase retrieval','Retrieving the memory of the earlier occurrence when material is repeated.'],
ev:['Encoding variability','The idea that spaced repeats are encoded in different contexts, giving more retrieval routes.'],
recon:['Reconsolidation','Re-stabilizing a memory after reactivation has made it labile and modifiable again; related to, but distinct from, consolidation.'],
exp:['Expanding schedule','Short gaps first, then increasingly longer gaps between repetitions.']
});
