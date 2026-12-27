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
