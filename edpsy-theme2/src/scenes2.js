/* ================= THEME 2 · READING 2 · Ryan & Deci (2020) ================= */
/* ---------- step 3 · the taxonomy (Figure 1) ---------- */
(function(){
const CO=[['am','🚫',['no intention','to act'],['Amotivation'],['lack of perceived','competence, lack','of value, or','nonrelevance'],['impersonal'],'#7d8799','#eef0f3'],
 ['ex','🎁',['rewards and','punishments'],['External','regulation'],['external rewards','or punishments,','compliance,','reactance'],['external'],'#6d5a9e','#efeaf7'],
 ['ij','😬',['guilt, shame,','self-esteem','at stake'],['Introjection'],['ego involvement,','approval from','self and others'],['somewhat','external'],'#6d5a9e','#efeaf7'],
 ['id','🧩',['"I value this','activity"'],['Identification'],['importance to me,','conscious valuing,','self-endorsement','of goals'],['somewhat','internal'],'#4f6aa0','#e3ecf7'],
 ['ig','🪞',['fits my other','core values'],['Integration'],['congruence,','synthesis and','consistency of','identifications'],['internal'],'#4f6aa0','#e3ecf7'],
 ['in','🎈',['interest and','enjoyment'],['Intrinsic','motivation'],['interest,','enjoyment,','inherent','satisfaction'],['internal'],'#2f8a57','#e2f1e6']];
const SAY={am:`<b>🚫 Amotivation.</b> A sixth category next to the five kinds of motivation: lacking intentionality. It can result from a lack of felt competence to perform, or from a lack of value or interest. The article calls it all too common in classrooms, and a strong negative predictor of engagement, learning and wellness.`,
 ex:`<b>🎁 External regulation.</b> Behaviour driven by externally imposed rewards and punishments. It is typically experienced as controlled and non-autonomous.`,
 ij:`<b>😬 Introjected regulation.</b> Extrinsic motivation that has been only partially internalized. Behaviour is regulated by the internal rewards of self-esteem for success and by avoiding anxiety, shame or guilt for failure. In school it often takes the form of <b>ego-involvement</b>: self-esteem depends on the outcome. The pressure now comes from inside, but it is still pressure.`,
 id:`<b>🧩 Identified regulation.</b> The person consciously identifies with, or personally endorses, the value of the activity, and so experiences a relatively high degree of volition, of willingness to act.`,
 ig:`<b>🪞 Integrated regulation.</b> The most autonomous form of extrinsic motivation. The person not only identifies with the value of the activity, but also finds it congruent with their other core interests and values.`,
 in:`<b>🎈 Intrinsic motivation.</b> Activities done for their own sake, for their inherent interest and enjoyment. Play, exploration and curiosity are the typical examples. The authors think it is likely responsible for most human learning across the life span.`};
const st=(k,ic,c)=>({k,ic,c,pick:k,hint:'Why is this student reading the book for class? Tap the column where the reason belongs.',say:SAY[k]});
SEQ('sdtTax','sxOut',{title:'Six students, one book for class: build the taxonomy',hook:'Hook: no reason · carrot and stick · guilt · value · me · joy',unit:'Student',top:300,cue:'Tap the column above where this reason belongs',
 draw(S){const g=S.got,all=S.end||S.i>=6;let s=BX(12,56,100,22,'#7d8799','none',0,6)+`<text x="62" y="71" ${mid} fill="#fff" font-weight="700" font-size="10.5">AMOTIVATION</text>`+BX(115,56,409,22,'#6d5a9e','none',0,6)+`<text x="319" y="71" ${mid} fill="#fff" font-weight="700" font-size="10.5">EXTRINSIC MOTIVATION</text>`+BX(527,56,101,22,'#2f8a57','none',0,6)+`<text x="577" y="71" ${mid} fill="#fff" font-weight="700" font-size="10.5">INTRINSIC</text>`;
  CO.forEach((c,j)=>{const [k,ic,pl,nm,at,loc,col,f]=c,x=12+j*103,on=g[k]||all;
   s+=`<g ${S.z(k)}>${BX(x,82,100,186,on?f:'#fff',on?col:(S.r.pick&&!S.ans?'#34466b':'#c9cfd9'),on?2.2:1.4,12,(!on&&S.r.pick&&!S.ans)?'stroke-dasharray="6 4"':'')}<text x="${x+50}" y="106" ${mid} font-size="20">${ic}</text>`+(on?TL(x+50,124,nm,`${mid} font-weight="700" font-size="11" fill="${col}"`,13)+TL(x+50,158,at,`${mid} class="t-s" font-size="10.5"`,13)+`<text x="${x+50}" y="222" ${mid} class="t-s" font-size="10.5">locus of causality</text>`+TL(x+50,238,loc,`${mid} font-weight="700" font-size="10.5" fill="${col}"`,13):TL(x+50,150,pl,`${mid} font-weight="700" font-size="11" fill="#34466b"`,15))+'</g>'});
  s+=`<path d="M222 282 L516 282" stroke="#a8854a" stroke-width="3"/><path d="M524 282 l-10 -6 v12z" fill="#a8854a"/><text x="424" y="298" ${mid} class="t-g" font-size="10.5">INTERNALIZATION</text>`;
  if(g.ca||S.end)s+=`<path d="M117 272 L318 272" stroke="#6d5a9e" stroke-width="3"/><text x="166" y="290" ${mid} font-weight="700" font-size="10.5" fill="#6d5a9e">controlled</text>`;
  if(g.va||S.end)s+=`<path d="M323 272 L626 272" stroke="#2f8a57" stroke-width="3"/><text x="577" y="298" ${mid} class="t-ok" font-size="10.5">autonomous</text>`;
  return s},
 rounds:shuf([
 st('am','🧑',['"I do not read it. I see no point,','and I would not understand it anyway."']),
 st('ex','👦',['"I read it because there is a quiz,','and I lose points if I have not."']),
 st('ij','👧',['"I read it because I would feel ashamed','to be the only one who has not."']),
 st('id','👩',['"I do not enjoy it much, but I read it because','understanding this topic matters to me."']),
 st('ig','🧔',['"I read it because learning about people fits who','I am and everything else I care about."']),
 st('in','🧒',['"I read it because I find it fascinating.','I forget the time."'])]).concat([
 {k:'ca',ic:'🧭',c:['Four kinds of extrinsic motivation. Two of them are','experienced as controlled, two as autonomous.'],q:'Which two are the controlled forms?',o:[['External regulation','and introjection'],['Identification','and integration'],['Introjection and','identification']],say:`<b>External regulation and introjection are controlled.</b> In external regulation the control comes from outside (rewards, punishments). In introjection the person controls themself from inside, through guilt, shame and self-esteem that depends on outcomes: the article calls this "internally controlled" regulation. Identification and integration are autonomous forms of extrinsic motivation.`},
 {k:'va',ic:'⚖️',c:['Identified, integrated and intrinsic motivation are all','highly volitional: the person acts willingly.'],q:'So what separates identified and integrated motivation from intrinsic motivation?',o:[['They rest on value,','intrinsic rests on enjoyment'],['They are weaker','than intrinsic'],['They come from','the teacher']],say:`<b>Value versus enjoyment.</b> Intrinsic motivation is based in interest and enjoyment: people do the activity because they find it engaging or even fun. Identified and integrated motivations are based on a sense of value: people view the activity as worthwhile, even if it is not enjoyable. This matters in school, where not everything can be fun.`},
 {k:'mu',ic:'🧩',c:['The six columns look like six boxes, one per student.'],q:'Does a student usually have just one of these motives for an activity?',o:[['No: most behaviour','has several motives'],['Yes: exactly one','at a time']],say:`<b>Most intentional behaviours are multiply motivated.</b> A student can be intrinsically motivated and identified at the same time, or both externally regulated and introjected. Researchers therefore also use summary scores (overall relative autonomy, or one score for autonomous and one for controlled motives) and, more and more, person-centred profiles. However it is measured, greater relative autonomy for learning predicts a variety of key educational outcomes. And much research has verified that the categories are ordered along the continuum as the model says.`}]),
 end:['You rebuilt Figure 1: from amotivation, through four kinds of extrinsic','motivation that run from controlled to autonomous, to intrinsic motivation.'],
 endOut:`<b>🏁 This is Figure 1 of the article</b>, redrawn in our words. Read it in three looks: the top band (amotivation, extrinsic motivation, intrinsic motivation), the arrow (internalization runs from introjection through identification to integration; external regulation sits before the arrow starts), and the bottom line (where the person feels the cause of the behaviour lies, from impersonal to internal).`,
 extras:[['📖 How to read Figure 1',`<b>Row 1, motivation:</b> amotivation, extrinsic motivation, intrinsic motivation. <b>Row 2, regulatory style:</b> the four extrinsic styles: external regulation, introjection, identification, integration. <b>Arrow:</b> internalization, running from introjection through identification to integration. <b>Row 3, attributes:</b> the features of each style. <b>Row 4, perceived locus of causality:</b> where the person experiences the cause of their behaviour: impersonal (amotivation), external, somewhat external, somewhat internal, internal (integration), internal (intrinsic). The columns are arranged along a continuum of <b>relative autonomy</b>.`]]});
})();

/* ---------- step 4 · the evidence ---------- */
PRED('sdtEv',{title:'Predict the studies behind SDT\'s two hypotheses',hook:'Hook: autonomy helps; support builds autonomy',role:'Ryan & Deci',
 R:[{c:['Reeve and Tseng (2011): students meet a teacher who is autonomy supportive, neutral,','or controlling; then cortisol (a stress hormone) is measured in saliva.'],q:'Order of cortisol, from most to least?',concept:'Control gets under the skin.',
  o:[['Controlling > neutral > autonomy supportive',1],['Autonomy supportive > neutral > controlling',0],['No difference',0]],
  bars:[['Controlling',75,'#c0392b','most cortisol'],['Neutral',55,'#a8854a',''],['Autonomy supportive',35,'#2f8a57','least']],barNote:'Illustrative bars: the order is as reported.',
  say:['Controlling teachers raised cortisol above neutral; autonomy-supportive teachers lowered it.']},
 {c:['Black and Deci (2000): college students rate how autonomy supportive their science lab','instructor was; earlier grades and test scores controlled.'],q:'What happened with more autonomy-supportive instructors?',concept:'Hypothesis (b).',
  o:[['More autonomous motivation, competence and higher grades',1],['Lower grades: too little pressure',0],['No difference once grades were controlled',0]],
  bars:[['Less supportive instructor',45,'#c9cfd9',''],['More supportive instructor',72,'#2f8a57','more autonomy, higher grades']],barNote:'Illustrative bars.',
  say:['Need support facilitates autonomous motivation: more autonomous motivation and perceived','competence, and higher grades.']},
 {c:['Sheldon and Krieger (2007): law students over three years; need satisfaction and','well-being declined overall.'],q:'What was different with more autonomy-supportive instructors?',concept:'Support protects.',
  o:[['Less decline, higher grades, better bar exam results',1],['A steeper decline',0],['Nothing',0]],
  bars:[['Decline: less supportive',65,'#c0392b',''],['Decline: more supportive',35,'#2f8a57','less decline']],barNote:'Illustrative bars.',
  say:['Students with more autonomy-supportive instructors showed less decline in need satisfaction','and well-being, and better grades and bar exam results.']}],
 end:['Autonomous motivation goes with better outcomes; need support builds it.','Intrinsic motivation for school tends to decline over the years.']});


/* ---------- step 5 · need-supportive teaching ---------- */
SPOT('sdtTeach',{title:'What does Ms Rossi do? Spot the style',hook:'Hook: autonomy support and structure, versus control and chaos',
 R:[{ic:'👩‍🏫',c:['Ms Rossi plans a class project. (our example, built on the four styles)'],q:'Which moment is STRUCTURE (not control)?',concept:'Structure.',parts:[
   [['She states what a good report looks','like and gives progress feedback.'],1,['Structure: clear expectations, consistent rules, informational support and feedback.']],
   [['"Do it exactly my way. No','questions."'],0,['Control: pressure without responsiveness.']],
   [['She hands out the task and','withdraws: "figure it out".'],0,['Chaos: no goals, guidance or feedback.']],
   [['She asks what students find','interesting and explains why it matters.'],0,['Autonomy support.']]]},
 {ic:'💬',c:['Ms Rossi tries to support autonomy during the lesson. (our example)'],q:'Which moment is still CONTROLLING?',concept:'Telling the answers.',parts:[
   [['She tells students the answers','before they have tried.'],1,['Reeve and Jang (2006): telling answers was negatively related to autonomous motivation.']],
   [['She listens to a student\'s','different approach.'],0,['Responsive to the student\'s perspective.']],
   [['She gives students time to work','in their own way.'],0,['Supports autonomy.']],
   [['She explains the reason for','a rule.'],0,['Providing rationales supports autonomy.']]]},
 {ic:'📝',c:['Ms Rossi offers choices. (our example)'],q:'Which choice does NOT support autonomy?',concept:'Empty choice.',parts:[
   [['Worksheet A or B, though students','want neither.'],1,['A choice between unwanted options is meaningless and does not support autonomy.']],
   [['Students pick a topic they care','about, with guidance.'],0,['Meaningful choice.']],
   [['Students choose how to present','their findings.'],0,['Meaningful choice.']],
   [['Students suggest a question for','the class to explore.'],0,['Supports autonomy.']]]}],
 end:['High autonomy support plus high structure goes with autonomous motivation.','Not all choice is autonomy support.']});


/* ---------- step 6 · wellness, culture, diversity ---------- */
(function(){
const CN=['🇺🇸 USA','🇷🇺 Russia','🇳🇬 Nigeria','🇮🇳 India','🇯🇵 Japan','🇰🇷 South Korea','🇨🇳 China','🇫🇮 Finland'];
SEQ('sdtWell','swOut',{title:'Does everyone need autonomy? Culture, diversity and well-being',hook:'Hook: the same needs everywhere · met in different ways',unit:'Case',
 draw(S){const g=S.got,c=g.cu||S.end;let s=BX(12,58,300,192,c?'#e2f1e6':'#fff',c?'#2f8a57':'#c9cfd9',1.6)+`<text x="162" y="80" ${mid} class="t-b" font-size="11.5">🌍 Where autonomy support has been tested</text>`;
  CN.forEach((n,j)=>{const x=24+(j%2)*142,y=92+Math.floor(j/2)*36;s+=BX(x,y,134,28,'#fff',c?'#2f8a57':'#e3e0d8',1.2,14)+`<text x="${x+67}" y="${y+19}" ${mid} font-weight="700" font-size="11" fill="${c?'#2f8a57':'#b9bfc9'}">${c?n+' ✓':n}</text>`});
  s+=BX(324,58,304,90,g.em||S.end?'#f6eedd':'#fff',g.em||S.end?'#c9a96e':'#c9cfd9',1.6)+`<text x="476" y="80" ${mid} class="t-b" font-size="11.5">⚖️ What is universal, what varies?</text>`+(g.em||S.end?`<text x="476" y="104" ${mid} font-weight="700" font-size="11" fill="#2f8a57">universal (etic): the three needs matter</text><text x="476" y="126" ${mid} font-weight="700" font-size="11" fill="#a8854a">varies (emic): salience, meaning, dynamics</text>`:`<text x="476" y="116" ${mid} font-size="18" fill="#9aa3ad">?</text>`);
  s+=BX(324,160,304,90,g.lg||g.as||S.end?'#e3ecf7':'#fff',g.lg||g.as||S.end?'#34466b':'#c9cfd9',1.6)+`<text x="476" y="182" ${mid} class="t-b" font-size="11.5">🫶 Autonomy support and inclusion</text>`+(g.lg||S.end?`<text x="476" y="206" ${mid} class="t-t" font-size="11">students who differ feel safer</text>`:'')+(g.as||S.end?`<text x="476" y="228" ${mid} class="t-t" font-size="11">school climate: less violence, more caring</text>`:'');
  return s},
 rounds:[
 {k:'cu',ic:'🌏',c:['Critics argued that autonomy is not important in traditionalist','or collectivist cultures. Yu, Levesque-Bristol and Maeda (2018)','combined many studies from East Asia and North America.'],q:'How important was autonomy for well-being in the two regions?',o:[['No difference between','the regions'],['Much more important in','North America'],['Not important in','East Asia']],say:`<b>No difference.</b> The meta-analysis showed no differences between East Asian and North American samples in the importance of autonomy to well-being. The article lists supporting studies from the USA and Russia, Nigeria and India, Japan, South Korea and China. The authors agree that cultures differ in their values and practices, including how much they value autonomy. Their claim is about function: whatever a culture says about autonomy, having it supported matters for motivation and well-being.`},
 {k:'em',ic:'⚖️',c:['SDT makes a universal ("etic") claim, but also accepts','culture-specific ("emic") variation.'],q:'What, according to SDT, DOES vary between cultures?',o:[['How contexts are perceived','and how needs are fulfilled'],['Whether the three','needs matter at all'],['Nothing','varies']],say:`<b>The needs are universal; how they are met is not.</b> SDT makes <b>etic</b> claims (true across cultures) about the universal importance of autonomy, competence and relatedness, and recognizes <b>emic</b> variations (specific to a culture) in the salience, meaning and dynamics of the needs. Example from the article: behaviour that works as controlling for American students may be perceived less negatively in some other cultures (Cheng et al., 2016). Even so, research confirms the general effects of need satisfaction versus frustration across cultures.`},
 {k:'lg',ic:'🏳️‍🌈',c:['Legate, Ryan and Weinstein (2012) asked lesbian, gay and bisexual','students how autonomy supportive they found their school and','other social settings.'],q:'In the settings they saw as more autonomy supportive, they:',o:[['Were more often "out" and','had fewer depressive symptoms'],['Were more often "out" but','felt worse'],['Showed no','difference']],say:`<b>Support makes people feel safe to be themselves.</b> The more these students saw a context as autonomy supportive, the more likely they were to be "out" there, and to show fewer depressive symptoms, less anger and higher self-esteem. The authors' argument: autonomy support means, by definition, trying to appreciate the perspective and the challenges of each learner. That makes it a central element of working with any kind of diversity: cultural, socioeconomic, religious, in temperament, in sexual identity, even in neurological processing style.`},
 {k:'as',ic:'🏫',c:['Assor and colleagues (2009) launched a programme in three Israeli','elementary schools, evaluated over three years. Each school','made its own plan to become more autonomy supportive.'],q:'Besides more empathic teachers, what changed among the students?',o:[['Less violence, and more','felt caring in class'],['Higher test scores,','nothing else'],['More conflicts: too','much freedom']],say:`<b>The whole climate shifted.</b> Teachers in the intervention group reported more empathic attitudes toward students' needs and felt better about themselves as teachers. Among students there was reduced violence and increased perceptions of caring within their classrooms (see Assor et al., 2018). The authors conclude that by focusing on the need satisfaction of teachers and students, schools can improve the relations among all members of the school community.`},
 {k:'rl',ic:'🔁',c:['Reeve and Lee (2014) followed students over time and measured','need satisfaction in class and engagement.'],q:'Which led to which?',o:[['Both ways: each','strengthened the other'],['Need satisfaction led to','engagement only'],['Engagement led to need','satisfaction only']],say:`<b>A loop.</b> As students experience more need satisfaction in class they become more engaged, and in becoming more engaged they also experience greater need satisfaction. Other studies in this section: need satisfaction went with school satisfaction and well-being in Chinese adolescents (Tian et al., 2014); teacher autonomy support predicted engagement, which was associated with fewer symptoms of anxiety and depression (Yu et al., 2016); and parent autonomy support helped Finnish students' well-being across school transitions (Duineveld et al., 2017).`}],
 end:['School is more than achievement: it shapes confidence, identity and mental',' health. Need support fosters wellness across ages and cultures.'],
 endOut:`<b>🏁 The wellness case.</b> For the authors, students' psychological growth and wellness matter even more than achievement. Not every student will excel at the academic agenda, but schools should support development for all of them and, above all, do no harm.`,
 extras:[['🌱 Why wellness comes first',`In schools students acquire not only knowledge but also a sense of industry (of being able to work and achieve) and a set of identities, positive or negative. Confidence, self-esteem and mental health are all deeply affected by whether what happens in school supports or thwarts basic psychological needs.`]]});
})();

/* ---------- step 7 · grades, performance goals, high-stakes tests ---------- */
ACT('sdtCrit',{title:'Grades, feedback and tests: information or pressure?',hook:'Hook: functional significance',role:'👩‍🏫 You decide how to assess and give feedback.',unit:'Decision',
 meters:[['aut','🌱 Autonomous motivation','#2f8a57'],['lrn','🧠 Conceptual learning','#34466b']],start:{aut:40,lrn:40},
 R:[{ic:'📝',c:['You hand back essays.'],q:'Which feedback do you give?',concept:'Informational feedback.',o:[
  [['"Your argument is clear; the evidence in part 2 needs a source."'],{aut:15,lrn:15},['Informational: it tells her how to improve, supporting competence without pressure.'],1],
  [['"6 out of 10. You are 18th in the class."'],{aut:-10},['Controlling: a grade and a ranking, with no information on how to improve.'],0],
  [['No feedback at all'],{lrn:-10},['Students get no information to improve.'],0]]},
 {ic:'🔢',c:['You consider grading every task to motivate students.'],q:'What do you decide?',concept:'Grades.',o:[
  [['Use grades only where needed for gatekeeping, not as a motivator'],{aut:15,lrn:10},['Grading lowered intrinsic motivation and conceptual learning (Grolnick &amp; Ryan, 1987);','it may be needed for gatekeeping, but not as a motivator.'],1],
  [['Grade everything: grades motivate everyone'],{aut:-15,lrn:-10},['Grading went with lower later achievement, especially for lower-ability students (Klapp, 2015).'],0],
  [['Grade only the weakest students'],{aut:-10},['Lower-ability students were hit hardest by grading.'],0]]},
 {ic:'📊',c:['Your school\'s scores on one high-stakes test go up after months of test prep.'],q:'What do you expect on other, more valid tests?',concept:'High-stakes testing.',o:[
  [['The gains typically do not carry over'],{lrn:10},['Improved high-stakes scores do not typically generalize to other, more valid tests.'],1],
  [['Equal gains on every test'],{lrn:-10},['Not typically.'],0],
  [['Even bigger gains elsewhere'],{lrn:-10},['Not what the evidence shows.'],0]]}],
 end:['The same tool can inform or pressure: its functional significance matters.','Grades for gatekeeping, not motivation; high-stakes gains rarely generalize.']});


/* ---------- step 8 · teachers need support too ---------- */
ORD('sdtChain',{title:'Support flows down the school, and so does pressure',hook:'Hook: from superintendent to student',
 R:[{q:'Order the chain of autonomy support through the school system',concept:'A chain of support.',items:[
   ['🏛 Superintendent','autonomy supportive towards principals','The chain starts at the top.'],
   ['🏫 Principal','more commitment and job satisfaction','Principals feel the superintendent\'s support (Chang, Leach &amp; Anderman, 2015).'],
   ['👩‍🏫 Teacher','autonomously motivated to teach','Teachers\' own motivation comes next.'],
   ['🧒 Student','experiences autonomy support, more autonomous','Students feel it last (Roth et al., 2007).']],
  say:['Support (and pressure) travels down: pressure from above and below goes with less autonomy','support for students (Pelletier et al., 2002).']},
 {q:'Order the evidence that autonomy support can be trained',concept:'Training teachers.',items:[
   ['🎓 Train teachers in autonomy support','versus a control group','The intervention comes first (Reeve et al., 2004).'],
   ['👀 Observers visit classrooms three times','trained and control-group teachers','Then observers measure behaviour.'],
   ['📈 Teachers more supportive, students more engaged','the effect','The result.'],
   ['📚 A meta-analysis of 19 training studies','average effect 0.63: large','Combining many studies comes last (Su &amp; Reeve, 2011).']],
  say:['Trained teachers were more autonomy supportive and their students more engaged; across 19','studies the average effect was large (0.63).']}],
 end:['Autonomy support and pressure flow down the system.','Autonomy support can be trained, with a large average effect.']});


Object.assign(TT,{
'r-sdt-1':{fit:'The theme asks what makes a student start and keep going. This article is written by the two people who built the theory that answers: the right kind of support for what is already inside the student.',
 key:'SDT turns the usual question around. Not "how do we get motivation into students?" but "what conditions let the motivation students already have stay alive?"',
 think:'A gardener and a sculptor. The sculptor shapes dead material from outside, the way behaviourist approaches shape behaviour with rewards. The gardener knows the plant grows by itself and looks after the soil, water and light. Ryan and Deci are gardeners.',
 friend:'"Two psychologists, Ryan and Deci, wrote this twenty years after their earlier review of intrinsic and extrinsic motivation. Their theory says people naturally want to learn and grow, and that the job of a school is to support that, not to control it from outside."',
 hook:'<b>Support, do not steer.</b> Gardener, not sculptor.',
 tip:'The authors are the founders of the theory, so expect a confident case. A good answer reports what they found and also notes that this is their own review of their own theory.'},
'r-sdt-2':{fit:'Before any evidence, the claim itself: students keep going when three needs are met, and attempts to force achievement from outside tend to backfire.',
 key:'Three needs (<b>autonomy, competence, relatedness</b>) and one paradox: supporting them leads to higher achievement, while trying to <b>control</b> achievement directly with rewards, sanctions and evaluations generally backfires.',
 think:'Three legs of a stool. Take one away (no say, no sense of being able, no belonging) and the student cannot sit comfortably, whatever reward you put on the table.',
 friend:'"The article claims students have three basic needs: to feel their actions are their own, to feel capable, and to feel they belong. Schools that meet those get better motivation and results. Schools that push with rewards and punishments get worse motivation and results, which is the paradox."',
 hook:'<b>A · C · R</b>: Autonomy, Competence, Relatedness. "Mine, able, belong."',
 tip:'Autonomy in SDT means initiative and ownership, not independence or doing whatever you like. Keep that in mind for the culture debate in step 6.'},
'r-sdt-3':{fit:'To explain why students keep going, we need more than "intrinsic good, extrinsic bad". This is the article\'s map of the kinds of motivation, and its only figure.',
 key:'Extrinsic motivation is not one thing. The line that matters is not intrinsic versus extrinsic but <b>controlled versus autonomous</b>, and it runs through the middle of extrinsic motivation.',
 think:'A child and vegetables. First she eats them for dessert (external). Then because she would feel bad otherwise (introjected). Then because she knows they are healthy and wants to be healthy (identified). Finally because eating well is simply part of how she lives (integrated). She may never love broccoli (intrinsic), and she does not need to.',
 friend:'"There are six columns: no motivation at all, four kinds of extrinsic motivation, and intrinsic motivation. The four extrinsic kinds go from rewards and punishments, through guilt, to valuing it, to it being part of who you are. The last two feel like your own choice even though the activity is not fun."',
 hook:'<b>No reason · carrot and stick · guilt · value · me · joy.</b>',
 tip:'Classic exam item: a student works hard out of guilt or to protect self-esteem. That is introjection: inside the person, yet controlled. And identified or integrated motivation is extrinsic, yet autonomous.'},
'r-sdt-4':{fit:'A map is not proof. This step shows what happens to students whose motivation is more autonomous, and whose teachers support their needs.',
 key:'Two hypotheses carry the whole article: <b>(a)</b> more autonomous motivation leads to better engagement, learning and wellness; <b>(b)</b> need support builds that motivation and need thwarting undermines it.',
 think:'A chain with two links. Link (b): the teacher\'s support feeds the student\'s motivation. Link (a): the motivation feeds the results. Each study in the scene tests one link.',
 friend:'"Students who learn because they want to or value it do better and feel better. And students get that kind of motivation when teachers support their needs. This has been found from primary school to law school, and you can even see it in stress hormones."',
 hook:'<b>Support → motivation → outcomes.</b> (b) then (a).',
 tip:'Watch the phrase "controlling for prior achievement". It means the effect of motivation is not simply that good students are more motivated.'},
'r-sdt-5':{fit:'If need support keeps students going, the practical question is what a teacher actually does. This step turns the theory into behaviour you can see in a classroom.',
 key:'<b>Structure is not control</b>, and <b>autonomy support is not permissiveness</b>. The best teaching is high in both autonomy support and structure.',
 think:'A good climbing instructor. She fixes the ropes, explains the route and tells you how you are doing (structure), and she lets you choose your holds and listens when you say you are scared (autonomy support). A bad one either shouts every move (control) or wanders off (chaos).',
 friend:'"Supporting autonomy does not mean letting students do what they want. It means listening, explaining why, and giving real choices, while still being clear about goals and giving feedback. Clear structure is good. Pressure is the problem."',
 hook:'<b>Listen, explain, offer choice</b> (autonomy support) + <b>clear, consistent, feedback</b> (structure).',
 tip:'If a question describes a teacher who sets clear expectations and gives feedback, do not call it controlling. Control is about pressure: "should", "have to", directives, giving the answers.'},
'r-sdt-6':{fit:'Keeping going is not only about grades. This step asks whether need support also keeps students well, and whether that holds for every student, in every culture.',
 key:'The needs are <b>universal</b> in their importance and <b>varied</b> in how they are met. Autonomy support, because it starts from the learner\'s own perspective, is the route to inclusion.',
 think:'Food. Every human needs nutrition (universal), but what counts as a good meal differs from kitchen to kitchen (cultural). Nobody concludes from the different kitchens that some people do not need to eat.',
 friend:'"People argued autonomy is a Western thing. But studies in Japan, China, Korea, Nigeria, India and Russia find the same benefits. What differs between cultures is how the needs get met, not whether they matter."',
 hook:'<b>Same needs, different kitchens.</b> Etic = everywhere, emic = in this culture.',
 tip:'Keep the two halves together in an answer: SDT claims universal importance (etic) and accepts cultural variation in salience, meaning and dynamics (emic). Giving only one half is the usual mistake.'},
'r-sdt-7':{fit:'If control undermines the motivation that keeps students going, then some of the most ordinary school practices are under suspicion. This step is the article\'s critique of them.',
 key:'What matters is the <b>functional significance</b> of an event: is it experienced as information about competence, or as pressure toward an outcome? Grades, performance goals and high-stakes tests are too often the second.',
 think:'A speedometer and a speed camera show the same number. The speedometer informs you so that you can drive well. The camera threatens you so that you obey. Feedback in school can be either.',
 friend:'"The authors argue that grades mostly tell you where you rank, not how to improve, so they feel like pressure and lower motivation, especially for weaker students. The same goes for competing with classmates and for big tests that schools are punished or rewarded for."',
 hook:'<b>Inform or control?</b> Speedometer or speed camera.',
 tip:'The article does not say feedback is bad or that grades must be abolished. It says grades are a poor motivator, may be needed for gatekeeping, and that informational feedback about mastery does enhance motivation.'},
'r-sdt-8':{fit:'Students keep going when teachers support their needs. So the last link in the chain is what keeps teachers going.',
 key:'Teachers have the same three needs. <b>Pressured teachers tend to become more controlling</b>, and supported teachers more supportive. Reform has to support the adults too.',
 think:'The oxygen mask on a plane: put on your own before helping others. A teacher whose own autonomy is squeezed by targets and inspections has little air left to give students room.',
 friend:'"Teachers under pressure from above or from difficult classes become more controlling. Teachers who are supported, and trained in autonomy support, do it more, and their students get more engaged. The same is true one level up, for principals."',
 hook:'<b>Above and below.</b> Pressure trickles down; so does support.',
 tip:'Intervention studies matter here because they show causation: when teachers are trained and a control group is not, differences in student engagement can be attributed to the training.'}
});
Object.assign(ZERO,{});
Object.assign(GLOSS,{
sdt:['Self-determination theory (SDT)','A broad theory of human development and wellness (Ryan & Deci). It holds that people are inherently prone toward growth and learning, and need support for autonomy, competence and relatedness.'],
autonomy:['Autonomy','A sense of initiative and ownership in one\'s actions. Supported by experiences of interest and value; undermined by being externally controlled, whether by rewards or punishments.'],
competence:['Competence','The feeling of mastery, a sense that one can succeed and grow. Best satisfied in well-structured environments with optimal challenges, positive feedback and opportunities for growth.'],
related:['Relatedness','A sense of belonging and connection, facilitated by respect and caring.'],
amotiv:['Amotivation','Lacking intentionality. Can result from a lack of felt competence, or a lack of value or interest.'],
extreg:['External regulation','Behaviour driven by externally imposed rewards and punishments; typically experienced as controlled.'],
introj:['Introjected regulation','Partially internalized extrinsic motivation: regulated by self-esteem for success and by avoiding anxiety, shame or guilt for failure.'],
identreg:['Identified regulation','The person consciously endorses the value of an activity and acts with a relatively high degree of willingness.'],
integreg:['Integrated regulation','The most autonomous form of extrinsic motivation: the activity\'s value is also congruent with the person\'s other core interests and values.'],
autsup:['Autonomy support','Teaching that tries to understand and respond to students\' perspectives, gives ownership, meaningful choice and a meaningful rationale.'],
structure:['Structure','Clear expectations and goals, consistent rules and guidelines, informational supports and rich efficacy feedback. Not the same as control.'],
funcsig:['Functional significance','The meaning an event such as feedback has for the person: informational (helps you see how to improve) or controlling (felt as pressure).'],
etic:['Etic','A claim meant to hold across all cultures.'],
emic:['Emic','Something specific to a particular culture.'],
hst:['High-stakes test','A standardized test whose scores carry rewards and sanctions for students, teachers or schools.'],
circum:['Circumplex','A model that arranges styles in a circle, so that neighbours are similar and opposites sit across from each other.']
});
