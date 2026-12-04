/* ================= READING 1 · RECOVERY META-ANALYSIS (Steed, Swider, Keem & Liu, 2021) ================= */
const tx3=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o}>${s}</text>`;
const OK3='#2f8a57',BAD3='#c0392b',NV3='#34466b',GD3='#a8854a';

/* ---------- step 1 · time off or recovery? ---------- */
(function(){
const RS=[
{k:'a',ic:'📧',c:['Tom stops work at 18:00, then answers work emails','on the sofa until 22:00.'],q:'Is his evening recovery?',o:[['Probably not: the work','demands have not stopped'],['Yes: he is at home,','so he is off work']],say:`<b>Probably not.</b> Recovery is the <b>unwinding process</b> that reduces or removes the strain caused by work stressors (p. 868). Being at home only gives the chance for it. If the demands go on, through email or a racing mind, the strain is not reduced. (Tom is our example.)`},
{k:'b',ic:'🚶',c:['Between two meetings, Lena takes','a ten-minute walk outside.'],q:'Can recovery happen here?',o:[['Yes: also in short','breaks during work'],['No: only after the','workday is over']],say:`<b>Yes.</b> Recovery can happen after the workday, at weekends and on vacations, and even during small breaks in the workday (Trougakos, Hideg, Cheng &amp; Beal, 2014). The core idea: employees need breaks from the demands of work to function at their best. (Lena is our example.)`},
{k:'c',ic:'🏖️',c:['On vacation, Sara reads her work inbox every morning','"just to stay on top of things".'],q:'Does a vacation guarantee recovery?',o:[['No: what matters is','whether demands stop'],['Yes: a vacation is','always recovery']],say:`<b>No.</b> Vacations and weekends are settings where recovery <b>can</b> happen (Binnewies, Sonnentag &amp; Mojza, 2010). Whether it does depends on what happens there. In step 3 you will meet the effort-recovery model, which says the demands must stop for recovery to occur. (Sara is our example.)`},
{k:'d',ic:'👨‍👧',c:['Two parents both spend the evening playing with their children.','One feels refreshed, the other drained.'],q:'Does the activity itself decide recovery?',o:[['Not on its own: the','experience differs'],['Yes: childcare','always drains']],say:`<b>Not on its own.</b> This is why Sonnentag and Fritz (2007) moved from <b>activities</b> to <b>experiences</b>: the same activity, such as childcare, can be depleting for one person and relaxing for another, and can even differ for the same person (p. 889). (The parents are our example.)`},
{k:'e',ic:'🔬',c:['Three researchers ask: "hours of jogging?", "I forgot about work"','and "I feel well rested". All three call it recovery.'],q:'Are they measuring the same thing?',o:[['No: activities, experiences','and a state differ'],['Yes: all three','measure recovery']],say:`<b>No.</b> The first measures an <b>activity</b>, the second a recovery <b>experience</b> (psychological detachment), the third the <b>state of being recovered</b>. All are called "recovery", which makes results hard to compare. How strongly they relate is research question 1 of this article.`}];
SEQ('stG1','s1Out',{title:'Time off or recovery?',hook:'Free time is the chance · recovery is what you do with it',unit:'Case',
 draw(S){const g=S.got;let s='';
  s+=tx3(20,68,'ONE WORKDAY','class="t-s" font-size="10.5"');
  const seg=(x,w,a,b,f,st)=>BX(x,76,w,50,f,st,1.8,10)+tx3(x+w/2,98,a,`${mid} font-weight="700" font-size="12.5" fill="${NV3}"`)+(b?tx3(x+w/2,116,b,`${mid} font-size="10.8" font-weight="700" fill="${st}"`):'');
  s+=seg(20,190,'💼 Work','','#e3ecf7',NV3);
  s+=seg(214,74,'☕ Break',g.b?'✓ recovery':'',g.b?'#e2f1e6':'#fff',g.b?OK3:'#cfc8b8');
  s+=seg(292,166,'💼 Work','','#e3ecf7',NV3);
  s+=seg(462,158,'🌙 Evening',g.a?'📧 ✗ demands go on':'',g.a?'#fbecea':'#fff',g.a?BAD3:'#cfc8b8');
  if(g.d)s+=tx3(541,142,'👨‍👧 same activity, two outcomes',`${mid} font-size="10.6" font-weight="700" fill="${GD3}"`);
  s+=tx3(20,160,'ONE WEEK','class="t-s" font-size="10.5"');
  ['Mon','Tue','Wed','Thu','Fri'].forEach((d,i)=>s+=BX(20+i*52,168,46,40,'#e3ecf7',NV3,1.4,8)+tx3(43+i*52,193,d,`${mid} font-size="11" fill="${NV3}" font-weight="700"`));
  s+=BX(286,168,150,40,'#fff','#cfc8b8',1.6,10)+tx3(361,193,'⛰️ Weekend',`${mid} font-weight="700" font-size="12" fill="${NV3}"`);
  s+=BX(444,168,176,40,g.c?'#f6eedd':'#fff',g.c?GD3:'#cfc8b8',1.8,10)+tx3(532,186,'🏖️ Vacation',`${mid} font-weight="700" font-size="12" fill="${NV3}"`)+(g.c?tx3(532,201,'⚠ only if demands stop',`${mid} font-size="10.6" font-weight="700" fill="${GD3}"`):'');
  if(g.e)[['🚶 Activities','what you do'],['🧠 Experiences','what you go through'],['🔋 State','how recovered you feel']].forEach((p,i)=>{const x=20+i*202;s+=BX(x,218,194,36,'#f3f0f8','#d9d0ea',1.4,12)+tx3(x+97,234,p[0],`${mid} font-weight="700" font-size="12" fill="${NV3}"`)+tx3(x+97,248,p[1],`${mid} font-size="10.5" fill="#6b7280"`)});
  else s+=BX(20,218,600,36,'#fff','#e3e0d8',1.2,12,'stroke-dasharray="5 4"')+tx3(320,241,'How would you measure recovery? (case 5)',`${mid} font-size="11.5" fill="#6b7280"`);
  return s},
 rounds:RS,
 end:['Recovery is a process in time off, and it only happens if the strain really comes down.','Researchers measure it as activities, experiences or a state.'],
 endOut:`<b>🏁 The core of step 1.</b> Recovery is the unwinding process that reduces or removes strain from work stressors. It can happen after work, at weekends, on vacations and in short breaks, but free time alone does not guarantee it. And because researchers measure it in three ways, this article compares them.`});
})();

/* ---------- step 2 · diagnose the evening ---------- */
(function(){
const BOX={lo:['🚶','Low-duty','activity',12,92,188,62,OK3,'#e2f1e6'],hi:['🧺','High-duty','activity',12,168,188,62,BAD3,'#fbecea'],
 de:['🔌','Detachment','switch off',212,92,124,62,NV3,'#e3ecf7'],re:['🛋️','Relaxation','ease, calm',344,92,124,62,NV3,'#e3ecf7'],
 ma:['🧗','Mastery','a challenge, growth',212,168,124,62,NV3,'#e3ecf7'],co:['🎛️','Control','my say over time',344,168,124,62,NV3,'#e3ecf7'],
 st:['🔋','Feeling','recovered',480,92,148,138,GD3,'#f6eedd']};
const RS=[
{k:'a',pick:'hi',ic:'🧺',c:['Questionnaire item: "How many minutes did you spend','on household chores this evening?"'],say:`<b>🧺 A high-duty activity.</b> The item counts time spent on an <b>obligatory</b> activity. Such activities are expected to hinder recovery because they keep placing demands on you (Sonnentag, 2001), although the evidence for that is mixed. It is an activity, not an experience: it says what you did, not what it felt like.`},
{k:'b',pick:'ma',ic:'💃',c:['Lena takes a beginner salsa class. It is hard work,','but tonight she finally nails the new turn.'],say:`<b>🧗 Mastery.</b> Mastery experiences offer personal growth, achievement or reaching a goal, when you meet a challenge you can handle (Sonnentag, Binnewies &amp; Mojza, 2008). Not relaxation: she is not at ease, she is stretching herself. (Lena is our example.)`},
{k:'c',pick:'de',ic:'🏃',c:['During his evening run, David does not think','about the office for a single second.'],say:`<b>🔌 Psychological detachment.</b> The run is the activity, but what the case describes is the experience of mentally switching off from work (Etzion, Eden &amp; Lapidot, 1998). The same run could bring no detachment at all if he replayed a meeting the whole time. (David is our example.)`},
{k:'d',pick:'co',ic:'🗓️',c:['Sara plans her own Sunday: nobody else decides','what she does or when.'],say:`<b>🎛️ Control.</b> Control is the extent to which you feel you have a say in how your nonwork time is spent (Sonnentag et al., 2017). (Sara is our example.)`},
{k:'e',pick:'st',ic:'☀️',c:['Questionnaire item: "This morning I feel','well rested and full of energy."'],say:`<b>🔋 The state of being recovered.</b> It measures how replenished you feel, the outcome of recovery, not what you did or experienced to get there (Binnewies et al., 2009). The article will show it has the strongest links with well-being.`},
{k:'f',pick:'re',ic:'🛋️',c:['Max lies in a hammock with slow breathing,','no plans and no effort.'],say:`<b>🛋️ Relaxation.</b> A state of ease, often during undemanding activities that target body or mind, such as an unhurried walk or meditating (Sonnentag &amp; Fritz, 2007). (Max is our example.)`},
{k:'g',pick:'lo',ic:'☕',c:['Questionnaire item: "How much time did you','spend meeting friends today?"'],say:`<b>🚶 A low-duty activity.</b> Socializing, taking a walk or reading a book are low-duty: they should help recovery through distraction, positive feelings and a pause from stressors (Demerouti et al., 2009). Again an activity, measured in time.`}];
const kOf={};RS.forEach(r=>kOf[r.pick]=r.k);
SEQ('stG2','s2Out',{title:'Diagnose the evening',hook:'What you do · what you experience · how you feel',unit:'Case',
 draw(S){let s='';
  [['ACTIVITIES · what you do',12,200],['EXPERIENCES · what you go through',212,468],['STATE · how you feel',480,628]].forEach(h=>s+=tx3((h[1]+h[2])/2,82,h[0],`${mid} font-size="10.6" font-weight="700" fill="#6b7280"`));
  Object.entries(BOX).forEach(([k,b])=>{const [ic,a,c2,x,y,w,h,col,fill]=b,done=S.got[kOf[k]];
   s+=`<g ${S.z(k)}>`+BX(x,y,w,h,done?fill:'#fff',done?col:'#cfc8b8',done?2.2:1.6,12)+tx3(x+w/2,y+(h>100?52:24),ic,`${mid} font-size="${h>100?30:18}"`)+tx3(x+w/2,y+(h>100?84:42),a,`${mid} font-weight="700" font-size="12.5" fill="${col}"`)+tx3(x+w/2,y+(h>100?102:56),c2,`${mid} font-size="10.6" fill="#6b7280"`)+(done?tx3(x+w-12,y+16,'✓',`${mid} font-weight="700" fill="${OK3}"`):'')+'</g>'});
  s+=tx3(320,252,'Process: activities and experiences → outcome: the state',`${mid} class="t-g" font-size="11.5"`);
  return s},
 rounds:RS,
 end:['Activities say what you did, experiences what you went through,','and the state how recovered you feel. Three different things.'],
 endOut:`<b>🏁 The three conceptualizations.</b> Activities (low-duty or high-duty), the four recovery experiences (detachment, relaxation, mastery, control) and the state of being recovered. Step 5 shows how strongly they go together: less than you might think.`});
})();

/* ---------- step 3 · which lens explains it? ---------- */
(function(){
const P={er:[12,'⚡ Effort-recovery','Meijman & Mulder, 1998','stop the drain'],cor:[220,'🫙 Conservation of resources','Hobfoll, 1989','refill the tank'],jdr:[428,'⚖️ Job demands-resources','Demerouti et al., 2001','balance and buffer']};
const RS=[
{k:'a',pick:'er',ic:'📞',c:['Marco answers client calls until 23:00. The next morning he starts','already tense, has to push harder all day, and ends it more drained.'],say:`<b>⚡ The effort-recovery model.</b> Demands require effort, which builds up <b>load reactions</b> (fatigue, stress hormones). Without recovery, the next work episode starts in a strained state, so extra compensatory effort is needed, which drains even more: a cycle that can lead to chronic problems (Geurts &amp; Sonnentag, 2006). (Marco is our example.)`},
{k:'b',pick:'cor',ic:'🎨',c:['Priya has a supportive partner and strong self-confidence. After a hard week','she bounces back fast, and taking up painting gives her even more energy.'],say:`<b>🫙 Conservation of resources theory.</b> Recovery refills resources that work used up, and resource-rich people gain more resources: a <b>gain spiral</b> (Hobfoll et al., 2018). (Priya is our example.)`},
{k:'c',pick:'jdr',ic:'🩺',c:['Two nurses work the same heavy shifts. The one with a supportive team and','a say in her schedule still feels replenished; the other does not.'],say:`<b>⚖️ The job demands-resources model.</b> Demands and resources run as parallel processes, and high job resources help people cope with high demands, a <b>buffer</b> (Bakker et al., 2007). Recovery is likelier when resources outstrip demands, whatever their absolute level. (The nurses are our example.)`},
{k:'d',ic:'🧾',c:['Jonas stops work at 17:00, then spends the evening on his tax forms','and fixing a leaking roof.'],q:'What does the effort-recovery model predict?',o:[['Little recovery: demands','still tax the same systems'],['Full recovery: his work','demands have stopped']],say:`<b>Little recovery.</b> Assumption 1 of the integrated view: for recovery, demands must <b>cease</b>, and this is not limited to job demands. Any activity that keeps taxing the same systems, such as high-duty activities after work, can block recuperation (Demerouti et al., 2009). (Jonas is our example.)`},
{k:'e',ic:'🌤️',c:['Two colleagues get the same free weekend. One has many resources','(energy, support, self-confidence), the other very few.'],q:'Who gains most from the weekend, according to COR theory?',o:[['The one who already','has many resources'],['The one who has','the fewest resources']],say:`<b>The one with many resources.</b> COR theory says resource-rich employees are better able to gain more resources, so the recovery process can reinforce itself (Hobfoll et al., 2018; p. 873). The flip side (our inference): those with few resources may struggle to recover. (The colleagues are our example.)`},
{k:'f',ic:'⚖️',c:['A manager has very high demands but even higher resources.','A clerk has low demands but almost no resources.'],q:'Who is likelier to feel replenished, according to JD-R?',o:[['The manager: resources','outstrip demands'],['The clerk: demands','are low']],say:`<b>The manager.</b> The article: recovery experiences or feeling replenished is more likely when resources outstrip demands, <b>regardless of the absolute levels</b> of resources and demands (p. 873). (The manager and the clerk are our example.)`}];
const hit={a:'er',b:'cor',c:'jdr',d:'er',e:'cor',f:'jdr'};
SEQ('stG3','s3Out',{title:'Which lens explains it?',hook:'Stop the drain · refill the tank · balance and buffer',unit:'Case',
 draw(S){let s='';
  Object.entries(P).forEach(([k,p])=>{const [x,nm,ref,hk]=p,n=Object.keys(hit).filter(r=>hit[r]===k&&S.got[r]).length,on=n>0;
   s+=`<g ${S.z(k)}>`+BX(x,60,200,194,on?'#fbf4e6':'#fff',on?'#c9a96e':'#cfc8b8',on?2.2:1.6,14)+tx3(x+100,80,nm,`${mid} font-weight="700" font-size="12" fill="${NV3}"`)+tx3(x+100,95,ref,`${mid} font-size="10.5" fill="#6b7280"`);
   if(k==='er'){s+=`<line x1="${x+20}" y1="200" x2="${x+180}" y2="200" stroke="#cfc8b8"/><polyline points="${x+20},196 ${x+60},170 ${x+100},132 ${x+120},132" fill="none" stroke="${BAD3}" stroke-width="3"/><polyline points="${x+120},132 ${x+150},176 ${x+180},194" fill="none" stroke="${OK3}" stroke-width="3"/>`+tx3(x+60,122,'work: load builds',`${mid} font-size="10.5" fill="${BAD3}"`)+tx3(x+168,118,'off: back',`${mid} font-size="10.5" fill="${OK3}"`)+tx3(x+168,131,'to baseline',`${mid} font-size="10.5" fill="${OK3}"`)}
   if(k==='cor'){s+=BX(x+66,112,68,86,'#fff',NV3,2,10)+`<rect x="${x+68}" y="146" width="64" height="50" rx="8" fill="#e2f1e6"/>`+tx3(x+100,176,'resources',`${mid} font-size="10.5" font-weight="700" fill="${OK3}"`)+`<path d="M${x+150} 190 q 20 -20 0 -40 q -14 -14 -4 -28" fill="none" stroke="${GD3}" stroke-width="2.4"/>`+tx3(x+166,118,'gain',`${mid} font-size="10.5" fill="${GD3}"`)+tx3(x+166,130,'spiral',`${mid} font-size="10.5" fill="${GD3}"`)+`<path d="M${x+30} 150 L${x+62} 160" stroke="${OK3}" stroke-width="3"/>`+tx3(x+30,140,'refill',`${mid} font-size="10.5" fill="${OK3}"`)}
   if(k==='jdr'){s+=BX(x+12,112,74,30,'#fbecea',BAD3,1.4,8)+tx3(x+49,131,'demands',`${mid} font-size="10.5" font-weight="700" fill="${BAD3}"`)+BX(x+12,160,74,30,'#e2f1e6',OK3,1.4,8)+tx3(x+49,179,'resources',`${mid} font-size="10.5" font-weight="700" fill="${OK3}"`)+`<circle cx="${x+150}" cy="151" r="30" fill="#f3f0f8" stroke="${NV3}" stroke-width="1.8"/>`+tx3(x+150,155,'recovery',`${mid} font-size="10.5" font-weight="700" fill="${NV3}"`)+`<path d="M${x+88} 127 L${x+120} 143" stroke="${BAD3}" stroke-width="3"/><path d="M${x+88} 175 L${x+120} 159" stroke="${OK3}" stroke-width="3"/>`+tx3(x+150,204,'🛡️ buffer',`${mid} font-size="11" font-weight="700" fill="${NV3}"`)}
   s+=tx3(x+100,222,hk,`${mid} class="t-g" font-size="12"`)+(on?tx3(x+100,242,'✓ '+n+' case'+(n>1?'s':''),`${mid} font-size="11" font-weight="700" fill="${OK3}"`):'')+'</g>'});
  return s},
 rounds:RS,
 end:['Effort-recovery: demands must stop. Conservation of resources: refill, and gain more.','Job demands-resources: both at once, with resources as a buffer.'],
 endOut:`<b>🏁 The three lenses, integrated.</b> (1) For recovery, demands must cease, also at home. (2) Resources used up during the day can be regenerated, and existing resources help to gain more. (3) Both processes run in parallel; recovery is likelier when resources outstrip demands.`});
})();

/* ---------- step 4 · read the row like a researcher ---------- */
(function(){
const RS=[
{k:'a',row:['Overload demands and detachment','Table 2',55,-.30,[-.34,-.26],[-.48,-.13],12.48],ic:'📊',c:['Overload demands and psychological detachment','(Table 2, p. 883).'],q:'Does the average relation differ from zero?',o:[['Yes: the 95% CI','excludes zero'],['No: the 80% CV','is too wide']],say:`<b>Yes.</b> The <b>95% confidence interval</b> [−.34, −.26] does not include zero, so the mean relation differs from zero. The credibility interval [−.48, −.13] also excludes zero, so it is <b>generalizable</b>. And only 12% of the variance is explained by artifacts (below 75%), so moderators are likely.`},
{k:'b',row:['Work resources and detachment','Table 3',36,.08,[.04,.12],[-.07,.22],23.33],ic:'📊',c:['Contextual work resources and psychological detachment','(Table 3, p. 884).'],q:'Does this relation hold in all situations?',o:[['No: the 80% CV','includes zero'],['Yes: the 95% CI','excludes zero']],say:`<b>No.</b> The confidence interval [.04, .12] excludes zero, so on average there is a small positive relation. But the <b>80% credibility interval</b> [−.07, .22] includes zero: in some situations the relation may be absent or even negative. Not generalizable. Job resources related more to control and mastery than to detachment.`},
{k:'c',row:['Mastery and job performance','Table 6',5,.29,[.26,.32],[.29,.29],100],ic:'📊',c:['Mastery experiences and job performance','(Table 6, p. 888).'],q:'Are moderators likely here?',o:[['Unlikely: artifacts explain','all the variance'],['Yes: the relation','is strong']],say:`<b>Unlikely.</b> Artifacts (sampling error, unreliability) explain 100% of the variance between studies, far above the 75% rule, so there is no sign of moderators. The strength of a relation says nothing about moderators. One caution: only k = 5 samples, so the estimate can still be off by chance (second-order sampling error).`},
{k:'d',row:['Physical demands and all experiences','Table 2',4,-.04,[-.13,.06],[-.11,.03],78.23],ic:'📊',c:['Physical demands and all recovery experiences combined','(Table 2, p. 883).'],q:'What may you conclude?',o:[['No clear relation: both','intervals include zero'],['A small but reliable','negative relation']],say:`<b>No clear relation.</b> ρ = −.04 is close to zero and both intervals include zero. With only 4 samples, the authors call the role of physical demands <b>ambiguous</b>. They had expected physical demands to hurt less, because physical work can also give chances for mastery or control.`},
{k:'e',ic:'📔',c:['A diary study reports a within-person correlation from 363 day-level','reports by 96 people (Park, Fritz & Jex, 2018).'],q:'Can this correlation be pooled in this meta-analysis?',o:[['No: day reports of the same','people are not independent'],['Yes: more data points','give more precision']],say:`<b>No.</b> Within-person correlations come from repeated reports of the same people, which violates the <b>independence</b> assumption of meta-analysis (Hunter &amp; Schmidt, 2004). Pooling them properly needs the raw data of every study. So the authors used the between-person correlations that diary studies also report, and reviewed the within-person ones in words.`},
{k:'f',row:['Detachment and job performance','Table 6',10,.08,[.01,.14],[-.04,.20],26.95],ic:'📊',c:['Psychological detachment and job performance','(Table 6, p. 888).'],q:'How do you sum this up?',o:[['Positive on average, but','not generalizable'],['No relation','at all']],say:`<b>Positive on average, but not generalizable.</b> The CI [.01, .14] just excludes zero; the CV [−.04, .20] includes it. Detachment was the <b>only</b> recovery experience without a generalizable relation with performance (p. 886). And 27% of variance explained suggests moderators.`}];
const X=v=>320+v*430;
SEQ('stG4','s4Out',{title:'Read the row like a researcher',hook:'CI: real on average? · CV: true everywhere? · %: moderators?',unit:'Row',
 draw(S){const r=S.r;let s='';
  if(r.row){const [lab,tb,k,rho,ci,cv,v]=r.row;
   s+=tx3(320,72,lab,`${mid} font-weight="700" font-size="13.5" fill="${NV3}"`)+tx3(320,90,`${tb} · k = ${k} samples · ρ = ${rho.toFixed(2).replace('-','−').replace('0.','.')}`,`${mid} font-size="11" fill="#6b7280"`);
   s+=`<line x1="${X(-.6)}" y1="164" x2="${X(.6)}" y2="164" stroke="#cfc8b8" stroke-width="1.4"/>`;
   [-.6,-.4,-.2,0,.2,.4,.6].forEach(t=>s+=`<line x1="${X(t)}" y1="160" x2="${X(t)}" y2="168" stroke="#cfc8b8"/>`+tx3(X(t),182,(t<0?'−':'')+Math.abs(t).toFixed(1).replace('0.','.'),`${mid} font-size="10.5" fill="#6b7280"`));
   s+=`<line x1="${X(0)}" y1="102" x2="${X(0)}" y2="168" stroke="${BAD3}" stroke-width="1.4" stroke-dasharray="4 4"/>`+tx3(X(0)+4,196,'zero',`font-size="10.5" fill="${BAD3}"`);
   s+=`<rect x="${X(cv[0])}" y="${cv[0]===cv[1]?110:112}" width="${Math.max(3,X(cv[1])-X(cv[0]))}" height="9" rx="4" fill="#c9a96e"/>`+tx3(X(-.6),119,'80% CV',`font-size="10.5" font-weight="700" fill="${GD3}"`);
   s+=`<rect x="${X(ci[0])}" y="132" width="${Math.max(3,X(ci[1])-X(ci[0]))}" height="9" rx="4" fill="${NV3}"/>`+tx3(X(-.6),141,'95% CI',`font-size="10.5" font-weight="700" fill="${NV3}"`);
   s+=`<circle cx="${X(rho)}" cy="164" r="7" fill="#fff" stroke="${NV3}" stroke-width="3"/>`+tx3(X(-.6),168,'ρ',`font-size="11" font-weight="700" fill="${NV3}"`);
   s+=tx3(20,212,'% of variance explained by artifacts',`font-size="10.8" fill="#2b2f3a"`)+BX(250,200,300,16,'#f3f1ec','#e3e0d8',1,8)+`<rect x="250" y="200" width="${3*v}" height="16" rx="8" fill="${v>=75?'#9cc9ab':'#e9b4ab'}"/><line x1="475" y1="194" x2="475" y2="222" stroke="${NV3}" stroke-width="2"/>`+tx3(475,236,'75%',`${mid} font-size="10.5" font-weight="700" fill="${NV3}"`)+tx3(560,213,v.toFixed(0)+'%',`font-size="11.5" font-weight="700" fill="#2b2f3a"`)+tx3(320,252,v>=75?'artifacts explain most of the spread':'below 75%: something else may change the size',`${mid} font-size="10.6" fill="#6b7280"`);}
  else{s+=tx3(320,74,'A diary study: the same people, day after day',`${mid} font-weight="700" font-size="13.5" fill="${NV3}"`);
   for(let p=0;p<5;p++){s+=tx3(60,108+p*28,'🧑 '+(p+1),`font-size="11" fill="#2b2f3a"`);for(let d=0;d<10;d++)s+=`<circle cx="${130+d*44}" cy="${104+p*28}" r="6" fill="${['#e3ecf7','#e2f1e6','#f6eedd','#efeaf7','#fbecea'][p]}" stroke="${NV3}" stroke-width="1"/>`;s+=`<path d="M122 ${94+p*28} h${10*44}" stroke="${GD3}" stroke-width="1" stroke-dasharray="3 3" fill="none"/>`}
   s+=tx3(350,246,'Each row = one person: these points are not independent of each other',`${mid} font-size="11" font-weight="700" fill="${GD3}"`)}
  return s},
 rounds:RS,
 end:['CI excludes zero: real on average. CV excludes zero: generalizable.','Below 75% of variance by artifacts: look for moderators.'],
 endOut:`<b>🏁 You can now read every row of Tables 1 to 6.</b> Start with ρ (size and sign), then the 95% confidence interval (does the average differ from zero?), then the 80% credibility interval (does it hold everywhere?), then the % of variance (are there moderators?). And remember: only between-person correlations were pooled.`});
})();

/* ---------- step 5 · guess the correlation ---------- */
(function(){
const B={ld:[20,64,150,44,'🚶 Low-duty activities'],hd:[20,200,150,44,'🧺 High-duty activities'],ex:[456,64,172,44,'🧠 Recovery experiences'],st:[456,200,172,44,'🔋 State of being recovered']};
const RS=[
{k:'a',ic:'🔀',c:['Low-duty activities (meeting friends, a walk) and','high-duty activities (chores, childcare).'],q:'How strongly do they go together?',o:[['About zero:','unrelated'],['Strongly negative:','opposites']],say:`<b>About zero: ρ = .02.</b> People who do many chores do not necessarily do fewer pleasant activities. The two kinds of activity are separate, not two ends of one scale.`},
{k:'b',ic:'🔗',c:['All recovery experiences combined and','the state of being recovered.'],q:'How strongly do they go together?',o:[['Moderately:','related but distinct'],['Almost perfectly:','the same thing']],say:`<b>Moderately: ρ = .34</b>, positive and generalizable. Experiences go with feeling recovered, but far from perfectly. That is why the authors say the three conceptualizations should not be used interchangeably.`},
{k:'c',ic:'🚶',c:['Low-duty activities and','the state of being recovered.'],q:'How strongly do they go together?',o:[['Weakly positive','(small)'],['Strongly positive','(large)']],say:`<b>Weakly: ρ = .20.</b> Doing pleasant activities goes with feeling recovered, but only a little. Low-duty activities also related only .21 to recovery experiences. Knowing what someone does tells you little about how they recover.`},
{k:'d',ic:'🧗',c:['Detachment and mastery. (For comparison: detachment and','relaxation correlate .64.)'],q:'How strongly do detachment and mastery go together?',o:[['Weakly: the exception','among the experiences'],['Just as strongly as','detachment and relaxation']],say:`<b>Weakly: ρ = .19</b>, the exception. All other pairs of experiences correlated .39 to .64. The article reports this without explaining it; one way to remember it (ours): mastery is about stretching yourself, detachment about switching off.`},
{k:'e',ic:'📅',c:['The same recovery experiences measured again later','in the same people.'],q:'How stable are recovery experiences over time?',o:[['Quite stable','(large correlation)'],['Unstable','(small correlation)']],say:`<b>Quite stable: ρ = .64 to .70</b> (all experiences .69, detachment .70, relaxation .67, mastery .64). Up to 49% of the variance in a later measure is explained by an earlier one. People tend to recover in similar ways over time.`},
{k:'f',ic:'🔋',c:['Compare the stability of the state of being recovered','with the stability of the experiences.'],q:'Which is less stable over time?',o:[['The state of','being recovered'],['The recovery','experiences']],say:`<b>The state: ρ = .44</b>, against .64 to .70 for the experiences. Still a substantial correlation, so how recovered people feel is also fairly consistent, but less so than how they recover.`}];
SEQ('stG5','s5Out',{title:'Guess the correlation',hook:'Related, not the same · and surprisingly stable',unit:'Pair',
 draw(S){const g=S.got;let s='';
  const edge=(d,v,on,lx,ly,lab)=>{const w=on?1.5+Math.abs(v)*12:1.6;return `<path d="${d}" fill="none" stroke="${on?(v<0?BAD3:NV3):'#d8d3c7'}" stroke-width="${w.toFixed(1)}" ${on&&Math.abs(v)>=.1?'':'stroke-dasharray="5 5"'}/>`+(on?BX(lx-26,ly-13,52,22,'#fff',v<0?BAD3:NV3,1.2,11)+tx3(lx,ly+3,(v<0?'−':'')+Math.abs(v).toFixed(2).replace('0.','.'),`${mid} font-weight="700" font-size="12" fill="${NV3}"`):tx3(lx,ly+4,'?',`${mid} font-weight="700" font-size="14" fill="#b9b2a2"`))+(lab&&on?tx3(lx,ly+24,lab,`${mid} font-size="10.5" fill="#6b7280"`):'')};
  s+=edge('M95 108 L95 200',.02,g.a,95,154,'');
  s+=edge('M510 108 L510 200',.34,g.b,510,154,'');
  s+=edge('M170 92 L456 220',.20,g.c,320,152,'');
  s+=BX(232,56,216,58,'#fbfaf6','#e3e0d8',1.2,12)+tx3(285,77,'🔌 Detachment',`${mid} font-size="11.5" font-weight="700" fill="${NV3}"`)+tx3(405,77,'🧗 Mastery',`${mid} font-size="11.5" font-weight="700" fill="${NV3}"`)+edge('M336 73 L366 73',.19,g.d,351,98,'');
  Object.values(B).forEach(b=>{s+=BX(b[0],b[1],b[2],b[3],'#fff',NV3,1.8,12)+tx3(b[0]+b[2]/2,b[1]+27,b[4],`${mid} font-size="11.8" font-weight="700" fill="${NV3}"`)});
  s+=tx3(598,132,g.e?'↻ .64–.70':'↻ ?',`${mid} font-size="11.5" font-weight="700" fill="${g.e?OK3:'#b9b2a2'}"`)+tx3(598,146,'over time',`${mid} font-size="10.5" fill="#6b7280"`);
  s+=tx3(545,257,g.f?'↻ .44 over time':'↻ ? over time',`${mid} font-size="11.5" font-weight="700" fill="${g.f?OK3:'#b9b2a2'}"`);
  return s},
 rounds:RS,
 end:['The three definitions are related but distinct (about .20 to .34),','and recovery experiences are very stable over time.'],
 endOut:`<b>🏁 Table 1 in one sentence.</b> Activities, experiences and the state go together only modestly, so they are not interchangeable; the experiences overlap a lot except detachment and mastery; and how people recover is quite stable over time.`});
})();

/* ---------- step 6 · weigh the arrows ---------- */
(function(){
const D={ov:['⏱️ Overload',-.27,66],co:['🧠 Cognitive',-.16,112],em:['💔 Emotional',-.26,158],ph:['💪 Physical',-.04,204]};
const Rz={wk:['🏢 Work',.12,84],hm:['🏡 Home',.23,144],pe:['🌱 Personal',.38,204]};
const show={a:['ov','em','ph'],b:['ov','co'],d:['wk','hm','pe']};
const NOTE={c:'Mastery and overload: ρ = .00',e:'Work resources: control .23 · detachment .08',f:'Overload and the state of being recovered: −.34'};
const RS=[
{k:'a',ic:'💪',c:['Four kinds of demands, at work or at home: overload, cognitive,','emotional and physical.'],q:'Which do you expect to go with recovery experiences least?',o:[['Physical','demands'],['Emotional','demands'],['Overload']],say:`<b>Physical demands: ρ = −.04</b>, both intervals include zero (only 4 samples). Overload (−.27) and emotional demands (−.26) went clearly with less recovery. The authors had expected physical demands to hurt less, because they can also bring mastery or control.`},
{k:'b',ic:'⏱️',c:['Overload (too much work, time pressure) versus','cognitive demands (concentration, mental effort).'],q:'Which goes with recovery experiences more strongly?',o:[['Overload'],['Cognitive','demands']],say:`<b>Overload: ρ = −.27</b> against −.16 for cognitive demands. Overload is the strongest enemy of switching off: overload and detachment −.30 (55 samples), the strongest link of any demand with a single recovery experience. Only overload with the state of being recovered is stronger (−.34).`},
{k:'c',ic:'🧗',c:['Overload goes with less detachment (−.30), relaxation (−.20)','and control (−.16).'],q:'And with mastery?',o:[['Hardly related','at all'],['Even more strongly','negative']],say:`<b>Hardly related: ρ = .00.</b> Mastery was the recovery experience least related to every kind of demand. It behaves differently from the other three experiences throughout the article.`},
{k:'d',ic:'🌱',c:['Three kinds of resources: from work (job control, support),','from home (family, partner) and personal (self-efficacy).'],q:'Which goes with recovery experiences most strongly?',o:[['Personal','resources'],['Work','resources'],['Home','resources']],say:`<b>Personal resources: ρ = .38</b>, against .23 for home and .12 for work resources. Personal resources had the largest effects of <b>any</b> demand or resource in the study, which points to individual differences (based on about 10 samples).`},
{k:'e',ic:'🏢',c:['Work resources such as autonomy and supervisor support.'],q:'Which recovery experience do they help most?',o:[['Control'],['Detachment']],say:`<b>Control: ρ = .23</b>, and mastery .18, against detachment .08 and relaxation .10, which were not generalizable. A supportive job helps you feel in charge of your free time more than it helps you switch off, partly as Kinnunen et al. (2011) had suggested (they also expected relaxation to benefit, which it hardly did).`},
{k:'f',ic:'🔋',c:['Overload and the state of being recovered','(how replenished people feel).'],q:'What do you expect?',o:[['Clearly negative','and generalizable'],['Unrelated']],say:`<b>Clearly negative: ρ = −.34</b>, with both intervals excluding zero. Cognitive demands −.30 and emotional demands −.21 also went with feeling less recovered. Hypothesis 1 is mostly supported.`}];
SEQ('stG6','s6Out',{title:'Weigh the arrows',hook:'Demands drain recovery · resources feed it · personal ones most',unit:'Prediction',
 draw(S){const g=S.got,on=k=>Object.keys(show).some(r=>g[r]&&show[r].includes(k));let s='';
  s+=tx3(89,58,'DEMANDS',`${mid} font-size="10.6" font-weight="700" fill="${BAD3}"`)+tx3(551,76,'RESOURCES',`${mid} font-size="10.6" font-weight="700" fill="${OK3}"`);
  s+=`<circle cx="320" cy="156" r="54" fill="#f3f0f8" stroke="${NV3}" stroke-width="2"/>`+tx3(320,150,'🧠',`${mid} font-size="20"`)+tx3(320,172,'recovery',`${mid} font-size="11.5" font-weight="700" fill="${NV3}"`)+tx3(320,186,'experiences',`${mid} font-size="11.5" font-weight="700" fill="${NV3}"`);
  Object.entries(D).forEach(([k,d])=>{const [nm,v,y]=d,o=on(k);s+=(o?`<path d="M166 ${y+19} L268 ${156+(y-135)*.35}" stroke="${BAD3}" stroke-width="${(2+Math.abs(v)*22).toFixed(1)}" ${Math.abs(v)<.1?'stroke-dasharray="5 4"':''} stroke-linecap="round" opacity=".85"/>`:'')+BX(14,y,152,38,o?'#fbecea':'#fff',o?BAD3:'#cfc8b8',1.6,10)+tx3(24,y+24,nm,`font-size="12" font-weight="700" fill="${NV3}"`)+(o?tx3(156,y+24,'−'+Math.abs(v).toFixed(2).replace('0.','.'),`text-anchor="end" font-size="12" font-weight="700" fill="${BAD3}"`):'')});
  Object.entries(Rz).forEach(([k,d])=>{const [nm,v,y]=d,o=on(k);s+=(o?`<path d="M474 ${y+19} L372 ${156+(y-144)*.35}" stroke="${OK3}" stroke-width="${(2+v*22).toFixed(1)}" stroke-linecap="round" opacity=".85"/>`:'')+BX(474,y,152,38,o?'#e2f1e6':'#fff',o?OK3:'#cfc8b8',1.6,10)+tx3(484,y+24,nm,`font-size="12" font-weight="700" fill="${NV3}"`)+(o?tx3(616,y+24,v.toFixed(2).replace('0.','.'),`text-anchor="end" font-size="12" font-weight="700" fill="${OK3}"`):'')});
  const ns=['c','e','f'].filter(k=>g[k]);ns.forEach((k,i)=>s+=tx3(320,226+i*15,NOTE[k],`${mid} font-size="10.8" font-weight="700" fill="${GD3}"`));
  return s},
 rounds:RS,
 end:['Overload and emotional demands hurt most, physical demands hardly;','personal resources help most of all.'],
 endOut:`<b>🏁 Hypotheses 1 and 2.</b> Demands go with less recovery (overload −.27, emotional −.26, cognitive −.16, physical −.04); resources go with more (work .12, home .23, personal .38). Mastery hardly reacts to demands, and work resources help control more than detachment.`});
})();

/* ---------- step 7 · which measure wins? ---------- */
(function(){
const G=[['🥱 Fatigue','a',[-.13,-.32,-.68]],['🙂 Mental well-being','b',[.13,.29,.49]],['📈 Performance','c',[.26,.18,.13]]];
const COL=['#9cc9ab',NV3,'#c9a96e'],LAB=['Low-duty activities','All experiences','State of being recovered'];
const RS=[
{k:'a',ic:'🥱',c:['Fatigue: how tired people are.'],q:'Which measure of recovery goes with (less) fatigue most strongly?',o:[['The state of','being recovered'],['Recovery','experiences'],['Low-duty','activities']],say:`<b>The state of being recovered: ρ = −.68</b>, the strongest link between recovery and any outcome in the article, against −.32 for all experiences and −.13 for low-duty activities. The state also went with sleep at .51. Its intervals did not overlap with those of any other recovery measure.`},
{k:'b',ic:'🙂',c:['Mental well-being: low anxiety, low perceived stress.'],q:'Which measure goes with it most strongly?',o:[['The state of','being recovered'],['Low-duty','activities']],say:`<b>The state again: ρ = .49</b>, against .29 for experiences and .13 for low-duty activities. Experiences also went with less negative affect (−.33) and more life satisfaction (.28). Hypothesis 3 is supported.`},
{k:'c',ic:'📈',c:['Job performance: task performance plus helping','beyond the job (citizenship behavior).'],q:'Does the state of being recovered win here too?',o:[['No: it has the weakest','link of the three'],['Yes: it wins','everywhere']],say:`<b>No.</b> Performance is the exception: low-duty activities .26 (only 4 samples), all experiences .18, the state .13. All three positive and generalizable: hypothesis 5 is supported, modestly.`},
{k:'d',ic:'🧗',c:['Among the four experiences: detachment, relaxation,','mastery and control.'],q:'Which goes with performance most strongly?',o:[['Mastery'],['Detachment']],say:`<b>Mastery: ρ = .29.</b> Detachment was the only experience <b>without</b> a generalizable relation with performance (.08, credibility interval includes zero). Mastery is stronger than the others with performance, but weaker with demands, sleep, fatigue and health.`},
{k:'e',ic:'🩺',c:['Physiological well-being: cortisol, blood pressure.'],q:'What did the meta-analysis find?',o:[['Too few studies','to pool any relation'],['A strong','positive relation']],say:`<b>Too few studies.</b> No recovery measure had at least 3 samples with physiological indicators, so none could be meta-analyzed. That means the effort-recovery model, which is about the body, could not be tested directly. The authors call this area ripe for investigation.`},
{k:'f',ic:'🧺',c:['High-duty activities (chores, childcare) and fatigue.'],q:'What do you expect?',o:[['Hardly related','(a tiny positive link)'],['Strongly','related']],say:`<b>Hardly related: ρ = .06.</b> Activities in general related only weakly to bodily well-being, which suggests that merely doing certain activities may not directly improve it. What you experience during them matters more.`}];
SEQ('stG7','s7Out',{title:'Which measure wins?',hook:'The state: strongest · activities: weakest · performance: the exception',unit:'Question',
 draw(S){const g=S.got;let s='';
  LAB.forEach((l,i)=>s+=`<rect x="${38+i*196}" y="58" width="12" height="12" rx="3" fill="${COL[i]}"/>`+tx3(56+i*196,68,l,`font-size="10.8" fill="#2b2f3a"`));
  s+=`<line x1="30" y1="226" x2="610" y2="226" stroke="#cfc8b8" stroke-width="1.4"/>`;
  G.forEach((gr,j)=>{const [nm,k,vals]=gr,x0=50+j*192,on=g[k];
   vals.forEach((v,i)=>{const h=on?Math.abs(v)*190:0,x=x0+i*50;s+=on?`<rect x="${x}" y="${226-h}" width="40" height="${h}" rx="5" fill="${COL[i]}"/>`+tx3(x+20,220-h,(v<0?'−':'')+Math.abs(v).toFixed(2).replace('0.','.'),`${mid} font-size="11" font-weight="700" fill="#2b2f3a"`):`<rect x="${x}" y="196" width="40" height="30" rx="5" fill="#f3f1ec" stroke="#e3e0d8" stroke-dasharray="4 3"/>`+tx3(x+20,216,'?',`${mid} font-size="13" fill="#b9b2a2"`)});
   s+=tx3(x0+70,244,nm,`${mid} font-size="11.5" font-weight="700" fill="${NV3}"`)});
  if(g.d)s+=tx3(434,92,'mastery .29 · detachment .08',`${mid} font-size="10.8" font-weight="700" fill="${GD3}"`);
  if(g.f)s+=tx3(110,257,'high-duty and fatigue .06',`${mid} font-size="10.8" font-weight="700" fill="${GD3}"`);
  if(g.e)s+=tx3(440,257,'🩺 Physiological well-being: too few samples',`${mid} font-size="10.8" font-weight="700" fill="${BAD3}"`);
  return s},
 rounds:RS,
 end:['The state of being recovered shows the strongest links, activities the weakest,','and for performance it is the other way round.'],
 endOut:`<b>🏁 Research question 2.</b> The size of the effects depends on how recovery is measured. The state is strongest with well-being, probably because it measures recovery most directly; experiences tell you more about <b>how</b> to recover; and performance shows a modest, consistent link, led by mastery.`});
})();

/* ---------- tiles and glossary ---------- */
Object.assign(TT,{
'r-steed-1':{fit:'Meeting 5 asks: what is recovery? This step gives the definition and shows why the field uses three different ones.',
 key:'Recovery is the <b>unwinding process</b> that reduces strain caused by work stressors, in time off (evenings, weekends, vacations, short breaks). It is studied as <b>activities</b>, <b>experiences</b> or a <b>state</b>.',
 think:'Our analogy: a sponge squeezed by work. Free time is when it can soak up water again, but only if nobody keeps squeezing it.',
 friend:'',hook:'',
 tip:'Learn the definition word for word in your own phrasing: unwinding, reduces or eliminates strain, caused by work stressors, in nonwork time. Know the three research questions (relations, differential effects, stability) and the five hypotheses.'},
'r-steed-2':{fit:'The three conceptualizations behind every result in the article, and the four experiences you will meet in every recovery reading.',
 key:'<b>Activities</b> (low-duty helps, high-duty hinders, in theory), <b>experiences</b> (detachment, relaxation, mastery, control) and the <b>state</b> of being recovered. Experiences replaced activities because the same activity can restore or drain.',
 think:'Our analogy: a restaurant review. The activity is what you ordered, the experience is how it tasted, the state is how full and happy you are afterwards.',
 friend:'',hook:'',
 tip:'Exam items often give a questionnaire item or a short case: decide first whether it describes what someone does (activity), what they go through (experience) or how they feel afterwards (state).'},
'r-steed-3':{fit:'Meeting 5 asks: what are the major frameworks of recovery, and how can they be integrated into assumptions about recovery?',
 key:'<b>E-R:</b> demands must cease so load reactions can fade. <b>COR:</b> recovery refills resources, and resources breed resources. <b>JD-R:</b> both in parallel, recovery as mediator, resources as buffer.',
 think:'Our analogy: a phone. E-R: close the apps that drain the battery. COR: plug it in, and a good battery charges faster. JD-R: watch whether charging keeps up with draining.',
 friend:'',hook:'',
 tip:'Match the keyword to the theory: "load reactions", "baseline", "demands must cease" → E-R; "gain spiral", "replenish resources" → COR; "parallel processes", "buffer", "resources outstrip demands" → JD-R.'},
'r-steed-4':{fit:'How a meta-analysis works, and part of the meeting\'s question: what does studying recovery within persons, day by day, add?',
 key:'ρ = corrected average correlation. <b>95% CI</b> excludes 0 → real on average; <b>80% CV</b> excludes 0 → generalizable; under <b>75%</b> of variance by artifacts → moderators. Only <b>between-person</b> correlations were pooled.',
 think:'Our analogy: a weather report for a whole country. The average says "mild", the confidence interval says how sure that average is, the credibility interval says whether every region is mild too.',
 friend:'',hook:'',
 tip:'Do not mix up the two intervals: CI is about the mean, CV about generalizability. Within-person correlations violate independence; diary studies add within-person dynamics and cross-level moderation.'},
'r-steed-5':{fit:'Research questions 1 and 3: are the three definitions of recovery the same thing, and does recovery change much over time?',
 key:'The definitions are <b>related but distinct</b> (experiences and state .34; low-duty activities .20 to .21; high-duty and low-duty .02). Detachment and mastery only .19. Recovery is <b>stable</b>: .64 to .70 for experiences, .44 for the state.',
 think:'Our analogy: three thermometers in one room, each measuring something a bit different: the heater setting, the air, and how warm you feel. They agree only partly.',
 friend:'',hook:'',
 tip:'Remember three numbers: .02 (low-duty with high-duty), .34 (experiences with state), .19 (detachment with mastery), and that stability is high.'},
'r-steed-6':{fit:'Hypotheses 1 and 2: the theories in action. Which demands drain recovery, and which resources feed it?',
 key:'Overload (−.27) and emotional demands (−.26) hurt recovery most, cognitive less (−.16), physical hardly (−.04). Resources help: work .12, home .23, <b>personal .38</b>, the largest effect in the study.',
 think:'Our analogy: a bathtub. Overload and emotional demands are the open drain; personal resources are the strongest tap.',
 friend:'',hook:'',
 tip:'Know the extremes: strongest demand overload (detachment −.30), weakest physical; strongest resource personal; work resources help control and mastery more than detachment; mastery hardly reacts to demands.'},
'r-steed-7':{fit:'Hypotheses 3 to 5 and research question 2: what recovery brings for body, mind and work, and which definition shows it most clearly.',
 key:'Recovery goes with better psychological and psychosomatic well-being and modestly better performance. The <b>state</b> has the strongest links (fatigue −.68), <b>activities</b> the weakest; <b>mastery</b> leads for performance, <b>detachment</b> does not generalize there.',
 think:'Our analogy: checking whether breakfast helps: "how full you feel" predicts your morning energy best, but only "what you ate" tells you what to change.',
 friend:'',hook:'',
 tip:'Physiological outcomes: no data (k < 3). Performance: modest and generalizable (experiences .18), mastery .29, detachment .08 not generalizable. Lagged and longitudinal effects slightly smaller.'},
'r-steed-8':{fit:'The article in one view, and its answers to the three questions of Meeting 5.',
 key:'Recovery matters for body, mind and performance; demands hinder it and resources, especially personal ones, help. But activities, experiences and the state are <b>not interchangeable</b>, and nothing here proves causation.',
 think:'Our analogy: a big survey of many restaurants: it tells you which kinds of meals go with happy guests, but not yet which recipe causes the happiness.',
 friend:'',hook:'',
 tip:'Limitations: correlational (no causation), no physiological data, performance understudied, moderators likely, JD-R interactions and cross-level effects not testable. Implications: limit controllable demands, build personal resources, segmentation norms, support, autonomy, sleep.'}
});
Object.assign(GLOSS,{
recovery:['Recovery','The unwinding process of reducing or eliminating the strain caused by work stressors, during nonwork time (Sonnentag, Venz & Casper, 2017).'],
meta:['Meta-analysis','A study of studies: it combines the results of many earlier studies on the same relationship into one average estimate.'],
loadr:['Load reaction','A short-term strain response to effort, such as fatigue or the release of stress hormones; it builds up while you keep responding to demands (effort-recovery model).'],
gainsp:['Gain spiral','In conservation of resources theory: people who have resources are better able to gain more resources, so gains build on each other.'],
detach:['Psychological detachment','Mentally disengaging or "switching off" from work during nonwork time.'],
mastery:['Mastery experience','An off-job experience of personal growth, achievement or goal attainment, when you meet a challenge you can handle.'],
staterec:['State of being recovered','How replenished you feel, such as "full of energy" or "well rested": the outcome of the recovery process.'],
withinb:['Within-person versus between-person','Between-person: comparing different people. Within-person: comparing the same person at different moments, such as day to day.'],
esm:['Experience sampling method (ESM)','A diary method: the same people answer short questionnaires once or several times a day over several days, so researchers can follow changes within a person.'],
homol:['Homologous relationship','A relation that looks the same at different levels, for example within persons and between persons.'],
crossl:['Cross-level moderation','When a stable person-level factor changes a within-person relation, for example when a trait makes a busy day lower that evening’s detachment more strongly.'],
credint:['80% credibility interval','The range in which the true relation is expected to fall across most situations. If it excludes zero, the relation is called generalizable.'],
confint:['95% confidence interval','The range in which the average relation is expected to fall. If it excludes zero, the average relation differs from zero.'],
pubbias:['Publication bias','The tendency for studies with clear results to be published more often, which can make an average look stronger than it is.'],
allost:['Allostatic load model','A model of how the body wears down under long-term stress (McEwen & Stellar, 1993); the article uses it to split well-being into psychological, psychosomatic and physiological.'],
ocb:['Organizational citizenship behavior (OCB)','Helping colleagues and the organization beyond your formal job, such as helping a new colleague.']
});
