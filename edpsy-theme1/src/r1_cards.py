# Theme 1 · Reading 1 · Chi & Wylie (2014) · teaching cards in the approved v2 format
A=lambda s:'<span class="ans">⭐ '+s+'</span>'
SO=lambda s:'<span class="soth"><b>So this means:</b> '+s+'</span>'
BR=lambda s:'<span class="bridge">→ '+s+'</span>'
def QS(q,why,items,head='In this step you learn'):
    return ('<p class="zero qstart"><span class="qq">'+q+'</span><b>Why this matters.</b> '+why+
            '<span class="rm"><b>'+head+' '+['','one thing','two things','three things','four things','five things','six things','seven things'][len(items)]+':</b>'+
            ''.join('<span><i>'+str(i+1)+'</i>'+t+'</span>' for i,t in enumerate(items))+'</span></p>')
def RECAP(line,items,shapes,nxt):
    return ('<p class="recap">'+A(line)+'<span class="rm">'+''.join('<span><i>✓</i><b>'+q+'</b> '+a+'</span>' for q,a in items)+
            '</span><b>Typical exam shapes:</b> '+shapes+BR(nxt)+'</p>')
TL=lambda rows:'<span class="rm tl">'+''.join('<span><i>'+a+'</i>'+b+'</span>' for a,b in rows)+'</span>'

STEPS=[]

# ---------- 1 ----------
STEPS.append(dict(t='The question',k='Who wrote it, and what problem it solves',
h2='"Active learning" sounds good, but what does it mean in practice?',
vq='Why do teachers need more than the advice "make learning active", and what does the ICAP framework offer instead?',
scene='icapQScene',cap='Our classroom moments, sorted with the article\'s definitions (pp. 219–221). The four bins are the four modes of Table 1 (p. 221).',
guide=['A student\'s behaviour appears in the card at the bottom.','<b>Decide</b> which mode it shows: is the student only receiving, doing something with the material, producing something new, or building on a partner?','Tap the matching bin; the bin fills and the name of the mode appears.'],
cards=[QS('Everyone agrees students learn better when they are "active". But what exactly should a teacher ask them to do?',
 'This is the first reading of the course. It gives the vocabulary every later theme uses when it asks how students engage with what they learn: a simple way to see, from the outside, how deeply a student is working.',
 ['Who wrote it, and what kind of article it is','Why "active learning" is too vague for teachers','How ICAP defines engagement','The four modes in one sentence each']),
('Who wrote it, and what kind of article is this?',
 '<p>'+A('A theoretical framework with a review of evidence, by Michelene Chi and Ruth Wylie (2014), Arizona State University.')+
 'It was published in <i>Educational Psychologist</i> (volume 49, pages 219–243). It does not report one new experiment. It proposes a framework, <b>ICAP</b>, explains the thinking processes behind it, and then checks it against laboratory and classroom studies that others (and the authors\' own lab) carried out. An earlier version of the idea appeared in Chi (2009) under the name DOLA (Differentiated Overt Learning Activities).'+
 SO('read it as a theory with evidence: a claim (the ICAP hypothesis), reasons for the claim, supporting studies, and limits.')+BR('Next: the problem it solves.')+'</p>'),
('Why is "make learning active" not enough advice?',
 '<p>'+A('Because it does not tell teachers what to do, which activity is best, or how to improve an existing assignment.')+
 '"Active learning" is usually defined as engaging cognitively and meaningfully with the material (Bonwell &amp; Eison, 1991): getting involved and actually thinking about it, instead of only taking it in (King, 1993). The authors name three practical problems with that advice (p. 220):'+
 TL([('1','it does not say <b>how</b> to create activities that overcome passive learning'),('2','teachers have few criteria to decide <b>which</b> activities are best'),('3','there are no guidelines for <b>modifying</b> favourite existing assignments')])+
 '<i>Our example:</i> a teacher told to "make the lesson active" might add a worksheet where students copy definitions. Is that active learning? The general advice cannot tell her.'+
 SO('ICAP was built to turn a vague slogan into concrete, observable categories.')+BR('Next: how ICAP defines engagement.')+'</p>'),
('How does ICAP define engagement?',
 '<p>'+A('By what students visibly do while learning: their overt behaviour.')+
 'Research on engagement often looks at motivation (interest in getting involved), broad behaviour (attending class, doing homework) or emotion (feelings about school). ICAP looks at something more fine-grained: <b>cognitive engagement</b>, read from the <b>overt behaviours</b> a student shows during a learning activity, such as summarizing at the end of each paragraph. Overt behaviour is an imperfect but practical proxy: teachers can see it, and it tells them which mode a student is probably in (pp. 219–220).'+
 SO('ICAP does not ask "is she motivated?" but "what is she doing with the material right now?"')+BR('Next: the four modes.')+'</p>'),
('What are the four modes?',
 '<p>'+A('Passive (receiving), active (manipulating), constructive (generating) and interactive (dialoguing).')+
 TL([('😶 P','<b>Passive</b>: oriented toward the material and receiving it, without doing anything else, such as listening to a lecture without notes'),('✍️ A','<b>Active</b>: some physical manipulation of the material, such as underlining or copying'),('💡 C','<b>Constructive</b>: producing something that goes beyond the material, such as explaining in your own words'),('💬 I','<b>Interactive</b>: a dialogue in which both partners are constructive and take turns')])+
 'The <b>ICAP hypothesis</b>: as students move from passive to active to constructive to interactive, their learning increases (I > C > A > P).'+
 SO('the name ICAP is simply the four modes from highest to lowest.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('ICAP turns "active learning" into four observable modes of engagement and predicts that learning increases from passive to interactive.',
 [('Who and what?','Chi &amp; Wylie (2014), <i>Educational Psychologist</i>: a framework plus a review of evidence.'),('The problem?','"Active learning" does not tell teachers how, which, or how to modify.'),('Engagement?','Defined by overt behaviour during learning.'),('The modes?','Passive, active, constructive, interactive; hypothesis I > C > A > P.')],
 'classify a described student behaviour into one of the four modes; state the ICAP hypothesis in the right order.',
 'Next step: ② each mode in detail.'))],
trap=('ICAP is about how motivated or interested students are.','ICAP is about cognitive engagement read from overt behaviour: what students visibly do with the material during a learning activity.')))

# ---------- 2 ----------
STEPS.append(dict(t='The four modes',k='Table 1: the same task, done in four ways',
h2='Receiving, manipulating, generating, dialoguing',
vq='What exactly counts as passive, active, constructive and interactive, and where are the borders between them?',
scene='icapModesScene',cap='Redrawn from Table 1 (p. 221): three instructional tasks (listening, reading, watching) and examples of each mode. The edge cases are the article\'s own (pp. 222–224).',
guide=['A task (listening, reading or watching a video) and what a student does appear.','<b>Decide</b> the mode. Watch for the borders: copying, repeating and one-sided talk.','The row of the table lights up with the article\'s examples.'],
cards=[QS('Two students both "take notes". Can they still be in different modes?',
 'Step 1 named the four modes. This step defines each one precisely, because exam questions usually hide the answer in a detail: copying versus own words, a real dialogue versus one partner talking.',
 ['Passive and active','Constructive: going beyond the material','Interactive: two criteria','Why the task does not decide the mode']),
('When is a student passive, and when active?',
 '<p>'+A('Passive is receiving without doing anything else; active is physically manipulating the material in a way that focuses attention.')+
 '<b>Passive</b>: oriented toward the material and receiving it, for example listening to a lecture without taking notes, or reading silently. The authors admit a passive-looking student may be thinking deeply inside; ICAP goes by what is visible (p. 221). <b>Active</b>: some overt motoric action, such as underlining, highlighting, pausing and rewinding a video, copying solution steps, or choosing an answer from a menu. The action must focus attention: reading a whole passage aloud is closer to passive, because nothing is singled out (p. 222).'+
 SO('active means "doing something to the material", but not yet adding anything new.')+BR('Next: constructive.')+'</p>'),
('What makes an activity constructive?',
 '<p>'+A('The student produces an output with new ideas that go beyond the information given.')+'Because ICAP looks at the learner, it separates the teacher\'s role from the learner\'s: tutors who give hints and prompts work because they get the student to respond constructively (Chi et al., 2001); a yes or no answer to a prompt is only active (pp. 222–223). '+
 '<b>Constructive</b> (generative) behaviours include self-explaining, drawing a concept map, taking notes in your own words, asking questions, comparing and contrasting, generating predictions, drawing analogies and reflecting on your understanding (p. 222). The test is the output: does it contain something that was not in the material? A self-explanation that repeats the sentence is only active. <i>The article\'s example:</i> drawing a free-body diagram for a physics solution that had none is constructive; copying a diagram that was already there is active.'+
 SO('the question is never "did she write?" but "did she write something new?"')+BR('Next: interactive.')+'</p>'),
('When is a dialogue interactive?',
 '<p>'+A('Only when both partners are constructive and there is enough turn-taking.')+
 'ICAP restricts <b>interactive</b> to dialogue that meets two criteria (p. 223):'+
 TL([('1','both partners\' utterances are mainly <b>constructive</b>: each adds knowledge beyond the material and beyond what the partner said'),('2','there is a sufficient degree of <b>turn-taking</b>')])+
 'So two students copying each other\'s homework are only active. When one partner dominates and the other just says "uh-huh", it is an <b>individual dialogue</b>: the speaker is constructive, the listener only active. A real <b>joint dialogue</b> (defending positions, asking and answering each other\'s questions, building on each other) can produce ideas neither could have reached alone. The partner can also be a teacher or a computer agent, if it responds in a content-relevant way.'+
 SO('group work is not automatically interactive. The authors suggest this may explain why some collaborative learning studies found no advantage.')+BR('Next: the task versus the mode.')+'</p>'),
('Does the task decide the mode?',
 '<p>'+A('No: the instructional task and the mode of engagement are independent ("orthogonal").')+
 'Table 1 (p. 221) shows three tasks (listening to a lecture, reading a text, watching a video), and each can be done in all four modes. While reading, a student can read silently (passive), underline (active), take notes in her own words (constructive) or ask and answer questions with a partner (interactive). The same holds for so-called interactive computer systems: choosing from a menu is only active, whatever the software is called (pp. 223–224).'+
 SO('to judge the mode, look at what the learner does, not at the lesson format.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Passive receives, active manipulates, constructive generates something new, and interactive is a constructive dialogue with turn-taking; any task can be done in any mode.',
 [('Passive versus active?','Receiving only, versus manipulation that focuses attention (underlining, pausing, copying).'),('Constructive?','Output with new ideas beyond the material; repeating or copying is only active.'),('Interactive?','Both partners constructive plus turn-taking; one-sided talk is individual dialogue.'),('Task versus mode?','Orthogonal: reading, listening or watching can each be done in all four modes.')],
 'classify a note-taking, summarizing or group-work example, including the tricky ones (copy-and-delete summary, one-sided dialogue, menu choice).',
 'Next step: ③ the assumptions behind the taxonomy.'))],
trap=('Working in a group is always interactive.','Interactive requires both partners to be constructive with enough turn-taking; copying each other is active, and one partner doing the thinking is an individual dialogue.')))

# ---------- 3 ----------
STEPS.append(dict(t='The assumptions',k='Eight assumptions behind the taxonomy',
h2='Intended is not the same as enacted',
vq='What does ICAP assume when it classifies behaviour, and why must a teacher look at the student\'s output?',
scene='icapAssumeScene',cap='Our classroom cases, judged with the eight assumptions of the taxonomy (pp. 224–225).',
guide=['A teacher\'s task and what the student actually produced appear.','<b>Decide</b> the mode the student really enacted, or which assumption the case shows.','The assumption is named, with the article\'s reasoning.'],
cards=[QS('A teacher asks for a summary, and a student deletes sentences and copies the rest. Which mode was that?',
 'Step 2 defined the modes. Classifying real behaviour is harder: the task a teacher sets is not always the activity a student performs. The authors list eight assumptions that make the taxonomy usable, and several of them are favourite exam material.',
 ['Content relevance and intended versus enacted','Why outputs must be analysed','Why externalising helps','Probability, independence, hierarchy and boundaries']),
('What do "content relevant" and "intended versus enacted" mean?',
 '<p>'+A('The behaviour must be about the content, and the mode a task intends is not guaranteed to be the mode the student carries out.')+
 '<b>Content relevant</b>: pointing at random figures on the board is not beneficial active behaviour; outputs and dialogues must be about the material. <b>Intended versus enacted</b>: a teacher can design a constructive task (write a summary), but a student can reduce it to an active one (summarize by delete-and-copy). There can also be a mismatch the other way: a student who looks only active (underlining) may covertly be constructive (thinking deeply). ICAP still goes by overt behaviour, because it is the best non-invasive measure and gives teachers concrete criteria (p. 224).'+
 SO('a task is a plan; the mode is what actually happened.')+BR('Next: how to know what happened.')+'</p>'),
('How can a teacher know which mode was enacted?',
 '<p>'+A('By analysing the output: the summary, the concept map, the transcript of the dialogue.')+
 'Because intended and enacted modes can differ, a content analysis of what the learner produced is needed to confirm the actual mode. For dialogues, it shows whether a pair had a joint dialogue (both constructive) or an individual one (p. 224). Later the article turns this into a tool: rubrics to code students\' outputs (step 8).'+
 SO('ICAP is checked at the end of an activity, not only at the design stage.')+BR('Next: why writing things down helps.')+'</p>'),
('Why does externalising an output help?',
 '<p>'+A('Static outputs such as notes and diagrams have practical, cognitive, learning and epistemic advantages.')+
 TL([('Practical','teachers and researchers can check whether the task was done as intended'),('Cognitive','it reduces cognitive load: a large concept map is hard to hold in memory, easy on paper'),('Learning','the output becomes new material to examine, infer from, or learn from errors; producing it lets you monitor whether you know it'),('Epistemic','it commits the student to that knowledge and gives a sense of ownership')])+
 SO('generating covertly is possible, but putting it on paper (or in words) has extra benefits (p. 224).')+BR('Next: the remaining four assumptions.')+'</p>'),
('What are the other four assumptions?',
 '<p>'+A('Greater probability, independence, hierarchy, and soft boundaries between modes.')+
 TL([('Probability','overt behaviour only makes a mode <b>more likely</b>; a listener may sometimes self-explain silently'),('Independence','engagement mode is independent of how instruction is delivered (the orthogonality of step 2)'),('Hierarchy','each higher mode <b>subsumes</b> the lower: interactive includes constructive, constructive includes active (drawing is a motoric act), active includes passive (you attend to what you underline)'),('Boundaries','borders are not rigid; problem solving can be active (plug-and-chug into a formula) or constructive (rederiving an equation, reconceptualizing the problem)')])+
 SO('the hierarchy is what makes the ICAP order logical: each mode adds processes to the one below (pp. 224–225).')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Classifying engagement assumes content relevance, checks the enacted mode by analysing outputs, values externalised products, and treats the modes as probable, independent of instruction, hierarchical and softly bounded.',
 [('Intended versus enacted?','The task sets a mode; the student may enact a lower (or covertly higher) one.'),('How to tell?','Analyse the output or dialogue transcript.'),('Externalising?','Practical, cognitive (load), learning and epistemic advantages.'),('Hierarchy?','Higher modes subsume lower ones: I includes C includes A includes P.')],
 'identify the enacted mode when a student undermines a task (copy-and-delete summary); name the assumption a case illustrates; explain "subsumes".',
 'Next step: ④ what happens in the mind in each mode.'))],
trap=('If the teacher designs a constructive task, the students are constructive.','The intended mode is not guaranteed; students can enact a lower mode (for example a delete-and-copy summary), which only analysing the output reveals.')))

# ---------- 4 ----------
STEPS.append(dict(t='Knowledge-change processes',k='Table 2: from behaviour to processes to outcomes',
h2='Store, integrate, infer, co-infer',
vq='Why should the modes lead to different learning, and what can a student do afterwards with knowledge from each mode?',
scene='icapChainScene',cap='Redrawn from Table 2 (p. 228): processes, changes in knowledge, cognitive outcomes and levels of understanding per mode. The blood clot and circulatory system examples are the article\'s (pp. 225–228).',
guide=['A mode lights up on the left.','<b>Build its chain</b>: choose its knowledge-change process, then what the student can do afterwards.','The chain completes into Table 2, row by row.'],
cards=[QS('Why would explaining something to yourself make you understand it better than underlining it?',
 'Steps 2 and 3 were about behaviour. This step goes underneath: the authors propose a different thinking process for each mode, and those processes explain why the learning outcomes should differ. This is Table 2, the heart of the framework.',
 ['The four knowledge-change processes','Inert knowledge, and what you can do afterwards','What changes in your knowledge, and the assumptions','How solid the evidence for these processes is']),
('What are the four knowledge-change processes?',
 '<p>'+A('Store (passive), integrate (active), infer (constructive) and co-infer (interactive).')+
 TL([('Store','new information is stored in an isolated, encapsulated way, not linked to prior knowledge'),('Integrate','emphasizing parts of the material activates a relevant schema (prior knowledge), and new information is assimilated into it, filling gaps'),('Infer','new information is integrated and new knowledge is inferred: elaborating, revising, repairing, reorganizing, comparing, reflecting'),('Co-infer','each partner infers, and builds on the inferences the other partner contributes, in a cumulative spiral')])+
 'A <b>schema</b> is an organized structure of what you already know about a topic. Each higher process includes the lower ones (p. 226).'+
 SO('the modes differ not in effort for its own sake, but in how much the new knowledge gets connected and extended.')+BR('Next: what that does to your knowledge.')+'</p>'),
('What is "inert" knowledge, and why is passive learning at risk of it?',
 '<p>'+A('Knowledge stored in isolation can only be retrieved with the same cue or context; passive receiving risks it because it stores information without linking it to prior knowledge.')+
 '<i>The article\'s example</i> (Scardamalia, 1992, p. 226): a student read how blood clots and could repeat it: platelets form a scab that protects the cut. Asked for her own theory, she said the cut vessel dies and the heart stops sending blood there. The new knowledge had been stored next to her old ideas, not integrated with them. Such <b>inert</b> knowledge (Whitehead, 1929) comes back only when the question matches how it was learned, like an exam question from a specific chapter.'+
 SO('you can "know" something and still not use it when the situation changes.')+BR('Next: the outcomes per mode.')+'</p>'),
('What can a learner do afterwards in each mode?',
 '<p>'+A('Recall after passive, apply after active, transfer after constructive, co-create after interactive.')+
 TL([('Recall','minimal understanding: reproduce in an identical context (a procedure for the same kind of ATM, retrieved only with the same context or an episodic cue such as the problem shown last Tuesday)'),('Apply','shallow understanding: use in similar but not identical situations'),('Transfer','deep understanding: use in a novel context or explain new concepts; the schema can be revised (accommodated), as in moving from a single-loop to a double-loop model of the circulatory system (Chi et al., 1994)'),('Co-create','deepest understanding: invent new products, interpretations or ideas neither partner had alone')])+
 SO('the order I &gt; C &gt; A &gt; P already follows from the hierarchy of the behaviours; the processes add further reasons to expect it (p. 229).')+BR('Next: the changes in knowledge, and the assumptions.')+'</p>'),
('What changes in your knowledge, and what do the processes assume?',
 '<p>'+A('Each mode changes knowledge differently, and the authors assume the processes differ between modes, are separate from task-specific processes, are the same within a mode, and cause different outcomes.')+
 '<b>Expected changes in knowledge</b> (Table 2, p. 228):'+
 TL([('P','new knowledge is stored, but encapsulated'),('A','the existing schema becomes more complete, coherent and strengthened'),('C','new inferences create knowledge beyond what was given: the schema is enriched, mental models can be revised (accommodated) and linked to other schemas'),('I','new knowledge and perspectives emerge that neither partner knew')])+
 '<b>Assumptions about the processes</b> (pp. 226–227): (1) the processes <b>differ</b> between modes (the main assumption); (2) they are <b>distinct from task-specific processes</b> such as decoding words or searching a problem space, and supplement them; (3) all activities <b>within one mode share the same process</b> (underlining and delete-summarizing both focus attention; self-explaining and concept mapping both infer); (4) different processes cause <b>different cognitive outcomes</b>. <i>The article\'s co-inferring example</i> (Alice and Bob, p. 226): Alice infers something and shares it, Bob builds his own inference on it, and Alice builds on that, so the inferences stack up.'+
 SO('assumption 3 is why ICAP can generalize from one activity to all activities in the same mode.')+BR('Next: how certain all this is.')+'</p>'),
('Have these processes been shown to happen?',
 '<p>'+A('No: the authors state that the knowledge-change processes are hypothetical and have not been verified directly.')+
 'Their main assumption is not that they named the processes exactly right, but that the processes differ between modes (p. 226). In their comparison with other theories they repeat the caveat: they have not carried out studies to verify that these processes take place (p. 239). What has been tested is the predicted order of learning outcomes (step 5).'+
 SO('the behaviour-to-outcome link has evidence; the processes in between are a reasoned hypothesis. Exams like this distinction.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('Each mode triggers a different knowledge-change process (store, integrate, infer, co-infer), giving recall, apply, transfer or co-create, from minimal to deepest understanding; the processes themselves are hypothesized, not verified.',
 [('Processes?','Store, integrate, infer, co-infer, each including the ones below.'),('Inert knowledge?','Stored in isolation, retrieved only with the same cue (the blood clot example).'),('Outcomes?','Recall, apply, transfer, co-create; minimal, shallow, deep, deepest understanding.'),('Status?','Processes are hypothetical; the outcome order is what has been tested.')],
 'match a mode to its process or outcome in Table 2; recognise that the processes are hypothesized.',
 'Next step: ⑤ the evidence for the ICAP order.'))],
trap=('ICAP has shown that students in the constructive mode engage in inferring processes.','The knowledge-change processes are hypothesized; the authors say they have not verified them. The evidence concerns the predicted order of learning outcomes.')))

# ---------- 5 ----------
STEPS.append(dict(t='The evidence: whole studies',k='Studies that compared three or four modes at once',
h2='Does learning really climb from P to I?',
vq='Which studies compared several modes at once, and what did they find?',
scene='icapEvidScene',cap='Pattern redrawn from Figure 2 (Menekse et al., 2013) and Figure 3 (Coleman et al., 1997), p. 230; the bar heights are illustrative of the order, not exact values. Gobert and Clement (1999) is described on p. 229.',
guide=['A study design appears: its conditions in random order.','<b>Predict</b> which condition learned most, and what order the rest fall in.','The bars rise in the order the study found.'],
cards=[QS('If you test all four modes on the same material, does the ICAP order appear?',
 'Steps 1 to 4 built the framework. Because it is derived from reasoning, the authors must show evidence. This step covers the strongest tests: single studies that compared three or four modes. Step 6 covers pairwise comparisons.',
 ['The study with all four modes','A study with three roles','A study with three study methods','What this evidence shows']),
('What did the study with all four modes find?',
 '<p>'+A('Learning improved at each step up: interactive > constructive > active > passive, by roughly 8 to 10% per mode.')+
 'In the authors\' lab study in materials science (Menekse, Stump, Krause &amp; Chi, 2013), after a short background text, students either <b>read</b> a passage (passive), <b>read and highlighted</b> important sentences (active), <b>interpreted a graph</b> carrying the same information without reading the passage (constructive), or <b>interpreted the graph with a peer</b> (interactive). Pretest to posttest gains followed the ICAP order (Figure 2, p. 229–230).'+
 SO('this is the strongest single test, because all four modes were compared on the same content.')+BR('Next: a study with three roles.')+'</p>'),
('What did the three-role study find?',
 '<p>'+A('Listening &lt; summarizing &lt; explaining, on near and far transfer tests.')+
 'In Coleman, Brown and Rivkin (1997), on evolutionary biology, groups of three students rotated roles: <b>listening</b> to another student (passive), <b>summarizing</b> (active, because many summaries did not go beyond the given text) and <b>explaining</b> (constructive). The authors reinterpreted the conditions in ICAP terms and averaged over whether students prepared to teach. Scores rose from listening to summarizing to explaining (Figure 3, p. 230). It was not interactive, because the "partners" were told only to listen.'+
 SO('the ICAP label depends on what students actually did: summaries that copy the text count as active.')+BR('Next: a study with three study methods.')+'</p>'),
('What did the plate tectonics study find?',
 '<p>'+A('Drawing diagrams (constructive) > writing summaries (active) > only reading (passive).')+
 'Gobert and Clement (1999) had students learn about plate tectonics by drawing diagrams from the text, writing summaries, or only reading. As ICAP predicts, the diagram group did best on spatial and causal knowledge, the summary group next, and the reading group least (p. 229).'+
 SO('three different studies, three different topics, the same order.')+BR('Next: what this evidence does and does not show.')+'</p>'),
('What does this evidence show, and what not?',
 '<p>'+A('It supports the predicted order of outcomes; most of it is reinterpreted from studies not designed to test ICAP.')+
 'Except for Menekse et al. (2013), the studies were classified into modes afterwards, by the authors (our observation: they reinterpret existing conditions in ICAP terms). That makes the evidence consistent with ICAP, but the classification itself is part of the argument. Step 7 shows the authors\' own caveats.'+
 SO('read the evidence as support for the order, not as proof of the processes behind it.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('The four-mode study (Menekse et al., 2013) and two three-mode studies (Coleman et al., 1997; Gobert &amp; Clement, 1999) found learning in the ICAP order.',
 [('Four modes?','Read &lt; highlight &lt; interpret graph &lt; interpret graph with a peer; about 8 to 10% per mode.'),('Three roles?','Listen &lt; summarize &lt; explain (near and far transfer).'),('Three methods?','Read &lt; summarize &lt; draw diagrams.'),('Caveat?','Mostly reinterpreted studies; supports the order, not the hypothesized processes.')],
 'predict the order of conditions in a described study; classify each condition into a mode; read Figure 2 or 3.',
 'Next step: ⑥ one activity, done in different modes.'))],
trap=('In Coleman et al. (1997), summarizing was a constructive activity.','The authors classify it as active, because many summaries did not go beyond the given text; explaining was the constructive condition.')))

# ---------- 6 ----------
STEPS.append(dict(t='The evidence: same activity, different modes',k='Tables 3 to 6: note taking, concept mapping, self-explaining, classrooms',
h2='It is not the activity, it is how it is done',
vq='What happens when the same activity is implemented in different modes, or in the same mode?',
scene='icapPairsScene',cap='Comparisons redrawn from Tables 3 (note taking, p. 231), 4 (concept mapping, p. 231), 5 (self-explaining, p. 232) and 6 (classroom studies, p. 234). "&gt;" means better learning, "=" no difference.',
guide=['Two versions of the same activity appear.','<b>Classify</b> both, then <b>predict</b>: better, worse or equal?','The study and its result appear.'],
cards=[QS('Is note taking good for learning? Is concept mapping? Is self-explaining?',
 'Step 5 compared different activities. This step uses a sharper test: one activity done in two ways. If ICAP is right, the version in the higher mode should win, and two versions in the same mode should tie.',
 ['Note taking in different modes','Concept mapping in different modes','Self-explaining in different modes','Classroom studies','Which comparisons are still missing']),
('What happens with note taking?',
 '<p>'+A('Underlining beats only reading, free-form notes beat cut-and-paste notes, and two active versions tie.')+'Careful with copying: Table 1 lists verbatim notes as active, but copying notes verbatim in their entirety is called passive (p. 230), because no part gets singled out. '+
 TL([('A &gt; P','underlining the most important sentence per paragraph beats just reading (Rickards &amp; Friedman, 1978)'),('C &gt; P','students who took notes in an online notepad solved problems better than those who studied passively (Trafton &amp; Trickett, 2001; a correlation)'),('C &gt; A','free-form notes beat cutting and pasting text segments (Bauer &amp; Koedinger, 2007)'),('A = A','highlighting equals pasting notes (Bauer &amp; Koedinger, 2007)')])+
 'Collaborative note taking produced better notes (more reflections and questions) than taking notes alone, but the small classroom sample showed no learning difference (Kam et al., 2005).'+
 SO('"note taking" is not one thing: verbatim copying, copy-paste and notes in your own words sit in different modes.')+BR('Next: concept maps.')+'</p>'),
('What happens with concept mapping?',
 '<p>'+A('Copying a map beats reading it, building or correcting a map beats passive study, generating link labels beats selecting them, and building maps together beats building alone.')+
 'A <b>concept map</b> shows concepts as nodes connected by labelled links ("wolves" prey upon "deer"). Copying a map (A) beat reading it (P) (Willerman &amp; Mac Harg, 1991). Generating or correcting maps (C) beat reading text (Chang et al., 2002), a lecture (Schmid &amp; Telaro, 1990, only for higher-level material and students with low prior knowledge) and whole-class discussion (P), which the authors count as passive for most students, who only listen. Generating labels for links (C) beat selecting them (A) (Yin et al., 2005). Building maps collaboratively (I) beat individually (C) (Czerniak &amp; Haney, 1998; Okebukola &amp; Jegede, 1988). Two interactive versions, with or without extra textbook chapters, tied (van Boxtel et al., 2000).'+
 SO('a concept map can be passive, active, constructive or interactive, depending on what the student must produce.')+BR('Next: self-explaining.')+'</p>'),
('What happens with self-explaining?',
 '<p>'+A('Constructive self-explaining beats repeating or rereading; explaining with a partner beats explaining alone.')+
 '<b>Self-explaining</b> means explaining to yourself what a sentence or a solution step means. Explaining sentences beat repeating them (O\'Reilly et al., 1998; the text calls repeating active, although Table 5 places this study in the passive column); explaining beat rereading, for learning (Chi et al., 1994) and for judging your own understanding (Griffin et al., 2008); children who explained how a beam balanced learned more than children who watched (Pine &amp; Messer, 2000). Choosing a justification from a menu is an active form, and still beat just studying the example (Conati &amp; VanLehn, 2000). Explaining with a partner beat explaining alone (Hausmann et al., 2008); in groups of four, responding to and building on each other\'s explanations beat only explaining your own (Kramarski &amp; Dudai, 2009). Explaining your own versus a puppet\'s misinterpretations, both constructive, tied (Pillow et al., 2002).'+
 SO('across three common activities, the higher mode wins and same-mode versions tie, as ICAP predicts (pp. 230–234).')+BR('Next: classroom studies.')+'</p>'),
('Does it hold in real classrooms?',
 '<p>'+A('Yes: classroom studies reinterpreted with ICAP show the same pattern (Table 6).')+
 'Scaffolded partial notes (A) beat a full handout (P) (Russell et al., 1983); peer tutoring and jigsaw groups (I) beat guided notes or gathering information alone (A); peer discussion and group activities (I) beat a traditional lecture (P) (Deslauriers et al., 2011). Working together is not enough: pairs who <b>drew</b> molecules (I) beat pairs who <b>selected</b> images (A) (Zhang &amp; Linn, 2013). When classroom interventions mix activities, the authors classify them by their highest mode (pp. 234–235).'+
 SO('the pattern is not a laboratory artefact; and "in pairs" only counts as interactive when both partners generate.')+BR('Next: what the research has not yet compared.')+'</p>'),
('Which comparisons are missing from the research?',
 '<p>'+A('Most studies compared a constructive activity with a passive one; few compared constructive with active, interactive or another constructive version.')+
 'In Tables 3 to 5, each cell is a pair of modes; "no known studies" marks what has not been tested, and the shaded diagonal cells hold same-mode comparisons, where ICAP predicts no difference (p. 237). More findings that fit the order: taking notes beat no notes for far transfer, and summarizing after each lecture segment equalled summarizing throughout, both active (Peper &amp; Mayer, 1986); incomplete or faded worked examples, where students must infer the missing steps (C), beat complete ones (Atkinson et al., 2003; Stark, 1999); in classrooms, adding compare-and-contrast or guided prompts to problem solving (C) beat problem solving alone (A) (Docktor et al., 2010; Whitten, 2011), and discussing cause and effect with a peer (I) beat watching the teacher do it (P) (Hendricks, 2001).'+
 SO('a win against a passive control only shows that more engagement helps; the stricter test is against another activity in the same mode (step 8).')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('When one activity is implemented in different modes, the higher mode learns more; when two versions share a mode, they tie; classroom studies show the same.',
 [('Note taking?','Underline &gt; read; own-words notes &gt; cut-and-paste; highlight = paste.'),('Concept maps?','Copy &gt; read; generate labels &gt; select labels; collaborative &gt; individual.'),('Self-explaining?','Explain &gt; repeat or reread; with partner &gt; alone; own = puppet.'),('Classrooms?','Same pattern; pairs selecting images are only active.')],
 'predict whether one version of an activity beats another; explain a "no difference" result with ICAP.',
 'Next step: ⑦ when ICAP may not hold.'))],
trap=('Two different activities in the same ICAP mode always lead to the same learning.','Same-mode versions often tie, but the authors show exceptions (step 7): activities within one mode can differ in how demanding they are.')))

# ---------- 7 ----------
STEPS.append(dict(t='When ICAP may not hold',k='Three factors that can override the hypothesis',
h2='Easy tests, arbitrary rules, and tasks that differ within a mode',
vq='What are the limitations of the ICAP framework, and when may its predictions fail?',
scene='icapLimitsScene',cap='Our cases, each matched to one of the three overriding factors the authors describe (pp. 235–237), plus the caveats on pp. 238–239.',
guide=['A surprising result appears: the predicted mode did not win.','<b>Diagnose</b> which factor explains it.','The article\'s own example of that factor appears.'],
cards=[QS('A constructive activity did not beat an active one. Is ICAP wrong?',
 'Knowing a framework\'s limits is one of the meeting\'s learning goals. The authors name three factors that can override the ICAP prediction, plus two caveats about the framework itself.',
 ['Shallow assessments','Domains with no deeper rationale','Task differences within a mode','The caveats about the framework']),
('Why can the type of test hide ICAP differences?',
 '<p>'+A('Shallow questions that only ask for recall can be answered after passive learning, so they do not show the differences.')+
 'Easy or shallow assessment questions are generally insensitive to interventions. Aleven and Koedinger (2002) found no advantage of explaining on easy-to-guess geometry items, but clear benefits on hard-to-guess and transfer problems. In the four-mode study (Menekse et al., 2013), easy multiple-choice questions showed no differences between modes; harder items did (p. 235).'+
 SO('a null result may say more about the test than about the learning.')+BR('Next: the domain.')+'</p>'),
('Why can the domain matter?',
 '<p>'+A('Some topics have no deeper rationale to discover, or students lack the schema to build on, so more engagement may not help.')+
 'Such domains are rare, according to the authors. Example 1: English articles (a, an, the) follow human-made rules with exceptions. Selecting the article plus the rule did not beat selecting the article alone (Wylie, 2011): either both were active, or explaining simply does not help where there is no logic to work out. Example 2: <b>emergence</b> in science (how molecule behaviour at the micro level produces a pattern at the macro level) is so foreign that constructive prompts helped students learn only micro-level details (Chi et al., 2012) (p. 236).'+
 SO('constructive work needs material that can be reasoned about, and knowledge to reason with.')+BR('Next: differences inside a mode.')+'</p>'),
('Can two activities in the same mode lead to different learning?',
 '<p>'+A('Yes: activities within one mode can differ in how demanding they are, as in invent versus compare-and-contrast.')+
 'Chi, Dohmen and colleagues (2012) had sixth graders in pairs learn about projectile motion, either <b>inventing</b> one method to predict where projectiles land, or <b>comparing and contrasting</b> the same trajectories. Both are interactive, yet inventing produced more learning. The worksheets showed why: 100% of the invent groups made statements linking three features, against 10% of the compare-contrast groups, who mostly compared single features (pp. 236–237).'+
 SO('ICAP predicts across modes, not within them; within-mode differences need a finer, cognitive analysis.')+BR('Next: the caveats.')+'</p>'),
('What else should you keep in mind about ICAP?',
 '<p>'+A('Overt behaviour is a rough first cut, the knowledge-change processes are hypothetical, and other theoretical views are possible.')+
 'The authors call the taxonomy only a rough first approximation: it looks at only one aspect of learning, what students do (p. 235). They also admit that the processes behind each mode are not verified, and that other interpretations of ICAP may exist, although they could not derive the ICAP hypothesis from them (p. 239). Add from step 3: overt behaviour is only a probable indicator of covert thinking.'+
 SO('use ICAP as a strong rule of thumb with known blind spots, not as a law.')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('ICAP can be overridden by shallow assessments, by domains without a deeper rationale or schema, and by task differences within a mode; its processes are hypothetical and overt behaviour is a rough indicator.',
 [('Assessment?','Shallow recall items show no differences (Menekse et al., 2013; Aleven &amp; Koedinger, 2002).'),('Domain?','Arbitrary rules (English articles) and emergence.'),('Within a mode?','Invent &gt; compare-and-contrast, both interactive (100% versus 10% triple-feature statements).'),('Caveats?','Only a rough first approximation; hypothetical processes; behaviour only probable.')],
 'name the limitation that explains an unexpected result; distinguish across-mode from within-mode predictions.',
 'Next step: ⑧ ICAP as a tool, and how it compares with other theories.'))],
trap=('A study where a constructive task did not beat an active one disproves ICAP.','It may reflect a shallow test, a domain without deeper rationale, or a task enacted in a lower mode; ICAP names these overriding factors itself.')))

# ---------- 8 ----------
STEPS.append(dict(t='ICAP as a tool',k='Explain, choose controls, evaluate, design; and other theories',
h2='From passive to interactive: designing with ICAP',
vq='How can teachers and researchers use ICAP, and how does it differ from constructivism, cognitive load theory and Bloom\'s taxonomy?',
scene='icapDesignScene',cap='Our lesson redesign, built step by step with the uses of ICAP the authors describe (pp. 237–238); the theory comparison is from pp. 238–240.',
guide=['A passive lesson appears: a lecture on the water cycle (our example).','<b>Choose</b> a change for each level: make it active, then constructive, then interactive.','The lesson climbs the ICAP ladder; then match ICAP to the theories it differs from.'],
cards=[QS('A teacher wants to turn her lecture into a lesson that engages students more deeply. What does she change?',
 'This is where ICAP becomes practical: the meeting asks how to design activities that move students from passive to interactive. The authors also position ICAP against three well-known theories, a common source of exam questions.',
 ['ICAP as a tool for research','ICAP as a tool for design','ICAP versus constructivism and cognitive load theory','ICAP versus Bloom\'s taxonomy']),
('How does ICAP help researchers?',
 '<p>'+A('It explains discrepant findings, dictates fair control conditions and gives a rubric for coding outputs.')+
 TL([('Explain','summarizing helped in one study and not in another: answering who-what questions (constructive) was compared with reading aloud (passive) (Mastropieri et al., 2001), while summarizing by selecting sentences (active) was compared with explaining (constructive) (Coleman et al., 1997); the "contradiction" is systematic'),('Control','the most stringent test compares an intervention with another one in the <b>same mode</b>; otherwise a win may only show more engagement, not a special effect'),('Evaluate','code outputs: a concept map that uses only the six concepts given is active; one that adds new nodes is constructive')])+
 SO('whether an activity "works" depends on how it was implemented, what it was compared with, and how students did it (pp. 237–238).')+BR('Next: design.')+'</p>'),
('How does ICAP help teachers design lessons?',
 '<p>'+A('Move each activity one mode up: from listening to guided notes, to building a concept map, to building it with a partner.')+
 'The authors\' design guidance (p. 238): a teacher who lectures (passive) can give a guided-notes worksheet (active), prompt students to build a concept map during the lecture (constructive), and make group work truly interactive by making sure partners must generate, not just sit together. Initial teacher workshops were promising: teachers understood the framework and applied it to new lessons. It also guides computer-based learning: menu choices are cheap to build but only active.'+
 SO('this answers the meeting\'s design question: change what students must produce, and make dialogue mutual.')+BR('Next: ICAP and two other theories.')+'</p>'),
('How does ICAP differ from constructivism and cognitive load theory?',
 '<p>'+A('ICAP is a more concrete, fine-grained version of constructivism, and it may predict the opposite of cognitive load theory.')+
 '<b>Constructivism</b> says learners should construct their own understanding. ICAP shares the focus on the learner, but differentiates activities more concretely; "constructing" in ICAP means integrating and inferring to understand, not discovering facts yourself. <b>Cognitive load theory</b> focuses on the load imposed by the instructional materials and aims to reduce extraneous load on limited working memory; ICAP focuses on what learners do. ICAP predicts that higher modes are more effortful <i>and</i> produce more learning: in McEldoon (2014), students who generated intermediate steps and self-explanations reported higher load and, in one lesson, learned more. The two agree when the extra effort is germane (useful) load (pp. 239–240).'+
 SO('in ICAP, more effort is not the enemy, as long as it is the right kind.')+BR('Next: Bloom.')+'</p>'),
('How does ICAP differ from Bloom\'s taxonomy?',
 '<p>'+A('Bloom focuses on the ends (learning objectives and their assessment); ICAP focuses on the means (the activities that reach them).')+
 'In the revised <b>Bloom\'s taxonomy</b> (Anderson &amp; Krathwohl, 2001), a teacher classifies an objective (remember, understand, apply, analyze, evaluate, create), then aligns instruction and assessment with it. ICAP is about how students engage while learning, so the two are complementary. Further differences: ICAP is more parsimonious, its processes are learning processes rather than processes of doing the assessment task, and it says co-construction with others gives the greatest outcomes, a distinction Bloom does not make (p. 240).'+
 SO('Bloom asks "what should they be able to do?", ICAP asks "what should they do now to get there?".')+BR('Last card: what you can now answer.')+'</p>'),
('What can you now answer?',RECAP('ICAP explains contradictory findings, dictates same-mode control conditions, codes outputs and guides lesson design; it differs from constructivism (more concrete), cognitive load theory (more effort can mean more learning) and Bloom (means rather than ends).',
 [('Research uses?','Explain discrepancies, choose same-mode controls, code outputs.'),('Design?','Lecture → guided notes → concept map → concept map with a partner.'),('Versus CLT?','Higher modes are more effortful and more effective (McEldoon, 2014).'),('Versus Bloom?','Bloom: objectives and assessment (ends); ICAP: engagement activities (means); complementary.')],
 'redesign an activity one mode higher; pick the best control condition; match a statement to ICAP, constructivism, cognitive load theory or Bloom.',
 'Then: the verdict of the whole article, and Lock it in.'))],
trap=('ICAP and cognitive load theory make the same prediction about effort.','Cognitive load theory aims to reduce load; ICAP predicts that higher, more effortful modes give more learning, as long as the effort is germane.')))
