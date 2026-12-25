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
def _f11():
    s=SV(640,330,640)+'<circle cx="320" cy="165" r="62" fill="#34466b"/>'+TX(320,160,'CLASSROOM',13,'#fff',700)+TX(320,178,'ASSESSMENT',13,'#fff',700)
    import math
    F=[['21st-century knowledge,','skills and dispositions'],['Technology'],['Cognitive and sociocultural','learning and motivation'],['Standards-based','education'],['High-stakes','testing'],['Data literacy']]
    for i,f in enumerate(F):
        a=math.radians(-90+i*60);cx=320+215*math.cos(a);cy=165+125*math.sin(a);w=190 if len(f[0])>14 else 140
        s='%s<line x1="320" y1="165" x2="%.0f" y2="%.0f" stroke="#c9a96e" stroke-width="2"/>'%(s,cx,cy) if False else s
        s+='<line x1="%.0f" y1="%.0f" x2="%.0f" y2="%.0f" stroke="#c9a96e" stroke-width="2"/>'%(320+66*math.cos(a),165+66*math.sin(a),cx-(w/2.3)*math.cos(a),cy-26*math.sin(a))
        s+=BOX(int(cx-w/2),int(cy-24),w,48,f,'#a8854a','#f6eedd',11.5)
    return s+'</svg>'
FIGS['cF1']=_wrap('cF1','📐 Figure 1.1 · Factors influencing classroom assessment',_f11(),'Redrawn from McMillan (2017, Figure 1.1, p. 5). The six factors around the circle all shape how teachers assess; alignment means assessment fits them.')
FIGS['cT1']=_tab('cT1','📐 Table 1.1 · Learning principles and what they mean for assessment','150px 1fr 1.25fr',['Principle','What it says','Implications for assessment'],[
 ['Cognitive theory','Knowledge is constructed; learning creates personal meaning linking new information to prior knowledge.','Multiple modes of assessment; assess current knowledge to target teaching; require application; individualise feedback.'],
 ['Differentiation','Students differ in learning styles, language, memory, aptitudes, attention and developmental pace.','Choice in how to show mastery; enough time; revision and retesting; multiple modes.'],
 ['Goal setting','Students do best when they know the goal, see exemplars and know how they compare with standards of mastery.','Make standards explicit before teaching; show examples at different levels; feedback linking performance to standards; assess during instruction; self-assessment.'],
 ['Self-regulation','Students need to know when to use and adapt knowledge, and to monitor and manage their own learning.','Real-life performance tasks; self-assessment; assess during instruction; limit objectively scored assessments; progress-monitoring feedback.'],
 ['Self-efficacy','Motivation and effort shape perceptions of capability to succeed.','Real-life tasks; assess during instruction; individual feedback linking effort and performance; internal attributions, especially effort.']],
 'Shortened and redrawn in our words from McMillan (2017, Table 1.1, p. 8).',minw=600)
FIGS['cT2']=_tab('cT2','📐 Doyle\'s (1986) five features of classrooms','170px 1fr',['Feature','What it means for a teacher\'s decisions'],[
 ['Multidimensionality','Many tasks and students compete for limited resources; waiting for one student can hurt another\'s motivation.'],
 ['Simultaneity','Many things happen at once; teachers monitor several activities at the same time.'],
 ['Immediacy','The pace is fast, so there is little time to reflect.'],
 ['Unpredictability','Events take unexpected turns; distractions are frequent.'],
 ['History','After a few weeks, routines and norms for behaviour are set; which expectations for assessment does the teacher communicate?']],
 'As listed by McMillan (2017, pp. 13–14), in our words.',minw=480)
FIGS['cT0']=_tab('cT0','📐 The opening case: Abby versus John (our summary)','150px 1fr 1fr',['','Abby','John'],[
 ['Assessment','Choose 8 of 10 pizza problems, create 2 of their own; rubric that also rewards effort','Computerised 30-item test: multiple choice, fill-in, technology-enhanced'],
 ['Main argument','Shows strengths and errors, fits her teaching, keeps students motivated','Reliable and standardised, fast computer data analysis for immediate remediation, practice for the state test'],
 ['Hidden view','Assessment to help learning and motivation','Reliable, standardised data on mastery, used for quick remediation and test practice']],
 'Our summary of the case on pp. 2–3.',minw=520)
def _bda():
    s=SV(640,140,640)
    for i,(t,a,b,c,bg) in enumerate([('Before instruction','goals, activities,','materials','#34466b','#e3ecf7'),('During instruction','pace, attention,','adjust the plan','#a8854a','#f6eedd'),('After instruction','evaluate learning,','activities, yourself; grade','#2f8a57','#e2f1e6')]):
        x=10+i*212;s+=BOX(x,20,196,100,[t,a,b],c,bg,12)
        if i<2: s+=AR(x+198,70,x+210,70)
    return s+'</svg>'
FIGS['cF2']=_wrap('cF2','📐 When teachers make assessment-based decisions',_bda(),'From McMillan (2017, p. 14), drawn by us. Only the start of this section is in the required pages.')
