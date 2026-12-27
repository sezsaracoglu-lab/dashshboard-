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
ORD('ilcScene',{title:'Build the inference loop (Figure 1)',hook:'Hook: activation is not integration',
 R:[{q:'Yara watches a film: Omar\'s ice cream drips in the sun. Order the loop (our example)',concept:'Figure 1.',items:[
   ['❓ "Why did the ice cream drip?"','questioning cues activation','The loop starts with the question, which cues activation.'],
   ['🧠 Information A and B come to mind','activation (the sun, the dripping)','Activation comes before integration.'],
   ['🔗 She links sun and dripping','integration: the inference','Integration connects what was activated.'],
   ['✅ Explanatory feedback validates it','then the coherent mental model','Feedback follows the inference.']],
  say:['Question → activation → integration → explanatory feedback → coherent mental model. If the','inference fails: explanatory feedback plus scaffolding for activation and integration.']}],
 end:['Questioning cues activation; activation does not guarantee integration.','The same loop works for text, picture books and film.']});


/* ---------- step 3 · where inferences fail ---------- */
SPOT('failScene',{title:'Where did the inference break?',hook:'Hook: activation or integration?',
 R:[{ic:'🐧',c:['"The penguin stood at the cliff edge and looked down sadly."','(our examples)'],q:'Which child shows a failure of INTEGRATION?',concept:'Integration failed.',parts:[
   [['Lucas did not know that penguins','cannot fly.'],0,['Activation failed: lack of knowledge.']],
   [['Noor knows penguins cannot fly, but','says: "Maybe it was cold."'],1,['Integration failed: the information was available but not connected (Cain et al., 2001).']],
   [['Sami loses the early detail in a','long, fast story.'],0,['Activation failed: working memory.']],
   [['Maria knows it, but it does not','come to mind while reading.'],0,['Activation failed: knowledge accessibility.']]]},
 {ic:'🐕',c:['Emma reads "the dog ran away" twice: once for fun, once for a test.','(our example)'],q:'Which moment shows her standards of coherence changing?',concept:'Standards of coherence.',parts:[
   [['For a test, she looks for why','the dog ran away.'],1,['Standards of coherence vary with reader, text, context and task (van den Broek et al.,','2011; Snow, 2002).']],
   [['She decodes every word correctly.'],0,['Decoding, not coherence standards.']],
   [['She knows what a dog is.'],0,['Background knowledge.']],
   [['She reads at bedtime.'],0,['The setting alone, not the change in criteria.']]]}],
 end:['Activation can fail (knowledge, working memory, accessibility); integration can fail too.','Standards of coherence decide how far a reader goes.']});


/* ---------- step 4 · general skill ---------- */
JUDGE('genScene',{title:'Back end or front end?',hook:'Hook: same back end, different front end',role:'Kendeou et al., 2020',q:'Which part of comprehension is this?',
 cats:[['study','🧠 Back end: shared across media','#2f8a57','#e2f1e6'],['theory','👀 Front end: specific to the medium','#34466b','#e3ecf7'],['wrong','✗ Neither: not what iLC says','#c0392b','#fbecea']],
 R:[{claim:['Building a coherent mental model','of the events.'],a:'study',concept:'Back end.',why:['Understanding any medium means building a coherent representation with many of the','same processes.']},
 {claim:['In a fast film, everyone looks at the same spot','at the same time.'],a:'theory',concept:'Front end.',why:['Attentional synchrony (Loschky et al.): part of attentional selection, which varies','across media.']},
 {claim:['Connecting comic panel 1 to panel 2, like bridging','between two sentences.'],a:'study',concept:'Back end.',why:['Mapping between panels is akin to bridging inferences; Magliano et al. (2013) call inferences','a key back-end process.']},
 {claim:['Picking letters off a page versus picking objects','out of a picture.'],a:'theory',concept:'Front end.',why:['Information extraction differs a lot between media.']},
 {claim:['Children only start making inferences once','they can read.'],a:'wrong',concept:'Early inference.',why:['Two-year-olds already infer relations between event sequences (Bauer, 2007).']}],
 end:['Back end (shared): mental model, inferences. Front end (specific): attention, extraction.','Fluency with visual narratives is a prerequisite for using them.']});


/* ---------- step 5 · questioning, scaffolding, feedback ---------- */
PRED('qfScene',{title:'Predict the questioning studies',hook:'Hook: lead to the inference, do not just ask',role:'Kendeou et al., 2020',
 R:[{c:['Carnine et al. (1982), fifth graders: (A) prompts and questions that lead to the','inference, or (B) just ask the question, then give corrective feedback.'],q:'Which was more effective?',concept:'Leading to the inference.',
  o:[['A: prompts that lead them to the inference',1],['B: ask, then correct',0],['Both the same',0]],
  bars:[['A: leading prompts',80,'#2f8a57','far more effective'],['B: ask, then correct',40,'#c9cfd9','']],barNote:'Illustrative bars.',
  say:['Leading students to the inference was far more effective than simply asking and correcting.']},
 {c:['McKeown, Beck and Blake (2009): content questions, strategy prompts, or basal','(textbook) questions in fifth-grade classes.'],q:'Which approach won?',concept:'Content-focused questions.',
  o:[['Questions about the content',1],['Strategy prompts',0],['Textbook questions',0]],
  bars:[['Content',78,'#2f8a57','best'],['Strategy',55,'#c9cfd9',''],['Basal',50,'#c9cfd9','']],barNote:'Illustrative bars.',
  say:['Content-focused questions direct attention to the information needed for a coherent mental','model, and beat the other two.']},
 {c:['McMaster et al. (2012): Alex over-relies on background knowledge (an','"elaborator"). Which question type helped readers like him?'],q:'Predict.',concept:'Matching question to reader.',
  o:[['Causal "why" questions',1],['General connection prompts',0],['No questions at all',0]],
  bars:[['Causal questions',72,'#2f8a57','helped elaborators'],['General prompts',45,'#c9cfd9','']],barNote:'Illustrative bars.',
  say:['Elaborators responded better to causal questions, perhaps because these directed them back to','the text; paraphrasers responded better to general connection prompts.']}],
 end:['Lead to the inference; ask about content; match the question to the reader.','Immediate scaffolded feedback beats just giving the answer.']});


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
ORD('toolScene',{title:'Build a module like Figure 3',hook:'Hook: question, scaffold, scaffold, integrate, ask again',
 R:[{q:'A child watches a film about a fox and a farmer. Order the module steps (our example)',concept:'Figure 3.',items:[
   ['❓ (a) First question','asked by the pedagogical agent','The module opens with the question.'],
   ['🔊 (b–c) First scaffold','audio, then visual','After a wrong answer, the first scaffold reinstates information.'],
   ['🔊 (d–e) Second scaffold','audio, then visual','A second piece of information follows.'],
   ['🔗 (f) Integrate the scaffolds','the agent connects the pieces','The pieces are connected before asking again.'],
   ['❓ (g) The question again','the child makes the inference','Asked again so the child can infer herself.'],
   ['💬 (h) Answer and audio feedback','personalised through branching','Feedback comes last.']],
  say:['Figure 3: question, two scaffolds (audio then visual), integration, the question again, answer with','feedback. TeLCI is for grades 1–2 with comprehension difficulties; ELCII for all kindergartners.']}],
 end:['Modules scaffold activation and integration, then ask again.','Both programmes: 24 modules, no decoding.']});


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
