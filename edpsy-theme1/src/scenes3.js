/* ================= THEME 1 · READING 3 · DISTRIBUTED PRACTICE (Gerbier & Toppino, 2015) ================= */

/* ---------- step 1 · massed or spaced ---------- */
(function(){
const R=[
 {k:'a',ic:'📅',c:['Lucas studies his history lesson for 3 hours the evening before','the test. Sofia studies 1 hour on three days of the same week (our case).'],q:'Which is spaced (distributed) practice?',o:[['Sofia\'s plan'],['Lucas\'s plan'],['Both: they study','equally long']],say:`<b>Sofia:</b> same total time, but repeated after gaps. Lucas's plan is massed.`},
 {k:'b',ic:'🏫',c:['High-school vocabulary: one 30-minute session versus three','10-minute sessions over 3 days. Test after four days.'],q:'Predict the result.',o:[['35% better retention','after spacing'],['No difference: same','total time'],['Better after one','long session']],say:`<b>35% better</b> after spacing (Bloom &amp; Shuell, 1981): the effect holds in real school tasks.`},
 {k:'c',ic:'👶',c:['Has the spacing effect been found in children?'],q:'Choose.',o:[['From infancy (5 months)','through school age'],['Only from secondary','school onwards'],['Only in adults']],say:`<b>Across the lifespan:</b> infants, preschool, elementary and middle school, and the elderly.`},
 {k:'d',ic:'🐝',c:['Fruit flies, sea slugs, bees and rodents also show it.','What do the authors conclude?'],q:'Choose.',o:[['It reflects a fundamental','principle of memory'],['It is a trick of','human study habits'],['Animal results do not','apply to memory']],say:`<b>A fundamental principle,</b> probably shaped by evolution, which needs a very general explanation.`},
 {k:'e',ic:'⚖️',c:['Two spaced presentations versus two massed ones: how','much more effective can spacing be?'],q:'Choose.',o:[['Can be twice as','effective'],['About 5% more'],['Ten times more']],say:`<b>Can be twice as effective</b> (p. 50), for words, pictures, texts, motor skills, grammar, maths and more.`}];
SEQ('dpQScene','dpQOut',{title:'Cram it, or spread it?',hook:'Hook: same time, different schedule',unit:'Finding',
 draw(S){let s='';const D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];D.forEach((d,i)=>{s+=`<text x="${150+i*66}" y="62" ${mid} font-size="10.5" font-weight="700" fill="#6b7280">${d}</text>`});
  const lane=(y,lab,cells,col,bg)=>{let t=`<text x="20" y="${y+20}" font-weight="700" font-size="11.5" fill="${col}">${lab}</text>`;D.forEach((d,i)=>{const n=cells[i];t+=BX(122+i*66,y,56,30,n?bg:'#fff',n?col:'#e8e1d3',1.2,8)+(n?`<text x="${150+i*66}" y="${y+20}" ${mid} font-size="11" font-weight="700" fill="${col}">${n}</text>`:'')});return t};
  s+=lane(70,'📕 Lucas',[0,0,0,0,0,'3 h',0],'#c0392b','#fbecea')+lane(110,'📗 Sofia',['1 h',0,'1 h',0,'1 h',0,0],'#2f8a57','#e2f1e6');
  [['b','🏫 +35% (Bloom & Shuell)'],['c','👶 infants to elderly'],['d','🐝 a fundamental principle'],['e','⚖️ can be ×2']].forEach((r,i)=>{s+=PIL(14+(i%2)*312,158+Math.floor(i/2)*34,300,DONE(S,r[0])?r[1]:'?',DONE(S,r[0])?'#34466b':'#b0b6bf',DONE(S,r[0])?'#e3ecf7':'#fff')});
  return s+`<text x="320" y="250" ${mid} class="t-s">Our week planner · findings from pp. 49–50</text>`},
 rounds:R,end:['Spacing beats massing for almost every material, age and species,','with the same total study time.'],
 endOut:`<b>🏁 Distributed practice:</b> short sessions repeated after gaps, instead of the same time in one block.`,extras:[]});
})();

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
(function(){
const R=[
 {k:'a',ic:'📆',c:['Test 168 days after the second session; gaps of 0, 1, 7,','28, 84 or 168 days (Cepeda et al., 2009, Exp. 2).'],q:'Which gap was best?',o:[['28 days'],['168 days'],['0 days']],say:`<b>28 days:</b> more spacing helped up to a point, then memory declined. An inverted U.`},
 {k:'b',ic:'7️⃣',c:['Test 7 days later (Cepeda et al., 2008).'],q:'Which gap is best?',o:[['1 day'],['21 days'],['0 days']],say:`<b>1 day</b> for a 7-day retention interval.`},
 {k:'c',ic:'🗓️',c:['Test 350 days later (Cepeda et al., 2008).'],q:'Which gap is best?',o:[['21 days'],['1 day'],['105 days']],say:`<b>21 days:</b> the peak moves right when you need to remember longer.`},
 {k:'d',ic:'⚠️',c:['Which mistake costs more: a gap too short or a gap too long?'],q:'Choose.',o:[['Too short'],['Too long'],['They cost the same']],say:`<b>Too short:</b> longer-than-optimal gaps are less harmful than spacing too little.`},
 {k:'e',ic:'🎒',c:['A student only cares about a test tomorrow morning.'],q:'What fits the evidence?',o:[['Short intervals can work','for a very short test delay'],['Wait 21 days before','reviewing'],['Spacing always wins,','whatever the test date']],say:`<b>Short gaps for short retention:</b> cramming can serve tomorrow's grade, not long-term memory.`}];
const curve=(peak,top,c,lab,on,wl,wr,base,baseR)=>{const x0=60,x1=600,pts=[];for(let i=0;i<=54;i++){const x=x0+(x1-x0)*i/54,w=x<peak?wl:wr,g=Math.exp(-Math.pow((x-peak)/w,2));const b=x<peak?base:baseR;pts.push(`${x.toFixed(1)},${(b-(b-top)*g).toFixed(1)}`)}return `<polyline points="${pts.join(' ')}" fill="none" stroke="${on?c:'#d9d4c8'}" stroke-width="${on?3:1.5}" stroke-dasharray="${on?'':'4 4'}"/>`+(on?`<circle cx="${peak}" cy="${top}" r="6" fill="${c}"/><text x="${peak+10}" y="${top+(peak>200?22:-8)}" font-size="10.5" font-weight="700" fill="${c}">${lab}</text>`:'')};
SEQ('dpLagScene','dpLagOut',{title:'Find the best gap',hook:'Hook: needed longer, space wider',unit:'Question',
 draw(S){let s=`<line x1="60" y1="200" x2="600" y2="200" stroke="#9aa1ad"/><line x1="60" y1="60" x2="60" y2="200" stroke="#9aa1ad"/><text x="330" y="218" ${mid} font-size="10.5" fill="#6b7280">gap between study sessions →</text><text x="22" y="130" ${mid} font-size="10.5" fill="#6b7280" transform="rotate(-90 22 130)">% recalled</text>`;
  s+=curve(110,78,'#2f8a57','7-day test: best gap 1 day',DONE(S,'b')||S.end,40,280,175,138);
  s+=curve(300,122,'#34466b','350-day test: best gap 21 days',DONE(S,'c')||S.end,150,330,192,178);
  if(DONE(S,'d'))s+=`<text x="70" y="194" font-size="10.5" fill="#c0392b" font-weight="700">too short: steep loss</text><text x="590" y="194" text-anchor="end" font-size="10.5" fill="#a8854a" font-weight="700">too long: gentler loss</text>`;
  return s+PIL(14,232,300,DONE(S,'a')?'📆 168-day test: best gap 28 days':'Cepeda 2009: ?',DONE(S,'a')?'#6d5a9e':'#b0b6bf',DONE(S,'a')?'#efeaf7':'#fff')+PIL(326,232,300,DONE(S,'e')?'🎒 cramming: only for a test very soon':'cramming: ?',DONE(S,'e')?'#a8854a':'#b0b6bf',DONE(S,'e')?'#f6eedd':'#fff')},top:270,
 rounds:R,end:['There is a best gap, it grows with how long you need to remember,','and spacing too little costs more than spacing too much.'],
 endOut:`<b>🏁 Inspired by Fig. 2 (p. 53):</b> curve shapes are illustrative (our drawing, x-axis not to scale); the best gaps (1 and 21 days) are those reported.`,extras:[]});
})();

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
(function(){
const R=[
 {k:'a',ic:'👩‍🏫',c:['A teacher reviews all material once, in the last week of the','semester (our case).'],q:'Judge it.',o:[['Weak: recent material is reviewed','after a short gap, all of it rarely'],['Ideal: one big review','at the end'],['Fine: reviews do','not matter']],say:`<b>Weak:</b> better several review periods spread over the course, at the longest workable gaps.`},
 {k:'b',ic:'❓',c:['A teacher starts each lesson with a short quiz on last lesson,','then summarizes it (our case).'],q:'Judge it.',o:[['Strong: spacing plus','effortful retrieval'],['Weak: quizzes only','measure knowledge'],['Weak: summaries','should come first']],say:`<b>Strong:</b> a quiz before the summary adds retrieval; questions help even when answers are wrong, if followed by the answer.`},
 {k:'c',ic:'📚',c:['A teacher gives cumulative quizzes and homework that mixes','old and new material (our case).'],q:'Judge it.',o:[['Strong: it schedules','spaced practice'],['Weak: old material','distracts'],['Weak: tests cause','cramming']],say:`<b>Strong:</b> rare tests invite cramming; cumulative ones keep older material coming back.`},
 {k:'d',ic:'🧑‍🎓',c:['A student tests herself straight after studying, scores 100%,','and stops reviewing (our case).'],q:'Judge it.',o:[['Two traps: tested too soon, and','perfect is not permanent'],['Good: 100% means','learned'],['Good: self-testing','is always optimal']],say:`<b>Two traps:</b> self-test after a delay, and keep reviewing even after learning seems complete.`},
 {k:'e',ic:'📈',c:['A young learner forgets fast. Which schedule fits (our case)?'],q:'Choose.',o:[['Expanding: short first','gaps, then longer'],['One long gap from','the start'],['Massed practice only']],say:`<b>Expanding schedule:</b> secure retrieval first, then bridge longer gaps; useful when forgetting is fast or ability is limited.`}];
SEQ('dpEduScene','dpEduOut',{title:'Does this plan follow the evidence?',hook:'Hook: schedule it, test it, come back',unit:'Plan',
 draw(S){return ROWS(S,[['a','👩‍🏫 One big review','spread several reviews instead','#c0392b','#fbecea',190,'verdict: ?'],['b','❓ Quiz, then summary','spacing plus effortful retrieval','#2f8a57','#e2f1e6',190,'verdict: ?'],['c','📚 Cumulative tests','keep older material returning','#2f8a57','#e2f1e6',190,'verdict: ?'],['d','🧑‍🎓 Test once, stop','delay the test; keep reviewing','#c0392b','#fbecea',190,'verdict: ?'],['e','📈 Fast forgetting','expanding schedule','#34466b','#e3ecf7',190,'schedule: ?']],56,32,6)+`<text x="320" y="252" ${mid} class="t-s">Our cases · recommendations pp. 56–57</text>`},
 rounds:R,end:['Avoid massing, space widely, test with effort, and keep coming back;','start with shorter gaps when forgetting is fast.'],
 endOut:`<b>🏁 Three recommendations:</b> avoid massed practice; make gaps as long as possible; include practice tests.`,extras:[]});
})();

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
