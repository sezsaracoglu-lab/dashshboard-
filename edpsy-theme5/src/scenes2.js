/* ================= THEME 5 · READING 2 · THE iLC FRAMEWORK (Kendeou et al., 2020) ================= */
const BIN2=(S,R,keys,labs,subs,cols,fills,y0,hh)=>{let s='';const pick=S.r&&S.r.pick&&!S.ans&&!S.end,w=keys.length===2?300:196,gap=keys.length===2?312:208;
 keys.forEach((k,i)=>{const x=14+i*gap,items=R.filter(r=>r.pick===k&&(S.got[r.k]||S.end));
  s+=`<g ${S.z(k)}>`+BX(x,y0,w,hh,fills[i],pick?'#34466b':cols[i],pick?2:1.6,14,pick?'stroke-dasharray="6 4"':'')+`<text x="${x+w/2}" y="${y0+22}" ${mid} font-weight="700" font-size="12.5" fill="${cols[i]}">${labs[i]}</text>`+(subs?`<text x="${x+w/2}" y="${y0+38}" ${mid} class="t-s">${subs[i]}</text>`:'')+items.map((r,j)=>`<text x="${x+w/2}" y="${y0+(subs?58:48)+j*18}" ${mid} font-size="10.8" fill="#2f3542">${r.ic} ${r.lab}</text>`).join('')+`</g>`});return s};

/* ---------- step 1 · decoding vs language comprehension ---------- */
(function(){
const R=[
 {k:'a',ic:'🔊',lab:'phonological awareness',c:['Hearing that "cat" has three sounds: c-a-t.'],pick:'dec',cue:'Tap the side of the Simple View it belongs to',say:`<b>Decoding:</b> phonological awareness is one of the skills needed to decipher written code.`},
 {k:'b',ic:'🧩',lab:'inference-making',c:['Working out why the boy in the story is crying.'],pick:'lan',cue:'Tap the side of the Simple View it belongs to',say:`<b>Language comprehension:</b> inference-making builds the coherent mental representation. The authors call it a fundamental skill.`},
 {k:'c',ic:'🔤',lab:'word recognition',c:['Seeing the written word "house" and knowing it at once.'],pick:'dec',cue:'Tap the side of the Simple View it belongs to',say:`<b>Decoding:</b> word recognition, like orthographic processing (knowing how words are spelled), turns print into words.`},
 {k:'d',ic:'🗺️',lab:'building a situation model',c:['Picturing in your head who did what, where and why.'],pick:'lan',cue:'Tap the side of the Simple View it belongs to',say:`<b>Language comprehension:</b> the coherent mental model of what the text is about, linking text and background knowledge (Construction-Integration model).`},
 {k:'e',ic:'✏️',lab:'orthographic processing',c:['Knowing that "night" is spelled with -ight.'],pick:'dec',cue:'Tap the side of the Simple View it belongs to',say:`<b>Decoding:</b> orthographic processing is knowledge of how words are written.`},
 {k:'g',ic:'🎯',c:['Inference-making is on the language side, not the','decoding side.'],q:'What does iLC conclude from this?',o:[['It can be trained without text,','alongside decoding'],['It can be trained only once','decoding is fluent'],['It is best trained by','practising decoding first']],say:`Because inference belongs to language comprehension, it can be trained <b>concurrently with</b>, not after, decoding, using visual narratives.`}];
SEQ('cvScene','cvOut',{title:'Two sides of reading',hook:'Hook: inference sits on the language side',unit:'Skill',
 draw(S){let s=BIN2(S,R,['dec','lan'],['🔤 Decoding','👂 Language comprehension'],['deciphering written code','building a coherent mental model'],['#34466b','#2f8a57'],['#e3ecf7','#e2f1e6'],56,140);
  s+=`<text x="320" y="216" ${mid} font-size="20" font-weight="700" fill="#c9a96e">×</text>`;
  s+=`<text x="320" y="240" ${mid} class="t-s">${DONE(S,'g')?'Train comprehension concurrently with decoding, using visual narratives':'Simple View of Reading (Gough &amp; Tunmer, 1986), p. 257'}</text>`;return s},
 rounds:R,end:['Inference-making belongs to language comprehension, so it can be','trained before and alongside decoding.'],
 endOut:`<b>🏁 The goal of iLC:</b> evidence-based ways to improve reading comprehension by teaching comprehension skills concurrently with decoding, with static and dynamic visual narratives.`,extras:[]});
})();

/* ---------- step 2 · Figure 1 ---------- */
(function(){
const N=[['q','❓ Questioning',60,150],['ac','activation',200,95],['in','integration',330,150],['inf','inference',460,150],['co','comprehension',575,150]];
const R=[
 {k:'q',ic:'🎬',c:['Yara (6) watches a short film: Omar\'s ice cream drips','in the sun. The agent asks: "Why did the ice cream drip?"'],q:'What is the first thing the question does?',o:[['It cues activation of the','information she needs'],['It integrates the information','for her'],['It gives her feedback on','her inference']],say:`Questioning <b>cues activation</b>: it brings the needed information (information A and B in Figure 1) to mind (Graesser &amp; Franklin, 1990).`},
 {k:'ac',ic:'🧠',c:['Yara remembers the bright sun, but says: "Because Omar','is sad."'],q:'Where did the inference break down?',o:[['Integration: the sun was active,','but not linked to the dripping'],['Activation: the sun never','came to mind'],['Questioning: the question','cued the wrong scene']],say:`Activation happened, <b>integration</b> did not: activation does not guarantee integration.`},
 {k:'sc',ic:'🪜',c:['What does Figure 1 prescribe after an incorrect answer?'],q:'Choose.',o:[['Explanatory feedback plus','scaffolding'],['Only telling her the','correct answer'],['Asking a new, easier','question instead']],say:`If the inference fails, the child gets <b>explanatory feedback</b> along with <b>scaffolding</b> designed to support activation and integration.`},
 {k:'in',ic:'🔗',c:['The agent asks: "What does the sun do to ice cream?"','Yara: "It melts it! That\'s why it dripped!"'],q:'What comes next in Figure 1?',o:[['Explanatory feedback that','validates the inference'],['A further scaffold, to','be sure'],['The next question, without','any feedback']],say:`A correct inference is <b>validated by explanatory feedback</b>, and it feeds the coherent mental model: comprehension.`},
 {k:'gen',ic:'🌐',c:['The same loop is drawn for text, for picture books and','for films.'],q:'Why?',o:[['One general inference skill','across media'],['Each medium needs its','own inference skill'],['Visual media need no','inferences']],say:`The core claim: language comprehension depends on a <b>general inference skill</b> that can transfer across contexts and media.`}];
SEQ('ilcScene','ilcOut',{title:'Figure 1: the inference loop',hook:'Hook: a question is only the first arrow',unit:'Card',
 draw(S){let s=`<text x="320" y="60" ${mid} font-size="11" fill="#6b7280">media: text · static visual · dynamic visual</text>`;
  const on={q:DONE(S,'q'),ac:DONE(S,'q'),in:DONE(S,'in'),inf:DONE(S,'in'),co:DONE(S,'in')};
  s+=`<path d="M110 150 L180 100" stroke="${on.ac?'#34466b':'#c9cfd9'}" stroke-width="2.2"/><path d="M110 150 L180 200" stroke="${on.ac?'#34466b':'#c9cfd9'}" stroke-width="2.2"/><path d="M265 100 L300 140" stroke="${on.in?'#34466b':'#c9cfd9'}" stroke-width="2.2"/><path d="M265 200 L300 160" stroke="${on.in?'#34466b':'#c9cfd9'}" stroke-width="2.2"/><path d="M385 150 L415 150" stroke="${on.inf?'#2f8a57':'#c9cfd9'}" stroke-width="2.2"/><path d="M510 150 L530 150" stroke="${on.co?'#2f8a57':'#c9cfd9'}" stroke-width="2.2"/>`;
  s+=BX(14,132,96,36,on.q?'#f6eedd':'#fff',on.q?'#c9a96e':'#c9cfd9',1.5,10)+`<text x="62" y="155" ${mid} font-size="11" font-weight="700" fill="#a8854a">❓ Questioning</text>`;
  [['information A',100],['information B',200]].forEach(p=>{s+=BX(180,p[1]-16,85,32,on.ac?'#e3ecf7':'#fff',on.ac?'#34466b':'#c9cfd9',1.3,10)+`<text x="222" y="${p[1]+4}" ${mid} font-size="10" fill="#34466b">${on.ac?p[0]:'?'}</text>`});
  s+=`<text x="222" y="72" ${mid} font-size="9.8" fill="#6b7280">activation</text>`;
  s+=BX(300,134,85,32,on.in?'#e3ecf7':'#fff',on.in?'#34466b':'#c9cfd9',1.3,10)+`<text x="342" y="155" ${mid} font-size="10.5" fill="#34466b">integration</text>`;
  s+=BX(415,134,95,32,on.inf?'#e2f1e6':'#fff',on.inf?'#2f8a57':'#c9cfd9',1.3,10)+`<text x="462" y="155" ${mid} font-size="10.5" fill="#2f8a57">inference ✓</text>`;
  s+=BX(530,134,96,32,on.co?'#e2f1e6':'#fff',on.co?'#2f8a57':'#c9cfd9',1.3,10)+`<text x="578" y="155" ${mid} font-size="10.5" font-weight="700" fill="#2f8a57">comprehension</text>`;
  const sc=DONE(S,'sc');s+=BX(290,200,230,36,sc?'#fbecea':'#fff',sc?'#c0392b':'#c9cfd9',1.3,10)+`<text x="405" y="222" ${mid} font-size="10.5" fill="${sc?'#c0392b':'#9aa3ad'}">${sc?'✗ incorrect → scaffolding + feedback ↺':'if incorrect: ?'}</text>`;
  if(DONE(S,'ac'))s+=`<text x="342" y="125" ${mid} font-size="9.8" fill="#c0392b">Yara: integration failed</text>`;
  s+=`<text x="320" y="252" ${mid} class="t-s">${DONE(S,'gen')?'One general inference skill across media · ':''}Figure 1, p. 258 (redrawn)</text>`;return s},
 rounds:R,end:['Questioning activates, scaffolding and feedback support integration, and a','validated inference builds comprehension, in any medium.'],
 endOut:`<b>🏁 The three principles:</b> inference skills can be developed without reading, can transfer across media, and can be improved by questioning with scaffolding and feedback.`,extras:[]});
})();

/* ---------- step 3 · where inferences fail ---------- */
(function(){
const R=[
 {k:'a',ic:'🐧',lab:'never heard that penguins can\'t fly',c:['Story: "The penguin stood at the cliff edge and looked down','sadly." Lucas cannot say why. He did not know penguins can\'t fly.'],pick:'act',cue:'Tap where the inference failed',say:`<b>Activation failed, lack of knowledge:</b> the needed information is not in long-term memory to be activated.`},
 {k:'b',ic:'🧠',lab:'knows it, says it, still misses why',c:['Asked "can penguins fly?", Noor says no. Asked why the penguin','looked sad at the cliff, she says: "Maybe it was cold."'],pick:'int',cue:'Tap where the inference failed',say:`<b>Integration failed:</b> the information was available, but not connected. Readers differ in how much they integrate available information (Cain et al., 2001).`},
 {k:'c',ic:'📚',lab:'too much to hold at once',c:['In a long, fast story, Sami cannot keep the early detail in','mind while taking in the new events on page five.'],pick:'act',cue:'Tap where the inference failed',say:`<b>Activation failed, working memory:</b> the earlier information was not reactivated, which blocks integration.`},
 {k:'d',ic:'🔑',lab:'knows it, but it doesn\'t come up',c:['Maria learned about penguins last year, and would know it if','asked, but it simply does not come to mind while she reads.'],pick:'act',cue:'Tap where the inference failed',say:`<b>Activation failed, knowledge accessibility:</b> the knowledge exists but is not accessible at that moment.`},
 {k:'s',ic:'📏',c:['Reading for fun before bed, Emma accepts "the dog ran away"','without asking why. For a test, she looks for the reason.'],q:'Which concept explains the difference?',o:[['Standards of coherence'],['Working memory capacity'],['Knowledge accessibility']],say:`<b>Standards of coherence</b>: a reader\'s criteria for "understood enough", which vary with the reader, text, context and task (van den Broek et al., 2011; Snow, 2002).`}];
SEQ('failScene','failOut',{title:'Where did the inference break?',hook:'Hook: knowing is not connecting',unit:'Case',
 draw(S){let s=BIN2(S,R,['act','int'],['⚡ Activation failed','🔗 Integration failed'],['information not brought to mind','information active, not connected'],['#c0392b','#34466b'],['#fbecea','#e3ecf7'],56,150);
  s+=`<text x="320" y="230" ${mid} class="t-s">${DONE(S,'s')?'📏 standards of coherence: how much understanding the reader aims for':'Activation does not guarantee integration'}</text><text x="320" y="250" ${mid} class="t-s">Section 2.1, pp. 258–259</text>`;return s},
 rounds:R,end:['Activation fails through missing knowledge, poor access or working memory;','integration fails when available information is not connected.'],
 endOut:`<b>🏁 Why it matters:</b> the kind of failure tells you the kind of help. Missing knowledge needs knowledge; missing connections need prompts to integrate. iLC\'s scaffolding targets both.`,extras:[]});
})();

/* ---------- step 4 · general skill ---------- */
(function(){
const R=[
 {k:'a',ic:'👶',c:['At what age do children begin to infer relations between','sequences of events?'],q:'Choose.',o:[['About age 2'],['About age 6'],['About age 8']],say:`<b>Two-year-olds</b> infer relations between event sequences (Bauer, 2007). Infants already infer from what they see and hear.`},
 {k:'b',ic:'🧠',lab:'mental model building',c:['Building a coherent mental model of the events.'],pick:'back',cue:'Tap: shared across media, or medium-specific?',say:`<b>Back-end, shared:</b> understanding any medium means building a coherent representation with many of the same processes.`},
 {k:'c',ic:'👀',lab:'where the eyes go in a film',c:['In a film with short shots and lots of motion, everyone looks','at the same spot at the same time.'],pick:'front',cue:'Tap: shared across media, or medium-specific?',say:`<b>Front-end, medium-specific:</b> <b>attentional synchrony</b> (Loschky et al.), part of attentional selection, which varies across media.`},
 {k:'d',ic:'🌉',lab:'bridging between panels',c:['Connecting comic panel 1 to panel 2, like bridging between','two sentences.'],pick:'back',cue:'Tap: shared across media, or medium-specific?',say:`<b>Back-end, shared:</b> the mapping between panels or shots is akin to bridging inferences in text. Magliano et al. (2013) call inferences a key back-end process.`},
 {k:'e',ic:'🔍',lab:'extracting information',c:['Picking letters off a page versus picking objects out of','a picture.'],pick:'front',cue:'Tap: shared across media, or medium-specific?',say:`<b>Front-end, medium-specific:</b> information extraction differs a lot between media.`},
 {k:'f',ic:'📰',c:['A child has never seen comics. She does not know two panels','side by side show events in order. (our example)'],q:'What does iLC say about this?',o:[['Fluency with visual stories','is a prerequisite'],['Pictures need no special','knowledge to follow'],['Visual stories should replace','text for her']],say:`Familiarity with the structure of visual narratives is an important <b>prerequisite</b> for using them to improve reading comprehension (Schwan &amp; Ildirar, 2010).`}];
SEQ('genScene','genOut',{title:'Same back end, different front end',hook:'Hook: one engine, different doors',unit:'Card',
 draw(S){let s=BIN2(S,R,['back','front'],['⚙️ Back-end (shared)','🚪 Front-end (per medium)'],['building the model, inferences','extraction, attentional selection'],['#2f8a57','#a8854a'],['#e2f1e6','#f6eedd'],56,120);
  const ages=[['infant','see, hear, faces'],['2 yr','event sequences'],['4–6 yr','causes and consequences'],['7–8 yr','picture sequences']];
  ages.forEach((a,i)=>{const on=DONE(S,'a'),x=24+i*152;s+=`<circle cx="${x+8}" cy="200" r="6" fill="${on?'#34466b':'#c9cfd9'}"/><text x="${x+20}" y="198" font-size="10.5" font-weight="700" fill="${on?'#34466b':'#9aa3ad'}">${a[0]}</text><text x="${x+20}" y="212" font-size="10" fill="${on?'#2f3542':'#9aa3ad'}">${on?a[1]:'?'}</text>`});
  s+=`<path d="M32 200 L500 200" stroke="#e8e1d3" stroke-width="1" stroke-dasharray="3 3"/><text x="320" y="246" ${mid} class="t-s">${DONE(S,'f')?'Fluency with visual stories is a prerequisite · ':''}Section 2.2, pp. 259–260</text>`;return s},
 rounds:R,end:['Inference develops early and shares its back end across media; the front','end differs, so a medium can help or hinder.'],
 endOut:`<b>🏁 Why this matters for modality:</b> changing the medium changes the front end (how information gets in), not the inference skill itself.`,extras:[]});
})();

/* ---------- step 5 · questioning, scaffolding, feedback ---------- */
(function(){
const R=[
 {k:'a',ic:'🧪',c:['Carnine et al. (1982), fifth graders: (A) prompts and questions','that lead students to the inference, or (B) just ask the question,','then give corrective feedback.'],q:'Which was more effective?',o:[['A: prompts that lead them','to the inference'],['B: asking, then giving','corrective feedback'],['No difference between','A and B']],say:`Leading students to the inference was <b>far more effective</b> than simply asking and correcting.`},
 {k:'b',ic:'🏫',c:['McKeown, Beck and Blake (2009), fifth-grade classrooms: content','questions, strategy prompts, or textbook (basal) questions.'],q:'Which approach won?',o:[['Questions about the content'],['Prompts to use strategies'],['Questions from the textbook']],say:`<b>Content-focused</b> questions, which focus attention on the information needed for a coherent mental model, beat the other two.`},
 {k:'c',ic:'🧒',c:['Alex over-relies on background knowledge while reading','(an "elaborator"). (McMaster et al., 2012)'],q:'Which question type helped readers like him?',o:[['Causal "why" questions'],['General connection prompts'],['"W" questions (who, what)']],say:`Elaborators responded better to <b>causal</b> questions, perhaps because these directed them back to relevant information in the text.`},
 {k:'d',ic:'🧒',c:['Mila only paraphrases the text, without making connections','(a "paraphraser").'],q:'Which question type helped readers like her?',o:[['General connection prompts'],['Causal "why" questions'],['"W" questions (who, what)']],say:`Paraphrasers responded better to <b>general</b> prompts, which pushed them to connect beyond the sentence they were reading.`},
 {k:'e',ic:'⏱️',c:['A child picks a wrong answer to a multiple-choice question.','Which feedback is best, according to McMaster et al. (2014, 2015)?'],q:'Choose.',o:[['Right away, help her find','the answer herself'],['Right away, tell her the','correct answer'],['Let her try the next item,','then review all answers']],say:`<b>Immediate scaffolded feedback</b> appeared more beneficial than direct feedback (just giving the answer); uncorrected wrong answers tend to be remembered (Butler &amp; Roediger, 2007).`}];
SEQ('qfScene','qfOut',{title:'What makes questioning work?',hook:'Hook: guide, focus, fit, correct now',unit:'Study',
 draw(S){return ROWS(S,[['a','🧪 Carnine 1982','lead students to the inference > ask and correct','#34466b','#e3ecf7',190,'study 1: ?'],['b','🏫 McKeown 2009','content questions > strategy prompts, textbook','#2f8a57','#e2f1e6',190,'study 2: ?'],['c','🧒 Elaborators','helped most by causal "why" questions','#a8854a','#f6eedd',190,'reader type 1: ?'],['d','🧒 Paraphrasers','helped most by general connection prompts','#a8854a','#f6eedd',190,'reader type 2: ?'],['e','⏱️ McMaster 2014–15','immediate scaffolded feedback > direct feedback','#6d5a9e','#efeaf7',190,'feedback: ?']],56,32,6)+`<text x="320" y="252" ${mid} class="t-s">Section 2.3, pp. 260–262</text>`},
 rounds:R,end:['Guide children to the inference, focus on content, fit the question to the','reader, and give immediate scaffolded feedback.'],
 endOut:`<b>🏁 Compare reading 1:</b> its questions came during the story but without scaffolding, feedback or going back. By iLC's own evidence, those were the parts that make questioning work.`,extras:[]});
})();

/* ---------- step 6 · Table 1 ---------- */
(function(){
const COLS=['📖 Text','🖼️ Picture book','🎬 Film'];
const ROW=[['an','Anaphoric','little difference','=','=','='],['br','Bridging','most in film, fewest in text','·','··','···'],['el','Elaborative','visuals may reduce central ones','···','··','··'],['em','Emotion','may be easier with images and sound','·','··','··']];
const R=[
 {k:'an',ic:'👤',c:['Anaphoric inference: knowing that the girl in panel 3 is the','same girl as in panel 1.'],q:'How much do media matter for this, according to Table 1?',o:[['Little difference between','media'],['Far more in films'],['Far more in text']],say:`<b>Anaphoric</b> inferences are routinely made and develop early (by age 6, the continuity constraint; Cohn, 2016), so affordances may matter little.`},
 {k:'br',ic:'🌉',c:['Bridging inference: connecting what happens now to something','earlier, with little background knowledge.'],q:'Which medium offers the most opportunities?',o:[['Film'],['Text'],['Picture book']],say:`For <b>bridging</b>, films may offer far more opportunities (dialogue, sound and image to connect) than picture books and texts, texts the fewest.`},
 {k:'el',ic:'📚',c:['Elaborative inference: connecting the current idea to','background knowledge.'],q:'What does Table 1\'s text predict for visual narratives?',o:[['Fewer central ones: pictures','may cue the knowledge'],['More central ones: pictures','add information'],['No difference from text']],say:`Pictures and sound can cue the background knowledge, which may <b>reduce</b> opportunities for central elaborative inferences, while adding non-central ones.`},
 {k:'em',ic:'😢',c:['Emotion inference: working out how a character feels.'],q:'Where is this easiest?',o:[['In visual narratives'],['In text'],['Equal in all media']],say:`<b>Emotion</b> inferences may be readily facilitated in picture books and films by images, sound and dialogue; in text they may demand more background knowledge.`},
 {k:'t',ic:'⚠️',c:['A classmate says: "Table 1 proves films produce more','bridging inferences."'],q:'What is the correct reply?',o:[['Table 1 holds tentative','predictions'],['Table 1 shows that text','produces more'],['Table 1 shows no differences','between media']],say:`The authors: there is little research on this, so the predictions "should be considered tentative" (p. 266).`}];
SEQ('affScene','affOut',{title:'Table 1: inference types across media',hook:'Hook: no medium is best for everything',unit:'Inference',
 draw(S){let s='';COLS.forEach((c,j)=>{s+=`<text x="${330+j*100}" y="64" ${mid} font-size="11" font-weight="700" fill="#6b7280">${c}</text>`});
  ROW.forEach((r,i)=>{const on=DONE(S,r[0]),y=74+i*38;s+=BX(14,y,612,32,on?'#fff':'#fff',on?'#c9a96e':'#e8e1d3',1.2,10)+`<text x="26" y="${y+20}" font-size="11.5" font-weight="700" fill="#34466b">${r[1]}</text><text x="120" y="${y+20}" font-size="10" fill="#6b7280">${on?r[2]:''}</text>`;
   [3,4,5].forEach((k,j)=>{s+=`<text x="${330+j*100}" y="${y+22}" ${mid} font-size="${r[k]==='='?14:18}" font-weight="700" fill="${on?'#2f8a57':'#c9cfd9'}">${on?r[k]:'?'}</text>`})});
  s+=`<text x="320" y="240" ${mid} class="t-s">Dots: our summary of the opportunities predicted · ${DONE(S,'t')?'tentative predictions, not findings · ':''}Table 1, p. 265</text>`;return s},
 rounds:R,end:['Media differ in unit of meaning, multimodality and vocabulary demands, so','each offers more opportunities for some inference types than others.'],
 endOut:`<b>🏁 Figure 2 in words:</b> one picture panel (a miner trapped under a fallen timber; then one outside, visibly relieved) conveys what text needs several sentences for, including the emotion. Unit of meaning and multimodality at work.`,extras:[]});
})();

/* ---------- step 7 · tools ---------- */
(function(){
const SEQS=[['a','first question'],['b','scaffold 1 (audio + visual)'],['c','scaffold 2 (audio + visual)'],['d','integrate the two scaffolds'],['e','ask the question again'],['f','answer + audio feedback']];
const R=[
 {k:'a',ic:'❓',c:['You design a module. A child watches a short film about a','fox and a farmer. What comes first? (our example)'],q:'Choose the first step of Figure 3.',o:[['Ask the inferential question'],['Give a first scaffold'],['Explain the answer']],say:`<b>(a) First question</b>, asked by the pedagogical agent.`},
 {k:'b',ic:'🪜',c:['The child answers wrongly.'],q:'What comes next?',o:[['A first scaffold (audio,','then visual)'],['Ask the question again'],['Integrate the scaffolds']],say:`<b>(b–c) First scaffold</b>, audio then visual, to re-activate the needed information.`},
 {k:'c',ic:'🪜',c:['After the first scaffold:'],q:'Next?',o:[['A second scaffold (audio,','then visual)'],['Ask the question again'],['Audio feedback']],say:`<b>(d–e) Second scaffold</b>, audio then visual.`},
 {k:'d',ic:'🔗',c:['Two pieces of information have been reinstated.'],q:'Next?',o:[['Integrate the two scaffolds'],['Ask the question again'],['A third scaffold']],say:`<b>(f) Integration of the two scaffolds</b> (audio): the agent connects the pieces.`},
 {k:'e',ic:'🔁',c:['Now that the pieces are connected:'],q:'Next?',o:[['Ask the question a second time'],['Give the feedback'],['Show the film again']],say:`<b>(g) The question again</b>, so the child makes the inference herself.`},
 {k:'f',ic:'✅',c:['The child answers.'],q:'Last step?',o:[['Answer, then audio feedback'],['A new scaffold'],['A new question']],say:`<b>(h) Visual response with audio feedback.</b> In ELCII and TeLCI this is personalized through conditional branching.`},
 {k:'g',ic:'🎒',c:['TeLCI versus ELCII.'],q:'Who is TeLCI for?',o:[['Grades 1–2 with comprehension','difficulties'],['All kindergartners'],['All children in grades 1–2']],say:`<b>TeLCI</b>: grades 1–2 with comprehension difficulties. <b>ELCII</b>: all kindergartners. Both: 24 modules, no decoding.`}];
SEQ('toolScene','toolOut',{title:'Build a module, like Figure 3',hook:'Hook: question, scaffold, scaffold, connect, ask again, feedback',unit:'Step',
 draw(S){let s='';SEQS.forEach((p,i)=>{const on=DONE(S,p[0]),x=14+(i%3)*208,y=60+Math.floor(i/3)*62;s+=BX(x,y,196,50,on?'#e2f1e6':'#fff',on?'#2f8a57':'#c9cfd9',1.4,12)+`<text x="${x+16}" y="${y+30}" font-size="13" font-weight="700" fill="${on?'#2f8a57':'#9aa3ad'}">${'abcdef'[i]}</text><text x="${x+106}" y="${y+30}" ${mid} font-size="10.8" fill="${on?'#2f3542':'#9aa3ad'}">${on?p[1]:'?'}</text>`});
  s+=PIL(14,196,300,DONE(S,'g')?'TeLCI: grades 1–2 with difficulties':'TeLCI is for: ?',DONE(S,'g')?'#6d5a9e':'#b0b6bf',DONE(S,'g')?'#efeaf7':'#fff');
  s+=PIL(326,196,300,DONE(S,'g')?'ELCII: all kindergartners':'ELCII is for: ?',DONE(S,'g')?'#6d5a9e':'#b0b6bf',DONE(S,'g')?'#efeaf7':'#fff');
  s+=`<text x="320" y="248" ${mid} class="t-s">Figure 3, p. 268 · section 3.3, pp. 266–267</text>`;return s},
 rounds:R,end:['Ask, scaffold twice, connect, ask again, give feedback: the full iLC loop,','with no decoding needed.'],
 endOut:`<b>🏁 Compare reading 1:</b> there, children got one question per fragment and nothing after their answer. Figure 3 adds two scaffolds, integration, a second try and feedback.`,extras:[['🎬 MIA, the assessment',`The Minnesota Inference Assessment: web-based, ~5-minute fiction and non-fiction videos, inferential questions online (interrupting) or offline (after), asked by a pedagogical agent, four audio-visual answer options. Preliminary evidence: reliable scores related to established language and reading comprehension measures.`]]});
})();

/* ---------- step 8 · open questions and lens ---------- */
(function(){
const R=[
 {k:'a',ic:'📘',c:['Reading 1: questions during listening, without scaffolding','or feedback, did not improve comprehension.'],q:'What does this mean for iLC?',o:[['Challenges questioning alone;','the full recipe was untested'],['Shows iLC\'s full recipe','does not work'],['Supports iLC\'s claim about','questioning']],say:`Our synthesis: it challenges the idea that <b>questions alone</b> help (they raised load, did not help, and lowered free recall); iLC itself prescribes scaffolding and feedback, which van Zeijts et al. did not include and suggest may be what was missing.`},
 {k:'b',ic:'📙',c:['Reading 3: adding audio to text, for secondary students with and','without dyslexia, changed strategy and time, not comprehension.'],q:'How does iLC help you read this?',o:[['A front-end change that could help','or hinder; here it did neither'],['Audio is the scaffolding','and feedback iLC prescribes'],['iLC predicts audio always','lowers comprehension']],say:`Our synthesis: audio changes how information gets in (a <b>front-end</b> change). iLC says such changes can facilitate or hinder comprehension; here it changed the process but neither helped nor hurt comprehension, and audio alone gives none of iLC's questioning, scaffolding or feedback.`},
 {k:'c',ic:'🌍',c:['Do children from cultures with little exposure to comics and','animation benefit as much?'],q:'What kind of question is this for iLC?',o:[['An open question about','moderators'],['A question about','front-end processes'],['A question about','standards of coherence']],say:`An open question: cross-cultural <b>fluency</b> with visual narratives may <b>moderate</b> the effects; how much exposure is enough is unknown.`},
 {k:'d',ic:'🔁',c:['Does inference skill trained with videos carry over to','reading books?'],q:'What do the authors say?',o:[['The conditions for transfer','are still open'],['Transfer was shown for','ELCII and TeLCI'],['Transfer happens only from','text to film']],say:`The affordances that help training may also limit transfer across contexts (p. 269): the conditions for transfer remain an open question.`}];
SEQ('lensScene','lensOut',{title:'iLC as a lens',hook:'Hook: full recipe, or only part of it?',unit:'Card',
 draw(S){return ROWS(S,[['a','📘 Reading 1','questions without support: more load, no gain','#34466b','#e3ecf7',150,'through the lens 1: ?'],['b','📙 Reading 3','front-end change: process changed, comprehension not','#6d5a9e','#efeaf7',150,'through the lens 2: ?'],['c','🌍 Open','who benefits? fluency, exposure, impairments','#a8854a','#f6eedd',150,'open question 1: ?'],['d','🔁 Open','under which conditions does skill transfer?','#a8854a','#f6eedd',150,'open question 2: ?']],60,38,8)+`<text x="320" y="252" ${mid} class="t-s">pp. 268–269 · the links to readings 1 and 3 are our synthesis</text>`},
 rounds:R,end:['Ask of every study: did it use the full iLC recipe (no decoding, questions,','scaffolding, feedback), or only part of it?'],
 endOut:`<b>🏁 The verdict:</b> iLC claims one general, transferable inference skill that can be trained without reading through questioning with scaffolding and feedback; the tools look promising, but moderators and transfer conditions are still open.`,extras:[]});
})();

Object.assign(TT,{
'r-ilc-1':{fit:'The meeting asks "What is the iLC framework?" This step gives its goal and its view of comprehension.',
 key:'iLC aims to train comprehension <b>concurrently with</b> decoding, using visual narratives, because inference-making belongs to <b>language comprehension</b>, not decoding.',
 think:'Teaching a child to enjoy and follow football by watching matches, before she can read the newspaper reports.',
 tip:'Know the two sides of the Simple View (decoding: phonological awareness, orthographic processing, word recognition; language comprehension: inference-making) and that iLC places inference on the language side.'},
'r-ilc-2':{fit:'The meeting asks what the iLC framework is. Figure 1 is its centre.',
 key:'One <b>general inference skill</b> that transfers across media; an inference is <b>activation</b> plus <b>integration</b>; questions cue both, and <b>scaffolding and feedback</b> complete the loop.',
 think:'A GPS: the question is the destination you type in, the scaffolds are the turn-by-turn hints, and the feedback is "you have arrived" or "recalculating".',
 tip:'Expect a question on Figure 1: what happens after an incorrect inference (explanatory feedback plus scaffolding) and after a correct one (validating feedback).'},
'r-ilc-3':{fit:'The meeting asks what inference-making is and how it relates to comprehension. This step shows how it works and fails.',
 key:'<b>Activation does not guarantee integration</b>; activation fails through missing knowledge, poor access or working memory limits; integration fails when available information is not connected.',
 think:'Having all the puzzle pieces on the table (activation) is not the same as fitting them together (integration).',
 tip:'Diagnose cases: "didn\'t know" or "couldn\'t recall" is activation; "knew it but didn\'t connect it" is integration. Standards of coherence = how much understanding the reader aims for.'},
'r-ilc-4':{fit:'The meeting asks what research says about comprehension in different modalities. iLC\'s answer: one skill, different doors.',
 key:'Inference develops from infancy and shares its <b>back-end</b> processes across media; <b>front-end</b> processes (information extraction, attentional selection) differ and can help or hinder.',
 think:'One engine in different car bodies: the engine (inference) is the same, but each body (medium) handles the road differently.',
 tip:'Front-end = medium-specific (attentional synchrony in film); back-end = shared (building the mental model, inferences). Fluency with visual narratives is a prerequisite.'},
'r-ilc-5':{fit:'The meeting asks how to support comprehension. This step says what makes questioning effective.',
 key:'Guide children to the inference (Carnine), focus on content (McKeown), fit the question to the reader (elaborators: causal; paraphrasers: general), and give <b>immediate scaffolded feedback</b>.',
 think:'A good driving instructor does not just ask "why did you stall?"; she points to the clutch, lets you try again, and tells you at once what went right.',
 tip:'Link to reading 1: its questions had no scaffolding or feedback, the ingredients iLC\'s evidence points to.'},
'r-ilc-6':{fit:'The meeting asks how modalities change comprehension. Table 1 is iLC\'s answer per inference type.',
 key:'Media differ in <b>unit of meaning</b>, <b>multimodality</b> and <b>vocabulary/knowledge demands</b>; Table 1 predicts different opportunities for anaphoric, bridging, elaborative and emotion inferences, tentatively.',
 think:'A recipe, a cooking video and a photo of the dish: each shows some things better than the others.',
 tip:'Bridging: most opportunities in film, fewest in text. Emotion: easier in visuals. Anaphoric: little difference. Elaborative: visuals may reduce central ones. All tentative.'},
'r-ilc-7':{fit:'The meeting\'s objective asks for practical support plans. These tools show iLC in practice.',
 key:'<b>MIA</b> assesses inference with videos (online or offline questions); <b>ELCII</b> (all kindergartners) and <b>TeLCI</b> (grades 1–2 with difficulties) teach it in 24 modules with personalized scaffolding and feedback.',
 think:'A patient sports coach on a tablet: shows the clip, asks, hints twice, connects the hints, asks again, and cheers or explains.',
 tip:'Know the order of Figure 3: question, scaffold 1, scaffold 2, integrate, question again, feedback.'},
'r-ilc-8':{fit:'The meeting asks how the two experiments align with iLC. This step turns iLC into a lens for them.',
 key:'Open: <b>moderators</b> (fluency with visual narratives, cognitive impairments) and the conditions for <b>transfer</b>. Lens: did a study apply the full recipe, or only part?',
 think:'Testing a recipe without two of its ingredients tells you little about the recipe, but a lot about the ingredients you used.',
 tip:'For "support or challenge" questions: reading 1 challenges questioning without scaffolding and feedback; reading 3 shows a front-end change (audio) can change the reading process without changing comprehension; neither tests iLC\'s full recipe.'}
});
Object.assign(GLOSS,{
vnar:['Visual narrative','A story told in pictures: static (picture books, comics) or dynamic (films, videos).'],
situ:['Situation model','The coherent mental representation of what a text is about, linking text information and background knowledge.'],
actv:['Activation','The first stage of an inference: current information brings earlier information (from the text or long-term memory) into working memory.'],
intg:['Integration','The second stage of an inference: connecting the current information with the activated information.'],
scaf:['Scaffolding','Support such as cues and prompts that helps a learner do what she cannot yet do alone; in iLC it re-activates information needed for an inference.'],
stdc:['Standards of coherence','The criteria a reader uses to decide whether she has understood enough; they vary with reader, text, context and task.'],
fend:['Front-end processes','Medium-specific processes of information extraction and attentional selection.'],
bend:['Back-end processes','Processes shared across media, such as building the mental model and making inferences.'],
afford:['Affordance','What a medium makes possible or easy, such as packing more meaning into one unit or combining channels.']
});
