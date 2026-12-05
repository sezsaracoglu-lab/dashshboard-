# Section 1 · The logic of experimentation: card data in the approved format.
# Per step: q (the step's question), road (roadmap), cards (one per existing paragraph after the first:
# header question, gold answer, "So this means", bridge), recap (gold line, question-answer pairs, exam shapes).
# The paragraphs themselves stay exactly as approved in body.html.
S={}
S['r-logic-2']=dict(
 q="What does a real experiment look like from the participant's chair, and what did this one find?",
 road=["What the participants did, and the one thing they were not told","What the researchers expected, and what they found","Why the finding is not likely to be a fluke"],
 cards=[
 ("What did the participants do, and what was hidden from them?","Everyone did the same anagram test. The only thing that differed was the ink colour of the ID code on their pages, and chance decided who got which colour.","the colour of the code is the one thing the researchers changed on purpose. Everything else was the same for everybody. An anagram is a scrambled word to unscramble; undergraduates are university students who have not yet graduated.","what did the team expect that small red number to do?"),
 ("What did the researchers expect, and what did they find?","They expected that seeing red would impair performance, and it did: overall, participants with red codes scored lower than those with green or black codes.","the prediction came first and the result matched it. The idea behind it: red has been paired with danger and failure since childhood, so it may raise a sense of threat without people noticing.","one result could be luck. How did they check?"),
 ("Could the result be a fluke?","Unlikely: the team repeated the experiment several times with other students, other tasks and other comparison colours (red was always included), and red came out worst every time.","a replication is a repeat of a study. When the result returns under changed circumstances, chance or one particular set-up becomes a poor explanation."," "),
 ],
 recap=("You can now tell the colour study as a story and say what was changed and what was measured.",
 [("What did participants do?","Fifteen anagrams in five minutes, with their ID code on each page."),("What was changed?","The ink colour of the code: red, green or black, by random assignment."),("What was expected and found?","Red would impair performance. Red-code participants scored lower overall."),("Why not a fluke?","Several replications with other samples, tasks and comparison colours gave the same result.")],
 "a description of this study, and you pick the independent and the dependent variable. Or a bar chart of the means, where you say which condition is lowest. Watch the axis: it need not start at zero."))
S['r-logic-3']=dict(
 q="What exactly does a researcher control in an experiment?",
 road=["The three things a researcher decides","How Elliot's team used all three","What that control buys you"],
 cards=[
 ("Which three things does the researcher decide?","Experimental control has three parts: the researcher manipulates the independent variable, chooses what is measured and when, and regulates the rest of the situation.","the <b>independent variable</b> is what the researcher changes on purpose. The <b>dependent variable</b> is what is measured to see whether the change had an effect. Control here does not mean a control group.","how did the colour study use these three?"),
 ("How did the colour study use the three levers?","Elliot's team changed the ink colour, measured anagrams solved at a moment they chose, and kept the rest equal: the same instructions, and random assignment to the colours.","you can take any experiment apart with the same three questions: what was changed, what was measured and when, and what was kept the same.","why go to all this trouble?"),
 ("What does control make possible?","Control lets the researcher conclude that the manipulated variable, and not some uncontrolled factor, caused the effect.","control is not tidiness for its own sake. It is what turns a difference between groups into evidence about cause."," "),
 ],
 recap=("You can now name the three parts of experimental control and find them in a study.",
 [("What are the three levers?","Manipulate the independent variable; choose the dependent variable and how and when it is measured; regulate everything else."),("In the colour study?","Ink colour; anagrams solved in five minutes; same instructions and random assignment."),("What is control for?","To conclude that the manipulated variable is the most plausible cause.")],
 "a short study description, and you say which part of control a detail belongs to. Or the options mix up experimental control with having a control group."))
S['r-logic-4']=dict(
 q="When are you allowed to say that one thing causes another?",
 road=["The three criteria for a causal claim","How an experiment meets each of them","Why the third one is never simply finished"],
 cards=[
 ("Which three conditions must be met before you may say \"X causes Y\"?","Three: X and Y vary together (covariation), X comes before Y (temporal order), and there is no plausible alternative explanation.","a criterion is a condition that must be met (plural: criteria). X is the possible cause and Y the possible effect. If X is the only thing that varies before Y changes, X is the logical cause. All three conditions are needed; one or two are not enough.","how does an experiment deliver each one?"),
 ("How does an experiment meet each criterion?","Distinct conditions let you check covariation, giving the treatment before measuring fixes the time order, and removing other factors works on the third.","the criteria map onto experimental control: manipulating and measuring give covariation, manipulating before measuring gives the time order, and regulating the rest works on the third.","are all three equally secure?"),
 ("Why is the third criterion different from the first two?","The design fixes the time order and lets you check covariation; the data then show whether the scores differ. The third can only be attempted: it has to be defended against every other factor someone can think of.","most of the work in designing an experiment goes into the third criterion. The rest of this section is about that defence."," "),
 ],
 recap=("You can now check any causal claim against three criteria.",
 [("What are the three criteria?","Covariation, temporal order, and no plausible alternative explanation."),("How does an experiment meet them?","Covariation: create distinct conditions and compare the scores. Temporal order: expose first, measure afterwards. Alternatives: eliminate other factors that could make the scores vary."),("Which one stays open?","The third: researchers attempt to achieve it.")],
 "a study is described and you say which criterion is not met. A difference between groups by itself only shows covariation."))
S['r-logic-5']=dict(
 q="What does an alternative explanation look like, and when does it ruin an experiment?",
 road=["Extraneous variables and confounding variables","Passer's example: the midterm week","The two remedies"],
 cards=[
 ("What is the difference between an extraneous variable and a confounding variable?","An extraneous variable is a factor the study is not about, but that could influence the outcome if left uncontrolled. It becomes a confounding variable only when it changes together with the independent variable.","to covary means to change together. Extraneous is a risk; confounding is the risk come true. With a confound you can no longer tell which of the two things caused the change in the scores.","what does that look like in the colour study?"),
 ("How could a confound have crept into the colour study?","If every colour had been tested in its own week, and the red week was midterm week, then colour and exam stress would have changed together.","midterms are the exams halfway through a term. The bars would look the same whether red or exam stress did the damage. Data cannot repair this afterwards.","so what can the researcher do beforehand?"),
 ("How do researchers keep confounds out?","In two ways: keep extraneous factors as constant as possible across the conditions, and balance the ones that cannot be held constant.","the remedy sits in the design. The factor does not have to disappear; it only has to weigh equally on every condition."," "),
 ],
 recap=("You can now recognise a confound and name the two remedies.",
 [("Extraneous or confounding?","Extraneous: a factor the study is not about that could influence the outcome if uncontrolled. Confounding: it varies together with the independent variable."),("The midterm example?","One colour per week: colour and nearness to exams change together."),("The remedies?","Hold constant, or balance.")],
 "a study in which two things differ between the conditions at once, and you name the problem. Or you decide whether a factor is merely extraneous or truly confounding."))
S['r-logic-6']=dict(
 q="How do you stop the surroundings of a study from explaining its result?",
 road=["What you can hold constant","What you have to balance, and how","The experimenter as part of the setting"],
 cards=[
 ("Which environmental factors can be held constant, and which cannot?","Things like the task, the room and the noise level can be kept the same for everyone. Time cannot, so time has to be balanced.","a factor that never changes cannot explain a difference between groups. A factor that must change is given to every condition in equal shares.","how is that balancing done in practice?"),
 ("How do you balance time?","Run equal numbers of participants from every condition in each time slot: each morning, each afternoon, each week.","over the whole experiment, time of day and nearness to exams end up equivalent across the conditions, so neither can explain the result.","one part of the setting is a person. What about them?"),
 ("Why is the experimenter a possible confound?","Small random variations in an experimenter's behaviour are not the danger. The danger is behaving consistently differently depending on the participant's condition.","the experimenter is the person who runs the session. Systematic means following a pattern, here: tied to the condition. The protections are training, standardised instructions, automation, and masking, which means keeping the experimenter unaware of the hypothesis or of the participant's condition."," "),
 ],
 recap=("You can now protect a study against confounds from the environment.",
 [("Hold constant?","Task, room, chair, temperature, noise."),("Balance?","Time of day, day of the week, time of the year: equal shares for each condition."),("The experimenter?","Guard against systematic bias with training, standard instructions, automation and masking.")],
 "you choose between holding constant and balancing for a given factor. Or you spot that one condition was always tested at a different time."))
S['r-logic-7']=dict(
 q="What if the groups were different from the start?",
 why="The setting is under control. One objection is left, and it is about the people. This step gives the two answers to it, and those two answers organise the rest of the chapter.",
 road=["The objection: the people in one condition may simply be weaker","The first answer: different people, assigned at random","The second answer: the same people in every condition","Which answer the colour study used"],
 cards=[
 ("Which objection is still standing?","Perhaps the participants in one condition would have scored lower anyway, whatever the colour of their code.","differences between people are the second source of confounds, next to the setting.","how do you answer it when each condition has its own people?"),
 ("How does a between-subjects design deal with differences between people?","With random assignment: every participant has an equal chance of landing in each condition, so individual differences are spread over the groups without bias.","random assignment does not make people the same. It lets you assume the groups are equivalent overall at the start.","and when the same people do everything?"),
 ("How does a within-subjects design deal with them, and what new problem appears?","The same people are in every condition, so stable differences cannot confound the result. But order now matters, and that is handled with counterbalancing.","counterbalancing means varying the order of the conditions so that no condition has an overall advantage.","which route did Elliot's team take?"),
 ("Which route did the colour study take?","The first: different students per colour, assigned at random.","the low scores of the red group cannot plausibly be blamed on weaker students. Every piece of the logic is now in place."," "),
 ],
 recap=("You can now answer the objection that the groups differed from the start.",
 [("The objection?","One group may have been weaker to begin with."),("Between-subjects?","Different people per condition; random assignment spreads their differences without bias."),("Within-subjects?","The same people in every condition; counterbalance the order."),("The colour study?","Between-subjects with random assignment.")],
 "people chose their own condition, and you name what is wrong and what would fix it. Or the options claim that random assignment makes groups identical: it makes them equivalent."))
