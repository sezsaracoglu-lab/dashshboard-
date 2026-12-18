# Theme 2 · Figure 1 of Ryan & Deci (2020), redrawn, for the teaching and recap cards and the Word summary
exec(open('figkit.py',encoding='utf-8').read())
H=lambda t,bg='#faf7f1',c='#34466b':_cell(t,bg,c,True,'center')
cols=['Amotivation','External regulation','Introjection','Identification','Integration','Intrinsic motivation']
row=lambda lab,vals,bg='#fff':[_cell(lab,'#faf7f1','#34466b',True)]+[_cell(v,bg,'#2b2f3a',False,'center') for v in vals]
cells=[_cell('','#faf7f1'),H('Amotivation','#f1f2f4','#7d8799'),
 '<span style="display:block;grid-column:span 4;padding:6px 8px;background:#f6eedd;color:#a8854a;font-weight:700;text-align:center;font-size:.8rem;border-bottom:1px solid #eee7da">Extrinsic motivation</span>',
 H('Intrinsic motivation','#e2f1e6','#2f8a57')]
cells+=row('Regulatory style',['none','<b>External regulation</b>','<b>Introjection</b>','<b>Identification</b>','<b>Integration</b>','none'])
cells+=row('Attributes',['Lack of perceived competence, lack of value, or nonrelevance','External rewards or punishments; compliance; reactance','Ego involvement; focus on approval from self and others','Personal importance; conscious valuing of the activity; self-endorsement of goals','Congruence; synthesis and consistency of identifications','Interest; enjoyment; inherent satisfaction'])
cells+=row('Perceived locus of causality',['Impersonal','External','Somewhat external','Somewhat internal','Internal','Internal'])
cells+=['<span style="display:block;grid-column:4 / span 3;padding:5px 8px;color:#2f8a57;font-weight:700;font-size:.78rem;text-align:center">internalization →</span>']
FIGS['sdtF1']=_wrap('sdtF1','📐 Figure 1 · SDT\'s taxonomy of motivation',_grid('1.05fr 1fr 1fr 1fr 1fr 1fr 1fr',cells,640),
 'Redrawn in our words from Figure 1 (p. 2). Read left to right: increasing relative autonomy. External regulation and introjection are controlled forms; identification and integration are autonomous forms of extrinsic motivation; internalization is the movement to the right.')
# vertical version for print (Word): one row per category
_rows=[('Amotivation','none','Lack of perceived competence, lack of value, or nonrelevance','Impersonal','#f1f2f4'),
 ('Extrinsic','External regulation','External rewards or punishments; compliance; reactance','External','#f6eedd'),
 ('Extrinsic','Introjection','Ego involvement; focus on approval from self and others','Somewhat external','#f6eedd'),
 ('Extrinsic','Identification','Personal importance; conscious valuing of the activity; self-endorsement of goals','Somewhat internal','#f6eedd'),
 ('Extrinsic','Integration','Congruence; synthesis and consistency of identifications','Internal','#f6eedd'),
 ('Intrinsic','none','Interest; enjoyment; inherent satisfaction','Internal','#e2f1e6')]
_c=[_cell(h,'#faf7f1','#34466b',True) for h in ['Motivation','Regulatory style','Attributes','Perceived locus of causality']]
for m,r,a,l,bg in _rows: _c+=[_cell(m,bg,'#34466b',True),_cell(r,'#fff','#2b2f3a',True),_cell(a),_cell(l)]
FIGS['sdtF1w']=_wrap('sdtF1w','📐 Figure 1 · SDT\'s taxonomy of motivation (top = least autonomous)',_grid('1fr 1.1fr 2fr 1.1fr',_c,0),
 'Redrawn in our words from Figure 1 (p. 2), turned on its side for print. Read top to bottom: increasing relative autonomy. External regulation and introjection are controlled; identification and integration are autonomous; internalization is the movement down the table.')
