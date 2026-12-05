# Section 2 · Manipulating independent variables: card data in the approved format (see v2_s1.py).
S={}
S['r-manip-2']=dict(
 q="When a researcher \"changes one thing\", what kind of change is it?",
 road=["Two kinds of manipulation: amount and type","How to recognise each in a study","What researchers can manipulate at all"],
 cards=[
 ("What are the two kinds of manipulation?","In a quantitative manipulation the conditions differ in the amount of something. In a qualitative manipulation they differ in the type of something.","quantitative comes from quantity (how much), qualitative from quality (what kind). A condition is one version of the independent variable.","how do you tell them apart in a real study?"),
 ("How do you recognise them?","Ask how the conditions differ from each other: more or less of the same thing is quantitative, different kinds of thing is qualitative.","alcohol dose and group size are amounts. Kinds of therapy, kinds of emotion and ink colours are types. The colour study was qualitative.","what sort of things can be manipulated?"),
 ("What can a researcher manipulate?","A wide range: the physical environment, the social environment, an intervention, the task, the strategy people are told to use, or a characteristic of the organism itself.","in each of these the researcher creates the difference. Several can be varied by amount or by type, for example the amount or the type of therapy."," "),
 ],
 recap=("You can now classify any manipulation as quantitative or qualitative.",
 [("Quantitative?","The conditions differ in amount: dose, group size, hours."),("Qualitative?","The conditions differ in type: kinds of therapy, emotions, colours."),("What can be manipulated?","Physical or social environment, intervention, task, strategy, organism characteristics.")],
 "an unfamiliar study, and you say whether its independent variable is quantitative or qualitative. Look at how the conditions differ, not at how many there are or at what is measured."))
S['r-manip-3']=dict(
 q="How many conditions should an experiment have?",
 road=["What single-factor and multilevel mean","What decides the number of levels","Why researchers often start small"],
 cards=[
 ("What do \"single-factor\" and \"multilevel\" count?","Single-factor counts the independent variables: one. Multilevel counts its conditions: more than two.","a level is the same as a condition. The minimum is two levels. The colour study is single-factor with three levels, so it is multilevel.","who or what decides how many levels there are?"),
 ("What decides the number of levels?","Three things: the question you ask, your personal preferences, and the resources you have.","sleep deprivation means being kept from sleeping. The question comes first. \"Does a night without sleep matter?\" needs two levels. \"How do different amounts of sleep loss matter?\" needs more.","why not always choose many levels?"),
 ("What holds researchers back from adding levels?","Resources: every extra level needs participants, money and lab time.","resources are what a study uses up. A first experiment on a topic often has two or three conditions, and later ones add more. That saving has a price, which the next step shows."," "),
 ],
 recap=("You can now describe a design by its number of factors and levels.",
 [("Single-factor?","One independent variable."),("Multilevel?","That variable has more than two levels."),("What decides the number?","The question, personal preferences, available resources.")],
 "a study description, and you name the design, for example single-factor with four levels. Do not mix up the number of factors with the number of levels."))
S['r-manip-4']=dict(
 q="What can you miss when an experiment has only two conditions?",
 road=["Linear and nonlinear relations","Asch's conformity experiments","The rule: three or more levels"],
 cards=[
 ("Why can two conditions mislead you?","With two data points a graph can only show a straight line, so you cannot know whether the real relation is straight or bends.","linear means a straight line: each step up changes the outcome by about the same amount. Nonlinear means the line bends, flattens or turns. An artifact is a result produced by the method and not by reality.","a famous study shows the problem."),
 ("What did Asch find about group size and conformity?","Conformity rose as the group grew from about one to four other members, and after that more members added little.","conformity is going along with a group even when it is wrong. Confederates are people who secretly work with the researcher. With only a small and a large group, Asch's result would have looked like a steady rise.","what rule follows?"),
 ("How many levels do you need to see the shape of a relation?","Three or more, and where you place them matters.","two levels cannot tell a straight relation from a bent one. More levels show the shape, but only where you have put a level."," "),
 ],
 recap=("You can now explain why a quantitative manipulation often needs more than two levels.",
 [("Linear or nonlinear?","Straight line, or a line that bends, flattens or turns."),("The problem with two levels?","Two points always give a straight line."),("Asch?","Conformity rose from about one to four other members, then levelled off."),("The rule?","Three or more levels to examine a nonlinear relation.")],
 "a two-condition study concludes that a relation is linear, and you say why that does not follow. Or you read a line graph and say where the relation changes."))
S['r-manip-5']=dict(
 q="What can extra levels reveal that two levels would hide?",
 road=["What Roehrs and colleagues did","What Figure 8.3 shows, and how real performance differed","The conclusion"],
 cards=[
 ("What did the alcohol study manipulate and measure?","Alcohol dose at four levels. They measured how impaired people thought they were, and also their sleepiness and their actual performance.","it is a quantitative manipulation in a multilevel design, with more than one dependent variable. A dose is an amount of a substance. Impairment means being made worse; self-rated means judged by the person themselves. Breath alcohol concentration is what a police breath test measures.","what did the self-ratings look like?"),
 ("What does Figure 8.3 show, and how did real performance differ?","People only felt impaired at the highest dose: a nonlinear pattern. Their actual performance fell steadily with every dose: a linear pattern.","the figure shows what people believed, not what they did. The finding is the gap between the two.","what did the researchers conclude?"),
 ("What is the conclusion, and why did it need four levels?","People failed to recognise that alcohol was impairing them until they had drunk enough to be legally drunk in most places. Two levels would have hidden this.","with only \"none\" and \"high\", the self-ratings would have looked like a straight decline, the same as real performance."," "),
 ],
 recap=("You can now read Figure 8.3 and say what the alcohol study showed.",
 [("The design?","Four alcohol doses; self-rated impairment, sleepiness and actual performance measured."),("Self-ratings?","Near zero up to the moderate dose, impaired only at the highest: nonlinear."),("Actual performance?","Decreased in a linear fashion with dose."),("Conclusion?","People do not notice the impairment until they are, on average, legally drunk.")],
 "a graph like Figure 8.3, and you say whether the relation is linear and what was measured on the vertical axis. A common wrong option says the figure shows actual performance."))
S['r-manip-6']=dict(
 q="When a group scores a certain number, how do you know whether that is high or low?",
 road=['Experimental and control conditions', 'Three situations: absence, a baseline level, or no control at all', 'What decides whether you need a control group'],
 cards=[
 ("What are an experimental condition and a control condition?","The experimental condition gets the treatment or an active level. The control condition does not get it, or gets a baseline level.","a treatment is whatever the researcher gives or does. A baseline is a normal starting level. Control here means the standard of comparison.","what does that look like in practice?"),
 ("What forms can the comparison take?","Presence against absence, an active level against a normal level, or only experimental conditions compared with each other.","control does not have to mean \"nothing\". For temperature there is no \"nothing\", so a comfortable temperature is the baseline. And some experiments have no control condition at all.","so when do you need one?"),
 ("When does an experiment need a control group?","It depends on the question: you add a control condition when the question asks for a comparison with no treatment or with a baseline.","a missing control group does not make a study a non-experiment. Manipulation and control do that work."," "),
 ],
 recap=("You can now say what each condition in a study is compared with.",
 [("Experimental condition?","Receives the treatment or an active level of the independent variable."),("Control condition?","No treatment, or a baseline level."),("Three situations?","Noise against no noise (absence). 100 °F against a comfortable 72 °F (a baseline, because \"no temperature\" does not exist). Six emotions compared only with each other (no control condition)."),("Is a control group required?","Only if the question asks for it.")],
 "a study where \"absence\" is impossible, and you pick the control condition. Or the options claim that a study without a control group is not an experiment."))
