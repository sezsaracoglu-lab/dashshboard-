/* =====================================================================
   Section 6 · the lecture and the tutorial cases (reader, Meeting 1)
   ===================================================================== */
Object.assign(TT,{
'r-lecture-1':{fit:'The theme asks how a researcher can be sure that the one thing they changed caused the difference. Chapter 8 gave the tools; this section is about choosing and combining them.'},
'r-lecture-2':{fit:'Being sure about cause starts with a design that rules out other explanations, and with a prediction that can be checked.',
 key:'A design is good when it shuts out rival explanations. Research moves in a loop: observation, induction, deduction, testing, evaluating.',
 think:'A detective. Clues (observation) lead to a suspicion about who did it (induction). The suspicion says what else must be true, for example mud on the suspect\'s shoes (deduction). The detective checks the shoes (testing) and keeps or drops the suspicion (evaluating).',
 friend:'',hook:'',
 tip:'Ask which way the reasoning travels. From cases to a rule is induction. From a rule to what should happen in one case is deduction. A prediction you can test is derived from a theory: that is deduction.'},
'r-lecture-3':{fit:'Whichever design you choose, the goal stays the same: only the thing you changed may differ between the cells. The choice decides how sharply you can see its effect.',
 key:'More within variables: more measurements per cell and more power, but more complicated counterbalancing. Put the most important variable within.',
 think:'A cooking contest with 64 tasters and four dishes. Send 16 tasters to each dish and every dish gets 16 scores. Let every taster try all four and every dish gets 64 scores, but now you must plan who eats what first.',
 friend:'',hook:'',
 tip:'Count before you answer. Cells = levels multiplied. In the lecture example (N = 64, two variables with two levels): 16 per cell fully between, 32 mixed, 64 fully within. Versions there = orders × photo sets: 4 for mixed, 16 for fully within.'},
'r-lecture-4':{fit:'Order is something that changes together with the conditions unless you plan it. A balanced square makes sure order and neighbours cannot explain the difference.',
 key:'Balanced Latin square (Williams): each condition once in each position, and once directly before and after every other condition. Bradley builds it for even numbers.',
 think:'Seating guests at a round of dinners. A plain rota gives everyone each seat once, but Anna always sits next to Ben. A balanced rota also makes sure everyone sits next to everyone once.',
 friend:'',hook:'',
 tip:'Bradley, row 1: A, last, B, second-to-last, C... Then every letter moves one place on. Even numbers only. Odd number: two mirrored squares. Alimena: only when n + 1 is prime (for example 2, 4, 6 or 10 conditions).'},
'r-lecture-5':{fit:'Materials are a second thing that can change together with the condition. Rotating them keeps the one changed thing the only one.',
 key:'Use the same stimuli in all conditions, distributed across participants. Matching falls short because you never know all relevant characteristics.',
 think:'Testing two pans with two different steaks. If pan A always gets the better steak, you are rating steaks. Swap the steaks between the pans from one evening to the next and the pan can show what it does.',
 friend:'',hook:'',
 tip:'If a described study gives each condition its own words, stories or pictures, the weak point is a confound between stimuli and condition. The remedy is rotating the sets across versions, not matching.'},
'r-lecture-6':{fit:'Before you can judge whether a study shows cause, you have to see what was built: who was assigned, who was measured, and who did what.',
 key:'Four checks: what is manipulated and measured, between or within, which subtype, and whether the groups were made or found.',
 think:'A doctor reading a patient file. First the complaint (what was changed and measured), then the main branch (between or within), then the exact diagnosis (subtype), and always one rule-out: is this even an experiment?',
 friend:'',hook:'',
 tip:'Do the fourth check on every scenario: if the groups come from a measured personal characteristic, it is natural groups and not an experiment, whatever the question calls the variable.'},
'r-lecture-7':{fit:'This step gathers what the lecture adds to the theme: choosing a design and keeping order and materials from becoming rival explanations.'}
});
Object.assign(GLOSS,{
randomization:['randomization','Letting chance decide, for example with a coin flip, so that no one can predict the pattern.'],
empcycle:['empirical cycle','The loop scientific research follows: observation, induction, deduction, testing, evaluating, and again.'],
cell:['cell','One combination of levels of the independent variables, for example "oxytocin, high stakes".'],
mixed:['mixed design','A design in which one independent variable is between-subjects and another is within-subjects.'],
power:['power','Our wording: the chance that a study finds an effect that is really there. Sections 3 and 4 called this the sensitivity of a design. More measurements per cell give more power.'],
manipcheck:['manipulation check','A check of whether the manipulation had the intended psychological effect.'],
pilot:['pilot study','A small trial version of a study, run beforehand.'],
sequential:['sequential effects','The influence of an earlier condition on a later one. Immediate: from the condition directly before. Remote: from conditions further back. In an ordinary Latin square they do not average out, because the follower is always the same.'],
itemcb:['item counterbalancing','Making sure the stimuli are not tied to one condition: across participants, every stimulus appears in every condition.']
});

/* question rounds under a picture: decide first, the picture reacts */
function QR(host,rounds,st,draw,done){let i=0;
 function show(){if(i>=rounds.length)st.done=true;draw();if(i>=rounds.length){host.innerHTML='<div class="qfb ok">'+done+'</div><button type="button" class="btn sm ghost qnx">↺ Play again</button>';host.querySelector('.qnx').onclick=()=>{i=0;rounds.forEach(r=>r.reset&&r.reset(st));if(st.reset)st.reset();show()};return}
  const r=rounds[i];host.innerHTML='<div class="qn">Question '+(i+1)+' of '+rounds.length+'</div><div class="qq2">'+r.q+'</div><div class="qo">'+r.o.map((o,k)=>'<button type="button" data-k="'+k+'">'+o+'</button>').join('')+'</div><div class="qfb"></div>';
  const fb=host.querySelector('.qfb');
  host.querySelectorAll('.qo button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(host.querySelector('.qo button.ok'))return;
   if(k===r.a){b.classList.add('ok');fb.className='qfb ok';fb.innerHTML='<b style="color:'+K.C+'">Yes.</b> '+r.ok;if(r.set)r.set(st);draw();
    const n=document.createElement('button');n.type='button';n.className='btn sm qnx';n.textContent=i===rounds.length-1?'Finish ✓':'Next question →';n.onclick=()=>{i++;show()};host.appendChild(n)}
   else{b.classList.add('no');fb.className='qfb no';fb.innerHTML='<b style="color:'+K.R+'">Not quite.</b> '+(r.no[k]||r.no[0]||'Look again and try another answer.')}})}
 show();return {redraw:draw}}
const WRAP=(x,y,txt,n,lh,o='')=>{const w=String(txt).split(' ');let l='',out=[];w.forEach(v=>{if((l+' '+v).trim().length>n){out.push(l.trim());l=v}else l+=' '+v});if(l.trim())out.push(l.trim());return out.map((s,i)=>T(x,y+i*lh,s,o)).join('')};

/* ---------- Section 6 · step 2 · Emily's coin and the empirical cycle ---------- */
(function(){const s=$('#erSvg');if(!s)return;const st={coin:false,n:0,up:false,down:false,reset(){st.coin=false;st.n=0;st.up=false;st.down=false}};
 const ST=['Observation','Induction','Deduction','Testing','Evaluating'],SUB=['you notice something','cases → theory','theory → prediction','check the prediction','what does it mean?'];
 function draw(){let h=T(280,24,'Emily\'s test, and the loop it belongs to',`${mid} class="t-h"`);
  h+=R(12,44,176,282,'#fffdf9','#e8e1d3',14)+T(100,66,'EMILY\'S TEST',`${mid} class="t-g"`);
  h+=R(30,150,140,10,'#34466b','none',4)+T(100,178,'screen',`${mid} class="t-s"`);
  h+=`<circle cx="66" cy="124" r="17" fill="#f6eedd" stroke="#a8854a" stroke-width="2"/><circle cx="134" cy="124" r="17" fill="#f6eedd" stroke="#a8854a" stroke-width="2"/>`+T(66,128,'L',`${mid} class="t-b"`)+T(134,128,'R',`${mid} class="t-b"`)+T(100,98,'practitioner\'s hands',`${mid} class="t-s"`);
  h+=T(100,206,'Which hand does Emily',`${mid} class="t-t"`)+T(100,223,'hold hers above?',`${mid} class="t-t"`);
  if(st.coin){h+=`<circle cx="100" cy="266" r="24" fill="#c9a96e" stroke="#a8854a" stroke-width="3"/>`+T(100,271,'coin',`${mid} font-size="12" font-weight="700" fill="#fff"`)+T(100,308,'chance decides: no pattern',`${mid} class="t-ok"`)}
  else h+=`<circle cx="100" cy="266" r="24" fill="#fff" stroke="#b9b2a3" stroke-width="2" stroke-dasharray="5 4"/>`+T(100,272,'?',`${mid} font-size="20" font-weight="700" fill="#6b7280"`)+T(100,308,'how does she decide?',`${mid} class="t-s"`);
  const cx=376,cy=190,r=104;h+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#d9d2c3" stroke-width="10"/>`;
  ST.forEach((n,k)=>{const a=(-90+72*k)*Math.PI/180,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),on=k<st.n||(k===4&&st.n>=4);
   h+=R(x-58,y-22,116,44,on?'#e3ecf7':'#fff',on?'#34466b':'#b9b2a3',12,on?'stroke-width="2"':'stroke-dasharray="5 4"');
   h+=on?T(x,y-3,(k+1)+' · '+n,`${mid} class="t-b"`)+T(x,y+13,SUB[k],`${mid} class="t-s"`):T(x,y+6,'?',`${mid} font-size="18" font-weight="700" fill="#6b7280"`)});
  h+=T(cx,cy-6,st.n>=4?'↻ and again':'the empirical',`${mid} class="t-g"`)+T(cx,cy+12,st.n>=4?'a loop, not a line':'cycle',`${mid} class="${st.n>=4?'t-s':'t-g'}"`);
  if(st.up)h+=T(cx,cy+38,'up: specific → general',`${mid} class="t-ok"`);if(st.down)h+=T(cx,cy+56,'down: general → specific',`${mid} class="t-ok"`);
  s.innerHTML=h}
 QR($('#erQ'),[
  {q:'You are Emily. On each trial you hold your hand above one of the practitioner\'s two hands. How do you decide which one?',o:['Alternate: left, right, left, right','Flip a coin each time','Pick whichever hand feels right at that moment'],a:1,
   ok:'A coin flip is a form of randomization: no one can predict the pattern, so a correct answer cannot come from guessing your system.',no:{0:'A practitioner who notices the pattern could score perfectly without sensing anything (our example). The choice must be unpredictable.',2:'People have habits, and habits can be guessed (our reasoning). The reader names the method she used: one that leaves the choice to chance.'},set:s=>s.coin=true},
  {q:'Now the loop. Where does research begin?',o:['With a prediction','With testing','With an observation'],a:2,ok:'You notice something. Here: many professionals use therapeutic touch, and hardly anyone has tested it.',no:{0:'A prediction has to come from somewhere. What comes before it?',1:'You cannot test before you know what to test.'},set:s=>s.n=1},
  {q:'You have observations. What do you do with them next?',o:['Generalise them into a theory','Derive a specific prediction','Evaluate the result'],a:0,ok:'Induction: from specific observations to a general idea.',no:{1:'A prediction is derived from a theory. First you need the theory.',2:'There is no result yet.'},set:s=>s.n=2},
  {q:'You have a theory. What must happen before you can test it?',o:['Collect more observations','Derive a prediction that can be checked','Evaluate the theory'],a:1,ok:'Deduction: from the general theory to a specific prediction.',no:{0:'More observations feed the theory, but they do not tell you what to test.',2:'Evaluating comes after the test.'},set:s=>s.n=3},
  {q:'You have a prediction. What are the last two stages?',o:['Evaluating, then testing','Induction, then deduction','Testing, then evaluating'],a:2,ok:'You test the prediction, evaluate what the result means, and the cycle starts again.',no:{0:'You can only evaluate a result once there is one.',1:'Those were stages 2 and 3.'},set:s=>s.n=5},
  {q:'"Every swan I have ever seen is white, so all swans are white." Which way is this thinker going?',o:['Up, from cases to a rule: induction','Down, from a rule to one case: deduction'],a:0,ok:'From specific observations to a general claim. That is induction.',no:{1:'The sentence starts with cases and ends with a rule about all swans.'},set:s=>s.up=true},
  {q:'"If red impairs performance, then students with a red code will solve fewer anagrams than students with a green code." Which way?',o:['Up, from cases to a rule: induction','Down, from a rule to one case: deduction'],a:1,ok:'From the general idea to what should happen in one specific study. That is deduction, and it is how a testable hypothesis is made.',no:{0:'The sentence starts with the general idea and ends with one specific situation.'},set:s=>s.down=true}
 ],st,draw,'<b>Done.</b> You randomised like Emily and built the whole cycle: observation, induction, deduction, testing, evaluating, and again.')})();

/* ---------- Section 6 · step 3 · four designs for oxytocin × stakes ---------- */
(function(){const s=$('#oxSvg');if(!s)return;const st={ox:'b',sk:'b',rev:false,done:false,reset(){st.ox='b';st.sk='b';st.rev=false;st.done=false}};
 const INFO={bb:['Fully between','4 separate groups of 16','Simple, but low power',1,'Only randomise the photo order'],
  bw:['Mixed: oxytocin between, stakes within','2 groups of 32; each person does both stakes','More power, but more complex',2,'2 orders (high-low, low-high) × 2 photo sets = 4 versions, in each oxytocin group'],
  wb:['Mixed: oxytocin within, stakes between','2 groups of 32; each person does both oxytocin levels','More power than fully between',2,'2 orders × 2 photo sets = 4 versions'],
  ww:['Fully within','1 group of 64; each person does all four cells','Most power, most complex',3,'4 orders × 4 photo sets = 16 versions']};
 function draw(){const k=st.ox+st.sk,I=INFO[k],per=k==='bb'?16:k==='ww'?64:32;
  let h=T(280,24,I[0],`${mid} class="t-h"`)+T(280,44,'64 participants · '+I[1],`${mid} class="t-s"`);
  const X=[190,360],Y=[72,172],CW=150,CH=84;
  h+=T(X[0]+CW/2,66,'Oxytocin',`${mid} class="t-b"`)+T(X[1]+CW/2,66,'Comparison',`${mid} class="t-b"`);
  h+=T(176,Y[0]+34,'High stakes','text-anchor="end" class="t-b"')+T(176,Y[0]+52,'babysit your children','text-anchor="end" class="t-s"')+T(176,Y[1]+34,'Low stakes','text-anchor="end" class="t-b"')+T(176,Y[1]+52,'recommend a sandwich shop','text-anchor="end" class="t-s"');
  if(st.sk==='w')X.forEach(x=>{h+=R(x+CW/2-34,Y[0]+CH-4,68,Y[1]-Y[0]-CH+8,'#c9a96e','none',0)});
  if(st.ox==='w')Y.forEach(y=>{h+=R(X[0]+CW-4,y+CH/2-14,X[1]-X[0]-CW+8,28,'#c9a96e','none',0)});
  X.forEach((x,c)=>Y.forEach((y,r)=>{h+=R(x,y,CW,CH,'#e3ecf7','#34466b',14,'stroke-width="2"')+T(x+CW/2,y+46,st.rev?per:'?',`${mid} font-size="34" font-weight="700" fill="#34466b" font-family="Cormorant Garamond,serif"`)+T(x+CW/2,y+68,'measurements in this cell',`${mid} class="t-s"`)}));
  if(st.sk==='w'||st.ox==='w')h+=T(280,274,'gold link = the same people are in both cells',`${mid} class="t-g"`);
  h+=T(40,304,'POWER','class="t-g"');[0,1,2].forEach(i=>{h+=R(100+i*52,290,46,18,i<I[3]&&st.rev?'#2f8a57':'#fff','#2f8a57',6)});h+=T(264,304,st.rev?I[2]:'answer the question to see','class="t-t"');
  h+=R(14,322,532,66,'#fffdf9','#e8e1d3',12)+T(30,343,'COUNTERBALANCING','class="t-g"')+(st.rev?WRAP(30,362,I[4],80,17,'class="t-t"'):T(30,362,'answer the question to see','class="t-t"'));
  s.innerHTML=h;setGhost('[data-ox]',b=>b.dataset.ox===st.ox);setGhost('[data-sk]',b=>b.dataset.sk===st.sk);$$('[data-ox],[data-sk]').forEach(b=>{b.style.opacity=st.done?1:.45;b.title=st.done?'':'Answer the questions first'})}
 $$('[data-ox]').forEach(b=>b.onclick=()=>{if(!st.done)return;st.ox=b.dataset.ox;draw()});$$('[data-sk]').forEach(b=>b.onclick=()=>{if(!st.done)return;st.sk=b.dataset.sk;draw()});
 QR($('#oxQ'),[
  {q:'Both variables are between: every person is in exactly one of the four cells. With 64 people, how many are in each cell?',o:['64','32','16'],a:2,ok:'64 people divided over 4 cells is 16 per cell. Simple, but each cell has little data: low power.',no:{0:'That would need 256 people. The 64 are divided over the cells.',1:'That would be two cells. There are four.'},set:s=>{s.ox='b';s.sk='b';s.rev=true}},
  {q:'Now make stakes within: every person rates photos under high and under low stakes. Oxytocin stays between. How many measurements per cell?',o:['16','32','64'],a:1,ok:'There are now two groups of 32, and each person fills two cells. Every cell gets 32 measurements from the same 64 people.',no:{0:'That was fully between. Each person now counts in two cells.',2:'That needs both variables within.'},set:s=>{s.ox='b';s.sk='w';s.rev=true}},
  {q:'Make oxytocin within as well. Every person now does all four cells. How many measurements per cell?',o:['64','128','32'],a:0,ok:'All 64 people are in every cell: 64 per cell. The most power you can get from these 64 people.',no:{1:'There are only 64 people, and each gives one measurement per cell.',2:'That was the mixed design.'},set:s=>{s.ox='w';s.sk='w';s.rev=true}},
  {q:'Which of the four designs needs the most versions for counterbalancing?',o:['Fully between','A mixed design','Fully within'],a:2,ok:'4 orders × 4 photo sets = 16 versions. Power is paid for with complexity.',no:{0:'Fully between only needs the photo order randomised.',1:'A mixed design needs 2 orders × 2 sets = 4 versions.'},set:s=>{s.ox='w';s.sk='w';s.rev=true}},
  {q:'You choose a mixed design, so one variable goes within. Which one?',o:['The one that is easiest to run','The most important one for your question','It makes no difference'],a:1,ok:'The within variable gets the most power, so that is where you put the comparison that matters most.',no:{0:'Convenience plays a part in practice, but the reader\'s rule is about what the question needs.',2:'It does: the within variable gets the most power.'}}
 ],st,draw,'<b>Done.</b> Now flip the two switches yourself and compare all four designs with the table below the picture.')})();

/* ---------- Section 6 · step 4 · Bradley's balanced Latin square ---------- */
(function(){const s=$('#lsqSvg'),host=$('#lsqQ');if(!s)return;const L='ABCDEFGH';const st={n:4,mode:'plain',row1:[],rows:0,pick:[],msg:''};
 const first=n=>{const o=[];for(let i=0;i<n/2;i++){o.push(i);o.push(n-1-i)}return o};
 function square(){const n=st.n;if(st.mode==='plain')return Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>(c+r)%n));
  const f=st.row1,out=[];if(!f.length)return out;out.push(f.slice());for(let r=1;r<st.rows;r++)out.push(first(n).map(v=>(v+r)%n));return out}
 const count=(sq,a,b)=>sq.reduce((t,row)=>t+row.reduce((u,v,c)=>u+(c<row.length-1&&v===a&&row[c+1]===b?1:0),0),0);
 function draw(){const n=st.n,sq=square(),cs=n===4?58:n===6?46:36,x0=300-n*cs/2,y0=62;
  let h=T(280,24,st.mode==='plain'?'An ordinary Latin square: shift the row along':'A balanced Latin square, built with Bradley\'s method',`${mid} class="t-h"`);
  for(let c=0;c<n;c++)h+=T(x0+c*cs+cs/2,54,'pos '+(c+1),`${mid} class="t-s"`);
  for(let r=0;r<n;r++){h+=T(x0-12,y0+r*cs+cs/2+4,'version '+(r+1),'text-anchor="end" class="t-s"');
   for(let c=0;c<n;c++){const v=sq[r]?sq[r][c]:undefined,has=v!==undefined;let hi=false;
    if(has&&st.pick.length===2){const[a,b]=st.pick;if((v===a&&sq[r][c+1]===b)||(v===b&&c>0&&sq[r][c-1]===a))hi=true}
    const dim=has&&st.pick.length&&!st.pick.includes(v);
    h+=`<g opacity="${dim?.3:1}">`+R(x0+c*cs+2,y0+r*cs+2,cs-4,cs-4,has?(hi?'#f6eedd':'#e3ecf7'):'#fff',has?(hi?'#a8854a':'#34466b'):'#d9d2c3',8,hi?'stroke-width="4"':(has?'':'stroke-dasharray="4 4"'))+(has?T(x0+c*cs+cs/2,y0+r*cs+cs/2+7,L[v],`${mid} font-size="${cs>40?22:17}" font-weight="700" fill="#34466b"`):'')+'</g>'}}
  s.innerHTML=h;setGhost('[data-lqn]',b=>+b.dataset.lqn===st.n);setGhost('[data-lqm]',b=>b.dataset.lqm===st.mode);ui()}
 function ui(){const n=st.n,sq=square(),full=st.mode==='plain'||st.rows===n;let q='',btn='',fb=st.msg,cls='';
  const letters=on=>'<div class="qo row">'+L.slice(0,n).split('').map((c,i)=>'<button type="button" data-l="'+i+'"'+(on(i)?' class="ok"':'')+'>'+c+'</button>').join('')+'</div>';
  if(st.mode==='bal'&&st.row1.length<n){q='Row 1 for '+n+' conditions. Bradley\'s rule: A, last, B, second-to-last... <b>Tap the letter that comes next</b> (position '+(st.row1.length+1)+').';btn=letters(i=>st.row1.includes(i))}
  else if(st.mode==='bal'&&st.rows<n){q='Row 1 is done: <b>'+st.row1.map(v=>L[v]).join(' ')+'</b>. Every next row moves each letter one place along the alphabet (the last letter becomes A).';btn='<button type="button" class="btn sm" id="lsqAdd">➕ Add version '+(st.rows+1)+'</button>'}
  else{q='<b>Tap two letters.</b> How often does the first come right before the second?';btn=letters(i=>st.pick.includes(i))+'<button type="button" class="btn sm ghost qnx" id="lsqClr">Clear</button>';
   if(st.pick.length===2){const[a,b]=st.pick,ab=count(sq,a,b),ba=count(sq,b,a);const bal=ab===1&&ba===1;cls=bal?'ok':'no';
    fb='<b>'+L[a]+' right before '+L[b]+': '+ab+' time'+(ab===1?'':'s')+'. '+L[b]+' right before '+L[a]+': '+ba+' time'+(ba===1?'':'s')+'.</b> '+(bal?'Each comes once before the other. Whatever one does to the next condition, it does it to every other condition equally often.':'Not balanced for this pair. '+(st.mode==='plain'?'In the ordinary square a condition keeps the same follower, so a carryover into that follower never averages out. Now switch to "build balanced".':''))}
   else if(st.pick.length===1)fb='Now tap a second letter.';else if(!fb)fb=st.mode==='plain'?'Each letter is once in each position (check a column). Now look at the neighbours: try A and then B.':'All '+n+' versions are there. Check any pair you like.'}
  host.innerHTML='<div class="qq2">'+q+'</div>'+btn+'<div class="qfb '+cls+'">'+fb+'</div>';
  host.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const i=+b.dataset.l;st.msg='';
   if(st.mode==='bal'&&st.row1.length<n){const want=first(n)[st.row1.length];if(i===want){st.row1.push(i);if(st.row1.length===n){st.rows=1;st.msg=''}}else{st.msg='<b style="color:'+K.R+'">Not that one.</b> The row zigzags: first letter, last letter, second letter, second-to-last letter... Which end is it the turn of, and how far in?';draw();host.querySelector('.qfb').className='qfb no';return}}
   else{if(st.pick.includes(i))st.pick=st.pick.filter(x=>x!==i);else{if(st.pick.length>=2)st.pick=[];st.pick.push(i)}}draw()});
  const ad=$('#lsqAdd');if(ad)ad.onclick=()=>{st.rows++;st.msg=st.rows===n?'':'Version '+st.rows+' added: every letter moved one place on.';draw()};
  const cl=$('#lsqClr');if(cl)cl.onclick=()=>{st.pick=[];st.msg='';draw()}}
 const reset=()=>{st.row1=[];st.rows=0;st.pick=[];st.msg=''};
 $$('[data-lqn]').forEach(b=>b.onclick=()=>{st.n=+b.dataset.lqn;reset();draw()});$$('[data-lqm]').forEach(b=>b.onclick=()=>{st.mode=b.dataset.lqm;reset();draw()});draw()})();

/* ---------- Section 6 · step 5 · item counterbalancing ---------- */
(function(){const s=$('#itSvg');if(!s)return;const st={plan:'fix',w:0,q1:false,reset(){st.plan='fix';st.w=0;st.q1=false}};
 function draw(){const rot=st.plan==='rot',eff=st.w?1:0,hi=rot?5.5-eff:5-eff,lo=rot?5.5:6;
  let h=T(280,24,rot?'Plan: the photo sets rotate across versions':'Plan: each condition has its own photo set',`${mid} class="t-h"`);
  const card=(x,y,t,a,b)=>R(x,y,236,rot?100:150,'#fffdf9','#e8e1d3',14)+T(x+118,y+22,t,`${mid} class="t-g"`)+
   R(x+12,y+34,100,rot?54:100,'#fbecea','#c0392b',10)+T(x+62,y+54,'High stakes',`${mid} class="t-r"`)+T(x+62,y+74,a,`${mid} class="t-b"`)+
   R(x+124,y+34,100,rot?54:100,'#e2f1e6','#2f8a57',10)+T(x+174,y+54,'Low stakes',`${mid} class="t-ok"`)+T(x+174,y+74,b,`${mid} class="t-b"`);
  if(rot)h+=card(14,48,'VERSION 1 · half of the people','photo set 1','photo set 2 ☺')+card(14,158,'VERSION 2 · the other half','photo set 2 ☺','photo set 1');
  else h+=card(14,48,'EVERYONE','photo set 1','photo set 2 ☺');
  h+=T(132,rot?278:222,'☺ = this set happens to have friendlier faces',`${mid} class="t-s"`)+T(132,rot?294:238,'(imaginary; in real life you may not know it)',`${mid} class="t-s"`);
  const bx=300,bot=270,top=70,Yv=v=>bot-(v/7)*(bot-top);h+=T(420,54,'Mean trust rating (illustrative)',`${mid} class="t-s"`)+axisY(bx,top,bot,0,7,1);
  h+=`<line x1="${bx}" y1="${bot}" x2="540" y2="${bot}" stroke="#6b7280"/>`;
  [[hi,'High stakes','#c0392b'],[lo,'Low stakes','#2f8a57']].forEach((d,i)=>{const x=330+i*110;h+=R(x,Yv(d[0]),70,bot-Yv(d[0]),d[2],'none',4,'opacity=".85"')+T(x+35,Yv(d[0])-8,d[0].toFixed(1),`${mid} class="t-b"`)+T(x+35,bot+18,d[1],`${mid} class="t-t"`)});
  const gap=(lo-hi),msg=!rot?(st.w?'The gap is '+gap.toFixed(1)+' points, but only 1.0 of it comes from stakes. The rest is the friendlier photo set. You cannot separate the two.':'Low stakes looks more trusting, although in this world stakes do nothing. The friendlier photos did it.'):(st.w?'The gap is '+gap.toFixed(1)+': exactly the effect of stakes. The friendlier set now helps both conditions equally.':'No gap. The friendlier set is still there, but it now counts equally for both conditions.');
  if(!st.q1)h+=R(14,312,532,58,'#fffdf9','#e8e1d3',12)+T(280,338,'Switch between the two worlds and compare the bars.',`${mid} class="t-b"`)+T(280,356,'Then answer the first question under the picture.',`${mid} class="t-t"`);else h+=R(14,312,532,58,rot?'#e2f1e6':'#fbecea',rot?'#2f8a57':'#c0392b',12)+T(280,332,(rot?'Balanced. ':'Confounded. ')+(st.w?'World B: high stakes lower trust by 1 point (imaginary).':'World A: stakes have no effect at all.'),`${mid} class="t-b"`)+WRAP(280,350,msg,92,15,`${mid} class="t-t" font-size="11.5"`);
  s.innerHTML=h;setGhost('[data-itp]',b=>b.dataset.itp===st.plan);setGhost('[data-itw]',b=>+b.dataset.itw===st.w)}
 $$('[data-itp]').forEach(b=>b.onclick=()=>{st.plan=b.dataset.itp;draw()});$$('[data-itw]').forEach(b=>b.onclick=()=>{st.w=+b.dataset.itw;draw()});
 QR($('#itQ'),[
  {q:'Each condition has its own photo set, and the low-stakes bar is higher. What may you conclude?',o:['Low stakes make people more trusting','Nothing certain: stakes and photo set changed together','The photos in set 1 were badly chosen'],a:1,ok:'That is a confound: the manipulation changes together with the characteristics of the stimuli. There is a gap in both worlds, also where stakes do nothing, so a gap by itself tells you nothing about stakes.',no:{0:'Switch between the two worlds with this plan. There is a gap in both, also in the world where stakes do nothing.',2:'Any two sets will differ in some way. The problem is that each set is tied to one condition.'},set:s=>{s.plan='fix';s.q1=true}},
  {q:'You rotate the sets instead. Stakes is a within variable with 2 orders (high first or low first), and there are 2 photo sets. How many versions of the experiment do you need?',o:['2','4','8'],a:1,ok:'Orders × sets: 2 × 2 = 4 versions.',no:{0:'That covers either the order or the sets, not both.',2:'Two orders and two sets give 2 × 2.'},set:s=>{s.plan='rot'}},
  {q:'A colleague says: "Simpler: just pick two photo sets that look equally trustworthy." What is the weak point?',o:['You never know all the characteristics that matter','It takes more participants','It only works with words'],a:0,ok:'Matching protects against the differences you thought of. Rotating also covers the ones you did not.',no:{1:'Matching does not change the number of participants.',2:'The reader makes the point for stimuli in general.'}}
 ],st,draw,'<b>Done.</b> Tied sets are a confound; rotated sets spread every difference between the sets equally over the conditions.')})();

/* ---------- Section 6 · step 6 · name the design (tutorial cases) ---------- */
(function(){const s=$('#ccSvg'),host=$('#ccQ');if(!s)return;
 const Q={q1:['How did people get into their groups or conditions?',['The researcher created the conditions (and decided who gets which, or gave everyone all of them)','The groups are based on a characteristic the people already had, which was only measured']],
  q2:['Does each person do one condition, all conditions, or is there one variable of each kind?',['One condition per person','All conditions for every person','Two variables: one within, one between']],
  q3b:['How were people divided over the conditions?',['At random, with nothing said about rounds','At random within complete rounds: each set of people fills all conditions once','First matched on a measured variable']],
  q3w:['How was the order of the conditions handled?',['Every possible order is used','Only some of the possible orders are used','Everyone gets the same order']]};
 const HINT={q1:['Look again: here the researcher decides who gets which condition, or gives everyone the conditions. That is creating, not measuring.','Is anyone assigned to anything here? Or are people sorted by what they already are or report about themselves?'],q2:'Count the variables, then ask for each: the same people in all its levels, or different people?',q3b:'Look for the clue words: a set that fills all conditions once, or matching beforehand.',q3w:'With two conditions there are only 2! = 2 orders. Are both used?'};
 const C=[
  {t:'Bowl Me Over: The Original. Everyone bowls alone and with an audience. Half of the participants do it in the reverse order.',p:[['q1',0,'exp'],['q2',1,'wit'],['q3w',0,'apo']],v:'Within-subjects, all possible orders. Two conditions give 2! = 2 orders, and both are used.'},
  {t:'Bowl Me Over: The Sequel. Participants bowl in front of 0, 4 or 8 spectators. In each set of three participants, one goes randomly to each condition.',p:[['q1',0,'exp'],['q2',0,'bet'],['q3b',1,'blk']],v:'Between-subjects, independent groups with block randomization. Three levels, so the independent variable is multilevel.'},
  {t:'Place Your Bets. Extraverts are compared with introverts.',p:[['q1',1,'nat']],v:'Natural groups. The groups are measured, not created, so this is not an experiment.'},
  {t:'I Want to Eat. Groups are compared on the basis of the hunger that participants report themselves.',p:[['q1',1,'nat']],v:'Natural groups. Self-reported hunger is measured, so this is not an experiment.'},
  {t:'Seriously, I Want to Eat. Participants are randomly assigned to 3, 6 or 9 hours without food.',p:[['q1',0,'exp']],v:'An experiment: hunger is now created by the researcher through random assignment. The reader stops there. Each person gets one duration, so we read it as between-subjects (our reading).'},
  {t:'A study on room size. Beforehand, participants are matched on verbal IQ.',p:[['q1',0,'exp'],['q2',0,'bet'],['q3b',2,'mat']],v:'Matched-groups design: people are matched on a measured variable first.',h:{q1:'Verbal IQ is measured here, but only to build comparable sets of people. The thing being compared, room size, is still set by the researcher. So the conditions are made, not found.'}},
  {t:'Participants point to three locations. Some do this with a compass, the others without.',p:[['q1',0,'exp'],['q2',2,'mix']],v:'Mixed design: location is within (everyone points to all three), compass is between (with or without).'},
  {t:'The Stroop task. The same participant gets a congruent list and an incongruent list. Total naming time is recorded.',p:[['q1',0,'exp'],['q2',1,'wit']],v:'Within-subjects: the same participant does both lists. What is measured is total naming time. The reader names no subtype here.'}];
 const N={q:[280,150,250,'Groups: made or found?'],nat:[120,206,196,'Natural groups · no experiment'],exp:[430,206,180,'Experiment'],bet:[150,266,130,'Between'],wit:[330,266,130,'Within'],mix:[485,266,120,'Mixed'],ind:[70,336,120,'Independent groups'],blk:[200,336,128,'Indep. groups, in blocks'],mat:[330,336,120,'Matched groups'],apo:[470,336,140,'All possible orders']};
 const E=[['q','nat'],['q','exp'],['exp','bet'],['exp','wit'],['exp','mix'],['bet','ind'],['bet','blk'],['bet','mat'],['wit','apo']];
 let ci=0,k=0;const done=new Set();
 function draw(){const c=C[ci],path=c.p.slice(0,k).map(x=>x[2]),fin=k>=c.p.length;
  let h=T(280,22,'Case '+(ci+1)+' of '+C.length,`${mid} class="t-g"`)+R(14,32,532,84,'#f6eedd','#c9a96e',14)+WRAP(280,58,c.t,84,19,`${mid} class="t-b" font-size="13.5"`);
  E.forEach(([a,b])=>{const A=N[a],B=N[b],on=(a==='q'||path.includes(a))&&path.includes(b);h+=`<line x1="${A[0]}" y1="${A[1]+16}" x2="${B[0]}" y2="${B[1]-16}" stroke="${on?'#a8854a':'#d9d2c3'}" stroke-width="${on?3.5:1.5}"/>`});
  Object.keys(N).forEach(id=>{const n=N[id],on=id==='q'||path.includes(id),last=fin&&id===path[path.length-1],bad=id==='nat';
   h+=R(n[0]-n[2]/2,n[1]-16,n[2],32,last?(bad?'#fbecea':'#e2f1e6'):on?'#f6eedd':'#fff',last?(bad?'#c0392b':'#2f8a57'):on?'#a8854a':'#d9d2c3',16,on?'stroke-width="2.5"':'')+T(n[0],n[1]+4,n[3],`${mid} font-size="11.5" font-weight="${on?700:500}" fill="${on?'#34466b':'#6b7280'}"`)});
  h+=T(280,382,'Your path lights up as you answer. Grey boxes are the roads not taken.',`${mid} class="t-s"`);s.innerHTML=h;ui()}
 function ui(){const c=C[ci];if(k>=c.p.length){done.add(ci);host.innerHTML='<div class="qfb ok"><b style="color:'+K.C+'">Diagnosis:</b> '+c.v+'</div><button type="button" class="btn sm qnx">'+(done.size===C.length?'↺ Start again with case 1':'Next case →')+'</button><span class="mini" style="margin-left:10px">'+done.size+' of '+C.length+' cases done</span>';
   host.querySelector('.qnx').onclick=()=>{if(done.size===C.length)done.clear();ci=(ci+1)%C.length;k=0;draw()};return}
  const[qid,ans]=c.p[k],q=Q[qid];host.innerHTML='<div class="qn">'+({q1:'Made or found?',q2:'Between, within or mixed?',q3b:'Which subtype?',q3w:'Which subtype?'})[qid]+'</div><div class="qq2">'+q[0]+'</div><div class="qo">'+q[1].map((o,i)=>'<button type="button" data-k="'+i+'">'+o+'</button>').join('')+'</div><div class="qfb"></div>';
  host.querySelectorAll('.qo button').forEach(b=>b.onclick=()=>{const i=+b.dataset.k,fb=host.querySelector('.qfb');if(i===ans){k++;draw()}else{b.classList.add('no');fb.className='qfb no';const hn=(c.h&&c.h[qid])||HINT[qid];fb.innerHTML='<b style="color:'+K.R+'">Not quite.</b> '+(Array.isArray(hn)?hn[ans]:hn)}})}
 draw()})();
