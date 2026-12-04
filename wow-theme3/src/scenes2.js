/* ================= READING 2 · RECOVERY FROM WORK (Sonnentag, Cheng & Parker, 2022) ================= */

/* ---------- step 1 · pick the design ---------- */
(function(){
const L={cs:['📸 One measurement, many people','cross-sectional: compares people',62],day:['📔 Many days, the same people','diary / experience sampling: within-person',130],long:['📅 Months to years, the same people','longitudinal: change over time',198]};
const O={cs:['One measurement,','many people'],day:['Many days,','the same people'],long:['Months to years,','the same people']};
const mk=(k,ic,c,q,right,others,say)=>({k,ic,c,q,o:[O[right]].concat(others.map(x=>O[x])),des:right,say});
const RS=[
mk('a','👥',['Do people who detach more than others also feel','less exhausted than others?'],'Which design is enough?','cs',['day','long'],`<b>One measurement of many people is enough.</b> This is a <b>between-person</b> question, the kind reading 1 pooled. The other designs could answer it too, but they are not needed. (The question is our example.)`),
mk('b','🌙',['On evenings when Lena detaches more than usual,','does she sleep better that night?'],'Which design answers this?','day',['cs','long'],`<b>Many days, the same people.</b> "More than usual" is a <b>within-person</b> question. Only a diary or experience sampling study, with the same person measured on many evenings, can compare her good evenings with her bad ones (p. 37). (Lena is our example.)`),
mk('c','📆',['Does a lack of detachment this year predict','more exhaustion next year?'],'Which design answers this?','long',['day','cs'],`<b>Months to years.</b> A longitudinal design with a long time lag. Studies with 6 to 12 month lags found that a lack of detachment predicted more exhaustion; others, with 4 to 24 month lags, did not (pp. 39–40).`),
mk('d','⚡',['Does evening detachment lower next-morning distress','only after workdays with high distress?'],'Which design answers this?','day',['long','cs'],`<b>Many days.</b> Park et al. (2018) found exactly this with a day-level design: detachment mattered only on days when distress at work had been high (p. 38). Both the day's stress and the evening's detachment change from day to day.`),
mk('e','🔁',['Tiredness and low detachment go together. Does tiredness cause less','detachment, or the other way round?'],'Which design helps rule out reverse causation?','long',['cs','day'],`<b>Measuring the same people over time.</b> The review says longitudinal designs help rule out obvious alternative explanations such as <b>reverse causation</b> (p. 34). A single measurement cannot show which came first.`),
mk('f','🏖️',['Do vacation benefits fade over the months','after returning to work?'],'Which design answers this?','long',['cs','day'],`<b>The same people measured over time.</b> Vacation studies measure before, during and after the vacation; they found the benefits fade within about a month (Kühnel &amp; Sonnentag, 2011; p. 46).`)];
SEQ('snG1','n1Out',{title:'Pick the design',hook:'Compare people · follow one person day by day · follow people for months',unit:'Question',
 draw(S){const g=S.got;let s='';
  Object.entries(L).forEach(([k,l])=>{const [nm,sub,y]=l,n=RS.filter(r=>r.des===k&&g[r.k]).length,on=n>0;
   s+=BX(12,y,616,58,on?'#fbf4e6':'#fff',on?'#c9a96e':'#cfc8b8',on?2.2:1.6,14)+tx3(26,y+24,nm,`font-weight="700" font-size="12.5" fill="${NV3}"`)+tx3(26,y+42,sub,`font-size="10.8" fill="#6b7280"`);
   if(k==='cs')for(let i=0;i<9;i++)s+=`<circle cx="${380+i*24}" cy="${y+29}" r="7" fill="${['#e3ecf7','#e2f1e6','#f6eedd','#efeaf7','#fbecea'][i%5]}" stroke="${NV3}"/>`;
   if(k==='day')for(let i=0;i<14;i++)s+=`<circle cx="${380+i*16}" cy="${y+29}" r="5" fill="#e2f1e6" stroke="${OK3}"/>`;
   if(k==='long'){[0,1,2].forEach(i=>s+=`<circle cx="${400+i*95}" cy="${y+29}" r="8" fill="#f6eedd" stroke="${GD3}" stroke-width="1.6"/>`+tx3(400+i*95,y+52,['now','+6 months','+1 year'][i],`${mid} font-size="10.5" fill="#6b7280"`));s+=`<path d="M410 ${y+29} H485 M505 ${y+29} H580" stroke="${GD3}" stroke-dasharray="4 4"/>`}
   if(on)s+=tx3(612,y+18,'✓ '+n,`text-anchor="end" font-size="11" font-weight="700" fill="${OK3}"`)});
  return s},
 rounds:RS,
 end:['Day-level studies show what happens within one person from evening to morning;','longitudinal studies show whether it adds up over months.'],
 endOut:`<b>🏁 The added value of a multilevel approach.</b> Diary and experience sampling studies follow the same people across days, so they can show within-person processes: which evenings help, for whom and when. Longitudinal studies test longer-term change and help rule out reverse causation.`});
})();

/* ---------- step 2 · two maps of leisure experiences ---------- */
(function(){
const B={de:['🔌','Detachment','no work thoughts',20,84,NV3,'#e3ecf7'],re:['🛋️','Relaxation','calm body',168,84,NV3,'#e3ecf7'],ma:['🧗','Mastery','growth, challenge',20,164,NV3,'#e3ecf7'],co:['🎛️','Control','my choice (autonomy)',168,164,NV3,'#e3ecf7'],me:['✨','Meaning','it really matters',388,84,GD3,'#f6eedd'],af:['🤝','Affiliation','connected to others',388,164,GD3,'#f6eedd']};
const RS=[
{k:'a',pick:'me',ic:'🕯️',c:['Omar spends a quiet hour in prayer each Sunday','that gives him a deep sense of purpose.'],say:`<b>✨ Meaning.</b> One of the two experiences DRAMMA adds: gaining something important or valuable in life, for example through arts and crafts, intense physical activity, or religious and spiritual activities (Newman et al., 2014; p. 36). (Omar is our example.)`},
{k:'b',pick:'af',ic:'🍝',c:['Every Thursday, Sara has dinner with old friends','and leaves feeling close and supported.'],say:`<b>🤝 Affiliation.</b> The other DRAMMA addition: it comes from social activities and goes with social support and feeling connected. The authors call meaning and affiliation important because they relate to fundamental human needs. (Sara is our example.)`},
{k:'c',pick:'ma',ic:'🧗',c:['David finally climbs a route that was','too hard for him last month.'],say:`<b>🧗 Mastery.</b> Growth by successfully coping with a challenge and learning (p. 35). It appears in both frameworks. (David is our example.)`},
{k:'d',pick:'re',ic:'🌬️',c:['Before bed, Lena does a slow breathing exercise','and feels her body calm down.'],say:`<b>🛋️ Relaxation.</b> Low <b>sympathetic activation</b>: the body leaves its alert, fight-or-flight mode, for example through meditation or breathing (p. 35). In our mapping, DRAMMA counts it under detachment-recovery. (Lena is our example.)`},
{k:'e',pick:'de',ic:'🥾',c:['On a long hike, Tom does not have a single','thought about his quarterly report.'],say:`<b>🔌 Psychological detachment.</b> Refraining from work-related thoughts and gaining mental distance from work. Note: a lack of detachment is related to <b>rumination</b> (dwelling on problems) but is a different concept (Sonnentag &amp; Fritz, 2015). (Tom is our example.)`},
{k:'f',pick:'co',ic:'🗓️',c:['Priya decides herself how she spends her Sunday:','no plans made by anyone else.'],say:`<b>🎛️ Control.</b> Self-determination and agency in deciding what to do and how (Ouyang et al., 2019). DRAMMA calls it <b>autonomy</b>. (Priya is our example.)`}];
const kOf={};RS.forEach(r=>kOf[r.pick]=r.k);
SEQ('snG2','n2Out',{title:'Two maps of leisure experiences',hook:'The four recovery experiences · plus meaning and affiliation in DRAMMA',unit:'Moment',
 draw(S){let s='';
  s+=tx3(162,72,'SONNENTAG & FRITZ (2007): FOUR',`${mid} font-size="10.6" font-weight="700" fill="${NV3}"`)+tx3(470,72,'ADDED BY DRAMMA (2014)',`${mid} font-size="10.6" font-weight="700" fill="${GD3}"`);
  Object.entries(B).forEach(([k,b])=>{const [ic,a,c2,x,y,col,fill]=b,done=S.got[kOf[k]],w=k==='me'||k==='af'?164:140;
   s+=`<g ${S.z(k)}>`+BX(x,y,w,68,done?fill:'#fff',done?col:'#cfc8b8',done?2.2:1.6,12)+tx3(x+w/2,y+24,ic,`${mid} font-size="18"`)+tx3(x+w/2,y+44,a,`${mid} font-weight="700" font-size="12.5" fill="${col}"`)+tx3(x+w/2,y+59,c2,`${mid} font-size="10.6" fill="#6b7280"`)+(done?tx3(x+w-12,y+16,'✓',`${mid} font-weight="700" fill="${OK3}"`):'')+'</g>'});
  s+=`<path d="M322 118 H372 M322 198 H372" stroke="#cfc8b8" stroke-dasharray="4 4"/>`+tx3(346,112,'+',`${mid} font-size="16" font-weight="700" fill="${GD3}"`);
  s+=tx3(320,252,'DRAMMA = Detachment-recovery · Autonomy · Mastery · Meaning · Affiliation (five)',`${mid} font-size="10.6" fill="#6b7280"`);
  return s},
 rounds:RS,
 end:['The four recovery experiences, plus two that DRAMMA adds:','meaning and affiliation. Research with DRAMMA is still young.'],
 endOut:`<b>🏁 Two maps.</b> Sonnentag and Fritz: detachment, relaxation, mastery, control. DRAMMA (Newman et al., 2014): detachment-recovery, autonomy, mastery, meaning, affiliation. They overlap; DRAMMA adds meaning and affiliation, linked to fundamental human needs.`});
})();

/* ---------- step 3 · the mood map ---------- */
(function(){
const Q={hn:['⚡😟','Tense, anxious, irritated','unpleasant · activated',20,64],hp:['⚡😄','Energetic, active, vigorous','pleasant · activated',324,64],ln:['💤😞','Tired, exhausted, depressed','unpleasant · calm',20,158],lp:['💤😌','Calm, serene, relaxed','pleasant · calm',324,158]};
const RS=[
{k:'a',pick:'hp',ic:'🏺',c:['After a pottery class in which she finally threw a good bowl,','Sara wakes up the next morning feeling…'],cue:'Tap the feeling that mastery mainly feeds',say:`<b>⚡😄 Energetic: high-arousal positive affect.</b> Mastery, with its positively activating nature, was related to high-arousal positive affect but not to other affective states (Sonnentag et al., 2008; Ouyang et al., 2019; pp. 37–38). (Sara is our example.)`},
{k:'b',pick:'lp',ic:'🌬️',c:['After twenty minutes of slow breathing on the sofa,','Tom feels…'],cue:'Tap the feeling that relaxation mainly feeds',say:`<b>💤😌 Calm: low-arousal positive affect.</b> Relaxation, which refers to low activation, was related to low-arousal positive affect but not to other affective states (p. 38). (Tom is our example.)`},
{k:'c',ic:'🔌',c:['Max did not think about work for a single moment all evening.'],q:'What does detachment mainly change?',o:[['Less negative','affect'],['More energetic,','positive affect']],say:`<b>Less negative affect.</b> Detachment, which mainly means refraining from negative work-related thoughts, was related to low negative affect but not to high positive affect (Eichberger et al., 2021; Sonnentag et al., 2008). Other studies found less specific patterns; the authors suggest each experience has a <b>core benefit</b> that can spread when it is strong. (Max is our example.)`},
{k:'d',ic:'📈',c:['Two evenings with the same high detachment: one after a calm','workday, one after a very stressful workday.'],q:'When does detachment lower next-morning distress?',o:[['After the','stressful day'],['After the','calm day']],say:`<b>After the stressful day.</b> Park et al. (2018) found an interaction: evening detachment predicted less distress the next morning only on days when distress at work had been high (p. 38). Detachment is particularly important when work was stressful.`},
{k:'e',ic:'💡',c:['Lena spends the evening happily sketching new ideas','for her project at work.'],q:'Is not detaching always harmful?',o:[['No: positive thoughts','about work can help'],['Yes: any work thought','harms recovery']],say:`<b>No.</b> Not detaching predicted positive affect when people thought about work in a positive way (Sonnentag &amp; Niessen, 2020) or engaged in problem-solving rumination (Firoozabadi et al., 2018). It is negative work thoughts that harm. (Lena is our example.)`},
{k:'f',ic:'📝',c:['Employees who feel recovered in the morning rate their own','performance that day higher.'],q:'What is the authors’ caveat?',o:[['Performance was only','self-reported'],['The link','was negative']],say:`<b>Only self-reported.</b> It remains to be seen whether recovery increases actual day-level performance or just people's perception of it (p. 39). Also, cross-sectional research suggests very high detachment may undermine performance (Fritz et al., 2010).`}];
const kOf={};RS.forEach(r=>{if(r.pick)kOf[r.pick]=r.k});
SEQ('snG3','n3Out',{title:'The mood map',hook:'Detachment takes the bad away · relaxation brings calm · mastery brings energy',unit:'Case',
 draw(S){const g=S.got;let s='';
  Object.entries(Q).forEach(([k,q])=>{const [ic,a,b,x,y]=q,done=kOf[k]&&g[kOf[k]],neg=k[1]==='n',det=neg&&g.c;
   s+=`<g ${S.z(k)}>`+BX(x,y,296,86,done?(k==='hp'?'#f6eedd':'#e2f1e6'):det?'#fbecea':'#fff',done?OK3:det?BAD3:'#cfc8b8',done||det?2:1.5,12)+tx3(x+20,y+30,ic,`font-size="17"`)+tx3(x+74,y+30,a,`font-weight="700" font-size="12.2" fill="${NV3}"`)+tx3(x+74,y+48,b,`font-size="10.6" fill="#6b7280"`)+
    (done?tx3(x+74,y+72,k==='hp'?'← 🧗 mastery':'← 🛋️ relaxation',`font-size="11.5" font-weight="700" fill="${OK3}"`):'')+(det?tx3(x+74,y+72,'↓ 🔌 detachment lowers this',`font-size="11.5" font-weight="700" fill="${BAD3}"`):'')+'</g>'});
  s+=tx3(170,262,'◀ unpleasant',`${mid} font-size="10.6" fill="#6b7280"`)+tx3(470,262,'pleasant ▶',`${mid} font-size="10.6" fill="#6b7280"`)+tx3(320,262,'⚡ top: activated · 💤 bottom: calm',`${mid} font-size="10.6" font-weight="700" fill="${GD3}"`);
  return s},
 rounds:RS,
 end:['Each recovery experience has its own core benefit for mood;','detachment matters most after stressful days.'],
 endOut:`<b>🏁 Short-term outcomes.</b> Good evenings bring better sleep, mood and engagement the next day. Detachment lowers negative affect (most after high-distress days), relaxation brings calm, mastery brings energy. Performance benefits are promising, but only self-reported.`});
})();

/* ---------- step 4 · why did the long study find nothing? ---------- */
(function(){
const B={stab:['📏','Well-being is stable','one factor can hardly move it',20,72],dem:['⚖️','Only under high demands','no pressure, little need',324,72],pref:['🎯','Preferences differ','only fitting recovery helps',20,160],lag:['⏱️','Wrong time lag','one year may be too long',324,160]};
const RS=[
{k:'a',pick:'dem',ic:'🏛️',c:['A two-year study of calm employees with low workloads finds that','their detachment does not change their health.'],cue:'Tap the reason that explains it best',say:`<b>⚖️ Only under high demands.</b> Recovery may matter only when demands are high; for people without major job stressors over long periods, recovery may not play an important role (p. 40). (The study is our example.)`},
{k:'b',pick:'lag',ic:'📆',c:['A study measures detachment and fatigue once a year.','Daily ups and downs come and go in between.'],cue:'Tap the reason that explains it best',say:`<b>⏱️ Wrong time lag.</b> Time lags must match the speed of the change process (Dormann &amp; Griffin, 2015). One-year lags may be too long to detect changes, and people may change at different speeds (pp. 40–41). (The study is our example.)`},
{k:'c',pick:'pref',ic:'🧘',c:['All employees are told to recover through yoga; some hate it.','After 12 months there is no average effect.'],cue:'Tap the reason that explains it best',say:`<b>🎯 Preferences differ.</b> People differ in their preferences for recovery activities and experiences (ten Brummelhuis &amp; Trougakos, 2014); only those that match one's preferences unfold their benefits (p. 40). (The yoga case is our example.)`},
{k:'d',pick:'stab',ic:'😊',c:['Employees who were happy at the start were still happy a year later,','whatever their evenings had been like.'],cue:'Tap the reason that explains it best',say:`<b>📏 Stability.</b> Differences between people in well-being and engagement are relatively stable over time (Brauchli et al., 2013), so it is difficult for a single factor such as recovery to change them substantially and sustainably (p. 40). (The case is our example.)`},
{k:'e',ic:'📈',c:['Sonnentag et al. (2010) followed employees for 12 months.'],q:'What did detachment do for their work engagement?',o:[['Kept it stable even','when demands were high'],['Raised it','for everyone']],say:`<b>It kept engagement stable whatever the demands.</b> Detachment did not predict a change in engagement on its own, but when detachment was <b>low</b>, high job demands went with a <b>decrease</b> in engagement over 12 months (p. 40). A buffer pattern, which fits reason 2.`}];
const kOf={};RS.forEach(r=>{if(r.pick)kOf[r.pick]=r.k});
SEQ('snG4','n4Out',{title:'Why did the long study find nothing?',hook:'Stable · only under pressure · fit · timing',unit:'Report',
 draw(S){const g=S.got;let s='';
  Object.entries(B).forEach(([k,b])=>{const [ic,a,c2,x,y]=b,done=g[kOf[k]]||(k==='dem'&&g.e);
   s+=`<g ${S.z(k)}>`+BX(x,y,296,76,done?'#fbf4e6':'#fff',done?'#c9a96e':'#cfc8b8',done?2.2:1.6,12)+tx3(x+30,y+46,ic,`${mid} font-size="24"`)+tx3(x+64,y+34,a,`font-weight="700" font-size="13" fill="${NV3}"`)+tx3(x+64,y+54,c2,`font-size="11" fill="#6b7280"`)+(done?tx3(x+280,y+20,'✓',`${mid} font-weight="700" fill="${OK3}"`):'')+'</g>'});
  s+=tx3(320,256,'"No long-term effect" may say as much about the design as about recovery',`${mid} class="t-g" font-size="11.5"`);
  return s},
 rounds:RS,
 end:['Long-term benefits are weaker than daily ones; recovery may mainly protect','people under high demands, and study timing may hide effects.'],
 endOut:`<b>🏁 Long-term outcomes.</b> Mixed evidence: a lack of detachment predicted more exhaustion in some 6 to 12 month studies but not in others. Four reasons: stable well-being, recovery matters mainly under high demands, preferences differ, and time lags may not fit.`});
})();

/* ---------- step 5 · the recovery paradox ---------- */
(function(){
const RS=[
{k:'a',ic:'😠',c:['A day of conflict with an angry client.','Anna goes home anxious and drained.'],q:'What happens to her detachment tonight?',o:[['Likely low: anxiety','gets in the way'],['High: she needs it,','so she will do it']],g:[.9,.2],say:`<b>Likely low.</b> End-of-workday anxiety went with less evening detachment (Cangiano et al., 2019), and negative emotions with fewer recovery experiences (van Wijhe et al., 2013). This is the <b>recovery paradox</b> (Sonnentag, 2018): stressors call for recovery but raise high-arousal negative affect and depletion, which make it less likely (p. 41). (Anna is our example.)`},
{k:'b',ic:'🏆',c:['A great day: Omar’s project went well and he','feels he performed well.'],q:'And his recovery tonight?',o:[['More detachment','and relaxation'],['Less: he keeps','thinking about it']],g:[.25,.85],say:`<b>More.</b> Perceiving that one performed well went with more evening detachment and relaxation (Hur et al., 2020; Lanaj et al., 2021), and engagement at work with more recovery experiences (McGrath et al., 2017). On good days recovery comes easily, when it is needed least. (Omar is our example.)`},
{k:'c',ic:'⏱️',c:['A workday with heavy time pressure.'],q:'What does day-level research find for workload?',o:[['Mixed results:','moderators matter'],['Always less','detachment']],g:[.7,null],say:`<b>Mixed.</b> Some studies found less detachment after high-workload days, others no link. Moderators such as dispositional self-control and state mindfulness weaken the link (Haun et al., 2018; Smit &amp; Barber, 2016; p. 42). By contrast, emotional demands, self-control demands, bullying and negative events consistently went with less detachment or relaxation.`},
{k:'d',ic:'📱',c:['At home, David answers team chat messages','on his phone until 22:00.'],q:'What does this do to his recovery?',o:[['Fewer recovery','experiences tonight'],['Nothing: a phone is','a leisure device']],g:[.6,.25],say:`<b>Fewer recovery experiences.</b> Job-related use of smartphones and other technology in the evening went with fewer evening recovery experiences (Braukmann et al., 2018; Derks et al., 2014) and more depletion the next morning (Lanaj et al., 2014). It is the <b>job-related</b> nature that matters: leisure use went with more detachment (Liu et al., 2021). (David is our example.)`},
{k:'e',ic:'🚧',c:['Sara’s organization clearly expects people to keep','work and home life separate.'],q:'What do you expect for her detachment?',o:[['More','detachment'],['Less','detachment']],g:[.5,.75],say:`<b>More detachment.</b> The higher the <b>segmentation norms</b>, the more employees detach in nonwork time (Park et al., 2011), although this evidence is cross-sectional. Supervisor support for recovery and a supervisor who detaches also go with more employee detachment (p. 43). (Sara is our example.)`},
{k:'f',ic:'🎻',c:['Tom sees his job as a calling and','is highly involved in it.'],q:'What do you expect for his detachment?',o:[['Less','detachment'],['More','detachment']],g:[.5,.3],say:`<b>Less.</b> Perceiving one's job as a calling, high job involvement and high learning-goal orientation are related to low detachment: a downside of otherwise positive orientations. Workaholism impedes recovery too; the Big Five relate only weakly (pp. 43–44). (Tom is our example.)`}];
SEQ('snG5','n5Out',{title:'The recovery paradox',hook:'Needed most when it is least likely',unit:'Workday',
 draw(S){const r=S.r,on=S.ans&&!S.end;let s='';
  const gauge=(x,lab,col,v)=>{let o=tx3(x+60,74,lab,`${mid} font-weight="700" font-size="12" fill="${col}"`)+BX(x+40,84,40,150,'#f3f1ec','#e3e0d8',1,10);
   if(on&&v!=null){const h=v*146;o+=`<rect x="${x+42}" y="${232-h}" width="36" height="${h}" rx="8" fill="${col}" opacity=".85"/>`}else o+=tx3(x+60,166,on?'mixed':'?',`${mid} font-size="${on?12:18}" font-weight="700" fill="#b9b2a2"`);return o};
  s+=gauge(110,'Need for recovery',BAD3,r.g&&r.g[0])+gauge(390,'Chance of recovery',OK3,r.g&&r.g[1]);
  s+=tx3(320,130,'⚖️',`${mid} font-size="34"`)+tx3(320,170,'today’s workday',`${mid} font-size="11" fill="#6b7280"`)+tx3(320,186,'shapes both',`${mid} font-size="11" fill="#6b7280"`);
  s+=tx3(320,256,'Bad day: need ↑, chance ↓ · good day: need ↓, chance ↑ (illustrative heights)',`${mid} font-size="10.8" font-weight="700" fill="${GD3}"`);
  return s},
 rounds:RS,
 end:['Recovery does not happen automatically: it depends on how the day went,','on evening work by phone, on norms and on the person.'],
 endOut:`<b>🏁 Antecedents.</b> Positive states and good workdays make recovery likelier; anxiety, negative events and depletion make it less likely, exactly when it is needed most (the recovery paradox). Evening work by phone hinders it; segmentation norms help; a calling and high job involvement make detachment harder.`});
})();

/* ---------- step 6 · plan the break and the vacation ---------- */
(function(){
const RS=[
{k:'a',ic:'🌳',c:['Lunch break: a walk in the park, or lunch with your supervisor?'],q:'Which restores more?',o:[['A walk','in the park'],['Lunch with','your supervisor']],say:`<b>The walk in the park.</b> Physical activity and being outdoors make breaks restorative; a park walk went with enjoyment and then better afternoon concentration and less fatigue (Sianoja et al., 2018b). Lunch with a supervisor was less restorative (von Dreden &amp; Binnewies, 2017; p. 45).`},
{k:'b',ic:'⚡',c:['At 15:00 you feel drained. A ten-minute microbreak, or','reorganizing your to-do list (a work-related strategy)?'],q:'Which restores energy more right now?',o:[['The','microbreak'],['Reorganizing','the list']],say:`<b>The microbreak.</b> Hour by hour, microbreaks restored energy more than work-related strategies (Zacher et al., 2014). Work-related strategies may cost energy in the moment and pay off over time; combining them with physical microbreaks went with the most vitality (Kinnunen et al., 2015; pp. 44–45).`},
{k:'c',ic:'🙋',c:['A break you chose and enjoy, or a team lunch','your colleagues insist you join?'],q:'Which restores more?',o:[['The break you','chose and enjoy'],['The team lunch','you must join']],say:`<b>The break you chose.</b> Socializing that is not by autonomous choice is less restorative (Trougakos et al., 2014); breaks that satisfy needs for autonomy, relatedness and competence, and that fit your preferences (<b>person-break fit</b>), restore more. Planned breaks bring less fatigue and distress (Blasche et al., 2017).`},
{k:'d',ic:'🏖️',c:['Kim returns from a two-week vacation feeling great.'],q:'When are the benefits usually gone?',o:[['Within about','a month'],['After about','a year']],say:`<b>Within about a month.</b> Vacation effects are small and fade quickly (de Bloom et al., 2009): lower distress and burnout and higher engagement faded within one month of returning (Kühnel &amp; Sonnentag, 2011; p. 46). (Kim is our example.)`},
{k:'e',ic:'📥',c:['Two colleagues return from the same vacation.'],q:'Whose benefits fade more slowly?',o:[['The one with few','unfinished tasks'],['The one with a pile','of tasks to catch up on']],say:`<b>The one with few unfinished tasks.</b> Fewer high-duty tasks before the vacation and fewer unfinished tasks on return meant greater benefits and slower fade-out (Syrek et al., 2018). High demands on return speed up the fade-out; relaxation in leisure time after returning slows it (Kühnel &amp; Sonnentag, 2011).`},
{k:'f',ic:'📋',c:['A perfectionist goes on vacation.'],q:'When does she benefit?',o:[['Only if she refrains','from work tasks'],['Always: she plans','her rest perfectly']],say:`<b>Only if she refrains from work tasks.</b> Perfectionism went with a stronger immediate benefit during a vacation, but a steeper fade-out afterwards, and the immediate benefits appeared only when perfectionists refrained from work tasks (Flaxman et al., 2012; Horan et al., 2021; pp. 46–47).`}];
SEQ('snG6','n6Out',{title:'Plan the break and the vacation',hook:'Microbreaks now · vacations fade within a month',unit:'Choice',
 draw(S){const g=S.got;let s='';
  s+=BX(12,58,300,196,'#fff','#e3e0d8',1.4,14)+tx3(162,80,'☕ A WORKDAY: ENERGY',`${mid} font-size="10.8" font-weight="700" fill="${NV3}"`);
  s+=`<polyline points="30,110 80,140 130,170 150,175" fill="none" stroke="${NV3}" stroke-width="2.6"/>`+(g.a||g.b||g.c?`<polyline points="150,175 165,118 220,140 290,165" fill="none" stroke="${OK3}" stroke-width="2.6"/>`+tx3(166,108,'break ✓',`${mid} font-size="10.8" font-weight="700" fill="${OK3}"`):`<polyline points="150,175 220,205 290,230" fill="none" stroke="#cfc8b8" stroke-width="2" stroke-dasharray="5 4"/>`)+`<line x1="30" y1="236" x2="295" y2="236" stroke="#cfc8b8"/>`+tx3(30,250,'9:00',`font-size="10.5" fill="#6b7280"`)+tx3(295,250,'17:00',`text-anchor="end" font-size="10.5" fill="#6b7280"`);
  const tips=[['a','🌳 outdoors, active'],['b','⚡ microbreak now'],['c','🙋 chosen, fitting']].filter(t=>g[t[0]]).map(t=>t[1]);
  tips.forEach((t,i)=>s+=tx3(30,194+i*14,t,`font-size="10.5" font-weight="700" fill="${OK3}"`));
  s+=BX(328,58,300,196,'#fff','#e3e0d8',1.4,14)+tx3(478,80,'🏖️ AFTER A VACATION: WELL-BEING',`${mid} font-size="10.8" font-weight="700" fill="${NV3}"`);
  s+=`<line x1="346" y1="200" x2="612" y2="200" stroke="#cfc8b8" stroke-dasharray="3 3"/>`+tx3(612,214,'baseline',`text-anchor="end" font-size="10.5" fill="#6b7280"`)+`<rect x="352" y="104" width="54" height="96" fill="#f6eedd"/>`+tx3(379,98,'away',`${mid} font-size="10.5" fill="${GD3}"`);
  s+=`<path d="M352 200 L370 112 L406 112 ${g.d?'Q 450 120 470 170 T 540 198 L 612 199':'L 612 112'}" fill="none" stroke="${g.d?BAD3:'#cfc8b8'}" stroke-width="2.6" ${g.d?'':'stroke-dasharray="5 4"'}/>`;
  if(g.d)s+=tx3(510,150,'gone in ~1 month',`${mid} font-size="10.8" font-weight="700" fill="${BAD3}"`);
  if(g.e||g.f)s+=`<path d="M406 112 Q 480 112 520 150 T 612 190" fill="none" stroke="${OK3}" stroke-width="2.4" stroke-dasharray="6 4"/>`+tx3(560,128,'slower fade-out',`${mid} font-size="10.8" font-weight="700" fill="${OK3}"`);
  s+=tx3(478,236,'weeks after returning →',`${mid} font-size="10.5" fill="#6b7280"`)+tx3(478,250,'(curves illustrative)',`${mid} font-size="10.5" fill="#6b7280"`);
  return s},
 rounds:RS,
 end:['Good breaks are active, outdoor, chosen and planned;','vacation benefits fade within a month unless you protect them.'],
 endOut:`<b>🏁 Specific settings.</b> Microbreaks restore energy in the moment; physical, social, outdoor and need-satisfying breaks restore most. Vacations help, but the effects fade within about a month; recovery experiences, fewer unfinished tasks and lower demands on return slow the fade-out.`});
})();

/* ---------- step 7 · rank the interventions ---------- */
(function(){
const BARS=[['a','😴 Sleep training',.88,.29],['b','🚧 Boundary management',.65,.25],['c','🧠 Reappraising stressors',.45,.17],['m','🧘 Mindfulness',.46,null],['d','📊 All 34 interventions',.36,null]];
const RS=[
{k:'a',ic:'😴',c:['Two kinds of programs to help employees detach in the evening:','one includes sleep training, one does not.'],q:'Which improves detachment more?',o:[['With sleep','training'],['Without sleep','training']],say:`<b>With sleep training: d = 0.88</b>, against 0.29 without (Karabinski et al., 2021; p. 50). A large difference.`},
{k:'b',ic:'🚧',c:['Programs with or without boundary management:','learning to segment work from private life.'],q:'Which improves detachment more?',o:[['With boundary','management'],['Without boundary','management']],say:`<b>With boundary management: d = 0.65</b>, against 0.25 without. As work and life blur, teaching people to segment them creates room for recovery (p. 50). Michel et al. (2014) combined segmentation with mindfulness and found more detachment and less strain-based work-family conflict.`},
{k:'c',ic:'🧠',c:['Some programs teach people to divert attention from stressors','or to reappraise them (primary appraisal content).'],q:'Does that add to the effect?',o:[['Yes,','clearly'],['No','difference']],say:`<b>Yes: d = 0.45</b> with such content against 0.17 without (p. 50). Mindfulness interventions also help detachment: d = 0.46.`},
{k:'d',ic:'📊',c:['A meta-analysis pooled 34 interventions','aimed at psychological detachment.'],q:'How large is their overall effect?',o:[['Small to','medium'],['Very','large']],say:`<b>Small to medium: d = 0.36</b> (Karabinski et al., 2021; p. 49). Many kinds of interventions help, including workload, work-break, stress management, boundary and mindfulness programs, even if not designed for recovery.`},
{k:'e',ic:'🎓',c:['Hahn et al. (2011) trained all four recovery experiences.'],q:'Which outcome did NOT improve?',o:[['Emotional','exhaustion'],['Sleep','quality']],say:`<b>Emotional exhaustion.</b> The training increased recovery experiences (mastery least), and improved recovery self-efficacy, sleep quality, perceived stress and negative affect, but not emotional exhaustion (p. 49). Interventions have also not reduced need for recovery (Verbeek et al., 2019).`},
{k:'f',ic:'☕',c:['Do detachment interventions also help people','detach during work breaks?'],q:'What did the meta-analysis find?',o:[['No, not during','work breaks'],['Yes, most','of all at breaks']],say:`<b>No.</b> Detachment outside work improved, but detachment during work breaks did not benefit from interventions (Karabinski et al., 2021; p. 50).`}];
SEQ('snG7','n7Out',{title:'Rank the interventions',hook:'Sleep and boundaries help people switch off most',unit:'Comparison',
 draw(S){const g=S.got;let s='';const X0=230,SC=420;
  s+=tx3(X0,68,'0',`${mid} font-size="10.5" fill="#6b7280"`)+tx3(X0+SC*.5,68,'0.5',`${mid} font-size="10.5" fill="#6b7280"`)+tx3(X0+SC*.88,68,'d',`${mid} font-size="10.5" font-weight="700" fill="#6b7280"`)+`<line x1="${X0}" y1="74" x2="${X0}" y2="250" stroke="#cfc8b8"/>`;
  BARS.forEach((b,i)=>{const [k,lab,w,wo]=b,y=82+i*34,on=k==='m'?g.c:g[k];
   s+=tx3(20,y+15,lab,`font-size="11.8" font-weight="700" fill="${NV3}"`);
   if(on){s+=`<rect x="${X0}" y="${y}" width="${w*SC*.9}" height="${wo!=null?12:20}" rx="4" fill="${OK3}"/>`+tx3(X0+w*SC*.9+6,y+11,w.toFixed(2),`font-size="11" font-weight="700" fill="#2b2f3a"`);
    if(wo!=null)s+=`<rect x="${X0}" y="${y+14}" width="${wo*SC*.9}" height="8" rx="3" fill="#cfc8b8"/>`+tx3(X0+wo*SC*.9+6,y+22,'without '+wo.toFixed(2),`font-size="10.5" fill="#6b7280"`)}
   else s+=BX(X0,y,120,20,'#f3f1ec','#e3e0d8',1,6,'stroke-dasharray="4 3"')+tx3(X0+60,y+15,'?',`${mid} font-size="12" fill="#b9b2a2"`)});
  if(g.e||g.f)s+=tx3(320,262,'Not (yet) improved: emotional exhaustion, need for recovery, detachment at breaks',`${mid} font-size="10.8" font-weight="700" fill="${BAD3}"`);
  return s},
 rounds:RS,
 end:['Recovery can be trained, especially detachment: most with sleep training','and boundary management. Exhaustion has not yet been reduced.'],
 endOut:`<b>🏁 Interventions.</b> Training recovery activities (Almén et al., 2020) and recovery experiences (Hahn et al., 2011) works. Across 34 interventions, detachment improved with d = 0.36; most with sleep training (0.88) and boundary management (0.65). Not yet shown: less exhaustion or need for recovery, or better detachment at breaks.`});
})();

/* ---------- step 8 · three futures ---------- */
(function(){
const D={b:['🏠💻','Changing boundaries','work-life interface','RQ1–3',20],t:['📱','Changing technology','technology and recovery','RQ4–5',228],e:['📄','Changing employment','new employment paths','RQ6–7',436]};
const RS=[
{k:'a',pick:'e',ic:'🎨',c:['A freelance designer moves from one short gig to the next,','with no fixed hours.'],say:`<b>📄 Changing employment arrangements, RQ6:</b> how do new employment contracts affect recovery? Gig, freelance and contract workers hold short-term, task-based roles; recovery models and interventions must fit their unique schedules (p. 53). (The designer is our example.)`},
{k:'b',pick:'e',ic:'🌙',c:['A warehouse worker on rotating night shifts','gets her roster only a few days ahead.'],say:`<b>📄 Changing employment arrangements, RQ7:</b> how can recovery be supported for unskilled, shift and precarious workers? Shift work is linked to cardiovascular disease; unstable, unpredictable schedules limit recovery, so organizational and societal interventions are needed (p. 53). (The worker is our example.)`},
{k:'c',pick:'b',ic:'🍳',c:['A remote worker’s kitchen table is also her office,','and her laptop stays open all evening.'],say:`<b>🏠💻 Changing boundaries, RQ1:</b> what helps boundaryless workers recover? Blurred boundaries and technology may make detachment harder, while schedule flexibility may help; which boundary and time-management strategies work? (pp. 50–51). (The remote worker is our example.)`},
{k:'d',pick:'b',ic:'👥',c:['A close-knit team spends every break together;','one member feels she can never be alone.'],say:`<b>🏠💻 Changing boundaries, RQ3:</b> how do teams recover together? The authors imagine team-level detachment, relaxation, mastery and control, and ask whether pressure to spend breaks with team members adds stress (pp. 51–52). (The team is our example.)`},
{k:'e',pick:'t',ic:'🎥',c:['After eight video meetings in a row, Tom feels','"zoom fatigue" and cannot switch off.'],say:`<b>📱 Changing technology, RQ4:</b> how does technology affect recovery? Video meetings are efficient, but being always "on" adds zoom fatigue; rituals that signal the end of the workday become more important (p. 52). (Tom is our example.)`},
{k:'f',pick:'t',ic:'⌚',c:['A company considers giving staff a sleep app','and fitness trackers to support recovery.'],say:`<b>📱 Changing technology, RQ5:</b> how can technology aid recovery? App-based interventions (mindfulness, fitness trackers, sleep apps) may help, balanced against the possibly stronger effect of separating from digital media entirely (pp. 52–53). (The company is our example.)`},
{k:'g',pick:'b',ic:'🧓',c:['An employee cares for her ill father at home','in the evenings.'],say:`<b>🏠💻 Changing boundaries, RQ2:</b> how does the social context affect recovery? Family and friends can be <b>resource generators</b> (support, energy) or a <b>resource drain</b>, for example when caring for an ill family member; the emotional returns of care may partly offset the strain (p. 51). (The case is our example.)`}];
SEQ('snG8','n8Out',{title:'Three futures of recovery',hook:'Boundaries blur · technology is always on · employment gets unstable',unit:'Worker',
 draw(S){const g=S.got;let s='';
  Object.entries(D).forEach(([k,d])=>{const [ic,a,b,rq,x]=d,n=RS.filter(r=>r.pick===k&&g[r.k]).length,on=n>0;
   s+=`<g ${S.z(k)}>`+BX(x,62,184,180,on?'#fbf4e6':'#fff',on?'#c9a96e':'#cfc8b8',on?2.2:1.6,18)+`<rect x="${x+52}" y="86" width="80" height="108" rx="40" ry="40" fill="${on?'#f6eedd':'#f3f1ec'}" stroke="${on?GD3:'#d8d3c7'}" stroke-width="1.6"/>`+tx3(x+92,150,ic,`${mid} font-size="26"`)+tx3(x+92,214,a,`${mid} font-weight="700" font-size="12.5" fill="${NV3}"`)+tx3(x+92,230,b,`${mid} font-size="10.6" fill="#6b7280"`)+tx3(x+92,80,rq,`${mid} font-size="10.6" font-weight="700" fill="${GD3}"`)+(on?tx3(x+170,80,'✓ '+n,`text-anchor="end" font-size="11" font-weight="700" fill="${OK3}"`):'')+'</g>'});
  s+=tx3(320,262,'Figure 1 (p. 51): three themes, seven research questions',`${mid} class="t-g" font-size="11.5"`);
  return s},
 rounds:RS,
 end:['Three future themes: blurring boundaries (RQ1–3), technology (RQ4–5)','and new employment arrangements (RQ6–7).'],
 endOut:`<b>🏁 The future of work recovery.</b> As boundaries blur, recovery becomes tied to family, friends and teams; technology both frustrates and can support recovery; and short-term, shift and precarious work will change what recovery even means. Groups and cultures: age and gender barely matter; occupations and cultures are understudied.`});
})();

/* ---------- tiles and glossary ---------- */
Object.assign(TT,{
'r-sonn-1':{fit:'Meeting 5 asks what the added value of a multilevel approach (experience sampling) is. This step answers it, and redefines recovery.',
 key:'Recovery = strain <b>returning to its pre-stressor level</b>. The review follows recovery <b>within persons</b> (diary, experience sampling) and over months (<b>longitudinal</b>), where reading 1 compared people.',
 think:'Our analogy: reading 1 is a class photo; this review is a film of one student, day after day.',
 friend:'',hook:'',
 tip:'Know the two strain types (high arousal: anxiety, anger; low arousal: fatigue, exhaustion). ERM: demands must be absent, also mentally. COR critique: vague about which resources work.'},
'r-sonn-2':{fit:'The core recovery processes: what people do and what they experience, with two additions, DRAMMA and profiles.',
 key:'Activities matter with <b>motivation</b> and <b>company</b>; four experiences (a lack of detachment is related to rumination, but a different concept); <b>DRAMMA</b> adds meaning and affiliation; people use <b>profiles</b> (mixes).',
 think:'Our analogy: a playlist. One song (activity) matters less than how it makes you feel (experience), and the best evenings mix several songs.',
 friend:'',hook:'',
 tip:'DRAMMA = detachment-recovery, autonomy, mastery, meaning, affiliation. Activity approach: practical advice; experience approach: why recovery works.'},
'r-sonn-3':{fit:'What a good evening brings the next day, the strongest evidence in the recovery field.',
 key:'Good evenings → better sleep, mood and engagement. <b>Detachment</b> lowers negative affect (most after high-distress days), <b>relaxation</b> brings calm, <b>mastery</b> brings energy. Performance: promising but self-reported.',
 think:'Our analogy: three different medicines: one removes pain (detachment), one calms (relaxation), one energizes (mastery).',
 friend:'',hook:'',
 tip:'Park et al. (2018): detachment matters only after high-distress days. Positive work thoughts and problem-solving rumination can predict positive affect. Venz et al. (2018): selection-optimization-compensation keeps engagement up on poorly recovered mornings.'},
'r-sonn-4':{fit:'Do the daily benefits of recovery add up over months and years? This is where the evidence gets thin.',
 key:'Long-term evidence is <b>mixed</b>. Recovery may mainly <b>buffer</b> high demands. Four reasons for weak effects: stable well-being, only under high demands, preferences differ, time lags too long.',
 think:'Our analogy: a daily vitamin may not change a healthy person’s yearly check-up, but it may protect someone under heavy strain.',
 friend:'',hook:'',
 tip:'Sonnentag et al. (2010): low detachment + high demands → engagement falls over 12 months. Binnewies et al. (2009b): feeling recovered → task performance over six months, but not proactivity, OCB or creativity.'},
'r-sonn-5':{fit:'What predicts recovery, and the link to Meeting 6: evening phone work and segmentation norms.',
 key:'The <b>recovery paradox</b>: recovery is least likely when it is needed most. Stressors and negative states hinder it; workload findings are mixed; evening <b>job-related</b> phone use hinders it; segmentation norms and supportive leaders help (cross-sectional evidence); a calling and job involvement make detachment harder.',
 think:'Our analogy: the person most in need of sleep after a crisis is the one lying awake.',
 friend:'',hook:'',
 tip:'The arrow runs both ways: end-of-day well-being predicts evening recovery. Leisure phone use can help detachment; work phone use hinders it.'},
'r-sonn-6':{fit:'Recovery at the shortest and longest time scales: breaks inside the workday and vacations.',
 key:'<b>Microbreaks</b> restore energy in the moment better than work-related strategies; good breaks are physical, social, outdoor, chosen and need-satisfying. <b>Vacation</b> benefits are small and fade within about a month.',
 think:'Our analogy: a microbreak is a sip of water, a vacation is a full meal: both help, neither lasts forever.',
 friend:'',hook:'',
 tip:'Less restorative breaks: with a supervisor, forced socializing, errands, late in the day. Fade-out slowed by recovery experiences, fewer unfinished tasks, relaxation after return. Perfectionists: only benefit when not working.'},
'r-sonn-7':{fit:'Can people learn to recover, even when the paradox works against them?',
 key:'Yes, especially <b>detachment</b>: 34 interventions, d = 0.36; with sleep training 0.88, with boundary management 0.65, with appraisal content 0.45, mindfulness 0.46. Not yet: less exhaustion or need for recovery.',
 think:'Our analogy: a swimming course: you can learn the strokes (recovery experiences), but it does not yet guarantee you never feel tired in the water.',
 friend:'',hook:'',
 tip:'Hahn et al. (2011): quasi-experimental; recovery experiences up (mastery least), exhaustion not down. Almén et al. (2020): 10 weeks, less stress and burnout symptoms, also after 3 months.'},
'r-sonn-8':{fit:'How far the findings travel, and whether recovery theory is future proof, useful for the tutorial.',
 key:'Age and gender barely matter; occupations and cultures are understudied. Three future themes: <b>boundaries</b> (RQ1–3), <b>technology</b> (RQ4–5), <b>employment</b> (RQ6–7).',
 think:'Our analogy: a map drawn mainly in one country: it may hold elsewhere, but nobody has checked yet.',
 friend:'',hook:'',
 tip:'The cultural ideas (interdependent versus independent self) are hypotheses, not findings. Family can be a resource generator or a resource drain (RQ2). Teams may recover together (RQ3).'},
'r-sonn-9':{fit:'The review in one view, and its answers to the three questions of Meeting 5.',
 key:'Recovery helps well-being and motivation in the short term, less clearly in the long term; it <b>does not happen automatically</b>; it can be trained; and the future of work makes it harder.',
 think:'Our analogy: a film instead of a photo: it shows recovery move, stall and restart.',
 friend:'',hook:'',
 tip:'Learn Table 1 by its columns: five findings, five questions, five methods (mid-term designs, cycles, shift-worker protocols, physiology and apps, multilevel), five pieces of advice (active recovery, detachment, start when depleted, supportive supervisors, break facilities).'}
});
Object.assign(GLOSS,{
review:['Review article','An article that summarizes and evaluates the studies in a research field in words, without pooling their numbers into one estimate.'],
arousal:['Arousal and valence','Two dimensions of feelings: valence is pleasant or unpleasant; arousal is activated or calm. Together they give four kinds of affect.'],
rumin:['Rumination','Repeatedly dwelling on problems or negative thoughts. Related to a lack of detachment, but a different concept.'],
dramma:['DRAMMA framework','Newman et al. (2014): five leisure experiences that support well-being: detachment-recovery, autonomy, mastery, meaning and affiliation.'],
paradox:['Recovery paradox','Sonnentag (2018): job stressors raise the need for recovery, but also cause tension and depletion that make recovery less likely.'],
microb:['Microbreak','A short respite from work during the workday, such as a walk, a chat or a relaxation exercise.'],
fadeout:['Fade-out effect','The disappearance of a vacation’s benefits after returning to work, usually within about a month.'],
segnorm:['Segmentation norms','An organization’s shared expectations about keeping work and home life apart (rather than integrating them).'],
effd:['Effect size d','The difference between two groups in standard deviations; by a common rule of thumb 0.2 is small, 0.5 medium and 0.8 large.']
});
