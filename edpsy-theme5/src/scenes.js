/* ================= THEME 5 · READING 1 · INFERENCE-MAKING WHEN READING AND LISTENING (van Zeijts et al., 2024) ================= */
const DONE=(S,k)=>S.got[k]||S.end;
const PIL=(x,y,w,t,c,f)=>BX(x,y,w,26,f,c,1.4,13)+`<text x="${x+w/2}" y="${y+17}" ${mid} font-weight="700" font-size="11" fill="${c}">${t}</text>`;
const ROWS=(S,rows,y0,h,gap)=>rows.map((p,i)=>{const on=DONE(S,p[0]),y=y0+i*(h+gap);return BX(14,y,612,h,on?p[4]:'#fff',on?p[3]:'#c9cfd9',1.5,10)+(on?`<text x="28" y="${y+h/2+4}" font-weight="700" font-size="11.5" fill="${p[3]}">${p[1]}</text><text x="${p[5]||200}" y="${y+h/2+4}" font-size="11" fill="#2f3542">${p[2]}</text>`:`<text x="320" y="${y+h/2+4}" ${mid} font-size="11" fill="#9aa3ad">${p[6]||'?'}</text>`)}).join('');
/* grouped bars for a 2 × 2 table: vals = [readQ, read, listenQ, listen] */
const GB=(x,y,w,h,title,vals,max,shown,fmt)=>{let s=BX(x,y,w,h,'#fff','#c9cfd9',1.3,12)+`<text x="${x+w/2}" y="${y+17}" ${mid} font-weight="700" font-size="11.5" fill="#34466b">${title}</text>`;
 const base=y+h-34,top=y+30,bw=(w-60)/4-8,cols=['#34466b','#9fb0cf','#2f8a57','#a9d4b8'];
 vals.forEach((v,i)=>{const bx=x+20+i*((w-60)/4)+(i>1?20:0),bh=(base-top)*v/max;
  s+=shown?BX(bx,base-bh,bw,bh,cols[i],'none',0,4)+`<text x="${bx+bw/2}" y="${base-bh-4}" ${mid} font-size="10.5" font-weight="700" fill="#2f3542">${fmt?fmt(v):v}</text>`:BX(bx,base-14,bw,14,'#f3f1ec','none',0,4)+`<text x="${bx+bw/2}" y="${base-20}" ${mid} font-size="11" fill="#9aa3ad">?</text>`;
  s+=`<text x="${bx+bw/2}" y="${base+13}" ${mid} font-size="9.8" fill="#6b7280">${i%2?'no Q':'with Q'}</text>`});
 s+=`<text x="${x+20+(w-60)/4-4}" y="${base+27}" ${mid} font-size="10.5" font-weight="700" fill="#34466b">📖 reading</text><text x="${x+40+3*(w-60)/4-4}" y="${base+27}" ${mid} font-size="10.5" font-weight="700" fill="#2f8a57">🎧 listening</text>`;
 return s};

/* ---------- step 1 · what is an inference ---------- */
(function(){
const R=[
 {k:'a',ic:'❓',lab:'Who counted to twenty?',c:['"Who counted to twenty?"'],pick:'fa',cue:'Tap the bin: what does it take to answer?',say:`<b>Factual:</b> the answer (Stef) is literally in the text. No inference needed.`},
 {k:'b',ic:'❓',lab:'How come Stef found Luuk?',c:['"How come Stef found Luuk in the end?"'],pick:'tc',cue:'Tap the bin: what does it take to answer?',say:`<b>Text-connecting inference:</b> combine "Luuk climbed the high oak tree" with "a girl looked up": she looked up at the tree where Luuk was hiding. (The article uses a question like this one, p. 2208.)`},
 {k:'c',ic:'❓',lab:'What game are they playing?',c:['"What game are the children playing?"'],pick:'gf',cue:'Tap the bin: what does it take to answer?',say:`<b>Gap-filling inference:</b> the text never names the game. You add what you know: counting, searching and hiding make it hide-and-seek.`},
 {k:'d',ic:'❓',lab:'Where did Stef search?',c:['"Where did Stef search for Luuk?"'],pick:'fa',cue:'Tap the bin: what does it take to answer?',say:`<b>Factual:</b> "the whole schoolyard" is written in the text.`},
 {k:'e',ic:'❓',lab:'Why did Stef count first?',c:['"Why did Stef count to twenty first?"'],pick:'gf',cue:'Tap the bin: what does it take to answer?',say:`<b>Gap-filling inference:</b> only background knowledge of the game tells you: to give the others time to hide.`},
 {k:'f',ic:'🧒',c:['Emma, a beginning reader, sounds out every word of this','story slowly, and still cannot say how Stef found Luuk.'],q:'What is the most likely reason, according to the article?',o:[['Decoding uses the resources','inference-making needs'],['She has no background','knowledge at all'],['Young children cannot','make inferences']],say:`Beginning readers still need their cognitive resources for <b>decoding</b>, which may hinder inference-making. They <b>can</b> make inferences, but less spontaneously than older readers.`}];
SEQ('infScene','infOut',{title:'Is the answer in the text, or in your head?',hook:'Hook: reading between the lines',unit:'Question',
 draw(S){let s=BX(14,50,612,62,'#f6eedd','#c9a96e',1.4,12)+`<text x="28" y="70" font-size="11.5" font-weight="700" fill="#a8854a">📖 Our story</text>`+TL(28,88,['Luuk climbed the high oak tree. Stef counted to twenty. He searched the whole','schoolyard, but he did not find Luuk. Then a girl looked up, and Stef found him.'],'font-size="11.5" fill="#2f3542"',15);
  const B=[['fa','📄 Factual','in the text','#6b7280','#f3f1ec'],['tc','🔗 Text-connecting','text + text','#34466b','#e3ecf7'],['gf','🧩 Gap-filling','text + knowledge','#2f8a57','#e2f1e6']],pick=S.r&&S.r.pick&&!S.ans&&!S.end;
  B.forEach((b,i)=>{const x=14+i*208,it=R.filter(r=>r.pick===b[0]&&(S.got[r.k]||S.end));s+=`<g ${S.z(b[0])}>`+BX(x,122,196,104,b[4],pick?'#34466b':b[3],pick?2:1.6,14,pick?'stroke-dasharray="6 4"':'')+`<text x="${x+98}" y="142" ${mid} font-weight="700" font-size="12.5" fill="${b[3]}">${b[1]}</text><text x="${x+98}" y="157" ${mid} class="t-s">${b[2]}</text>`+it.map((r,j)=>`<text x="${x+98}" y="${178+j*18}" ${mid} font-size="10.5" fill="#2f3542">${r.lab}</text>`).join('')+`</g>`});
  s+=`<text x="320" y="248" ${mid} class="t-s">${DONE(S,'f')?'Decoding takes the resources that inferences need':'Question types from the comprehension test (Cain &amp; Oakhill, 1999)'}</text>`;return s},
 rounds:R,end:['An inference fills in what the text does not say: by connecting parts','of the text, or by adding your own knowledge.'],
 endOut:`<b>🏁 The question of the study:</b> if decoding takes the resources that inference-making needs, is listening, with nothing to decode, a better place to stimulate inferences?`,extras:[]});
})();

/* ---------- step 2 · reading versus listening ---------- */
(function(){
const R=[
 {k:'a',ic:'🔤',c:['The Simple View of Reading: reading comprehension needs','decoding and language comprehension.'],q:'Which of the two does listening skip?',o:[['Decoding'],['Language','comprehension'],['Neither']],say:`<b>Decoding</b>: turning written letters into sounds and words. A listener receives the words ready-made (Hoover &amp; Gough, 1990).`},
 {k:'b',ic:'🧒',c:['A first grader hears one story and reads another of','the same level. (our example)'],q:'Which comprehension is usually higher at this age?',o:[['Listening comprehension'],['Reading comprehension'],['They are equal']],say:`In the first grades, <b>listening comprehension</b> is often higher than reading comprehension (Diakidoy et al., 2005; Verlaan et al., 2017).`},
 {k:'c',ic:'📈',c:['What happens to that gap once decoding becomes','automatic?'],q:'Predict.',o:[['The two become comparable'],['The gap grows'],['Reading falls behind','for good']],say:`Once decoding is automatized, reading comprehension catches up with listening comprehension. The authors take this as a sign that listening is less demanding for beginning readers.`},
 {k:'d',ic:'📺',c:['Four-year-olds listen to a spoken story or watch it on TV.','(Kendeou et al., 2008)'],q:'How do their inferences compare with older readers\'?',o:[['Very similar'],['Completely different'],['They make none']],say:`Their inferential processes are <b>very similar</b> to those of older children when reading. Inference skills can be supported early with non-written media.`},
 {k:'e',ic:'🧠',c:['The iLC framework (Kendeou et al., 2020) describes','inference-making across media.'],q:'What does it claim?',o:[['One general inference skill that','transfers across media'],['A separate skill for','each medium'],['Inference only matters','for written text']],say:`Language comprehension depends on a <b>general inference skill</b> that can transfer across contexts and media. Higher-level processes are modality-independent.`}];
SEQ('svrScene','svrOut',{title:'Reading = decoding × language',hook:'Hook: listening takes one weight off the scale',unit:'Card',
 draw(S){let s='';[['📖 Reading',['🔤 decoding','👂 language comprehension'],'#34466b','#e3ecf7',14],['🎧 Listening',['👂 language comprehension'],'#2f8a57','#e2f1e6',326]].forEach((r,i)=>{const x=r[4];s+=BX(x,52,300,120,r[3],r[2],1.6,14)+`<text x="${x+150}" y="74" ${mid} font-weight="700" font-size="13" fill="${r[2]}">${r[0]}</text>`;
   r[1].forEach((t,j)=>{const on=i===1||j===1||DONE(S,'a');s+=BX(x+30,86+j*38,240,30,on?'#fff':'#fff',on?r[2]:'#c9cfd9',1.3,10)+`<text x="${x+150}" y="${106+j*38}" ${mid} font-size="11.5" font-weight="700" fill="${on?r[2]:'#9aa3ad'}">${on?t:'?'}</text>`});
   if(i===1&&DONE(S,'a'))s+=`<text x="${x+150}" y="148" ${mid} font-size="11" fill="#2f8a57">✓ nothing to decode</text>`});
  [['b','first grades: listening > reading'],['c','decoding automatic: they become comparable'],['d','4-year-olds infer like older readers'],['e','iLC: one inference skill across media']].forEach((p,i)=>{const on=DONE(S,p[0]);s+=PIL(14+(i%2)*312,184+Math.floor(i/2)*34,300,on?p[1]:'?',on?'#a8854a':'#b0b6bf',on?'#f6eedd':'#fff')});
  s+=`<text x="320" y="252" ${mid} class="t-s">Simple View of Reading (Hoover &amp; Gough, 1990), as used on pp. 2202–2203</text>`;return s},
 rounds:R,end:['Inference is one skill across media, and listening skips decoding: so listening','should be the easier place for a beginning reader to practise it.'],
 endOut:`<b>🏁 The hope:</b> practise inference-making where there is nothing to decode. The next step shows what earlier studies did with that hope, and what they missed.`,extras:[]});
})();

/* ---------- step 3 · the gap ---------- */
(function(){
const C=['📖 Q during','🎧 Q during','Q after','no Q (control)'];
const ROWD=[['vdb','van den Broek et al. (2001)',[1,0,null,1]],['lis','listening studies (2011, 2017, 2021)',[0,1,1,0]],['now','this study (2024)',[1,1,0,1]]];
const R=[
 {k:'m',ic:'📊',c:['A meta-analysis (Berkeley et al., 2010) compared reading','strategy effects across school levels.'],q:'Where were the effects smallest?',o:[['Elementary school'],['Middle school'],['High school']],say:`Effect sizes were <b>lower for elementary school children</b> than for middle and high school students (on researcher-developed tests).`},
 {k:'v1',ic:'🧒',c:['van den Broek et al. (2001): inferential questions during','reading, for fourth graders.'],q:'What happened to their comprehension?',o:[['It went down'],['It went up'],['No change']],say:`Fourth graders' comprehension was <b>lower</b> with questions. The suggested reason: extra cognitive demands, such as switching attention between tasks.`},
 {k:'v2',ic:'🎓',c:['Same study, same questions, for college students.'],q:'What happened?',o:[['Comprehension improved'],['Comprehension dropped','even more'],['No change']],say:`For proficient readers the questioning <b>improved</b> comprehension: the same strategy helps a skilled reader and hurts a beginning one.`},
 {k:'l',ic:'🎧',c:['Several studies asked inferential questions while children','listened to a story, compared with after the story.'],q:'Which worked better?',o:[['Questions during listening'],['Questions after listening'],['No difference']],say:`Questions <b>during</b> listening led to higher comprehension than the same questions <b>after</b> (Butterfuss et al., 2021; Freed &amp; Cain, 2017; van den Broek et al., 2011).`},
 {k:'g',ic:'🕳️',c:['Look at the board: which comparison did the listening','studies never make?'],q:'What was missing?',o:[['A no-questioning control,','and a reading comparison'],['A questions-after','condition'],['Children of different','ages']],say:`They had no <b>no-questioning control</b> and no <b>reading</b> comparison. This study adds both.`}];
SEQ('gapScene','gapOut',{title:'Which comparisons were made?',hook:'Hook: better than after is not better than nothing',unit:'Study',
 draw(S){let s='';C.forEach((c,j)=>{s+=`<text x="${290+j*90}" y="66" ${mid} font-size="10.5" font-weight="700" fill="#6b7280">${c}</text>`});
  ROWD.forEach((r,i)=>{const y=76+i*42,on=i===0?DONE(S,'v1'):i===1?DONE(S,'l'):DONE(S,'g');s+=BX(14,y,612,36,on?(i===2?'#f6eedd':'#fff'):'#fff',on?(i===2?'#c9a96e':'#c9cfd9'):'#e8e1d3',1.2,10)+`<text x="26" y="${y+22}" font-size="11" font-weight="700" fill="#34466b">${r[1]}</text>`;
   r[2].forEach((v,j)=>{const x=290+j*90;s+=on?(v===null?`<text x="${x}" y="${y+22}" ${mid} font-size="11" fill="#9aa3ad">n/a</text>`:v?`<circle cx="${x}" cy="${y+18}" r="9" fill="${i===2?'#c9a96e':'#34466b'}"/><text x="${x}" y="${y+22}" ${mid} font-size="10" fill="#fff">✓</text>`:`<circle cx="${x}" cy="${y+18}" r="9" fill="none" stroke="#c0392b" stroke-dasharray="3 3"/>`):`<text x="${x}" y="${y+22}" ${mid} font-size="11" fill="#9aa3ad">?</text>`})});
  s+=PIL(14,210,300,DONE(S,'v2')?'4th graders ↓ · college students ↑ (2001)':'age difference: ?',DONE(S,'v2')?'#c0392b':'#b0b6bf',DONE(S,'v2')?'#fbecea':'#fff');
  s+=PIL(326,210,300,DONE(S,'m')?'strategy effects smallest in elementary school':'meta-analysis: ?',DONE(S,'m')?'#a8854a':'#b0b6bf',DONE(S,'m')?'#f6eedd':'#fff');
  s+=`<text x="320" y="252" ${mid} class="t-s">Red dashed circle: not in that study · n/a: not described in the article · pp. 2203–2204</text>`;return s},
 rounds:R,end:['Questions during reading hurt young readers; questions during listening beat','questions after; but the listening studies had no no-questions control.'],
 endOut:`<b>🏁 The gap this study fills:</b> a no-questioning control in both reading and listening, so you can see whether questioning helps at all.`,extras:[]});
})();

/* ---------- step 4 · Experiment 1 design ---------- */
(function(){
const R=[
 {k:'w',ic:'👧',c:['In Experiment 1, Noor reads two stories and listens to','two, with questions during two of the four. (our example)'],q:'What is this kind of design called?',o:[['Within-subjects: every child','does every condition'],['Between-subjects:','one condition per child'],['A survey']],say:`<b>Within-subjects</b> (2 × 2): every child takes part in all four conditions, each with a different story, so each child is her own comparison.`},
 {k:'ls',ic:'🔀',c:['If every child did "reading with questions" first, a','tired child might score lower on the last story.'],q:'What did the authors do about order?',o:[['Counterbalanced with a','Latin square'],['Nothing'],['Always the same order']],say:`A <b>Latin square</b> counterbalanced the order of conditions and which story went with which condition: eight orders, children randomly assigned.`},
 {k:'iv',ic:'🎚️',c:['Modality and inference-stimulation were varied;','comprehension and cognitive load were measured.'],q:'Which are the independent variables?',o:[['Modality and','inference-stimulation'],['Comprehension and','cognitive load'],['Age and decoding']],say:`The <b>independent variables</b> are varied by the researchers (modality, questioning); the <b>dependent variables</b> are measured (comprehension, cognitive load).`},
 {k:'cm',ic:'📝',c:['After each story, the test leader asked six open questions:','two factual and four inference questions.'],q:'Which were analysed as "comprehension"?',o:[['Only the four inference','questions (0–4)'],['Only the factual','questions'],['All six together']],say:`Only the <b>four inference questions</b> (three text-connecting, one gap-filling), called "comprehension questions". Factual scores were reported but not analysed.`},
 {k:'cl',ic:'😌',c:['"How much effort did you invest in understanding the','narrative?" on a picture scale with a movable pointer.'],q:'What does this measure?',o:[['Cognitive load, as mental','effort from 1 to 9'],['Decoding speed'],['Enjoyment of','the story']],say:`<b>Cognitive load</b>, measured as invested <b>mental effort</b> (1 = very little, 9 = very much; Paas, 1992), with pictures of a girl at each end.`},
 {k:'h',ic:'📈',c:['H2a: questions lower comprehension when reading.','H2b: questions raise comprehension when listening.'],q:'What pattern do they predict together?',o:[['An interaction: the effect of','questions depends on modality'],['Two main effects only'],['No difference at all']],say:`An <b>interaction</b>: questions push reading down and listening up, so the two lines go in opposite directions. This is the key test of the whole idea.`}];
SEQ('dsnScene','dsnOut',{title:'Experiment 1: the design',hook:'Hook: every child, every condition',unit:'Card',
 draw(S){let s=`<text x="170" y="64" ${mid} font-size="11" font-weight="700" fill="#6b7280">with questions</text><text x="300" y="64" ${mid} font-size="11" font-weight="700" fill="#6b7280">without questions</text>`;
  [['📖 reading','#34466b','#e3ecf7'],['🎧 listening','#2f8a57','#e2f1e6']].forEach((m,i)=>{const y=72+i*56;s+=`<text x="40" y="${y+30}" ${mid} font-size="11" font-weight="700" fill="${m[1]}">${m[0]}</text>`;[0,1].forEach(j=>{const on=DONE(S,'w');s+=BX(110+j*130,y,120,46,on?m[2]:'#fff',on?m[1]:'#c9cfd9',1.4,10)+`<text x="${170+j*130}" y="${y+28}" ${mid} font-size="11" fill="${on?'#2f3542':'#9aa3ad'}">${on?(j?'story '+(i*2+2):'story '+(i*2+1)+' + ❓'):'?'}</text>`})});
  s+=DONE(S,'ls')?`<text x="240" y="200" ${mid} font-size="10.5" fill="#6b7280">order and stories counterbalanced (Latin square)</text>`:'';
  [['iv','IV: modality, questioning'],['cm','DV: 4 inference questions'],['cl','DV: mental effort 1–9']].forEach((p,i)=>{const on=DONE(S,p[0]);s+=PIL(386,60+i*34,240,on?p[1]:'?',on?'#a8854a':'#b0b6bf',on?'#f6eedd':'#fff')});
  const h=DONE(S,'h');s+=BX(386,166,240,72,'#fff','#c9cfd9',1.2,10)+`<text x="506" y="180" ${mid} font-size="10.5" font-weight="700" fill="#34466b">predicted (illustrative)</text>`;
  if(h)s+=`<path d="M420 226 L590 196" stroke="#2f8a57" stroke-width="2.5"/><path d="M420 200 L590 228" stroke="#34466b" stroke-width="2.5"/><text x="420" y="234" font-size="9.5" fill="#6b7280">no Q</text><text x="565" y="234" font-size="9.5" fill="#6b7280">Q</text><text x="595" y="198" font-size="9.5" fill="#2f8a57">🎧</text><text x="595" y="232" font-size="9.5" fill="#34466b">📖</text>`;else s+=`<text x="506" y="212" ${mid} font-size="11" fill="#9aa3ad">?</text>`;
  s+=`<text x="320" y="252" ${mid} class="t-s">N = 40 second graders · 2 × 2 within-subjects · pp. 2205–2210</text>`;return s},
 rounds:R,end:['Every child did all four conditions; comprehension was measured with inference','questions afterwards, load with a mental effort scale; the key test is an interaction.'],
 endOut:`<b>🏁 Four hypotheses:</b> H1 listening better; H2a questions hurt reading; H2b questions help listening; H3 reading more effort; H4 questions more effort.`,extras:[]});
})();

/* ---------- step 5 · Experiment 1 results ---------- */
(function(){
const R=[
 {k:'d',ic:'🔤',c:['After 18 months of school, the expected DLE-score was 18.','These children averaged…'],q:'Predict.',o:[['22.83: early third-grade level'],['9.90: below expected'],['18: exactly expected']],say:`<b>22.83</b> (range 7 to 55): considerably higher than expected, more typical of the start of third grade. They were tested at the end of second grade.`},
 {k:'c',ic:'📝',c:['Comprehension (0–4) across the four conditions.'],q:'What did the ANOVA find?',o:[['No significant effects at all,','not even the interaction'],['Listening clearly higher'],['Questions clearly helped','listening']],say:`Reading 2.74 vs listening 2.61 (p = .374); questions 2.68 vs none 2.67 (p = .914); interaction p = .182. H1, H2a and H2b <b>not supported</b>.`},
 {k:'l',ic:'😌',c:['Cognitive load (1–9) across the four conditions.'],q:'Which effect was significant?',o:[['Questions raised mental effort'],['Reading raised mental effort'],['Nothing was significant']],say:`Questions 2.35 vs none 1.89: F(1, 39) = 11.84, <b>p = .001</b>. Reading 2.08 vs listening 2.16 did not differ. Only H4 supported.`},
 {k:'x',ic:'💡',c:['Why did listening not make a difference?'],q:'What was the authors\' explanation?',o:[['The children decoded well, so','the stories were easy to read'],['The recordings were','too fast'],['Listening is always','harder than reading']],say:`The children decoded at an early third-grade level, so second-grade stories were relatively easy and reading did not take much effort; the low effort ratings fit this. Next: test younger children.`}];
SEQ('e1Scene','e1Out',{title:'Experiment 1: Table 1',hook:'Hook: more effort, same understanding',unit:'Question',
 draw(S){let s=GB(14,52,300,180,'Comprehension (0–4)',[2.68,2.80,2.69,2.54],4,DONE(S,'c'),v=>v.toFixed(2));
  s+=GB(326,52,300,180,'Cognitive load (1–9)',[2.18,1.98,2.53,1.80],4,DONE(S,'l'),v=>v.toFixed(2));
  s+=`<text x="320" y="248" ${mid} class="t-s">${DONE(S,'d')?'Decoding: DLE 22.83, early third-grade level · ':''}N = 40 · Table 1, p. 2210</text>`;return s},
 rounds:R,end:['Questions made the task more effortful (p = .001), but comprehension','did not change; reading and listening did not differ.'],
 endOut:`<b>🏁 Reading the table:</b> the comprehension bars are almost level; in the load chart the "with Q" bars are higher in both modalities. Note: the load scale goes to 9; the chart shows 0 to 4 to make the small values visible.`,extras:[]});
})();

/* ---------- step 6 · Experiment 2 ---------- */
(function(){
const R=[
 {k:'d',ic:'🧒',c:['Experiment 2 tested children at the start of second grade.','Their DLE-score after 9–10 months of school was…'],q:'Predict.',o:[['9.90: at the expected level'],['22.83: well above'],['2: far below']],say:`<b>9.90</b>: at the expected level. These children really were beginning readers.`},
 {k:'v',ic:'✅',c:['The comprehension test was correlated with the school\'s','standardized reading comprehension test (Cito).'],q:'What does a correlation of r = .67 show here?',o:[['The test seems to measure','reading comprehension (validity)'],['Children improved','over time'],['Listening is easier']],say:`Evidence for <b>validity</b>: r = .67 (reading conditions) and r = .51 (listening conditions) with the Cito test.`},
 {k:'lm',ic:'😌',c:['Cognitive load: reading versus listening.'],q:'Predict for these younger readers.',o:[['Reading higher (3.59 vs 2.39)'],['Listening higher (3.59 vs 2.39)'],['No difference (both about 2.4),','as in Experiment 1']],say:`Reading <b>3.59</b> vs listening <b>2.39</b>, p = .023: decoding cost these children effort. H3 supported this time. Questions also raised load (3.23 vs 2.75, p = .039).`},
 {k:'c',ic:'📝',c:['Comprehension (0–4): reading versus listening, with','and without questions.'],q:'What did the ANOVA find?',o:[['Still no significant effects'],['Listening clearly better'],['Questions hurt reading,','helped listening']],say:`Modality p = .855, questioning p = .579, interaction p = .153: <b>no significant effects</b>. Reading was more effortful, but not enough to impair comprehension (the authors' reading).`},
 {k:'t',ic:'🔍',c:['Children without questions during the story are later asked:','"How come Stef saw Luuk?"'],q:'Why might this hide an effect of questioning?',o:[['The test itself prompts the','inference for every child'],['The question is','too hard'],['Children forget','the story']],say:`The open test questions target the same causal links, so children without questioning can make the inference <b>at the test</b>. Free recall does not prompt inferences (van den Broek et al., 2001; 2011).`}];
SEQ('e2Scene','e2Out',{title:'Experiment 2: younger readers',hook:'Hook: reading got harder, understanding did not change',unit:'Question',
 draw(S){let s=GB(14,52,300,180,'Load, Exp 2 (1–9)',[3.91,3.27,2.55,2.23],5,DONE(S,'lm'),v=>v.toFixed(2));
  s+=GB(326,52,300,180,'Comprehension, Exp 2 (0–4)',[1.92,2.11,2.25,1.86],4,DONE(S,'c'),v=>v.toFixed(2));
  s+=`<text x="320" y="248" ${mid} class="t-s">${DONE(S,'d')?'DLE 9.90 (expected level) · ':''}${DONE(S,'v')?'validity r = .67 / .51 · ':''}N = 18 · Table 2, p. 2213</text>`;return s},
 rounds:R,end:['Younger readers found reading more effortful than listening, but comprehension','still did not differ: maybe the test prompted the inferences for everyone.'],
 endOut:`<b>🏁 Compare with Experiment 1:</b> load for reading jumped from about 2 to about 3.6, listening stayed low. Our note: the comprehension means look like the predicted crossing, but with 18 children the interaction was not significant.`,extras:[]});
})();

/* ---------- step 7 · Experiment 3 ---------- */
(function(){
const R=[
 {k:'b',ic:'👥',c:['In Experiment 3, children were randomly assigned to a','questioning group (30) or a no-questioning group (28).'],q:'What kind of variable is questioning now?',o:[['Between-subjects'],['Within-subjects'],['A covariate']],say:`<b>Between-subjects</b>, to match van den Broek et al. (2001). Modality stayed within-subjects: every child read two stories and heard two.`},
 {k:'iu',ic:'💬',c:['A story has 30 idea units. Ayla recalls 9 of them.','(our example)'],q:'What is her total recall score?',o:[['0.30'],['9'],['0.09']],say:`<b>Total recall</b> = recalled idea units ÷ all idea units = 9 ÷ 30 = <b>0.30</b>. Idea units are subject-verb clauses (Trabasso &amp; van den Broek, 1985).`},
 {k:'eq',ic:'⚖️',c:['Decoding 2.98 vs 3.39; reading comprehension 3.59 vs 3.64;','all differences between the groups not significant.'],q:'What does this tell you?',o:[['Randomization worked: the','groups were comparable'],['The questioning group','was weaker'],['Questioning improved','decoding']],say:`The groups were <b>comparable</b> (Table 3). Reading comprehension skill was still added as a <b>covariate</b> because it correlated with recall.`},
 {k:'tr',ic:'📉',c:['Total recall: questioning group versus no-questioning group.'],q:'Predict.',o:[['Questioning lower (0.29 vs 0.37)'],['Questioning higher (0.37 vs 0.29)'],['No difference (both 0.33)']],say:`Questioning <b>0.29</b> vs no questioning <b>0.37</b>, p = .023, in <b>both</b> reading and listening. No interaction (p = .363). Opposite to the prediction for listening.`},
 {k:'qr',ic:'🎧',c:['Question-related recall: reading versus listening.'],q:'Which was higher?',o:[['Listening (0.41 vs 0.37)'],['Reading (0.41 vs 0.37)'],['Equal (both 0.39)']],say:`Listening <b>0.41</b> vs reading <b>0.37</b>, p = .028, regardless of questioning. Load: no significant differences.`},
 {k:'ex',ic:'🔦',c:['Why did questioned children recall less of the story?'],q:'Which explanation do the authors find most likely?',o:[['They focused on question-relevant','information and left out the rest'],['They had already said it,','so did not repeat it'],['They were more tired']],say:`If they skipped what they had already said, question-related recall would drop, and it did not. More likely, they <b>focused on question-relevant information</b> and left out other parts.`}];
SEQ('e3Scene','e3Out',{title:'Experiment 3: free recall',hook:'Hook: questions as a spotlight',unit:'Question',
 draw(S){let s=GB(14,52,300,180,'Total recall (proportion)',[0.30,0.36,0.29,0.38],0.5,DONE(S,'tr'),v=>v.toFixed(2));
  s+=GB(326,52,300,180,'Question-related recall',[0.36,0.39,0.38,0.43],0.5,DONE(S,'qr'),v=>v.toFixed(2));
  s+=`<text x="320" y="248" ${mid} class="t-s">${DONE(S,'b')?'Questioning between subjects (30 vs 28) · ':''}${DONE(S,'iu')?'recall = idea units ÷ total · ':''}N = 58 · Table 4, p. 2218</text>`;return s},
 rounds:R,end:['With free recall, questions lowered total recall in both reading and listening;','listening helped question-related recall a little.'],
 endOut:`<b>🏁 The main finding of the reading:</b> compared with no questions, questions during the story did not help, and with free recall they even reduced how much of the story children recalled.`,extras:[]});
})();

/* ---------- step 8 · general discussion ---------- */
(function(){
const R=[
 {k:'a',ic:'🧩',c:['Across all three experiments, was the predicted interaction','(questions hurt reading, help listening) found?'],q:'Choose.',o:[['No, in none of the three'],['Yes, in Experiment 3'],['Yes, in all three']],say:`<b>No</b>: in none of the experiments. Questioning was not beneficial in reading or in listening, compared with no questions.`},
 {k:'b',ic:'🔗',c:['Children who answered the questions during the story well…'],q:'…did they understand the story better afterwards?',o:[['Not necessarily: the correlations','were mostly weak'],['Yes, always strongly'],['No, they did worse']],say:`Only Experiment 1 showed a medium correlation (r = .44); in Experiments 2 and 3 it was weak and not significant. Children may not have transferred the questions to the test.`},
 {k:'c',ic:'↩️',c:['Which change do the authors (and the iLC framework)','suggest could make questioning work?'],q:'Choose.',o:[['Let children go back in the story,','and give feedback on answers'],['Ask more questions','per fragment'],['Use longer stories']],say:`Going back would let children search for the causal links; the iLC framework says questioning helps with <b>scaffolding and feedback</b> (Butterfuss et al., 2021).`},
 {k:'d',ic:'🇳🇱',c:['Why might Dutch children show no listening advantage, while','English-speaking children in other studies did?'],q:'Choose the authors\' explanation.',o:[['Dutch spelling is transparent,','so decoding is mastered earlier'],['Dutch stories','are shorter'],['Dutch children','listen less']],say:`Dutch has a <b>transparent orthography</b>: letters map consistently onto sounds, so decoding is learned earlier than in a <b>deep orthography</b> such as English.`},
 {k:'e',ic:'🎧',c:['Is listening simply easier than reading?'],q:'What do the authors point out?',o:[['Speech is transient: listeners','must hold it in working memory'],['Listening is always','easier'],['Listening needs','decoding too']],say:`Spoken text is <b>transient</b>: you must keep earlier information active in working memory, so some local inferences may be easier when reading (Freed &amp; Cain, 2021).`}];
SEQ('gdScene','gdOut',{title:'What the three experiments add up to',hook:'Hook: asking is not yet teaching',unit:'Card',
 draw(S){return ROWS(S,[['a','🧩 All three','no interaction, no benefit; effort up in Exp 1 and 2','#34466b','#e3ecf7',150,'overall: ?'],['b','🔗 The link','answering well ≠ understanding better (weak r)','#c0392b','#fbecea',150,'why it failed 1: ?'],['c','↩️ Missing','going back, feedback, scaffolding, more sessions','#2f8a57','#e2f1e6',150,'why it failed 2: ?'],['d','🇳🇱 Dutch','transparent spelling: decoding learned early','#a8854a','#f6eedd',150,'why no modality effect 1: ?'],['e','🎧 Speech','transient: holding it in working memory','#6d5a9e','#efeaf7',150,'why no modality effect 2: ?']],56,32,6)+`<text x="320" y="252" ${mid} class="t-s">General discussion, pp. 2219–2223</text>`},
 rounds:R,end:['Listening is not necessarily an easier context to practise inference-making;','questioning may need going back, feedback and practice to work.'],
 endOut:`<b>🏁 The verdict:</b> with a no-questioning control in both modalities, inferential questions during the story did not improve comprehension of beginning readers, in reading or in listening.`,extras:[]});
})();

Object.assign(TT,{
'r-inf-1':{fit:'The theme asks what reading comprehension takes and how to support it. This step names its cornerstone, inference-making, and why beginning readers struggle with it.',
 key:'An inference fills in what the text does not say: <b>text-connecting</b> (text + text) or <b>gap-filling</b> (text + background knowledge). Beginning readers make fewer because decoding uses their resources.',
 think:'A connect-the-dots drawing: the text gives the dots, the reader draws the lines. A child busy finding each dot has no hand free to draw.',
 tip:'Expect a question that gives a story question and asks its type: literally in the text (factual), combining text parts (text-connecting), or adding knowledge (gap-filling).'},
'r-inf-2':{fit:'The theme asks whether other media than text can support comprehension. This step gives the two ideas behind using listening.',
 key:'Inference is a <b>modality-independent</b> skill (iLC), and reading = decoding × language comprehension (<b>Simple View</b>), so listening skips decoding and should free resources.',
 think:'Learning to cook with ingredients already chopped: you can focus on the recipe, because the knife work is done for you.',
 tip:'Know the Simple View of Reading (Hoover &amp; Gough, 1990) and that listening comprehension runs ahead of reading comprehension in the first grades.'},
'r-inf-3':{fit:'The theme asks how inference-making can be stimulated. This step shows what earlier studies found, and what they could not show.',
 key:'Questions during reading hurt fourth graders but helped college students; questions during listening beat questions after; but no study had a <b>no-questioning control</b>.',
 think:'Proving that a medicine works better in the morning than at night does not prove it works at all: you need a group without the medicine.',
 tip:'Name the missing comparison: a control condition without questions, in both reading and listening. That is what this study adds.'},
'r-inf-4':{fit:'The theme\'s question needs a fair test. This step shows how Experiment 1 was built.',
 key:'A 2 × 2 <b>within-subjects</b> design (reading or listening × questions or not), counterbalanced with a Latin square; comprehension = four inference questions; load = mental effort 1–9.',
 think:'A taste test where every judge tastes all four dishes, in a different order, instead of each judge tasting only one.',
 tip:'Separate independent variables (modality, questioning) from dependent variables (comprehension, cognitive load), and know that the key prediction was an interaction.'},
'r-inf-5':{fit:'The theme asks whether listening helps young readers. Experiment 1 gives the first answer: not for these children.',
 key:'Only <b>questions raised load</b> (2.35 vs 1.89); comprehension showed no effects; the children decoded at an early third-grade level (DLE 22.83).',
 think:'Testing whether training wheels help on a bike path, with children who can already ride: you will not see a difference.',
 tip:'When a result is null, look for the authors\' explanation: here, decoding was too good for the second-grade stories.'},
'r-inf-6':{fit:'The theme asks what decoding demands of beginning readers. Experiment 2 shows the load difference appear.',
 key:'With younger readers (DLE 9.90), <b>reading took more effort</b> than listening (3.59 vs 2.39), yet comprehension still did not differ; the test may have prompted inferences for everyone.',
 think:'An exam that asks "why did the tree matter?" gives every student the hint, whether or not they thought about it while reading.',
 tip:'Compare Experiments 1 and 2: same design, different sample; reading now took more effort than listening, and comprehension scores were lower overall, but still no effect of questioning or modality.'},
'r-inf-7':{fit:'The theme asks how to support comprehension. Experiment 3 shows that the questions may even narrow it.',
 key:'With <b>free recall</b> and questioning between subjects, questions lowered total recall (0.29 vs 0.37) in both modalities; listening raised question-related recall (0.41 vs 0.37).',
 think:'A torch in a dark room: what it lights up you remember, the rest of the room stays dark.',
 tip:'Know how recall was scored (idea units ÷ total) and why the groups were checked for comparability (between-subjects design).'},
'r-inf-8':{fit:'The theme asks whether listening and other media help comprehension. This reading\'s answer: not by simply asking questions while children listen.',
 key:'No interaction in any experiment; questioning raised effort (Experiments 1 and 2) but not comprehension. Possible fixes: going back, <b>feedback</b>, scaffolding, more sessions, self-questioning.',
 think:'A coach who only asks "why did you miss?" during the match, without showing the replay or explaining, will not make the player better.',
 tip:'Link to reading 2: the iLC framework says questioning works with scaffolding and feedback, which this study did not include.'}
});
Object.assign(GLOSS,{
infm:['Inference-making','Identifying implicit relations between parts of a text, and between the text and background knowledge (Cain &amp; Oakhill, 1999).'],
tcon5:['Text-connecting inference','An inference that combines two pieces of information that are both in the text.'],
gapf:['Gap-filling inference','An inference that combines information in the text with the reader\'s background knowledge.'],
deco:['Decoding','Converting written letters or words into sounds and words; a basic reading skill.'],
svr:['Simple View of Reading','Reading comprehension is the product of decoding and language comprehension (Hoover &amp; Gough, 1990).'],
iLC:['iLC framework','The inferential Language Comprehension framework: language comprehension rests on a general inference skill that transfers across media (Kendeou et al., 2020).'],
cload:['Cognitive load','The load a task places on a person\'s cognitive system; here measured as invested mental effort on a 1 to 9 scale.'],
wsub:['Within-subjects','A design in which every participant takes part in every condition.'],
bsub:['Between-subjects','A design in which different participants take part in different conditions.'],
frec:['Free recall','Telling everything you remember about a text without prompts; scored as the proportion of idea units recalled.'],
orth:['Transparent orthography','A spelling system in which letters map consistently onto sounds, such as Dutch; English has a deep orthography.']
});
