/* ================= THEME 6 · READING 2 · THE VALUE OF CONTACT (McKay, 2018) ================= */
const VER=(S,list,y0,h)=>list.map((c,i)=>{const on=DONE(S,c[0]),y=y0+i*(h+8);return BX(14,y,612,h,on?c[4]:'#fff',on?c[3]:'#c9cfd9',1.4,12)+TX(30,y+h/2+4,c[1],'font-size="11.2" font-weight="700" fill="#34466b"')+(on?TX(612,y+h/2+4,c[2],`text-anchor="end" font-size="11.2" font-weight="700" fill="${c[3]}"`):TX(612,y+h/2+4,'?',`text-anchor="end" font-size="12" fill="#9aa3ad"`))}).join('');

/* ---------- r2 step 1 · what contact theory claims ---------- */
PRED('mkScene',{title:'Predict: which contact changes attitudes?',hook:'Hook: contact is the medicine, the conditions are the dose',role:'McKay, pp. 21–23',
 R:[{c:['Zoe and Adam pass each other in the corridor and say hi every day, all year.','(our example)'],q:'What happens to Zoe\'s attitude towards Adam?',concept:'Casual contact.',
  o:[['Little or no change',1],['A clear improvement',0],['It turns strongly negative',0]],
  bars:[['Attitude change',10,'#c9cfd9','little or none']],barNote:'Illustrative bar.',
  say:['Casual, surface contact lacks connection to the other person\'s personality and life: it is','not the meaningful contact the theory requires.']},
 {c:['Zoe and Adam build a robot together for a month, as equal team members, and','the teacher praises the team. (our example)'],q:'Predict.',concept:'All four conditions.',
  o:[['A clear improvement',1],['Little or no change',0],['Stereotypes get stronger',0]],
  bars:[['Attitude change',80,'#2f8a57','clear improvement']],barNote:'Illustrative bar.',
  say:['Equal status, a common goal reached by cooperation, real acquaintance and support from the','teacher: all four conditions are present.']},
 {c:['Two PE teams compete each week; Adam is always the one his team pushes','around the field. (our example)'],q:'Predict.',concept:'Unequal, competitive contact.',
  o:[['Stereotypes may be reinforced',1],['A clear improvement',0],['No effect at all',0]],
  bars:[['Attitude change',15,'#c0392b','stereotypes reinforced']],barNote:'Illustrative bar.',
  say:['Competition between groups and an inferior role for Adam: according to Allport, unequal status','is likely to reinforce existing stereotypes.']},
 {c:['Pettigrew and Tropp (2006): a meta-analysis comparing contact with and without','Allport\'s four conditions.'],q:'With all four conditions met, the mean effect size was…',concept:'The evidence.',
  o:[['Significantly higher',1],['Lower',0],['The same',0]],
  bars:[['Without the conditions',40,'#c9cfd9',''],['With all four conditions',70,'#2f8a57','significantly higher']],barNote:'Illustrative bars: the reading reports the direction.',
  say:['Significantly higher, and the benefits of contact were enhanced (p. 22); positive outcomes are','still possible with fewer conditions, depending on the setting.']}],
 end:['Contact changes attitudes when it is equal, cooperative, personal and supported.','The four conditions boost the effect (Pettigrew &amp; Tropp, 2006).']});


/* ---------- r2 step 2 · history and evidence ---------- */
JUDGE('mk2Scene',{title:'Where the theory comes from: shown, theory, or wrong?',hook:'Hook: the conditions are a booster, not a must',role:'McKay, pp. 21–23',
 R:[{claim:['Allport (1954) proposed that contact improves relations','between majority and minority groups.'],a:'theory',concept:'Contact theory.',why:['Contact theory began as a general theory of prejudice (p. 21).']},
 {claim:['Positive contact effects are only possible when all','four conditions are met.'],a:'wrong',concept:'A booster, not a must.',why:['Pettigrew and Tropp suggested positive outcomes are possible with fewer conditions,','depending on the environment (p. 22).']},
 {claim:['Equal status contact in a high school PE class had','long-term positive effects on attitudes.'],a:'study',concept:'Murata et al. (2000).',why:['Long-term positive effects; interviews showed initial scepticism, direct interaction and','appreciable differences (p. 22).']},
 {claim:['Information plus meaningful interaction gave significantly','more positive attitudes than a control group.'],a:'study',concept:'Rillotta and Nettelbeck (2007); McKay et al. (2015).',why:['Significantly greater positive attitudes towards people with disabilities (p. 23).']},
 {claim:['Contact theory was first developed for','disability, and only later for race.'],a:'wrong',concept:'Origins.',why:['It began with majority and minority groups and shaped school desegregation policy','(Amir, 1969); disability is one of many groups studied.']}],
 end:['Contact theory began with prejudice between groups.','The four conditions boost the effect; studies support it in PE and schools.']});


/* ---------- r2 step 3 · equal status and cooperation ---------- */
SPOT('mk3Scene',{title:'Audit a PE lesson: equal status and cooperation',hook:'Hook: meet as equals, do things together',
 R:[{ic:'🏃',c:['A PE teacher runs an inclusive circuit lesson with Adam in the class.','(our example)'],q:'Which moment UNDERMINES equal status?',concept:'Equal status.',parts:[
   [['At every station, Adam is the one','pushed along by a classmate.'],1,['An inferior role: according to Allport, existing stereotypes are likely to be reinforced.']],
   [['Every student, Adam included,','takes a turn as captain.'],0,['Builds equal status.']],
   [['Mixed groups reach one shared','score at each station.'],0,['Builds cooperation.']],
   [['The teacher praises the mixed','teams at the end.'],0,['Support from authority.']]]},
 {ic:'🏆',c:['Another PE lesson, a week later. (our example)'],q:'Which moment UNDERMINES cooperation?',concept:'Cooperation.',parts:[
   [['Groups solve a challenge that needs','everyone\'s part.'],0,['Builds cooperation.']],
   [['Teams race; the losing team tidies','up the gym.'],1,['Competition between groups can lead to stereotyping, hostility and undervaluing','accomplishments (Schofield, 1995).']],
   [['Pairs swap roles halfway.'],0,['Keeps status equal.']],
   [['Students learn each other\'s','hobbies in a warm-up.'],0,['Personal contact.']]]}],
 end:['Equal status: nobody in an inferior role. Cooperation: shared goals, no team-against-team.','Contact must reach below the surface: doing things together (Allport).']});


/* ---------- r2 step 4 · personal interactions and authority ---------- */
ACT('mk4Scene',{title:'Make contact personal, with the adults on board',hook:'Hook: reach the person, with the adults on side',role:'🏫 You coordinate inclusion in a primary school.',unit:'Decision',
 meters:[['per','🤝 Personal contact','#a8854a'],['aut','🏛 Support from authority','#34466b']],start:{per:35,aut:35},
 R:[{ic:'👋',c:['Classmates greet Adam every morning in the hallway, but never really talk.'],q:'What do you add?',concept:'Personal interactions.',o:[
  [['A lesson where pairs find three things they have in common, and why they matter'],{per:20},['Exceptional, meaningful contact: a chance to know each other as individuals (p. 23).'],1],
  [['More hallway greetings'],{per:-5},['Typical, surface contact lacks connection to the person\'s life (Allport, 1979).'],0],
  [['Chats about the weather before class'],{per:-5},['McKay\'s own example of casual, surface contact.'],0]]},
 {ic:'🏛',c:['Some staff say the inclusive sports day is a waste of lesson time.'],q:'What do you do?',concept:'Support from authority.',o:[
  [['Ask the head teacher to join the day and praise the mixed teams in assembly'],{aut:20},['Support from authority (including laws and customs) establishes a norm of acceptance.'],1],
  [['Ignore the staff and run it anyway'],{aut:-10},['Without visible support, the norm of acceptance is weak.'],0],
  [['Cancel the day'],{aut:-15,per:-10},['Removes the contact altogether.'],0]]},
 {ic:'🧑‍🏫',c:['Boys in grade 7 talk about building relationships with peers with disabilities.'],q:'What did Kalymon et al. (2010) find helped?',concept:'Adults\' behaviour.',o:[
  [['How adults behave towards students with disabilities'],{aut:15,per:5},['A theme of congruence and mutuality: adults\' behaviour towards students with disabilities','helped positive relationships (p. 23).'],1],
  [['Keeping adults out of it'],{aut:-10},['The boys pointed to adults\' behaviour as helpful.'],0],
  [['Rewards for being friendly'],{per:-5},['Not the theme they reported.'],0]]}],
 end:['Make contact personal: know each other as individuals.','Make authority visible: adults set the norm of acceptance.']});


/* ---------- r2 step 5 · theory to practice ---------- */
ALLOC('mk5Scene',{title:'Plan your PE unit: one move per condition',hook:'Hook: plan the conditions in, do not hope for them',budget:8,
 opts:[['👑 Rotate the captain role','equal status',{eq:12}],['🤝 Group goals at stations','cooperation',{co:12}],['💬 Pair task: shared interests','personal interactions',{pe:12}],['🏛 Model fair, accepting behaviour','support from authority',{au:12}]],
 meters:[['eq','👑 Equal status','#34466b'],['co','🤝 Cooperation','#2f8a57'],['pe','💬 Personal','#a8854a'],['au','🏛 Authority','#6d5a9e']],base:{eq:20,co:20,pe:20,au:20},
 R:[{goal:'A balanced inclusive unit: reach the goal line on ALL four conditions. (our example)',target:{eq:40,co:40,pe:40,au:40},say:['Pettigrew and Tropp: with all four conditions met, effects were significantly higher (p. 22).','McKay: plan each condition into the lesson.'],hint:['Every condition needs at least two moves.']},
 {goal:'Your class is very competitive. Fix that first, without dropping the rest.',target:{co:60,eq:30,pe:30,au:30},say:['Cooperative rather than competitive activities, such as group goals at stations (Panagiotou','et al., 2008; McKay et al., 2015), while keeping the other conditions in.'],hint:['Put extra moves into cooperation, but keep at least one in each other condition.']}],
 end:['Each condition needs a concrete move in the lesson plan.','Jigsaw tasks build in equal status and common goals (Aronson &amp; Thibodeau, 1992).'],note:'The meter values are our illustration of the reading\'s ideas, not data.'});

/* ---------- r2 step 6 · the Paralympic School Day ---------- */
(function(){
const R=[
 {k:'a',ic:'🏅',c:['Visiting Paralympic athletes lead the station activities.'],pick:'pe',cue:'Tap the condition this design choice served',say:`<b>Personal interactions:</b> multiple contact experiences, authentic interactions and personal connections.`},
 {k:'b',ic:'🎤',c:['Athletes are invited for their personal story, charisma, age and','experience in educating students.'],pick:'eq',cue:'Tap the condition this design choice served',say:`<b>Equal status:</b> careful selection made commonalities evident, so students would more likely feel an equal status relationship.`},
 {k:'c',ic:'🤝',c:['Every activity is planned with collaboration as the focus.'],pick:'co',cue:'Tap the condition this design choice served',say:`<b>Cooperation:</b> collaborative, developmentally appropriate activities.`},
 {k:'d',ic:'🏫',c:['The school community and administration help plan, market and','run the day.'],pick:'au',cue:'Tap the condition this design choice served',say:`<b>Support from authority:</b> the school and its leaders visibly back the contact.`},
 {k:'e',ic:'🤔',c:['A student objects: "They are older and famous. How can I be','their equal?"'],q:'What is McKay\'s answer?',o:[['Equal status means ability','alignment, not age alignment'],['Equal status is impossible','here, so skip it'],['Only classmates can','ever be equal']],say:`The concept was ability alignment: students come to understand and value people with disabilities as very much the same as themselves (pp. 24–25).`},
 {k:'f',ic:'🏁',c:['McKay\'s conclusion about contact theory and inclusive education.'],q:'Which is it?',o:[['Aligning with it can create a','platform for attitude change'],['It works only','in PE'],['Awareness programmes','are not needed']],say:`Working to align with the components can enhance positive experiences, facilitate an inclusive culture and create a platform for attitude change (p. 25).`}];
const T=[{k:'eq',x:14,ic:'⚖️',nm:['Equal status','athletes chosen for fit'],q:['Equal status']},{k:'co',x:168,ic:'🤝',nm:['Cooperation','collaborative stations'],q:['Cooperation']},{k:'pe',x:322,ic:'🏅',nm:['Personal','athletes lead stations'],q:['Personal']},{k:'au',x:476,ic:'🏫',nm:['Authority','school backs the day'],q:['Authority']}];
SEQ('mk6Scene','mk6Out',{title:'Audit the Paralympic School Day',hook:'Hook: every design choice serves a condition',unit:'Choice',
 draw(S){const op=openSet(S,R);let s=TB(320,62,'McKay et al. (2015): four conditions, four design choices','#34466b',11.5);
  T.forEach(t=>{s+=TILE(S,op.has(t.k),Object.assign({y:72,w:150,h:96,f:'#f6eedd',c:'#a8854a'},t),{ty:60,icy:30,fs:11,lh:14})});
  const all=['eq','co','pe','au'].every(k=>op.has(k))||S.end;s+=BX(14,182,612,62,all?'#e2f1e6':'#fff',all?'#2f8a57':'#c9cfd9',1.4,12)+TB(320,210,all?'✅ All four conditions covered: the day is ready':'Cover all four conditions…',all?'#2f8a57':'#9aa3ad',12.5)+TB(320,230,DONE(S,'e')?'equal status = ability alignment, not age':'',"#2f3542",11,400);
  return s},
 rounds:R,end:['A design choice for each condition, and equal status','as ability alignment.'],
 endOut:`<b>🏁 The worked example:</b> name the condition and the concrete choice that serves it. That is the shape of a strong answer to a case question.`,extras:[]});
})();

Object.assign(TT,{
'r-con-1':{fit:'The theme asks what contact theory is. This step gives its core claim, as the starting point for practice.',
 key:'Contact with people different from us changes attitudes <b>under the right conditions</b> (Allport, 1954); casual, surface contact is not enough.',
 think:'A gym membership changes nothing if you only walk past the machines; it is the structured workout that counts.',
 tip:'If an option says "any contact" or "more contact" reduces prejudice, it is a distractor: the theory is about the conditions.'},
'r-con-2':{fit:'The theme asks how contact theory relates to the evidence and to other readings. This step shows the evidence and the different lists of conditions.',
 key:'The theory began with prejudice between majority and minority groups; it works across many groups; Pettigrew and Tropp (2006) found <b>larger effects when the conditions are met</b>, some benefit with fewer.',
 think:'The conditions are like fertiliser: plants can grow without it, but grow best with all of it together.',
 tip:'Know that "no competition" (reading 1) and "cooperation" (McKay) are the same idea, and that McKay adds personal interactions.'},
'r-con-3':{fit:'The theme asks for instructional practices that improve attitudes. This step gives the first two design rules.',
 key:'<b>Equal status</b> is the main condition: inferior roles reinforce stereotypes. <b>Cooperation</b> towards group goals changes attitudes; competition between groups breeds hostility.',
 think:'A band where everyone has a part plays together; a band where one person only carries the instruments is not a band.',
 tip:'In case questions, a permanent helper or buddy role usually breaks equal status; a competition usually breaks cooperation.'},
'r-con-4':{fit:'The theme asks how attitudes can be improved. This step adds depth of contact and the role of adults.',
 key:'Contact must be <b>exceptional</b> (meaningful), not <b>typical</b> (surface), and <b>support from authority</b> sets a norm of acceptance (Allport, 1954; evidence: Kalymon et al., 2010).',
 think:'Knowing a neighbour\'s name is typical contact; helping each other move house is exceptional contact.',
 tip:'Learn the five-word summary: equal status, structured, pleasant, meaningful and collaborative contact.'},
'r-con-5':{fit:'The theme asks how to apply instructional practices. This step turns the theory into a school, classroom and PE plan.',
 key:'School: leaders sanction contact, <b>equity pedagogy</b>. Classroom: multi-ability curriculum, <b>jigsaw</b>. PE: no inferior roles, cooperative stations, time to get to know each other, a clear norm.',
 think:'A puzzle where everyone holds one piece: nobody can finish alone, so everyone matters.',
 tip:'For a case like Sophia\'s, pick the option with structured cooperative activities on equal terms, built around shared interests.'},
'r-con-6':{fit:'The theme asks how to apply contact theory to realistic cases. This step is a complete worked example.',
 key:'The Paralympic School Day linked each choice to a condition; equal status meant <b>ability alignment</b>, not age alignment.',
 think:'A good recipe card names each ingredient and why it is there; the PSD plan names each choice and its condition.',
 tip:'When asked to design a programme, give one concrete choice per condition and say which condition it serves.'}
});
Object.assign(GLOSS,{
ape:['Adapted physical education (APE)','Physical education adjusted so that students with disabilities can take part fully (our definition; McKay names APE but does not define it).'],
ctheory:['Contact theory','Allport\'s (1954) theory that contact with people different from oneself reduces prejudice and improves attitudes under the right conditions.'],
meanc:['Meaningful contact','Personal contact that lets people learn about each other and know each other as individuals.'],
typc:['Typical versus exceptional contact','Allport (1979): typical contact stays on the surface (hello in the hallway); exceptional contact connects with the person\'s personality and life.'],
eqp:['Equity pedagogy','Teaching strategies and environments that support the needs of all students and prepare active, democratic citizens (Banks &amp; Banks, 1995).'],
multi:['Multi-ability curriculum','A curriculum with complex instructional methods that give differentiated, equitable learning opportunities, together with positive contact (Cohen &amp; Lotan, 1995, 2004).'],
jigsaw:['Jigsaw technique','A cooperative method in which each student holds one piece of the information, so the group depends on everyone (Aronson &amp; Thibodeau, 1992).'],
sinter:['Social interdependence','A setting in which students need each other to reach a shared goal.'],
psd:['Paralympic School Day','An awareness and education programme of the International Paralympic Committee (IPC, 2006); in McKay et al.\'s (2015) version, Paralympic athletes led the station activities.'],
semi:['Semi-structured interview','An open conversation guided by a few set questions.'],
ctrl:['Control group','A comparison group that does not receive the intervention.']
});
