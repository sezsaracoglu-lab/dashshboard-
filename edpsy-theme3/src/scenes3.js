/* ================= THEME 3 · READING 3 · SOCIAL COGNITIVE PERSPECTIVE (Usher & Schunk, 2017) ================= */
const ZONE=(S,k,x,y,w,h,on,fill,col,r=14)=>{const pick=S.r&&S.r.pick&&!S.ans&&!S.end;return `<g ${S.z(k)}>`+BX(x,y,w,h,on?fill:'#fff',on?col:(pick?'#34466b':'#c9cfd9'),on?2:1.5,r,(!on&&pick)?'stroke-dasharray="6 4"':'')};
const placed=(S,R,zone)=>R.filter(r=>r.pick===zone&&(S.got[r.k]||S.end));

/* ---------- step 2 · environments ---------- */
(function(){
const RM=[{k:'imp',ic:'🏛️',nm:'IMPOSED',sub:'put on you',c:'#34466b',f:'#e3ecf7'},{k:'sel',ic:'🧭',nm:'SELECTED',sub:'chosen inside it',c:'#a8854a',f:'#f6eedd'},{k:'cre',ic:'🛠️',nm:'CREATED',sub:'built by you',c:'#2f8a57',f:'#e2f1e6'}];
const R=[
 {k:'e1',ic:'🏫',c:['Sofia must attend school five days a week; the school sets','her timetable.'],pick:'imp',short:'school and timetable',say:`<b>🏛️ Imposed.</b> Students spend a great deal of time in the imposed environment of school.`},
 {k:'e2',ic:'🎤',c:['Within that school, Sofia chooses the debate club and an','advanced maths elective.'],pick:'sel',short:'debate club, maths elective',say:`<b>🧭 Selected.</b> By choosing classes, social groups and activities, students gain some leverage over their academic environment, which may strongly influence whether they thrive or withdraw.`},
 {k:'e3',ic:'👥',c:['In study hour she sits with classmates who work hard.'],pick:'sel',short:'a hard-working table',say:`<b>🧭 Selected.</b> Choosing a social group is part of the selected environment. Step 6 returns to this: picking settings with helpful social contagion, like a library full of focused students.`},
 {k:'e4',ic:'💻',c:['Sofia starts an online study group with a shared planner.'],pick:'cre',short:'online study group',say:`<b>🛠️ Created.</b> Students can create learning environments with physical, social or technological resources (the chapter names social media). This needs a high degree of agentic control.`},
 {k:'e5',ic:'⏱️',c:['At home she sets up a quiet corner with a timer and her notes.'],pick:'cre',short:'quiet corner, timer',say:`<b>🛠️ Created</b>, with physical resources: a self-tailored environment.`},
 {k:'d1',ic:'📅',c:['Her friend Daniel lets teachers\' deadlines and his parents\' reminders','run all of his studying.'],q:'How does the chapter explain this?',o:[['Self-control feels aversive:','he leans on external controls'],['Imposed environments','make selecting','impossible'],['He simply','has no agency']],set:{ext:1},say:`<b>External controls.</b> Having the potential for agency does not mean using it: many find too much self-control aversive and grow comfortable handing tasks to external controls (Bandura, 1986, 2016).`},
 {k:'d2',ic:'💡',c:['Daniel\'s parents wish he would take more initiative.'],q:'What must he believe before he internalizes high standards?',o:[['That his own actions can','create better circumstances'],['That his teachers','will reward him'],['That the school','will change']],say:`<b>Belief in his own influence.</b> If students do not believe their own thinking and doing can improve their situation, they may never adopt high standards as their own or steer themselves toward them.`}];
SEQ('envScene','envOut',{title:'Sofia\'s week: three kinds of environment',hook:'Hook: put on you · chosen inside it · built by you',unit:'Moment',cue:'Tap the room this moment belongs to',
 draw(S){let s='';RM.forEach((m,i)=>{const x=12+i*208,on=placed(S,R,m.k).length>0||S.end;s+=ZONE(S,m.k,x,56,200,170,on,m.f,m.c)+`<text x="${x+100}" y="86" ${mid} font-size="24">${m.ic}</text><text x="${x+100}" y="110" ${mid} font-weight="700" font-size="12.5" fill="${m.c}">${m.nm}</text><text x="${x+100}" y="126" ${mid} font-size="10.5" fill="#6b7280">${m.sub}</text>`;
  placed(S,R,m.k).forEach((r,j)=>{s+=BX(x+12,136+j*28,176,22,'#fff',m.c,1,8)+`<text x="${x+100}" y="151" dy="${j*28}" ${mid} font-size="10.5" fill="#2f3542">${r.ic} ${r.short}</text>`});s+='</g>'});
  s+=`<path d="M60 236 L580 236" stroke="#c9a96e" stroke-width="2"/><path d="M580 236 l-9 -6 v12z" fill="#c9a96e"/><text x="320" y="252" ${mid} font-size="10.5" fill="#6b7280">${S.got.d1||S.end?'more agentic control needed → but many hand control to external structures':'more agentic control needed →'}</text>`;return s},
 rounds:R,end:['School is imposed, but students choose a lot within it and can build','their own spaces; whether they do depends on believing it makes a difference.'],
 endOut:`<b>🏁 Imposed, selected, created</b> (Bandura, 1986). Agency is a potential, not a guarantee: a healthy self-regulatory repertoire takes great energy and cognitive, motivational and emotional resources.`,
 extras:[]});
})();

/* ---------- step 3 · subfunctions ---------- */
(function(){
const G=[{k:'obs',ic:'👁️',nm:'SELF-OBSERVATION',sub:'notice what you think and do',c:'#34466b',f:'#e3ecf7'},{k:'eva',ic:'⚖️',nm:'SELF-EVALUATION',sub:'judge it against a standard',c:'#a8854a',f:'#f6eedd'},{k:'rea',ic:'🤲',nm:'SELF-REACTION',sub:'reward, satisfaction, adjust',c:'#2f8a57',f:'#e2f1e6'}];
const R=[
 {k:'s1',ic:'⌚',c:['Omar logs his running times and notices he slows down in the','last kilometre.'],pick:'obs',short:'logs times, notices',say:`<b>👁️ Self-observation</b>: attending to one's own behaviour gives the information needed for self-directed change.`},
 {k:'s2',ic:'🏅',c:['Omar compares today\'s time with his personal best from last month.'],pick:'eva',short:'vs his personal best',say:`<b>⚖️ Self-evaluation.</b> One's own past performances can modify personal standards: hence the motivating power of personal bests.`},
 {k:'s3',ic:'🍝',c:['Omar promises himself his favourite meal if he runs the 10 km','without walking.'],pick:'rea',short:'meal if he makes it',say:`<b>🤲 Self-reaction</b>: a tangible self-reward contingent on the desired performance, most useful when outside demands are weak, like the chapter's runner on a 10-mile course.`},
 {k:'s4',ic:'📋',c:['His coach sets clear target times and gives consistent feedback;','soon Omar holds himself to them even when she is not there.'],pick:'eva',short:'coach\'s targets, now his',say:`<b>⚖️ Self-evaluation</b> with an internalized standard. Standards that are consistent and explicit are often internalized easily, and teach learners to evaluate themselves independently.`},
 {k:'s5',ic:'😊',c:['Beating the standard he set himself makes him proud, and he','keeps training longer.'],pick:'rea',short:'proud, trains longer',say:`<b>🤲 Self-reaction: self-satisfaction.</b> Effort and persistence go up when self-satisfaction hinges on meeting one's own standards (Bandura, 1986).`},
 {k:'a1',ic:'🎮',c:['Omar\'s brother Adam knows he games for hours and barely moves,','yet nothing changes.'],q:'Why might awareness not lead to change?',o:[['He feels no control and','does not value exercise'],['He lacks','self-observation'],['His standards','are too high']],set:{why:1},say:`<b>Mediating factors.</b> The chapter's own example: a gaming teenager aware of his sedentary lifestyle who does not feel much control or value physical activity. Timing and motivation matter too. Self-observation alone is not reliably related to self-regulation.`},
 {k:'a2',ic:'🧩',c:['Omar tries to watch his breathing, pace and posture during a new,','complicated interval session.'],q:'What does the chapter say about this?',o:[['Complexity costs attention','and working memory'],['Complex tasks make','self-observation','easier'],['Self-observation','needs no resources']],say:`<b>Cognitive cost.</b> The more complex a task, the higher the cost in attentional resources and working memory, which limits how much one can attend to self-relevant information.`}];
SEQ('subScene','subOut',{title:'Omar trains for a race: three subfunctions',hook:'Hook: notice it · judge it · respond to it',unit:'Moment',cue:'Tap the subfunction this moment shows',
 draw(S){let s='';G.forEach((m,i)=>{const x=12+i*208,on=placed(S,R,m.k).length>0||S.end;s+=ZONE(S,m.k,x,56,200,158,on,m.f,m.c)+`<circle cx="${x+100}" cy="86" r="20" fill="#fff" stroke="${m.c}" stroke-width="1.5"/><text x="${x+100}" y="93" ${mid} font-size="20">${m.ic}</text><text x="${x+100}" y="124" ${mid} font-weight="700" font-size="12" fill="${m.c}">${m.nm}</text><text x="${x+100}" y="140" ${mid} font-size="10.5" fill="#6b7280">${m.sub}</text>`;
  placed(S,R,m.k).forEach((r,j)=>{s+=BX(x+12,150+j*28,176,22,'#fff',m.c,1,8)+`<text x="${x+100}" y="165" dy="${j*28}" ${mid} font-size="10.5" fill="#2f3542">${r.ic} ${r.short}</text>`});s+='</g>'});
  s+=`<path d="M214 86 L218 86 M422 86 L426 86" stroke="#c9a96e" stroke-width="5"/>`+BX(12,222,616,32,S.got.a1||S.end?'#fbecea':'#fff',S.got.a1||S.end?'#c0392b':'#e8e1d3',1.2,10)+`<text x="320" y="243" ${mid} font-size="11" fill="${S.got.a1||S.end?'#c0392b':'#9aa3ad'}">${S.got.a1||S.end?'⚠ Noticing alone is not enough: control, value, timing and motivation decide':'Is noticing enough to change? …'}</text>`;return s},
 rounds:R,end:['Notice it, judge it against a standard you value, and respond to it:','without the other links, noticing alone does not reliably lead to change.'],
 endOut:`<b>🏁 Three subfunctions</b> (Bandura, 1986): self-observation, self-evaluation and self-reaction. People are not weathervanes: thanks to agency they judge themselves against standards they have weighed and chosen.`,
 extras:[['📏 Where standards come from',`External standards are conveyed explicitly (cut-off scores) and tacitly (recognition for high expectations), taught directly or passed on by models: a girl who sees her mother expect perfection may judge herself harshly. Consistent, explicit standards are internalized more easily; conflicting standards can leave a person unsure how to act.`]]});
})();

/* ---------- step 4 · the cycle (Figure 2.1) ---------- */
(function(){
const PH={pe:{x:140,y:54,w:360,h:74,nm:'PERFORMANCE',ic:'🏃',c:'#a8854a',f:'#f6eedd',cols:[['Monitoring','of cognition/emotion','of task/environment','of one\'s efforts'],['Strategy use','note taking','help-seeking','self-talk']]},
 fo:{x:12,y:172,w:300,h:84,nm:'FORETHOUGHT',ic:'🔭',c:'#34466b',f:'#e3ecf7',cols:[['Task analysis','planning','goal setting','visualization'],['Motivation, beliefs','self-efficacy','outcome expectations','implicit theory of ability','stereotype awareness']]},
 re:{x:328,y:172,w:300,h:84,nm:'REFLECTION',ic:'🪞',c:'#2f8a57',f:'#e2f1e6',cols:[['Assessment','causal attribution','strategic review'],['Self-reaction','rewards/sanctions','emotional response','revision of goals']]}};
const R=[
 {k:'c1',ic:'🗂️',c:['Three weeks before the biology exam, Emma breaks the material into','chapters and plans which to study each day.'],pick:'fo',say:`<b>🔭 Forethought: task analysis</b> (planning): breaking a complex task into manageable parts and choosing strategies, before any action.`},
 {k:'c2',ic:'🤔',c:['Emma asks herself whether she can keep a study schedule going','for three whole weeks.'],pick:'fo',say:`<b>🔭 Forethought: self-efficacy for self-regulation</b>, not the same as self-efficacy for the subject. The chapter's example: a teenager judging whether she can understand a long 19th-century novel, and whether she can make time and attention to read it.`},
 {k:'c3',ic:'📝',c:['While studying she notices her attention drifting and switches to','taking notes.'],pick:'pe',say:`<b>🏃 Performance: monitoring and strategy use.</b> Self-monitoring is observing one's thoughts and actions and adapting; note taking is one of the strategies in the figure.`},
 {k:'c4',ic:'✉️',c:['Stuck on a diagram of the cell cycle, she emails her teacher.'],pick:'pe',say:`<b>🏃 Performance: help-seeking</b>: deciding whether, when and how to seek help.`},
 {k:'c5',ic:'📉',c:['Emma\'s grade is mediocre. She decides her study approach, not her','talent, was the problem.'],pick:'re',say:`<b>🪞 Reflection: causal attribution</b> to an internal, changeable cause, which lets her plan differently next time. This is the chapter's own biology example.`},
 {k:'c6',ic:'🎬',c:['After the exam she treats herself to a film because she met','her study goal.'],pick:'re',say:`<b>🪞 Reflection: self-reaction</b> (rewards and sanctions), depending on whether her performance met her goals. This often starts a new cycle.`},
 {k:'c7',ic:'🎯',c:['Looking back at her result, she decides her goal was too low','and revises it.'],pick:'re',say:`<b>🪞 Reflection: revision of goals</b>, which feeds the next round of forethought.`},
 {k:'q1',ic:'⚙️',c:['Self-observation, self-evaluation and self-reaction sit in the','centre of Figure 2.1.'],q:'In which phases are they involved?',o:[['In all three','phases'],['Only in','reflection'],['Only in','performance']],set:{mid:1},say:`<b>In every phase.</b> The three subfunctions are involved at each of the three phases of self-regulated learning.`},
 {k:'q2',ic:'⏳',c:['Emma\'s cycle covered three weeks.'],q:'How long can one cycle take?',o:[['Minutes, days or years,','depending on the activity'],['Always one','lesson'],['Always one','school year']],say:`<b>Any length</b> (Zimmerman, 2011): the cycle applies to large and small events alike.`}];
SEQ('cycScene','cycOut',{title:'Figure 2.1: the cycle of self-regulated learning',hook:'Hook: think ahead · do · look back',unit:'Move',cue:'Tap the phase this move belongs to',
 draw(S){let s='';Object.entries(PH).forEach(([k,p])=>{const on=placed(S,R,k).length>0||S.end;s+=ZONE(S,k,p.x,p.y,p.w,p.h,on,p.f,p.c,12);
   if(on){s+=`<text x="${p.x+10}" y="${p.y+15}" font-weight="700" font-size="11.5" fill="${p.c}">${p.ic} ${p.nm}</text>`;const cw=(p.w-20)/2;p.cols.forEach((col,j)=>{s+=`<text x="${p.x+10+j*cw}" y="${p.y+30}" font-weight="700" font-size="10.5" fill="#2f3542">${col[0]}</text>`+col.slice(1).map((t,i)=>`<text x="${p.x+10+j*cw}" y="${p.y+42+i*11}" font-size="10.5" fill="#6b7280">· ${t}</text>`).join('')})}
   else s+=`<text x="${p.x+p.w/2}" y="${p.y+p.h/2-2}" ${mid} font-size="20">${p.ic}</text><text x="${p.x+p.w/2}" y="${p.y+p.h/2+18}" ${mid} font-weight="700" font-size="11.5" fill="#34466b">${p.nm} ?</text>`;s+='</g>'});
  const m=S.got.q1||S.end;s+=BX(214,134,212,34,m?'#efeaf7':'#fff','#6d5a9e',m?2:1.2,17)+`<text x="320" y="149" ${mid} font-weight="700" font-size="10.5" fill="#6d5a9e">${m?'observe · evaluate · react':'subfunctions'}</text><text x="320" y="162" ${mid} font-size="10.5" fill="#6b7280">${m?'in every phase':'where do they work?'}</text>`;
  s+=`<path d="M100 172 C100 140 120 110 136 100" fill="none" stroke="#c9a96e" stroke-width="2.4"/><path d="M136 100 l-10 1 l5 8z" fill="#c9a96e"/><path d="M504 100 C520 110 540 140 540 170" fill="none" stroke="#c9a96e" stroke-width="2.4"/><path d="M540 172 l-5 -9 l10 0z" fill="#c9a96e"/><path d="M326 214 L316 214" stroke="#c9a96e" stroke-width="3"/><path d="M314 214 l9 -6 v12z" fill="#c9a96e"/>`;return s},
 rounds:R,end:['Before: analyse the task and believe you can. During: monitor and use','strategies. After: explain, react and set new goals, which starts the next cycle.'],
 endOut:`<b>🏁 Zimmerman's (2000) cycle</b>, redrawn from Figure 2.1 (p. 22). Regulation also covers thoughts and emotions, and sometimes not acting at all, which can take as much effort as acting.`,
 extras:[['😤 One feeling, two outcomes',`Emotional responses in reflection can help or hinder: after a challenging task, frustration leads one student to renewed determination and another to withdrawal of effort. Reflection can also revise self-efficacy in that domain (Schunk &amp; Usher, 2011).`]]});
})();

/* ---------- step 5 · development ---------- */
ORD('devScene',{title:'Lucas learns to write an essay: four levels',hook:'Hook: social first, then self',
 R:[{q:'Order Lucas\'s path (Schunk &amp; Zimmerman\'s social-self progression)',concept:'Four levels.',items:[
   ['👀 Observation','watches his teacher write aloud','First he observes a model.'],
   ['✍️ Emulation','writes with her steps, gets feedback','Then he practises the observed pattern with feedback.'],
   ['🔒 Self-control','alone, following her plan exactly','Then alone, still using the model\'s patterns.'],
   ['🧭 Self-regulation','adapts the plan to a strict word limit','Finally he adapts to new conditions.']],
  say:['In levels 1–2 influence is social, in levels 3–4 internalized; self-efficacy develops at every','level. This is one route to self-regulation, not the only one.']}],
 end:['Observation → emulation → self-control → self-regulation.','Self-efficacy grows at every level.']});


/* ---------- step 6 · six components ---------- */
(function(){
const CP=[{k:'cog',ic:'🧠',nm:'Cognition',sub:['memory, executive functions,','metacognition'],c:'#34466b',f:'#e3ecf7'},{k:'beh',ic:'🏃',nm:'Behaviour',sub:['strategies, procrastination,','self-handicapping'],c:'#2f8a57',f:'#e2f1e6'},{k:'mot',ic:'🔥',nm:'Motivation',sub:['self-efficacy, goals,','self-set rewards'],c:'#a8854a',f:'#f6eedd'},
 {k:'emo',ic:'💓',nm:'Emotion',sub:['pride, shame, fear,','coping self-efficacy'],c:'#c0392b',f:'#fbecea'},{k:'soc',ic:'👥',nm:'Social',sub:['models, help-seeking,','co-regulation'],c:'#6d5a9e',f:'#efeaf7'},{k:'env',ic:'🏙️',nm:'Environment',sub:['external structures,','stressors, tailoring'],c:'#34466b',f:'#f7f5f0'}];
CP.forEach((t,i)=>{t.x=12+(i%3)*208;t.y=54+Math.floor(i/3)*96;t.w=200;t.h=90});
const R=[
 {k:'k1',cp:'cog',ic:'🧠',c:['Hofmann, Schmeichel and Baddeley (2012) name three executive','functions that self-regulatory success depends on.'],q:'Which three?',o:[['Working memory, inhibitory','control, task switching'],['Attention, perception,','recall'],['Planning, motivation,','feedback']],say:`<b>🧠 Cognition.</b> Working memory, inhibitory control and task-switching flexibility. A student with poor inhibitory control might mindlessly follow a bad crowd of peers.`},
 {k:'k2',cp:'cog',ic:'⛹️',c:['An experienced basketball player monitors every movement closely','during a match.'],q:'What does the chapter suggest?',o:[['Once skilled, extra','monitoring may impede'],['More monitoring','always helps'],['Monitoring matters','only for experts']],say:`<b>🧠 Cognition.</b> The need for monitoring may be highest while a skill is being developed; after proficiency, heightened self-monitoring might impede performance (Mace et al., 2001).`},
 {k:'k3',cp:'beh',ic:'⏰',c:['Klassen, Krawchuk and Rajani (2008) studied undergraduates with low','self-efficacy for self-regulation.'],q:'What were they more likely to do?',o:[['Procrastinate'],['Seek help','early'],['Study','longer']],say:`<b>🏃 Behaviour.</b> Undergraduates with lower self-efficacy for self-regulation were more likely to procrastinate.`},
 {k:'k4',cp:'beh',ic:'🧱',c:['A meta-analysis of over 25,000 students looked at self-handicapping:','excuses, withdrawing effort, poor study settings.'],q:'How was it related to grades?',o:[['To poorer academic','performance'],['To better performance,','less pressure'],['No relation','was found']],say:`<b>🏃 Behaviour.</b> Self-handicapping was related to poorer academic performance (Schwinger et al., 2014). Learners who fear failing expectations self-handicap so they can blame an external cause.`},
 {k:'k5',cp:'mot',ic:'🎁',c:['Two ways to stick to a study plan: a reward you set for yourself,','or praise and money from others.'],q:'Which has been shown to motivate more?',o:[['The self-set','incentive'],['Praise or money','from others'],['Both','equally']],say:`<b>🔥 Motivation.</b> Rewards people promise themselves have been shown to motivate more than praise or money from others (Bandura, 1986); leaning on external regulators goes with lower motivation.`},
 {k:'k6',cp:'mot',ic:'🌍',c:['Yeager et al. (2014) looked at adolescents who learn in order to','benefit others beyond themselves.'],q:'What went with this self-transcendent purpose?',o:[['More persistence','and self-control'],['Less interest','in grades'],['More fear','of failure']],say:`<b>🔥 Motivation.</b> A self-transcendent purpose was positively related to persistence and self-control. Mastery goals likewise go with more adaptive strategies (Schunk &amp; Ertmer, 2000).`},
 {k:'k7',cp:'emo',ic:'😞',c:['After a failure, a student feels shame and anxiety, and believes','the causes are beyond her control.'],q:'What does this tend to lead to?',o:[['Task avoidance','and withdrawal'],['Renewed effort and','higher aspirations'],['More help-','seeking']],say:`<b>💓 Emotion.</b> Shame, depression and anxiety, particularly when factors feel uncontrollable, can lead to self-destructive strategies such as task avoidance and withdrawal (Pekrun et al., 2002). Pride with personal responsibility leads to renewed effort.`},
 {k:'k8',cp:'soc',ic:'🗣️',c:['Nadia watches a classmate describe how hard she struggled with','statistics and how she kept at it.'],q:'What can such a coping model do?',o:[['Persuade onlookers that','effort will work for them'],['Lower observers\' efficacy','by showing difficulty'],['Teach strategy','but never belief']],say:`<b>👥 Social.</b> Coping models, who talk about their own hard-won progress, can persuade onlookers that effort will work for them too (Pajares, 2006); a similar peer succeeding through effort can also be motivating.`},
 {k:'k9',cp:'env',ic:'⚠️',c:['Schmader, Johns and Forbes (2008): students in a setting where','social messages feel threatening, such as stereotype threat.'],q:'What happens to their self-regulation?',o:[['Less cognitive power is','left for the task'],['They regulate the','task better'],['Nothing, if they','are motivated']],say:`<b>🏙️ Environment.</b> Managing the threat takes effort, so less cognitive power is left for regulating performance: emotion regulation comes at the expense of cognitive regulation. A strong sense of efficacy can act as a buffer.`},
 {k:'k10',cp:'env',ic:'📆',c:['A school sets strict deadlines, daily checks and sanctions for','everything students do.'],q:'What may happen to the students?',o:[['They may become used','to external regulation'],['They develop self-','regulation faster'],['They stop needing','any standards']],say:`<b>🏙️ Environment.</b> With high external demands, students need their own self-regulatory skills less and may become habituated to external regulation. Direct instruction can still build self-observation and self-evaluation (Schunk &amp; DiBenedetto, 2014).`}];
SEQ('compScene','compOut',{title:'Six components, one web',hook:'Hook: think · act · want · feel · others · surroundings',unit:'Finding',
 draw(S){const op=new Set(R.filter(r=>S.got[r.k]).map(r=>r.cp));let s=CP.map(t=>TILE(S,op.has(t.k)||S.end,Object.assign({},t,{nm:[t.nm],q:[t.nm,'?']}),{ty:50,icy:26,fs:12.5,lh:15})).join('');
  if(S.end)s+=`<text x="320" y="254" ${mid} font-size="10.5" fill="#6b7280">they do not act alone: each can be the goal or the subgoal of another</text>`;return s},
 rounds:R,end:['Cognition, behaviour, motivation, emotion, social and environment','do not act alone: they interact in every act of self-regulation.'],
 endOut:`<b>🏁 Six interacting components</b> (Bandura; Zimmerman). Each can be the goal of one's efforts, a subgoal of another effort, or both.`,
 extras:[['🎨 Incubation',`Artists and writers stress incubation, stopping cognitive monitoring at advanced stages of creative work (Hao et al., 2015); experienced athletes are coached not to over-think habitual movements.`]]});
})();

/* ---------- step 7 · the clinic ---------- */
ACT('clinScene',{title:'Classroom clinic: symptom → treatment',hook:'Hook: diagnose, then pick the move',role:'👩‍🏫 You coach four students who struggle with self-regulation.',unit:'Student',
 meters:[['eff','💪 Self-efficacy','#6d5a9e'],['own','🧭 Ownership of learning','#2f8a57']],start:{eff:35,own:35},
 R:[{ic:'😟',c:['Aisha is sure she will never be good at maths and gives up at the first hard','problem.'],q:'Which move do you make?',concept:'Mastery experiences.',o:[
  [['Structure step-by-step mastery experiences'],{eff:20},['Mastery is typically the strongest source of self-efficacy (Usher &amp; Pajares, 2008).'],1],
  [['Tell her maths is not for everyone'],{eff:-15},['That confirms her low self-efficacy.'],0],
  [['Give her harder problems to toughen her up'],{eff:-10},['More failure, not mastery.'],0]]},
 {ic:'⭐',c:['Ben works only for the teacher\'s stickers and stops as soon as they end.'],q:'Which move do you make?',concept:'Self-set goals.',o:[
  [['Help him set his own goals and incentives'],{own:20},['Self-set goals and incentives motivate more than imposed ones, with more lasting effects.'],1],
  [['Give more stickers'],{own:-10},['More external control.'],0],
  [['Remove all rewards at once'],{own:-5},['Does not build his own regulation.'],0]]},
 {ic:'🔁',c:['Chloe rereads her notes for hours; the method has clearly stopped working.'],q:'Which move do you make?',concept:'Know when to stop.',o:[
  [['Help her let go of the old strategy and try another'],{own:15,eff:5},['Knowing when to drop a strategy is part of being self-regulated.'],1],
  [['Tell her to reread even longer'],{own:-10},['More of what does not work.'],0],
  [['Let her figure it out alone'],{own:-5},['Adults can help learners let go.'],0]]},
 {ic:'🌀',c:['Elena is overloaded by a complex new topic and loses track of what she is doing.'],q:'Which move do you make?',concept:'Reduce cognitive load.',o:[
  [['Scaffold the lesson and show suitable examples'],{eff:10,own:10},['Scaffolding and good exemplars reduce load, freeing resources for regulation.'],1],
  [['Add more self-monitoring forms'],{own:-5},['Under high load fewer resources are left for monitoring; reduce the load first.'],0],
  [['Speed up to cover more'],{eff:-10},['More load, not less.'],0]]}],
 end:['Match the move to the symptom: mastery, own goals, letting go, scaffolding.','Also: redirect anger to the task; focus on what can be controlled.']});

/* ---------- teaching extras, reading 3 ---------- */
Object.assign(TT,{
'r-sct-1':{fit:'The theme asks how learners take charge of their own learning. Social cognitive theory\'s answer starts here: people are not just shaped by their world; through agency and self-efficacy they shape it back.',
 key:'Person, behaviour and environment are <b>co-determinants</b> that influence each other, and <b>self-efficacy</b> is a critical determinant of self-regulation (for Bandura, the foundation of aspirations, motivation and accomplishment).',
 think:'A sailor. Wind and waves (environment) push the boat, the boat\'s course (behaviour) changes what she sees next, and her skill and confidence (person) decide how she sets the sails. None of the three alone steers.',
 friend:'"In this theory you\'re not a puppet of your surroundings or your inner drives. You, what you do and where you are all push on each other, and you can steer, especially if you believe you can."',
 hook:'<b>Person · behaviour · environment</b>, and the belief <b>"I can"</b> underneath.',
 tip:'Compare questions: name what social cognitive theory rejects (behaviour as a product of reinforcement; hidden drives; pure free choice) and what it puts in its place (reciprocal co-determinants, agency).'},
'r-sct-2':{fit:'Taking charge of learning includes taking charge of where you learn. This step shows how much of the environment a student can choose or build, and why many do not.',
 key:'Environments are <b>imposed, selected or created</b>. Agency is a potential: many hand control to <b>external structures</b> unless they believe their actions make a difference.',
 think:'A city you did not choose to live in (imposed), the neighbourhood and friends you pick within it (selected), and the home you furnish yourself (created).',
 friend:'"You don\'t choose your school, but you choose your classes and friends there, and you can build your own study setup. Lots of people don\'t, because self-control is tiring and deadlines do the job for them."',
 hook:'<b>Put on you · chosen inside it · built by you.</b>',
 tip:'If a scenario mentions social media or technology used to build a study space, it is a created environment.'},
'r-sct-3':{fit:'Inside the person, self-regulation runs on three parts. This step names them and shows why the first, noticing, is not enough on its own.',
 key:'<b>Self-observation → self-evaluation → self-reaction.</b> Self-observation alone is not reliably related to self-regulation: control, value, timing and motivation decide.',
 think:'A smart scale. It shows your weight (observation), compares it with your target (evaluation), but nothing changes until you do something about it (reaction), and only if you care about the target and feel you can change.',
 friend:'"Knowing what you do isn\'t enough. You also need a standard you care about to judge it by, and some reaction, like a reward or the satisfaction of hitting your own target."',
 hook:'<b>Notice it · judge it · respond to it.</b>',
 tip:'Watch for "awareness" scenarios: the answer is almost always that self-observation alone is not enough. Know the gaming teenager and the mother who expects perfection.'},
'r-sct-4':{fit:'The three subfunctions run in time. Zimmerman\'s cycle shows what self-regulating learners do before, during and after a task.',
 key:'<b>Forethought → performance → reflection</b>, with observation, evaluation and reaction at work in <b>every</b> phase. The cycle can take minutes or years.',
 think:'A pilot\'s flight: the pre-flight check and route plan (forethought), watching instruments and adjusting in the air (performance), the debrief afterwards that shapes the next flight plan (reflection).',
 friend:'"Before a task you plan and ask yourself if you can do it; during it you keep an eye on yourself and use strategies; after it you work out why it went the way it did and reward yourself or change your goals."',
 hook:'<b>Think ahead · do · look back.</b>',
 tip:'Place an action by its timing. Attributions, rewards and goal revision are reflection; self-efficacy and goal setting are forethought; help-seeking and self-talk are performance.'},
'r-sct-5':{fit:'Learners are not born self-regulated. This step shows how the skill moves from a model outside the learner to control inside.',
 key:'<b>Observation → emulation → self-control → self-regulation</b>: social first, then self. Self-efficacy develops at every level.',
 think:'Learning to cook: watch a chef, cook along with the video, cook the recipe alone exactly as shown, then adapt it to what is in your fridge.',
 friend:'"First you watch someone do it, then you copy them with help, then you do it alone their way, and finally you adapt it yourself. Along the way you start believing you can."',
 hook:'<b>Watch · copy · alone · adapt.</b>',
 tip:'Self-control versus self-regulation is the classic trap: alone but the model\'s way, versus adapting to new conditions.'},
'r-sct-6':{fit:'Self-regulation is fed by the whole person and her world. This step reviews the research on six components and shows how they interact.',
 key:'<b>Cognition, behaviour, motivation, emotion, social, environment</b> act together. Key findings: low self-efficacy for self-regulation → procrastination; self-handicapping → poorer performance; threat → less cognitive power for the task.',
 think:'A car: the engine (motivation), the driver\'s skill (cognition), the driving itself (behaviour), the driver\'s mood (emotion), passengers giving directions (social) and the road and traffic (environment). A problem in one shows up in the others.',
 friend:'"Self-regulation isn\'t just willpower. It depends on your memory and focus, what you actually do, why you want it, how you feel, the people around you and your surroundings, and they all affect each other."',
 hook:'<b>Think · act · want · feel · others · surroundings.</b>',
 tip:'Learn one study per component: Hofmann et al. (executive functions), Klassen et al. (procrastination), Schwinger et al. (self-handicapping, 25,000 students), Yeager et al. (purpose), Pekrun et al. (shame), Pajares (coping models), Schmader et al. (threat).'},
'r-sct-7':{fit:'The theme\'s last question is how professionals can support self-regulation. Social cognitive theory\'s answer starts with self-efficacy and hands goals over to the student.',
 key:'Build <b>self-efficacy</b> (mastery, models, feedback), support <b>self-set goals and incentives</b>, scaffold, train executive function, and teach students <b>when to stop</b> and what they can control.',
 think:'A good coach: lets you win small matches first, shows you players who came back from defeat, lets you set your own targets, and tells you when a tactic is no longer working.',
 friend:'"Help students believe they can, mostly by letting them succeed step by step. Let them set their own goals. And teach them to drop what doesn\'t work and focus on what they can control."',
 hook:'<b>Build belief · hand over goals · know when to stop.</b>',
 tip:'Mastery experiences are typically the strongest source of self-efficacy (Usher &amp; Pajares, 2008). Know James\'s 99.99% habit versus 0.01% free will.'}
});
Object.assign(GLOSS,{
agency:['Human agency','The ability to intentionally direct the course of events in one\'s life and to choose one\'s reaction to them (Bandura, 2016).'],
seff:['Self-efficacy','A person\'s belief in her capability to reach desired attainments; in social cognitive theory a critical determinant of self-regulated behaviour.'],
envs:['Imposed, selected and created environments','Bandura\'s (1986) distinction: environments put on a person, environments chosen within them, and environments built by the person.'],
subf:['Subfunctions of self-regulation','Self-observation, self-evaluation (self-judgment) and self-reaction: the three cognitive processes that produce self-regulated action (Bandura, 1986).'],
ssp:['Social-self progression','Schunk and Zimmerman\'s four levels of self-regulatory development (observation, emulation, self-control, self-regulation): influence is social first, then internalized.']
});

/* ---------- reading 3 · step 1 · three co-determinants, agency, self-efficacy (Sofia is ours) ---------- */
(function(){
const N={P:[320,78,'🧠','PERSON','#6d5a9e','#efeaf7'],B:[110,214,'🏃','BEHAVIOUR','#2f8a57','#e2f1e6'],E:[530,214,'🏫','ENVIRONMENT','#34466b','#e3ecf7']};
const A=[['t1','B','P','low grade → self-doubt'],['t2','P','B','doubt → skips practice'],['t3','B','E','teacher pairs her up'],['t4','E','P','partner → "I can"']];
const R=[
 {k:'t1',ic:'📉',c:['Sofia fails her first statistics quiz (behaviour).'],q:'What might happen inside her (person)?',o:[['She starts to doubt she','can do statistics'],['Nothing: results never','affect people'],['The school changes','its rules']],say:`<b>Behaviour → person.</b> What she does, and how it turns out, shapes her thoughts and feelings.`},
 {k:'t2',ic:'🙈',c:['Sofia now doubts herself.'],q:'What might she do next?',o:[['Avoid the extra','practice exercises'],['Practise more,','because doubt helps'],['Change her','teacher']],say:`<b>Person → behaviour.</b> Her beliefs steer what she does. People who doubt their capability are less motivated and give up more easily.`},
 {k:'t3',ic:'🤝',c:['Her teacher notices the skipped exercises and pairs her with a','supportive study partner.'],q:'Why did her environment change?',o:[['Because of her behaviour:','behaviour shapes environment'],['By chance:','environments are fixed'],['Because of a','school rule']],say:`<b>Behaviour → environment.</b> The influence runs both ways: what she does changes the situation around her.`},
 {k:'t4',ic:'💪',c:['The partner shows her, step by step, how to solve the problems.'],q:'What changes in Sofia?',o:[['Her belief that she','can do it grows'],['Nothing: only','grades matter'],['She becomes','dependent on him']],say:`<b>Environment → person.</b> The circle closes: person, behaviour and environment are <b>co-determinants</b> whose influence runs in both directions (Bandura, 1986, 2001).`},
 {k:'t5',ic:'🧭',c:['A behaviourist would explain Sofia only through rewards and','influences from outside.'],q:'What does social cognitive theory add?',o:[['Her own thoughts, and her','power to steer (agency)'],['Hidden drives','from childhood'],['Pure free choice,','apart from the situation']],set:{ag:1},say:`<b>Agency.</b> People can intentionally steer events in their lives and choose their reactions, through four capacities: generating new thoughts, forethought, self-reaction and reflective self-consciousness. The theory says none of the older views alone explains people: not only outside rewards (behaviourism), not only hidden drives (Freud), not only free choice.`},
 {k:'t6',ic:'🎯',c:['Two students are equally skilled. One believes she can master','statistics; the other doubts it.'],q:'Who sets harder goals and keeps going when it gets hard?',o:[['The one who','believes she can'],['Both equally:','skill decides'],['The one who','doubts it']],set:{se:1},say:`<b>Self-efficacy:</b> belief in one's capability to reach what one wants. It is a critical determinant of self-regulated behaviour: efficacious learners set challenging goals, monitor, correct and persist.`}];
SEQ('triScene','triOut',{title:'Sofia\'s first statistics month',hook:'Hook: person · behaviour · environment, all pushing on each other',unit:'Link',
 draw(S){const g=S.got;let s='';
  A.forEach(([k,a,b,lab],i)=>{if(!(g[k]||S.end))return;const [x1,y1]=N[a],[x2,y2]=N[b],off=(i%2?1:-1)*10,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L*off,ny=dx/L*off,sx=x1+dx*.32+nx,sy=y1+dy*.32+ny,ex=x1+dx*.68+nx,ey=y1+dy*.68+ny,ang=Math.atan2(ey-sy,ex-sx)*180/Math.PI;
   const LP={t1:[150,130],t2:[282,178],t3:[320,238],t4:[490,130]}[k];s+=`<path d="M${sx} ${sy} L${ex} ${ey}" stroke="#c9a96e" stroke-width="3"/><path d="M0 0 l-10 -6 v12z" fill="#c9a96e" transform="translate(${ex} ${ey}) rotate(${ang})"/><text x="${LP[0]}" y="${LP[1]}" ${mid} font-size="10.5" font-weight="700" fill="#a8854a">${lab}</text>`});
  Object.values(N).forEach(([x,y,ic,nm,c,f])=>{s+=BX(x-80,y-24,160,48,f,c,1.8,12)+`<text x="${x-52}" y="${y+7}" ${mid} font-size="20">${ic}</text><text x="${x-32}" y="${y+5}" font-weight="700" font-size="12" fill="${c}">${nm}</text>`});
  if(g.t5||S.end)s+=`<text x="330" y="136" ${mid} font-weight="700" font-size="11" fill="#6d5a9e">🧭 agency: she can steer</text>`;
    return s},
 rounds:R,end:['Person, behaviour and environment shape each other, and people can steer','that process; belief in your own capability decides how hard you try.'],
 endOut:`<b>🏁 Social cognitive theory:</b> three co-determinants, human agency, and self-efficacy as a critical determinant of self-regulation. For Bandura (2016), self-efficacy is the bedrock of what people aspire to, how motivated they are and what they achieve.`,
 extras:[]});
})();
