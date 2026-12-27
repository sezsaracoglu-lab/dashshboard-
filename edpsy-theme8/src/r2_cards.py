# Theme 8 · Reading 2 · Yamnill & McLean (2001) · theory review · teaching cards, approved v2 format
STEPS2=[]
_GUIDE=['Read the situation at the top: you are the HR or training professional.','<b>Choose</b> what you would do from three real options.','Watch the meters react, then read why: the idea and the reading behind it.','At the end, see how many strongest choices you made, and play again for a new order.']
_CAP=' The meters show our illustration of the reading\'s ideas, not data.'

# ---------- 1 ----------
STEPS2.append(dict(t='Why training often fails',k='Who wrote it, the money, and Holton\'s model',
h2='Training is useless unless it reaches the job',
vq='Why is transfer of training a core problem for organisations, and which three factors decide whether learning turns into performance?',
scene='hoScene',cap='Holton\'s model (Figure 1, p. 196) and Baldwin and Ford\'s three groups (p. 196), from Yamnill &amp; McLean (2001).',
guide=['Read what you have to build.','<b>Tap</b> the cards on the right in the right order; they move into your sequence on the left.','A wrong tap shows a hint; finish the sequence to see why it works this way.','Play again for a new order of cards.'],
cards=[QS('Your company pays for a great training. Three months later, nothing has changed at work. What went wrong?',
 'Reading 1 looked at transfer in schools. This reading moves to the workplace, where training costs a lot of money and the question is blunt: does it change what people do on the job? It also gives the model that the rest of the reading is built on.',
 ['Who wrote it, and what kind of text it is','Why transfer of training matters so much','How earlier research sorted the factors','Holton\'s model: three factors, three outcomes']),
('Who wrote it, and what kind of text is this?',
 ''+A('A theory review by Siriporn Yamnill and Gary McLean (University of Minnesota), published in 2001 in <i>Human Resource Development Quarterly</i>: it collects the theories that explain transfer of training and turns them into advice for HRD professionals.')+
 'HRD means <b>human resource development</b>: the part of HR that trains and develops employees. The authors run no study of their own. They take one model of transfer (Holton, 1996), notice that it names three factors but does not explain them, and look for existing theories that do (pp. 195, 197). '+
 SO('read it as a toolbox of theories, each one hung on one part of a single model.')+BR('Next: why this matters so much to organisations.')+''),
('Why is transfer of training such a big issue?',
 ''+A('Because organisations spend huge sums on training, yet learning is of little value if it is not used on the job and kept up over time.')+
 'In 1997, organisations with more than one hundred employees spent an estimated <b>$58.6 billion</b> in direct costs on formal training; with indirect costs, on-the-job training and small firms included, the total could easily reach <b>$200 billion or more</b> a year (Holton, Ruona &amp; Leimbach, 1998; p. 195). There is strong consensus that new knowledge, skills, behaviours and attitudes are of little value if they are not generalised to the job and maintained over time (Kozlowski &amp; Salas, 1997). In the authors\' words, training is useless if it cannot be translated into performance (p. 195). '+
 SO('transfer is where the money is won or lost: learning that stays in the training room is wasted.')+BR('Next: how earlier research sorted the factors.')+''),
('How did earlier research sort the factors?',
 ''+A('Baldwin and Ford (1988) sorted them into three groups: training inputs, training outputs, and conditions of transfer.')+
 '<b>Training inputs</b> are trainee characteristics, training design and the work environment. <b>Training outputs</b> are learning and retention. <b>Conditions of transfer</b> are generalisation (using it on the job) and maintenance (keeping it up). The inputs affect learning and retention, which in turn affect generalisation and maintenance (p. 196). But Yamnill and McLean add a key point: the purpose of training is to improve performance (Swanson, 1995). Learning is a <i>means</i>, not the organisational outcome (Kuchinke, 1995): learning is internal, performance is external. So training outputs should emphasise performance, not just learning (p. 196). '+
 SO('learning is the middle step; performance is the goal.')+BR('Next: the model the whole reading is built on.')+''),
('What does Holton\'s model say?',
 ''+A('Holton (1996) proposes that learning only turns into individual performance, and then organisational results, when three factors are at the right level: motivation to transfer, transfer climate and transfer design.')+
 'Holton\'s evaluation model has three outcomes: <b>learning</b> (the learning outcome the training aimed for), <b>individual performance</b> (change on the job because the learning is applied) and <b>organisational results</b> (change for the organisation because individuals perform differently). Between learning and individual performance stand the three factors (Figure 1, p. 196). Individual performance is the heart of the model (p. 197). The problem the authors tackle: the model says <i>that</i> these factors matter, but needs theories to explain (1) why people want to change their performance after a training, (2) what training design helps them transfer, and (3) what kind of organisation supports them (p. 197). '+
 SO('the rest of the reading takes the three factors one by one: motivation (steps 2 and 3), design (step 4), climate (steps 5 and 6).')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Training only pays off when learning becomes performance on the job; Holton\'s model says that depends on motivation to transfer, transfer design and transfer climate.',
 [('What kind of text?','A theory review (2001) for HRD professionals; no new data.'),('Why does it matter?','$58.6 billion in 1997 direct costs alone; learning is of little value if it is not used and maintained.'),('Baldwin and Ford?','Inputs, outputs, conditions of transfer.'),('Holton\'s model?','Three factors (motivation, climate, design) between learning and individual performance; then organisational results.')],
 'name the three factors of Holton\'s model, or say which one a failing training lacks.',
 'Next step: ② why people want to transfer: three motivation theories.'))],
trap=('If employees learned the material well in the training, transfer will follow by itself.','Learning is only the first outcome. In Holton\'s model it becomes performance only if motivation, design and climate are right.')))

# ---------- 2 ----------
STEPS2.append(dict(t='Why people want to transfer',k='Expectancy, equity and goal-setting theory',
h2='Three theories of motivation to transfer',
vq='Why do some trainees want to use their training on the job and others not, according to expectancy, equity and goal-setting theory?',
scene='moScene',cap='Claims taken from Yamnill &amp; McLean (2001, pp. 197–199), plus statements that are not in the reading.',
guide=['Read the claim in the box.','<b>Tap</b> whether the reading shows it in a study, presents it as theory or claim, or does not say it.','Read why, then judge the next claim.','At the end, see how many you judged right.'],
cards=[QS('Two colleagues follow the same training. One uses it the next day, the other never does. Why?',
 'Step 1 named motivation to transfer as the first of Holton\'s three factors. This step gives the three classic theories the authors use to explain it, and the studies that test goal setting.',
 ['What motivation to transfer is','Expectancy theory (Vroom; Porter and Lawler)','Equity theory (Adams)','Goal-setting theory (Locke) and two studies']),
('What is motivation to transfer?',
 ''+A('Motivation to transfer is the trainee\'s desire to use the knowledge and skills mastered in the training program on the job (Noe &amp; Schmitt, 1986).')+
 'In Holton\'s model it connects learning with individual performance change. Behaviour change is likely when trainees both learn the material and want to apply it (p. 197). To understand why people choose to apply what they learned, the authors turn to three theories of human behaviour at work: expectancy, equity and goal setting. '+
 SO('learning gives the ability; motivation to transfer gives the wish to use it.')+BR('Next: expectancy theory.')+''),
('What does expectancy theory say?',
 ''+A('People put in effort when they believe the effort will lead to an outcome, and when they value that outcome.')+
 'Vroom (1964) defined expectancy as a momentary belief about how likely it is that an act will lead to an outcome. In his model, performance results from <b>force</b> (motivation, built from expectancies and the value of outcomes, the <b>valence</b>) together with <b>ability</b> (pp. 197–198). Porter and Lawler (1968) extended it. Effort depends on the value of a reward and the perceived chance that effort leads to it; effort combines with abilities, traits and role perceptions (how well you understand your job) to give performance. Performance brings <b>intrinsic rewards</b> (a feeling of accomplishment) and <b>extrinsic rewards</b> (pay, promotion). If the rewards feel fair, the employee is satisfied. Note the reversal: not satisfaction leads to performance, but high performance, with adequate rewards, may lead to satisfaction (p. 198). '+
 SO('a trainee transfers when "if I try this, it will work, and it will get me something I value" feels true.')+BR('Next: equity theory.')+''),
('What does equity theory say?',
 ''+A('People want to be treated fairly compared with others; feeling treated unfairly creates tension that they try to reduce.')+
 'Adams (1963) defined equity as the belief that you are treated fairly in relation to others. Three assumptions (Carrell &amp; Dittrich, 1978): people form beliefs about a fair return for what they put in; they compare their returns and contributions with those of others; and unfairness creates tension that motivates them to reduce it (p. 198). Ways to reduce it include distorting how you see inputs or outcomes, changing your own inputs or outcomes, changing the person you compare with, or leaving. People pick the way that is least costly for them, but which one that is has proven hard to predict (p. 198). Noe (1986) linked this to transfer: if a person feels that training is likely to bring equity in pay or other rewards, learning and its transfer to the job become more likely (p. 199). '+
 SO('look at what employees feel they should get from their jobs: training that brings a fair return is training they use.')+BR('Next: goal-setting theory and two studies.')+''),
('What does goal-setting theory say, and what did the studies find?',
 ''+A('Goals direct attention and action and mobilise effort; goals plus feedback improve performance. A study found goals helped transfer, but another found self-management helped even more.')+
 'Locke (1968) sees intentions and values as the drivers of behaviour: instructions affect behaviour only if they are consciously accepted, which is what makes goal setting a cognitive theory. Once a hard goal is accepted, people keep trying until they reach it or decide to lower or drop it. Both goals and feedback are needed (Locke et al., 1981). McLean and Persico (1994) add that goals must be <b>valid</b>: based on a stable system, set with a valid method, and achievable for employees (p. 199). Two studies: in a management development program for hospital administrators, a group given performance goals applied what they learned significantly better than a group without goals (Wexley &amp; Nemeroff, 1975). But in a salary negotiation simulation, <b>self-management</b> training led to significantly more transfer than goal setting (Gist, Bavetta &amp; Stevens, 1990; p. 199). '+
 SO('goals help transfer, but they are not the only or always the strongest tool.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Motivation to transfer is the wish to use training on the job; expectancy (effort leads to valued rewards), equity (a fair return) and goal setting (accepted, valid goals plus feedback) explain it.',
 [('Motivation to transfer?','The desire to use learned knowledge and skills on the job (Noe &amp; Schmitt, 1986).'),('Expectancy?','Effort follows the belief that it leads to valued outcomes; Porter and Lawler: performance can lead to satisfaction.'),('Equity?','People seek a fair return compared with others; inequity creates tension.'),('Goal setting?','Accepted goals plus feedback; Wexley and Nemeroff: goals helped; Gist et al.: self-management helped more.')],
 'recognise which theory a case shows; know the two goal-setting studies and their direction.',
 'Next step: ③ the four influences on transfer motivation, and which theory explains each.'))],
trap=('Goal setting is always the best transfer strategy.','Wexley and Nemeroff found goals helped, but Gist, Bavetta and Stevens (1990) found self-management training gave significantly more transfer than goal setting.')))

# ---------- 3 ----------
STEPS2.append(dict(t='What raises transfer motivation',k='Holton\'s four influences, each explained by a theory',
h2='Four things that make trainees want to transfer',
vq='Which four influences on transfer motivation does Holton name, and how do the three theories explain each one?',
scene='fiScene',cap='The four influences and their studies are from Yamnill &amp; McLean (2001, pp. 199–200); the trainees are our examples.'+_CAP,
guide=_GUIDE,
cards=[QS('Can you predict, as a trainee walks out of the training room, whether they will use it?',
 'Step 2 gave three theories of motivation. This step shows them at work: Holton (1996) names four influences on transfer motivation, and the authors link each to the theories.',
 ['Intervention fulfillment','Learning outcomes','Job attitudes','Expected utility, or payoff']),
('What is intervention fulfillment?',
 ''+A('The extent to which the training meets the trainee\'s expectations and desires.')+
 'Trainees leave training with different levels of motivation (p. 199). Tannenbaum, Mathieu, Salas and Cannon-Bowers (1991) found in a rigorous study that training fulfillment played a significant role in training motivation, which is similar to motivation to transfer (p. 200). Goal-setting and expectancy theory explain it: if people see that what they learned is relevant to their goal (what they need to know), or the training met their expectations, they are more motivated to transfer (p. 200). '+
 SO('a training that delivers what trainees came for sends them back motivated.')+BR('Next: learning outcomes.')+''),
('Why do learning outcomes matter?',
 ''+A('Trainees who did well in the training are expected to feel better able to perform, and so to be more motivated to transfer.')+
 'Tannenbaum et al. (1991) also found that performance during training had an independent relationship with motivation after training. Expectancy theory (Vroom, 1964) explains why: people are more motivated if they believe their effort will lead to better performance. More successful learners should feel better able to perform; less successful learners should be less motivated to transfer (Holton, 1996; p. 200). '+
 SO('success in the training room feeds the belief "I can do this at work".')+BR('Next: job attitudes.')+''),
('How do job attitudes play a role?',
 ''+A('The three theories lead the authors to speculate that people with high commitment and job satisfaction are more likely to put in the effort to transfer.')+
 'All three theories would lead us to speculate this (p. 200). Noe and Schmitt\'s (1986) results suggest that job involvement and career planning are antecedents of learning and behaviour change. Tannenbaum et al. (1991) also found that participants with more positive job attitudes would be expected to be more motivated to transfer (p. 200). '+
 SO('how someone feels about the job shapes whether new skills are worth the effort there.')+BR('Next: expected utility.')+''),
('What is expected utility, or payoff?',
 ''+A('Trainees who see the training as useful for their job and career are more motivated.')+
 'Clark, Dobbins and Ladd (1993) found that trainees who perceived more job and career utility were more motivated. This fits expectancy theory: people are more motivated to transfer if they see that their effort will lead to rewards they value (Porter &amp; Lawler, 1968; p. 200). '+
 SO('"what is in it for me, at work and in my career?" is a real driver of transfer.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Transfer motivation rises when the training fulfils expectations, when trainees learned well, when their job attitudes are positive, and when they expect a payoff.',
 [('Intervention fulfillment?','Training meets expectations; goal setting and expectancy.'),('Learning outcomes?','Doing well in training raises motivation; expectancy.'),('Job attitudes?','Commitment and satisfaction; all three theories; Noe and Schmitt.'),('Expected utility?','Perceived job and career payoff; expectancy (Porter and Lawler).')],
 'match a trainee case to one of the four influences and to the theory behind it.',
 'Next step: ④ the second factor: how to design training for near and far transfer.'))],
trap=('Intervention fulfillment means the trainee simply enjoyed the training.','It means the training met the trainee\'s expectations and need for performance-related learning, relevant to what they need to know.')))

# ---------- 4 ----------
STEPS2.append(dict(t='Designing training for transfer',k='Identical elements, principles, near and far transfer',
h2='Design the training for the transfer you want',
vq='Which two theories describe the conditions for transfer, and how should training be designed for near transfer versus far transfer?',
scene='dsScene',cap='Holding\'s four cases and the near and far recommendations are from Yamnill &amp; McLean (2001, pp. 201–202); the trainings are our examples.'+_CAP,
guide=['Read the mission.','Use <b>+</b> and <b>−</b> to place all your blocks across the design options.','Press Run and see whether the meters reach the red goal line; adjust and try again.','The meters are our illustration of the reading\'s ideas, not data.'],
cards=[QS('Should a training look exactly like the job, or teach the principles behind it?',
 'Steps 2 and 3 covered motivation. Holton notes another cause of failure: training design rarely provides for transfer. People may learn, but never practise in a job context or learn how to apply it (p. 200). This step gives the design theories.',
 ['Identical elements theory and Holding\'s four cases','Principles theory','How to design for near transfer','How to design for far transfer, and why relevance matters']),
('What does identical elements theory say?',
 ''+A('Transfer improves the more the stimuli, responses and conditions of training match those of the job (Thorndike &amp; Woodworth, 1901).')+
 'You met this theory in Reading 1. Here Holding (1965) spells out four cases (p. 201). (1) Task identical in training and on the job: trainees practise the final task, so there should be <b>high positive transfer</b>. (2) Stimuli and responses completely different: practice has no relation to the job, so <b>no transfer</b>. (3) Stimuli somewhat different, responses the same: common in training, the learner can <b>generalise</b>. (4) Same stimuli, but a <b>different response</b> required: the basic recipe for <b>negative transfer</b>. '+
 SO('similarity drives transfer, but the same situation with a new required response causes errors.')+BR('Next: principles theory.')+''),
('What does principles theory say?',
 ''+A('Training should focus on the general principles behind a task, so learners can apply them to new problems (Goldstein, 1986).')+
 'With this view, the training does not have to look much like the job, as long as the underlying principles can be used (p. 201). Laker (1990) adds the link with distance: <b>near transfer</b> is applying learning to situations similar to the original learning; <b>far transfer</b> is applying it to dissimilar situations. Which one you get seems to depend on which theory guided the design (p. 201). '+
 SO('identical elements serves near transfer; principles serve far transfer.')+BR('Next: designing for near transfer.')+''),
('How do you design for near transfer?',
 ''+A('Make the training reflect the workplace, be specific about where and how to apply it, encourage overlearning, emphasise the procedure, and restrict application to what trainees were prepared for.')+
 'These five recommendations come from research reviewed by Clark and Voogel (1985) (pp. 201–202). <b>Overlearning</b> means practising beyond the point of first getting it right; the recommendation to encourage it comes from Noe (1986). So identical elements theory guides near transfer. Near transfer seems best suited to short-term skills that can be used immediately in one\'s present job (Spitzer, 1984), and seems most desired for <b>technical training</b>, which teaches specific behaviours and procedures for the current job (Laker, 1990; p. 202). '+
 SO('for near transfer, make practice look and feel like the job and drill it.')+BR('Next: designing for far transfer, and relevance.')+''),
('How do you design for far transfer, and why does relevance matter?',
 ''+A('Explain the principles, practise in varied and novel contexts, and encourage trainees to apply the training to situations of their own choosing and beyond what they were trained for.')+
 'These four factors may hypothetically influence far transfer (Goldstein, 1986; Baldwin &amp; Ford, 1988; Noe, 1986; p. 202): understanding the underlying principles, concepts and assumptions; practice in different contexts with novelty; encouragement during training to discuss and apply it to situations of one\'s own choosing; and encouragement after training to apply it to other situations. Far transfer might be most attractive for <b>management development</b> and creative problem solving, aimed at long-term goals and future positions (Laker, 1990). So the transfer goal should be set in advance and built into content and design (p. 202). And design is not enough: several studies suggest that the <b>relevance</b> of what is taught is of critical value for transfer; training should address real individual and organisational problems (Bates, 1997; p. 203). '+
 SO('decide first whether you want near or far transfer, then design for it, and keep the content relevant.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Identical elements theory guides near transfer (make it like the job); principles theory guides far transfer (teach the why, vary practice); in both, the content must be relevant.',
 [('Holding\'s four cases?','Identical task: high positive; all different: none; different stimuli, same response: generalise; same stimuli, different response: negative.'),('Principles theory?','Teach general principles so they apply to new problems (Goldstein, 1986).'),('Near transfer design?','Like the workplace, specific, overlearning, procedural, restricted; suits technical training.'),('Far transfer design?','Principles, varied practice, own situations, beyond training; suits management development; plus relevance.')],
 'classify a design choice as near or far transfer; recognise Holding\'s negative-transfer case.',
 'Next step: ⑤ the third factor: the transfer climate back at work.'))],
trap=('The more a training looks like the job, the better it is for every kind of transfer.','High similarity serves near transfer. For far transfer, principles theory says teach the underlying principles and vary practice.')))

# ---------- 5 ----------
STEPS2.append(dict(t='The transfer climate',k='Rouiller and Goldstein: situation cues and consequences',
h2='What happens when trainees walk back into work',
vq='What is transfer climate, and which situation cues and consequence cues make up Rouiller and Goldstein\'s framework?',
scene='clScene',cap='The eight cues and the fast-food study are from Yamnill &amp; McLean (2001, pp. 203–204, Exhibit 1); the workplace moments are our examples.'+_CAP,
guide=['Read the case at the top.','<b>Tap</b> the moment that fits the question.','Read why, including what the other moments show.','At the end, see how many you spotted; play again for a new order.'],
cards=[QS('A new manager comes back full of new ideas. Within a week the old hands are laughing at them. What will happen to the training?',
 'Holton\'s third factor is the transfer climate. Even a motivated trainee with a well-designed training can be stopped by the workplace. This step gives the framework that makes "climate" concrete.',
 ['What transfer climate is','Situation cues','Consequence cues','The fast-food study']),
('What is transfer climate?',
 ''+A('Transfer climate is a "sense of imperative" that arises from a person\'s perception of the work environment and influences how far they can use learned skills on the job.')+
 'The description comes from Schneider and Rentsch (cited in Holton et al., 1997). Transfer climate mediates between the organisational context and a person\'s job attitudes and work behaviour: it can support or block the use of learning on the job (p. 203). Rouiller and Goldstein (1993) state that organisational climate is <b>at least as important as learning</b> in facilitating transfer (p. 203). '+
 SO('the workplace can switch transfer on or off, whatever happened in the training room.')+BR('Next: situation cues.')+''),
('What are situation cues?',
 ''+A('Cues that remind trainees of their training or give them chances to use it back at work: goal, social, task and self-control cues.')+
 'Rouiller and Goldstein (1993) describe two kinds of workplace cues with eight dimensions in total (Exhibit 1, p. 204). The four situation cues: <b>goal cues</b> (existing managers set goals that encourage new managers to apply their training); <b>social cues</b> (the behaviour of supervisors, peers and subordinates; for example, new managers who use their training supervise differently from existing managers, an item that is reverse-scored); <b>task cues</b> (the design of the job itself, for example equipment that allows the new skills to be used); and <b>self-control cues</b> (being allowed to practise handling real, job-relevant problems) (p. 204). '+
 SO('situation cues are the reminders and opportunities a workplace offers.')+BR('Next: consequence cues.')+''),
('What are consequence cues?',
 ''+A('The feedback trainees get after applying their training: positive feedback, negative feedback, punishment, or no feedback.')+
 'Exhibit 1 (p. 204): <b>positive feedback</b> (new managers who use their training successfully receive a salary increase); <b>negative feedback</b> (being made aware of the negative consequences of <i>not</i> using it, for example area managers learn which new managers are not following procedures); <b>punishment</b> (being punished for using trained behaviour, for example experienced workers ridicule the new techniques); and <b>no feedback</b> (nobody notices, for example existing managers are too busy). Punishment and no feedback are reverse-scored: more of them means a worse climate. '+
 SO('what happens after a trainee tries a new skill decides whether they try it again.')+BR('Next: the study that tested it.')+''),
('What did the fast-food study show?',
 ''+A('In a study of fast-food restaurant management trainees, the transfer climate added significantly to the explained variance in performance after training.')+
 'Rouiller and Goldstein (1993) used their framework with these trainees and showed that a positive organisational transfer climate appears to be important if transfer is to happen (p. 203). "Added to the explained variance" means that knowing the climate helped predict later job performance, on top of what was already explained. '+
 SO('climate is not a soft extra: it predicts who performs after training.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Transfer climate is the workplace\'s "sense of imperative"; Rouiller and Goldstein split it into four situation cues and four consequence cues, and it predicted performance after training.',
 [('Transfer climate?','How the perceived work environment supports or blocks using training; at least as important as learning.'),('Situation cues?','Goal, social, task, self-control.'),('Consequence cues?','Positive feedback, negative feedback, punishment, no feedback.'),('Evidence?','Fast-food management trainees: climate added significantly to explained variance in performance.')],
 'classify a workplace moment as one of the eight cues; know which are reverse-scored.',
 'Next step: ⑥ organisation theory, and the authors\' advice.'))],
trap=('Negative feedback means trainees are punished for using what they learned.','No: negative feedback informs them of the consequences of NOT using it. Being punished for using it (for example ridicule) is the separate cue "punishment".')))

# ---------- 6 ----------
STEPS2.append(dict(t='The whole system, and what to do',k='Organisation theory, congruence and three recommendations',
h2='Transfer is a property of the whole system',
vq='How does organisation theory explain the climate for transfer, and what do the authors recommend HRD professionals do?',
scene='syScene',cap='Levels, content and congruence (Kozlowski &amp; Salas, 1997) and the recommendations are from Yamnill &amp; McLean (2001, pp. 203–206); the company decisions are our examples.'+_CAP,
guide=_GUIDE,
cards=[QS('If one person changes after a training but the team, the rules and the rewards stay the same, how long will the change last?',
 'Step 5 looked at cues around the individual trainee. Organisation theory zooms out to the whole system. It ends the reading with its main message and practical advice.',
 ['Organisation theory and systems thinking','Levels, content and congruence','The conclusion: systems congruence','Three recommendations and the research still needed']),
('What does organisation theory add?',
 ''+A('It treats transfer as embedded in the work team, the unit and the organisation, using systems thinking: you cannot understand transfer by looking only at the individual.')+
 'Kozlowski and Salas (1997) note that the need for change, training itself and the transfer of skills all sit within team, subunit and organisation levels (p. 203). Systems ideas: organisations are open to outside influences, smaller events are embedded in the larger system, and complex events cannot be understood by reducing them to their parts (p. 204). Tangible features such as structure, reward systems and decision autonomy shape how people perceive their context, and those perceptions link the context to how individuals respond (pp. 204–205). '+
 SO('what people perceive about structure, rewards and autonomy decides how they respond to training.')+BR('Next: levels, content and congruence.')+''),
('What are levels, content and congruence?',
 ''+A('Three concepts behind the organisational context: levels (individual, team or unit, organisation), content (technostructural and enabling processes), and congruence (alignment among them).')+
 'The <b>levels</b> are the dominant feature. <b>Content</b> separates technostructural features from enabling processes, to identify what makes up a context. <b>Congruence</b> means the parts fit together: within a level, between a higher level and the lower-level training target, and in how change at a lower level adds up to change higher up (p. 205). Individual skills are embedded in team technology, coordination and social systems, with constraints from higher levels. So training must be delivered at the right level and fit the supports around it. Even before training: if a context discourages new skills, trainees are unlikely to be motivated to learn at all (p. 205). '+
 SO('training aimed at individuals fails if the levels above them pull in another direction.')+BR('Next: the conclusion.')+''),
('What is the authors\' conclusion?',
 ''+A('All three sets of theories (motivation, design, climate) help explain transfer, and in practice they show that systems congruence is essential.')+
 'Considerable planning is needed to identify the relevant factors, processes, levels and links; it may take simultaneous or phased interventions at several levels (pp. 205–206). The final line: many factors affect performance change, so effective solutions to improve transfer must consider all of them (p. 206). '+
 SO('there is no single fix: motivation, design and climate must be aligned across the system.')+BR('Next: what to do, and what is still unknown.')+''),
('What do the authors recommend?',
 ''+A('If the theories hold up, managers, trainers and trainees should work together: collaborate with key stakeholders at each step, have managers set clear objectives, resources, rewards and prompt feedback, and make learners full stakeholders in designing the training.')+
 'Each recommendation rests on a theory (p. 206). (1) Collaborate with key stakeholders to link training to strategic goals and priorities (organisation theory). (2) Managers give clear performance objectives, the resources needed, clear rewards and prompt feedback (expectancy and equity theory). (3) Learners as full stakeholders, for example identifying training objectives, assessing their needs and developing action plans, because relevance drives transfer (Ameel, 1992; Baldwin &amp; Ford, 1988; Garavaglia, 1993). Research still needed in each organisation: which system-wide components decide whether training yields meaningful change, and which contextual constraints and barriers trainees face (p. 206). '+
 SO('the recommendations are conditional ("if the theories hold up"): this is a review, not a tested program.')+BR('Last card: what you can now answer.')+''),
('What can you now answer?',RECAP('Organisation theory shows transfer depends on levels, content and congruence; the authors conclude that systems congruence is essential and recommend joint work by managers, trainers and trainees.',
 [('Organisation theory?','Transfer is embedded in team, unit and organisation; systems thinking (Kozlowski &amp; Salas, 1997).'),('Levels, content, congruence?','Individual, team, organisation; technostructural and enabling content; alignment among them.'),('Conclusion?','Systems congruence is essential; consider all factors.'),('Recommendations?','Stakeholder collaboration; clear objectives, resources, rewards and feedback; learners as stakeholders; plus research on system components and barriers.')],
 'link a recommendation to the theory behind it; explain why individual-only training fails.',
 'You have finished reading 2. Next: reading 3, transfer and adaptive expertise.'))],
trap=('The authors tested their recommendations and showed they increase transfer.','They did not: it is a theory review, and the recommendations hold "if the theories presented can be shown to hold up" (p. 206).')))
