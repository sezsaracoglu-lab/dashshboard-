# Theme 4 · the readings' own tables and figures, redrawn in our words, in the teaching cards and recap cards
exec(open('figkit.py' if __import__('os').path.exists('figkit.py') else '/home/claude/dashshboard-/edpsy-theme4/src/figkit.py',encoding='utf-8').read())
H=lambda t:_cell(t,'#faf7f1','#34466b',True)
def _tab(key,title,cols,head,rows,cap,minw=520,first_bold=True):
    c=[H(h) for h in head]
    for r in rows: c+=[(H(x) if (i==0 and first_bold) else _cell(x,'#fff','#2b2f3a',False,'left' if i==0 else 'center')) for i,x in enumerate(r)]
    return _wrap(key,title,_grid(cols,c,minw),cap)
def _hbars(rows,maxv,col,lab_w=230,W=560,bar_h=22,unit=''):
    h=len(rows)*(bar_h+8)+10
    s='<svg viewBox="0 0 %d %d" style="width:100%%;max-width:640px;display:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'%(W,h)
    for i,(lab,v,hl) in enumerate(rows):
        y=6+i*(bar_h+8);bw=(W-lab_w-60)*v/maxv
        s+='<text x="%d" y="%d" text-anchor="end" font-size="11.5" fill="#2b2f3a"%s>%s</text>'%(lab_w-8,y+bar_h/2+4,' font-weight="700"' if hl else '',lab)
        s+='<rect x="%d" y="%d" width="%.1f" height="%d" rx="4" fill="%s"/>'%(lab_w,y,bw,bar_h,col if hl else '#c9cfd9')
        s+='<text x="%.1f" y="%d" font-size="11.5" font-weight="700" fill="#2b2f3a">%s%s</text>'%(lab_w+bw+6,y+bar_h/2+4,('%g'%v),unit)
    return s+'</svg>'

# ---- Reading 1 · May & Elder (2018) Table 1 (p. 12)
FIGS['mmT1']=_wrap('mmT1','📊 Table 1 · Number of studies showing a negative effect of media multitasking',
 _hbars([('GPA',15,1),('Test performance / recall',15,1),('Self-regulation',10,1),('Comprehension',6,1),('Efficiency',4,1),('Note-taking',3,1)],15,'#c0392b',220),
 'Redrawn from Table 1 (p. 12). Each bar counts studies, not the size of the harm: more studies on GPA does not mean GPA suffers most (our reading note).')

# ---- Reading 2 · Joshi et al. (2023)
FIGS['cpT1']=_tab('cpT1','📊 Table 1 · Descriptive statistics (N = 525)','1.6fr 1fr 1fr 1.3fr 1fr',
 ['Variable','Minimum','Maximum','Mean ± SD','Mode'],
 [['Age','18','29','20.19 ± 3.18','18.00'],['Phone multitasking (switches per session)','0.00','40.0','3.52 ± 4.18','1.10'],
  ['Phone use for self-regulated learning (1–4)','1.33','4.00','2.84 ± 0.56','3.00'],['GPA','1.63','4.00','3.32 ± 0.47','4.00']],
 'Redrawn from Table 1 (p. 27077). Phone multitasking = how often students switch to the phone during a class, lab or study session; self-regulated learning use = using the phone for alarms, calendars, notes, timers and the like.',560)
FIGS['cpT2']=_tab('cpT2','📊 Table 2 · Spearman correlations (N = 525)','1.6fr 1fr 1fr 1fr',
 ['','Phone multitasking','Phone SRL use','GPA'],
 [['Phone multitasking','1','',''],['Phone SRL use','<b>0.309**</b>','1',''],['GPA','<b>−0.094*</b>','0.002','1']],
 'Redrawn from Table 2 (p. 27078). * p &lt; .05, ** p &lt; .01. Read it like a distance table: each number is the correlation between the row and the column. Multitasking goes with a slightly lower GPA; self-regulated learning use is unrelated to GPA; the two kinds of use go together.',460)
FIGS['cpT3']=_tab('cpT3','📊 Table 3 · Hierarchical regression on GPA (standardized betas, N = 524)','1.6fr 1fr 1fr',
 ['Predictor','β','SE'],
 [['<i>Step 1 · background</i>','',''],['Sex','−0.01','0.045'],['Age','0.01','0.006'],['Ethnicity','−0.12*','0.015'],['College','−0.01','0.011'],['Years in college','0.04','0.014'],
  ['<i>Step 2 · phone use</i>','',''],['Phone multitasking','−0.05*','0.005'],['Phone SRL use','0.02','0.031'],['Adjusted R²','0.02','']],
 'Redrawn from Table 3 (p. 27078). The table marks the multitasking beta with *, but the text says it was not statistically significant (our observation of an inconsistency). Hierarchical means the background variables go in first, then the phone variables, so you see what phone use adds.',420)

# ---- Reading 3 · Troll et al. (2021)
FIGS['scT1']=_wrap('scT1','📊 Table 1 (Study 1) · What keeps students from studying, and the link with self-control (N = 446)',
 _grid('2.4fr .7fr 1fr',[H('Source (1 = not at all, 7 = a lot)'),H('M'),H('r with self-control')]+sum([[_cell(a,'#fff','#2b2f3a',b),_cell(m,'#fff','#2b2f3a',b,'center'),_cell(r,'#fff','#2b2f3a',b,'center')] for a,m,r,b in [
  ('1. Private messages','5.15','−.24',True),('2. Fatigue and exhaustion','4.98','−.22',True),('3. Lack of enthusiasm for the topic','4.85','−.42',True),('4. Social media','4.47','−.28',True),
  ('5. Food and drink','4.43','−.15',False),('6. Appointments (coffee, dates, the couch)','4.29','−.28',False),('7. Movies or series','4.02','−.29',False),('8. Chores','3.90','−.10',False),
  ('9. E-mails','3.67','.00',False),('10. Organizational matters','3.43','−.06',False),('11. Online entertainment','3.33','−.38',False),('12. Anxiety or worries','3.33','−.34',False),
  ('13. News','2.78','−.10',False),('14. Making calls','2.39','−.09',False),('15. Television','2.37','−.04',False),('16. Online shopping','2.32','−.13',False),('17. Gaming','1.88','−.19',False),
  ('Average of all 17','3.62','−.47',True)]],[])+[H('Device (0 = never, 100 = constantly)'),H('M'),H('r with self-control')]+sum([[_cell(a),_cell(m,'#fff','#2b2f3a',False,'center'),_cell(r,'#fff','#2b2f3a',False,'center')] for a,m,r in [('Smartphone','69.79','−.27'),('Laptop','56.14','−.27'),('TV','35.62','−.23'),('Tablet','13.84','−.11')]],[]),500),
 'Redrawn from Table 1 (p. 3), wording shortened. Bold rows: the top four sources and the overall average. A negative r means: lower self-control, more distraction.')
FIGS['scT1s']=_wrap('scT1s','📊 Table 1 at a glance · top distractions and devices',
 _hbars([('Private messages (1–7)',5.15,1),('Fatigue (1–7)',4.98,1),('Lack of enthusiasm (1–7)',4.85,1),('Social media (1–7)',4.47,1)],7,'#a8854a',200)+
 _hbars([('Smartphone (0–100)',69.79,1),('Laptop (0–100)',56.14,1),('TV (0–100)',35.62,1),('Tablet (0–100)',13.84,1)],100,'#34466b',200),
 'Redrawn from Table 1 (p. 3): mean ratings. Self-control correlated −.47 with the average distraction score.')
FIGS['scT2']=_wrap('scT2','📊 Table 2 (Study 2) · Most and least problematic aspects of phone use (N = 421)',
 _grid('2.6fr .6fr .9fr',[H('Aspect (1 = does not apply, 7 = applies fully)'),H('M'),H('r with self-control')]+sum([[_cell(a,'#fff','#2b2f3a',b),_cell(m,'#fff','#2b2f3a',b,'center'),_cell(r,'#fff','#2b2f3a',b,'center')] for a,m,r,b in [
  ('1. Dependent on the phone for information','5.66','−.11',True),('2. Waste unnecessary time on it','5.12','−.35',True),('3. Reach for it when resting','4.78','−.22',True),('4. Use it to keep away from more pressing things','4.50','−.38',True),
  ('…','','',False),('11. Jittery, cannot concentrate long','3.55','−.46',False),('15. Performance has declined because of it','3.14','−.38',False),('…','','',False),
  ('20. Angry looks when it rings at the wrong moment','1.62','−.08',False),('Average of all 20','3.63','−.41',True)]],[]),500),
 'Redrawn from Table 2 (p. 4), shortened to the top four, the strongest links with self-control, and the bottom item; the article lists 20 aspects. Items 2 and 4 are about the amount of use and phone procrastination.')
def _timeline():
    s='<svg viewBox="0 0 640 200" style="width:100%;max-width:640px;min-width:520px;display:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'
    s+='<defs><marker id="ta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#34466b"/></marker></defs>'
    s+='<line x1="20" y1="110" x2="620" y2="110" stroke="#34466b" stroke-width="4" marker-end="url(#ta)"/>'
    s+='<rect x="114" y="100" width="170" height="20" rx="4" fill="#e3ecf7"/><text x="199" y="138" text-anchor="middle" font-size="11" fill="#34466b">app tracking (CW 3–6)</text>'
    s+='<rect x="290" y="100" width="140" height="20" rx="4" fill="#fbecea"/><text x="360" y="138" text-anchor="middle" font-size="11" fill="#c0392b">exams (CW 7–13)</text>'
    for x,t,l in [(114,'Questionnaire 1','trait self-control · background'),(284,'Monitoring app','screentime · pickups'),(440,'Questionnaire 2','procrastination · habits'),(586,'Exam office','grades (GPA)')]:
        s+='<line x1="%d" y1="70" x2="%d" y2="110" stroke="#34466b" stroke-width="2"/><circle cx="%d" cy="110" r="6" fill="#34466b"/><text x="%d" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#34466b">%s</text><text x="%d" y="54" text-anchor="middle" font-size="10.5" fill="#2b2f3a">%s</text>'%(x,x,x,min(max(x,70),570),t,min(max(x,70),570),l)
    for x,t in [(114,'CW 3'),(284,'CW 6'),(440,'CW 14'),(586,'CW 17')]: s+='<text x="%d" y="160" text-anchor="middle" font-size="10.5" fill="#6b7280">%s</text>'%(x,t)
    return s+'<text x="20" y="190" font-size="10.5" fill="#6b7280">CW = calendar week</text></svg>'
FIGS['scF1']=_wrap('scF1','📐 Figure 1 (Study 3) · When each measure was taken',_timeline(),
 'Redrawn from Figure 1 (p. 6). Self-control first, then 24 days of objective phone tracking, then the exams, then the questionnaire on procrastination and habits, then grades from the examination office.')
FIGS['scT3']=_tab('scT3','📊 Table 3 (Study 3) · Which aspects of phone use predict grades? (N = 104)','1.5fr 1fr 1fr 1fr 1fr',
 ['Predictor','Model 1 β','p','Model 2 β','p'],
 [['Procrastination','<b>−0.23*</b>','.028','<b>−0.22*</b>','.031'],['Placement habits','<b>0.21*</b>','.041','0.20†','.055'],['Setting habits','−0.03','.782','−0.03','.790'],
  ['Screentime (min)','−0.03','.827','−0.04','.757'],['Pickups (count)','0.19','.078','0.18','.108'],['Study time','','','0.07','.452'],['R²','0.135','','0.140','']],
 'Redrawn from Table 3 (p. 8). Standardized betas; all predictors entered together. Model 2 adds study time as a control. * p &lt; .05, † p &lt; .06. Only how the phone is used (procrastination, placement) predicts grades; how much it is used (screentime, pickups) does not.',520)
def _med():
    s='<svg viewBox="0 0 640 250" style="width:100%;max-width:640px;min-width:520px;display:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'
    s+='<defs><marker id="ma" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#34466b"/></marker></defs>'
    box=lambda x,y,w,h,t,c,bg:'<rect x="%d" y="%d" width="%d" height="%d" rx="12" fill="%s" stroke="%s" stroke-width="1.5"/>'%(x,y,w,h,bg,c)+''.join('<text x="%d" y="%d" text-anchor="middle" font-size="12" font-weight="700" fill="%s">%s</text>'%(x+w/2,y+h/2+4-8*(len(t)-1)+16*i,c,l) for i,l in enumerate(t))
    s+=box(14,150,150,54,['Trait self-control','(X)'],'#6d5a9e','#efeaf7')+box(476,150,150,54,['Academic','performance (Y)'],'#34466b','#e3ecf7')
    s+=box(245,20,150,40,['Procrastination'],'#c0392b','#fbecea')+box(245,76,150,40,['Placement habits'],'#2f8a57','#e2f1e6')
    ar=lambda x1,y1,x2,y2:'<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#34466b" stroke-width="2" marker-end="url(#ma)"/>'%(x1,y1,x2,y2)
    s+=ar(164,160,245,44)+ar(164,168,245,98)+ar(395,44,500,150)+ar(395,98,486,150)+ar(164,186,476,186)
    t=lambda x,y,v,c='#2b2f3a':'<text x="%d" y="%d" font-size="12" font-weight="700" fill="%s" stroke="#fff" stroke-width="4" paint-order="stroke">%s</text>'%(x,y,c,v)
    s+=t(92,108,'a = −0.48**','#c0392b')+t(212,152,'a = 0.17','#2f8a57')+t(456,90,'b = −0.18','#c0392b')+t(380,142,'b = 0.18','#2f8a57')
    s+='<text x="320" y="180" text-anchor="middle" font-size="12" fill="#2b2f3a">direct c′ = 0.10 (total c = 0.22*)</text>'
    s+='<text x="320" y="228" text-anchor="middle" font-size="12" font-weight="700" fill="#a8854a">total indirect effect = 0.12, 95% CI [0.02, 0.22]: 53% of the total effect</text>'
    return s+'</svg>'
FIGS['scF2']=_wrap('scF2','📐 Figure 2 (Study 3) · The mediation model',_med(),
 'Redrawn from Figure 2 (p. 8). Lower self-control goes with more phone procrastination (a = −0.48), and more procrastination with lower grades (b = −0.18). Once the two routes through the mediators are in the model, the direct arrow shrinks from 0.22 to 0.10. ** p &lt; .01, * p &lt; .05. Correlational data: the authors warn against strong causal conclusions.')

PLACE([(STEPS,9,1,'mmT1'),(STEPS,9,None,'mmT1'),
       (STEPS2,5,1,'cpT1'),(STEPS2,5,2,'cpT2'),(STEPS2,5,2,'cpT3'),(STEPS2,5,None,'cpT2'),
       (STEPS3,2,2,'scT1'),(STEPS3,2,None,'scT1s'),(STEPS3,3,2,'scT2'),(STEPS3,3,None,'scT2'),(STEPS3,4,2,'scF1'),(STEPS3,4,None,'scF1'),
       (STEPS3,5,3,'scT3'),(STEPS3,5,None,'scT3'),(STEPS3,6,1,'scF2'),(STEPS3,6,None,'scF2')])
