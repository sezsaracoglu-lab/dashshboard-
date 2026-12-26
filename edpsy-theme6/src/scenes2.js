/* ================= THEME 6 · READING 2 · THE VALUE OF CONTACT (McKay, 2018) ================= */
const VER=(S,list,y0,h)=>list.map((c,i)=>{const on=DONE(S,c[0]),y=y0+i*(h+8);return BX(14,y,612,h,on?c[4]:'#fff',on?c[3]:'#c9cfd9',1.4,12)+TX(30,y+h/2+4,c[1],'font-size="11.2" font-weight="700" fill="#34466b"')+(on?TX(612,y+h/2+4,c[2],`text-anchor="end" font-size="11.2" font-weight="700" fill="${c[3]}"`):TX(612,y+h/2+4,'?',`text-anchor="end" font-size="12" fill="#9aa3ad"`))}).join('');

/* ---------- r2 step 1 · what contact theory claims ---------- */
(function(){
const R=[
 {k:'a',ic:'👋',c:['Zoe and Adam pass each other in the corridor and say hi every','day, all year. (our example)'],q:'Predict: what happens to Zoe\'s attitude towards Adam?',o:[['Little or no change:','casual contact'],['Clear improvement'],['It must get worse']],say:`Casual, surface contact lacks connection to the other person's personality and life: it is not the meaningful contact the theory requires.`},
 {k:'b',ic:'🤖',c:['Zoe and Adam build a robot together for a month, as equal team','members, and the teacher praises the team. (our example)'],q:'Predict.',o:[['Clear improvement'],['Little or no change'],['It must get worse']],say:`Equal status, a common goal reached by cooperation, real acquaintance and support from the teacher: all four conditions are present.`},
 {k:'c',ic:'🏆',c:['Two PE teams compete each week; Adam is always the one his team','pushes around the field. (our example)'],q:'Predict.',o:[['Stereotypes may be','reinforced'],['Clear improvement'],['No effect possible']],say:`Competition between groups and an inferior role for Adam: according to Allport, unequal status is likely to reinforce existing stereotypes.`},
 {k:'d',ic:'🗣️',c:['Pairs interview each other about hobbies and family, then','introduce each other to the class. (our example)'],q:'Predict.',o:[['Improvement is likely'],['Little or no change'],['It must get worse']],say:`Meaningful contact: personal situations let people learn about each other and know each other as individuals.`},
 {k:'e',ic:'🔎',c:['Look back at the cases that worked.'],q:'What do they have in common?',o:[['The right conditions: equal,','cooperative, personal, supported'],['They simply','lasted longer'],['They all took','place in PE']],say:`Contact theory: contact with people different from oneself leads to attitude change if presented under the right conditions (Allport, 1954).`}];
const L=[['a','👋 Hello in the corridor','little or no change','#7d8799','#f1f2f4'],['b','🤖 Building a robot together','improves attitudes','#2f8a57','#e2f1e6'],['c','🏆 Competing teams, Adam pushed','may reinforce stereotypes','#c0392b','#fbecea'],['d','🗣️ Interviewing each other','improvement likely','#2f8a57','#e2f1e6']];
SEQ('mkScene','mkOut',{title:'Which contact changes attitudes?',hook:'Hook: contact is the medicine, the conditions are the dose',unit:'Case',
 draw(S){let s=VER(S,L,54,40);s+=TB(320,246,DONE(S,'e')?'Allport (1954): under the right conditions':'Predict each case, then see the pattern',DONE(S,'e')?'#a8854a':'#9aa3ad',11.5);return s},
 rounds:R,end:['Contact improves attitudes only under the right conditions:','equal, cooperative, personal and supported.'],
 endOut:`<b>🏁 The claim:</b> it is not how often groups meet, but how. The rest of the article unpacks each condition and turns it into practice.`,extras:[]});
})();

/* ---------- r2 step 2 · history and evidence ---------- */
(function(){
const R=[
 {k:'a',ic:'📜',c:['Allport (1954) first proposed that social contact improves','relationships between members of…'],q:'…which groups?',o:[['Majority and','minority groups'],['Teachers and','pupils'],['Athletes and','spectators']],say:`Majority and minority groups: contact theory began as a general theory of prejudice (p. 21).`},
 {k:'b',ic:'🏛️',c:['In the United States, contact theory helped shape policy on…'],q:'Choose.',o:[['School desegregation'],['Special schools'],['PE curricula']],say:`Intergroup contact and school desegregation (Amir, 1969).`},
 {k:'c',ic:'🌍',c:['Studies have tested contact with many groups (pp. 21–22).'],q:'What did they find?',o:[['Better attitudes to many groups,','incl. disability, with conditions'],['Effects only for','ethnic groups'],['Effects only for','physical disability']],say:`Racial and ethnic groups, gay men and lesbians, people with disabilities, mental illness, elderly people: when the four conditions are present.`},
 {k:'d',ic:'📊',c:['Pettigrew and Tropp (2006) compared contact situations with and','without Allport\'s four conditions in a meta-analysis.'],q:'With all four conditions met, the mean effect size was…',o:[['Significantly higher'],['The same'],['Lower']],say:`Significantly higher, and the positive benefits of contact were enhanced (p. 22).`},
 {k:'e',ic:'🧩',c:['And contact with only one or two of the conditions present?'],q:'What did they suggest?',o:[['Positive outcomes still possible,','depending on the setting'],['Never any','effect'],['Always','harmful']],say:`Positive outcomes could be achieved with fewer conditions, depending on the environment, though the four work best together.`},
 {k:'f',ic:'🔁',c:['Reading 1 lists "no competition between groups" as a condition.'],q:'Which of McKay\'s conditions is the same idea?',o:[['Cooperation'],['Personal','interactions'],['Support from','authority']],say:`<b>Cooperation</b>: activities must be cooperative rather than competitive. Different authors name the same idea differently.`}];
const P=[[14,54,'a','📜 Origin','majority and minority groups'],[324,54,'b','🏛️ Policy','US school desegregation'],[14,152,'d','📊 Meta-analysis','four conditions: bigger effects'],[324,152,'f','🔁 Two lists','no competition = cooperation']];
SEQ('mk2Scene','mk2Out',{title:'Where the theory comes from, and the evidence',hook:'Hook: the conditions are a booster, not a switch',unit:'Card',
 draw(S){let s='';P.forEach(p=>{const on=DONE(S,p[2]);s+=BX(p[0],p[1],302,88,on?'#f6eedd':'#fff',on?'#a8854a':'#c9cfd9',1.5,12)+TB(p[0]+151,p[1]+34,p[3],on?'#a8854a':'#9aa3ad',13)+TB(p[0]+151,p[1]+60,on?p[4]:'?',on?'#2f3542':'#9aa3ad',11.5,on?700:400)});return s},
 rounds:R,end:['Contact works across many groups, and best when the','conditions work together (Pettigrew & Tropp, 2006).'],
 endOut:`<b>🏁 The evidence:</b> the conditions boost the effect of contact; and readings name them differently, so learn the ideas, not only the labels.`,extras:[]});
})();

/* ---------- r2 step 3 · equal status and cooperation ---------- */
(function(){
const R=[
 {k:'a',ic:'🧑‍🦽',c:['At every PE station, Adam is the one who is pushed to the next','station by a classmate. (our example)'],q:'What does this do?',o:[['Undermines equal','status'],['Builds equal','status'],['Has nothing to','do with it']],set:{eq:-1},say:`An inferior role: according to Allport, existing stereotypes are likely to be reinforced.`},
 {k:'b',ic:'🧢',c:['Every student, Adam included, takes a turn as team captain.','(our example)'],q:'What does this do?',o:[['Builds equal','status'],['Undermines equal','status'],['Has nothing to','do with it']],set:{eq:1},say:`No group or person has an inferior role: the teacher protects equal status.`},
 {k:'c',ic:'🏁',c:['Teams race each other; the losing team tidies up the gym.','(our example)'],q:'What does this do?',o:[['Undermines','cooperation'],['Builds','cooperation'],['Has nothing to','do with it']],set:{co:-1},say:`Competition between groups can lead to stereotyping, hostility and undervaluing accomplishments (Schofield, 1995).`},
 {k:'d',ic:'🎯',c:['Mixed groups must all reach one shared score together at each','station. (our example)'],q:'What does this do?',o:[['Builds','cooperation'],['Undermines','cooperation'],['Has nothing to','do with it']],set:{co:1},say:`Group goals at activity stations, as in the Paralympic School Day (Panagiotou et al., 2008; McKay et al., 2015).`},
 {k:'e',ic:'🏫',c:['Murata et al. (2000) studied equal status contact in a high','school physical education class.'],q:'What did they find?',o:[['Long-term positive','effects on attitudes'],['No effects at all'],['Only short-lived','effects']],say:`Long-term positive effects; interviews showed three themes: initial scepticism, direct interaction, appreciable differences.`},
 {k:'f',ic:'💬',c:['Allport: contact must reach below the surface.'],q:'Which contact is likely to change attitudes?',o:[['Contact that leads people','to do things together'],['Contact where people','watch each other'],['Contact with a','prize at stake']],say:`Contact must reach below the surface: doing things together is what is likely to change attitudes (Allport, 1954, p. 276, cited on p. 23).`}];
SEQ('mk3Scene','mk3Out',{title:'Equal status and cooperation',hook:'Hook: meet as equals, do things together',unit:'Moment',
 draw(S){let s='';const g=(x,t,ic,v,tipL,tipR)=>{let a=BX(x,54,302,190,'#fff','#e8e1d3',1.2,14)+TB(x+151,78,ic+' '+t,'#34466b',13);const ang=(v||0)*14;
   a+=`<g transform="translate(${x+151},170) rotate(${ang})"><line x1="-110" y1="0" x2="110" y2="0" stroke="#34466b" stroke-width="4" stroke-linecap="round"/><circle cx="-110" cy="0" r="12" fill="#c0392b"/><circle cx="110" cy="0" r="12" fill="#2f8a57"/></g><path d="M${x+141} 196 L${x+151} 172 L${x+161} 196 Z" fill="#c9a96e"/>`;
   a+=TX(x+30,226,tipL,'font-size="10.5" fill="#c0392b"')+TX(x+272,226,tipR,`text-anchor="end" font-size="10.5" fill="#2f8a57"`);return a};
  const ev=(S.got.a?-1:0)+(S.got.b?1:0),cv=(S.got.c?-1:0)+(S.got.d?1:0);
  s+=g(14,'Equal status','⚖️',ev,'inferior role','turns as captain')+g(324,'Cooperation','🤝',cv,'team vs team','shared goal');
  s+=TB(165,110,DONE(S,'e')?'Murata et al. (2000): long-term gains':'',"#2f8a57",11)+TB(475,110,DONE(S,'f')?'"do things together"':'',"#2f8a57",11);
  return s},
 rounds:R,end:['No inferior roles, and shared goals instead of','competition between groups.'],
 endOut:`<b>🏁 Conditions one and two:</b> equal status is the main condition; cooperation means reaching a goal together. Both decide how a teacher sets up the lesson.`,extras:[]});
})();

/* ---------- r2 step 4 · personal interactions and authority ---------- */
(function(){
const R=[
 {k:'a',ic:'👋',c:['Saying hello to Adam in the hallway every morning.'],pick:'typ',cue:'Tap: typical (surface) or exceptional (meaningful) contact?',say:`<b>Typical:</b> passing in the hallway and saying hello lacks connection to the person's personality and life (Allport, 1979).`},
 {k:'b',ic:'🧩',c:['Zoe and Adam spend a lesson finding three things they have','in common, and why they matter to them. (our example)'],pick:'exc',cue:'Tap: typical (surface) or exceptional (meaningful) contact?',say:`<b>Exceptional, meaningful:</b> a chance to learn about each other and know each other as individuals.`},
 {k:'c',ic:'☁️',c:['Chatting about the weather before the lesson starts.'],pick:'typ',cue:'Tap: typical (surface) or exceptional (meaningful) contact?',say:`<b>Typical:</b> casual talk before a meeting is McKay's own example of surface contact.`},
 {k:'d',ic:'🏫',c:['The head teacher joins the inclusive sports day and praises the','mixed teams in assembly. (our example)'],q:'Which condition does this serve?',o:[['Support from','authority'],['Equal status'],['Personal','interactions']],say:`<b>Support from authority</b> (including laws and customs) establishes a norm of acceptance.`},
 {k:'e',ic:'🎙️',c:['Kalymon et al. (2010) interviewed seventh-grade boys about','building relationships with peers with disabilities.'],q:'One theme: positive relationships were helped by…',o:[['Adults\' behaviour towards','students with disabilities'],['Longer breaks'],['Competitive','games']],say:`Adults' behaviour towards students with disabilities, under the theme of congruence and mutuality (p. 23).`},
 {k:'f',ic:'🧪',c:['Rillotta and Nettelbeck (2007) and McKay et al. (2015): information','plus meaningful interaction, compared with a control group.'],q:'Result?',o:[['Significantly more','positive attitudes'],['No difference'],['More negative','attitudes']],say:`Significantly greater positive attitudes towards people with disabilities than the control group.`}];
SEQ('mk4Scene','mk4Out',{title:'Personal contact and support from authority',hook:'Hook: reach the person, with the adults on board',unit:'Moment',
 draw(S){const op=openSet(S,R);let s='';
  [['typ',14,'👋 Typical contact','surface: hello, small talk','#7d8799','#f1f2f4'],['exc',214,'💬 Exceptional contact','meaningful: know the person','#2f8a57','#e2f1e6']].forEach(z=>{const on=op.has(z[0])||S.end,it=R.filter(r=>r.pick===z[0]&&DONE(S,r.k));s+=ZB(S,z[0],z[1],54,188,190,on,z[4],z[5])+TB(z[1]+94,82,z[2],z[4],12.5)+TX(z[1]+94,100,z[3],`${mid} class="t-s"`)+it.map((r,j)=>TB(z[1]+94,130+j*20,r.k==='a'?'hello in the hallway':r.k==='c'?'weather small talk':'three things in common','#2f3542',10.8,400)).join('')+'</g>'});
  const lamp=DONE(S,'d');s+=BX(414,54,212,190,'#fff','#e8e1d3',1.2,14)+TB(520,82,'🏫 Authority','#34466b',12.5)+`<circle cx="520" cy="140" r="34" fill="${lamp?'#f6d77a':'#eee'}" stroke="${lamp?'#c9a96e':'#c9cfd9'}" stroke-width="3"/>`+TB(520,146,lamp?'ON':'?',lamp?'#a8854a':'#9aa3ad',13)+TB(520,200,lamp?'norm of acceptance':'',"#a8854a",11)+TB(520,218,DONE(S,'e')?'adults model it':'',"#a8854a",11);
  return s},
 rounds:R,end:['Contact must be exceptional (meaningful), and authority','must set acceptance as the norm.'],
 endOut:`<b>🏁 Conditions three and four:</b> equal status, structured, pleasant, meaningful and collaborative contact supports attitude change (Lieberman &amp; Wilson, 2005; McKay et al., 2015).`,extras:[]});
})();

/* ---------- r2 step 5 · theory to practice ---------- */
(function(){
const R=[
 {k:'a',ic:'🧢',c:['Rotate the captain role so every student, Adam included, leads','one activity. (our example)'],pick:'eq',cue:'Tap the condition this planning choice builds',say:`<b>Equal status:</b> no group or person has an inferior role or status in class activities.`},
 {k:'b',ic:'🎯',c:['Replace team-against-team games with group goals at a variety','of activity stations. (our example)'],pick:'co',cue:'Tap the condition this planning choice builds',say:`<b>Cooperation:</b> cooperative rather than competitive activities.`},
 {k:'c',ic:'🗣️',c:['Start each unit with a pair task: find two shared interests.','(our example)'],pick:'pe',cue:'Tap the condition this planning choice builds',say:`<b>Personal interactions:</b> time and space to really get to know one another, including shared interests.`},
 {k:'d',ic:'📣',c:['As the teacher, set high expectations for fair, accepting behaviour','and model them yourself every lesson. (our example)'],pick:'au',cue:'Tap the condition this planning choice builds',say:`<b>Support from authority:</b> high expectations for equitable behaviour tell the class that acceptance is the norm.`},
 {k:'e',ic:'🧩',c:['A jigsaw task: each student holds one piece of the information','the group needs to finish.'],q:'Which conditions are built into the method?',o:[['Equal status and','common goals'],['Only authority','support'],['Only personal','interaction']],say:`The jigsaw technique requires students to work together under equal status conditions with predefined cooperative goals (Aronson &amp; Thibodeau, 1992).`},
 {k:'f',ic:'🏫',c:['Equity pedagogy (Banks &amp; Banks, 1995) supports the needs of all','students.'],q:'Where is it reflected?',o:[['School policies, school','culture and each classroom'],['Only in PE','lessons'],['Only in special','schools']],say:`In overall school policies and expectations, in the culture of the school, and within each classroom (p. 23).`}];
const T=[{k:'eq',x:14,ic:'⚖️',nm:['Equal status','captain rota'],q:['Equal status']},{k:'co',x:168,ic:'🎯',nm:['Cooperation','shared station goals'],q:['Cooperation']},{k:'pe',x:322,ic:'🗣️',nm:['Personal','shared interests'],q:['Personal']},{k:'au',x:476,ic:'📣',nm:['Authority','a clear class norm'],q:['Authority']}];
SEQ('mk5Scene','mk5Out',{title:'Your PE lesson plan: one move per condition',hook:'Hook: plan the conditions in, do not hope for them',unit:'Choice',
 draw(S){const op=openSet(S,R);let s=TB(320,62,'📋 Lesson plan (our example)','#34466b',12);
  T.forEach(t=>{s+=TILE(S,op.has(t.k),Object.assign({y:72,w:150,h:96,f:'#e2f1e6',c:'#2f8a57'},t),{ty:60,icy:30,fs:11,lh:14})});
  s+=BX(14,182,612,62,DONE(S,'e')?'#f6eedd':'#fff',DONE(S,'e')?'#a8854a':'#c9cfd9',1.4,12)+TB(320,208,DONE(S,'e')?'🧩 Jigsaw: equal status and common goals built in':'🧩 Classroom method: ?',DONE(S,'e')?'#a8854a':'#9aa3ad',12)+TB(320,228,DONE(S,'f')?'Equity pedagogy: policies, culture, every classroom':'',"#2f3542",11,400);
  return s},
 rounds:R,end:['Equal status, cooperation, personal time and a clear','norm: one planned move for each.'],
 endOut:`<b>🏁 Theory to practice:</b> the school sanctions it, the classroom uses multi-ability, cooperative methods such as jigsaw, and the PE teacher plans one move per condition.`,extras:[]});
})();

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
