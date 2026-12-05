# Section 5 · Examining the results: card data in the approved format (see v2_s1.py).
S={}
S['r-results-2']=dict(
 q="How do researchers decide that a difference between conditions is more than luck?",
 road=["The idea: compare your difference with what chance produces","What the lab shows","The 5% tradition, and what significance does not mean"],
 cards=[
 ("What is the idea behind a statistical test?","You compare the difference you found with the differences that chance alone tends to produce.","probability is how likely something is. Chance means the accidental differences that always appear when you measure people. If chance rarely produces a difference as large as yours, chance is a poor explanation.","how large are chance differences?"),
 ("How big a difference can chance produce by itself?","Small differences appear all the time, large ones rarely, even when the true difference is zero.","the test asks how often chance alone would give a difference at least as large as the one found.","where is the line drawn?"),
 ("When is a finding called statistically significant?","By tradition, when there is less than a 5% probability that chance alone could be responsible for the result.","significant means unlikely to be due simply to chance. It does not mean certain, large or important."," "),
 ],
 recap=("You can now explain what statistical significance means.",
 [("The idea?","Compare the difference you found with the differences chance alone usually produces."),("The tradition?","Less than 5% probability that chance alone is responsible."),("What it does not say?","That the effect is big, proven or important.")],
 "a statement about a significant result, and you pick the correct reading. Wrong options turn significant into large, certain or important."))
S['r-results-3']=dict(
 q="Which test fits which experiment, and in what order are the tests used?",
 road=["The two common tests: t test and ANOVA","One step with two conditions, several with three or more","From a general question to specific ones"],
 cards=[
 ("What do the t test and the ANOVA each do?","A t test asks whether the difference between two means is significant. An ANOVA asks whether the overall pattern of differences among the means is significant.","ANOVA is short for analysis of variance. Both are used when the dependent variable is measured in real numbers with equal steps, called an interval or ratio scale.","how are they used?"),
 ("What changes when there are three or more conditions?","With two conditions there is one step. With three or more, an ANOVA on the overall pattern usually comes first, and tests of specific pairs follow only if it is significant.","those follow-up tests are called post-hoc tests, from the Latin for \"after this\". If the ANOVA is not significant, the analysis typically stops.","what is the logic of that order?"),
 ("Why first a general test and then specific ones?","The ANOVA says whether the conditions differ at all. The post-hoc tests say which conditions differ from which.","this is a common approach, not the only one. A significant ANOVA by itself does not tell you where the difference is."," "),
 ],
 recap=("You can now choose the test and the order of analysis for a single-factor experiment.",
 [("t test?","Difference between two means."),("ANOVA?","Overall pattern among the means."),("Two conditions?","One step, either test."),("Three or more?","ANOVA first; post-hoc comparisons if it is significant.")],
 "a design with a given number of conditions, and you pick the first analysis. Or the options say a significant ANOVA shows that all conditions differ from each other."))
S['r-results-4']=dict(
 q="What does the full analysis look like for one experiment?",
 road=["The phone example and its descriptive step","The inferential step: ANOVA, then three possible pairs","What bars can and cannot tell you"],
 cards=[
 ("What is the example, and what is the descriptive step?","A driving task under three phone conditions, with lane errors as the measure. The descriptive step is the mean number of lane errors per condition.","the results are hypothetical: made up to show the procedure. A driving simulator imitates driving a car.","then the inferential step."),
 ("What does the inferential step look like here?","Three conditions, so an ANOVA first. If it is significant, a post-hoc comparison for each of the three pairs.","a pair is two conditions compared with each other. Three conditions give three pairs.","what could those comparisons tell you?"),
 ("What could each follow-up comparison tell you, and what can the bars alone not tell you?","The first two comparisons ask whether phoning in either form goes with more lane errors than not phoning; the third asks whether hands-free differs from handheld. The bars only describe: a visible difference still needs a test.","the chapter gives no test results for this made-up example, so nothing can be concluded about which pairs really differ."," "),
 ],
 recap=("You can now walk through the analysis of a three-condition experiment.",
 [("The variables?","Phone condition (three levels); number of lane errors."),("Descriptive step?","Mean lane errors per condition (Figure 8.7)."),("Inferential step?","ANOVA, then up to three post-hoc comparisons."),("The caution?","A difference you see in bars still needs a test.")],
 "a bar chart with three conditions, and you say which analysis comes first and how many pairwise comparisons are possible. Or you judge a conclusion drawn from bars alone."))
