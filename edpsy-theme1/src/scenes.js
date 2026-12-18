/* ================= THEME 1 · READING 1 · THE ICAP FRAMEWORK (Chi & Wylie, 2014) ================= */
const MODES=[['P','😶 Passive','receiving','#7d8799','#f1f2f4'],['A','✍️ Active','manipulating','#34466b','#e3ecf7'],['C','💡 Constructive','generating','#2f8a57','#e2f1e6'],['I','💬 Interactive','dialoguing','#6d5a9e','#efeaf7']];
/* four bins in a row; R rounds with pick P/A/C/I and lab */
const BIN4=(S,R,y0,h)=>{let s='';const pick=S.r&&S.r.pick&&!S.ans&&!S.end;
 MODES.forEach((m,i)=>{const x=14+i*155,it=R.filter(r=>r.pick===m[0]&&(S.got[r.k]||S.end));
  s+=`<g ${S.z(m[0])}>`+BX(x,y0,146,h,m[4],pick?'#34466b':m[3],pick?2:1.6,14,pick?'stroke-dasharray="6 4"':'')+`<text x="${x+73}" y="${y0+20}" ${mid} font-weight="700" font-size="12" fill="${m[3]}">${m[1]}</text><text x="${x+73}" y="${y0+36}" ${mid} class="t-s" font-size="10.5">${m[2]}</text>`;
  it.slice(0,4).forEach((r,j)=>{s+=TL(x+73,y0+56+j*30,[r.lab],`${mid} font-size="10.5" fill="#2f3542"`,12)});s+='</g>'});return s};

/* ---------- step 1 · four modes, first sort ---------- */
(function(){
const R=[
 {k:'a',ic:'🎧',lab:'listens, no notes',c:['During the lecture, Ana listens carefully and looks at','the slides, but writes nothing down.'],pick:'P',cue:'Tap the mode this behaviour shows',say:`<b>Passive:</b> oriented toward the material and receiving it, without doing anything else (Table 1).`},
 {k:'b',ic:'🖍️',lab:'highlights key lines',c:['Adam reads the chapter and highlights the sentences he','thinks are most important.'],pick:'A',cue:'Tap the mode this behaviour shows',say:`<b>Active:</b> a physical manipulation (highlighting) that focuses attention on parts of the material, without adding anything new.`},
 {k:'c',ic:'💡',lab:'explains in own words',c:['After each paragraph, Mia writes in her own words why the','result follows and how it links to last week\'s topic.'],pick:'C',cue:'Tap the mode this behaviour shows',say:`<b>Constructive:</b> she produces an output with ideas that go beyond the text (inferences, links to prior knowledge).`},
 {k:'d',ic:'💬',lab:'argue and build on',c:['Omar and Sara argue about which explanation is right,','each answering and building on the other\'s points.'],pick:'I',cue:'Tap the mode this behaviour shows',say:`<b>Interactive:</b> both partners are constructive and they take turns, so each builds on the other's contributions.`},
 {k:'e',ic:'⏯️',lab:'pauses and rewinds',c:['Watching a video lecture, Yusuf pauses and rewinds the','part about the formula twice.'],pick:'A',cue:'Tap the mode this behaviour shows',say:`<b>Active:</b> manipulating the video (pause, rewind) is one of the article's own examples of active engagement with a video.`},
 {k:'f',ic:'❓',lab:'asks own questions',c:['While reading, Emma writes down questions the text does','not answer yet.'],pick:'C',cue:'Tap the mode this behaviour shows',say:`<b>Constructive:</b> asking questions is listed as a constructive activity: the questions are new outputs that go beyond the material.`}];
SEQ('icapQScene','icapQOut',{title:'What is the student doing with the material?',hook:'Hook: engagement you can see',unit:'Student',
 draw(S){return BIN4(S,R,54,176)+`<text x="320" y="250" ${mid} class="t-s">Our examples · modes as defined in Table 1, p. 221</text>`},
 rounds:R,end:['ICAP reads engagement from overt behaviour: receiving, manipulating,','generating something new, or building on a partner in dialogue.'],
 endOut:`<b>🏁 The ICAP hypothesis:</b> learning increases from passive to active to constructive to interactive (I &gt; C &gt; A &gt; P).`,extras:[]});
})();

/* ---------- step 2 · edge cases ---------- */
(function(){
const R=[
 {k:'a',ic:'📝',lab:'copies key formulas',c:['Lecture · Bram copies only the formulas he thinks matter,','word for word.'],pick:'A',cue:'Tap the mode',say:`<b>Active:</b> selective copying focuses attention but adds nothing new. (Copying all notes verbatim, with nothing singled out, is even called passive on p. 230.)`},
 {k:'b',ic:'📖',lab:'notes in own words',c:['Reading · Lina closes the book after each section and','writes notes in her own words, with an example of her own.'],pick:'C',cue:'Tap the mode',say:`<b>Constructive:</b> notes in one's own words, with additions, go beyond the text.`},
 {k:'c',ic:'🗣️',lab:'self-explains verbatim',c:['Reading · asked to explain each sentence to herself, Noor','just repeats the sentence aloud.'],pick:'A',cue:'Tap the mode',say:`<b>Active:</b> a "self-explanation" that only repeats the sentence adds nothing new, so the article counts it as active, not constructive.`},
 {k:'d',ic:'👥',lab:'one talks, one nods',c:['Video · Daan explains the whole video to Eva; she only','says "uh-huh" and "yes".'],pick:'A',cue:'Tap the mode for Eva',say:`<b>Active (for Eva):</b> this is an individual dialogue. Daan is constructive; Eva only agrees, which is active. It is not interactive.`},
 {k:'e',ic:'💻',lab:'picks from menu',c:['Computer tutor · after each step, Ravi picks a reason from','a drop-down menu of options.'],pick:'A',cue:'Tap the mode',say:`<b>Active:</b> selecting from a menu generates nothing new, even in a so-called interactive learning system.`},
 {k:'f',ic:'🎥',lab:'compare with prior knowledge',c:['Video · Fatima pauses to write how the video\'s','explanation differs from what she believed before.'],pick:'C',cue:'Tap the mode',say:`<b>Constructive:</b> comparing and contrasting with prior knowledge is a constructive example for videos in Table 1.`},
 {k:'g',ic:'🤝',lab:'debate justifications',c:['Video · two students debate whose justification of the','experiment is stronger, each adding new arguments.'],pick:'I',cue:'Tap the mode',say:`<b>Interactive:</b> both are constructive and take turns: debating justifications with a peer is the interactive example for videos.`}];
SEQ('icapModesScene','icapModesOut',{title:'Where are the borders between the modes?',hook:'Hook: same task, four ways',unit:'Case',
 draw(S){return BIN4(S,R,54,176)+`<text x="320" y="250" ${mid} class="t-s">Our cases · examples and edge cases from Table 1 (p. 221) and pp. 222–224</text>`},
 rounds:R,end:['The test for constructive is a new output; the test for interactive is','two constructive partners taking turns.'],
 endOut:`<b>🏁 Task and mode are orthogonal:</b> listening, reading or watching can each be done in all four modes. Judge what the learner does, not the lesson format.`,extras:[]});
})();

/* ---------- step 3 · assumptions ---------- */
(function(){
const R=[
 {k:'a',ic:'✂️',c:['A teacher asks for a summary. Kim deletes the unimportant','sentences and copies the rest, word for word.'],q:'Which mode did Kim enact?',o:[['Active: the intended','constructive task was reduced'],['Constructive: she','wrote a summary'],['Passive: she only','read the text']],say:`<b>Intended versus enacted:</b> a summary is meant to be constructive, but delete-and-copy reduces it to an active task. Only her output shows this.`},
 {k:'b',ic:'🗺️',c:['Two students drew concept maps. One used only the six','concepts the teacher gave; the other added eight new ones.'],q:'How does a teacher find out their modes?',o:[['By analysing the outputs','(the maps themselves)'],['By the instructions','she gave both of them'],['By how long each','student worked']],say:`<b>Analysing the outputs:</b> only the product shows the enacted mode: the six-concept map is active, the map with new nodes constructive.`},
 {k:'c',ic:'✏️',c:['Drawing a diagram also means moving a pen; underlining a','sentence also means attending to it.'],q:'Which assumption is this?',o:[['Hierarchy: each higher','mode subsumes the lower'],['Independence of task','and mode'],['Content relevance']],say:`<b>Hierarchy:</b> interactive includes constructive, constructive includes active, active includes passive.`},
 {k:'d',ic:'🧮',c:['Solving an algebra problem by plugging numbers into a','formula, versus rederiving the equation for a new problem.'],q:'What does this pair show?',o:[['Mode boundaries are','not rigid'],['Problem solving is','always constructive'],['Externalising','reduces load']],say:`<b>Intermode boundary:</b> problem solving can be active (plug and chug) or constructive (rederiving, reconceptualizing), depending on how it is done.`},
 {k:'e',ic:'📋',c:['Paul writes out a big concept map on paper instead of','keeping it in his head.'],q:'Which advantage of externalising is this?',o:[['Cognitive: it lowers','the memory load'],['Epistemic: ownership','of knowledge'],['Practical: the teacher','can check it']],say:`<b>Cognitive advantage:</b> offloading a large map onto paper reduces the load on memory. (The other two are real advantages too, but not this one.)`}];
SEQ('icapAssumeScene','icapAssumeOut',{title:'What does ICAP assume?',hook:'Hook: the task is a plan, the mode is what happened',unit:'Case',
 draw(S){return ROWS(S,[['a','🎯 Intended ≠ enacted','a constructive task can be done in a lower mode','#a8854a','#f6eedd',220,'intended or enacted: ?'],['b','🔍 Analyse outputs','the product shows the real mode','#34466b','#e3ecf7',220,'how to know: ?'],['c','🪜 Hierarchy','higher modes subsume lower ones','#2f8a57','#e2f1e6',220,'which assumption: ?'],['d','〰️ Soft borders','the same activity can sit in two modes','#6d5a9e','#efeaf7',220,'what it shows: ?'],['e','📋 Externalise','outputs help: practical, cognitive, learning, epistemic','#c0392b','#fbecea',220,'which advantage: ?']],56,32,6)+`<text x="320" y="252" ${mid} class="t-s">Our cases · assumptions on pp. 224–225</text>`},
 rounds:R,end:['Classify by what was actually produced: intended modes can be lowered,','and only the output shows it.'],
 endOut:`<b>🏁 The eight assumptions:</b> content relevant, intended versus enacted, analysing outputs, advantages of externalising, greater probability, independence, hierarchy, intermode boundaries.`,extras:[]});
})();

/* ---------- step 4 · Table 2 chain ---------- */
(function(){
const ROW=[['P','😶 Passive','store (isolated)','recall · minimal'],['A','✍️ Active','integrate (fill gaps)','apply · shallow'],['C','💡 Constructive','infer (new knowledge)','transfer · deep'],['I','💬 Interactive','co-infer (build on partner)','co-create · deepest']];
const R=[
 {k:'P',ic:'😶',c:['Passive: a student only listens to the explanation.'],q:'Which process and outcome?',o:[['Store in isolation →','recall in the same context'],['Integrate into a schema','→ apply to similar cases'],['Infer new knowledge','→ transfer']],say:`<b>Store → recall:</b> knowledge is encapsulated ("inert") and comes back only with the same cue (minimal understanding).`},
 {k:'A',ic:'✍️',c:['Active: a student highlights key sentences.'],q:'Which process and outcome?',o:[['Integrate into a schema','→ apply to similar cases'],['Store in isolation →','recall in the same context'],['Co-infer with a partner','→ co-create']],say:`<b>Integrate → apply:</b> emphasizing activates a schema; new information fills its gaps (shallow understanding).`},
 {k:'C',ic:'💡',c:['Constructive: a student self-explains each paragraph.'],q:'Which process and outcome?',o:[['Infer new knowledge','→ transfer to new problems'],['Integrate into a schema','→ apply to similar cases'],['Store in isolation →','recall in the same context']],say:`<b>Infer → transfer:</b> inferences can revise (accommodate) the schema, as from a single-loop to a double-loop circulatory model (deep understanding).`},
 {k:'I',ic:'💬',c:['Interactive: two students build an explanation together.'],q:'Which process and outcome?',o:[['Co-infer, building on each','other → co-create new ideas'],['Infer new knowledge','→ transfer'],['Integrate into a schema','→ apply to similar cases']],say:`<b>Co-infer → co-create:</b> each partner builds on the other's inferences, possibly producing ideas neither had alone (deepest understanding).`},
 {k:'x',ic:'🧪',c:['Has research directly shown that these four knowledge-','change processes happen?'],q:'What do the authors say?',o:[['No: the processes are','hypothetical, not verified'],['Yes: brain scans','confirmed them'],['Yes: the four-mode','study measured them']],say:`<b>Hypothetical:</b> the authors state they have not verified the processes (p. 239). The evidence concerns the order of learning outcomes.`}];
SEQ('icapChainScene','icapChainOut',{title:'Table 2: from mode to outcome',hook:'Hook: why deeper modes teach more',unit:'Mode',
 draw(S){let s='';['mode','knowledge-change process','cognitive outcome · understanding'].forEach((h,j)=>{s+=`<text x="${[90,300,520][j]}" y="64" ${mid} font-size="10.5" font-weight="700" fill="#6b7280">${h}</text>`});
  ROW.forEach((r,i)=>{const on=DONE(S,r[0]),m=MODES[i],y=72+i*36;s+=BX(14,y,612,30,on?m[4]:'#fff',on?m[3]:'#c9cfd9',1.4,8)+`<text x="90" y="${y+20}" ${mid} font-weight="700" font-size="11.5" fill="${m[3]}">${r[1]}</text><text x="300" y="${y+20}" ${mid} font-size="11.5" fill="#2f3542">${on?r[2]:'?'}</text><text x="520" y="${y+20}" ${mid} font-size="11.5" fill="#2f3542">${on?r[3]:'?'}</text>`;if(on)s+=`<path d="M180 ${y+15} L200 ${y+15} M400 ${y+15} L420 ${y+15}" stroke="${m[3]}" stroke-width="2"/>`});
  s+=PIL(14,222,612,DONE(S,'x')?'⚠️ the processes are hypothesized; the evidence is for the outcome order':'status of the processes: ?',DONE(S,'x')?'#c0392b':'#b0b6bf',DONE(S,'x')?'#fbecea':'#fff');
  return s+`<text x="320" y="262" ${mid} class="t-s">Redrawn from Table 2, p. 228</text>`},
 rounds:R,end:['Store, integrate, infer, co-infer: each process includes the ones below,','giving recall, apply, transfer and co-create.'],
 endOut:`<b>🏁 Reading Table 2:</b> each row goes behaviour → process → change in knowledge → what you can do with it. The order of the rows is the ICAP hypothesis.`,extras:[]});
})();

/* ---------- step 5 · evidence order ---------- */
(function(){
const BARS=[['a',['read','highlight','graph','graph + peer'],[1,2,3,4],'Menekse et al. 2013'],['b',['listen','summarize','explain'],[1,2,3],'Coleman et al. (1997)'],['c',['read','summarize','draw diagram'],[1,2,3],'Gobert & Clement (1999)']];
const R=[
 {k:'a',ic:'🔬',c:['Materials science: read a text / read and highlight /','interpret a graph / interpret the graph with a peer.'],q:'Which learned most?',o:[['Interpreting the','graph with a peer'],['Reading and','highlighting'],['Interpreting the','graph alone']],say:`<b>Interactive won,</b> then constructive, active and passive, with gains rising about 8 to 10% per mode (Figure 2).`},
 {k:'b',ic:'🧬',c:['Evolution, groups of three rotating roles: listen to a','peer / summarize / explain the material.'],q:'Which role learned most?',o:[['Explaining'],['Summarizing'],['Listening']],say:`<b>Explaining (constructive)</b> beat summarizing (active, many summaries did not go beyond the text), which beat listening (passive), on near and far transfer (Figure 3).`},
 {k:'c',ic:'🌋',c:['Plate tectonics: only read the text / write a summary /','draw diagrams from the text.'],q:'What order did the results show?',o:[['Draw > summarize','> read'],['Summarize > draw','> read'],['All three equal']],say:`<b>Draw &gt; summarize &gt; read,</b> on spatial and causal knowledge (Gobert &amp; Clement, 1999).`},
 {k:'d',ic:'🧐',c:['How were the conditions of most of these studies','assigned to ICAP modes?'],q:'Choose.',o:[['The conditions were classified','into modes afterwards'],['The results cannot','be used at all'],['They prove the','knowledge processes']],say:`<b>Reinterpreted:</b> the authors classify existing conditions into modes ("can be interpreted"). The order fits ICAP; the processes stay hypothetical.`}];
SEQ('icapEvidScene','icapEvidOut',{title:'Does learning climb from P to I?',hook:'Hook: predict the winner',unit:'Study',
 draw(S){let s='';BARS.forEach((b,i)=>{const on=DONE(S,b[0]),x=14+i*206,w=196,n=b[1].length,bw=(w-24)/n-6;s+=BX(x,52,w,170,'#fff',on?'#34466b':'#c9cfd9',1.3,12)+`<text x="${x+w/2}" y="70" ${mid} font-weight="700" font-size="10" fill="#34466b">${b[3]}</text>`;
  b[1].forEach((l,j)=>{const bx=x+12+j*(bw+6),h=on?24+b[2][j]*28:14,col=MODES[n===4?j:j][3];s+=BX(bx,196-h,bw,h,on?col:'#f3f1ec','none',0,4)+`<text x="${bx+bw/2}" y="212" ${mid} font-size="9.5" fill="#6b7280">${l}</text>`})});
  s+=PIL(14,226,612,DONE(S,'d')?'🧐 mostly reinterpreted studies: support for the order, not the processes':'what kind of evidence: ?',DONE(S,'d')?'#a8854a':'#b0b6bf',DONE(S,'d')?'#f6eedd':'#fff');
  return s+`<text x="320" y="264" ${mid} class="t-s">Order from Figures 2 and 3 (p. 230) and p. 229 · bar heights illustrative</text>`},
 rounds:R,end:['Three studies, three topics, one order: the higher the mode,','the more students learned.'],
 endOut:`<b>🏁 The evidence:</b> one four-mode study and two three-mode studies support I &gt; C &gt; A &gt; P.`,extras:[]});
})();

/* ---------- step 6 · pairwise ---------- */
(function(){
const R=[
 {k:'a',ic:'📝',c:['Note taking: free-form notes versus cutting and pasting','text segments (Bauer & Koedinger, 2007).'],q:'Predict the result.',o:[['Free-form notes','learned more'],['Cut-and-paste','learned more'],['No difference']],say:`<b>C &gt; A:</b> free-form notes (constructive) beat cut-and-paste (active).`},
 {k:'b',ic:'🖍️',c:['Note taking: highlighting text versus pasting text segments','into notes (Bauer & Koedinger, 2007).'],q:'Predict the result.',o:[['No difference'],['Highlighting','learned more'],['Pasting','learned more']],say:`<b>A = A:</b> both are active selection, so ICAP predicts no difference, and none was found.`},
 {k:'c',ic:'🗺️',c:['Concept maps: generating labels for the links versus','selecting labels for the links (Yin et al., 2005).'],q:'Predict the result.',o:[['Generating labels','did better'],['Selecting labels','did better'],['No difference']],say:`<b>C &gt; A:</b> generating link labels gave better accuracy and more complex maps than selecting them.`},
 {k:'d',ic:'🤝',c:['Concept maps: building a map together versus building','one alone (Czerniak & Haney, 1998).'],q:'Predict the result.',o:[['Together did better'],['Alone did better'],['No difference']],say:`<b>I &gt; C:</b> collaboratively building maps beat building them individually.`},
 {k:'e',ic:'🗣️',c:['Self-explaining: explaining sentences versus repeating','them (O\'Reilly et al., 1998).'],q:'Predict the result.',o:[['Explaining did better'],['Repeating did better'],['No difference']],say:`<b>C &gt; A:</b> recall and recognition were higher after explaining than after repeating.`},
 {k:'f',ic:'🧪',c:['Classroom: pairs drawing molecules versus pairs selecting','images of molecules (Zhang & Linn, 2013).'],q:'Predict the result.',o:[['Drawing pairs','learned more'],['Selecting pairs','learned more'],['No difference: both','work in pairs']],say:`<b>I &gt; A:</b> only drawing pairs generate, so only they are interactive; selecting pairs are active. They learned more.`}];
SEQ('icapPairsScene','icapPairsOut',{title:'One activity, two versions: who wins?',hook:'Hook: it is how you do it',unit:'Comparison',
 draw(S){return ROWS(S,[['a','📝 Notes','own words (C) > cut-and-paste (A)','#2f8a57','#e2f1e6',170,'free-form vs cut-paste: ?'],['b','🖍️ Notes','highlight (A) = paste (A)','#7d8799','#f1f2f4',170,'highlight vs paste: ?'],['c','🗺️ Maps','generate labels (C) > select (A)','#2f8a57','#e2f1e6',170,'generate vs select: ?'],['d','🤝 Maps','together (I) > alone (C)','#6d5a9e','#efeaf7',170,'together vs alone: ?'],['e','🗣️ Explain','explain (C) > repeat (A)','#2f8a57','#e2f1e6',170,'explain vs repeat: ?'],['f','🧪 Class','draw in pairs (I) > select in pairs (A)','#6d5a9e','#efeaf7',170,'draw vs select: ?']],52,28,5)+`<text x="320" y="262" ${mid} class="t-s">From Tables 3 to 6 (pp. 231–234)</text>`},
 rounds:R,end:['Higher mode wins, same mode ties: "does note taking work?" has no','answer until you know how it was done.'],
 endOut:`<b>🏁 The sharpest test:</b> the same activity implemented in different modes follows the ICAP order; same-mode versions tie.`,extras:[]});
})();

/* ---------- step 7 · limits ---------- */
(function(){
const R=[
 {k:'a',ic:'✅',c:['In a study, the four modes scored the same on easy','multiple-choice questions, but differed on hard items.'],q:'Which factor explains the easy items?',o:[['Shallow assessment','measures'],['The domain had no','deeper rationale'],['Task differences','within one mode']],say:`<b>Assessment:</b> shallow recall items can be answered after passive learning, so they hide differences (Menekse et al., 2013).`},
 {k:'b',ic:'🔤',c:['Choosing "a", "an" or "the" plus the rule was no better','than choosing the article alone.'],q:'Which factor?',o:[['The domain: arbitrary','rules, no deeper logic'],['Shallow assessment','measures'],['The students were','not motivated']],say:`<b>Domain:</b> English article rules are human-made with exceptions; there is little to reason out (Wylie, 2011). The authors' simpler reading: both conditions were active selection tasks, so no difference was expected anyway.`},
 {k:'c',ic:'🎯',c:['Two interactive tasks: inventing a method versus comparing','and contrasting cases. Inventing produced more learning.'],q:'Which factor?',o:[['Task differences','within one mode'],['The domain has','no rationale'],['Shallow assessment','measures']],say:`<b>Within-mode differences:</b> 100% of invent groups linked three features versus 10% of compare-contrast groups (Chi, Dohmen et al., 2012).`},
 {k:'d',ic:'🌀',c:['Students learning how molecules create a pattern at the','macro level only learned micro-level details from prompts.'],q:'Which factor?',o:[['The domain: no schema','to build on (emergence)'],['Task differences','within one mode'],['The prompts were','passive']],say:`<b>Domain:</b> emergence is so foreign that students lack a schema to bootstrap from (Chi et al., 2012).`},
 {k:'e',ic:'🔭',c:['How do the authors themselves describe the taxonomy','of overt behaviours?'],q:'Choose.',o:[['A rough first cut at','predicting outcomes'],['A complete theory','of learning'],['A verified model of','brain processes']],say:`<b>A rough first cut:</b> it looks at only one aspect, what students do, and its processes are hypothetical (pp. 235, 239).`}];
SEQ('icapLimitsScene','icapLimitsOut',{title:'When may ICAP not hold?',hook:'Hook: diagnose the surprise',unit:'Case',
 draw(S){return ROWS(S,[['a','📏 Assessment','shallow tests hide differences','#c0392b','#fbecea',160,'factor: ?'],['b','🔤 Domain','arbitrary rules: nothing to reason out','#a8854a','#f6eedd',160,'factor: ?'],['c','🎯 Within mode','tasks in one mode differ in demand','#34466b','#e3ecf7',160,'factor: ?'],['d','🌀 Domain','no schema to build on (emergence)','#a8854a','#f6eedd',160,'factor: ?'],['e','🔭 Caveat','a rough first cut; processes hypothetical','#6d5a9e','#efeaf7',160,'status: ?']],56,32,6)+`<text x="320" y="252" ${mid} class="t-s">Overriding factors and caveats, pp. 235–239</text>`},
 rounds:R,end:['Before concluding that ICAP failed, check the test, the domain,','and whether the tasks differ within one mode.'],
 endOut:`<b>🏁 The limitations:</b> shallow assessments, domains without a rationale or schema, within-mode task differences, overt behaviour as a rough indicator, and unverified processes.`,extras:[]});
})();

/* ---------- step 8 · design ladder ---------- */
(function(){
const LAD=[['P','lecture on the water cycle; students listen'],['A','guided notes: fill in key terms'],['C','build a concept map of the cycle'],['I','pairs build one map together']];
const R=[
 {k:'A',ic:'✍️',c:['Step 1: make the lecture active.'],q:'Which change?',o:[['Give a guided-notes','sheet to fill in'],['Ask students to listen','more carefully'],['Show a longer video']],say:`<b>Active:</b> guided notes make students manipulate the material (the authors' own example, p. 238).`},
 {k:'C',ic:'💡',c:['Step 2: make it constructive.'],q:'Which change?',o:[['Students build a concept','map of the cycle'],['Students highlight the','key terms on the sheet'],['Students copy the','teacher\'s map']],say:`<b>Constructive:</b> building a concept map produces new links beyond what was said. Copying a map is only active.`},
 {k:'I',ic:'💬',c:['Step 3: make it interactive.'],q:'Which change?',o:[['Pairs build one map,','each adding and challenging'],['Pairs sit together and','each builds their own map'],['One student builds, the','other watches']],say:`<b>Interactive:</b> both partners must generate and take turns. Sitting together, or one watching, is not enough.`},
 {k:'t',ic:'⚖️',c:['A researcher tests a new prompt (constructive). Which','control condition gives the most stringent test?'],q:'Choose.',o:[['Another constructive','prompt'],['Reading academic','advice (passive)'],['No activity at all']],say:`<b>Same-mode control:</b> only then does a win show something special about the prompt, not just more engagement.`},
 {k:'b',ic:'📐',c:['"First decide whether students must remember, apply or','create; then align teaching and tests with that."'],q:'Which framework is this?',o:[['Bloom\'s taxonomy','(the ends)'],['ICAP','(the means)'],['Cognitive load','theory']],say:`<b>Bloom:</b> classifies objectives and aligns assessment (ends); ICAP describes the engagement activities that reach them (means). Complementary.`},
 {k:'l',ic:'🧠',c:['"Reduce the load on working memory so students learn','more." Does ICAP agree?'],q:'Choose.',o:[['Not always: higher modes are','more effortful and teach more'],['Yes: ICAP also says','less effort is better'],['ICAP says nothing','about effort']],say:`<b>Possibly opposite predictions:</b> in McEldoon (2014), the constructive condition reported more load and, in one lesson, learned more. They agree when the load is germane.`}];
SEQ('icapDesignScene','icapDesignOut',{title:'Climb the ladder: redesign the lesson',hook:'Hook: change what students must produce',unit:'Decision',
 draw(S){let s='';LAD.forEach((l,i)=>{const on=i===0||DONE(S,l[0]),m=MODES[i],y=196-i*44,x=14+i*36;s+=BX(x,y,612-i*72,38,on?m[4]:'#fff',on?m[3]:'#c9cfd9',1.6,10)+`<text x="${x+14}" y="${y+24}" font-weight="700" font-size="11.5" fill="${m[3]}">${m[1]}</text><text x="${x+138}" y="${y+24}" font-size="11.5" fill="#2f3542">${on?l[1]:'?'}</text>`});
  s+=PIL(14,238,198,DONE(S,'t')?'⚖️ same-mode control':'control: ?',DONE(S,'t')?'#34466b':'#b0b6bf',DONE(S,'t')?'#e3ecf7':'#fff')+PIL(221,238,198,DONE(S,'b')?'📐 Bloom = ends':'Bloom: ?',DONE(S,'b')?'#a8854a':'#b0b6bf',DONE(S,'b')?'#f6eedd':'#fff')+PIL(428,238,198,DONE(S,'l')?'🧠 CLT: effort can help':'load: ?',DONE(S,'l')?'#2f8a57':'#b0b6bf',DONE(S,'l')?'#e2f1e6':'#fff');
  return s},top:262,
 rounds:R,end:['Lecture → guided notes → concept map → concept map in true pairs;','compare with a same-mode control; ICAP is the means, Bloom the ends.'],
 endOut:`<b>🏁 ICAP as a tool:</b> explain discrepant findings, choose same-mode controls, code outputs, and design lessons one mode higher.`,extras:[]});
})();

Object.assign(TT,{
'icap-1':{fit:'The theme asks why some studying sticks. ICAP answers the first part: what students do with the material.',
 key:'ICAP defines engagement by <b>overt behaviour</b> in four modes, <b>passive, active, constructive, interactive</b>, and predicts learning increases in the order I &gt; C &gt; A &gt; P.',
 think:'A gym: watching someone lift (passive), moving the weights around (active), designing your own routine (constructive), training with a partner who pushes back (interactive).',
 tip:'Learn the one-word descriptors: receiving, manipulating, generating, dialoguing. The order of the name ICAP is from highest to lowest.'},
'icap-2':{fit:'The theme asks what kind of studying works. This step gives the exact borders between the modes.',
 key:'<b>Constructive</b> means an output with new ideas beyond the material; <b>interactive</b> needs both partners constructive plus turn-taking. Task and mode are <b>orthogonal</b>.',
 think:'Copying a recipe versus inventing your own dish from what is in the fridge.',
 tip:'Watch for traps: selective copying, delete-and-copy summaries, menu choices and one-sided dialogue are all active; copying everything verbatim is even called passive (p. 230).'},
'icap-3':{fit:'The theme asks how to judge whether learning activities work. This step shows why the student\'s output matters.',
 key:'The <b>intended</b> mode of a task can differ from the <b>enacted</b> mode, so outputs must be analysed; modes are <b>hierarchical</b> (each subsumes the lower).',
 think:'A recipe for a cake is not the cake: you have to taste what came out of the oven.',
 tip:'Know the eight assumptions by name, with an example for each; intended versus enacted and hierarchy are the ones a case question can most easily be built on (our note).'},
'icap-4':{fit:'The theme asks why some studying sticks. This step gives ICAP\'s explanation: different thinking processes per mode.',
 key:'<b>Store, integrate, infer, co-infer</b> lead to <b>recall, apply, transfer, co-create</b> (minimal to deepest understanding). The processes are <b>hypothetical</b>.',
 think:'Putting a new book on the floor (store), on the right shelf (integrate), writing notes in the margins linking it to other books (infer), and discussing it in a book club (co-infer).',
 tip:'Exam favourite: which cognitive outcome belongs to which mode, and the fact that the processes are not verified.'},
'icap-5':{fit:'The theme needs evidence, not just a framework. This step checks the ICAP order in whole studies.',
 key:'Menekse et al. (2013): read &lt; highlight &lt; interpret graph &lt; interpret graph with a peer, about <b>8 to 10% per mode</b>; Coleman et al. and Gobert &amp; Clement show the same order.',
 think:'Three different races on three different tracks, and the runners finish in the same order every time.',
 tip:'In Coleman et al. (1997), summarizing counts as active because many summaries did not go beyond the text.'},
'icap-6':{fit:'The theme asks which study methods work. This step shows that the answer depends on how a method is done.',
 key:'One activity in different modes: the <b>higher mode wins</b>; two versions in the <b>same mode tie</b>. Holds in classrooms too.',
 think:'"Is cooking healthy?" depends on whether you steam vegetables or deep-fry them.',
 tip:'Pairs selecting images are active, not interactive: being in a pair is not enough.'},
'icap-7':{fit:'The meeting asks for the limitations of ICAP. This step names them.',
 key:'ICAP can be overridden by <b>shallow assessments</b>, the <b>domain</b> (arbitrary rules, no schema) and <b>task differences within a mode</b>; it is only a rough first cut.',
 think:'A good weather rule of thumb still fails in the mountains or with a broken thermometer.',
 tip:'If an expected ICAP difference is missing, first ask: was the test too easy?'},
'icap-8':{fit:'The meeting asks how to move students from passive to interactive. This step turns ICAP into a design tool.',
 key:'Lecture → guided notes → concept map → concept map in true pairs. ICAP also explains discrepant findings, sets <b>same-mode controls</b>, and differs from <b>CLT</b> and <b>Bloom</b>.',
 think:'Bloom is the destination on the map; ICAP is the vehicle you choose to get there.',
 tip:'ICAP versus cognitive load theory: more effort can mean more learning in ICAP; they agree when the load is germane.'}
});
Object.assign(GLOSS,{
icap:['ICAP framework','Chi and Wylie\'s (2014) framework: four modes of engagement (Interactive, Constructive, Active, Passive) defined by overt behaviour, and the hypothesis that learning increases from passive to interactive.'],
ovb:['Overt behaviour','What a learner visibly does during a learning activity; ICAP uses it as a practical proxy for cognitive engagement.'],
pas:['Passive mode','Receiving: oriented toward the material without doing anything else related to learning (listening without notes).'],
act:['Active mode','Manipulating: a physical action that focuses attention on parts of the material (underlining, pausing a video, copying).'],
con:['Constructive mode','Generating: producing an output with new ideas that go beyond the material (self-explaining, concept maps, own-words notes).'],
int:['Interactive mode','Dialoguing in which both partners are constructive and take turns, building on each other\'s contributions.'],
schema:['Schema','An organized structure of prior knowledge about a topic, which new information can be integrated into.'],
inert:['Inert knowledge','Knowledge stored in isolation that can only be retrieved with the same cue or context.'],
self:['Self-explaining','Explaining to yourself what a sentence or solution step means, generating inferences beyond the text.'],
cmap:['Concept map','A diagram of concepts as nodes connected by labelled links.'],
indd:['Individual dialogue','A dialogue in which one partner generates most contributions and the other mainly agrees; not truly interactive.'],
germ:['Germane load','Mental effort that contributes to learning, in cognitive load theory.']
});
