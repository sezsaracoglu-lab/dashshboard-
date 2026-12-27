# Theme 6 · the readings' own tables and figures, redrawn in our words, in the teaching cards and recap cards
exec(open('figkit.py',encoding='utf-8').read())
H=lambda t:_cell(t,'#faf7f1','#34466b',True)
def _tab(key,title,cols,head,rows,cap,minw=520,first_bold=True):
    c=[H(h) for h in head]
    for r in rows: c+=[(H(x) if (i==0 and first_bold) else _cell(x,'#fff','#2b2f3a',False,'left' if i==0 else 'center')) for i,x in enumerate(r)]
    return _wrap(key,title,_grid(cols,c,minw),cap)
SV=lambda w,h,mw=640,mn=0:'<svg viewBox="0 0 %d %d" style="width:100%%;max-width:%dpx;%sdisplay:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'%(w,h,mw,('min-width:%dpx;'%mn) if mn else '')
TX=lambda x,y,t,sz=12,c='#2b2f3a',w=400,a='middle':'<text x="%s" y="%s" text-anchor="%s" font-size="%s" font-weight="%d" fill="%s">%s</text>'%(x,y,a,sz,w,c,t)
def BOX(x,y,w,h,lines,c='#34466b',bg='#e3ecf7',sz=12):
    s='<rect x="%d" y="%d" width="%d" height="%d" rx="10" fill="%s" stroke="%s" stroke-width="1.5"/>'%(x,y,w,h,bg,c)
    for i,l in enumerate(lines): s+=TX(x+w/2,y+h/2+4-8*(len(lines)-1)+16*i,l,sz,c,700)
    return s
AR=lambda x1,y1,x2,y2,c='#34466b',d='':'<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="2"%s/><circle cx="%s" cy="%s" r="4" fill="%s"/>'%(x1,y1,x2,y2,c,' stroke-dasharray="5 4"' if d else '',x2,y2,c)
FIGS_P={}

# ================= Reading 1 · McMillan (2017), pp. 1–14
FIGS['cT1']=_tab('cT1','📐 Two dimensions of transfer (our summary)','150px 1fr 1fr',['','Positive (helps)','Negative (hinders)'],[
 ['Near (similar context)','A mechanic fixes an engine like older designs of the same model','A habit from a similar task causes an error in the new one (our example)'],
 ['Far (remote context)','A chess player uses "control the centre" in investing','A principle from one field misleads in a very different field (our example)']],
 'Hajian (2019, p. 103) defines both dimensions; the examples in the positive column are hers, the negative ones are ours. Near and far are intuitive: there is no measure of distance.',520)
FIGS['cT2']=_tab('cT2','📐 Low road and high road transfer (Perkins &amp; Salomon)','150px 1fr 1fr',['','Low road','High road'],[
 ['How it works','Automatic, reflexive; tasks share many features','Mindful abstraction of principles; deliberate search for connections'],
 ['Built by','Countless hours of practice','Time for exploration, discovery and questions'],
 ['Hajian\'s example','Driving a truck after a sedan','C++ course to a game project; Newton\'s laws to a model aircraft'],
 ['Teaching strategy','Hugging: sample exam questions, mock interviews','Bridging: build an exam strategy from past experiences']],
 'Our summary of Hajian (2019, p. 96), after Perkins and Salomon (1989, 1992).',520)
FIGS['cT3']=_tab('cT3','📐 Four theories of how transfer happens (our overview)','160px 1fr 1fr',['Theory','Transfer happens when…','Key names'],[
 ['Identical elements','learning and use share many elements','Thorndike &amp; Woodworth (1901)'],
 ['Low and high road','practice makes it automatic, or the learner abstracts the principle','Perkins &amp; Salomon (1989)'],
 ['Analogy and abstraction','the learner sees the shared structure of cases','Gentner; Gick &amp; Holyoak'],
 ['Situated learning','the learner takes part in authentic practice in a community','Lave (1988); Lave &amp; Wenger (1991)']],
 'Our overview of the theories in Hajian (2019, pp. 95–98), in the order she presents them, from traditional cognitive to contemporary situated views.',520)
FIGS['cT4']=_tab('cT4','📐 Four teaching models that support transfer (our overview)','160px 1fr 1fr',['Model','Core idea','Evidence or example in the reading'],[
 ['Problem-based learning','Ill-structured problems; constructive, self-directed, collaborative, contextual','Physics, mathematics, medical education'],
 ['Communities of practice','Shared interests and collaboration, led by a facilitator','Teacher as leader; group work in Google Docs'],
 ['Cognitive apprenticeship','Modelling, coaching, fading of an expert','Wedelin &amp; Adawi (2014); Chiu, Chou &amp; Liu (2002)'],
 ['Games and simulations','Practice with real-time feedback in a model world','Spore; SimCity (Kim &amp; Shin, 2015)']],
 'Our overview of Hajian (2019, pp. 99–102).',520)

# ================= Reading 2 · Yamnill & McLean (2001)
def _holton():
    s=SV(600,250,600,520)
    s+=BOX(20,100,120,50,['Learning'],'#34466b','#e3ecf7',13)
    for i,(t,c,bg) in enumerate([('Motivation to transfer','#a8854a','#f6eedd'),('Transfer design','#6d5a9e','#efeaf7'),('Transfer climate','#2f8a57','#e2f1e6')]):
        s+=BOX(190,20+i*80,170,46,[t],c,bg,12)+AR(140,125,186,43+i*80,c)+AR(360,43+i*80,416,125,c)
    s+=BOX(420,100,160,50,['Individual','performance'],'#34466b','#e3ecf7',13)
    s+=BOX(420,190,160,46,['Organisational results'],'#2f8a57','#e2f1e6',12)+AR(500,150,500,186,'#2f8a57')
    return s+'</svg>'
FIGS['cY1']=_wrap('cY1','📐 Holton\'s factors affecting transfer of training (Figure 1, redrawn)',_holton(),'Redrawn in our words from Yamnill &amp; McLean (2001, Figure 1, p. 196; adapted from Holton, 1996). Learning becomes individual performance only when the three factors are at the right level; individual performance leads to organisational results.')
FIGS['cY2']=_tab('cY2','📐 Holding\'s four cases of identical elements (our summary)','170px 1fr 1fr',['Case','Stimuli and responses','Expected transfer'],[
 ['1 · Identical task','Same stimuli, same responses','High positive transfer: practising the final task'],
 ['2 · Completely different','Different stimuli, different responses','No transfer: practice unrelated to the job'],
 ['3 · Common in training','Somewhat different stimuli, same responses','The learner can generalise'],
 ['4 · Same stimuli, new response','Same stimuli, different responses','Negative transfer']],
 'Holding (1965), as summarised by Yamnill &amp; McLean (2001, p. 201).',520)
FIGS['cY3']=_tab('cY3','📐 Designing for near or far transfer (our overview)','150px 1fr 1fr',['','Near transfer','Far transfer'],[
 ['Theory','Identical elements','Principles theory'],
 ['Design','Reflect the workplace; be specific about where and how; overlearning; emphasise the procedure; restrict application to what was trained','Teach underlying principles, concepts and assumptions; practise in varied, novel contexts; apply to situations of one\'s choosing during and after training'],
 ['Suits','Short-term, technical skills for the current job','Management development, creative problem solving, future positions']],
 'From Yamnill &amp; McLean (2001, pp. 201–202): near transfer recommendations from research reviewed by Clark &amp; Voogel (1985); the far transfer factors "may hypothetically influence" far transfer.',520)
FIGS['cY4']=_tab('cY4','📐 Rouiller and Goldstein\'s transfer climate (Exhibit 1, in our words)','160px 1fr',['Cue','Example from Exhibit 1'],[
 ['Goal cue','Existing managers set goals that encourage new managers to apply their training'],
 ['Social cue (reverse-scored item)','New managers who use their training supervise differently from existing managers'],
 ['Task cue','Equipment is available that allows new managers to use their skills'],
 ['Self-control cue','"I was allowed to practise handling real and job-relevant problems"'],
 ['Positive feedback','Successful use of training earns a salary increase'],
 ['Negative feedback','Area managers learn which new managers are not following operating procedures'],
 ['Punishment (reverse-scored)','Experienced workers ridicule techniques learned in training'],
 ['No feedback (reverse-scored)','Existing managers are too busy to notice whether trainees use the training']],
 'Rouiller &amp; Goldstein (1993, p. 383), as given in Yamnill &amp; McLean (2001, Exhibit 1, p. 204). The first four are situation cues, the last four consequence cues.',480)

# ================= Reading 3 · Cheung & Kulasegaram (2022)
FIGS['cK1']=_tab('cK1','📐 Five perspectives on transfer (Table 1, condensed in our words)','150px 1fr 1fr 1fr',['Perspective','Transfer is…','Key theorists','Interventions'],[
 ['Behaviourist','Replicating learned behaviour; near transfer only; similar elements','Thorndike &amp; Woodworth','High-fidelity simulation; repeated realistic practice'],
 ['Cognitivist','Successful retrieval of memory; processing matched between learning and use','Morris &amp; Franks; Tulving; Craik &amp; Lockhart; Baddeley','Cues to use prior examples; worked problems'],
 ['Cognitive-constructivist','Retrieving deep structure despite surface features; far transfer very difficult','Holyoak; Gentner; Ross; Duncker; Salomon &amp; Perkins','Analogies; multiple examples; abstracting deep structure'],
 ['Constructivist','Meaningful links with past experience; preparation for future learning','Bransford &amp; Schwartz','Guided discovery; comparing and contrasting cases'],
 ['Interactionist and situativist','Relationships between person and context; far transfer rare','Gibson; Greeno; Hutchins; Lave; Wenger; Lobato','Apprenticeship; workplace-based learning']],
 'Condensed from Cheung &amp; Kulasegaram (2022, Table 1, pp. 1298–1301). The authors see the perspectives as a continuum, not opposing poles (p. 1297).',640)
FIGS['cK2']=_tab('cK2','📐 Two ways to test transfer (our summary)','150px 1fr 1fr',['','Transfer as applying','Transfer as PFL'],[
 ['Slogan','"See the old in the new"','"See the new in the old"'],
 ['Test','Apply learned content in a new context despite surface differences','Use prior knowledge to learn new knowledge'],
 ['Heart example','Identify the murmurs from a digital file on a real patient','Diagnose murmurs after learning the pathophysiology and anatomy of heart defects'],
 ['Learner must','Overcome the context-specificity of learning','Shift out of old routines and adapt knowledge']],
 'From Cheung &amp; Kulasegaram (2022, pp. 1297, 1302). Whether these are two forms of transfer with different mechanisms is still debated.',520)
def _dyn():
    s=SV(600,120,600,480)
    for i,(t,c,bg) in enumerate([('Test','#34466b','#e3ecf7'),('Learning intervention','#a8854a','#f6eedd'),('Re-test','#2f8a57','#e2f1e6')]):
        s+=BOX(20+i*200,30,160,52,[t],c,bg,13)
        if i<2: s+=AR(180+i*200,56,216+i*200,56,'#6b7280')
    return s+TX(300,110,'matched to the results of the first test',11,'#6b7280')+'</svg>'
FIGS['cK3']=_wrap('cK3','📐 Dynamic assessment (our diagram)',_dyn(),'From Cheung &amp; Kulasegaram (2022, p. 1308; Daneshfar &amp; Moharami, 2018): the re-test shows how well learners make use of new learning.')
