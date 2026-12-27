/* ================= THEME 6 · READING 1 · INCLUSION FOR CHILDREN WITH SEN (Lambert & Frederickson) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PICK=S=>S.r&&S.r.pick&&!S.ans&&!S.end;
/* a zone box: dashed navy while a pick is open, coloured once its content is found */
const ZB=(S,k,x,y,w,h,on,c,f,r=12)=>`<g ${S.z(k)}>`+BX(x,y,w,h,on?f:'#fff',on?c:(PICK(S)?'#34466b':'#c9cfd9'),on?2:1.5,r,(!on&&PICK(S))?'stroke-dasharray="6 4"':'');
const TX=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const TB=(x,y,t,c='#2f3542',sz=11.5,w=700)=>`<text x="${x}" y="${y}" ${mid} font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;

/* ---------- step 1 · what inclusion is ---------- */
SPOT('incScene',{title:'Who changes: the child or the school?',hook:'Hook: inclusion is a property of the school',
 R:[{ic:'🏫',c:['Adam has a learning difficulty and moves to a regular primary school.','(our example)'],q:'Which moment is INCLUSION, not integration?',concept:'Who changes?',parts:[
   [['A helper sits beside Adam so he','can keep up; lessons stay the same.'],0,['Integration: Adam is helped to fit in with education as it already is (p. 69).']],
   [['The school changes its lessons,','materials and groupings for all.'],1,['Inclusion: the school adapts to meet the needs of all pupils; the needs become the','school\'s (Thomazet, 2009; p. 69).']],
   [['Adam travels daily to a special','school, away from his street.'],0,['Separate (segregated) schooling.']],
   [['Adam sits in the class but does','his own worksheets alone.'],0,['Placement without change: still not inclusion.']]]},
 {ic:'📐',c:['A pupil is in an ordinary class, taken out for some lessons, with a helper','in class for others. (Norwich\'s continuum, Figure 4.1)'],q:'Which statement about this pupil is RIGHT?',concept:'Norwich\'s continuum.',parts:[
   [['Near the included end, but not','fully included.'],1,['It matches "full time ordinary class with some withdrawal and some in-class support":','close to, but not at, the most included end (Norwich, 2008; p. 70).']],
   [['Fully segregated, like a special','school.'],0,['No: the pupil spends most time in the ordinary class.']],
   [['Fully included: the placement','alone decides it.'],0,['Placement alone does not make inclusion.']],
   [['Outside the continuum','altogether.'],0,['Figure 4.1 covers mixes like this.']]]}],
 end:['Integration: the child changes to fit. Inclusion: the school changes.','The test question is always "who changes?".']});


/* ---------- step 2 · history and policy ---------- */
ORD('hisScene',{title:'From special schools to inclusion policy',hook:'Hook: the law changed faster than the schools',
 R:[{q:'Put the milestones in time order',concept:'The history (pp. 69–71).',items:[
   ['🏛 Braidwood\'s Academy for the Deaf','1760: two centuries of special schooling begin','The oldest milestone: 1760.'],
   ['📄 The Warnock Report','1978: leads to a policy of integration','Warnock came before the law that followed it.'],
   ['⚖️ The 1981 Education Act','integration, under four conditions','The Act made Warnock\'s integration law.'],
   ['🌍 The Salamanca Statement','1994: 92 countries adopt inclusive education','Salamanca came after the 1981 Act.'],
   ['🇺🇳 UN Committee guidance','2016: placement without change is not inclusion','The most recent milestone.']],
  say:['1760 Braidwood → 1978 Warnock → 1981 Education Act → 1994 Salamanca → 2016 UN guidance.','Yet the share in special schools rose from 1.12% (2005) to 1.38% (2018) (Black, 2019; p. 71).']}],
 end:['Policy moved from separate schooling to integration to inclusion.','Practice lagged: special school numbers rose again after 2005.']});


/* ---------- step 3 · rights versus evidence ---------- */
SPOT('debScene',{title:'Why evidence on inclusion is hard: spot the flaw',hook:'Hook: four method problems in efficacy research',
 R:[{ic:'🔬',c:['A researcher compares "included" pupils with special school pupils.','(our examples of the four problems, p. 74)'],q:'Which moment shows POOR MATCHING of groups?',concept:'Poor matching.',parts:[
   [['The special school group has more','additional problems from the start.'],1,['Poor matching: the groups differ before placement, so outcome differences may not be','caused by the placement (p. 74).']],
   [['Half the "inclusive" schools withdraw','pupils for most of the day.'],0,['That is an unclear independent variable.']],
   [['Special school pupils worked on self-help;','mainstream pupils on maths.'],0,['That is different objectives.']],
   [['Special school teachers had smaller','classes and more training.'],0,['That is different resources.']]]},
 {ic:'🏫',c:['A study claims to compare "inclusive" and special schooling.','(our example)'],q:'Which moment shows an UNCLEAR INDEPENDENT VARIABLE?',concept:'What counts as inclusion?',parts:[
   [['The groups are matched on age','and disability.'],0,['Good matching, not a flaw.']],
   [['Many "inclusive" schools in the study','really practise integration.'],1,['What counts as "inclusion" varies, and some of it is integration (p. 74).']],
   [['Both groups take the same','reading test.'],0,['Same measure, not the flaw asked.']],
   [['Classes are similar in size.'],0,['Similar resources, not a flaw.']]]},
 {ic:'⚖️',c:['Jacob\'s parents and teachers disagree about his school.','(the chapter\'s case, p. 72)'],q:'Which moment is an ASPIRATIONAL outcome?',concept:'Rights versus evidence.',parts:[
   [['Teachers worry about his academic','progress.'],0,['An actual or possible outcome (p. 72).']],
   [['Parents want him to belong to his','family and local community.'],1,['Aspirational: belonging to family and community (p. 72).']],
   [['Teachers note his language and','communication.'],0,['An actual or possible outcome.']],
   [['A test shows his reading level.'],0,['A measured outcome.']]]}],
 end:['Four method problems: matching, the independent variable, objectives, resources.','So the case for inclusion rests mainly on rights (p. 75).']});


/* ---------- step 4 · outcomes for children with SEN (Table 4.1) ---------- */
GRAPH('effScene',{title:'Read Table 4.1: three meta-analyses',hook:'Hook: small to moderate, positive, and varying',
 R:[{c:['Table 4.1: effect sizes for ACADEMIC outcomes; positive favours inclusive placement.','Carlberg & Kavale (1980), Wang & Baker (1985–6), Baker (1994).'],q:'Which graph shows the real academic effect sizes?',a:0,concept:'Table 4.1, academic.',
   g:[{max:0.5,bars:[['C&K',0.15,'#34466b','0.15'],['W&B',0.44,'#34466b','0.44'],['Baker',0.08,'#34466b','0.08']]},{max:0.5,bars:[['C&K',0.44,'#34466b','0.44'],['W&B',0.15,'#34466b','0.15'],['Baker',0.28,'#34466b','0.28']]},{max:0.5,bars:[['C&K',0.11,'#34466b','0.11'],['W&B',0.11,'#34466b','0.11'],['Baker',0.28,'#34466b','0.28']]}],
   say:['Academic: 0.15, 0.44 (Wang &amp; Baker, the largest) and 0.08: positive but varying a lot','(Table 4.1, p. 74). The 0.11, 0.11, 0.28 graph is the social row.'],note:'Values from Table 4.1 (p. 74).'},
  {c:['Now the SOCIAL outcomes from the same three meta-analyses.'],q:'Which graph shows the real social effect sizes?',a:2,concept:'Table 4.1, social.',
   g:[{max:0.5,bars:[['C&K',0.15,'#2f8a57','0.15'],['W&B',0.44,'#2f8a57','0.44'],['Baker',0.08,'#2f8a57','0.08']]},{max:0.5,bars:[['C&K',0.28,'#2f8a57','0.28'],['W&B',0.28,'#2f8a57','0.28'],['Baker',0.11,'#2f8a57','0.11']]},{max:0.5,bars:[['C&K',0.11,'#2f8a57','0.11'],['W&B',0.11,'#2f8a57','0.11'],['Baker',0.28,'#2f8a57','0.28']]}],
   say:['Social: 0.11, 0.11 and 0.28 (Baker, 1994): all positive, small to moderate. Without clear','findings, the main case for inclusion rests on children\'s rights (Lindsay et al., 2020; p. 75).'],note:'Values from Table 4.1 (p. 74).'}],
 end:['Effect sizes are positive but small to moderate, and vary across studies.','The main case for inclusion is currently children\'s rights.']});


/* ---------- step 5 · social and emotional outcomes ---------- */
PRED('socScene',{title:'Predict: in the class, but part of the group?',hook:'Hook: same room is not the same as same group',role:'Lambert & Frederickson, p. 76',
 R:[{c:['Koster et al. (2010) compared students with and without SEN in mainstream','classes on four aspects of social participation.'],q:'How many friends did students with SEN have?',concept:'Social participation.',
  o:[['Significantly fewer',1],['About the same',0],['Significantly more',0]],
  bars:[['Without SEN',70,'#c9cfd9',''],['With SEN',40,'#c0392b','significantly fewer friends']],barNote:'Illustrative bars: the chapter reports the direction.',
  say:['Significantly fewer friends, fewer interactions with classmates and less acceptance (p. 76).']},
 {c:['Same study: how do students with SEN rate their own social life (social','self-perception) compared with classmates?'],q:'Predict.',concept:'Social self-perception.',
  o:[['No significant difference',1],['Much lower',0],['Much higher',0]],
  bars:[['Without SEN',60,'#c9cfd9',''],['With SEN',58,'#a8854a','not significantly different']],barNote:'Illustrative bars.',
  say:['Social self-perception was not significantly different, and there were no differences','between disability categories (p. 76).']},
 {c:['Tripp et al. (1995) measured attitudes towards children with physical difficulties','in PE lessons, in inclusive and non-inclusive classes.'],q:'Where were attitudes more favourable?',concept:'A puzzle for contact theory.',
  o:[['In non-inclusive classes',1],['In inclusive classes',0],['No difference',0]],
  bars:[['Inclusive PE',40,'#c0392b','less favourable'],['Non-inclusive PE',65,'#c9cfd9','more favourable']],barNote:'Illustrative bars.',
  say:['More favourable in non-inclusive classes: contact seemed to have a negative impact, in apparent','contradiction to contact theory; Allport\'s conditions were unlikely to be met','in those PE classes (pp. 76, 79).']},
 {c:['Nowicki and Sandieson (2002) pooled studies from 1990 to 2000 on attitudes in','inclusive classrooms.'],q:'What effect did inclusive classrooms have?',concept:'Meta-analysis.',
  o:[['A medium-sized positive effect',1],['A large negative effect',0],['No effect at all',0]],
  bars:[['Effect on attitudes',55,'#2f8a57','medium, positive']],barNote:'Illustrative bar.',
  say:['A medium-sized effect in favour of positive attitudes, though children without disabilities','were still preferred overall (p. 76).']}],
 end:['Same room ≠ same group: fewer friends, but similar self-perception.','Contact can help attitudes, but the setting matters (Tripp et al.).']});


/* ---------- step 6 · classmates and teachers ---------- */
GRAPH('clsScene',{title:'Read the data: classmates and teachers',hook:'Hook: classmates watch the teacher',
 R:[{c:['Kalambouka et al. (2005) reviewed 26 studies on what inclusion does for classmates','without SEN. Bars: share of reported outcomes.'],q:'Which graph shows their result?',a:1,concept:'Effects on classmates.',
   g:[{bars:[['Pos',53,'#2f8a57','53%'],['Neutral',23,'#c9cfd9','23%'],['Neg',15,'#c0392b','15%'],['Mixed',10,'#a8854a','10%']],max:60},{bars:[['Pos',23,'#2f8a57','23%'],['Neutral',53,'#c9cfd9','53%'],['Neg',15,'#c0392b','15%'],['Mixed',10,'#a8854a','10%']],max:60},{bars:[['Pos',15,'#2f8a57','15%'],['Neutral',23,'#c9cfd9','23%'],['Neg',53,'#c0392b','53%'],['Mixed',10,'#a8854a','10%']],max:60}],
   say:['53% neutral, 23% positive, 15% negative, 10% mixed: in most outcomes inclusion made no','difference for classmates; more positive on academic than social measures.'],note:'Values as reported in the chapter.'},
  {c:['De Boer et al. (2011) reviewed 26 studies of primary teachers\' attitudes. Bars:','how positive teachers were about including pupils with each kind of need.'],q:'Which graph fits the pattern they found?',a:0,concept:'Teachers\' attitudes.',
   g:[{bars:[['Physical',70,'#2f8a57','most +'],['Learning',35,'#a8854a',''],['Behaviour',25,'#c0392b','most −']]},{bars:[['Physical',25,'#c0392b',''],['Learning',45,'#a8854a',''],['Behaviour',75,'#2f8a57','']]},{bars:[['Physical',50,'#a8854a',''],['Learning',50,'#a8854a',''],['Behaviour',50,'#a8854a','']]}],
   say:['Most positive about physical and sensory difficulties, most negative about learning and','behavioural difficulties; most teachers were neutral or negative overall.'],note:'Illustrative heights; the pattern is as reported.'}],
 end:['Classmates: mostly no difference (53% neutral). Teachers: mostly neutral or negative.','A more negative teacher relationship goes with lower','acceptance by peers (Robertson et al., 2003).']});

/* ---------- step 7 · theory of planned behaviour ---------- */
(function(){
const R=[
 {k:'a',ic:'🙂',c:['Zoe thinks that playing with Adam at break would be fun.'],pick:'att',cue:'Tap the part of the model this describes',say:`<b>Attitude toward the behaviour:</b> Zoe's own positive or negative view of playing with Adam.`},
 {k:'b',ic:'👪',c:['Zoe believes her mother and her teacher think it is good to play','with classmates who have SEN.'],pick:'sn',cue:'Tap the part of the model this describes',say:`<b>Subjective norm:</b> what Zoe thinks important others (parents, teachers, friends) think. Roberts and Lindsell (1997) found children's attitudes correlated with their teachers' and mothers'.`},
 {k:'c',ic:'💪',c:['Zoe feels sure she knows how to include Adam in the game.'],pick:'pbc',cue:'Tap the part of the model this describes',say:`<b>Perceived behavioural control:</b> Zoe's self-efficacy for this behaviour.`},
 {k:'d',ic:'🗓️',c:['Zoe decides she will ask Adam to play at break tomorrow.'],pick:'int',cue:'Tap the part of the model this describes',say:`<b>Intention:</b> the three influences combine into the strength of the intention, the major determinant of behaviour.`},
 {k:'e',ic:'⚽',c:['At break, Zoe and Adam play together.'],pick:'beh',cue:'Tap the part of the model this describes',say:`<b>Behaviour.</b> Roberts and Smith (1999) found intentions predicted how much time children spent with classmates with physical disabilities.`},
 {k:'f',ic:'🚧',c:['The teacher always puts Adam in a separate group, so Zoe never','gets the chance to play with him.'],q:'What does this show, in the theory?',o:[['Actual control can','block the behaviour'],['Zoe\'s attitude','is negative'],['The subjective','norm is weak']],say:`<b>Actual behavioural control:</b> organisational barriers such as teacher-determined groupings can stop behaviour despite a good intention. Interventions must address attitudes and barriers.`},
 {k:'g',ic:'📖',c:['De Boer et al. (2014): six lessons about disabilities over three','weeks; attitudes measured before, shortly after and a year later.'],q:'Who showed positive immediate effects?',o:[['Younger, kindergarten','children'],['Older, elementary','children'],['Nobody']],say:`Positive immediate effects for the younger kindergarten children, only limited effects for the older elementary children (p. 79).`}];
const BXS=[['att',20,58,'🙂 Attitude','toward the behaviour','#34466b','#e3ecf7'],['sn',20,118,'👪 Subjective norm','what others think','#34466b','#e3ecf7'],['pbc',20,178,'💪 Perceived control','self-efficacy','#6d5a9e','#efeaf7'],['int',258,118,'🗓️ Intention','how strongly she plans','#a8854a','#f6eedd'],['beh',462,118,'⚽ Behaviour','they play together','#2f8a57','#e2f1e6']];
SEQ('tpbScene','tpbOut',{title:'Theory of planned behaviour (Ajzen, 1991)',hook:'Hook: three inputs, one intention, then action',unit:'Sentence',
 draw(S){const op=openSet(S,R);let s='';
  const ar=(x1,y1,x2,y2,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#34466b" stroke-width="2" ${d?'stroke-dasharray="5 4"':''}/><circle cx="${x2}" cy="${y2}" r="3.5" fill="#34466b"/>`;
  s+=ar(190,81,256,134)+ar(190,141,256,141)+ar(190,201,256,148)+ar(410,141,460,141)+`<path d="M190 214 C 330 250, 430 220, 520 166" fill="none" stroke="#34466b" stroke-width="2" stroke-dasharray="5 4"/><circle cx="520" cy="166" r="3.5" fill="#34466b"/>`;
  if(DONE(S,'f'))s+=TB(520,250,'🚧 actual control (dotted line)','#c0392b',10.8);
  BXS.forEach(b=>{const on=op.has(b[0])||S.end,w=b[0]==='int'||b[0]==='beh'?152:170;s+=ZB(S,b[0],b[1],b[2],w,46,on,b[5],b[6])+(on?TB(b[1]+w/2,b[2]+20,b[3],b[5],12)+TX(b[1]+w/2,b[2]+36,b[4],`${mid} class="t-s"`):TB(b[1]+w/2,b[2]+28,b[3],'#34466b',12))+'</g>'});
  return s},
 rounds:R,end:['Attitude + subjective norm + perceived control → intention','→ behaviour; actual control can block it.'],
 endOut:`<b>🏁 The model:</b> a kind attitude is only one of three inputs to intention, and a classroom barrier can stop even a strong intention. So work on attitudes, norms, confidence and the environment.`,extras:[]});
})();

/* ---------- step 8 · contact theory ---------- */
(function(){
const R=[
 {k:'a',ic:'🎭',c:['In a joint project, pupils with SEN are always given the helper','role and never the leader role. (our example)'],pick:'eq',cue:'Tap the condition this plan breaks',say:`<b>Equal status</b> between the groups in the contact situation is missing.`},
 {k:'b',ic:'🏆',c:['Both groups build one class model together, but the teacher scores','each group separately and the higher group wins a prize. (our example)'],pick:'nc',cue:'Tap the condition this plan breaks',say:`<b>No competition between groups</b> is broken; a competitive PE setting like this may explain Tripp et al.'s (1995) result.`},
 {k:'c',ic:'🧭',c:['Each group works on its own task in the same room; nothing joins','their work together. (our example)'],pick:'cg',cue:'Tap the condition this plan breaks',say:`<b>Common goals</b> are missing: being in the same room is not working towards the same thing.`},
 {k:'d',ic:'🏫',c:['The head teacher tells staff that the joint project is a waste of','lesson time. (our example)'],pick:'au',cue:'Tap the condition this plan breaks',say:`<b>Authority's sanction</b> of the contact is missing.`},
 {k:'e',ic:'📖',c:['In the stories, the disabled child is described mostly by her own','hobbies and personality; her disability is barely mentioned.'],q:'Which model of contact is this?',o:[['Decategorisation'],['Intergroup','contact'],['Imagined','contact']],say:`<b>Decategorisation</b> (Brewer &amp; Miller, 1984): know people as individuals, make the category less noticeable. Cameron and Rutland (2006) found attitudes changed only with the intergroup version.`},
 {k:'f',ic:'💭',c:['A child spends three minutes picturing herself playing in the park','with a disabled friend, helped by photos.'],q:'Which form of contact is this?',o:[['Imagined contact'],['Extended contact'],['Direct contact']],say:`<b>Imagined contact</b> (Cameron et al., 2011): less intergroup bias; more positive friendship intentions only in 5 to 6-year-olds.`},
 {k:'g',ic:'📚',c:['Once a week, a class hears and discusses stories about','friendships between disabled and non-disabled children.'],q:'Which form of contact is this?',o:[['Extended contact'],['Imagined contact'],['Direct contact']],say:`<b>Extended contact</b>, the indirect cross-friendship hypothesis: knowing that in-group members have out-group friends can reduce prejudice.`}];
const C4=[{k:'eq',x:14,ic:'⚖️',nm:['Equal','status'],q:['Equal','status']},{k:'cg',x:168,ic:'🎯',nm:['Common','goals'],q:['Common','goals']},{k:'nc',x:322,ic:'🤝',nm:['No competition','between groups'],q:['No competition','between groups']},{k:'au',x:476,ic:'🏫',nm:['Authority\'s','sanction'],q:['Authority\'s','sanction']}];
SEQ('cntScene','cntOut',{title:'Contact works, under four conditions',hook:'Hook: contact is not the medicine; the conditions are',unit:'Plan',
 draw(S){const op=openSet(S,R);let s=TB(320,62,(S.r&&S.r.pick&&!S.ans&&!S.end)?'👆 Each plan breaks ONE of Allport\'s (1954) four conditions: tap it':'Allport\'s (1954) four conditions',(S.r&&S.r.pick&&!S.ans&&!S.end)?'#a8854a':'#34466b',11.5);
  C4.forEach(t=>{s+=TILE(S,op.has(t.k),Object.assign({y:70,w:150,h:76,f:'#e2f1e6',c:'#2f8a57'},t),{ty:56,icy:26,fs:11,lh:13})});
  s+=TB(320,170,'Three forms of contact','#34466b',11.5);
  [['🧑‍🤝‍🧑 Direct','meet and work together','x',true],['📚 Extended','stories of friendships','g',DONE(S,'g')],['💭 Imagined','picture playing together','f',DONE(S,'f')]].forEach((c,i)=>{const x=14+i*208,on=c[3];s+=BX(x,178,196,68,on?'#f6eedd':'#fff',on?'#a8854a':'#c9cfd9',1.5,12)+TB(x+98,204,c[0],on?'#a8854a':'#9aa3ad',12.5)+TX(x+98,224,on?c[1]:'?',`${mid} class="t-s"`)});
  return s},
 rounds:R,end:['Equal status, common goals, no competition, authority support;','and contact can work through stories and imagination too.'],
 endOut:`<b>🏁 Designing contact:</b> meet the four conditions, give information first, keep it cooperative and sustained. Extended and imagined contact can prepare a class before a child with SEN arrives.`,extras:[]});
})();

/* ---------- step 9 · labels and attribution ---------- */
PRED('attScene',{title:'Predict the labelling studies',hook:'Hook: peers ask "whose fault is it?"',role:'Lambert & Frederickson, pp. 82–83',
 R:[{c:['Van Bourgondien (1987): children watched a video of a peer behaving well or','badly; half were told the peer was in a special class.'],q:'What shaped their attitudes?',concept:'Behaviour, not label.',
  o:[['The peer\'s behaviour',1],['The special-class label',0],['Neither',0]],
  bars:[['Effect of behaviour',75,'#2f8a57','significant'],['Effect of the label',15,'#c9cfd9','not significant']],barNote:'Illustrative bars: the chapter reports which factor mattered.',
  say:['The behaviour, not the label, significantly affected attitudes; Law et al. (2007) found the','same for ADHD labels.']},
 {c:['Bak and Siperstein (1986): a child on video is labelled or not, and shown as','socially withdrawn or as aggressive.'],q:'When did the label protect the child?',concept:'When labels help.',
  o:[['When withdrawn',1],['When aggressive',0],['Both equally',0]],
  bars:[['Label effect: withdrawn',65,'#2f8a57','less negative attitudes'],['Label effect: aggressive',15,'#c9cfd9','only weak']],barNote:'Illustrative bars.',
  say:['The label made attitudes less negative when the child was withdrawn; when aggressive, it had','only a weak effect.']},
 {c:['Sigelman and Begley (1987): young children heard about peers with four problems,','with no information about the cause.'],q:'Whom did they NOT hold responsible?',concept:'Responsibility.',
  o:[['The child in a wheelchair',1],['The aggressive child',0],['The obese child',0]],
  bars:[['Wheelchair',10,'#2f8a57','not held responsible'],['Other three problems',70,'#c0392b','held responsible']],barNote:'Illustrative bars.',
  say:['Without causal information they held all but the child in the wheelchair responsible; with','information, they assigned blame in proportion to responsibility (p. 82).']},
 {c:['Juvonen (1991): 12-year-olds judged classmates they saw as different.','Perceived responsibility for the difference predicted what first?'],q:'Predict the first link.',concept:'The attribution chain.',
  o:[['Feelings (anger or sympathy) and liking',1],['Rejection, with no step between',0],['School grades',0]],
  bars:[['Responsible → anger',70,'#c0392b',''],['Not responsible → sympathy',70,'#2f8a57','']],barNote:'Illustrative bars: the chain, not measured values.',
  say:['Responsibility → feelings (anger, sympathy) and liking → social consequences such as','rejection and support (p. 83).']}],
 end:['Behaviour matters more than labels; labels can protect withdrawn children.','Blame → feelings → rejection or support (Weiner; Juvonen).']});


/* ---------- step 10 · social exchange and implications ---------- */
JUDGE('sxScene',{title:'Costs, benefits and different rules: shown, theory, or wrong?',hook:'Hook: for children with SEN, "not costly" is enough',role:'Lambert & Frederickson, pp. 83–85',
 R:[{claim:['Rejected typically developing children show lots of aggression','and little cooperation (high costly, low beneficial).'],a:'study',concept:'Newcomb et al. (1993).',why:['The symmetrical pattern of rejection for typically developing children.']},
 {claim:['Children with SEN who are rejected are high in costly','behaviour, just like other rejected children.'],a:'wrong',concept:'The asymmetry.',why:['Rejected children with SEN were low beneficial but NOT high costly (Frederickson &amp; Furnham,','1998): their acceptance depends mainly on avoiding costly behaviour.']},
 {claim:['Classes high in cohesiveness and low in disruption went','with acceptance of children with SEN.'],a:'study',concept:'Frederickson and Furnham (1998).',why:['Rejection was also lower where most children found the work difficult.']},
 {claim:['With acquaintances, older children used exchange norms','rather than communal norms.'],a:'study',concept:'Frederickson and Simmonds (2008).',why:['Communal norms respond to needs (Clark &amp; Mills); with acquaintances older children used','exchange norms.']},
 {claim:['Schools should stress only what children have in common','and never mention differences.'],a:'wrong',concept:'The chapter\'s advice.',why:['Acknowledge differences as well as commonalities: advance information, ongoing explanations','and structured, supported contact (p. 85).']}],
 end:['For children with SEN, acceptance depends mainly on avoiding costly behaviour.','Prepare classes with information, explanation and structured contact.']});

Object.assign(TT,{
'r-inc-1':{fit:'The theme asks what inclusive education does for children with SEN. This step defines the term the whole meeting turns on.',
 key:'In <b>integration</b> the child adapts to an unchanged school; in <b>inclusion</b> the school adapts to meet all pupils\' needs. Real placements sit on a <b>continuum</b> (Norwich, 2008).',
 think:'Integration is giving a left-handed child a pair of right-handed scissors and lessons in coping; inclusion is putting left-handed scissors in the drawer for everyone.',
 tip:'Expect a described arrangement: ask "who changes?". A child in a regular class with only extra help is integration, not inclusion.'},
'r-inc-2':{fit:'The theme asks about inclusive education as policy (passend onderwijs). This step shows where that policy came from and whether practice followed.',
 key:'Warnock (1978) and the 1981 Act brought <b>integration</b>; Salamanca (1994) and the UN Convention made <b>inclusion</b> policy; yet special school places fell, levelled off and rose again (1.12% in 2005 → 1.38% in 2018).',
 think:'A new traffic law that says "cycle lanes everywhere": the law is passed, but if the roads are not rebuilt, cyclists still squeeze between cars.',
 tip:'Know that the UN (2016) says placement without structural change is not inclusion, and that the special school trend is not a steady fall.'},
'r-inc-3':{fit:'The theme asks for the pros and cons of inclusion. This step shows the two kinds of argument and why evidence is hard to get.',
 key:'<b>Rights</b> arguments and <b>efficacy</b> arguments both have problems: rights can conflict (Farrell, 2000), and efficacy research has four method problems.',
 think:'Judging whether a diet works by comparing gym members with people who never exercise: the groups differ in so much more than the diet.',
 tip:'Learn the four method problems by name: unclear independent variable, poor matching, different objectives, different resources.'},
'r-inc-4':{fit:'The theme asks for the average effects of inclusion on achievement and social functioning. This step gives the reviews\' answer.',
 key:'Most reviews find a <b>marginal advantage</b> of inclusion (Table 4.1: academic 0.15, 0.44, 0.08; social 0.11, 0.11, 0.28); with no clear findings, the case rests on <b>rights</b>.',
 think:'A new teaching method that, across many schools, nudges results up a little, but only where teachers adapt it: promising, not proof.',
 tip:'Read Table 4.1 carefully: which meta-analysis found the largest academic (Wang &amp; Baker, 0.44) or social (Baker, 0.28) effect.'},
'r-inc-5':{fit:'The theme asks about social functioning and the role of peers. This step shows the social gap inside mainstream classes.',
 key:'Children with SEN are <b>less accepted</b> and have fewer friends (Koster et al., 2010), but their self-concept depends on the <b>comparison group</b>, and their social self-perception does not differ.',
 think:'Sitting at the same table at a wedding is not the same as being part of the conversation.',
 tip:'Know which of Koster\'s four aspects did NOT differ (social self-perception) and why self-concept can be higher in a special class.'},
'r-inc-6':{fit:'The theme asks about the role of peers. This step adds the classmates without SEN and the teachers who shape the class.',
 key:'Effects on classmates are <b>neutral to positive</b> (Kalambouka: 53% neutral, 15% negative); most teachers are <b>neutral or negative</b> (De Boer et al., 2011), and their relationship with a child with SEN shapes peer acceptance.',
 think:'Classmates read the teacher like a weather forecast: if the teacher is cold to a pupil, the class dresses for cold.',
 tip:'Watch the experience trap: more general teaching experience went with less positive views; more SEN-specific experience with more positive views.'},
'r-inc-7':{fit:'The theme asks which theories explain peer attitudes. This step gives the first: the theory of planned behaviour.',
 key:'<b>Attitude</b>, <b>subjective norm</b> and <b>perceived behavioural control</b> shape <b>intention</b>, which drives behaviour; actual control (such as teacher groupings) can block it.',
 think:'Wanting to go running (attitude), friends who run (norm) and believing you can do 5 km (control) make you plan a run, but a broken shoe still keeps you home.',
 tip:'Expect "which factor is NOT part of the theory?": the three influences on intention are attitude, subjective norm and perceived behavioural control, and the environment also counts through actual behavioural control (barriers such as teacher groupings). Something the chapter never mentions, such as personal identity, is the factor that is not part of it.'},
'r-inc-8':{fit:'The theme\'s focal theory is contact theory, shared by all three readings. This step gives the chapter\'s version and its newer forms.',
 key:'Contact improves attitudes under <b>four conditions</b>: equal status, common goals, no competition, authority\'s sanction. <b>Intergroup</b> contact helps attitudes generalise; <b>extended</b> and <b>imagined</b> contact work without meeting.',
 think:'Mixing two football teams into one squad for a charity match, with the coach cheering them on, builds friendship; making them play each other for a trophy does not.',
 tip:'In a case question, pick the option with equal status, a shared goal and cooperation, supported by the school.'},
'r-inc-9':{fit:'The theme asks how peers\' attitudes form. This step explains reactions to difference through labels and blame.',
 key:'Peers react to <b>behaviour</b> more than labels; a label can protect a withdrawn child; <b>attribution theory</b>: responsible → anger, not responsible → sympathy, and through them rejection or support.',
 think:'A friend who is late because she overslept gets a sigh; a friend who is late because of a train strike gets a "poor you".',
 tip:'Link the label finding to attribution: a label explains withdrawal as "not her fault", but aggression still looks controllable.'},
'r-inc-10':{fit:'The theme asks how attitudes and social participation can be improved. This step ends the chapter with what schools can do.',
 key:'Peers use <b>communal</b> rules with children with SEN (acceptance = not being costly); cohesive, cooperative classes and learning-for-all schools help; <b>acknowledge differences</b> with information, explanations and structured contact.',
 think:'In a family, nobody keeps score of what the youngest gives back; that is care, and it is warm, but it is not yet friendship between equals.',
 tip:'Know the asymmetry: rejected children with SEN are low on beneficial behaviour but not high on costly behaviour.'}
});
Object.assign(GLOSS,{
sen:['Special educational needs (SEN)','A child needs educational provision that is additional to, or different from, the good, differentiated teaching that meets most children\'s needs (built on the 2015 Code of Practice, p. 71).'],
incl:['Inclusion','Maximising the participation of all learners in mainstream schools by adapting policies, curricula, cultures and practices so diverse needs can be met (UNESCO, 2009).'],
integ:['Integration','Pupils with SEN adapt, or receive extra support, to fit in with mainstream education as it is; called mainstreaming in the US.'],
mainst:['Mainstream school','A regular school that most children attend, as opposed to a special school.'],
cont:['Continuum of provision','Norwich\'s (2008) scale from full-time residential special provision (most separate) to full time in an ordinary class (most included).'],
ehc:['EHC Plan','Education, Health and Care Plan: the UK legal plan that identifies a child\'s significant needs and the support required.'],
effic:['Efficacy','Whether something actually works: here, whether inclusion produces better outcomes for children.'],
ivar:['Independent variable','The factor a researcher compares or changes, here how inclusive a placement is.'],
narr:['Narrative review','A review in which an expert reads the studies and summarises them in words.'],
meta:['Meta-analysis','A review that pools the numerical results of many studies with statistics, to reduce reviewer bias.'],
esz:['Effect size','The strength of a finding, measured in a way that is relatively independent of sample size.'],
sysr:['Systematic review','A review with a fixed, transparent search and selection method.'],
bioeco:['Bioecological model','Bronfenbrenner\'s model of a child developing inside nested systems: biosystem, microsystem, mesosystem, exosystem, macrosystem and chronosystem.'],
mism:['Misguided mainstreaming','Placing children with SEN in mainstream schools without appropriate preparation (Gresham, 1982).'],
hinc:['High-incidence SEN','The common types of SEN, such as moderate learning difficulties, behavioural difficulties, ADHD and dyslexia.'],
selfc:['Self-concept','How a person sees and values herself.'],
scomp:['Social comparison theory','We judge ourselves by comparing with the people around us, so the same child can feel more or less able in different groups.'],
spart:['Social participation','Koster et al.\'s four aspects: friendships, contacts and interactions, social self-perception, and acceptance by classmates.'],
tpb:['Theory of planned behaviour','Ajzen\'s (1991) theory: attitude, subjective norm and perceived behavioural control shape intention, which drives behaviour.'],
subn:['Subjective norm','A person\'s perception of what important others (parents, teachers, friends) think of a behaviour.'],
pbc:['Perceived behavioural control','How able a person feels to carry out a behaviour; self-efficacy for it.'],
intent:['Intention','How strongly a person plans to perform a behaviour; the major determinant of behaviour in the theory of planned behaviour.'],
ingr:['In-group and out-group','The in-group is the group a person belongs to (e.g. pupils without disabilities); the out-group is the other group (e.g. pupils with disabilities).'],
decat:['Decategorisation model','Contact works best when people get to know each other as individuals and group categories are made less noticeable (Brewer &amp; Miller, 1984).'],
intgr:['Intergroup contact model','Contact works best when group boundaries stay noticeable and the people met are seen as typical, so attitudes transfer to the whole group (Hewstone &amp; Brown, 1986).'],
gener:['Generalisation','When an attitude towards the out-group members you met carries over to the whole group.'],
extc:['Extended contact','Knowing that members of your own group are friends with out-group members; may reduce prejudice.'],
imgc:['Imagined contact','The mental simulation of a social interaction with a member of an out-group (Crisp et al., 2009).'],
sfp:['Self-fulfilling prophecy','An expectation that makes itself come true.'],
attr:['Attribution theory','Weiner\'s (1985) theory: we explain events by causes; seeing someone as responsible brings anger, seeing them as not responsible brings sympathy.'],
sext:['Social exchange theory','The wish to be with someone depends on the perceived costs and benefits of interacting, set against a comparison level (Thibaut &amp; Kelley, 1959).'],
cmpl:['Comparison level','The minimum level of expectation against which the costs and benefits of a relationship are judged.'],
exch:['Exchange relationship','A relationship in which people keep track of give and take.'],
comm:['Communal relationship','A relationship in which people respond to the other\'s needs rather than keeping score.']
});
