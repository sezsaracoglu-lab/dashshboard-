/* ================= THEME 6 · READING 3 · CONTACT AND INFORMATION (Rademaker et al., 2020) ================= */
const PICKBOX=(S,R,k,x,y,w,h,title,sub,c,f,items)=>{const on=openSet(S,R).has(k)||S.end;const it=R.filter(r=>r.pick===k&&DONE(S,r.k));return ZB(S,k,x,y,w,h,on,c,f)+TB(x+w/2,y+22,title,on?c:'#34466b',11.8)+TX(x+w/2,y+38,sub,`${mid} class="t-s"`)+it.slice(0,2).map((r,j)=>TB(x+w/2,y+58+j*15,r.lab||'',"#2f3542",10.5,400)).join('')+'</g>'};

/* ---------- r3 step 1 · social participation and attitudes ---------- */
SPOT('rdScene',{title:'Participation or attitude? Spot the right moment',hook:'Hook: peers are the gatekeepers',
 R:[{ic:'🧒',c:['Adam has a physical disability; Zoe is his classmate. (our examples)'],q:'Which moment is Zoe\'s AFFECTIVE attitude?',concept:'Three attitude components.',parts:[
   [['Zoe believes children who use a','wheelchair can join most games.'],0,['Cognitive: thoughts and beliefs.']],
   [['Zoe feels nervous when she sits','next to Adam.'],1,['Affective: feelings about the attitude object (p. 2).']],
   [['Zoe says she would invite Adam','to her birthday party.'],0,['Behavioural: a behavioural intention.']],
   [['Observers count how often they','play together at break.'],0,['That is social participation (interactions), not an attitude.']]]},
 {ic:'👥',c:['Researchers measure Adam\'s social participation. (our examples)'],q:'Which moment measures SOCIAL SELF-PERCEPTION?',concept:'Four themes of participation.',parts:[
   [['Many classmates name Adam as','someone they like to work with.'],0,['Acceptance, from sociometric data.']],
   [['Adam and two classmates name','each other as friends.'],0,['Friendships and relationships.']],
   [['Adam says he feels his classmates','accept him.'],1,['Social self-perception: the student\'s own perception of being accepted.']],
   [['Observers count how often they','play together.'],0,['Contacts and interactions.']]]}],
 end:['Participation: acceptance, interactions, friendships, self-perception.','Attitudes: cognitive, affective, behavioural.']});


/* ---------- r3 step 2 · the model and three questions ---------- */
ORD('rd2Scene',{title:'Build the conceptual model (Figure 1)',hook:'Hook: three arrows, three questions',
 R:[{q:'Order the chain the review tests (research questions 1 to 3)',concept:'Figure 1.',items:[
   ['🧩 Programme: contact and/or information','the intervention','The model starts with the programme.'],
   ['💭 Peers\' attitudes','research question 1','Attitudes are the first outcome, and the possible mediator.'],
   ['🤝 Social participation','research question 2','Participation of students with disabilities comes after attitudes in the chain.']],
  say:['Programme → peers\' attitudes (RQ1) and → social participation (RQ2); RQ3 asks whether attitudes','mediate, carry the effect from the programme to participation (pp. 3–4).']},
 {q:'Order the attitude chain (theory of planned behaviour)',concept:'Attitudes and behaviour (p. 2).',items:[
   ['💭 Beliefs and feelings','cognitive and affective attitude','These come first.'],
   ['🎯 Behavioural intention','behavioural attitude','Predicted by beliefs and feelings.'],
   ['🤝 Behaviour toward the peer','social behaviour','Predicted by the intention.']],
  say:['Affective and cognitive attitudes predict the behavioural attitude, which in turn predicts','behaviour (Ajzen; p. 2). Information should be credible, from different sources and repeated.']}],
 end:['Contact and information → attitudes → participation (mediation untested so far).','Casual contact may reinforce stereotypes through confirmation bias.']});


/* ---------- r3 step 3 · coding contact and information ---------- */
(function(){
const R=[
 {k:'a',ic:'📖',lab:'storybook + discussion',c:['Storybook reading and group discussions about a character with a','learning disability (Cameron &amp; Rutland, 2006).'],pick:'inf',cue:'Tap how the authors coded this programme',say:`<b>Information.</b> Indirect or extended contact, such as storybooks, was coded as information in this review (p. 4).`},
 {k:'b',ic:'🧸',lab:'integrated play groups',c:['Integrated play groups of children with and without autism','(Wolfberg et al., 2015).'],pick:'con',cue:'Tap how the authors coded this programme',say:`<b>Contact:</b> direct contact with peers with a disability.`},
 {k:'c',ic:'🧩',lab:'play groups + stories',c:['Structured play groups plus storybook reading and guided','discussions (Favazza &amp; Odom, 1997).'],pick:'both',cue:'Tap how the authors coded this programme',say:`<b>Both:</b> direct contact in play groups plus information through stories and discussion.`},
 {k:'d',ic:'📺',lab:'video about autism',c:['A video with extra information about autism (Campbell et al., 2004).'],pick:'inf',cue:'Tap how the authors coded this programme',say:`<b>Information.</b>`},
 {k:'e',ic:'🏅',lab:'Paralympians co-present',c:['Paralympians as co-presenters, with Paralympic sports activities and','their life stories (McKay et al., 2015).'],pick:'both',cue:'Tap how the authors coded this programme',say:`<b>Both:</b> contact with Paralympians as co-presenters; information through sports activities, reflection and life stories. This is the study behind reading 2.`},
 {k:'f',ic:'🧑‍🏫',lab:'peer tutoring in PE',c:['Peer tutoring in physical education (Klavina &amp; Block, 2008).'],pick:'con',cue:'Tap how the authors coded this programme',say:`<b>Contact.</b>`},
 {k:'g',ic:'🚫',c:['The PICOS criteria decided which studies came in.'],q:'Which study would be EXCLUDED?',o:[['A study in a special','education school'],['A storybook study with','8-year-olds, regular school'],['A quantitative study of','play groups at age 5']],say:`Special education settings were excluded; the review covered regular or inclusive primary education, ages 3 to 12, with quantitative data (Table 1).`}];
SEQ('rd3Scene','rd3Out',{title:'Contact, information, or both?',hook:'Hook: a storybook counts as information here',unit:'Programme',
 draw(S){let s='';[['con','🤝 Contact','direct contact only','#34466b','#e3ecf7'],['inf','📚 Information','teaching, stories, videos','#a8854a','#f6eedd'],['both','🤝 + 📚 Both','contact and information','#2f8a57','#e2f1e6']].forEach((b,i)=>s+=PICKBOX(S,R,b[0],14+i*208,54,196,120,b[1],'',b[3],b[4])+TX(14+i*208+98,96,b[2],`${mid} font-size="9.8" fill="#6b7280"`));
  s+=BX(14,186,612,60,'#fff','#e8e1d3',1.2,12)+TB(320,208,'12,805 articles → 103 full texts → 55 included','#34466b',12)+TB(320,228,DONE(S,'g')?'PICOS: ages 3–12, regular or inclusive primary, quantitative':'PRISMA guidelines · five databases · from 1990',"#6b7280",10.8,400);
  return s},
 rounds:R,end:['Contact = direct contact; information includes storybooks','and other indirect contact.'],
 endOut:`<b>🏁 The coding rule decides the results:</b> remember that extended contact counts as information here, unlike in reading 1.`,extras:[]});
})();

/* ---------- r3 step 4 · results for attitudes ---------- */
GRAPH('rd4Scene',{title:'Read the results: peers\' attitudes',hook:'Hook: the combination wins',
 R:[{c:['67 associations from studies of immediate effects on attitudes. Bars: share with a','significant improvement, deterioration, or no significant result.'],q:'Which graph shows the result?',a:2,concept:'Immediate effects (p. 6).',
   g:[{max:70,bars:[['Better',55,'#2f8a57','55%'],['Worse',1,'#c0392b','1%'],['n.s.',39,'#c9cfd9','39%']]},{max:70,bars:[['Better',39,'#2f8a57','39%'],['Worse',15,'#c0392b','15%'],['n.s.',39,'#c9cfd9','39%']]},{max:70,bars:[['Better',39,'#2f8a57','39%'],['Worse',1,'#c0392b','1%'],['n.s.',55,'#c9cfd9','55%']]}],
   say:['39% significant improvement, 1% deterioration, 55% non-significant (p. 6).'],note:'Values as reported in the review.'},
  {c:['Programmes compared by type: contact only, information only, or both. Bars: share','of significant positive results.'],q:'Which graph fits the pattern?',a:0,concept:'Table 4.',
   g:[{bars:[['Contact',6,'#c9cfd9','6%'],['Info',43,'#a8854a','43%'],['Both',89,'#2f8a57','89%']]},{bars:[['Contact',89,'#2f8a57',''],['Info',43,'#a8854a',''],['Both',11,'#c9cfd9','']]},{bars:[['Contact',43,'#a8854a',''],['Info',89,'#2f8a57',''],['Both',43,'#a8854a','']]}],
   say:['Contact only: mainly non-significant (89% n.s.); information only: mixed (43% positive);','both combined: "merely positive results", 89% significant (Table 4).'],note:'Values from Table 4: share of significant positive results.'},
  {c:['Six associations came from long-term follow-ups of attitudes.'],q:'Which graph fits the long-term results?',a:1,concept:'Long-term effects.',
   g:[{bars:[['Significant',80,'#2f8a57',''],['n.s.',20,'#c9cfd9','']]},{bars:[['Significant',0,'#2f8a57','none'],['n.s.',100,'#c9cfd9','all p-values n.s.']]},{bars:[['Significant',50,'#2f8a57',''],['n.s.',50,'#c9cfd9','']]}],
   say:['All available p-values were non-significant; effect sizes were mixed (p. 6).'],note:'Values as reported in the review.'}],
 end:['Immediate: 39% better attitudes; combined contact and information did best.','Long-term: no significant results.']});


/* ---------- r3 step 5 · results for social participation ---------- */
PRED('rd5Scene',{title:'Predict the results: social participation',hook:'Hook: mostly interactions, rarely friendships',role:'Rademaker et al., pp. 8–10',
 R:[{c:['48 programmes measured the four themes of social participation. Which theme did','most programmes measure?'],q:'Predict.',concept:'What was studied.',
  o:[['Interactions',1],['Friendships',0],['Social self-perception',0]],
  bars:[['Interactions',37,'#2f8a57','37 programmes'],['Acceptance',13,'#a8854a','13'],['Friendships',3,'#c9cfd9','3'],['Self-perception',3,'#c9cfd9','3']],max:40,barNote:'Number of programmes, as reported.',
  say:['Interactions: 37 programmes, against 13 for acceptance and only 3 each for friendships and','social self-perception.']},
 {c:['50 associations came from group-design studies of social participation.'],q:'What share showed a significant improvement?',concept:'Immediate effects.',
  o:[['About half (48%)',1],['Almost all (90%)',0],['Very few (5%)',0]],
  bars:[['Improved',48,'#2f8a57','48%'],['Deteriorated',2,'#c0392b','2%'],['Non-significant',44,'#c9cfd9','44%']],max:60,barNote:'As reported in the review.',
  say:['48% significant improvement, 2% deterioration, 44% non-significant; effect sizes were mostly','large effects were the most common (40%) where available.']},
 {c:['17 associations came from long-term follow-ups of social participation.'],q:'What share was non-significant?',concept:'Long-term effects.',
  o:[['82%',1],['18%',0],['50%',0]],
  bars:[['Non-significant',82,'#c9cfd9','82%'],['Still improved',18,'#2f8a57','18%']],barNote:'As reported (p. 9).',
  say:['82% non-significant; 18% still showed a significant improvement (p. 9).']},
 {c:['Research question 3 asked whether peers\' attitudes mediate the effect on social','participation.'],q:'How many studies tested this?',concept:'Mediation.',
  o:[['None',1],['Most of them',0],['About half',0]],
  bars:[['Studies testing mediation',0,'#c0392b','none']],barNote:'As reported.',
  say:['Surprisingly, no studies investigated the mediating role of peers\' attitudes, so the','question cannot be answered.']}],
 end:['Participation research is mostly about interactions.','About half improved immediately; few effects lasted; mediation was never tested.']});


/* ---------- r3 step 6 · what works for attitudes ---------- */
ALLOC('rd6Scene',{title:'Mix the ingredients for a programme',hook:'Hook: fun and talk beat tasks and helping',budget:6,
 opts:[['🧸 Integrated activities and play groups','contact',{att:9}],['💬 Guided group discussions','information',{att:9}],['🧮 Cooperative learning in mixed groups','contact',{att:0}],['🙋 Peer assistance (an assigned helper)','contact',{att:0}]],
 meters:[['att','💭 Peers\' attitudes','#2f8a57']],base:{att:20},
 R:[{goal:'Design a programme to improve classmates\' attitudes. (our example)',target:{att:65},say:['Most positive associations came from integrated activities and play groups; guided group','discussions were the most important source of information (pp. 14–15).'],hint:['Cooperative learning and peer assistance were not linked to better attitudes.']}],
 end:['Linked to better attitudes: play groups, guided discussions, storybooks.','Not linked: cooperative learning, peer assistance; videos were mixed.'],note:'Meter values are our illustration of the review\'s associations, not data.'});


/* ---------- r3 step 7 · lasting change and the verdict ---------- */
ACT('rd7Scene',{title:'Design a programme that lasts',hook:'Hook: interactions are building blocks, not yet friendships',role:'🏫 You plan a year-long programme for an inclusive class.',unit:'Decision',
 meters:[['now','⚡ Effect now','#a8854a'],['last','⏳ Lasting effect','#2f8a57']],start:{now:35,last:25},
 R:[{ic:'⭐',c:['A colleague suggests giving a sticker each time a classmate plays with Adam.'],q:'What do you decide?',concept:'Extrinsic rewards.',o:[
  [['No: rewards may erode intrinsic motivation; build fun, mixed play instead'],{last:15,now:5},['Rewards give immediate effects but will erode intrinsic motivation, the review says;','interaction may drop once they stop (p. 16).'],1],
  [['Yes: stickers for every interaction'],{now:15,last:-15},['Quick effect, but expected to fade when the rewards stop.'],0],
  [['Punish children who leave Adam out'],{now:5,last:-10},['Not in the review\'s advice.'],0]]},
 {ic:'📏',c:['You want to know whether the programme works.'],q:'How do you measure it?',concept:'Measuring participation.',o:[
  [['Observe voluntary play outside the sessions, e.g. in the playground'],{last:10},['Data collected during sessions probably overestimate the voluntary interactions outside.'],1],
  [['Count interactions during the programme sessions only'],{now:5,last:-5},['Likely overestimates voluntary interaction.'],0],
  [['Ask the teacher for a general impression'],{last:-5},['Not a measure of participation.'],0]]},
 {ic:'📅',c:['The budget allows one awareness day, or a smaller weekly programme.'],q:'What do you choose?',concept:'Lasting change.',o:[
  [['A weekly, fun mixed play group plus guided discussions, all year'],{last:20,now:10},['Long-term effects rarely held; programmes that run over a long period or become part','of the curriculum are advised (p. 14).'],1],
  [['One big awareness day in October'],{now:10,last:-10},['Effects likely fade; negative experiences weigh heavier.'],0],
  [['A video once a term'],{last:-5},['Videos gave mixed results.'],0]]}],
 end:['Validated for attitudes; only partly for participation, since the evidence covers interactions.','Keep it fun, combined and long-term (p. 17).']});

Object.assign(TT,{
'r-sys-1':{fit:'The theme asks about the social functioning of children with SEN and the role of peers. This step defines both outcomes the review measures.',
 key:'<b>Social participation</b> has four themes (acceptance, interactions, friendships, social self-perception); an <b>attitude</b> has three components (cognitive, affective, behavioural). Peers\' attitudes are seen as the main barrier.',
 think:'Peers are like the doormen of a party: the invitation (being in the class) is not enough if they do not let you in.',
 tip:'Expect to classify a measure: sociometric choice = acceptance; observed play = interactions; "feels accepted" = social self-perception.'},
'r-sys-2':{fit:'The theme asks what contact theory is and how it relates to other theories. This step shows the review\'s model, built on contact theory and the theory of planned behaviour.',
 key:'Allport\'s two ingredients: <b>contact</b> (real acquaintance; casual contact can backfire) and <b>information</b> (credible, repeated). Three questions: → attitudes, → participation, and <b>mediation</b> through attitudes.',
 think:'A medicine trial asks: does it lower blood pressure, does it prevent heart attacks, and does it prevent them by lowering blood pressure?',
 tip:'Know what a mediator is: the variable that carries an effect from cause to outcome (here, peers\' attitudes).'},
'r-sys-3':{fit:'The theme asks for evidence about instructional practices. This step shows how that evidence was collected and coded.',
 key:'PRISMA review, 1990–2018, five databases, 12,805 → 55 articles; ages 3 to 12 in regular or inclusive primary education; storybooks and other <b>indirect contact count as information</b>.',
 think:'A cookbook test kitchen: first decide which recipes are in, then label each one "meat", "veg" or "both" before tasting.',
 tip:'Watch the coding trap: extended contact is contact in reading 1, but information in this review.'},
'r-sys-4':{fit:'The theme asks which practices improve attitudes. This step gives the review\'s answer for peers\' attitudes.',
 key:'Contact only: mostly non-significant; information only: mixed (43% positive); <b>contact + information: merely positive</b>; no significant long-term effects (only six associations, effect sizes mixed).',
 think:'Meeting someone without knowing anything, or reading about them without meeting them, works less well than both: like a pen pal you finally meet.',
 tip:'Remember the three columns: contact ns, information mixed, both positive.'},
'r-sys-5':{fit:'The theme asks about social participation and the role of peers. This step gives the participation results and the untested mediation.',
 key:'Mostly <b>interactions</b> were studied (37 programmes); about half of group results positive; both components best; 82% of long-term results ns; <b>no study tested mediation</b>.',
 think:'You can count how often two people say hello, but that does not tell you whether they would call each other a friend.',
 tip:'A common trap: "the review showed that attitudes mediate the effect". It could not: no study tested mediation.'},
'r-sys-6':{fit:'The theme asks which instructional practices improve attitudes, and how contact theory holds up. This step gives the ingredients and a challenge to the theory.',
 key:'Linked to better attitudes: integrated play, co-presenters, storybooks, experiential learning, <b>guided discussions</b>. Not linked: <b>cooperative learning</b>, peer assistance. Proposed condition: <b>fun</b>.',
 think:'A maths group task shows who is fastest; a game of tag shows everyone laughing. The second makes differences fade.',
 tip:'Know that the cooperative learning result is counterintuitive, and that fun is the authors\' proposed extra condition.'},
'r-sys-7':{fit:'The theme ends with applying practices to real cases. This step gives the review\'s verdict and its cautions for practice.',
 key:'Validated for attitudes, <b>partly</b> for participation (interactions only). Rewards may erode <b>intrinsic motivation</b>; effects fade, so build programmes into the curriculum and combine contact and information.',
 think:'Paying children to eat vegetables gets vegetables eaten today, and makes them less likely to choose vegetables tomorrow.',
 tip:'For the verdict question, choose "applicable for attitudes, only partially for social participation".'}
});
Object.assign(GLOSS,{
socp:['Social participation','An umbrella term with four themes: acceptance by classmates, contacts and interactions, friendships and relationships, and social self-perception (Koster et al., 2009).'],
attd:['Attitude','A psychological tendency to evaluate something with some favour or disfavour, with cognitive, affective and behavioural components (Eagly &amp; Chaiken, 1993).'],
cogat:['Cognitive attitude','The thoughts and beliefs part of an attitude.'],
affat:['Affective attitude','The feelings part of an attitude.'],
behat:['Behavioural attitude','The predisposition to act in a certain way: behavioural intentions.'],
spiral:['Downward spiral','Limited participation means fewer chances to build social competence, fewer positive contacts, and even less participation.'],
ingout:['Ingroup and outgroup','The ingroup is the group someone identifies with; the outgroup is a group they do not identify with.'],
confb:['Confirmation bias','The tendency to notice only signs that confirm what we already believe.'],
medi:['Mediation','When a third variable carries the effect from a cause to an outcome; here, whether peers\' attitudes carry the effect of contact and information on social participation.'],
prisma:['PRISMA','A standard set of guidelines for carrying out and reporting systematic reviews.'],
picos:['PICOS','A way to set inclusion criteria: Population, Intervention, Comparison, Outcome and Study design; this review\'s Table 1 uses Population, Intervention, Outcome and Study.'],
kappa:['Kappa (κ)','A measure of agreement between two raters that corrects for agreement by chance.'],
loe:['Level of evidence','How strongly a study\'s design allows causal conclusions: low, low to moderate, or moderate to high (Dunst et al., 1989).'],
nap:['NAP','Non-overlap of all pairs: an effect size for single-case designs.'],
expl:['Experiential learning','Learning by doing, for example a disability simulation.'],
gdisc:['Guided group discussion','A class discussion led by an adult, so the information comes across as intended.'],
intrm:['Intrinsic motivation','Doing something because you want to, for its own sake.'],
extrm:['Extrinsic motivation','Doing something for an outside reward such as praise or stickers.']
});
