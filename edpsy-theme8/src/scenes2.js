/* ================= THEME 8 · READING 2 · TRANSFER OF TRAINING AT WORK (Yamnill & McLean, 2001) ================= */
ORD('hoScene',{title:'Build Holton\'s transfer model',hook:'Hook: learning is the middle, performance is the goal',
 R:[{q:'Put the chain in order, from training to what the organisation gains',concept:'Holton (1996), Figure 1.',items:[
   ['🎓 The training program','what the HRD intervention offers','Start where the money is spent: the training itself.'],
   ['🧠 Learning','the learning outcome the training aimed for','Learning has to come from the training first.'],
   ['🔑 Motivation, design and climate','the three factors that open the gate','These stand between learning and the job.'],
   ['🧑‍💼 Individual performance','learning applied on the job','Performance on the job needs learning plus the three factors.'],
   ['🏢 Organisational results','change because people perform differently','Results come last, from changed individual performance.']],
  say:['Learning only becomes individual performance when motivation to transfer, transfer design and','transfer climate are at the right level; individual performance is the heart of the model (pp. 196–197).']},
 {q:'Now Baldwin and Ford (1988): order their three groups of factors',concept:'Baldwin and Ford (1988).',items:[
   ['📥 Training inputs','trainee, training design, work environment','Inputs come first: who, what design, which workplace.'],
   ['📤 Training outputs','learning and retention','Outputs are what the inputs produce in the learner.'],
   ['🔁 Conditions of transfer','generalisation and maintenance on the job','Transfer conditions come after learning and retention.']],
  say:['Inputs affect learning and retention, which affect generalisation and maintenance (p. 196).','Yamnill and McLean add: outputs should emphasise performance, not just learning.']}],
 end:['Training → learning → (motivation, design, climate) → individual performance → results.','Learning is a means; performance is the goal (Kuchinke, 1995).']});

JUDGE('moScene',{title:'Motivation to transfer: what is shown, what is theory?',hook:'Hook: theories explain, studies test',role:'Yamnill & McLean, pp. 197–199',
 R:[{claim:['Hospital administrators given performance goals applied','what they learned better than a group without goals.'],a:'study',concept:'Wexley and Nemeroff (1975).',why:['A management development study found the goal group significantly better at','applying learned KSAs than a control group without goals (p. 199).']},
 {claim:['In a salary negotiation simulation, goal setting led to','more transfer than self-management training.'],a:'wrong',concept:'Gist, Bavetta and Stevens (1990).',why:['The reverse: self-management training gave a significantly higher level of transfer','than goal setting (p. 199).']},
 {claim:['High performance, with adequate rewards,','may lead to satisfaction.'],a:'theory',concept:'Porter and Lawler (1968).',why:['This is the Porter-Lawler extension of expectancy theory, which reverses the conventional','view that satisfaction leads to performance (p. 198). The reading reports it as theory.']},
 {claim:['People choose the way of reducing inequity','that is personally least costly.'],a:'theory',concept:'Equity theory (Adams, 1963).',why:['A prediction of equity theory; the reading adds that predicting which way people will','see as least costly has proven quite difficult (p. 198).']},
 {claim:['Satisfaction always leads to higher performance,','so happy trainees will transfer.'],a:'wrong',concept:'Not what the reading says.',why:['The reading describes this as conventional wisdom that Porter and Lawler argued against:','performance with adequate rewards may lead to satisfaction (p. 198).']},
 {claim:['Feeling that training brings equity in pay or rewards','makes learning and its transfer more likely.'],a:'theory',concept:'Noe (1986), cited in Kilgore.',why:['Noe\'s statement links equity theory to transfer as an explanation, not a tested result','reported in the reading (p. 199).']}],
 end:['Studies tested goal setting (Wexley and Nemeroff; Gist et al.).','Expectancy and equity are theories that explain why people transfer.']});

ACT('fiScene',{title:'Read your trainees as they leave the room',hook:'Hook: fulfilled, successful, committed, expecting a payoff',role:'🧑‍💼 You are the training manager. Which trainee will transfer, and what do you do?',unit:'Trainee',
 meters:[['mot','🔥 Motivation to transfer','#a8854a'],['use','🛠 Use on the job','#2f8a57']],start:{mot:45,use:40},
 R:[{ic:'😕',c:['Priya expected a course on handling difficult clients; it was mostly theory','she does not need. (our example)'],q:'What explains her low motivation, and what helps?',concept:'Intervention fulfillment.',o:[
  [['The training did not fulfil her expectations: make it meet what she needs to know'],{mot:15,use:10},['Training that meets expectations and need for performance-related learning raises','motivation (Tannenbaum et al., 1991; goal setting and expectancy; p. 200).'],1],
  [['She is just a low performer: replace her'],{mot:-10},['Nothing in the case says so; the cause is a training that missed her needs.'],0],
  [['Give her a certificate to make her proud'],{mot:2},['A certificate does not fix a training that missed what she needed to know.'],0]]},
 {ic:'📉',c:['Tom struggled all through the training and scored lowest on the final','exercise. (our example)'],q:'What does the reading predict for Tom?',concept:'Learning outcomes.',o:[
  [['Less motivation to transfer: he feels less able to perform, so help him succeed first'],{mot:10,use:10},['Performance in training relates to motivation afterwards (Tannenbaum et al., 1991); by','expectancy theory, less successful learners expect less from their effort (p. 200).'],1],
  [['More motivation: he has the most to gain'],{mot:-5},['Expectancy theory predicts the reverse for less successful learners.'],0],
  [['No effect: learning success and motivation are unrelated'],{mot:-5},['Tannenbaum et al. found an independent relationship between the two.'],0]]},
 {ic:'💼',c:['Lena loves her job, is deeply involved in it, and plans her career','carefully. (our example)'],q:'What does this predict?',concept:'Job attitudes.',o:[
  [['She is likely to put effort into transfer'],{mot:15,use:10},['The theories lead the authors to speculate that commitment and satisfaction mean more effort;','Noe and Schmitt\'s (1986) results suggest job involvement and career planning matter (p. 200).'],1],
  [['Job attitudes do not matter once the training is good'],{mot:-5},['All three theories predict that job attitudes matter for transfer.'],0],
  [['She will transfer less because she is already happy'],{mot:-10},['The reading predicts the opposite for positive job attitudes.'],0]]},
 {ic:'💰',c:['Sam asks: "Will this course help my next promotion?" Nobody can','answer him. (our example)'],q:'What do you do?',concept:'Expected utility.',o:[
  [['Show how the skills pay off in his job and career'],{mot:15,use:10},['Trainees who see more job and career utility are more motivated (Clark, Dobbins &amp; Ladd,','1993); effort that leads to valued rewards (Porter &amp; Lawler, 1968; p. 200).'],1],
  [['Tell him training is its own reward'],{mot:-5},['Expectancy theory says valued rewards drive the effort to transfer.'],0],
  [['Make the course longer'],{mot:-5},['Length does not answer his question about payoff.'],0]]}],
 end:['Four influences: fulfillment, learning outcomes, job attitudes, expected utility.','Each is explained by expectancy, equity or goal-setting theory.']});

ALLOC('dsScene',{title:'Design lab: near or far transfer?',hook:'Hook: like the job for near, the why for far',budget:6,
 opts:[['🏭 Practice that mirrors the workplace','identical elements, specific, procedural',{near:9,far:1}],['🔁 Overlearning drills','practise past the first success',{near:7,far:0}],['💡 Explain the principles','the why, concepts and assumptions',{near:1,far:9}],['🎲 Varied, novel practice contexts','including situations trainees choose',{near:1,far:8}]],
 meters:[['near','🎯 Near transfer','#34466b'],['far','🧭 Far transfer','#6d5a9e']],base:{near:20,far:20},
 R:[{goal:'Cashiers must use a new till procedure tomorrow (technical training). (our example)',target:{near:70},say:['Near transfer seems to fit short-term technical skills used right away (Spitzer, 1984; Laker,','1990): reflect the workplace, be specific, overlearn, stress the procedure (pp. 201–202).'],hint:['Technical training for tomorrow is near transfer: spend on workplace-like practice and drills.']},
 {goal:'Future managers must solve problems nobody can predict yet. (our example)',target:{far:70},say:['Far transfer might be most attractive for management development and problem solving (Laker,','1990): principles, varied and novel practice, own situations (p. 202).'],hint:['Unpredictable future problems need far transfer: principles and varied practice.']},
 {goal:'Nurses need a fixed safety procedure now AND judgement for rare cases. (our example)',target:{near:45,far:40},say:['Near and far transfer are goals to set in advance and build into content and design','(p. 202); a mix serves both.'],hint:['You need both: split your blocks between near and far transfer.']}],
 end:['Near transfer: identical elements. Far transfer: principles theory.','Decide the transfer goal first, then design (p. 202).'],note:'The meter values are our illustration of the reading\'s ideas, not data.'});

SPOT('clScene',{title:'Week one back at work: spot the climate killer',hook:'Hook: situation cues and consequences',
 R:[{ic:'🍔',c:['Ana returns from a management training to her fast-food restaurant.','(our example, built on Exhibit 1, p. 204)'],q:'Which moment PUNISHES her for using the training?',concept:'Punishment (reverse-scored).',parts:[
   [['Her manager sets a goal: run one','meeting the new way.'],0,['A goal cue: a reminder to use the training.']],
   [['The new scheduling tool she was','trained on is installed.'],0,['A task cue: the job design lets her use the skill.']],
   [['Experienced staff laugh at her','"textbook" techniques.'],1,['Punishment: being ridiculed for using trained behaviour lowers transfer.']],
   [['She is allowed to practise on real,','job-relevant problems.'],0,['A self-control cue: a chance to practise.']]]},
 {ic:'🏬',c:['Ben returns from a customer-service training to his store.','(our example)'],q:'Which moment gives NO FEEDBACK at all?',concept:'No feedback (reverse-scored).',parts:[
   [['His supervisor is too busy to notice','whether he uses the new approach.'],1,['No feedback: nobody notices whether he uses it (reverse-scored).']],
   [['Successful use earns him a salary','increase.'],0,['Positive feedback.']],
   [['The area manager points out staff who','do not follow the new procedure.'],0,['Negative feedback: consequences of NOT using it.']],
   [['Colleagues who use the training','serve customers differently.'],0,['A social cue from group behaviour.']]]},
 {ic:'🏥',c:['Carla returns from a leadership training to her hospital ward.','(our example)'],q:'Which moment is NEGATIVE FEEDBACK, not punishment?',concept:'Negative feedback ≠ punishment.',parts:[
   [['She hears what happens to managers','who do NOT apply the new procedures.'],1,['Negative feedback: informed of the consequences of not using the training.']],
   [['Her peers mock her new','meeting style.'],0,['That is punishment: ridicule for using the training.']],
   [['Her goals now include using','the new feedback method.'],0,['A goal cue.']],
   [['New software supports the','planning method she learned.'],0,['A task cue.']]]}],
 end:['Situation cues: goal, social, task, self-control.','Consequences: positive, negative, punishment, no feedback.']});

ACT('syScene',{title:'Make the whole system support the training',hook:'Hook: levels, content, congruence',role:'🏢 You advise the board on a new customer-care training for all branches.',unit:'Decision',
 meters:[['ind','🧑 Individual change','#a8854a'],['sys','🔗 System congruence','#34466b'],['res','📈 Organisational results','#2f8a57']],start:{ind:40,sys:30,res:30},
 R:[{ic:'🧩',c:['Staff come back able to give longer, personal service, but branch targets still','reward speed only. (our example)'],q:'What do you change?',concept:'Congruence between levels.',o:[
  [['Align branch targets and rewards with the new service behaviour'],{sys:20,res:15,ind:5},['Training must be congruent with higher-level supports; reward systems shape how people','perceive their context (Kozlowski &amp; Salas, 1997; pp. 204–205).'],1],
  [['Run a second, longer training for the same staff'],{ind:5},['More individual training does not fix a system that pulls the other way.'],0],
  [['Tell staff to ignore the targets'],{sys:-10},['That creates conflict between levels instead of congruence.'],0]]},
 {ic:'📋',c:['Before the training starts, branch managers openly say the new approach','is a waste of time. (our example)'],q:'What does organisation theory predict?',concept:'The pretraining environment.',o:[
  [['Trainees will be unlikely to be motivated even to learn: work on the context first'],{sys:15,ind:10},['If a context discourages new skills before training, trainees are unlikely to be','motivated to learn (Kozlowski &amp; Salas; p. 205).'],1],
  [['Nothing: the context only matters after training'],{sys:-10},['The reading says the pretraining environment matters too.'],0],
  [['Good trainers will overcome it in the room'],{ind:2},['The trainer cannot change the branch context alone.'],0]]},
 {ic:'🤝',c:['The board asks how to plan the roll-out. (our example)'],q:'Which plan fits the authors\' recommendations?',concept:'Three recommendations (p. 206).',o:[
  [['Involve stakeholders at each step, have managers set clear goals, resources, rewards','and prompt feedback, and let learners help set objectives'],{sys:15,res:15,ind:10},['Stakeholder collaboration (organisation theory), managers\' objectives and feedback','(expectancy, equity), learners as full stakeholders (relevance) (p. 206).'],1],
  [['Let HR design it alone to keep it fast'],{sys:-10},['The authors call for managers, trainers and trainees to work together.'],0],
  [['Focus only on a great trainer'],{ind:5},['One factor alone ignores the many factors behind performance change.'],0]]}],
 end:['Transfer needs congruence across individual, team and organisation.','The authors\' advice is conditional: "if the theories can be shown to hold up".']});

/* ================= THEME 8 · READING 3 · TRANSFER AND ADAPTIVE EXPERTISE (Cheung & Kulasegaram, 2022) ================= */
JUDGE('aeScene',{title:'Adaptive expertise: what does the reading claim?',hook:'Hook: efficient on routine, innovative on non-routine',role:'Cheung & Kulasegaram, pp. 1293–1295',
 R:[{claim:['Adaptive experts solve routine problems with automaticity','and innovate only for novel, ambiguous or complex ones.'],a:'theory',concept:'Hatano and Inagaki (1986).',why:['This is the adaptive expertise framework the review builds on (p. 1294);','the review itself tests nothing.']},
 {claim:['Adaptive expertise and traditional transfer theories','are contradictory, so educators must choose one.'],a:'wrong',concept:'The authors\' central argument.',why:['They argue the mechanisms share important commonalities, and that design for transfer','is not an either-or choice (pp. 1293–1294).']},
 {claim:['Over 110 years after Flexner, integrating basic science','into clinical training is still a concern.'],a:'theory',concept:'A claim with citations.',why:['The authors state this as a claim, citing Castillo et al. (2018) and Kulasegaram et al.','(2013) (p. 1295); the reading describes no study of it.']},
 {claim:['PFL means testing whether prior knowledge','helps learners acquire new knowledge.'],a:'theory',concept:'Bransford and Schwartz (1999).',why:['Preparation for future learning is a proposed way to think about and test transfer','(p. 1294), not a single finding.']},
 {claim:['The review reports a new experiment','on adaptive expertise in doctors.'],a:'wrong',concept:'Kind of text.',why:['It is an invited review: it synthesises theories and gives principles; no new study.']}],
 end:['Adaptive expertise is a framework; the authors connect it with older transfer theories.','Their evidence is other people\'s studies, used to build principles.']});

PRED('dtScene',{title:'Predict: how far can learning travel?',hook:'Hook: near is easy, far is rare',role:'Cheung & Kulasegaram, p. 1296',
 R:[{c:['An old idea: studying Latin trains the mind, so it should help pupils learn other','Romance languages. Thorndike (1923) looked at this assumption.'],q:'What did the evidence show?',concept:'The mental discipline view.',
  o:[['The Latin advantage was eventually proven incorrect',1],['Latin pupils learned other languages much faster',0],['Latin helped every school subject equally',0]],
  bars:[['Expected by mental discipline',90,'#c9cfd9','big gain'],['What the evidence showed',10,'#c0392b','assumption proven incorrect']],barNote:'Illustrative bars: the reading reports the direction, not numbers.',
  say:['The evidence has largely disproven that this far transfer occurs for novices and learners;','the Latin assumption was eventually proven incorrect (p. 1296).']},
 {c:['An experienced driver drives (a) a new model of car, and (b) a large truck,','both for the first time.'],q:'Where is prior knowledge expected to apply readily?',concept:'Near versus far transfer.',
  o:[['The new car: near transfer; the truck is far transfer',1],['The truck: driving is driving',0],['Both equally: experience is general',0]],
  bars:[['New model of car (near)',85,'#2f8a57','readily applied'],['Large truck (far)',35,'#a8854a','lower expectation']],barNote:'Illustrative bars: the authors use these as examples of near and far transfer.',
  say:['Near transfer: prior knowledge is expected to be readily applied; far transfer: a lower','expectation; evidence for near transfer is much stronger (p. 1296).']},
 {c:['The same diagnostic task is given to a first-year student and to an','experienced clinician.'],q:'How "far" is the transfer for each?',concept:'Distance is fuzzy.',
  o:[['Far for the novice, near for the expert',1],['Equally far for both: the task is the same',0],['Near for the novice, far for the expert',0]],
  bars:[['Novice: perceived distance',80,'#c0392b','far'],['Expert: perceived distance',30,'#2f8a57','near']],barNote:'Illustrative bars: distance depends on the learner\'s reference point.',
  say:['Distance is a general gauge, not an exact measure; a task that is far transfer for a novice','may be near transfer for an expert (p. 1296).']}],
 end:['Near transfer is well supported; far transfer much less.','Distance depends on the learner: expertise shrinks it.']});

ACT('peScene',{title:'Five perspectives, five training choices',hook:'Hook: behaviour, memory, deep structure, meaning, environment',role:'🩺 You design training in a hospital. Which perspective fits each goal?',unit:'Goal',
 meters:[['rout','⚙️ Routine skill','#34466b'],['flex','🧭 Flexibility','#6d5a9e']],start:{rout:40,flex:35},
 R:[{ic:'❤️',c:['Every nurse must perform CPR the same correct way, every time.'],q:'What do you choose?',concept:'Behaviourist: identical elements.',o:[
  [['High-fidelity simulation and repeated practice in realistic contexts'],{rout:20},['For skills needing consistent replication, such as CPR, matching elements serves routine','problems (Table 1, behaviourist, p. 1298).'],1],
  [['Ask nurses to invent their own CPR method'],{rout:-15},['Invention suits non-routine problems, not a skill that must be replicated.'],0],
  [['Only read about the theory of circulation'],{rout:-5},['Theory alone does not replicate the behaviour.'],0]]},
 {ic:'🔊',c:['Students learned heart sounds from recordings and must recognise them','on real patients.'],q:'Which cognitivist step helps most?',concept:'Cognitivist: cues and matched processing.',o:[
  [['Practise the way it will be used, with cues to use earlier examples'],{rout:10,flex:10},['Transfer is retrieval: match processing between learning and use; use instructions or cues','to use prior examples, and worked problems (Table 1, p. 1298).'],1],
  [['Have them memorise lists of murmur names'],{rout:-5},['Memorisation often does not match what transfer demands.'],0],
  [['Remove all hints so they work it out alone'],{flex:-5},['Cognitivist accounts say cues increase the chance of transfer.'],0]]},
 {ic:'🧩',c:['You want residents to see that different-looking cases share the same','underlying problem.'],q:'What do you choose?',concept:'Cognitive-constructivist: deep structure.',o:[
  [['Multiple examples and analogies that differ in surface but share the deep structure'],{flex:20},['Abstract deep structure despite surface features: analogies and multiple examples','(Table 1, p. 1299).'],1],
  [['One example practised many times'],{rout:5,flex:-10},['One example keeps knowledge tied to its surface.'],0],
  [['Group cases by how they look'],{flex:-10},['Grouping by surface features hides the deep structure.'],0]]},
 {ic:'💡',c:['You want students to learn new conditions faster later in their careers.'],q:'What do you choose?',concept:'Constructivist: PFL.',o:[
  [['Guided discovery: let them try, compare and contrast cases, then show the solution'],{flex:20},['PFL: conceptual knowledge for future learning; guided discovery and comparing cases','(Table 1, p. 1300).'],1],
  [['Give them a fixed routine for every case'],{rout:10,flex:-10},['Fixed routines risk overzealous transfer.'],0],
  [['Test only immediate recall'],{flex:-10},['PFL asks about readiness to learn, not recall.'],0]]},
 {ic:'🏥',c:['You want new doctors to use the ward, the team and the tools as part of','their expertise.'],q:'What do you choose?',concept:'Interactionist and situativist.',o:[
  [['Apprenticeship and workplace-based learning in the real team'],{flex:10,rout:10},['Knowledge is embedded in practice; orient learners to the environment and collaborators','that enable expertise (Table 1, p. 1301).'],1],
  [['Lectures far away from the hospital'],{flex:-10},['Situativist views tie transfer to the performance context.'],0],
  [['Solo exam practice only'],{flex:-5},['This ignores the team and environment.'],0]]}],
 end:['Each perspective fits a different goal; the authors see them as a continuum.','Routine skills: match elements. Flexibility: deep structure, PFL, context.']});

SPOT('pfScene',{title:'Spot the overzealous transfer',hook:'Hook: to a new hammer, every problem looks like a nail',
 R:[{ic:'🔨',c:['A trainee has just mastered a treatment protocol that worked on','five patients. (our example)'],q:'Which moment shows overzealous transfer?',concept:'Overzealous transfer (Schwartz et al., 2012).',parts:[
   [['She notices the sixth patient differs','and checks if the protocol fits.'],0,['Checking relevance first is what experts do.']],
   [['She applies the protocol at once to a','patient it was never meant for.'],1,['Applying a successful routine too quickly, without evaluating its relevance (p. 1302).']],
   [['She asks a senior how the protocol','works and why.'],0,['Seeking the why builds conceptual knowledge.']],
   [['She compares the new case with','earlier cases to find shared structure.'],0,['Comparing cases supports abstraction.']]]},
 {ic:'🩺',c:['An expert surgeon meets a case where her usual approach does not fit.','(our example)'],q:'Which moment is NOT what adaptive experts do?',concept:'Stop, reflect, revise.',parts:[
   [['She stops when her frame does not','match the problem.'],0,['Experts identify misalignment (p. 1304).']],
   [['She keeps going with her routine','because it always worked before.'],1,['That is overzealous transfer; experts stop, reflect and revise (Moulton et al., 2007).']],
   [['She revises her approach using','knowledge from elsewhere.'],0,['Transfer becomes future learning here.']],
   [['She weighs the patient\'s preferences','and the resources available.'],0,['Management reasoning: contextual knowledge used as conceptual knowledge.']]]},
 {ic:'🎧',c:['A teacher wants to test whether students learned heart sounds.','(our example)'],q:'Which moment is a PFL test, not an "apply" test?',concept:'See the new in the old.',parts:[
   [['Students identify the same murmurs','on a real patient.'],0,['That is the cognitivist apply test (p. 1297).']],
   [['After learning heart anatomy, they','learn to diagnose new murmurs.'],1,['PFL: prior knowledge helps them learn new knowledge (p. 1302). This is the one.']],
   [['They recall murmur names from','a list.'],0,['Recall, not transfer.']],
   [['They match a recording to its','label once.'],0,['A single direct application.']]]}],
 end:['Apply: see the old in the new. PFL: see the new in the old.','Experts avoid overzealous transfer: they stop, reflect and revise.']});

PRED('vaScene',{title:'Predict the training studies',hook:'Hook: teach the why with the how',role:'Cheung & Kulasegaram, pp. 1306–1307',
 R:[{c:['Cheung et al. (2021): students learn lumbar puncture on a typical simulator, or on a','"conceptually-explicit" one with transparent tissue showing needle and vertebrae.'],q:'Which group did better on retention and transfer?',concept:'Integration (principle 2).',
  o:[['The transparent, less realistic simulator',1],['The typical, more realistic simulator',0],['No difference: realism and concepts cancel out',0]],
  bars:[['Typical simulator',45,'#c9cfd9','lower'],['Conceptually-explicit simulator',75,'#2f8a57','better retention and transfer']],barNote:'Illustrative bars: the reading reports the direction, not numbers.',
  say:['Making the anatomy visible improved retention and transfer by integrating conceptual','(anatomy) and procedural (needle technique) knowledge (p. 1307).']},
 {c:['Mylopoulos and Woods (2014): integrated or unintegrated instruction on upper motor','neuron diseases; later, students learn and diagnose more specific diseases.'],q:'What happened to future learning?',concept:'Integration supports PFL.',
  o:[['Integrated instruction led to significantly better future learning and diagnosis',1],['Unintegrated instruction did better',0],['Both groups were the same',0]],
  bars:[['Unintegrated',45,'#c9cfd9','lower'],['Integrated',75,'#2f8a57','significantly better']],barNote:'Illustrative bars: the reading reports a significant difference, without numbers.',
  say:['Integrated instruction gave significantly improved future learning and diagnosis of more','specific motor neuron diseases (p. 1306).']},
 {c:['Several experiments compared clinical teaching with and without basic science','explanations of signs and symptoms, at different strengths of cause and effect.'],q:'What pattern did they find?',concept:'More integration, more benefit.',
  o:[['The more cause and effect was highlighted, the bigger the learning benefit',1],['Basic science explanations distracted students',0],['Only retention improved, never transfer',0]],
  bars:[['No basic science',35,'#c9cfd9',''],['Some integration',55,'#a8854a',''],['Strong cause and effect',78,'#2f8a57','largest benefit']],barNote:'Illustrative bars: direction as reported (Woods et al., 2006; Kulasegaram et al., 2015).',
  say:['Integrated basic science improved diagnostic retention and transfer; the more cause and','effect was highlighted, the more prominent the benefits (p. 1306).']}],
 end:['Integrating the why with the how improves retention, transfer and future learning.','Similarity should be conceptual, not maximum realism.']});

ORD('daScene',{title:'Build assessment and teaching for transfer',hook:'Hook: test, teach, re-test; try, compare, then tell',
 R:[{q:'Order the steps of dynamic assessment',concept:'Dynamic assessment (p. 1308).',items:[
   ['📝 Test','learners try the problem','Dynamic assessment starts with a test.'],
   ['📚 Learning intervention','matched to the test results','The intervention depends on what the test showed.'],
   ['🔁 Re-test','see how well they use the new learning','Re-testing comes after the learning phase.']],
  say:['Tested, given a matched learning intervention, and re-tested: it appraises how well learners','use new learning, unlike a single "sequestered" attempt (Bransford &amp; Schwartz, 1999).']},
 {q:'Order a guided-discovery lesson',concept:'Guided discovery (p. 1309).',items:[
   ['🧪 Try it first','learners tackle the problem with little guidance','Guided discovery inverts "tell then do": learners try first.'],
   ['⚖️ Compare and contrast cases','find what the examples share','Comparing cases helps them see the shared structure before the answer.'],
   ['🎓 Get the canonical solution','the standard approach comes last','The standard solution is given after the attempt.']],
  say:['In guided discovery learners try before being given the canonical solution (p. 1309);','Table 1 pairs it with comparing and contrasting cases to find the common structure (p. 1300).']},
 {q:'Order the authors\' advice for building a course',concept:'Implications (pp. 1305–1309).',items:[
   ['🎯 Decide the conceptual knowledge','what deep structure must be learned','First decide which concepts the variation should reveal.'],
   ['🔀 Vary and integrate practice','surface variation, the why with the how','Then design practice around those concepts.'],
   ['🧾 Assess transfer with conceptual feedback','context-rich, explain why','Finally, assess in a way that builds transfer.']],
  say:['Identify the conceptual knowledge first (p. 1306), then vary and integrate practice, and assess','transfer with context-rich questions and conceptual feedback (p. 1308).']}],
 end:['Dynamic assessment: test, intervene, re-test.','Never assume transfer: design for it, from concepts to assessment.']});

Object.assign(TT,{
'r-ym-1':{fit:'The theme asks what makes transfer difficult. This step shows why it matters so much at work and gives the model the reading is built on.',key:'Holton\'s model: <b>motivation to transfer, transfer climate and transfer design</b> stand between learning and individual performance, which leads to organisational results.',think:'Training is a bridge: learning gets people onto it, but only motivation, design and climate get them across to the job.',tip:'Know the three factors and the three outcomes, and that individual performance is the heart of the model.'},
'r-ym-2':{fit:'The theme asks how transfer can be supported. This step explains why trainees want to transfer at all.',key:'<b>Expectancy</b> (effort leads to valued rewards), <b>equity</b> (a fair return) and <b>goal setting</b> (accepted goals plus feedback) explain motivation to transfer.',think:'Before using a new skill, people quietly ask: will it work, is it fair, and is it my goal?',tip:'Goals helped (Wexley &amp; Nemeroff), but self-management helped more (Gist et al., 1990).'},
'r-ym-3':{fit:'The theme asks which conditions support transfer. This step names four influences on motivation.',key:'Transfer motivation rises with <b>intervention fulfillment, learning outcomes, positive job attitudes and expected utility</b>.',think:'A trainee leaving the room carries four signals: did it give me what I came for, did I master it, do I care about my job, will it pay off?',tip:'Match each influence to its theory: fulfillment (goal setting, expectancy), learning outcomes and utility (expectancy).'},
'r-ym-4':{fit:'The theme asks how training can be designed for transfer. This step links design to near and far transfer.',key:'<b>Identical elements</b> guides near transfer; <b>principles theory</b> guides far transfer; relevance matters for both.',think:'A flight simulator copies the cockpit (near); a course on aerodynamics prepares you for aircraft that do not exist yet (far).',tip:'Holding\'s fourth case: same stimuli, different response = negative transfer.'},
'r-ym-5':{fit:'The theme asks what makes transfer difficult. This step shows how the workplace can block or support it.',key:'Transfer climate = <b>situation cues</b> (goal, social, task, self-control) and <b>consequences</b> (positive, negative, punishment, no feedback).',think:'Planting a seed in a storm: the climate decides whether it grows, whatever the seed.',tip:'Negative feedback is about NOT using the training; punishment is for USING it.'},
'r-ym-6':{fit:'The theme asks how to design training so learning is used in real life. This step gives the system view and the advice.',key:'Organisation theory: <b>levels, content and congruence</b>; the conclusion is that <b>systems congruence is essential</b>.',think:'One gear turning faster does nothing if the gears around it do not mesh.',tip:'The recommendations are conditional: a review, not a tested program.'},
'r-ck-1':{fit:'The theme asks what adaptive expertise is. This step defines it and links it to transfer.',key:'Adaptive experts are <b>efficient on routine problems</b> and <b>innovative on non-routine problems</b>; the authors connect this with traditional transfer theories.',think:'A jazz musician plays the standards flawlessly, and improvises when the band takes an unexpected turn.',tip:'Know Hatano and Inagaki (1986), PFL (Bransford &amp; Schwartz, 1999) and efficiency versus innovation.'},
'r-ck-2':{fit:'The theme asks why transfer is difficult. This step shows that distance is often why transfer is hard, and that it is fuzzy.',key:'The farther the content and context differ, the harder the transfer; <b>far transfer for a novice can be near for an expert</b>.',think:'A city you know well feels small; a city you have never visited feels huge, though the map is the same.',tip:'Mental discipline (Latin) is largely disproven; near transfer has much stronger evidence.'},
'r-ck-3':{fit:'The theme asks how different theories explain transfer. This step gives the five perspectives of Table 1.',key:'Behaviourist, cognitivist, cognitive-constructivist, constructivist, interactionist and situativist: <b>a continuum, not rival camps</b>.',think:'Five cameras filming the same game from different seats: each shows something the others miss.',tip:'Match interventions: high-fidelity simulation (behaviourist), cues and worked problems (cognitivist), analogies (cognitive-constructivist), guided discovery (constructivist), apprenticeship (situativist).'},
'r-ck-4':{fit:'The theme asks how transfer and adaptive expertise relate. This step contrasts two ways of testing transfer.',key:'<b>Apply</b>: see the old in the new. <b>PFL</b>: see the new in the old. Conceptual knowledge, including context, prevents <b>overzealous transfer</b>.',think:'A new hammer makes every problem look like a nail; an expert first asks whether it is a nail.',tip:'Know the two heart-murmur examples and which test each one is.'},
'r-ck-5':{fit:'The theme asks how to design teaching for transfer. This step gives the first two principles.',key:'<b>Meaningful variability</b> (same deep structure, different surface) and <b>integration</b> of conceptual with procedural knowledge.',think:'To learn what a "chair" is, see many different chairs, and learn what a chair is for.',tip:'The transparent simulator was less realistic and improved transfer (Cheung et al., 2021).'},
'r-ck-6':{fit:'The theme asks how to support transfer in practice. This step covers assessment and the authors\' advice.',key:'<b>Dynamic assessment</b>: test, matched intervention, re-test. Never assume transfer: direct attention to <b>deep structure</b>.',think:'A driving test that includes a short lesson and a second drive shows how well you learn, not just what you know.',tip:'Context-rich questions (McConnell et al., 2015) and conceptual feedback (Ryan et al., 2020) help transfer.'}
});
Object.assign(GLOSS,{
tinp:['Training inputs','Baldwin and Ford (1988): trainee characteristics, training design and the work environment.'],
capp2:['Conceptually-explicit simulation','A simulation designed to make hidden conceptual relationships visible, such as transparent tissue showing needle and spine (Cheung et al., 2021).'],
tel:['Test-enhanced learning','Learning improves when people are tested on the material, not only when they study it.'],
hrd:['Human resource development (HRD)','The part of HR that trains and develops employees.'],
mtt:['Motivation to transfer','A trainee\'s desire to use the knowledge and skills mastered in training on the job (Noe &amp; Schmitt, 1986).'],
expt:['Expectancy theory','Vroom (1964): people put in effort when they believe it leads to outcomes they value.'],
eqt:['Equity theory','Adams (1963): people want to be treated fairly compared with others; inequity creates tension.'],
gst:['Goal-setting theory','Locke (1968): accepted goals direct attention and effort; goals plus feedback improve performance.'],
ovl:['Overlearning','Practising a task beyond the point where it is first done correctly.'],
prt:['Principles theory','Goldstein (1986): train the general principles of a task so they can be applied to new problems.'],
tcl:['Transfer climate','A "sense of imperative" from how a person perceives the work environment, which supports or blocks the use of training.'],
sitc:['Situation cues','Workplace cues that remind trainees of their training or give chances to use it: goal, social, task, self-control.'],
cnsq:['Consequence cues','Feedback after using the training: positive feedback, negative feedback, punishment, no feedback.'],
cong:['Congruence','Alignment among parts of the organisational system: within levels, between levels and across content.'],
adx:['Adaptive expertise','Experts who solve routine problems efficiently and innovate on prior knowledge for novel problems (Hatano &amp; Inagaki, 1986).'],
pfl:['Preparation for future learning (PFL)','Using previously acquired knowledge to learn new knowledge (Bransford &amp; Schwartz, 1999).'],
dist:['Distance of transfer','The perceived gap between the learning context and the transfer context, in content and context.'],
mdis:['Mental discipline','The largely disproven view that studying rigorous subjects (e.g. Latin, critical thinking, philosophy) trains general thinking.'],
deep:['Deep structure','The underlying relationships of a problem, which stay the same when surface features change.'],
surf:['Surface features','Contextual details of a problem that can change without changing its deep structure.'],
tap:['Transfer-appropriate processing','Transfer works when the mental processes at use match those during learning.'],
aff:['Affordance','What an environment makes possible for a person; it sets the range of strategies available.'],
conk:['Conceptual knowledge','"Knowing why": the principles and relationships that underlie a domain.'],
prok:['Procedural knowledge','"Knowing how": performing the steps of a specific task or skill.'],
ozt:['Overzealous transfer','Applying a previously successful routine too quickly, without checking if it fits (Schwartz et al., 2012).'],
mvar:['Meaningful variability','Practice with examples that keep the same deep structure but vary surface features.'],
dyna:['Dynamic assessment','Test, then a learning intervention matched to the results, then a re-test.'],
gdl:['Guided-discovery learning','Learners try a problem with limited guidance before getting the canonical solution.']
});
