# How-to-play guides, matched to each game's own instructions
G={
('r1',2,0):['Read the student\'s sentence on the card.','<b>Tap the tile</b> with the question that sentence answers.','The tile shows the theory and its key ideas. Do all six students.'],
('r1',3,0):['Seven moments with Maya come one at a time.','<b>Decide first</b>: which thought is self-efficacy, and which source each event feeds; tap your answer.','The tank and the source cards fill in; two studies close the scene.'],
('r1',3,1):['Eight thoughts and studies about Leo come one at a time.','<b>Decide first</b>: which kind of value a thought shows, or what a dial predicts.','Watch the two dials and the result bar react, and meet the twist: do they add up or multiply?'],
('r1',4,0):['Noah has four moments in his chemistry years.','For each, <b>tap the stone</b> on the path he stands on; the stone shows its name.','Then predict the results of two studies.'],
('r1',4,1):['Five students do the same homework for different reasons.','<b>Tap the place on the line</b>, from controlled to autonomous, where each reason belongs; it shows its name.','Then predict three findings.'],
('r1',5,0):['Four students each state an aim: <b>tap the cell</b> of the grid where it belongs.','The grid turns into the meta-analysis chart: <b>predict each bar</b> (above or below the line) before it appears.'],
('r1',5,1):['Eight short steps take Emma\'s explanation of her failed test apart.','At each step <b>decide first</b>; a part of the picture switches on: a dimension, its consequence, or a finding.'],
('r1',6,0):['Four cases beyond the six theories.','<b>Predict</b> the priming experiment, find the root belief, and place two theories.','The bars and the plant show what the chapter reports.'],
('r1',6,1):['Five studies, three lenses (variable, person, context).','<b>Predict what each study found</b>; it is then pinned to the lens it used.'],
('r1',6,2):['Seven claims come by, one at a time.','<b>Decide</b>: shown by research, or still open or debated? The claim drops into that basket.','Last, predict which of two measures of motivation worked better.'],
('r2',3,0):['Six students explain why they read, or do not read, the book for class.','<b>Tap the column</b> of Figure 1 where each reason belongs; it shows its name, attributes and locus of causality.','Then answer three questions about the finished figure.'],
('r2',4,0):['Five studies, each testing a link in the chain need support → autonomous motivation → outcomes.','<b>Predict the result first</b>; the study is then pinned under the link it tests.'],
('r2',5,0):['Ms Rossi makes four moves: <b>tap the field</b> each belongs to (autonomy support, structure, control or chaos).','Then predict four findings.'],
('r2',6,0):['Five cases: a debate about culture, and what autonomy support does for students who differ.','<b>Predict each one</b>; the countries and the two cards fill in.'],
('r2',7,0):['Six cases: first two ways of giving feedback, then three common school tools.','For each, <b>decide</b> inform or control, or predict the study; the tool shows the article\'s verdict.'],
('r2',8,0):['Five studies run from the superintendent down to the student.','<b>Predict each one</b>; the staircase lights up level by level.'],
('r3',2,0):['Five teacher practices come one at a time.','<b>Tap the feeling</b> in the student that each practice mainly supports.','Then answer one question about the last column of the tables.'],
('r3',3,0):['Six classroom cases come one at a time.','<b>Decide or predict first</b>; each answer lights up one of the five practices of Table 1.'],
('r3',4,0):['Six cases: when does choice help, when does it backfire, and what else supports autonomy?','<b>Predict each one</b>; the matching practice of Table 2 lights up.'],
('r3',5,0):['Six cases: which reasons work, for whom, and what makes content come alive?','<b>Predict each one</b>; the matching practice of Table 3 lights up.'],
('r3',6,0):['Six cases: mindset lessons, praise, explanations for failure, and grading.','<b>Predict each one</b>, and watch the hedges in the feedback; the Table 4 practice lights up.'],
('r3',7,0):['Six cases: a myth to check, and four ways to build belonging.','<b>Predict each one</b>; the matching practice of Table 5 lights up.'],
('r3',8,0):['Six cases from the conclusion: the same practice, different students.','<b>Decide what the chapter would say</b>; the three theme cards and the evidence bar fill in.'],
}
for k,v in G.items():
    if k in C: C[k]['guide']=v
