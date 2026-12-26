/* ================= THEME 6 · READING 1 · INCLUSION FOR CHILDREN WITH SEN (Lambert & Frederickson) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PICK=S=>S.r&&S.r.pick&&!S.ans&&!S.end;
/* a zone box: dashed navy while a pick is open, coloured once its content is found */
const ZB=(S,k,x,y,w,h,on,c,f,r=12)=>`<g ${S.z(k)}>`+BX(x,y,w,h,on?f:'#fff',on?c:(PICK(S)?'#34466b':'#c9cfd9'),on?2:1.5,r,(!on&&PICK(S))?'stroke-dasharray="6 4"':'');
const TX=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`;
const TB=(x,y,t,c='#2f3542',sz=11.5,w=700)=>`<text x="${x}" y="${y}" ${mid} font-weight="${w}" font-size="${sz}" fill="${c}">${t}</text>`;

/* ---------- step 1 · what inclusion is ---------- */
(function(){
const R=[
 {k:'a',ic:'🏫',lab:'Zoe: school for deaf children',c:['Zoe is deaf and travels each day to a special school for deaf','children, away from the children in her street. (our example)'],pick:'seg',cue:'Tap the box: separate, integration or inclusion?',say:`<b>Separate (segregated) schooling:</b> Zoe is taught away from her typically developing peers, at the most separate end of the continuum.`},
 {k:'b',ic:'🧑‍🦽',lab:'Adam: helper, same lessons',c:['Adam joins a regular class. Nothing about the lessons changes,','but a helper sits beside him so he can keep up. (our example)'],pick:'int',cue:'Tap the box: separate, integration or inclusion?',say:`<b>Integration:</b> Adam is supported to "fit in" with mainstream education as it already is. Only the child side changes (p. 69).`},
 {k:'c',ic:'🛠️',lab:'School redesigns lessons',c:['The school changes its lessons, materials and groupings so that','every pupil, Adam included, can take part. (our example)'],pick:'inc',cue:'Tap the box: separate, integration or inclusion?',say:`<b>Inclusion:</b> the school adapts to meet the needs of all pupils. The test question is always "who changes?".`},
 {k:'d',ic:'🧩',c:['A pupil is in an ordinary class, but is taken out to another room','for some lessons and has a helper in class for others.'],q:'Where does this sit on Norwich\'s continuum (Figure 4.1)?',o:[['Near the included end,','but not fully included'],['At the most','separate end'],['Fully included']],say:`It matches "full time ordinary class with some withdrawal and some in-class support": close to, but not at, the most included end. Many "included" pupils get a mix like this (Lindsay, 2007).`},
 {k:'e',ic:'💬',c:['Thomazet (2009) describes what changes when a school moves','from integration to inclusion.'],q:'Under inclusion, whose special needs are they?',o:[['The school\'s'],['The child\'s'],['The parents\'']],say:`Under inclusion it is not the child who is included but the school and its teaching that are inclusive: the needs become the school's (p. 69).`}];
const B=[['seg','🏫 Separate','taught apart','#7d8799','#f1f2f4'],['int','🧍 Integration','the child adapts','#a8854a','#f6eedd'],['inc','🏫✨ Inclusion','the school adapts','#2f8a57','#e2f1e6']];
SEQ('incScene','incOut',{title:'Who changes: the child or the school?',hook:'Hook: inclusion is a property of the school',unit:'Case',
 draw(S){let s='';
  B.forEach((b,i)=>{const x=14+i*208,it=R.filter(r=>r.pick===b[0]&&DONE(S,r.k));s+=ZB(S,b[0],x,54,196,118,it.length>0,b[3],b[4])+TB(x+98,76,b[1],b[3],12.5)+TX(x+98,92,b[2],`${mid} class="t-s"`)+it.map((r,j)=>TB(x+98,118+j*18,r.lab,'#2f3542',10.8,400)).join('')+'</g>'});
  const y=196;s+=TB(320,y-8,'Norwich\'s continuum of provision (Figure 4.1, p. 70)','#34466b',11);
  for(let i=0;i<8;i++){const x=40+i*72;s+=BX(x,y,64,16,i<4?'#e6e8ec':'#dcefe2','none',0,8)}
  s+=TX(40,y+34,'◀ most separate: full time residential provision','font-size="10.5" fill="#6b7280"')+TX(608,y+34,'most included: ordinary class ▶',`text-anchor="end" font-size="10.5" fill="#6b7280"`);
  if(DONE(S,'d'))s+=`<circle cx="${40+5*72+32}" cy="${y+8}" r="10" fill="#c9a96e" stroke="#fff" stroke-width="2"/>`+'';
  return s},
 rounds:R,end:['Inclusion: the school adapts so every pupil can take part.','Integration: the child adapts to an unchanged school.'],
 endOut:`<b>🏁 The key distinction:</b> ask "who changes?". Real placements are rarely all or nothing, so place them on the continuum rather than calling them simply "included".`,extras:[]});
})();

/* ---------- step 2 · history and policy ---------- */
(function(){
const R=[
 {k:'a',ic:'🏛️',c:['1760: Thomas Braidwood opens his Academy for the Deaf.'],q:'What did this begin?',o:[['Two centuries of growth','in special schooling'],['The policy of','integration'],['The policy of','inclusion']],say:`It began more than two centuries of expansion of special schooling; by the early 1980s almost 2% of UK pupils were in special schools (p. 69).`},
 {k:'b',ic:'📘',c:['1978: the Warnock Report on provision for children with','disabilities is published.'],q:'Which policy did it lead to?',o:[['Integration'],['Inclusion'],['More special','schools']],say:`The Warnock Report led to a UK-wide policy of <b>integration</b>, made law in the 1981 Education Act.`},
 {k:'c',ic:'⚖️',c:['1981 Education Act: children with SEN are to be integrated in','mainstream schools, as long as certain conditions are met.'],q:'Which was NOT one of the conditions?',o:[['Classmates agree','to the placement'],['Parents support','the placement'],['Others\' education','is not disrupted']],say:`The four conditions: the child gets the provision needed, parents are supportive, others' education is not disrupted, and resources are used efficiently. Classmates' agreement was not one of them.`},
 {k:'d',ic:'🌍',c:['1994: representatives of 92 countries sign the Salamanca','Statement (UNESCO).'],q:'What did it call on governments to do?',o:[['Enrol all children in regular','schools unless compelling reasons'],['Close all special','schools at once'],['Test every child','for special needs']],say:`Adopt the principle of inclusive education: enrol all children in regular schools unless there are compelling reasons not to (p. 70).`},
 {k:'e',ic:'🇺🇳',c:['A school places pupils with disabilities in regular classes but','changes nothing about its organisation, curriculum or teaching.'],q:'Is this inclusion, according to the UN guidance (2016)?',o:[['No: inclusion needs','structural changes'],['Yes: they are in','regular classes'],['Only if parents','agree']],say:`The UN Committee (2016): placement in mainstream classes without structural changes to organisation, curriculum and teaching is not inclusion.`},
 {k:'f',ic:'📈',c:['After all these laws, what happened to the share of','pupils in special schools between 2005 and 2018?'],q:'Predict.',o:[['It rose, from 1.12%','to 1.38%'],['It kept falling'],['It stayed flat','at 1.3%']],say:`It fell from 1.87% (1983) to 1.30% (2001), levelled off, then rose from a low of 1.12% in 2005 to 1.38% in 2018 (Black, 2019, p. 71).`}];
const M=[['a',1760,'Braidwood','special schools grow'],['b',1978,'Warnock Report','→ integration'],['c',1981,'Education Act','4 conditions'],['d',1994,'Salamanca','92 countries'],['e',2016,'UN guidance','structural change']];
SEQ('hisScene','hisOut',{title:'From special schools to inclusion policy',hook:'Hook: the law changed faster than the schools',unit:'Milestone',
 draw(S){let s=`<line x1="40" y1="84" x2="600" y2="84" stroke="#c9cfd9" stroke-width="4" stroke-linecap="round"/>`;
  M.forEach((m,i)=>{const x=72+i*124,on=DONE(S,m[0]),cur=S.r&&S.r.k===m[0]&&!S.end;
   s+=`<circle cx="${x}" cy="84" r="${cur?10:8}" fill="${on?'#2f8a57':cur?'#c9a96e':'#fff'}" stroke="${on?'#2f8a57':'#34466b'}" stroke-width="2"/>`+TB(x,68,m[1],'#34466b',12);
   s+=on?TB(x,108,m[2],'#2f3542',11)+TX(x,123,m[3],`${mid} class="t-s"`):TX(x,108,'?',`${mid} font-size="12" fill="#9aa3ad"`)});
  const gx=86,gw=500,gy=160,gh=70,yr=y=>gx+gw*(y-1983)/35,pc=v=>gy+gh-gh*(v-1.0)/1.0;
  s+=BX(14,132,612,116,'#fff','#e8e1d3',1.2,12)+TX(26,150,'% of pupils in special schools, points reported in the chapter','font-size="10.5" font-weight="700" fill="#34466b"');
  [1.0,1.5,2.0].forEach(v=>s+=`<line x1="${gx}" y1="${pc(v)}" x2="${gx+gw}" y2="${pc(v)}" stroke="#eee7da"/>`+TX(gx-6,pc(v)+4,v.toFixed(1)+'%',`text-anchor="end" font-size="10" fill="#6b7280"`));
  [1983,2001,2005,2018].forEach(y=>s+=TX(yr(y),gy+gh+13,y,`${mid} font-size="10" fill="#6b7280"`));
  if(DONE(S,'f')){const P=[[1983,1.87],[2001,1.30],[2005,1.12],[2018,1.38]];
   s+=BX(yr(2001),pc(1.3),yr(2008)-yr(2001),pc(1.2)-pc(1.3),'#f6eedd','none',0,2)+`<polyline points="${P.map(p=>yr(p[0])+','+pc(p[1])).join(' ')}" fill="none" stroke="#34466b" stroke-width="2.2"/>`+P.map(p=>`<circle cx="${yr(p[0])}" cy="${pc(p[1])}" r="4" fill="#34466b"/>`+TX(yr(p[0])+(p[0]===2018?-4:6),pc(p[1])-6,p[1].toFixed(2)+'%',`${p[0]===2018?'text-anchor="end"':''} font-size="10.5" font-weight="700" fill="#2f3542"`)).join('')+TX(yr(2004.5),pc(1.3)-4,'plateau','font-size="9.5" fill="#a8854a"')}
  else s+=TB(330,pc(1.5)+4,'? predict the trend in the last card','#9aa3ad',11,400);
  return s},
 rounds:R,end:['Inclusion became law, yet special school places fell,','levelled off, and rose again after 2005.'],
 endOut:`<b>🏁 Policy versus practice:</b> inclusion is the legal default, but schools changed less than the laws, and since 2011 policy has also protected special schools. That is why the debate is still alive.`,extras:[]});
})();

/* ---------- step 3 · rights versus evidence ---------- */
(function(){
const R=[
 {k:'a',ic:'👩‍🏫',c:['Jacob\'s teachers worry about his academic progress and about','his language and communication.'],q:'What kind of outcome are they focusing on?',o:[['Actual or possible','outcomes'],['Aspirational','outcomes'],['Classmates\'','rights']],say:`The teachers focus on <b>actual or possible outcomes</b>: academic progress, language and communication (p. 72).`},
 {k:'b',ic:'👪',c:['Jacob\'s parents want him to be part of his family and local','community, and to stay at his school with his brother.'],q:'What kind of outcome are they focusing on?',o:[['Aspirational','outcomes'],['Actual or possible','outcomes'],['Efficient use','of resources']],say:`The parents focus on <b>aspirational outcomes</b>, such as belonging to his family and community (p. 72).`},
 {k:'c',ic:'⚖️',c:['A parent wants a mainstream school; an assessment says only a','special school can give the child a good education (Farrell, 2000).'],q:'What kind of problem is this?',o:[['Two sets of rights','in conflict'],['A method problem','in research'],['A lack of','resources']],say:`Farrell's dilemma: the parent's right to choose versus the child's right to a good education, and classmates have a right to a good education too.`},
 {k:'d',ic:'🔬',c:['A study compares "included" pupils with special school pupils, but','the special school group also has more additional problems.'],pick:'match',cue:'Tap the method problem this study has',say:`<b>Poor matching:</b> the groups differ before the placement starts, so a difference in outcomes may not be caused by the placement.`},
 {k:'e',ic:'🔬',c:['In a study of "inclusive" schools, half of the schools withdraw','pupils with SEN from class for most of the day.'],pick:'iv',cue:'Tap the method problem this study has',say:`<b>Unclear independent variable:</b> what counts as "inclusion" varies, and some of it is really integration.`},
 {k:'f',ic:'🔬',c:['Mainstream pupils are tested on reading and maths; special school','pupils spent the year on self-help and social skills.'],pick:'obj',cue:'Tap the method problem this study has',say:`<b>Different objectives:</b> mainstream settings stress academic subjects, special settings self-help and social education.`},
 {k:'g',ic:'🔬',c:['The special school teachers in a study had more specialist','training and much smaller classes.'],pick:'res',cue:'Tap the method problem this study has',say:`<b>Different resources:</b> teachers' qualifications and experience, and resources, differ between settings (p. 74).`}];
const T=[{k:'iv',x:14,ic:'🎚️',nm:['Unclear','independent variable'],q:['Unclear','independent variable']},{k:'match',x:168,ic:'⚖️',nm:['Poor matching','of groups'],q:['Poor matching','of groups']},{k:'obj',x:322,ic:'🎯',nm:['Different','objectives'],q:['Different','objectives']},{k:'res',x:476,ic:'💰',nm:['Different','resources'],q:['Different','resources']}];
SEQ('debScene','debOut',{title:'Rights or evidence? And why evidence is hard',hook:'Hook: everyone argues past each other',unit:'Card',
 draw(S){let s=BX(14,52,612,92,'#f6eedd','#c9a96e',1.4,12)+TX(28,72,'👦 Jacob, 9, Down\'s syndrome, local primary school (Activity Box 4.1)','font-size="11.5" font-weight="700" fill="#a8854a"');
  const cell=(x,lab,k,txt)=>BX(x,80,186,54,DONE(S,k)?'#fff':'#fbf8f1',DONE(S,k)?'#2f8a57':'#e3dccd',1.3,10)+TB(x+93,98,lab,'#34466b',11)+(DONE(S,k)?TB(x+93,118,txt,'#2f8a57',11):TB(x+93,118,'?','#9aa3ad',12,400));
  s+=cell(28,'Teachers focus on…','a','actual outcomes')+cell(226,'Parents focus on…','b','aspirational outcomes')+cell(424,'Farrell\'s dilemma','c','rights in conflict');
  s+=TB(320,166,'Four method problems in efficacy research (p. 74)','#34466b',11);
  const op=openSet(S,R);T.forEach(t=>{s+=TILE(S,op.has(t.k),Object.assign({y:174,w:150,h:72,f:'#e3ecf7',c:'#34466b'},t),{ty:54,icy:24,fs:10.8,lh:13})});
  return s},
 rounds:R,end:['Rights can conflict, and efficacy research suffers from','four method problems: no simple answer either way.'],
 endOut:`<b>🏁 Two ways to argue:</b> "it works" (efficacy) and "it is right" (rights). Both have problems, so read every study comparing placements with the four method doubts in mind.`,extras:[]});
})();

/* ---------- step 4 · outcomes for children with SEN (Table 4.1) ---------- */
(function(){
const R=[
 {k:'a',ic:'📊',c:['Three meta-analyses compared inclusive placements with special','placements and expressed the results as effect sizes.'],q:'Before the data: what would a positive effect size mean here?',o:[['Inclusive placement','did better'],['Special placement','did better'],['No difference','at all']],say:`In Table 4.1 a positive effect size means the result favoured inclusive placement (p. 74).`},
 {k:'b',ic:'📚',c:['Look at the three meta-analyses in the picture.'],pick:'wb',cue:'Tap the meta-analysis you think found the LARGEST academic effect',say:`<b>Wang and Baker (1985–6): 0.44</b>, the largest academic effect. The others found 0.15 and 0.08, so the academic effect varies a lot.`},
 {k:'c',ic:'🤝',c:['Look at the social outcomes in the picture.'],pick:'b94',cue:'Tap the meta-analysis you think found the LARGEST social effect',say:`<b>Baker (1994): 0.28</b>. The other two both found 0.11. All positive: a small-to-moderate benefit.`},
 {k:'d',ic:'⚖️',c:['Carlberg and Kavale pooled 50 studies; Wang and Baker only 11.'],q:'Why express every result as an effect size?',o:[['It measures strength fairly','independently of sample size'],['It shows which','study is right'],['It solves the','matching problem']],say:`An effect size gives the strength of a finding in a way that is relatively independent of sample size, so studies of different sizes can be combined.`},
 {k:'e',ic:'📝',c:['Madden and Slavin (1983), an early narrative review, found an','advantage of integrated placements.'],q:'But only if…?',o:[['a suitable individualised','programme was offered'],['the class was','small'],['the parents','agreed']],say:`Some academic and social advantage, but only if a suitable individualised or differentiated programme was offered (p. 74).`},
 {k:'f',ic:'🧭',c:['Lindsay et al. (2020) confirm marginally positive findings but','stress the research\'s significant limitations.'],q:'With no clear findings, what is the main case for inclusion?',o:[['Children\'s rights'],['Higher test','scores'],['Lower costs']],say:`In the absence of clear findings, the main case for inclusive education is currently based on children's rights (p. 75).`}];
const C=[['ck','Carlberg & Kavale','1980 · 50 studies',0.15,0.11],['wb','Wang & Baker','1985–6 · 11 studies',0.44,0.11],['b94','Baker','1994 · 13 studies',0.08,0.28]];
SEQ('effScene','effOut',{title:'Table 4.1: three meta-analyses',hook:'Hook: small, positive, and unstable',unit:'Card',
 draw(S){const base=196,sc=220;let s=TX(30,62,'■ academic effect size','font-size="11" font-weight="700" fill="#34466b"')+TX(190,62,'■ social effect size','font-size="11" font-weight="700" fill="#2f8a57"');
  
  C.forEach((c,i)=>{const x=40+i*200,on=DONE(S,'b')||DONE(S,'c');
   s+=ZB(S,c[0],x,70,170,174,false,'#34466b','#fff');
   const bar=(bx,v,col,show)=>show?BX(bx,base-v*sc,46,v*sc,col,'none',0,4)+TB(bx+23,base-v*sc-5,v.toFixed(2),'#2f3542',11.5):BX(bx,base-12,46,12,'#f3f1ec','none',0,4)+TB(bx+23,base-18,'?','#9aa3ad',11,400);
   s+=bar(x+30,c[3],'#34466b',DONE(S,'b'))+bar(x+94,c[4],'#2f8a57',DONE(S,'c'))+TB(x+85,base+20,c[1],'#34466b',11.5)+TX(x+85,base+35,c[2],`${mid} class="t-s"`)+'</g>'});
  return s},
 rounds:R,end:['All three effects positive but small to moderate;','the main case for inclusion rests on children\'s rights.'],
 endOut:`<b>🏁 The bottom line:</b> reviews of different kinds generally find a marginal advantage of inclusion for children with SEN. Because the evidence is not clear-cut, the policy rests mainly on rights.`,extras:[]});
})();

/* ---------- step 5 · social and emotional outcomes ---------- */
(function(){
const R=[
 {k:'a',ic:'👫',c:['Koster et al. (2010) compared students with and without SEN in','mainstream classes on four aspects of social participation.'],q:'Predict: how many friends do students with SEN have?',o:[['Significantly','fewer'],['About the','same'],['More']],say:`Significantly <b>fewer friends</b>, and also fewer interactions with classmates and less acceptance (p. 76).`},
 {k:'b',ic:'👩‍🏫',c:['And how often do students with SEN interact with the teacher,','compared with classmates without SEN?'],q:'Predict.',o:[['More often'],['Less often'],['Equally often']],say:`<b>More</b> interactions with the teacher: teacher contact may partly replace peer contact (our reading).`},
 {k:'c',ic:'🪞',c:['How do students with SEN rate their own social life (social','self-perception) compared with classmates?'],q:'Predict.',o:[['No significant','difference'],['Much lower'],['Much higher']],say:`Their social self-perception was <b>not significantly different</b>, and there were no differences between disability categories.`},
 {k:'d',ic:'🧒',c:['Zoe has a learning difficulty. In a special class she is one of','the stronger readers; in a mainstream class one of the weakest.'],q:'Where is her self-concept likely to be higher?',o:[['In the special','class'],['In the mainstream','class'],['No difference']],say:`Social comparison: self-concept was usually higher in a special class than in a mainstream class with higher-achieving peers (p. 76).`},
 {k:'e',ic:'⚽',c:['Tripp et al. (1995) measured attitudes towards children with','physical difficulties during PE lessons.'],q:'Where were attitudes more favourable?',o:[['In non-inclusive','classes'],['In inclusive','classes'],['No difference']],say:`More favourable in <b>non-inclusive</b> classes: in these PE lessons contact seemed to have a negative impact, in apparent contradiction to contact theory.`},
 {k:'f',ic:'📊',c:['Nowicki and Sandieson (2002) pooled studies from 1990 to 2000.'],q:'What effect did inclusive classrooms have on attitudes?',o:[['A medium-sized','positive effect'],['No effect'],['A large','negative effect']],say:`A <b>medium-sized</b> effect in favour of positive attitudes, though children without disabilities were still preferred overall.`}];
const K=[['a','👫','Friends','fewer ↓','#c0392b','#fbecea'],['a','💬','Peer interactions','fewer ↓','#c0392b','#fbecea'],['b','👩‍🏫','Teacher interactions','more ↑','#a8854a','#f6eedd'],['c','🪞','Social self-perception','no difference =','#2f8a57','#e2f1e6']];
SEQ('socScene','socOut',{title:'In the class, but part of the group?',hook:'Hook: same room is not the same as same group',unit:'Finding',
 draw(S){let s=TB(320,62,'Koster et al. (2010): students with SEN compared with classmates','#34466b',11);
  K.forEach((k,i)=>{const x=14+i*155,on=DONE(S,k[0]);s+=BX(x,70,148,78,on?k[5]:'#fff',on?k[4]:'#c9cfd9',1.5,12)+TB(x+74,94,k[1],'#2f3542',18,400)+TB(x+74,114,k[2],'#34466b',11)+(on?TB(x+74,134,k[3],k[4],12):TB(x+74,134,'?','#9aa3ad',12,400))});
  const pan=(x,t,k1,l1,k2,l2)=>BX(x,160,302,86,'#fff','#e8e1d3',1.2,12)+TB(x+151,178,t,'#34466b',11.5)+TX(x+14,200,(DONE(S,k1)?'✓ ':'· ')+(DONE(S,k1)?l1:'…'),`font-size="11" fill="${DONE(S,k1)?'#2f3542':'#9aa3ad'}"`)+TX(x+14,222,(DONE(S,k2)?'✓ ':'· ')+(DONE(S,k2)?l2:'…'),`font-size="11" fill="${DONE(S,k2)?'#2f3542':'#9aa3ad'}"`);
  s+=pan(14,'🪞 Self-concept depends on comparison','c','own social life rated like classmates\'','d','higher in a special class than mainstream')+pan(324,'🧠 Classmates\' attitudes','f','inclusive classes: medium positive effect','e','but in PE: better in non-inclusive classes');
  return s},
 rounds:R,end:['Fewer friends and less acceptance, yet no lower social','self-perception; contact helps attitudes, but not always.'],
 endOut:`<b>🏁 The social gap:</b> children with SEN are in the room but less part of the group. Self-concept depends on the comparison group, and contact can help or harm: the conditions decide (step 8).`,extras:[]});
})();

/* ---------- step 6 · classmates and teachers ---------- */
(function(){
const R=[
 {k:'a',ic:'📚',c:['Kalambouka et al. (2005) reviewed 26 studies on what inclusion','does for classmates without SEN.'],q:'What share of the reported outcomes was neutral?',o:[['53%'],['15%'],['23%']],say:`<b>53% neutral</b>, the largest share: in most outcomes inclusion made no difference for classmates.`},
 {k:'b',ic:'📉',c:['And what share of the outcomes for classmates was negative?'],q:'Predict.',o:[['15%'],['53%'],['None']],say:`Only <b>15% negative</b>; 23% positive and 10% mixed. Outcomes were more positive on academic than on social measures.`},
 {k:'c',ic:'🧮',c:['Szumski et al. (2017) ran a meta-analysis of 47 studies on','classmates without SEN.'],q:'What effect on their academic achievement?',o:[['A weak positive','effect'],['A strong negative','effect'],['A large positive','effect']],say:`A <b>weak positive</b> effect. In the Netherlands, Ruijs (2017) found no impact at all, perhaps thanks to high funding (a hypothesis).`},
 {k:'d',ic:'🧑‍🏫',c:['De Boer et al. (2011) reviewed 26 studies of primary school','teachers\' attitudes to inclusion.'],q:'What did most teachers report?',o:[['Neutral or negative','attitudes'],['Clearly positive','attitudes'],['No view at all']],say:`The majority held <b>neutral or negative</b> attitudes, and no study reported clearly positive results; teachers felt they lacked competence and confidence.`},
 {k:'e',ic:'🧩',c:['Which pupils were teachers in De Boer et al.\'s review most','positive about including?'],q:'Choose.',o:[['Pupils with physical or','sensory difficulties'],['Pupils with learning or','behavioural difficulties'],['All pupils','equally']],say:`Most positive about <b>physical and sensory</b> difficulties, most negative about learning and behavioural difficulties.`},
 {k:'f',ic:'🤝',c:['Adam\'s teacher has a tense, negative relationship with him.','(our example of Robertson et al., 2003)'],q:'Predict Adam\'s acceptance by classmates.',o:[['Lower'],['Higher'],['Unaffected']],say:`The more negative a teacher's relationship with a child with SEN, the less likely the child is to be socially accepted by peers.`}];
const KB=[['Positive',23,'#2f8a57','b'],['Neutral',53,'#7d8799','a'],['Mixed',10,'#a8854a','b'],['Negative',15,'#c0392b','b']];
SEQ('clsScene','clsOut',{title:'The other pupils, and the teacher',hook:'Hook: classmates watch the teacher',unit:'Card',
 draw(S){let s=BX(14,52,330,196,'#fff','#e8e1d3',1.2,12)+TB(179,72,'👥 Classmates without SEN (Kalambouka et al.)','#34466b',11);
  KB.forEach((b,i)=>{const y=88+i*30,on=DONE(S,b[3]);s+=TX(28,y+14,b[0],'font-size="11" fill="#2f3542"')+BX(100,y+2,200,16,'#f3f1ec','none',0,8)+(on?BX(100,y+2,200*b[1]/60,16,b[2],'none',0,8)+TX(106+200*b[1]/60,y+15,b[1]+'%','font-size="11" font-weight="700" fill="#2f3542"'):TX(306,y+15,'?','font-size="11" fill="#9aa3ad"'))});
  s+=TB(179,228,DONE(S,'c')?'47 studies: weak positive effect on achievement':'Szumski et al. (2017): ?',DONE(S,'c')?'#2f8a57':'#9aa3ad',10.8,DONE(S,'c')?700:400);
  s+=BX(356,52,270,196,'#fff','#e8e1d3',1.2,12)+TB(491,72,'🧑‍🏫 Teachers','#34466b',11.5);
  [['d','Most: neutral or negative'],['e','Most positive: physical, sensory'],['f','Their relationship shapes peers']].forEach((t,i)=>{const y=86+i*52,on=DONE(S,t[0]);s+=BX(370,y,242,42,on?'#e3ecf7':'#fbf8f1',on?'#34466b':'#e3dccd',1.3,10)+TB(491,y+26,on?t[1]:'?',on?'#34466b':'#9aa3ad',11,on?700:400)});
  return s},
 rounds:R,end:['Classmates: neutral to positive effects.','Teachers: mostly neutral or negative, and they shape peers.'],
 endOut:`<b>🏁 The class around the child:</b> inclusion does not hold classmates back on average, but teachers often feel unprepared, and the teacher's relationship with a child with SEN carries over to how peers accept that child.`,extras:[]});
})();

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
(function(){
const R=[
 {k:'a',ic:'📝',c:['Adam fails a test because he did not bother to study.','(our example, after the chapter\'s exam case)'],q:'How are others likely to feel?',o:[['Anger'],['Sympathy'],['Nothing']],say:`He is seen as <b>responsible</b>, so the likely reaction is anger (Weiner, 1985).`},
 {k:'b',ic:'🤒',c:['Zoe fails the same test because she was ill.'],q:'How are others likely to feel?',o:[['Sympathy'],['Anger'],['Nothing']],say:`She is <b>not held responsible</b>, so the likely reaction is sympathy.`},
 {k:'c',ic:'🎥',c:['Van Bourgondien (1987): children watched a video of a peer behaving','well or badly; half were told the peer was in a special class.'],q:'What shaped their attitudes?',o:[['The peer\'s','behaviour'],['The label'],['Neither']],say:`The <b>behaviour</b>, not the label, significantly affected attitudes. Law et al. (2007) found the same for ADHD labels.`},
 {k:'d',ic:'🏷️',c:['Bak and Siperstein (1986): a child on video is labelled or not, and','shown as socially withdrawn or as aggressive.'],q:'When did the label protect the child?',o:[['When withdrawn'],['When aggressive'],['Both equally']],say:`The label made attitudes less negative when the child was <b>withdrawn</b>; when aggressive, it had only a weak effect.`},
 {k:'e',ic:'❓',c:['Sigelman and Begley (1987): young children heard about peers with','four problems and got no information about the cause.'],q:'Whom did they NOT hold responsible?',o:[['The child in','a wheelchair'],['The aggressive','child'],['The obese','child']],say:`Without causal information, they held all but the child in the wheelchair responsible; with information, blame followed controllability.`},
 {k:'f',ic:'🔗',c:['Juvonen (1991): 12-year-olds judged classmates they saw as','different. Perceived responsibility for the difference predicted…'],q:'…what, first?',o:[['Feelings: anger or','sympathy, and liking'],['Rejection, with','no step between'],['School grades']],say:`Responsibility → <b>feelings</b> (anger, sympathy) and liking → social consequences such as rejection and support (p. 83).`}];
const CH=[['📌 Seen as','different',null],['❓ Responsible','for it?','a'],['😠 / 🤝 Anger','or sympathy','b'],['🚪 / 🫶 Rejection','or support','f']];
SEQ('attScene','attOut',{title:'Labels, blame and peers\' reactions',hook:'Hook: peers ask "whose fault is it?"',unit:'Situation',
 draw(S){let s=TB(320,62,'Juvonen\'s chain (1991)','#34466b',11.5);
  CH.forEach((c,i)=>{const x=14+i*156,on=!c[2]||DONE(S,c[2]);s+=BX(x,70,140,62,on?'#efeaf7':'#fff',on?'#6d5a9e':'#c9cfd9',1.5,12)+TB(x+70,96,c[0],on?'#6d5a9e':'#9aa3ad',11.5)+TB(x+70,114,c[1],on?'#6d5a9e':'#9aa3ad',11.5);if(i<3)s+=TB(x+148,106,'→','#c9a96e',16)});
  const pan=(x,t,k,l)=>BX(x,148,302,98,'#fff','#e8e1d3',1.2,12)+TB(x+151,170,t,'#34466b',11.5)+(DONE(S,k)?TB(x+151,200,l[0],'#2f3542',11.5)+TB(x+151,220,l[1],'#2f3542',11.5):TB(x+151,208,'?','#9aa3ad',13,400));
  s+=pan(14,'🏷️ Label or behaviour?','c',['Behaviour drives attitudes;','labels add little'])+pan(324,'🛡️ Can a label protect?','d',['Yes for a withdrawn child,','barely for an aggressive one']);
  return s},
 rounds:R,end:['Responsible → anger; not responsible → sympathy;','behaviour matters more than labels.'],
 endOut:`<b>🏁 Attribution:</b> peers react to who they think is to blame for a difference. Adults can change that by explaining causes, rather than leaving classmates to make their own, often negative, attributions.`,extras:[]});
})();

/* ---------- step 10 · social exchange and implications ---------- */
(function(){
const R=[
 {k:'a',ic:'🧒',c:['A typically developing child who is rejected by classmates','(Newcomb et al., 1993).'],pick:'Hl',cue:'Tap the box that matches this child\'s pattern',say:`<b>High costly, low beneficial:</b> lots of aggression, little cooperation. This is the symmetrical pattern of rejection.`},
 {k:'b',ic:'🌟',c:['A typically developing child who is well accepted.'],pick:'Lh',cue:'Tap the box that matches this child\'s pattern',say:`<b>Low costly, high beneficial:</b> the mirror image of rejection.`},
 {k:'c',ic:'🧑‍🦯',c:['A child with SEN who is rejected by classmates','(Frederickson &amp; Furnham, 1998).'],pick:'Ll',cue:'Tap the box that matches this child\'s pattern',say:`<b>Low beneficial, but NOT high costly:</b> the asymmetry. For children with SEN, acceptance depends mainly on avoiding costly behaviour.`},
 {k:'d',ic:'🎁',c:['Older pupils share jointly earned rewards with a classmate with','SEN by what she needs, not by how much work she did. (our example)'],q:'Which kind of relationship is this?',o:[['Communal'],['Exchange'],['Competitive']],say:`<b>Communal</b> norms respond to needs (Clark &amp; Mills); with acquaintances older children used exchange norms (Frederickson &amp; Simmonds, 2008).`},
 {k:'e',ic:'🏫',c:['In which class is a child with SEN most likely to be accepted?','(our cases, built on Frederickson &amp; Furnham, 1998)'],q:'Choose.',o:[['A cohesive class where','many find work hard'],['A competitive class','of high achievers'],['A class where nobody','mentions differences']],say:`High <b>cohesiveness</b> and low disruption went with acceptance; rejection was lower where most children found the work difficult.`},
 {k:'f',ic:'🎒',c:['A boy with autism will join Zoe\'s class next month.','(our example)'],q:'What does the chapter suggest the school does?',o:[['Give information and','explanations, structure contact'],['Say nothing so he is','treated the same'],['Wait and see how','the class reacts']],say:`Acknowledge differences as well as commonalities: give advance information, ongoing explanations and structured, supported opportunities for contact (p. 85).`}];
const G=[['Hl',0,0,['rejected','typical child']],['Hh',1,0,['(not part of','the findings)']],['Ll',0,1,['rejected child','with SEN']],['Lh',1,1,['well-accepted','typical child']]];
SEQ('sxScene','sxOut',{title:'Costs, benefits and different rules',hook:'Hook: for children with SEN, "not costly" is enough',unit:'Child',
 draw(S){const op=openSet(S,R);let s=TB(220,62,'beneficial behaviour (e.g. cooperation)','#2f8a57',10.8)+TB(155,80,'low','#6b7280',10.5)+TB(305,80,'high','#6b7280',10.5);
  s+=`<text x="26" y="166" ${mid} font-size="10.8" font-weight="700" fill="#c0392b" transform="rotate(-90 26 166)">costly behaviour (e.g. aggression)</text>`+TB(56,132,'high','#6b7280',10.5)+TB(56,212,'low','#6b7280',10.5);
  G.forEach(g=>{const x=82+g[1]*150,y=88+g[2]*80,on=op.has(g[0])||S.end;s+=ZB(S,g[0],x,y,144,74,on,'#34466b','#e3ecf7',10)+(on?TB(x+72,y+34,g[3][0],'#34466b',11)+TB(x+72,y+50,g[3][1],'#34466b',11):TB(x+72,y+42,PICK(S)?'?':'',"#34466b",12))+'</g>'});
  s+=BX(400,52,226,196,'#fff','#e8e1d3',1.2,12)+TB(513,72,'What helps acceptance','#34466b',11.5);
  [['d','🎁 communal care, not trade'],['e','🏫 cohesive, cooperative class'],['f','🎒 explain, then structure contact']].forEach((t,i)=>{const y=84+i*54,on=DONE(S,t[0]);s+=BX(412,y,202,44,on?'#f6eedd':'#fbf8f1',on?'#a8854a':'#e3dccd',1.3,10)+TB(513,y+27,on?t[1]:'?',on?'#a8854a':'#9aa3ad',10.6,on?700:400)});
  return s},
 rounds:R,end:['Peers judge children with SEN by communal rules;','schools help by shaping the class and explaining differences.'],
 endOut:`<b>🏁 What it all means:</b> the school's social environment shapes attitudes, and acknowledging differences, with information, explanations and structured contact, works better than pretending they are not there.`,extras:[]});
})();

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
