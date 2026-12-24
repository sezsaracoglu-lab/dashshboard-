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

# ================= Reading 1 · Lambert & Frederickson
def _cont():
    rows=['Full time residential provision','Full time day special school','Part time special, part time mainstream','Full time special unit within mainstream school','Part time special unit within mainstream school, part time ordinary class','Full time ordinary class with some withdrawal and some in-class support','Full time ordinary class with some in-class support','Full time in ordinary class']
    c=[H('▲ Most separate')]
    for i,r in enumerate(rows):
        t=i/7.0;col='#%02x%02x%02x'%(int(0xf1+(0xe2-0xf1)*t),int(0xf2+(0xf1-0xf2)*t),int(0xf4+(0xe6-0xf4)*t))
        c.append(_cell('<b>'+str(i+1)+'</b> · '+r,col))
    c.append(_cell('▼ Most included','#e2f1e6','#2f8a57',True))
    return _grid('1fr',c,260)
FIGS['cF1']=_wrap('cF1','📐 Figure 4.1 · Continuum of special education provision (Norwich, 2008)',_cont(),'Redrawn from Figure 4.1 (p. 70), in the chapter\'s order from most separate (top) to most included (bottom). Read it as a ladder: most real placements are somewhere in the middle, which is why "is this child included?" is better asked as "where on the continuum is this?".')

def _trend():
    s=SV(560,230,560);gx,gw,gy,gh=60,470,24,150
    yr=lambda y:gx+gw*(y-1983)/35.0;pc=lambda v:gy+gh-gh*(v-1.0)/1.0
    for v in (1.0,1.25,1.5,1.75,2.0): s+='<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="#eee7da"/>'%(gx,pc(v),gx+gw,pc(v))+TX(gx-8,pc(v)+4,'%.2f%%'%v,11,'#6b7280',400,'end')
    s+='<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="#f6eedd"/>'%(yr(2001),pc(1.3),yr(2008)-yr(2001),pc(1.2)-pc(1.3))+TX(yr(2008)+6,pc(1.25)+4,'plateau 1.2–1.3% (2001–2008)',11,'#a8854a',700,'start')
    P=[(1983,1.87),(2001,1.30),(2005,1.12),(2018,1.38)]
    s+='<polyline points="%s" fill="none" stroke="#34466b" stroke-width="2.5"/>'%' '.join('%.1f,%.1f'%(yr(a),pc(b)) for a,b in P)
    for a,b in P: s+='<circle cx="%.1f" cy="%.1f" r="5" fill="#34466b"/>'%(yr(a),pc(b))+TX(yr(a)+(-6 if a==2018 else 8),pc(b)-8,'%.2f%%'%b,12,'#2b2f3a',700,'end' if a==2018 else 'start')+TX(yr(a),gy+gh+18,str(a),11,'#6b7280')
    s+=TX(300,222,'share of pupils in special schools',11.5,'#34466b',700)
    return s+'</svg>'
FIGS['cF2']=_wrap('cF2','📈 The share of pupils in special schools, from the figures in the text',_trend(),'Drawn by us from the percentages reported on p. 71: Norwich (2008) for 1983 (1.87%), 2001 (1.30%) and the 2001–2008 plateau; Black (2019) for 2005 (1.12%) and 2018 (1.38%). The line joins the reported points only; years in between are not shown in the chapter. The two sources do not match exactly: Black\'s 1.12% for 2005 sits below Norwich\'s 1.2–1.3% plateau, and the chapter does not explain why, so read the shape (fall, level, rise), not the exact line.')

FIGS['cT1']=_tab('cT1','📊 Table 4.1 · Results of meta-analyses on the effects of inclusive placement','1.4fr 1fr 1fr 1fr',['','Carlberg &amp; Kavale','Wang &amp; Baker','Baker'],
 [['Year published','1980','1985–6','1994'],['Time period covered','pre-1980','1975–84','1983–92'],['Number of studies','50','11','13'],['<b>Academic effect size</b>','0.15','<b>0.44</b>','0.08'],['<b>Social effect size</b>','0.11','0.11','<b>0.28</b>']],
 'Redrawn from Table 4.1 (p. 74), source Baker et al. (1994). Every effect size is positive, meaning the result favoured inclusive placement: a small-to-moderate benefit for both academic and social outcomes. Read across the rows: the academic effect varies a lot (0.08 to 0.44); the largest social effect is Baker\'s 0.28.',520)

def _bio():
    s=SV(600,360,600)
    L=[('chronosystem','change over time','#f3f1ec','#7d8799'),('macrosystem','cultural and societal values','#efeaf7','#6d5a9e'),('exosystem','social policy','#e3ecf7','#34466b'),('mesosystem','interactions: families, professional teams','#f6eedd','#a8854a'),('microsystem','classroom practices','#e2f1e6','#2f8a57'),('biosystem','child characteristics','#fff','#c0392b')]
    for i,(n,d,f,c) in enumerate(L):
        x=4+i*30;y=4+i*26;s+='<rect x="%d" y="%d" width="%d" height="%d" rx="16" fill="%s" stroke="%s" stroke-width="1.5"/>'%(x,y,592-60*i,352-52*i,f,c)
        s+=TX(300,y+(18 if i<5 else 34),'<tspan font-weight="700" fill="%s">%s</tspan> · %s'%(c,n,d),12.5,'#2b2f3a')
    s+=TX(300,206,'🧒',30)
    return s+'</svg>'
FIGS['cF3']=_wrap('cF3','📐 Bronfenbrenner\'s bioecological model, as Odom et al. (2004) used it',_bio(),'Drawn by us from the list on p. 75. Odom et al. mapped each layer onto an area of research. For the inner layers (child characteristics, classroom practices) they found positive developmental and behavioural outcomes in inclusive settings, but children with SEN were less socially integrated than their peers.')

def _kal():
    s=SV(560,200,560);B=[('Positive',23,'#2f8a57'),('Neutral',53,'#7d8799'),('Mixed',10,'#a8854a'),('Negative',15,'#c0392b')]
    for i,(n,v,c) in enumerate(B):
        y=16+i*42;s+=TX(96,y+20,n,13,'#2b2f3a',700,'end')+'<rect x="108" y="%d" width="400" height="26" rx="6" fill="#f3f1ec"/><rect x="108" y="%d" width="%.1f" height="26" rx="6" fill="%s"/>'%(y,y,400*v/60.0,c)+TX(116+400*v/60.0,y+18,'%d%%'%v,13,'#2b2f3a',700,'start')
    s+=TX(300,192,'share of reported outcomes for classmates without SEN (26 studies)',11.5,'#34466b',700)
    return s+'</svg>'
FIGS['cF4']=_wrap('cF4','📊 Effects of inclusion on classmates without SEN (Kalambouka et al., 2005)',_kal(),'Drawn by us from the percentages reported on p. 76 (they add up to 101%, as printed in the chapter, probably because of rounding). Outcomes were more positive on academic than on social measures.')

def _tpb():
    s=SV(600,250,600)
    s+=BOX(10,14,170,52,['Attitude toward','the behaviour'])+BOX(10,96,170,52,['Subjective','norm'])+BOX(10,178,170,52,['Perceived','behavioural control'],'#6d5a9e','#efeaf7')
    s+=BOX(250,96,140,52,['Intention'],'#a8854a','#f6eedd',13)+BOX(450,96,140,52,['Behaviour'],'#2f8a57','#e2f1e6',13)
    s+=AR(180,40,248,112)+AR(180,122,248,122)+AR(180,204,248,132)+AR(390,122,448,122)
    s+='<path d="M180 214 C 330 250, 450 230, 515 150" fill="none" stroke="#34466b" stroke-width="2" stroke-dasharray="5 4"/><circle cx="515" cy="150" r="4" fill="#34466b"/>'+TX(390,196,'dotted: perceived control as a proxy',11,'#6b7280',400)+TX(390,210,'for actual control',11,'#6b7280',400)
    s+='<line x1="96" y1="66" x2="96" y2="94" stroke="#c9cfd9" stroke-width="1.5"/><line x1="96" y1="148" x2="96" y2="176" stroke="#c9cfd9" stroke-width="1.5"/>'
    return s+'</svg>'
FIGS['cF5']=_wrap('cF5','📐 Figure 4.2 · Theory of planned behaviour (Ajzen, 1991)',_tpb(),'Redrawn from Figure 4.2 (p. 79). The three boxes on the left combine into the strength of the intention, which is the major determinant of behaviour. The dotted line: where children know the barriers, perceived behavioural control can stand in for actual control, which can affect behaviour directly. The thin grey lines stand for the curved two-way arrows in the original: the three influences are related to each other.')

FIGS['cT2']=_tab('cT2','📊 Social participation of students with SEN compared with classmates (Koster et al., 2010)','1.3fr 1fr',['Aspect of social participation','Students with SEN'],
 [['Friendships and relationships','significantly fewer friends'],['Contacts and interactions','fewer with classmates, more with the teacher'],['Acceptance by classmates','less well accepted'],['Social self-perception','not significantly different']],
 'Summarised by us from p. 76. There were also no significant differences between disability categories on the four aspects (p. 76).',420)

def _chain():
    s=SV(600,120,600,520);B=[('Seen as','different','#7d8799','#f3f1ec'),('Responsible','for it?','#6d5a9e','#efeaf7'),('Anger or sympathy;','liked or disliked','#a8854a','#f6eedd'),('Rejection or','social support','#2f8a57','#e2f1e6')]
    for i,(a,b,c,f) in enumerate(B):
        x=6+i*150;s+=BOX(x,30,132,60,[a,b],c,f,12)
        if i<3: s+=AR(x+132,60,x+148,60)
    s+=TX(300,112,'the more different, the more often rejected',11.5,'#6b7280')
    return s+'</svg>'
FIGS['cF6']=_wrap('cF6','📐 Juvonen\'s (1991) chain from difference to rejection',_chain(),'Drawn by us from the description on p. 83: for both imagined and real classmates, perceived responsibility for a difference predicted feelings (anger, sympathy) and liking, which in turn predicted rejection or social support.')

def _sx():
    s=SV(560,250,560)
    s+=TX(330,16,'beneficial behaviour (e.g. cooperation)',12,'#2f8a57',700)+TX(240,36,'low',11.5,'#6b7280')+TX(420,36,'high',11.5,'#6b7280')
    s+='<text x="40" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#c0392b" transform="rotate(-90 40 140)">costly behaviour (e.g. aggression)</text>'+TX(80,96,'high',11.5,'#6b7280')+TX(80,196,'low',11.5,'#6b7280')
    C=[(150,46,['Rejected','typical child'],'#c0392b','#fbecea'),(330,46,['(not reported)'],'#9aa3ad','#fff'),(150,146,['Rejected child','with SEN'],'#a8854a','#f6eedd'),(330,146,['Well-accepted','typical child'],'#2f8a57','#e2f1e6')]
    for x,y,l,c,f in C: s+=BOX(x,y,170,90,l,c,f,12.5)
    return s+'</svg>'
FIGS['cF7']=_wrap('cF7','📐 The asymmetry in acceptance (social exchange theory)',_sx(),'Drawn by us from p. 83. Typical children: rejected = high costly, low beneficial (Newcomb et al., 1993); well accepted = the opposite. Rejected children with SEN were low on beneficial behaviour but not high on costly behaviour (Frederickson &amp; Furnham, 1998): for them, acceptance mainly needs low costly behaviour.')

# ================= Reading 2 · McKay (2018)
FIGS['mF1']=_tab('mF1','📊 The conditions of contact, as each reading names them','1.1fr 1fr 1fr 1fr',['Idea','Reading 1 (Lambert &amp; Frederickson)','Reading 2 (McKay)','Reading 3 (Rademaker et al.)'],
 [['Same standing','equal status','equal status','equal status'],['Working towards one aim','common goals','cooperative pursuit of common goals','common goals'],['Together, not against each other','no competition between groups','cooperation (rather than competition)','intergroup cooperation'],['The adults back it','authority\'s sanction','support from authority (social norms, laws, customs)','support of authorities'],['Real acquaintance','(implied)','personal, meaningful interactions','true acquaintance (in the introduction)']],
 'Our comparison of the wording in reading 1 (p. 79), McKay (pp. 21–23) and Rademaker et al. (pp. 2, 15). McKay\'s first list (p. 21) names equal status, common goals, cooperation and social norms provided by authority; her unpacking (p. 22) merges goals and cooperation and adds personal interactions.',560)

# ================= Reading 3 · Rademaker et al. (2020)
def _model():
    s=SV(600,220,600)
    s+=BOX(10,80,150,66,['Contact','Information'])+BOX(225,10,150,60,["Peers'","attitudes"],'#6d5a9e','#efeaf7')+BOX(440,80,150,66,['Social','participation'],'#2f8a57','#e2f1e6')
    s+=AR(160,100,223,50)+AR(375,50,438,100,'#6d5a9e')+AR(160,130,438,130,'#2f8a57')
    s+=TX(180,70,'RQ1',12,'#34466b',700)+TX(418,70,'RQ3: mediation',12,'#6d5a9e',700)+TX(300,150,'RQ2',12,'#2f8a57',700)
    s+=TX(300,190,'attitudes: cognitive, affective, behavioural',11.5,'#6b7280')+TX(300,208,'participation: acceptance, interactions, friendships, self-perception',11.5,'#6b7280')
    return s+'</svg>'
FIGS['rF1']=_wrap('rF1','📐 Figure 1 · The conceptual model the review tests',_model(),'Redrawn from Figure 1 (p. 4), with the research questions (p. 3) added by us. Contact and information are expected to improve peers\' attitudes and social participation, and attitudes are expected to carry (mediate) part of the effect.')
def _flow():
    s=SV(600,90,600,480);B=[('12,805','unique articles'),('103','full texts assessed'),('55','articles included')]
    for i,(a,b) in enumerate(B):
        x=10+i*200;s+=BOX(x,14,180,60,[a,b],'#34466b','#e3ecf7' if i<2 else '#e2f1e6',13)
        if i<2: s+=AR(x+180,44,x+198,44)
    return s+'</svg>'
FIGS['rF2']=_wrap('rF2','📐 Figure 2 · From search to selection',_flow(),'Numbers from the selection procedure (p. 3) and the flowchart (Figure 2, p. 5): titles and abstracts screened first, then full texts; a second reviewer checked a random sample.')
FIGS['rT1']=_tab('rT1','📊 Table 2 · How effect sizes were labelled','1fr 1fr 1fr 1fr',['Label','Cohen\'s d','partial η²','NAP'],
 [['A · adverse','≤ −0.20','',''],['N · no effect','−0.19 to 0.19','&lt; 0.01','&lt; 0.50'],['S · small','0.20 to 0.49','0.01 to 0.05','0.50 to 0.65'],['M · moderate','0.50 to 0.79','0.06 to 0.13','0.66 to 0.92'],['L · large','≥ 0.80','≥ 0.14','0.93 to 1.0']],
 'Redrawn from Table 2 (p. 6), based on Cohen (1992) and Parker and Vannest (2009). Statistical evidence was coded separately: significant negative, non-significant, significant positive (p ≤ .05) or very significant (p ≤ .01).',480)
FIGS['rT2']=_tab('rT2','📊 Table 4 (summary) · Attitude associations per intervention component','1.3fr 1fr 1fr 1fr',['Component','Programmes','Significant positive','Non-significant'],
 [['Contact only','5','6%','89%'],['Information only','16','43%','53%'],['<b>Contact and information</b>','5','<b>89%</b>','0%']],
 'Summarised from the totals in Table 4 (p. 9); remaining associations had no reported p-value (6% for contact only, 3% for information only, 11% for contact and information) or a significant negative result (3%, information only). Effect sizes could not be calculated for many associations.',460)
FIGS['rT3']=_tab('rT3','📊 Social participation: what was studied and found','1.4fr 1fr',['Result','Value'],
 [['Programmes (articles)','48 (36): 32 contact, 5 information, 11 both'],['Programmes per theme','acceptance 13, interactions 37, friendships 3, self-perception 3'],['Associations','223: 50 group design, 173 single or multiple case'],['Group designs','48% significant improvement, 2% deterioration, 44% non-significant'],['Single and multiple case','mostly clear effects: 8% small, 27% medium, 57% large'],['Long term (17 associations)','82% non-significant, 18% significant'],['Mediation by attitudes','not tested in any study']],
 'Summarised from pp. 8–10 and Tables 7, 8A, 8B and 9 (pp. 11–16).',460)
