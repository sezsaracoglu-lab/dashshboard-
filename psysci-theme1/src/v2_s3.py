# Section 3 · Between-subjects designs: card data in the approved format (see v2_s1.py).
S={}
S['r-between-2']=dict(
 q="Why would a researcher use different people for each condition?",
 road=["Nothing carries over, and some questions allow nothing else","One set of materials, and no hints about the hypothesis","Some tasks are too heavy to repeat"],
 cards=[
 ("Why can nothing carry over, and which questions allow no other design?","Effects of one condition cannot carry over into another, and some questions can only be studied this way.","carry over means that something from one condition, such as stress or fatigue, is still at work in the next. Hess's ducklings show the second point: a first exposure can happen only once, so each duckling could be in one condition only.","and when people could do every condition?"),
 ("Why choose it even when people could do all the conditions?","Because then you need only one version of the materials, and participants are less likely to work out what the study is about.","in the colour study everyone could get the same anagrams, and not one participant suspected that colour was the point.","one more reason is practical."),
 ("When is a task too heavy to repeat?","Some tasks are too long, too tiring or too stressful to do in every condition, for practical or ethical reasons.","taken together: one condition per person keeps each person's experience clean. That cleanliness has a price."," "),
 ],
 recap=("You can now give four reasons for a between-subjects design.",
 [("Advantage 1: what cannot happen?","Carryover from one condition to another."),("Advantage 2: when is there no choice?","When a condition can happen only once (Hess: one first exposure per duckling)."),("Advantage 3: what do you save?","Extra versions of the materials, and the risk that participants guess the hypothesis."),("Advantage 4: which tasks?","Tasks that are too long, tiring or stressful to repeat.")],
 "a study is described and you say why it had to be between-subjects. Or you pick which of several statements is an advantage of this design."))
S['r-between-3']=dict(
 q="What do you pay for using different people in each condition?",
 road=["Why the groups are less equivalent","What \"less sensitive\" means","How many more participants you need"],
 cards=[
 ("Why are groups of different people less equivalent?","Groups of different people are never as equivalent as the same people would be.","equivalent means equal overall. Random assignment gets you close, but nothing is closer than the same person twice.","what does that do to your results?"),
 ("What does \"less sensitive\" mean?","Part of any difference between the groups may come from the people, so the independent variable must produce a bigger effect to be noticed.","sensitive means able to pick up a small effect. A true effect is harder to detect; an effect that is found is not less real.","and the second cost?"),
 ("How many more participants do you need?","Every condition needs its own people: four conditions with 30 each means 120 people between-subjects, and 30 within-subjects.","the gap grows with the number of conditions. To recruit is to find and sign up participants."," "),
 ],
 recap=("You can now name the two costs of a between-subjects design.",
 [("Cost 1?","Less equivalent groups, so less sensitivity: an effect must be bigger to be detected."),("Cost 2?","More participants: conditions × people per condition.")],
 "you calculate how many participants a design needs both ways. Or the options say that less sensitive means less trustworthy: it means a true effect is harder to detect."))
S['r-between-4']=dict(
 q="What does random assignment really promise?",
 road=["The independent-groups design","What equivalent means, and what it does not","Why more participants help"],
 cards=[
 ("What is an independent-groups design?","Participants are randomly assigned to the conditions, which spreads their differences over the groups without bias.","it is also called a random-groups design. The differences between people do not disappear; they are distributed. That lets researchers assume the groups are equivalent overall before the manipulation.","how equal is equivalent?"),
 ("Does equivalent mean identical?","No. It means any differences that remain are too small to be a plausible explanation for a statistically significant result (one unlikely to be due to chance; section 5 explains this).","the words are \"highly confident\", not \"absolutely sure\". Once in a while chance produces an improbable split.","how do you make such a split less likely?"),
 ("Why does the number of participants matter?","The more people are randomly assigned, the more chance can even things out, and the less likely a lopsided split becomes.","odds are chances. Two coin flips give all heads one time in four; twenty almost never do. In practice researchers use a random number table or generator."," "),
 ],
 recap=("You can now say what random assignment does and does not guarantee.",
 [("Independent groups?","Random assignment to conditions; also called random-groups design."),("Equivalent?","Equal overall, not identical: remaining differences are too small to explain the result."),("More participants?","Make equivalent groups more likely.")],
 "a statement that random assignment makes groups identical, or guarantees equal groups: both are wrong. Or you say which of two studies can trust its random assignment more."))
S['r-between-5']=dict(
 q="How do you keep random assignment from producing streaks and uneven groups?",
 road=["Two weaknesses of simple random assignment","How block randomization works","What it balances"],
 cards=[
 ("What can go wrong with simple random assignment?","Chance produces runs of the same condition, and usually slightly unequal group sizes.","a run could put too many participants of one condition in the same time slot. Block randomization is the remedy: one full round of all conditions at a time, in a random order within each round.","how does that look in a schedule?"),
 ("How does block randomization work in practice?","Each block contains every condition once, in a freshly drawn random order. As many blocks as you want participants per condition.","a block is one complete round. A session is one appointment. Thirty blocks give thirty participants per condition.","what do you gain?"),
 ("What does block randomization balance?","Two things at once: the number of participants per condition, and the spread of conditions over time.","the balancing of time from section 1 is now built into the assignment procedure itself."," "),
 ],
 recap=("You can now explain block randomization and what it is for.",
 [("The weakness?","Runs of one condition, and unequal group sizes."),("The procedure?","Rounds in which each condition appears once, in a new random order each round."),("The gain?","Equal numbers per condition, and conditions spread evenly over time.")],
 "an assignment schedule, and you say whether it is block randomization. A fixed repeating order is not: the order inside each block must be random."))
S['r-between-6']=dict(
 q="Can you help chance when you form the groups?",
 road=["Matching variables and the matched-groups design","How it would work in the colour study","Why many researchers still rely on random assignment alone"],
 cards=[
 ("What is a matched-groups design?","You first form sets of people who are alike on a matching variable, and then randomly assign the members of each set to the conditions.","to match is to group people who are alike on something. With two conditions the sets are pairs: a matched-pairs design. Chance still decides who gets which condition.","what would you match on?"),
 ("What do you match on, and what does it buy you?","On the ability the study measures or, when that is impractical, on another variable that is related to it and could be a confound, such as intelligence. Then it is hard to argue that this variable, and not the manipulation, produced the difference.","matching on the task itself is often impractical and may give the purpose away, so researchers match on something related, such as intelligence or verbal aptitude (skill with words).","why is it not used every time?"),
 ("What does matching cost?","Extra measurement and extra complexity, which is why many researchers recruit enough participants and rely on random assignment alone.","matching is a choice, weighed against its cost. Both designs so far manipulate the independent variable; the next one does not."," "),
 ],
 recap=("You can now describe a matched-groups design and when it is worth it.",
 [("Matching variable?","A characteristic on which sets of people are matched as closely as possible."),("The procedure?","Match first, then randomly assign within each set."),("The cost?","Measures to administer or records to obtain, and added complexity.")],
 "a description in which people are ranked on a test first and then split by chance, and you name the design. A wrong option says the researcher chooses who goes where."))
S['r-between-7']=dict(
 q="When does a study that compares groups not count as an experiment?",
 road=["Subject variables and the natural-groups design","Examples","Why it is a correlational study, and what follows"],
 cards=[
 ("What is a natural-groups design?","The researcher measures a personal characteristic, forms groups from it, and then compares the groups on something else.","a subject variable is a personal characteristic on which people differ, such as age or self-esteem (how positively you think of yourself). The groups are selected, not created by doing something to people.","what does such a study look like?"),
 ("What do such studies look like?","The highest and lowest scorers on a test are compared, or morning types with evening types: groups people already belonged to.","an introverted person is quiet and inward; an extraverted person is outgoing. Researchers disagree about whether to call the subject variable an independent variable. Some say selected or quasi-independent variable.","is it an experiment?"),
 ("Is a natural-groups design an experiment?","No. Nothing is manipulated, so it is a correlational study, with the two problems of all correlational research.","a correlational study measures things and looks at whether they go together. Bidirectionality: the cause could run either way. Third variable: something else could explain both. Be cautious about causal conclusions."," "),
 ],
 recap=("You can now tell a natural-groups design from an experiment.",
 [("Subject variable?","A personal characteristic such as self-esteem, age, sex or ethnicity."),("The design?","Measure it, form groups, compare the groups."),("An experiment?","No: correlational. Bidirectionality and third-variable problems apply.")],
 "two groups are compared and you decide whether the study is an experiment. Ask how the groups were made: sorted by something people already had means natural groups."))
S['r-between-8']=dict(
 q="What is the difference between random assignment and random sampling?",
 road=['What each procedure decides and what it is for', 'How participants for experiments are usually found', 'Why that does not harm conclusions about cause'],
 cards=[
 ("What does each procedure decide?","Random sampling decides who is asked to take part; its goal is a sample that is representative of the population. Random assignment decides which condition a participant gets; its goal is groups that can be assumed equivalent overall.","a population is everyone you want to say something about. A sample is the people actually studied. Representative means the sample resembles the population.","which one do experiments use?"),
 ("How do experiments usually get their participants?","By convenience sampling: researchers take whoever signs up, often undergraduates.","such a sample cannot automatically be taken to represent a wider population.","does that ruin the experiment?"),
 ("Can an experiment without random sampling still show cause and effect?","Yes. Cause and effect rest on random assignment, which lets the groups be considered equivalent overall whatever the sample looks like.","sampling speaks to whom the results represent. Assignment speaks to whether the independent variable caused the difference."," "),
 ],
 recap=("You can now keep random sampling and random assignment apart.",
 [("Random sampling?","Who gets into the study; goal: a representative sample."),("Random assignment?","Who gets which condition; goal: equivalent groups."),("Convenience sampling?","Taking whoever is available; usual in experiments."),("Cause and effect?","Depends on assignment, not on sampling.")],
 "a study with volunteers that used random assignment, and you say what it can and cannot conclude. Or a survey with random sampling is wrongly called an experiment."))
