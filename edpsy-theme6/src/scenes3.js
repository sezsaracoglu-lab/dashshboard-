/* ================= THEME 6 · READING 3 · CONTACT AND INFORMATION (Rademaker et al., 2020) ================= */
const PICKBOX=(S,R,k,x,y,w,h,title,sub,c,f,items)=>{const on=openSet(S,R).has(k)||S.end;const it=R.filter(r=>r.pick===k&&DONE(S,r.k));return ZB(S,k,x,y,w,h,on,c,f)+TB(x+w/2,y+22,title,on?c:'#34466b',11.8)+TX(x+w/2,y+38,sub,`${mid} class="t-s"`)+it.slice(0,2).map((r,j)=>TB(x+w/2,y+58+j*15,r.lab||'',"#2f3542",10.5,400)).join('')+'</g>'};

/* ---------- r3 step 1 · social participation and attitudes ---------- */
(function(){
const R=[
 {k:'a',ic:'📋',lab:'named as liked partner',c:['On a class questionnaire, many classmates name Adam as someone','they like to work with. (our example)'],pick:'acc',cue:'Tap the box this observation belongs to',say:`<b>Acceptance by classmates</b>, measured with sociometric data.`},
 {k:'b',ic:'⏱️',lab:'play counted at break',c:['Observers count how often Adam and classmates play together at','break. (our example)'],pick:'int',cue:'Tap the box this observation belongs to',say:`<b>Contacts and interactions</b>, measured by observing real behaviour.`},
 {k:'c',ic:'🤝',lab:'two mutual friends',c:['Adam and two classmates name each other as friends.','(our example)'],pick:'fri',cue:'Tap the box this observation belongs to',say:`<b>Friendships and relationships.</b>`},
 {k:'d',ic:'🪞',lab:'feels accepted',c:['Adam says he feels his classmates accept him. (our example)'],pick:'self',cue:'Tap the box this observation belongs to',say:`<b>Social self-perception:</b> the student's own perception of being accepted.`},
 {k:'e',ic:'💭',lab:'believes he can play',c:['Zoe believes children who use a wheelchair can join most games.','(our example)'],pick:'cog',cue:'Tap the box this observation belongs to',say:`<b>Cognitive attitude:</b> thoughts and beliefs.`},
 {k:'f',ic:'😟',lab:'feels nervous',c:['Zoe feels nervous when she sits next to Adam. (our example)'],pick:'aff',cue:'Tap the box this observation belongs to',say:`<b>Affective attitude:</b> feelings about the attitude object.`},
 {k:'g',ic:'🎉',lab:'would invite him',c:['Zoe says she would invite Adam to her birthday party.','(our example)'],pick:'beh',cue:'Tap the box this observation belongs to',say:`<b>Behavioural attitude:</b> a behavioural intention. In the theory of planned behaviour, thoughts and feelings predict it, and it predicts behaviour.`}];
SEQ('rdScene','rdOut',{title:'Social participation and attitudes',hook:'Hook: peers are the gatekeepers',unit:'Observation',
 draw(S){let s=TB(320,62,'🧒 Adam\'s social participation: four themes (Koster et al., 2009)','#34466b',11);
  [['acc','Acceptance','by classmates'],['int','Interactions','playing together'],['fri','Friendships','relationships'],['self','Self-perception','feels accepted']].forEach((b,i)=>s+=PICKBOX(S,R,b[0],14+i*155,70,148,84,b[1],b[2],'#2f8a57','#e2f1e6'));
  s+=TB(320,174,'🧠 Zoe\'s attitude: three components (Eagly & Chaiken, 1993)','#34466b',11);
  [['cog','Cognitive','thoughts, beliefs'],['aff','Affective','feelings'],['beh','Behavioural','intentions to act']].forEach((b,i)=>s+=PICKBOX(S,R,b[0],14+i*208,182,196,66,b[1],b[2],'#6d5a9e','#efeaf7'));
  return s},
 rounds:R,end:['Four themes of social participation (mostly behaviour);','three components of an attitude.'],
 endOut:`<b>🏁 The two outcomes:</b> social participation is what happens to the student with a disability; attitudes are what goes on in the peers. The review asks whether contact and information change both.`,extras:[]});
})();

/* ---------- r3 step 2 · the model and three questions ---------- */
(function(){
const R=[
 {k:'a',ic:'📖',c:['Does a storybook programme make classmates think more positively','about disability? (our example)'],pick:'rq1',cue:'Tap the arrow (research question) this is about',say:`<b>Research question 1:</b> contact and information → peers' attitudes.`},
 {k:'b',ic:'🧑‍🤝‍🧑',c:['Does a buddy programme increase how often classmates play with','Adam? (our example)'],pick:'rq2',cue:'Tap the arrow (research question) this is about',say:`<b>Research question 2:</b> contact and information → social participation of students with disabilities.`},
 {k:'c',ic:'🔗',c:['Does the buddy programme increase play BECAUSE it first improved','classmates\' attitudes? (our example)'],pick:'rq3',cue:'Tap the arrow (research question) this is about',say:`<b>Research question 3:</b> do peers' attitudes <b>mediate</b>, carry the effect from the programme to participation?`},
 {k:'d',ic:'👀',c:['The authors warn that contact that is only casual or superficial…'],q:'…may do what?',o:[['Reinforce stereotypes,','through confirmation bias'],['Always help','a little'],['Have no effect','at all']],say:`Without real acquaintance, people notice only signs that confirm their existing attitudes (p. 2).`},
 {k:'e',ic:'📚',c:['Allport saw information as a valuable addition to contact.'],q:'To break down stereotypes, information should be…',o:[['Credible, from different','sources, and repeated'],['Short and given','only once'],['Given by','parents only']],say:`Otherwise new information can be distorted or forgotten when it does not match existing attitudes (pp. 2–3).`},
 {k:'f',ic:'🕳️',c:['Earlier reviews confirmed contact matters for attitudes.'],q:'What had they ignored?',o:[['The social participation of','students with disabilities'],['Attitudes of','typically developing peers'],['Studies in','schools']],say:`No attention had been paid to the four themes of social participation, and no study linked contact and information to both outcomes (p. 3).`}];
SEQ('rd2Scene','rd2Out',{title:'The conceptual model (Figure 1)',hook:'Hook: three arrows, three questions',unit:'Question',
 draw(S){const op=openSet(S,R);let s=BX(14,120,150,76,'#e3ecf7','#34466b',1.6,12)+TB(89,148,'🤝 Contact','#34466b',12.5)+TB(89,170,'📚 Information','#34466b',12.5);
  s+=BX(245,52,150,58,'#efeaf7','#6d5a9e',1.6,12)+TB(320,78,'🧠 Peers\'','#6d5a9e',12)+TB(320,96,'attitudes','#6d5a9e',12);
  s+=BX(476,120,150,76,'#e2f1e6','#2f8a57',1.6,12)+TB(551,148,'🧒 Social','#2f8a57',12)+TB(551,168,'participation','#2f8a57',12);
  s+=`<line x1="164" y1="140" x2="245" y2="96" stroke="#34466b" stroke-width="2.5"/><line x1="395" y1="96" x2="476" y2="140" stroke="#6d5a9e" stroke-width="2.5" stroke-dasharray="5 4"/><line x1="164" y1="182" x2="476" y2="182" stroke="#2f8a57" stroke-width="2.5"/>`;
  const chip=(k,x,y,w,t,c,f)=>{const on=op.has(k)||S.end;return ZB(S,k,x,y,w,34,on,c,f,17)+TB(x+w/2,y+22,on?t:'RQ ?',on?c:'#34466b',11.5)+'</g>'};
  s+=chip('rq1',96,52,140,'RQ1 → attitudes','#34466b','#e3ecf7')+chip('rq3',404,52,140,'RQ3 mediation','#6d5a9e','#efeaf7')+chip('rq2',240,196,160,'RQ2 → participation','#2f8a57','#e2f1e6');
  s+=TB(320,246,[DONE(S,'d')?'casual contact can backfire':'',DONE(S,'f')?'gap: no study linked both outcomes':''].filter(Boolean).join(' · '),'#a8854a',10.8);
  return s},
 rounds:R,end:['RQ1: to attitudes. RQ2: to participation.','RQ3: the route through attitudes.'],
 endOut:`<b>🏁 The model:</b> Allport's two ingredients should improve peers' attitudes, and through them the social participation of students with disabilities. The review tests each arrow.`,extras:[]});
})();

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
(function(){
const R=[
 {k:'a',ic:'📊',c:['67 associations came from studies of immediate effects on','attitudes.'],q:'What share showed a significant improvement?',o:[['39%'],['89%'],['5%']],say:`<b>39%</b> significant improvement, 1% deterioration, 55% non-significant (p. 6).`},
 {k:'b',ic:'🏆',c:['Programmes used contact only, information only, or both.'],pick:'both',cue:'Tap the kind of programme you think gave the best attitude results',say:`<b>Both:</b> "merely positive results" with small to large effects; 89% significant in Table 4.`},
 {k:'c',ic:'🤝',c:['Programmes with contact only (5 programmes).'],q:'What did they mostly give?',o:[['Non-significant','results'],['Large positive','effects'],['Negative','results']],say:`Mainly non-significant results and no to medium effects (89% non-significant in Table 4).`},
 {k:'d',ic:'📚',c:['Programmes with information only (16 programmes).'],q:'What did they give?',o:[['Mixed: 43% positive,','53% non-significant'],['All positive'],['All non-significant']],say:`A mixed picture, with effect sizes from small adverse to large.`},
 {k:'e',ic:'⏳',c:['Six associations came from long-term follow-ups.'],q:'What did they show?',o:[['No significant','long-term results'],['Effects grew','over time'],['All large','effects']],say:`All available p-values were non-significant; effect sizes were mixed (p. 6).`},
 {k:'f',ic:'👥',c:['Eleven studies tested whether effects differed between children.'],q:'Which one did NOT change the effect (one study)?',o:[['Previous contact','experiences'],['Age'],['Disability type']],say:`Previous contact did not change the effect; age, gender, sociometric status and disability type sometimes did (Table 6).`}];
const C=[['con','🤝 Contact only','5 programmes',6,'#34466b'],['inf','📚 Information only','16 programmes',43,'#a8854a'],['both','🤝+📚 Both','5 programmes',89,'#2f8a57']];
SEQ('rd4Scene','rd4Out',{title:'Peers\' attitudes: which programmes worked?',hook:'Hook: the combination wins',unit:'Result',
 draw(S){let s=TX(26,62,'% of associations with a significant improvement (Table 4)','font-size="10.8" font-weight="700" fill="#34466b"');const base=206,sc=1.25;
  C.forEach((c,i)=>{const x=40+i*200,show=DONE(S,'b');s+=ZB(S,c[0],x,70,170,174,false,'#34466b','#fff');
   s+=show?BX(x+55,base-c[3]*sc,60,c[3]*sc,c[4],'none',0,6)+TB(x+85,base-c[3]*sc-6,c[3]+'%','#2f3542',13):BX(x+55,base-12,60,12,'#f3f1ec','none',0,4)+TB(x+85,base-18,'?','#9aa3ad',12,400);
   s+=TB(x+85,base+18,c[1],c[4],11.5)+TX(x+85,base+33,c[2],`${mid} class="t-s"`)+'</g>'});
  return s},
 rounds:R,end:['Contact alone mostly ns; information mixed;','contact + information almost only positive.'],
 endOut:`<b>🏁 Research question 1:</b> combining contact and information gives the best attitude results; long-term effects were rarely found.`,extras:[]});
})();

/* ---------- r3 step 5 · results for social participation ---------- */
(function(){
const R=[
 {k:'a',ic:'🔍',c:['48 programmes measured the four themes of social participation.'],pick:'int',cue:'Tap the theme you think was studied MOST',say:`<b>Interactions:</b> 37 programmes, against 13 for acceptance and only 3 each for friendships and social self-perception.`},
 {k:'b',ic:'📊',c:['50 associations came from group-design studies.'],q:'What share showed a significant improvement?',o:[['About half (48%)'],['Almost all (95%)'],['Almost none (5%)']],say:`48% significant improvement, 2% deterioration, 44% non-significant; effect sizes were mostly large where available.`},
 {k:'c',ic:'🏆',c:['Contact only and information only gave similar results.'],q:'What did best?',o:[['Contact and information','combined'],['Information only'],['Contact only']],say:`Again, interventions that combined contact and information achieved the best results (p. 10).`},
 {k:'d',ic:'⏳',c:['17 associations came from long-term follow-ups.'],q:'What share was non-significant?',o:[['82%'],['18%'],['50%']],say:`82% non-significant; 18% still showed a significant improvement (p. 9).`},
 {k:'e',ic:'🔗',c:['Research question 3 asked whether peers\' attitudes mediate the','effect on social participation.'],q:'How many studies tested this?',o:[['None'],['Most of them'],['Two']],say:`Surprisingly, no studies investigated the mediating role of peers' attitudes, so the question cannot be answered.`},
 {k:'f',ic:'🫂',c:['Which themes were never followed up in the long term?'],q:'Choose.',o:[['Friendships and social','self-perception'],['Acceptance and','interactions'],['Interactions only']],say:`Long-term effects on friendships and social self-perception were not investigated in any article.`}];
const B=[['acc','Acceptance',13],['int','Interactions',37],['fri','Friendships',3],['self','Self-perception',3]];
SEQ('rd5Scene','rd5Out',{title:'Social participation: what was studied, what was found',hook:'Hook: mostly interactions, rarely friendships',unit:'Result',
 draw(S){let s=TX(26,62,'Number of programmes per theme (p. 8)','font-size="10.8" font-weight="700" fill="#34466b"');const show=DONE(S,'a');
  B.forEach((b,i)=>{const y=74+i*36;s+=ZB(S,b[0],14,y,400,30,false,'#34466b','#fff',8)+TX(26,y+20,b[1],'font-size="11.5" font-weight="700" fill="#2f3542"')+(show?BX(140,y+7,7*b[2],16,'#2f8a57','none',0,6)+TX(146+7*b[2],y+20,b[2],'font-size="11.5" font-weight="700" fill="#2f3542"'):TX(150,y+20,'?','font-size="12" fill="#9aa3ad"'))+'</g>'});
  s+=BX(426,74,200,170,'#fff','#e8e1d3',1.2,12)+TB(526,96,'Findings','#34466b',12);
  [['b','group designs: 48% positive'],['c','both components best'],['d','long term: 82% ns'],['e','mediation: never tested']].forEach((t,i)=>s+=TB(526,124+i*30,DONE(S,t[0])?t[1]:'?',DONE(S,t[0])?'#2f3542':'#9aa3ad',10.8,DONE(S,t[0])?700:400));
  return s},
 rounds:R,end:['Mostly interactions improved; combined programmes did best;','effects faded; mediation was never tested.'],
 endOut:`<b>🏁 Research questions 2 and 3:</b> contact and information go with more interactions, but the deeper themes and the route through attitudes remain unknown.`,extras:[]});
})();

/* ---------- r3 step 6 · what works for attitudes ---------- */
(function(){
const L1=[['Linked to better','attitudes'],['Mixed results'],['Not linked']];
const perm=(i)=>[L1[i]].concat(L1.filter((_,j)=>j!==i));
const R=[
 {k:'a',ic:'🧸',c:['Integrated activities and play groups (our example: a weekly','mixed play hour).'],q:'What did the review find for attitudes?',o:perm(0),say:`Most positive associations between contact and attitudes came from integrated activities and play groups (pp. 14–15).`},
 {k:'b',ic:'🧮',c:['Cooperative learning in mixed groups (our example: a group','maths task).'],q:'What did the review find for attitudes?',o:perm(2),say:`Not associated with improved attitudes, which the authors call counterintuitive.`},
 {k:'c',ic:'🗣️',c:['A guided group discussion after reading a storybook about a','disability (our example).'],q:'What did the review find for attitudes?',o:perm(0),say:`Guided group discussions appeared the most important source of information; storybooks were also positive.`},
 {k:'d',ic:'📺',c:['Showing a video about a disability (our example).'],q:'What did the review find for attitudes?',o:perm(1),say:`Mixed, probably because of differences in content.`},
 {k:'e',ic:'🙋',c:['Peer assistance: a classmate is assigned to help the student with a','disability (our example).'],q:'What did the review find for attitudes?',o:perm(2),say:`Peer assistance was not associated with improved attitudes.`},
 {k:'f',ic:'🎈',c:['The authors propose an extra condition for optimal contact: fun.'],q:'Why might fun matter?',o:[['It acts as an equaliser that','shows similarities'],['It makes lessons','shorter'],['It replaces','information']],say:`Fun can serve as an equaliser that points out similarities between students, regardless of ability (Siperstein et al., 2009).`},
 {k:'g',ic:'💗',c:['Which attitude component did the studies measure least, though','feelings predict behaviour best?'],q:'Choose.',o:[['Affective'],['Cognitive'],['Behavioural']],say:`The affective component, and its mediators intergroup anxiety and empathy, were mostly ignored (pp. 15–16).`}];
const M=[['a','🧸 Integrated play','linked','#2f8a57'],['c','🗣️ Guided discussion','linked','#2f8a57'],['d','📺 Videos','mixed','#a8854a'],['b','🧮 Cooperative learning','not linked','#c0392b'],['e','🙋 Peer assistance','not linked','#c0392b']];
SEQ('rd6Scene','rd6Out',{title:'The ingredients menu',hook:'Hook: fun and talk beat tasks and helping',unit:'Ingredient',
 draw(S){let s='';M.forEach((m,i)=>{const on=DONE(S,m[0]),y=54+i*30;s+=BX(14,y,400,26,on?'#fff':'#fbf8f1',on?m[3]:'#e3dccd',1.3,8)+TX(28,y+17,m[1],'font-size="11.5" font-weight="700" fill="#2f3542"')+TX(400,y+17,on?m[2]:'?',`text-anchor="end" font-size="11.5" font-weight="700" fill="${on?m[3]:'#9aa3ad'}"`)});
  s+=BX(426,54,200,146,DONE(S,'f')?'#f6eedd':'#fff',DONE(S,'f')?'#a8854a':'#c9cfd9',1.4,12)+TB(526,82,'🎈 Proposed condition','#a8854a',11.5)+TB(526,112,DONE(S,'f')?'FUN':'?',DONE(S,'f')?'#a8854a':'#9aa3ad',22)+TB(526,140,DONE(S,'f')?'an equaliser that':'',"#2f3542",10.8,400)+TB(526,156,DONE(S,'f')?'shows similarities':'',"#2f3542",10.8,400);
  s+=TB(320,236,DONE(S,'g')?'💗 neglected: feelings (affective attitude), anxiety, empathy':'',"#6d5a9e",11);
  return s},
 rounds:R,end:['Play groups, storybooks, experiential learning and guided','discussion: yes. Cooperative learning, peer assistance: no.'],
 endOut:`<b>🏁 What works for attitudes:</b> social, fun contact plus guided information. The cooperative learning result does not fit contact theory, so the authors add fun as a condition.`,extras:[]});
})();

/* ---------- r3 step 7 · lasting change and the verdict ---------- */
(function(){
const R=[
 {k:'a',ic:'⭐',c:['Give classmates a sticker each time they play with Adam.','(our example)'],q:'Would the review back this?',o:[['No: rewards may erode','intrinsic motivation'],['Yes: rewards build','lasting friendship'],['Yes: rewards are','the best tool']],say:`Extrinsic rewards produce immediate effects but are expected to erode intrinsic motivation, and interaction may drop once they stop (p. 16).`},
 {k:'b',ic:'⏱️',c:['Judge success by counting how often classmates talk to Adam','during the programme sessions. (our example)'],q:'What is the problem?',o:[['It likely overestimates','voluntary interaction'],['It measures friendship','perfectly'],['It measures','attitudes']],say:`Data collected during sessions probably overestimate the voluntary interactions that take place outside, for example in the playground.`},
 {k:'c',ic:'📅',c:['One awareness day in October, then nothing more. (our example)'],q:'What does the review predict?',o:[['Effects likely fade; build it','into the curriculum'],['Effects will last','for years'],['It is the best','option']],say:`Long-term effects rarely held; negative experiences weigh heavier, so long-term or curricular programmes are advised.`},
 {k:'d',ic:'🧸',c:['Weekly fun, mixed play groups plus guided class discussions, all','year round. (our example)'],q:'Would the review back this?',o:[['Yes: contact plus','information, over time'],['No: play groups','never help'],['No: discussions','are harmful']],say:`Combine contact and information, make it fun and social, and keep it going over a long period.`},
 {k:'e',ic:'⚖️',c:['The authors\' verdict: can contact theory be applied in primary','inclusive education?'],q:'Which is it?',o:[['Yes for attitudes, only','partly for participation'],['Fully, for both','outcomes'],['Not at all']],say:`Validated for peers' attitudes; only partially for social participation, because the evidence covers interactions only (p. 17).`},
 {k:'f',ic:'🧭',c:['Why is the review\'s model simpler than reality, according to the','theory of planned behaviour?'],q:'Choose.',o:[['Subjective norms and perceived','control also shape behaviour'],['Attitudes do','not exist'],['Behaviour always','comes first']],say:`Subjective norms and perceived behavioural control also predict intentions and behaviour (Ajzen, 1991), so attitudes alone cannot explain participation (p. 17).`}];
SEQ('rd7Scene','rd7Out',{title:'Can contact theory be applied?',hook:'Hook: interactions are building blocks, not yet friendships',unit:'Plan',
 draw(S){let s='';[['a','⭐ rewards for playing','may backfire','#c0392b'],['b','⏱️ counting talk in sessions','overestimates','#c0392b'],['c','📅 one awareness day','fades','#c0392b'],['d','🧸 fun contact + discussion, all year','backed','#2f8a57']].forEach((p,i)=>{const on=DONE(S,p[0]),y=54+i*30;s+=BX(14,y,400,26,on?'#fff':'#fbf8f1',on?p[3]:'#e3dccd',1.3,8)+TX(28,y+17,p[1],'font-size="11.2" font-weight="700" fill="#2f3542"')+TX(400,y+17,on?p[2]:'?',`text-anchor="end" font-size="11.2" font-weight="700" fill="${on?p[3]:'#9aa3ad'}"`)});
  const v=DONE(S,'e');s+=BX(426,54,200,190,v?'#f6eedd':'#fff',v?'#a8854a':'#c9cfd9',1.4,12)+TB(526,78,'⚖️ The verdict','#a8854a',12);
  [['✅','attitudes: validated','#2f8a57'],['⚠️','participation: partly','#a8854a'],['❓','mediation: unknown','#6b7280']].forEach((r,i)=>s+=TB(526,112+i*30,v?r[0]+' '+r[1]:'?',v?r[2]:'#9aa3ad',11.2,v?700:400));
  s+=TB(526,214,DONE(S,'f')?'+ norms and control matter':'',"#34466b",10.8);
  s+=TB(214,206,'interactions = building blocks','#6b7280',11,400)+TB(214,224,'acceptance and friendship are voluntary','#6b7280',11,400);
  return s},
 rounds:R,end:['Contact theory: validated for attitudes, partly for','participation; combine contact and information, long term.'],
 endOut:`<b>🏁 The verdict:</b> pick programmes with both contact and information, make them fun and lasting, and measure what really counts: acceptance and friendship, not only interactions.`,extras:[]});
})();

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
