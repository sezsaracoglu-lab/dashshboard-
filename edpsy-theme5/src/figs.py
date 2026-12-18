# Theme 5 · the readings' own tables and figures, redrawn in our words, in the teaching cards and recap cards
exec(open('figkit.py',encoding='utf-8').read())
H=lambda t:_cell(t,'#faf7f1','#34466b',True)
def _tab(key,title,cols,head,rows,cap,minw=520,first_bold=True):
    c=[H(h) for h in head]
    for r in rows: c+=[(H(x) if (i==0 and first_bold) else _cell(x,'#fff','#2b2f3a',False,'left' if i==0 else 'center')) for i,x in enumerate(r)]
    return _wrap(key,title,_grid(cols,c,minw),cap)
SV=lambda w,h,mw=640,mn=0:'<svg viewBox="0 0 %d %d" style="width:100%%;max-width:%dpx;%sdisplay:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'%(w,h,mw,('min-width:%dpx;'%mn) if mn else '')
TX=lambda x,y,t,sz=12,c='#2b2f3a',w=400,a='middle':'<text x="%s" y="%s" text-anchor="%s" font-size="%s" font-weight="%d" fill="%s">%s</text>'%(x,y,a,sz,w,c,t)
DEF='<defs><marker id="ar5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#34466b"/></marker></defs>'
AR=lambda x1,y1,x2,y2,c='#34466b',d='':'<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="2"%s marker-end="url(#ar5)"/>'%(x1,y1,x2,y2,c,' stroke-dasharray="5 4"' if d else '')
def BOX(x,y,w,h,lines,c='#34466b',bg='#e3ecf7',sz=12):
    s='<rect x="%d" y="%d" width="%d" height="%d" rx="10" fill="%s" stroke="%s" stroke-width="1.5"/>'%(x,y,w,h,bg,c)
    for i,l in enumerate(lines): s+=TX(x+w/2,y+h/2+4-8*(len(lines)-1)+16*i,l,sz,c,700)
    return s

# ================= Reading 1 · van Zeijts et al. (2024)
def _scale(left,right):
    s=SV(560,170,560)
    s+=BOX(6,8,196,64,left,'#2f8a57','#e2f1e6',14)+BOX(358,8,196,64,right,'#c0392b','#fbecea',14)
    s+='<line x1="40" y1="104" x2="520" y2="104" stroke="#c9cfd9" stroke-width="6" stroke-linecap="round"/>'
    for k in range(9):
        x=40+k*60;s+='<circle cx="%d" cy="104" r="5" fill="#34466b"/>'%x+TX(x,134,str(k+1),15,'#2b2f3a',700)
    s+='<circle cx="40" cy="104" r="10" fill="#c0392b"/>'+TX(280,162,'a movable pointer: the child slides it instead of saying a number',14,'#6b7280')
    return s+'</svg>'
FIGS['zF1']=_wrap('zF1','📐 Figure 1 · The 9-point mental effort scale (Experiments 1 and 2)',
 _scale(['relaxed, smiling','girl: very little'],['very concentrated','girl: very much']),
 'Redrawn from Figure 1 (p. 2209); our boxes replace the anime drawings. The question was "How much effort did you invest in understanding the narrative?", from 1 (very little) to 9 (very much), based on Paas (1992).')
FIGS['zF2']=_wrap('zF2','📐 Figure 2 · The same scale with bears (Experiment 3)',
 _scale(['calm bear:','very little'],['effortful bear:','very much']),
 'Redrawn from Figure 2 (p. 2216); our boxes replace the bear pictures. The authors swapped the anime girls for pictures from The Bear Cards, which help children recognise and talk about feelings and effort.')
_H4=['','Reading · with questions','Reading · without','Listening · with questions','Listening · without']
FIGS['zT1']=_tab('zT1','📊 Table 1 (Experiment 1, N = 40) · Mean scores (SD) per condition','1.5fr 1fr 1fr 1fr 1fr',_H4,
 [['Factual (0–2)','1.85 (0.36)','1.95 (0.22)','1.68 (0.53)','1.74 (0.54)'],
  ['<b>Comprehension (0–4)</b>','<b>2.68</b> (0.81)','<b>2.80</b> (0.85)','<b>2.69</b> (0.79)','<b>2.54</b> (0.94)'],
  ['Cognitive load (1–9)','2.18 (1.17)','1.98 (1.31)','2.53 (1.72)','1.80 (1.22)']],
 'Redrawn from Table 1 (p. 2210). Comprehension = the four inference questions after the story. The four comprehension means are close together: no effect of modality, of questions, or of their interaction. Only the inference questions went into the analyses; factual scores are reported for information.',560)
FIGS['zT2']=_tab('zT2','📊 Table 2 (Experiment 2, N = 18, younger readers) · Mean scores (SD) per condition','1.5fr 1fr 1fr 1fr 1fr',_H4,
 [['Factual (0–2)','1.50 (0.51)','1.72 (0.46)','1.56 (0.62)','1.31 (0.75)'],
  ['<b>Comprehension (0–4)</b>','<b>1.92</b> (1.09)','<b>2.11</b> (0.76)','<b>2.25</b> (0.86)','<b>1.86</b> (0.90)'],
  ['<b>Cognitive load (1–9)</b>','<b>3.91</b> (2.58)','<b>3.27</b> (2.53)','2.55 (1.41)','2.23 (1.69)']],
 'Redrawn from Table 2 (p. 2213). Comprehension: no significant differences. Cognitive load: higher when reading than when listening, and higher with questions than without (N = 18 for comprehension; the cognitive-load analyses used the full group of 22).',560)
FIGS['zT3']=_tab('zT3','📊 Table 3 (Experiment 3) · Were the two groups comparable? Mean (SD)','1.6fr 1fr 1fr',
 ['Skill','Questioning group (N = 30)','No-questioning group (N = 28)'],
 [['Decoding skill (0–7)','2.98 (1.08)','3.39 (1.26)'],['Reading comprehension skill (1–5)','3.59 (1.58)','3.64 (1.41)']],
 'Redrawn from Table 3 (p. 2217). None of the differences was significant (all p &gt; .05), so randomization worked. Reading comprehension skill was still added as a covariate, because it correlated with recall.',420)
FIGS['zT4']=_tab('zT4','📊 Table 4 (Experiment 3) · Mean recall (SD) and cognitive load per condition','1.5fr 1fr 1fr 1fr 1fr',_H4,
 [['<b>Total recall</b>','<b>0.30</b> (0.13)','<b>0.36</b> (0.15)','<b>0.29</b> (0.11)','<b>0.38</b> (0.14)'],
  ['Question-related recall','0.36 (0.15)','0.39 (0.17)','0.38 (0.12)','0.43 (0.15)'],
  ['Cognitive load (1–9)','2.57 (1.10)','2.14 (1.22)','2.10 (1.09)','2.00 (1.43)']],
 'Redrawn from Table 4 (p. 2218). Recall = proportion of the story\'s idea units the child retold. In both modalities, children who got questions recalled less of the story overall (total recall) than children who did not; for question-related recall, questions made no difference, but children recalled more after listening than after reading.',560)

# ================= Reading 2 · Kendeou et al. (2020)
def _ilc():
    s=SV(640,300,640,520)+DEF
    s+='<rect x="96" y="8" width="404" height="284" rx="12" fill="#faf7f1" stroke="#a8854a" stroke-dasharray="6 5"/>'+TX(298,26,'medium (text, static visual, dynamic visual)',11.5,'#a8854a',700)
    s+=BOX(6,128,92,44,['Questioning'],'#34466b','#e3ecf7')
    s+=BOX(128,82,118,40,['Information A'],'#6d5a9e','#efeaf7',11.5)+BOX(128,178,118,40,['Information B'],'#6d5a9e','#efeaf7',11.5)
    s+=TX(187,54,'activation',11.5,'#2b2f3a',700)+TX(187,258,'activation',11.5,'#2b2f3a',700)
    s+=AR(80,128,180,60)+AR(80,172,180,248)+AR(187,62,187,82)+AR(187,240,187,218)
    s+=TX(290,154,'integration',11.5,'#2b2f3a',700)+AR(246,102,330,140)+AR(246,198,330,158)
    s+=TX(290,62,'scaffolding',11,'#a8854a',700)+TX(290,252,'scaffolding',11,'#a8854a',700)+AR(290,70,290,138,'#a8854a',1)+AR(290,240,290,164,'#a8854a',1)
    s+=BOX(336,128,100,44,['Inference'],'#34466b','#e3ecf7')
    s+=TX(400,60,'feedback',11,'#c0392b',700)+TX(462,104,'incorrect',10.5,'#c0392b')+AR(400,128,400,70,'#c0392b')+AR(390,52,306,52,'#c0392b')
    s+=TX(400,250,'feedback',11,'#2f8a57',700)+TX(456,208,'correct',10.5,'#2f8a57')+AR(400,172,400,236,'#2f8a57')
    s+=BOX(516,128,118,44,['Comprehension'],'#2f8a57','#e2f1e6')+AR(436,150,514,150)
    return s+'</svg>'
FIGS['iF1']=_wrap('iF1','📐 Figure 1 · Inference processes in the iLC framework',_ilc(),
 'Redrawn from Figure 1 (p. 258). Read it left to right: a question activates two pieces of information (A and B); integrating them yields the inference, and a correct inference feeds comprehension. If the inference is wrong, feedback sends the child back, with scaffolding to help activate and integrate. The dashed frame: all of this can happen in text, a picture story or a film.')
def _f2():
    s=SV(560,200,560)
    s+=BOX(4,4,552,90,['Image 1 · in a dark mine','one character stuck under a fallen timber,','one poised to help, one shocked and worried'],'#34466b','#e3ecf7',14)
    s+=BOX(4,106,552,90,['Image 2 · outside, in daylight','one character, vividly happy','→ we infer: they probably all made it out'],'#2f8a57','#e2f1e6',14)
    return s+'</svg>'
FIGS['iF2']=_wrap('iF2','📐 Figure 2 · Two images from a picture story, described in words',_f2(),
 'Our description of Figure 2 (p. 263); we do not reproduce the cartoon. The point: one panel shows several characters and actions at once (a unit of meaning that text needs several sentences for), and the face in the second image conveys happiness and relief, an emotion inference that would be difficult to convey in text alone.')
FIGS['iT1']=_tab('iT1','📊 Table 1 · What a reader integrates for each inference type, per medium','1.25fr 1fr 1.15fr 1.25fr',
 ['Inference type','Text','Picture book (static)','Film (dynamic)'],
 [['<b>Anaphoric</b>: one person or object is the same as another','within and across sentences','across panels (image to image)','across shots (dialogue, sound, image)'],
  ['<b>Bridging</b>: link the current idea to an earlier one','across sentences','within a panel and across panels (text and image)','within a shot and across shots (dialogue, sound, image)'],
  ['<b>Elaborative</b>: link the current idea to background knowledge','a sentence with background knowledge','panels with background knowledge','a shot with background knowledge'],
  ['<b>Emotion</b>: a character\'s mental state','sentences or a sentence with background knowledge','a panel with background knowledge','a shot sequence (e.g., point of view) or a shot with background knowledge']],
 'Redrawn and shortened from Table 1 (p. 265). Read across a row: the same inference draws on different sources in each medium. The authors call these predictions tentative (p. 266): Table 1 is a set of hypotheses, not findings.',560)
def _f3():
    st=[('a','first question','#34466b','#e3ecf7'),('b','scaffold 1 · audio','#a8854a','#f6eedd'),('c','scaffold 1 · visual','#a8854a','#f6eedd'),('d','scaffold 2 · audio','#a8854a','#f6eedd'),
        ('e','scaffold 2 · visual','#a8854a','#f6eedd'),('f','scaffolds pulled together (audio)','#6d5a9e','#efeaf7'),('g','second question','#34466b','#e3ecf7'),('h','visual answer + audio feedback','#2f8a57','#e2f1e6')]
    s=SV(560,312,560)+DEF
    for i,(k,t,c,bg) in enumerate(st):
        col=i//4;row=i%4;x=4+col*290;y=6+row*74
        s+='<rect x="%d" y="%d" width="262" height="58" rx="10" fill="%s" stroke="%s" stroke-width="1.5"/>'%(x,y,bg,c)+TX(x+20,y+35,'('+k+')',14,c,700)+TX(x+144,y+35,t,13,'#2b2f3a',600)
        if row<3: s+=AR(x+131,y+58,x+131,y+72)
    s+=TX(130,303,'↓ continue at (e)',13,'#6b7280',700)+TX(412,296,'',13)
    return s+'</svg>'
FIGS['iF3']=_wrap('iF3','📐 Figure 3 · The question, scaffolding and feedback sequence in ELCII and TeLCI',_f3(),
 'Redrawn as a sequence from Figure 3 (p. 268), which shows eight app screens. The question is asked (a); two scaffolds follow, each first as audio and then as a picture (b–e); an audio step pulls the two scaffolds together (f); the question is asked a second time (g); and the answer is shown visually with audio feedback (h).')

# ================= Reading 3 · Knoop-van Campen et al. (2022)
FIGS['kT1']=_tab('kT1','📊 Table 1 · The six reading assignments','.7fr 1.9fr 1fr 1fr 1fr',
 ['Text','Title (translated)','Assignment','Answer is in','Strategy elicited'],
 [['1','Power of bamboo','Summary','whole text','<b>Intensive</b>'],['2','100% slave free chocolate','Summary','whole text','<b>Intensive</b>'],
  ['3','Trucks without driver','Open-ended','2nd paragraph','Selective'],['4','What can you do against climate change?','Open-ended','3rd paragraph','Selective'],
  ['5','Could it be a bit less?','Statement','2nd paragraph','Selective'],['6','Delft Hyperloop','Statement','3rd paragraph','Selective']],
 'Redrawn from Table 1 (p. 347), subheadings left out. Each text was about 350 words, at eighth-grade level. The task decides where the answer sits, and so which reading strategy is the efficient one.',560)
def _aoi():
    s=SV(420,230,420)
    s+='<rect x="4" y="4" width="412" height="222" rx="10" fill="#fff" stroke="#c9cfd9"/>'
    for x,y,w,h,l,c,bg in [(14,14,190,70,'AOI 1 · paragraph 1','#34466b','#e3ecf7'),(216,14,190,70,'AOI 4 · image','#a8854a','#f6eedd'),(14,94,190,122,'AOI 2 · paragraph 2','#34466b','#e3ecf7'),(216,94,190,122,'AOI 3 · paragraph 3','#34466b','#e3ecf7')]:
        s+='<rect x="%d" y="%d" width="%d" height="%d" rx="8" fill="%s" stroke="%s" stroke-width="1.5"/>'%(x,y,w,h,bg,c)+TX(x+w/2,y+h/2+4,l,12,c,700)
    return s+'</svg>'
FIGS['kF1']=_wrap('kF1','📐 Figure 1 · Areas of interest (AOIs) on the screen',_aoi(),
 'Redrawn from Figure 1 (p. 349). The eye tracker logged how long the eyes rested in each area. Only the three text AOIs count for the disparity score; the image (AOI 4) does not.')
def _f2k():
    import random;random.seed(4)
    s=SV(560,190,560)
    for bx,t,c,pts in [(10,'a · intensive: attention spread','#2f8a57',[(random.uniform(24,250),random.uniform(40,160)) for _ in range(46)]),
                       (290,'b · selective: attention on one part','#c0392b',[(random.uniform(304,530),random.uniform(92,128)) for _ in range(30)]+[(random.uniform(304,530),random.uniform(40,160)) for _ in range(6)])]:
        s+='<rect x="%d" y="30" width="260" height="140" rx="8" fill="#fff" stroke="#c9cfd9"/>'%bx+TX(bx+130,20,t,12,c,700)
        for yy in range(44,166,12): s+='<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#eee7da" stroke-width="5"/>'%(bx+12,yy,bx+248,yy)
        s+=''.join('<circle cx="%.0f" cy="%.0f" r="4" fill="%s" fill-opacity=".55"/>'%(x,y,c) for x,y in pts)
    return s+TX(280,186,'grey lines = lines of text; dots = fixations (our schematic)',10.5,'#6b7280')+'</svg>'
FIGS['kF2']=_wrap('kF2','📐 Figure 2 · What the two strategies look like in a gaze display',_f2k(),
 'Our schematic of Figure 2 (p. 351), which shows two example gaze displays. Intensive (disparity score 14 or below): fixations spread over the whole text. Selective (above 14): fixations bunched in one part of the text.')
def _f3k():
    g=[('Sum · D',9.76,7.82),('Sum · C',14.30,17.14),('Open · D',22.71,11.32),('Open · C',22.46,18.28),('Stat · D',18.08,14.55),('Stat · C',22.37,20.61)]
    W,Hh,x0,y0,ph=560,240,46,180,160;ym=25
    s=SV(W,Hh+20,W)
    for t in [0,5,10,15,20,25]:
        y=y0-ph*t/ym;s+='<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="#eee7da"/>'%(x0,y,W-8,y)+TX(x0-6,y+4,str(t),10.5,'#6b7280',400,'end')
    gw=(W-x0-12)/6
    for i,(lab,a,b) in enumerate(g):
        gx=x0+i*gw+gw/2-22
        for k,(v,c) in enumerate([(a,'#34466b'),(b,'#a8854a')]):
            h=ph*v/ym;s+='<rect x="%.1f" y="%.1f" width="20" height="%.1f" rx="3" fill="%s"/>'%(gx+k*22,y0-h,h,c)+TX('%.1f'%(gx+k*22+10),'%.1f'%(y0-h-4),'%g'%v,9.5)
        s+=TX('%.1f'%(x0+i*gw+gw/2),y0+16,lab,11,'#34466b',700)
    y14=y0-ph*14/ym
    s+='<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="6 4"/>'%(x0,y14,W-8,y14)
    s+='<text x="12" y="100" font-size="10.5" fill="#6b7280" transform="rotate(-90 12 100)" text-anchor="middle">disparity score (mean)</text>'
    s+='<rect x="%d" y="212" width="12" height="12" rx="2" fill="#34466b"/>'%x0+TX(x0+16,222,'text only',11,'#2b2f3a',400,'start')+'<rect x="%d" y="212" width="12" height="12" rx="2" fill="#a8854a"/>'%(x0+100)+TX(x0+116,222,'text + audio',11,'#2b2f3a',400,'start')+'<line x1="%d" y1="238" x2="%d" y2="238" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="6 4"/>'%(x0,x0+26)+TX(x0+32,242,'14: above = selective, below = intensive',11,'#c0392b',700,'start')+TX(W-8,222,'D = dyslexia · C = controls',10.5,'#6b7280',400,'end')
    return s+'</svg>'
FIGS['kF3']=_wrap('kF3','📐 Figure 3 in group means · Where did attention go?',_f3k(),
 'Figure 3 (p. 354) plots every student as a dot; we plot the group means from Table 3 (p. 353) with the same dashed line at 14. Audio lowered the scores (towards intensive reading) significantly only in the open-ended assignments, where the efficient strategy was selective; in the summary and statement assignments the differences were not significant (summary controls even rose slightly).')
FIGS['kT3']=_tab('kT3','📊 Table 3 · Strategy (disparity), reading time and performance, mean (SD)','1.3fr 1.05fr 1.05fr .75fr .75fr .75fr .75fr',
 ['Assignment · group','Disparity · text','Disparity · + audio','Time · text','Time · + audio','Score · text','Score · + audio'],
 [['Summary · dyslexia','9.76 (6.30)','7.82 (6.73)','2.38','2.54','.90','.94'],['Summary · controls','14.30 (11.55)','17.14 (16.54)','1.70','2.19','.90','.90'],
  ['Open-ended · dyslexia','22.71 (16.03)','<b>11.32</b> (12.55)','2.23','3.14','.56','.55'],['Open-ended · controls','22.46 (15.79)','<b>18.28</b> (16.36)','1.67','2.53','.56','.73'],
  ['Statement · dyslexia','18.08 (11.76)','14.55 (12.46)','1.72','2.23','.88','.88'],['Statement · controls','22.37 (14.31)','20.61 (15.98)','1.25','1.72','.94','.94']],
 'Redrawn and shortened from Table 3 (p. 353): group rows only, SDs for time and score left out. Disparity 0–57 (higher = more selective); time in minutes; score 0–1. Reading: audio lowered disparity in open-ended assignments, made students in both groups read longer, and did not significantly change scores in any assignment (the .56 → .73 for controls on open-ended was not significant) (N = 18 and 17 for strategy and time, 16 per group for scores).',560)

# ---- print versions (Word): portrait layouts so labels print at 11 pt or more
FIGS_P={}
def _ilcw():
    s=SV(460,506,460)+DEF
    s+='<rect x="4" y="4" width="452" height="412" rx="12" fill="#faf7f1" stroke="#a8854a" stroke-dasharray="6 5"/>'
    s+=TX(14,28,'scaffolding helps',13,'#a8854a',700,'start')+TX(14,44,'both steps',13,'#a8854a',700,'start')
    s+=TX(446,28,'medium: text,',13,'#a8854a',700,'end')+TX(446,44,'picture story, film',13,'#a8854a',700,'end')
    s+=BOX(150,14,160,46,['Questioning'],'#34466b','#e3ecf7',15)
    s+=AR(200,60,110,128)+AR(260,60,350,128)
    s+=TX(140,100,'activation',13.5,'#2b2f3a',700,'end')+TX(320,100,'activation',13.5,'#2b2f3a',700,'start')
    s+=BOX(30,132,160,46,['Information A'],'#6d5a9e','#efeaf7',15)+BOX(270,132,160,46,['Information B'],'#6d5a9e','#efeaf7',15)
    s+=AR(110,178,200,240)+AR(350,178,260,240)
    s+=TX(296,228,'integration',14,'#2b2f3a',700,'start')
    s+=BOX(150,244,160,46,['Inference'],'#34466b','#e3ecf7',15)
    s+=AR(160,290,100,330,'#2f8a57')+BOX(20,334,140,58,['correct:','feedback confirms'],'#2f8a57','#e2f1e6',13.5)
    s+=AR(300,290,360,330,'#c0392b')+BOX(300,334,150,58,['incorrect:','feedback'],'#c0392b','#fbecea',13.5)
    s+=AR(440,334,440,190,'#c0392b',1)+TX(432,250,'back to',13,'#c0392b',700,'end')+TX(432,266,'scaffolding',13,'#c0392b',700,'end')
    s+=AR(230,290,230,448)
    s+=BOX(150,452,160,46,['Comprehension'],'#2f8a57','#e2f1e6',15)
    return s+'</svg>'
FIGS_P['iF1']=_wrap('iF1','📐 Figure 1 · Inference processes in the iLC framework',_ilcw(),'Redrawn from Figure 1 (p. 258). Read it top to bottom: a question activates two pieces of information (A and B); integrating them yields the inference, which feeds comprehension. Feedback follows the inference: explanatory feedback validates a correct one; after an incorrect one, feedback and scaffolding help the child activate and integrate again. Everything inside the dashed frame can happen in text, a picture story or a film.')
def _f3kw():
    g=[('Summary · D',9.76,7.82),('Summary · C',14.30,17.14),('Open · D',22.71,11.32),('Open · C',22.46,18.28),('Statement · D',18.08,14.55),('Statement · C',22.37,20.61)]
    W=460;x0=118;pw=W-x0-46;ym=25
    s=SV(W,430,W)
    for t in [0,5,10,15,20,25]:
        x=x0+pw*t/ym;s+='<line x1="%.1f" y1="6" x2="%.1f" y2="366" stroke="#eee7da"/>'%(x,x)+TX('%.1f'%x,384,str(t),13,'#6b7280')
    for i,(lab,a,b) in enumerate(g):
        y=10+i*60
        s+=TX(x0-8,y+28,lab,14,'#34466b',700,'end')
        for k,(v,c) in enumerate([(a,'#34466b'),(b,'#a8854a')]):
            w=pw*v/ym;s+='<rect x="%d" y="%d" width="%.1f" height="22" rx="3" fill="%s"/>'%(x0,y+k*24,w,c)+TX('%.1f'%(x0+w+4),y+k*24+16,'%g'%v,13,'#2b2f3a',400,'start')
    x14=x0+pw*14/ym
    s+='<line x1="%.1f" y1="2" x2="%.1f" y2="370" stroke="#c0392b" stroke-width="1.8" stroke-dasharray="6 4"/>'%(x14,x14)
    s+='<rect x="10" y="400" width="14" height="14" rx="2" fill="#34466b"/>'+TX(30,412,'text only',14,'#2b2f3a',400,'start')+'<rect x="120" y="400" width="14" height="14" rx="2" fill="#a8854a"/>'+TX(140,412,'text + audio',14,'#2b2f3a',400,'start')
    s+=TX(452,412,'dashed: 14',14,'#c0392b',700,'end')
    return s+'</svg>'
FIGS_P['kF3']=FIGS['kF3'].replace(_f3k(),_f3kw()).replace('Audio lowered','D = dyslexia, C = controls; above the dashed line at 14 = selective. Audio lowered')

# portrait versions read better on phones too
FIGS['iF1']=FIGS_P['iF1'];FIGS['kF3']=FIGS_P['kF3']
