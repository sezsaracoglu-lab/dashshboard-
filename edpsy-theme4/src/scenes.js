/* ================= THEME 4 · READING 1 · MEDIA MULTITASKING (May & Elder, 2018) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PIL=(x,y,w,t,c,f)=>BX(x,y,w,26,f,c,1.4,13)+`<text x="${x+w/2}" y="${y+17}" ${mid} font-weight="700" font-size="11" fill="${c}">${t}</text>`;

/* ---------- step 1 · what it is ---------- */
PRED('msScene',{title:'Predict: how common is media multitasking?',hook:'Hook: two media at once',role:'May & Elder, 2018',
 R:[{c:['Hwang, Kim and Jeong (2014) asked university students how they use media.'],q:'What share of them multitask when using media?',concept:'Very common.',
  o:[['90%',1],['25%',0],['50%',0]],
  bars:[['Multitask with media',90,'#c0392b','90%']],barNote:'As reported in the review.',
  say:['90% of university students multitask when using media, and more than half of their media','time involves multitasking.']},
 {c:['Junco (2012) asked students what they do with their phones during class.'],q:'What share reported texting during class?',concept:'In class.',
  o:[['69%',1],['19%',0],['39%',0]],
  bars:[['Texting in class',69,'#c0392b','69%'],['Facebook or e-mail in class',28,'#a8854a','28%']],barNote:'As reported in the review.',
  say:['69% reported texting during class; 28% used Facebook and e-mail in class, 21% for off-task','purposes.']},
 {c:['Judd (2014) examined 3,372 self-directed computer sessions of 1,249 students via','time logs.'],q:'How many sessions involved some multitasking?',concept:'Logged behaviour.',
  o:[['99%',1],['49%',0],['75%',0]],
  bars:[['Sessions with multitasking',99,'#c0392b','99%']],barNote:'As reported in the review.',
  say:['99% of the logged sessions involved some multitasking. Students commonly but wrongly believe','multitasking makes them more productive (Lin et al., 2015).']}],
 end:['Media multitasking is almost universal among students.','The belief that it boosts productivity is wrong, as the review shows.']});


/* ---------- step 2 · the bottleneck ---------- */
ORD('bnScene',{title:'Follow a message through the bottleneck',hook:'Hook: one lane, one item at a time',
 R:[{q:'A key slide point and a new message arrive together. Order what happens (our example)',concept:'Bottleneck theory (Broadbent, 1958).',items:[
   ['📥 Both stimuli arrive','slide point and message','First, both stimuli arrive at once.'],
   ['🚧 They reach the bottleneck','only one item at a time','Arrival at the bottleneck comes before filtering.'],
   ['🔍 One is filtered through','attention selects it','The bottleneck lets one item pass.'],
   ['⏸ The other is postponed or lost','in a lecture, the teacher keeps going','The second task waits until the first is done.']],
  say:['Only one item can be processed at a time; the second is postponed until the first is done.','The review: "multitasking is a myth; instead, the mind switches between tasks".']}],
 end:['Attention is a limited resource handed out by the executive system.','In a lecture, what is postponed can be lost.']});


/* ---------- step 3 · scattered or trained ---------- */
JUDGE('hyScene',{title:'Scattered or trained? Weigh the evidence',hook:'Hook: does multitasking scatter or train attention?',role:'May & Elder, 2018',q:'Which hypothesis does this evidence support?',
 cats:[['study','🌪 Supports scattered attention','#c0392b','#fbecea'],['theory','🎯 May suggest trained attention (hedged)','#2f8a57','#e2f1e6'],['wrong','✗ Neither: not what the review says','#6b7280','#f1f2f4']],
 R:[{claim:['Dual-task lab experiments show a limited system:','performance and productivity drop.'],a:'study',concept:'Scattered attention.',why:['The divided-attention and dual-task literature shows deterioration when multitasking','(Courage et al., 2015).']},
 {claim:['Heavy media multitaskers processed every shape','to the same degree: a wider attentional scope.'],a:'theory',concept:'Cain and Mitroff (2011).',why:['Read as the "potential validity" of the trained view: attention may differ, not necessarily','improve.']},
 {claim:['Students who text or browse during a lecture','score lower on tests and recall.'],a:'study',concept:'In-class studies.',why:['The in-class research affirms the scattered view and presents evidence against the trained view.']},
 {claim:['When an audio story paused during each chat,','comprehension held up.'],a:'theory',concept:'Pashler, Kang and Ip (2013).',why:['The review says this "may be suggestive" of trained attention: cautious wording.']},
 {claim:['Heavy multitaskers have been proven to have','better attentional control than light multitaskers.'],a:'wrong',concept:'Not shown.',why:['No study in the review shows better control; research fits scattered attention better.']}],
 end:['Most evidence supports scattered attention.','The trained view is not ruled out: some findings hint at its potential validity.']});


/* ---------- step 4 · working memory ---------- */
(function(){
const R=[
 {k:'wm',ic:'🗂️',c:['Visual working memory holds a small amount of visual','information in a temporary buffer.'],q:'What is it for?',o:[['Using that information','now, for your goal'],['Storing it for','years'],['Filtering out all','visual input']],say:`<b>Visual working memory</b> holds a limited amount of visual information in a temporary storage buffer so that it can be accessed to reach goals efficiently.`},
 {k:'hb',ic:'🔴',c:['You are holding a red notification icon in mind.','Two objects appear: one red, one blue. (our example)'],q:'Which one grabs your attention more, by Hollingworth and Beck (2016)?',o:[['The red one: it matches','what you hold in mind'],['The blue one: it is','new'],['Neither: attention is','not affected']],say:`<b>Attention is biased towards objects that match</b> the current contents of visual working memory (Hollingworth &amp; Beck, 2016).`},
 {k:'c16',ic:'📉',c:['Cain, Leonard, Gabrieli and Finn (2016): students who media','multitask often score lower on working memory tests.'],q:'What can you conclude?',o:[['A link: frequent multitasking,','poorer working memory'],['Multitasking damages','working memory'],['Working memory','causes multitasking']],say:`<b>An association.</b> Frequent media multitasking was associated with poorer performance on behavioural measures of working memory capacity. It does not show which causes which (our note).`},
 {k:'doubt',ic:'🤨',c:['A critic: "Those working memory tests were dual tasks.','Maybe you just measured multitasking twice."'],q:'Which study would answer the critic?',o:[['Check if single-task tests','also predict multitasking'],['Give students more','practice at multitasking'],['Ask students how good','they are at multitasking']],say:`That is exactly what <b>Redick (2016)</b> examined: must working memory measures be dual tasks to predict multitasking performance?`},
 {k:'red',ic:'✅',c:['Redick (2016): single-task working memory measures also','predict multitasking performance.'],q:'What follows?',o:[['The link holds whatever the','test: WM may be fundamental'],['Working memory does','not matter for multitasking'],['Only dual tasks measure','working memory']],say:`The relationship is <b>independent of the method</b> used to assess working memory, so working memory is "perhaps fundamental" to individual multitasking ability. Recent research points to it as a predictor more than cognitive, personality and experience-based variables.`}];
SEQ('wmScene','wmOut',{title:'Working memory: the small desk',hook:'Hook: a small desk decides what you can juggle',unit:'Step',
 draw(S){let s=BX(20,58,250,150,'#f6eedd','#c9a96e',2,14)+`<text x="145" y="80" ${mid} font-weight="700" font-size="12.5" fill="#a8854a">🗂️ Working memory desk</text>`;
  for(let i=0;i<4;i++){const on=DONE(S,'wm'),x=36+(i%2)*114,y=94+Math.floor(i/2)*54;s+=BX(x,y,104,44,on?'#fff':'#faf7f1',on?'#c9a96e':'#d8d3c6',1.2,8)+`<text x="${x+52}" y="${y+27}" ${mid} font-size="${on?11:16}" fill="${on?'#34466b':'#c9cfd9'}" font-weight="700">${on?['📘 lecture point','💬 message','🔴 icon','📝 note'][i]:'?'}</text>`}
  s+=`<text x="145" y="222" ${mid} class="t-s">${DONE(S,'hb')?'what is on the desk pulls attention to matching things':'limited: only a few items at a time'}</text>`;
  [['c16','📉 Cain et al. (2016)','multitask often → lower','working memory scores'],['doubt','🤨 The doubt','the tests were dual tasks:','multitasking twice?'],['red','✅ Redick (2016)','single tasks predict too:','WM perhaps fundamental']].forEach((p,i)=>{const on=DONE(S,p[0]),y=58+i*54;s+=BX(290,y,336,46,on?'#e3ecf7':'#fff',on?'#34466b':'#c9cfd9',1.5,10)+(on?`<text x="304" y="${y+19}" font-weight="700" font-size="11.5" fill="#34466b">${p[1]}</text><text x="304" y="${y+36}" font-size="11" fill="#2f3542">${p[2]} ${p[3]}</text>`:`<text x="458" y="${y+28}" ${mid} font-size="12" fill="#9aa3ad">step ${i+1} of the research story: ?</text>`)+(i<2?`<path d="M458 ${y+46} L458 ${y+54}" stroke="#c9a96e" stroke-width="2"/>`:'')});
  return s},
 rounds:R,end:['Working memory is a small temporary store that steers attention; it predicts','multitasking ability even with single-task tests, so it may be fundamental.'],
 endOut:`<b>🏁 The second theoretical lens.</b> In the discussion, the review links working memory to self-regulation: selecting and keeping task-relevant targets is a self-regulation job, so self-awareness is critical in limiting the effects of multitasking (p. 13).`,extras:[]});
})();

/* ---------- step 5 · texting in class ---------- */
PRED('txScene',{title:'Predict the texting experiments',hook:'Hook: on-task or off-task?',role:'May & Elder, 2018',
 R:[{c:['Rosen et al. (2011): researchers texted students during a 30-min lecture at low,','moderate or high rates.'],q:'Which group scored lowest on the post-test?',concept:'Amount of texting.',
  o:[['High texting: about one letter grade lower',1],['Low texting',0],['No differences',0]],
  bars:[['High vs low texting',10.6,'#c0392b','10.6% lower']],max:15,barNote:'As reported: high texting scored 10.6% lower than low texting.',
  say:['High texting scored one letter grade (10.6%) lower than low texting; longer delays before','replying went with better scores.']},
 {c:['Kuznekoff and Titsworth (2013): a video lecture with note-taking; no multitasking,','low or high distraction.'],q:'How much more did the no-phone group write down?',concept:'Note-taking.',
  o:[['62% more information',1],['6% more',0],['No difference',0]],
  bars:[['Extra information noted',62,'#2f8a57','62% more']],max:80,barNote:'As reported in the review.',
  say:['The control group wrote 62% more information, took more detailed notes, recalled more and','scored a full letter grade and a half higher.']},
 {c:['Kuznekoff, Munz and Titsworth (2015): texts about the lecture versus texts about','other things.'],q:'How did lecture-related texters do?',concept:'Purpose of use.',
  o:[['Better: higher grade, recall and notes',1],['Worse than unrelated texters',0],['The same',0]],
  bars:[['Recall',70,'#2f8a57','70% higher'],['Note-taking',50,'#2f8a57','50% higher']],max:80,barNote:'As reported: lecture-related vs unrelated texters.',
  say:['Lecture-related texters scored 70% higher on recall and 50% higher on note-taking: the purpose','of use, not multitasking itself, is the culprit.']},
 {c:['McDonald (2013): a mild policy, a strict policy (lose 3% per catch), or no policy.'],q:'Under which policy did texting stop going with lower grades?',concept:'Policy.',
  o:[['None: the link held under every policy',1],['The strict policy',0],['The mild policy',0]],
  bars:[['Link texting–lower grade',60,'#c0392b','held in all conditions']],barNote:'Illustrative bar.',
  say:['Texting correlated negatively with the final grade in every condition, even after controlling','for GPA, ACT and attendance: a policy may diminish, not eliminate, the harm.']}],
 end:['Off-task texting costs grades, notes and recall.','Lecture-related use can help; policies reduce but do not remove the harm.']});


/* ---------- step 6 · laptops and peers ---------- */
SPOT('lpScene',{title:'Laptops in the lecture hall: spot the hidden cost',hook:'Hook: users and neighbours',
 R:[{ic:'💻',c:['Four students in a 45-minute lecture. Only one of them is not multitasking,','yet still loses out. (built on Sana et al., 2013)'],q:'Which student is harmed WITHOUT multitasking?',concept:'Second-hand distraction.',parts:[
   [['Ana takes notes on paper in','the front row.'],0,['Paper notes, no screens in view.']],
   [['Ben sits in direct view of a peer','browsing on a laptop.'],1,['Students in direct view of a multitasking peer scored 17% lower (Sana et al., 2013):','proximity alone can harm.']],
   [['Chloe uses Facebook during','the lecture.'],0,['She is multitasking herself.']],
   [['Dev types notes on his laptop','with nothing else open.'],0,['Laptop note-taking was not the problem (Downs et al., 2015).']]]},
 {ic:'🧠',c:['A student says: "I\'m good at multitasking, so social media doesn\'t hurt me."','(built on Brooks, 2015; Conard &amp; Marsh, 2014)'],q:'Which statement is RIGHT according to the review?',concept:'Overconfidence.',parts:[
   [['Self-rated attentional control did not','soften the cost of social media.'],1,['Brooks (2015): attentional control and multitasking self-efficacy did not significantly','change the negative effect.']],
   [['High interest in the topic cancels','the cost of interruptions.'],0,['Interest predicted learning but did not moderate the effect of interruptions.']],
   [['Practice over three lectures made','multitasking harmless.'],0,['Wood et al. (2012): practice did not improve performance.']],
   [['Most open windows during lectures','are about the lecture.'],0,['62% of windows were distracting and irrelevant (Kraushaar &amp; Novak, 2010).']]]}],
 end:['Distraction, not the laptop, is the problem; neighbours pay too (17% lower).','Students are not as skilled at multitasking as they think.']});


/* ---------- step 7 · outside class ---------- */
(function(){
const R=[
 {k:'ju',ic:'📘',c:['Junco (2012) surveyed 1,839 students about Facebook use','while doing schoolwork.'],q:'How did it relate to semester GPA?',o:[['Lower GPA'],['Higher GPA'],['No relation']],say:`Using Facebook while doing schoolwork was <b>negatively predictive</b> of overall semester GPA. Junco and Cotten (2012) suggest it taxes processing capacity and inhibits deeper learning.`},
 {k:'ct',ic:'📏',c:['Texting while studying went with a lower college GPA. A critic:','"Weaker students just text more."'],q:'What did the researchers do about that?',o:[['Controlled for school GPA,','self-efficacy: link remained'],['Nothing: it is','only a survey'],['Asked students to','stop texting']],say:`The negative link held <b>after controlling</b> for demographics, self-efficacy for self-regulated learning, self-efficacy for achievement and high school GPA (Junco, 2012; Junco &amp; Cotten, 2012; Lepp et al., 2015). Still a survey: a link, not proof of cause (our note).`},
 {k:'pa',ic:'⏱️',c:['Patterson (2017): students using 0 to 2 media while studying','against students using 7 or more.'],q:'Did the heavy multitaskers study less time?',o:[['No: same study time,','lower exam scores'],['Yes: much less time'],['They studied more','and scored higher']],say:`The 0–2 media group outperformed the 7+ group on exam scores, but <b>study time did not differ</b>. Same hours, less learning (our reading).`},
 {k:'s1',ic:'📖',c:['Subrahmanyam et al. (2013), part 1: reading easy and hard','passages on paper, laptop or tablet, multitasking or not.'],q:'What did multitasking affect?',o:[['Efficiency, not','comprehension'],['Comprehension, not','efficiency'],['Neither']],say:`Neither medium nor multitasking affected <b>comprehension</b>, but multitaskers were markedly less <b>efficient</b>.`},
 {k:'s2',ic:'🌐',c:['Part 2: writing a one-page report from several sources, on','a computer with or without Internet access.'],q:'When was report quality better?',o:[['Without Internet access'],['With Internet access'],['No difference']],say:`Report quality was significantly better on a computer <b>without Internet</b>. The source format (paper or screen) made no difference, and active note-taking on paper greatly reduced the harm of Internet access.`}];
SEQ('hmScene','hmOut',{title:'Studying at home with a phone',hook:'Hook: same hours, less learning',unit:'Study',
 draw(S){let s=BX(14,58,300,150,'#f6eedd','#c9a96e',2,14)+`<text x="164" y="80" ${mid} font-weight="700" font-size="12.5" fill="#a8854a">🏠 The study desk</text><text x="80" y="128" ${mid} font-size="32">📱</text><text x="164" y="128" ${mid} font-size="32">💻</text><text x="248" y="128" ${mid} font-size="32">📄</text><text x="164" y="170" ${mid} class="t-s">no lecturer, own pace,</text><text x="164" y="186" ${mid} class="t-s">phone within reach</text>`;
  [['ju','📘 Facebook while studying','lower semester GPA'],['ct','📏 after controls','still lower GPA'],['pa','⏱️ 7+ media','same time, lower exams'],['s1','📖 reading','understood, but slower'],['s2','🌐 report with Internet','lower quality']].forEach((p,i)=>{const on=DONE(S,p[0]),y=58+i*31;s+=BX(326,y,300,26,on?'#fbecea':'#fff',on?'#c0392b':'#c9cfd9',1.4,10)+(on?`<text x="336" y="${y+17}" font-weight="700" font-size="10.8" fill="#34466b">${p[1]}: <tspan fill="#c0392b">${p[2]}</tspan></text>`:`<text x="476" y="${y+17}" ${mid} font-size="11" fill="#9aa3ad">?</text>`)});
  s+=`<text x="320" y="236" ${mid} class="t-s">${S.end?'Outside class the mechanism is the same: switching overloads capacity':'Pp. 8–9 of the review'}</text>`;return s},
 rounds:R,end:['Outside class, media multitasking goes with lower grades and exams even','with equal study time, and it makes reading slower and reports worse.'],
 endOut:`<b>🏁 Outside mirrors inside.</b> Multitasking during homework or studying requires task-switching, may overload processing capacity and prevent deeper learning: the bottleneck and the scattered attention hypothesis again. One difference will matter in step 9: at home you control the pace.`,extras:[]});
})();

/* ---------- step 8 · misjudging it ---------- */
JUDGE('prScene',{title:'What students believe, and what self-regulation does',hook:'Hook: beliefs versus behaviour',role:'May & Elder, 2018',
 R:[{claim:['68% of students believed they could follow a lecture','and text at the same time.'],a:'study',concept:'Clayson and Haley (2012).',why:['Yet students who texted received lower grades.']},
 {claim:['Students underreported their instant messaging','by about 40%.'],a:'study',concept:'Kraushaar and Novak (2010).',why:['E-mail by 7%, instant messaging by 40%: poor awareness of their own behaviour.']},
 {claim:['Students who never saw their scores still felt less','confident about multitasking after the exam.'],a:'study',concept:'Downs et al. (2015).',why:['Several conditions reported significantly less confidence, without seeing scores.']},
 {claim:['Texting fully explains why self-regulated students','keep their attention in class.'],a:'wrong',concept:'Partial mediation.',why:['Wei et al. (2012): texting partially mediates self-regulation → attention; attention fully','mediates texting → learning (a survey link).']},
 {claim:['Students accurately estimate how much media use','will hurt their homework performance.'],a:'wrong',concept:'Calderwood et al. (2016).',why:['They predicted the right direction but underestimated the effect on performance.']}],
 end:['Students overestimate their multitasking and underreport it.','Self-regulation goes with less texting and more sustained attention.']});


/* ---------- step 9 · time or understanding ---------- */
GRAPH('paScene',{title:'Read the data: time or understanding?',hook:'Hook: who controls the pace?',
 R:[{c:['Fox et al. (2009): reading time (minutes) for students who chatted on instant','messaging while reading, and for students who did not.'],q:'Which graph shows the result?',a:0,concept:'Time.',
   g:[{max:15,bars:[['Chat',12.56,'#c0392b','12.56'],['No chat',8.23,'#34466b','8.23']]},{max:15,bars:[['Chat',8.23,'#c0392b','8.23'],['No chat',12.56,'#34466b','12.56']]},{max:15,bars:[['Chat',10,'#c0392b','10'],['No chat',10,'#34466b','10']]}],
   say:['Chatting readers took 12.56 minutes against 8.23; comprehension was not harmed, perhaps','because they could reread after an interruption.'],note:'Minutes as reported.'},
  {c:['Pashler, Kang and Ip (2013): listening with chats; the audio PAUSED during chats,','or KEPT RUNNING. Bars: comprehension (illustrative).'],q:'Which graph fits their result?',a:2,concept:'Who controls the pace.',
   g:[{bars:[['Paused',40,'#c0392b',''],['Running',75,'#2f8a57','']]},{bars:[['Paused',55,'#a8854a',''],['Running',55,'#a8854a','']]},{bars:[['Paused',75,'#2f8a57','held up'],['Running',45,'#c0392b','reduced']]}],
   say:['Paused audio: comprehension held up; running audio: interruptions reduced comprehension.','Self-paced work can be repaired at a cost in time; time-contingent work cannot.'],note:'Illustrative heights; the pattern is as reported.'}],
 end:['Self-paced tasks: multitasking costs time, not always understanding.','Time-contingent tasks (lectures): it costs understanding.']});


/* ---------- step 10 · what it concludes ---------- */
ACT('cnScene',{title:'Turn the review into practice',hook:'Hook: from how technology enters class to how its use is monitored',role:'👩‍🏫 You teach a seminar and advise students on studying.',unit:'Decision',
 meters:[['on','🎯 On-task use','#2f8a57'],['sr','🧭 Students\' self-regulation','#6d5a9e']],start:{on:35,sr:35},
 R:[{ic:'💻',c:['Your students drift off-task on laptops in your seminar.'],q:'Which task design do you choose?',concept:'Task design (Mouza, 2008).',o:[
  [['Complex, project-based tasks with clear rules for technology use'],{on:20},['Structured tasks with specific technology requirements, and project-based tasks, encouraged','on-task use; recitation and drill led to off-task use.'],1],
  [['More drill-and-practice worksheets'],{on:-10},['Recitation and drill-and-practice led to off-task use.'],0],
  [['Ban all laptops, say nothing more'],{on:5,sr:-10},['Does not build self-regulation.'],0]]},
 {ic:'📄',c:['You write your syllabus.'],q:'What do you add?',concept:'Phone policy.',o:[
  [['A clearly stated mobile phone policy'],{on:10},['A clear policy on the syllabus can decrease phone use (Chen &amp; Yan, 2016), though','policy reduces rather than removes the harm (McDonald, 2013).'],1],
  [['Nothing: policies never work'],{on:-5},['A clear policy can decrease use.'],0],
  [['A promise that phones never hurt grades'],{sr:-10},['Contradicts the evidence.'],0]]},
 {ic:'🏠',c:['Omar studies at home with his phone next to him.'],q:'What do you advise?',concept:'Monitoring use.',o:[
  [['Finish schoolwork first; keep technology in a shared room, or study in the library'],{sr:20},['Students should monitor their technology use: work first, technology in communal areas,','or study in communal areas.'],1],
  [['Multitask more to train his attention'],{sr:-10},['The trained-attention view is not supported for this.'],0],
  [['Study with more media at once to save time'],{sr:-10},['Patterson (2017): same study time, lower exam scores.'],0]]}],
 end:['Design tasks and policies that keep use on-task.','In the long run, students\' own self-regulation is the answer.']});


Object.assign(TT,{
'r-mm-1':{fit:'The theme asks what digital media do to learning. Before any finding, we need to know what media multitasking is and how common it is.',
 key:'Media multitasking means two or more media <b>at the same time</b>, and for students it is the normal way of using media, not the exception.',
 think:'Two radios playing in one small room. Each one alone is fine; together you catch half of each. Media multitasking is turning on the second radio while you are trying to listen to the first.',
 tip:'If a question asks for the definition, say "two or more media at the same time" and name the three mental habits: dividing attention, switching attention, keeping several trains of thought.'},
'r-mm-2':{fit:'The theme asks why digital media could harm learning. The answer starts with a limited resource: attention.',
 key:'Attention is limited and selective. In bottleneck theory only one task passes at a time, so "multitasking" is really switching, and each switch costs the learning task.',
 think:'A one-lane bridge. However many cars want to cross, they cross one at a time; while the message crosses, the lecture waits, and in a lecture the next car does not wait for you.',
 tip:'Know the three sources the review builds on: information processing theory (limited resources, an executive system), the scattered attention hypothesis, and bottleneck theory (Broadbent, 1958).'},
'r-mm-3':{fit:'The theme\'s first question asks for the hypotheses about media multitasking and how they are alike and different. This step answers it.',
 key:'Scattered and trained attention make <b>opposite</b> predictions about the long-term habit; the evidence mostly supports scattered attention, but the long term is untested.',
 think:'Rain on a path. Scattered attention: the path washes away (control wears down). Trained attention: the path is walked so often it becomes a road (control gets stronger). The evidence so far looks more like washing away.',
 tip:'Sort findings by what they show: a cost at the moment (bottleneck), worse control in heavy multitaskers (scattered), or better or wider control (trained). Cain and Mitroff (2011) is the classic "trained" example.'},
'r-mm-4':{fit:'The theme asks why multitasking costs some people more than others. Working memory is the second theoretical lens.',
 key:'Working memory predicts multitasking ability even with single-task tests (Redick, 2016), so it may be <b>fundamental</b>; Cain et al. (2016) found only an association.',
 think:'A small desk. You can only work with what fits on it; a second task puts its own papers on the same desk, and what lies on the desk decides what catches your eye.',
 tip:'Watch the words "associated" and "perhaps fundamental". An association does not show cause, and the review hedges its conclusion about working memory.'},
'r-mm-5':{fit:'The theme asks how media multitasking affects academic performance. The phone in class is the most studied case.',
 key:'Off-task texting costs test scores, notes and recall; the <b>purpose</b> of use matters (on-task versus off-task), and policies reduce but do not remove the cost.',
 think:'Answering the door during a film. Every time you go, you miss a scene; if the visitor is talking about the film, you miss less.',
 tip:'Remember the winner of each comparison more than the exact numbers: low over high texting, no phone over phone, lecture-related over unrelated texts, and no policy that removed the link.'},
'r-mm-6':{fit:'The theme asks how media multitasking affects academic performance, and for whom. This step adds laptops, social media and neighbours.',
 key:'The device is not the problem; off-task use is. It harms the user and the neighbour, and practice, skill or interest did not protect anyone.',
 think:'Smoking in a shared room: the smoker breathes most of it, but the person at the next table breathes some too. Sana et al. (2013) found a similar "second-hand" cost of a multitasking laptop.',
 tip:'In Downs et al. (2015), know which conditions did worse (1, 4, 6: social media) and that laptop note-taking did not. Random assignment is what makes it causal.'},
'r-mm-7':{fit:'The theme asks how media multitasking affects academic performance. Here the setting moves from the lecture hall to the student\'s own desk.',
 key:'At home, multitasking goes with lower grades even with equal study time and after controls; reading gets slower and reports with Internet access get worse.',
 think:'Cooking while answering the phone. The meal still gets made, but it takes longer and burns more often, and spending more hours in the kitchen does not fix it.',
 tip:'"After controlling for high school GPA" answers the objection that weaker students just text more. And Patterson (2017): study time did not differ, exam scores did.'},
'r-mm-8':{fit:'The theme asks what roles self-regulation and metacognition play in media multitasking. This step is where Theme 3 returns.',
 key:'Students sense a cost but are poor at judging and regulating it; students with more self-regulation are less likely to text in class and keep more attention (Wei et al., 2012).',
 think:'A driver who feels a bit tired but is sure she is fine to drive. She notices something, but misjudges how much, and the tiredness itself makes her judgment worse.',
 tip:'Learn Wei et al.\'s chain in order: self-regulation → texting (−) → sustained attention (−) → learning. Texting is a partial mediator; attention is a full mediator.'},
'r-mm-9':{fit:'The theme asks how media multitasking affects learning, and the answer depends on the task. Pace decides whether the damage can be repaired.',
 key:'Multitasking always costs time; it costs understanding when the material runs on without you, so lectures are more vulnerable than homework.',
 think:'Watching a series. On your own screen you pause and rewind when the phone rings; in the cinema the film runs on, and the scene you missed is gone.',
 tip:'Pashler et al. (2013): reading or paused audio, comprehension intact; audio that runs on, comprehension down. Efficiency and comprehension are two different outcomes.'},
'r-mm-10':{fit:'The theme ends with strategies against the negative effects and guidelines for responsible phone use. This step gives the review\'s answer.',
 key:'Media multitasking harms learning broadly; the long-term answer is the student\'s own <b>self-regulation</b>, supported by task design and clear policies.',
 think:'A diet. Banning sweets from the house helps a bit (a policy), cooking good meals helps more (task design), but in the end the person has to learn to choose (self-regulation).',
 tip:'Table 1 is a count of studies, not effect sizes. For strategy questions, match the advice to its source: Mouza (2008) tasks, Chen and Yan (2016) syllabus policy, communal study places for students.'}
});

Object.assign(GLOSS,{
mmt:['Media multitasking','Using two or more media at the same time. It involves dividing attention, switching attention, and keeping several trains of thought going.'],
attn:['Attention','How people actively process specific information in their environment. Attention is selective: it enhances processing of what is attended and diminishes processing of what is not.'],
ipt:['Information processing theory','A view of the mind as a system with limited resources, which an executive system allocates to tasks. When demand exceeds capacity, the system overloads and performance suffers.'],
bott:['Bottleneck theory','Attention can serve only one task at a time: stimuli meet a bottleneck where one item is processed at a time, and the second task is postponed (Broadbent, 1958). Multitasking is really switching.'],
cogc:['Cognitive control','Processes that keep behaviour on the goal: focusing on relevant information, filtering irrelevant information, switching efficiently between tasks, and holding information temporarily.'],
scat:['Scattered attention hypothesis','Long-term media multitasking disrupts cognitive control, so people drift to their preferred task instead of staying focused. The research supports it more than the trained view.'],
trai:['Trained attention hypothesis','Frequent media multitasking could train and improve cognitive control, for example the ability to filter irrelevant information. Not yet tested well over the long term.'],
wmem:['Working memory','A limited temporary store that holds information so it can be used for current goals. Visual working memory does this for visual information.'],
onoff:['On-task versus off-task','On-task multitasking serves the learning task (texting about the lecture); off-task multitasking does not (chatting about other things). Off-task use did the most harm.'],
medi:['Mediator','The middle step that carries an effect: A → B → C. Partial mediation: part of the effect runs through B. Full mediation: all of it does.'],
tcon:['Time-contingent task','A task with a time limit or a pace set by someone else, such as a lecture or a timed essay. Missed understanding cannot be repaired by going back.']
});
