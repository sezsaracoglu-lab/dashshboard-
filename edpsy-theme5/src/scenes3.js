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
(function(){
const R=[
 {k:'a',ic:'📝',lab:'fill in a summary of the text',c:['Fill in the 13 missing words of a summary of the whole text.'],pick:'int',cue:'Tap the strategy a good reader would use',say:`<b>Intensive:</b> the information is spread over the whole text, so the reader extracts the meaning of the entire text.`},
 {k:'b',ic:'❓',lab:'list the advantages named',c:['"Which advantages of self-steering trucks are mentioned in the','text?" The answer is in one paragraph.'],pick:'sel',cue:'Tap the strategy a good reader would use',say:`<b>Selective:</b> find the specific information in one paragraph and skip the rest.`},
 {k:'c',ic:'✔️',lab:'true or false about one fact',c:['True or false about one fact: the TU Delft students had','designed the fastest vehicle. The answer is in one paragraph.'],pick:'sel',cue:'Tap the strategy a good reader would use',say:`<b>Selective:</b> locate the paragraph with the fact; the rest can be skipped.`},
 {k:'d',ic:'🧾',lab:'retell the article from memory',c:['Read an article so that you can retell it fully later.','(our example)'],pick:'int',cue:'Tap the strategy a good reader would use',say:`<b>Intensive:</b> reading to recall a whole text calls for intensive reading (Krishnan, 2011; Liu, 2010).`},
 {k:'e',ic:'⚖️',c:['Recognizing a written word at once versus deciding to skim the','headings first.'],q:'Which one is a strategy?',o:[['Deciding to skim the','headings first'],['Recognizing a written word','at once'],['Both are strategies']],say:`A <b>strategy</b> is reader-oriented, conscious and a response to a problem; word recognition is a <b>skill</b>, text-oriented and automatic (Liu, 2010).`},
 {k:'f',ic:'👁️',c:['An eye tracker shows a reader\'s fixations bunched on one','paragraph.'],q:'Which strategy does this show?',o:[['Selective reading'],['Intensive reading'],['No strategy at all']],say:`Fixations concentrated on one section show <b>selective</b> reading; fixations across the whole text show intensive reading.`}];
SEQ('strScene','strOut',{title:'Selective or intensive?',hook:'Hook: the task picks the strategy',unit:'Task',
 draw(S){let s=BIN2(S,R,['sel','int'],['🎯 Selective reading','📖 Intensive reading'],['find one part, skip the rest','extract the meaning of the whole text'],['#a8854a','#34466b'],['#f6eedd','#e3ecf7'],56,130);
  s+=PIL(14,198,300,DONE(S,'e')?'⚖️ strategy = conscious choice; skill = automatic':'strategy or skill: ?',DONE(S,'e')?'#6d5a9e':'#b0b6bf',DONE(S,'e')?'#efeaf7':'#fff');
  s+=PIL(326,198,300,DONE(S,'f')?'👁️ fixations on one part = selective':'what the eyes show: ?',DONE(S,'f')?'#6d5a9e':'#b0b6bf',DONE(S,'f')?'#efeaf7':'#fff');
  s+=`<text x="320" y="248" ${mid} class="t-s">pp. 342–343</text>`;return s},
 rounds:R,end:['Summaries call for intensive reading; questions about one paragraph call','for selective reading. A good reader fits the strategy to the task.'],
 endOut:`<b>🏁 Why it matters here:</b> audio reads everything from top to bottom, which fits intensive reading and may clash with selective reading.`,extras:[]});
})();

/* ---------- step 3 · earlier findings and hypotheses ---------- */
(function(){
const R=[
 {k:'a',ic:'📊',c:['Wood et al. (2018), a meta-analysis of text-to-speech for','students with decoding difficulties.'],q:'What did it find?',o:[['Audio has the potential to','improve comprehension'],['Audio lowers comprehension'],['Audio has no effect at all']],say:`The meta-analysis found that audio-support has the <b>potential to improve</b> comprehension in students with decoding difficulties.`},
 {k:'b',ic:'🧒',c:['Primary school children with dyslexia (Knoop-van Campen et','al., 2018; 2019).'],q:'What did audio add to their comprehension?',o:[['No additional benefit'],['A large benefit'],['Lower comprehension']],say:`<b>No additional benefit</b> on comprehension in primary school children with dyslexia.`},
 {k:'c',ic:'🎓',c:['University students with and without dyslexia (Knoop-van','Campen et al., 2020).'],q:'What happened with audio?',o:[['Different reading behaviour and','lower comprehension'],['Better comprehension'],['Faster reading, same','comprehension']],say:`With audio they looked more at the illustration and less at the text, and comprehended <b>less</b>.`},
 {k:'h',ic:'🎯',c:['The authors\' prediction for selective tasks (open-ended and','statement questions).'],q:'What did they expect audio to do?',o:[['Hinder selective reading, add time,','lower performance'],['Help selective reading and','save time'],['Change nothing in','selective tasks']],say:`They expected audio to <b>hinder selective reading</b>, increase reading time and lower performance, especially in selective tasks and in typically developing students. No effect was expected on intensive reading in summaries.`},
 {k:'g',ic:'👥',c:['In which group did the authors expect the biggest effect','of audio?'],q:'Choose.',o:[['Typically developing students'],['Students with dyslexia'],['Both equally']],say:`<b>Typically developing students</b>: they were expected to read more selectively and faster, so a linear, slower voice would change their reading most.`}];
SEQ('ah3Scene','ah3Out',{title:'What was known, and what was expected',hook:'Hook: audio helps some readers, at some ages',unit:'Card',
 draw(S){return ROWS(S,[['a','📊 Meta-analysis','text-to-speech: potential to improve comprehension','#2f8a57','#e2f1e6',170,'Wood et al. (2018): ?'],['b','🧒 Primary school','dyslexia: no additional benefit','#a8854a','#f6eedd',170,'2018, 2019: ?'],['c','🎓 University','different behaviour, lower comprehension','#c0392b','#fbecea',170,'2020: ?'],['h','🎯 Prediction','selective reading hindered, time up, scores down','#34466b','#e3ecf7',170,'hypothesis: ?'],['g','👥 Prediction','effects strongest in typically developing students','#34466b','#e3ecf7',170,'which group: ?']],56,32,6)+`<text x="320" y="252" ${mid} class="t-s">pp. 344–345</text>`},
 rounds:R,end:['Earlier findings were mixed and depended on age; the authors expected audio','to hinder selective reading and to matter most for typically developing students.'],
 endOut:`<b>🏁 The gap:</b> what audio does in secondary school, a population and question hardly studied before, with a new, simple eye-tracking measure of strategy.`,extras:[]});
})();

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
(function(){
const sd=a=>{const m=(a[0]+a[1]+a[2])/3;return Math.sqrt(((a[0]-m)**2+(a[1]-m)**2+(a[2]-m)**2)/2)};
const CASES=[['a',[33,33,34]],['b',[0,0,100]],['c',[48,31,21]],['d',[10,75,15]]];
const R=[
 {k:'a',ic:'📖',c:['Ayla\'s attention: paragraph 1: 33%, paragraph 2: 33%,','paragraph 3: 34%.'],q:'Disparity score and strategy?',o:[['Close to 0: intensive'],['About 30: selective'],['About 57: selective']],say:`Even attention gives a disparity score close to <b>0</b> (0.6): attention spread over the whole text, <b>intensive</b> reading.`},
 {k:'b',ic:'🎯',c:['Omar\'s attention: 0%, 0%, 100%.'],q:'Disparity score and strategy?',o:[['About 57: selective'],['Close to 0: intensive'],['About 14: borderline']],say:`All attention on one paragraph gives the maximum, about <b>57</b> (57.7; the paper rounds it to 57): fully <b>selective</b> reading.`},
 {k:'c',ic:'📏',c:['Lea\'s attention: 48%, 31%, 21%.'],q:'What is special about this one?',o:[['It sits right at the cut-off of 14'],['It is fully selective'],['It is fully intensive (0)']],say:`This split gives about <b>14</b>, the authors\' border line: 14 and below counts as intensive, above 14 as selective.`},
 {k:'d',ic:'🔍',c:['Sami\'s attention: 10%, 75%, 15%.'],q:'Which strategy?',o:[['Selective (well above 14)'],['Intensive (below 14)'],['Cannot be classified']],say:`About <b>36</b>, well above 14: attention focused on one paragraph, <b>selective</b> reading.`},
 {k:'x',ic:'🧑‍🏫',c:['Where does the cut-off of 14 come from?'],q:'Choose.',o:[['Expert adult readers\' summaries','(maximum 13.88)'],['The students\' average','disparity score'],['Half of the maximum','score of 57']],say:`Nine expert adult readers did all assignments; on summaries their disparity averaged 8.20 with a maximum of <b>13.88</b>, so the border was set at 14. Hand coding agreed well (kappa = 0.746).`}];
SEQ('dispScene','dispOut',{title:'The disparity score',hook:'Hook: spread out or zoomed in?',unit:'Reader',
 draw(S){let s='';CASES.forEach((c,i)=>{const on=DONE(S,c[0]),x=14+i*155,v=sd(c[1]);s+=BX(x,56,146,118,'#fff',on?(v>14?'#a8854a':'#34466b'):'#c9cfd9',1.4,12);
   c[1].forEach((p,j)=>{const bh=p*0.8;s+=BX(x+18+j*40,150-bh,28,Math.max(bh,1),on?(v>14?'#e9d6ad':'#b9c6dd'):'#eceae4','none',0,3)+`<text x="${x+32+j*40}" y="164" ${mid} font-size="9.5" fill="#6b7280">P${j+1}</text>`});
   s+=`<text x="${x+73}" y="72" ${mid} font-size="11" font-weight="700" fill="${on?'#2f3542':'#9aa3ad'}">${on?'disparity ≈ '+v.toFixed(1):'disparity ?'}</text>`});
  s+=`<path d="M14 196 L626 196" stroke="#c9cfd9" stroke-width="6" stroke-linecap="round"/><path d="M14 196 L${14+612*14/57} 196" stroke="#34466b" stroke-width="6" stroke-linecap="round"/><path d="M${14+612*14/57} 186 L${14+612*14/57} 206" stroke="#c0392b" stroke-width="2" stroke-dasharray="3 2"/><text x="${14+612*14/57}" y="222" ${mid} font-size="10.5" font-weight="700" fill="#c0392b">14</text><text x="20" y="222" font-size="10.5" fill="#34466b">0 · intensive</text><text x="620" y="222" text-anchor="end" font-size="10.5" fill="#a8854a">selective · 57</text>`;
  s+=`<text x="320" y="246" ${mid} class="t-s">${DONE(S,'x')?'Cut-off from expert readers (max 13.88 on summaries) · ':''}our example splits · method pp. 349–350</text>`;return s},
 rounds:R,end:['Low disparity: attention spread over the whole text (intensive); high','disparity: attention on one part (selective); 14 is the border.'],
 endOut:`<b>🏁 How it is computed:</b> fixation time per word in each paragraph, as a percentage of the three paragraphs, then the standard deviation of those three percentages.`,extras:[]});
})();

/* ---------- step 6 · strategy and time ---------- */
(function(){
const BAR=(x,y,w,h,title,rows,max,shown,line)=>{let s=BX(x,y,w,h,'#fff','#c9cfd9',1.3,12)+`<text x="${x+w/2}" y="${y+17}" ${mid} font-weight="700" font-size="11.5" fill="#34466b">${title}</text>`;const base=y+h-30,top=y+30,gw=(w-30)/3;
 rows.forEach((r,i)=>{const gx=x+15+i*gw;[[r[1],'#9fb0cf'],[r[2],'#a8854a']].forEach((v,j)=>{const bh=(base-top)*v[0]/max,bx=gx+12+j*(gw/2-8);s+=shown?BX(bx,base-bh,gw/2-20,bh,v[1],'none',0,3)+`<text x="${bx+(gw/2-20)/2}" y="${base-bh-4}" ${mid} font-size="10" font-weight="700" fill="#2f3542">${v[0]}</text>`:BX(bx,base-12,gw/2-20,12,'#f3f1ec','none',0,3)});s+=`<text x="${gx+gw/2}" y="${base+14}" ${mid} font-size="10" fill="#6b7280">${r[0]}</text>`});
 if(line&&shown){const ly=base-(base-top)*line/max;s+=`<path d="M${x+10} ${ly} L${x+w-16} ${ly}" stroke="#c0392b" stroke-dasharray="4 3"/><text x="${x+w-4}" y="${ly+3}" text-anchor="end" font-size="9.5" font-weight="700" fill="#c0392b">14</text>`}
 return s+`<text x="${x+w/2}" y="${base+26}" ${mid} font-size="9.8" fill="#6b7280">grey: text only · gold: text + audio</text>`};
const R=[
 {k:'ty',ic:'🧭',c:['Without audio, was disparity lower for summaries than for the','question tasks?'],q:'Predict.',o:[['Yes: summaries lowest,','questions higher'],['No: summaries highest,','questions lower'],['No: all three tasks','about the same']],say:`Main effect of assignment type (p = .002): summaries <b>11.97</b>, open-ended 22.59, statement 20.16 (all students, text only). Students largely fit strategy to task.`},
 {k:'oe',ic:'❓',c:['Open-ended assignments: disparity without and with audio.'],q:'Predict the change with audio.',o:[['Lower with audio (22.59 to 14.70)'],['Higher with audio (14.70 to 22.59)'],['Unchanged (about 22)']],say:`Disparity dropped to <b>14.70</b> (p = .006): attention spread over the whole text, more intensive reading, where selective reading fits the task. Summary and statement tasks: no significant change.`},
 {k:'tm',ic:'⏱️',c:['Reading time with audio versus without.'],q:'Predict.',o:[['Longer with audio'],['Shorter with audio'],['The same']],say:`Main effect of condition (p &lt; .001): students read <b>longer with audio</b>, for example 2.84 minutes with audio versus 1.96 without on open-ended tasks.`},
 {k:'gr',ic:'👥',c:['Did audio change strategy or time differently for students with','dyslexia?'],q:'Choose.',o:[['No: same effect in both groups;','dyslexia only read longer'],['Yes: only students with','dyslexia were affected'],['Yes: only typically','developing students']],say:`No group interactions. Students with dyslexia read longer overall (p = .003), but no significant group difference in strategy (p = .109) or in the effect of audio.`}];
SEQ('res3Scene','res3Out',{title:'Table 3: strategy and time',hook:'Hook: the voice sets the pace',unit:'Question',
 draw(S){let s=BAR(14,52,300,186,'Disparity (strategy)',[['summary',11.97,12.35],['open-ended',22.59,14.70],['statement',20.16,17.50]],26,DONE(S,'oe')||DONE(S,'ty'),14);
  s+=BAR(326,52,300,186,'Reading time (minutes)',[['summary',2.05,2.37],['open-ended',1.96,2.84],['statement',1.49,1.98]],3.2,DONE(S,'tm'));
  s+=`<text x="320" y="252" ${mid} class="t-s">All 35 students · ${DONE(S,'gr')?'no group interactions · ':''}Table 3, pp. 352–353</text>`;return s},
 rounds:R,end:['With audio, students read open-ended texts more intensively and took longer','on the assignments, with and without dyslexia alike.'],
 endOut:`<b>🏁 Reading the charts:</b> in the left chart, only the open-ended pair drops sharply with audio (22.59 → 14.70), close to the red line of 14; the summary bars are below 14 in both conditions. In the right chart, the gold bars are higher everywhere.`,extras:[]});
})();

/* ---------- step 7 · comprehension and explanations ---------- */
(function(){
const R=[
 {k:'p',ic:'📝',c:['Comprehension scores (0–1) with and without audio.'],q:'What did audio do?',o:[['No significant effect','in any task'],['Lowered scores in','open-ended tasks'],['Raised scores for students','with dyslexia']],say:`No effect of condition (p = .353) or group (p = .193), no interactions. Only task type mattered: open-ended scores (about 0.55) were lower than summary and statement scores (about 0.90).`},
 {k:'dr',ic:'🎧',c:['With audio, why did students read open-ended texts in full?'],q:'What do the authors suggest?',o:[['They may have been dragged','along by the voice'],['They deliberately chose','to read more carefully'],['The audio skipped to','the right paragraph']],say:`Reading selectively with audio means interrupting the narration, a conscious act; following the voice can be automatic. They hardly controlled the audio.`},
 {k:'tp',ic:'🐢',c:['Primary school children got faster with audio; these eighth','graders got slower. Why?'],q:'Choose the authors\' explanation.',o:[['Their own reading had become','faster than the voice'],['The voice was faster','than their reading'],['The texts were longer for','older students']],say:`The <b>tipping point</b>: when reading becomes faster than speaking, roughly between ages 11 and 13, audio no longer speeds up reading.`},
 {k:'cl',ic:'⚖️',c:['Hearing and seeing the same text at once adds load; yet for','students with dyslexia, audio removes decoding effort.'],q:'What does this suggest about the null result?',o:[['The two effects may','cancel out'],['Audio clearly lowered','cognitive load for all'],['Cognitive load was','measured and unchanged']],say:`Cognitive Load Theory: identical written and spoken text burdens working memory; but audio may also relieve load by making decoding effortless. Cognitive load itself was not measured here.`},
 {k:'ce',ic:'📈',c:['Scores on summary and statement tasks were around 0.90.'],q:'What problem does this point to?',o:[['Ceiling effects: tasks too','easy to show differences'],['Floor effects: tasks','too hard to show differences'],['Order effects: tasks','always in the same order']],say:`<b>Ceiling effects</b>: filling in words from a list is easier than writing a summary, leaving little room to show an effect of audio.`}];
SEQ('exp3Scene','exp3Out',{title:'Comprehension, and why it did not change',hook:'Hook: different process, same result',unit:'Card',
 draw(S){return ROWS(S,[['p','📝 Result','audio did not change comprehension; groups equal','#34466b','#e3ecf7',150,'comprehension: ?'],['dr','🎧 Strategy','possibly dragged through the text by the voice','#a8854a','#f6eedd',150,'why more intensive: ?'],['tp','🐢 Time','voice slower than their reading (tipping point 11–13)','#c0392b','#fbecea',150,'why slower: ?'],['cl','⚖️ Load','extra load vs effortless decoding may cancel','#6d5a9e','#efeaf7',150,'why no effect 1: ?'],['ce','📈 Tasks','ceiling effects on easy tasks','#2f8a57','#e2f1e6',150,'why no effect 2: ?']],56,32,6)+`<text x="320" y="252" ${mid} class="t-s">Results and discussion, pp. 353–356</text>`},
 rounds:R,end:['Audio changed how and how long students read, not how well they','understood; the explanations point to pacing, load and easy tasks.'],
 endOut:`<b>🏁 Link to reading 1:</b> both studies changed the modality and saw effects on the process (effort, strategy, time) but not on the main comprehension scores.`,extras:[]});
})();

/* ---------- step 8 · implications ---------- */
(function(){
const R=[
 {k:'a',ic:'👩‍🏫',c:['A teacher hears that audio slows students down. Should she','stop offering it to students with dyslexia? (our example)'],q:'What follows from the study?',o:[['No: keep it, but make students','aware of how it changes reading'],['Yes: it slows them down','without benefit'],['Yes, but only for','open-ended tasks']],say:`Audio should not be discouraged: it compensates for decoding and may raise engagement, confidence and motivation. Raise students' awareness of its impact on their reading.`},
 {k:'b',ic:'🎯',c:['Before an open-ended question, what could a teacher teach?','(our example)'],q:'Choose the best fit.',o:[['Find the paragraph with the answer,','then use the audio only there'],['Always listen to the whole','text before answering'],['Read the text silently','and skip the audio']],say:`Our application of the authors' advice: awareness of the audio's effect, active use of its controls, and explicit, metacognitive strategy instruction (how, why and when to use a strategy), with modeling and scaffolding, could help students use audio actively.`},
 {k:'c',ic:'🔬',c:['Eye tracking cannot tell whether intensive reading was a','conscious choice.'],q:'Which method do the authors suggest?',o:[['Retrospective think-aloud','interviews'],['A larger eye-tracking','sample'],['Reading-speed tests']],say:`<b>Think-aloud interviews</b> based on the students' own eye movements could show how conscious their reading choices were.`},
 {k:'d',ic:'📉',c:['Comprehension did not differ with audio.'],q:'Which limitation could explain this?',o:[['Ceiling effects and small','groups'],['No typically developing','comparison group'],['Texts too long for','eye tracking']],say:`<b>Ceiling effects</b> on easy tasks and relatively <b>small groups</b> may hide differences; harder tasks may show effects.`}];
SEQ('imp3Scene','imp3Out',{title:'Keep the audio, teach the steering',hook:'Hook: smarter audio, not less audio',unit:'Situation',
 draw(S){return ROWS(S,[['a','👩‍🏫 Keep audio','compensates decoding; raise awareness of its effect','#2f8a57','#e2f1e6',160,'audio, yes or no: ?'],['b','🎯 Teach','strategies explicitly: how, why, when; use audio actively','#34466b','#e3ecf7',160,'what to teach: ?'],['c','🔬 Research','think-aloud to see if strategies are chosen','#a8854a','#f6eedd',160,'next method: ?'],['d','📉 Limits','ceiling effects, small groups, global measure','#c0392b','#fbecea',160,'limitation: ?']],60,38,8)+`<text x="320" y="252" ${mid} class="t-s">Limitations, implications and conclusion, pp. 356–357</text>`},
 rounds:R,end:['Audio-support affects reading strategy and reading time in all students;','keep it, and teach students to steer it.'],
 endOut:`<b>🏁 The verdict:</b> with audio, students read open-ended texts less efficiently and spent longer on assignments, with and without dyslexia, while comprehension stayed the same.`,extras:[]});
})();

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
