# Section 4 · Within-subjects designs: card data in the approved format (see v2_s1.py).
S={}
S['r-within-2']=dict(
 q="What do you gain by letting the same people do every condition?",
 road=["Fewer participants, or more data","Questions that can only be asked this way","The best possible equivalence"],
 cards=[
 ("How does using the same people save participants or give more data?","You need fewer participants for the same amount of data, or you keep the number of people and get more data per condition.","more data per condition makes findings less open to chance fluctuations, so a true effect is more likely to be detected.","some questions leave no choice."),
 ("Which questions can only be answered within-subjects?","Questions about how one and the same unit responds to different conditions, such as how a single neuron reacts to different kinds of pictures.","a neuron is a nerve cell; it fires when it sends a signal. A microelectrode is a very thin wire that records one cell. Informed consent means the patients agreed after the study was explained. Psychophysics studies how physical stimuli, such as sound, are perceived. To compare its firing across pictures you must measure that same neuron under every condition. The same holds for the smallest change a person can notice.","and the fourth advantage?"),
 ("Why is equivalence best when the same people do everything?","Equivalence: nothing is more equivalent than the same participants in every condition.","this is the sensitivity point of section 3 from the other side: a within-subjects design is better at detecting a true effect. The reader calls this having more power."," "),
 ],
 recap=("You can now give four advantages of a within-subjects design.",
 [("Advantage 1: what do you save?","Participants: fewer are needed for the same data."),("Advantage 2: or what do you gain?","More data per condition from the same number of people."),("Advantage 3: when is there no choice?","When the same unit must be measured under every condition (Kreiman's single neurons; just-noticeable differences)."),("Advantage 4: what is best?","Equivalence, so more sensitivity.")],
 "you compare how many participants or how much data two designs give. Or a study is described and you say why it had to be within-subjects."))
S['r-within-3']=dict(
 q="What goes wrong when the same person does one condition after another?",
 road=["What an order effect is","Three kinds: progressive, carryover, sensitization","Other costs of the design"],
 cards=[
 ("What is an order effect?","An order effect occurs when people's responses are affected by the order in which they get the conditions.","it is also called a sequence effect. If people respond differently in a condition depending on whether it comes first, second or third, order is at work.","there are three kinds."),
 ("Which three kinds of order effect are there?","Progressive effects build up with every condition done. Carryover effects come from the particular condition just before. Sensitization is growing awareness of what is being varied.","cumulative means adding up over time. Practice and fatigue are progressive. A drink tasting less sweet after a very sweet one is carryover. Workers noticing the lighting change and forming their own ideas is sensitization.","order is not the only cost."),
 ("What else does a within-subjects design cost?","It can reveal the purpose, it is impossible for some questions, and it may need several equivalent sets of materials that must be developed and checked beforehand.","among these costs, order effects are the big one, and the next step gives the main defence."," "),
 ],
 recap=("You can now name and tell apart the order effects.",
 [("Order effect?","Responses depend on the order of the conditions."),("Progressive?","They build up with the number of conditions already done: getting better (practice) or worse (fatigue)."),("Carryover?","Depends on which condition came just before."),("Sensitization?","Awareness of the manipulated variable grows."),("Other costs?","It may reveal the purpose, is impossible for some questions, and may need several equivalent sets of materials.")],
 "a short example, and you say which kind of order effect it is. Practice against carryover is the usual confusion: ask whether any earlier condition would do, or one specific one."))
S['r-within-4']=dict(
 q="How do you keep the order of the conditions from explaining your result?",
 road=["What counterbalancing does and does not do","Two examples from the chapter","A second tool: spacing the conditions in time"],
 cards=[
 ("What does counterbalancing do?","It varies the order of the conditions so that no condition has an advantage or disadvantage. It does not stop order effects; it shares them out.","with one fixed order, a difference could come from the independent variable or from the order. Counterbalancing breaks that link.","how is it done in practice?"),
 ("What does it look like in a real design?","Participants are divided over the orders, and the materials are balanced as well, so neither the order of conditions nor of materials can explain the result.","in the driving example everyone drove in one fixed order (handheld, then hands-free, then no phone), so getting to know the route could explain the result. In the note-taking example half the students start with longhand and half with the laptop, and within each order the two lectures are swapped too.","is there another tool?"),
 ("What is temporal spacing?","Letting enough time pass between conditions, so that effects such as fatigue fade before the next one starts.","the interval can be seconds or weeks. A handheld phone is held in the hand; a hands-free phone works through a speaker or headset. Cedernaes and colleagues combined both tools: counterbalanced order and at least four weeks between sessions. Impulsive means acting without thinking first."," "),
 ],
 recap=("You can now explain counterbalancing and temporal spacing.",
 [("Counterbalancing?","Vary the order so no condition gains or loses from its position."),("Does it remove order effects?","No. It balances them."),("Temporal spacing?","Enough time between conditions."),("Cedernaes et al.?","Sleep deprivation increased impulsivity; order counterbalanced, sessions at least four weeks apart.")],
 "everyone did the conditions in the same order, and you name the problem. Or the options say counterbalancing eliminates practice and fatigue: it does not."))
S['r-within-5']=dict(
 q="What is the most thorough way to counterbalance?",
 road=['How many orders there are, and the all-possible-orders design', 'The three goals it reaches', 'Why it soon becomes impossible'],
 cards=[
 ("What is an all-possible-orders design?","Every possible order of the conditions is used, with equally many participants in each. With n conditions there are n! orders.","n! is n factorial: n times every whole number below it. Two conditions give 2 orders, three give 6, four give 24. Another name is complete counterbalancing. This is the first of the designs in which each person meets each condition once; the last two designs repeat the conditions.","what does using every order achieve?"),
 ("Which three goals does it reach?","Each condition is equally often in each position, equally often right before and after every other condition, and that also holds within each pair of positions.","a position is a place in the sequence. These three goals are the yardstick for every other design.","so why not always use it?"),
 ("What is its weakness?","The number of orders explodes: 120 with five conditions, 720 with six.","it is feasible with two to four conditions, maybe five. Each order needs at least one participant."," "),
 ],
 recap=("You can now describe complete counterbalancing and its three goals.",
 [("How many orders?","n!: 2, 6, 24, 120, 720."),("The design?","All orders, equal numbers of participants per order."),("Goals?","1: each condition equally often 1st, 2nd, 3rd and so on. 2: each condition equally often right before and right after every other one. 3: goal 2 also holds at each place in the sequence (1st to 2nd, 2nd to 3rd, and so on)."),("Limit?","Feasible up to about four or five conditions.")],
 "you compute the number of orders or the minimum number of participants. Or you say which goals a design reaches."))
S['r-within-6']=dict(
 q="Can a handful of orders do the work of all of them?",
 road=["What a Latin square is","Which goals the Williams square reaches","Practical notes and the limit with odd numbers"],
 cards=[
 ("What is a Latin square?","A table of n orders in which each condition appears exactly once in every row and every column.","a matrix is a table of rows and columns. The square in Table 8.5 is called a Williams square (the reader also calls it a balanced Latin square): with four orders it reaches the two most important goals. Every Latin square reaches Goal 1; only a specially built one also reaches Goal 2. Using only some of the orders is called partial counterbalancing in the reader. A trial is one tasting.","which goals, exactly?"),
 ("Which goals does the Williams square reach?","Goal 1 and Goal 2: each condition once in each position, and once right before and after every other condition. Not Goal 3.","the balance does not hold within each pair of positions. Passer calls that a small price for the efficiency.","what should you know to use one?"),
 ("What are the practical limits?","You need a multiple of n participants, and with an odd number of conditions you need two squares.","with five conditions one square cannot reach Goal 2, because a drink cannot come right before another two and a half times. Two squares double the participants."," "),
 ],
 recap=("You can now check a Latin square against the three goals.",
 [("Latin square?","n × n: each condition once per row and per column."),("Williams square?","Reaches Goals 1 and 2 with n orders when n is even; misses Goal 3."),("Odd number?","Two squares that balance each other.")],
 "a square is shown and you say whether each condition is once in each position and once before each other. Or you say how many orders are needed for a given number of conditions."))
S['r-within-7']=dict(
 q="What if there are far more possible orders than participants?",
 road=["The random-selected-orders design","What chance delivers, and what it does not","When it works"],
 cards=[
 ("What is a random-selected-orders design?","A subset of all possible orders is drawn at random, and each drawn order is given to one participant.","a subset is a part of a larger set. It is the idea of random assignment, applied to orders.","does that give balance?"),
 ("What does random selection deliver?","Not perfect balance, but a set of orders that is unlikely to give any condition an advantage bigger than chance would give.","bias here means an unfair advantage for one condition. A condition may be first a little more often, but probably not by enough to matter.","on what condition?"),
 ("When does it work?","Only with enough participants: with few, chance has too little room to even out the orders.","that completes the designs in which each person meets each condition once."," "),
 ],
 recap=("You can now say when random-selected orders are a sound choice.",
 [("The design?","Randomly drawn orders, one per participant."),("Used when?","Many conditions, far more possible orders than participants."),("Balance?","Approximate, by the laws of probability."),("Condition?","Not with a small number of participants.")],
 "a study with many conditions and each participant in a different random order, and you name the design. Or the options claim it guarantees equal positions."))
S['r-within-8']=dict(
 q="Why would you give people each condition more than once?",
 road=['Three reasons to repeat conditions', 'The block-randomization design', 'What makes it work'],
 cards=[
 ("What are the three reasons?","With few participants the earlier designs do not work well. Repeating shows whether responses are consistent. And several examples per condition make the result more general.","reliability means consistency. Generalizability means the result holds beyond the exact examples used. A stimulus is anything shown or given to a participant.","how are the repeats organised?"),
 ("What is a block-randomization design?","Every participant does several blocks, and each block contains all conditions in a newly randomised order.","a block is one full set of the conditions. In section 3 a participant did one condition from one block. Here each participant does all conditions in every block.","when does it balance well?"),
 ("What does it need to work?","Enough randomised blocks in total: many blocks per person, or else more participants.","with many blocks it can balance order effects even with few participants."," "),
 ],
 recap=("You can now explain block randomization within participants.",
 [("Why repeat?","Too few participants for the earlier designs; to check that answers are consistent (reliability); to use several examples per condition so the result holds more widely (generalizability)."),("The design?","Several blocks per participant, each a fresh random order of all conditions."),("Works when?","Many blocks, or more participants."),("Difference from section 3?","There: one condition from one block. Here: all conditions in each of several blocks.")],
 "the same term appears in a between-subjects and a within-subjects description, and you say which is which. Or you give a reason for repeating conditions."))
S['r-within-9']=dict(
 q="Can you balance order by running the sequence forwards and then backwards?",
 road=["The reverse-counterbalancing (ABBA) design","Why it works: equal average positions","Its hidden assumption"],
 cards=[
 ("What is an ABBA design?","Each participant gets the conditions in a random order and then again in the reverse order.","ABBA is not an abbreviation; it pictures the mirror. Another name is reverse counterbalancing.","why would a mirror balance anything?"),
 ("Why does the mirror work, and what are the risks?","Each condition ends up with the same average position. But positions can stay unbalanced, and participants may spot the pattern.","an average position is the mean of the places a condition takes. If people see the pattern they may anticipate what comes, which can change their responses.","one assumption sits underneath."),
 ("Which assumption does ABBA rest on?","That order effects build up evenly, in a linear way. If they suddenly jump, the mirror no longer cancels them.","with nonlinear order effects, the conditions at the two ends of the sequence pay more. Then another approach, such as block randomization, may be better."," "),
 ],
 recap=("You can now explain the ABBA design and its limit.",
 [("ABBA?","A random order, then the reverse."),("Why it works?","Equal average position for every condition."),("Risks?","Unbalanced positions; anticipation effects."),("Assumption?","Linear order effects.")],
 "a sequence such as 1 2 3 4 4 3 2 1, and you name the design or compute an average position. Or you say when the design fails."))
