# Theme 1 · the readings' own tables and figures, redrawn in our words, placed in the teaching cards and in the
# "What can you now answer?" recap cards. Each figure is wrapped so the Word export can swap it for a PNG.
import re as _re
_MC={'P':('#7d8799','#f1f2f4','Passive'),'A':('#a8854a','#f6eedd','Active'),'C':('#2f8a57','#e2f1e6','Constructive'),'I':('#34466b','#e3ecf7','Interactive')}
FIGS={}
def _wrap(key,title,inner,cap):
    return ('<span class="cfig" data-fig="'+key+'" style="display:block;margin:14px 0 12px;background:#fff;border:1px solid #e8e1d3;border-radius:14px;padding:12px 14px 10px;overflow-x:auto;font-weight:400;text-align:left">'
            '<span style="display:block;font-weight:700;color:#34466b;font-size:.92rem;margin-bottom:8px">'+title+'</span>'+inner+
            '<span style="display:block;font-size:.78rem;color:#6b7280;margin-top:8px;line-height:1.4">'+cap+'</span></span><!--/fig-->')
def _cell(t,bg='#fff',col='#2b2f3a',b=False,al='left'):
    return ('<span style="display:block;padding:6px 8px;background:'+bg+';color:'+col+';border-bottom:1px solid #eee7da;font-size:.8rem;line-height:1.35;text-align:'+al+
            (';font-weight:700' if b else '')+'">'+t+'</span>')
def _grid(cols,cells,minw=560):
    return '<span class="swipe" style="display:none;font-size:.75rem;color:#a8854a;margin-bottom:4px">↔ swipe sideways to see the whole table</span><span style="display:grid;grid-template-columns:'+cols+';min-width:'+str(minw)+'px;border:1px solid #e8e1d3;border-radius:10px;overflow:hidden">'+''.join(cells)+'</span>'
def _mode(m):
    c,bg,n=_MC[m];return '<span style="display:inline-block;padding:1px 7px;border-radius:8px;background:'+bg+';color:'+c+';font-weight:700;font-size:.75rem">'+n+'</span>'
def _hdr(m):
    c,bg,n=_MC[m];return _cell(n,bg,c,True)

# ---------- ICAP Table 1 (p. 221) ----------
_t1=[('🎧 Listening to a lecture',['Listening without doing anything else','Repeating or rehearsing; copying solution steps; taking verbatim notes','Reflecting out loud; drawing concept maps; asking questions','Defending and arguing a position in pairs or small groups']),
     ('📖 Reading a text',['Reading whole passages silently or aloud, nothing else','Underlining or highlighting; summarizing by copy-and-delete','Self-explaining; integrating across texts; notes in your own words','Asking and answering comprehension questions with a partner']),
     ('🎬 Watching a video',['Watching without doing anything else','Pausing, playing, fast-forwarding, rewinding','Explaining concepts in the video; comparing with prior knowledge or other materials','Debating the justifications with a peer; discussing similarities and differences'])]
c=[_cell('Learning activity','#faf7f1','#34466b',True)]+[_hdr(m) for m in 'PACI']
for a,r in _t1: c+= [_cell(a,'#faf7f1','#34466b',True)]+[_cell(x) for x in r]
FIGS['icapT1']=_wrap('icapT1','📊 Table 1 · Examples of learning activities by mode',_grid('1.1fr 1fr 1fr 1fr 1fr',c,620),
 'Redrawn in our words from Table 1 (p. 221). Read across a row: the same learning activity can be done in all four modes. Read down a column: what each mode looks like.')

# ---------- ICAP Table 2 (p. 228) ----------
_t2=[('Example activities',['Listening to explanations; watching a video','Verbatim notes; highlighting sentences','Self-explaining; comparing and contrasting','Discussing with a peer; drawing a diagram with a partner']),
     ('Knowledge-change process',['<b>Storing</b>: kept in isolated form, not linked to a schema','<b>Integrating</b>: selected information activates prior knowledge and is added to it','<b>Inferring</b>: new knowledge inferred from what is known, comparing, explaining why','<b>Co-inferring</b>: partners take turns building on each other, with feedback and new perspectives']),
     ('Change in knowledge',['Stored, but encapsulated','Existing schema more complete and strengthened','New inferences enrich the schema; mental models may be revised','New knowledge neither partner had before can emerge']),
     ('Cognitive outcome',['<b>Recall</b> in the identical context','<b>Apply</b> to similar problems','<b>Transfer</b> to new or distant problems','<b>Co-create</b> new products and ideas']),
     ('Level of understanding',['Minimal','Shallow','Deep, potential for transfer','Deepest, potential to innovate'])]
c=[_cell('','#faf7f1')]+[_hdr(m) for m in 'PACI']
for a,r in _t2: c+=[_cell(a,'#faf7f1','#34466b',True)]+[_cell(x) for x in r]
FIGS['icapT2']=_wrap('icapT2','📊 Table 2 · From activity to knowledge change to outcome, per mode',_grid('1fr 1fr 1fr 1fr 1fr',c,620),
 'Redrawn in our words from Table 2 (p. 228). Each column is one mode; read down to follow the chain activity → process → change → outcome. The processes are hypothetical (not directly observed).')

# ---------- ICAP Figure 2 (p. 230) Menekse et al. 2013 ----------
def _bars(groups,series,cols,ymax,ylab,yt,h=230,unit=''):
    W=470;x0=50;y0=h-60;ph=y0-20;gw=(W-x0-20)/len(groups);bw=min(34,gw/(len(series)+1.2))
    s='<svg viewBox="0 0 %d %d" style="width:100%%;max-width:560px;display:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'%(W,h)
    for t in yt:
        y=y0-ph*t/ymax;s+='<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="#eee7da"/><text x="%d" y="%.1f" text-anchor="end" font-size="11" fill="#6b7280">%s%s</text>'%(x0,y,W-10,y,x0-6,y+4,t,unit)
    s+='<text x="14" y="%d" font-size="11" fill="#6b7280" transform="rotate(-90 14 %d)" text-anchor="middle">%s</text>'%(y0/2+10,y0/2+10,ylab)
    for gi,(g,vals) in enumerate(groups):
        gx=x0+gi*gw+(gw-bw*len(series))/2
        for si,v in enumerate(vals):
            bh=ph*v/ymax;x=gx+si*bw
            s+='<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="3" fill="%s"/>'%(x+2,y0-bh,bw-4,bh,cols[si])
            s+='<text x="%.1f" y="%.1f" text-anchor="middle" font-size="10" fill="#2b2f3a">%s</text>'%(x+bw/2,y0-bh-4,('%g'%v))
        s+='<text x="%.1f" y="%d" text-anchor="middle" font-size="11.5" font-weight="700" fill="#34466b">%s</text>'%(x0+gi*gw+gw/2,y0+18,g)
    lx=x0;ly=h-26
    for si,n in enumerate(series):
        wdt=16+len(n)*6.4+16
        if lx+wdt>W: lx=x0;ly+=17
        s+='<rect x="%d" y="%d" width="12" height="12" rx="2" fill="%s"/><text x="%d" y="%d" font-size="11.5" fill="#2b2f3a">%s</text>'%(lx,ly-10,cols[si],lx+16,ly,n);lx+=wdt
    return s+'</svg>'
FIGS['icapF2']=_wrap('icapF2','📈 Figure 2 · Pretest and posttest by mode (Menekse et al., 2013)',
 _bars([('Passive',[52,55]),('Active',[51,62]),('Constructive',[53,73]),('Interactive',[52,82])],['Pretest','Posttest'],['#9aa1ad','#c9a96e'],100,'% correct',[0,20,40,60,80,100],h=260,unit='%'),
 'Redrawn from Figure 2 (p. 230); bar heights read approximately from the graph. Pretests are alike; posttests rise step by step from passive to interactive, about 8 to 10 points per mode (p. 229).')

# ---------- ICAP Figure 3 (p. 230) Coleman et al. 1997 ----------
FIGS['icapF3']=_wrap('icapF3','📈 Figure 3 · Transfer by role (Coleman, Brown & Rivkin, 1997)',
 _bars([('Near 1 (max 10)',[5.7,6.4,7.1]),('Near 2 (max 10)',[4.3,5.2,6.5]),('Far (max 3)',[1.4,1.7,2.3])],['Listen (passive)','Summarize (active)','Explain (constructive)'],['#9aa1ad','#c9a96e','#2f8a57'],8,'number correct',[0,2,4,6,8],h=270),
 'Redrawn from Figure 3 (p. 230); bar heights read approximately from the graph. On every test, explaining beat summarizing, which beat listening.')

# ---------- ICAP Tables 3 to 6 (pp. 231–234) ----------
def _pairs(key,title,rows,cap):
    c=[_cell('Comparison','#faf7f1','#34466b',True),_cell('Finding','#faf7f1','#34466b',True),_cell('Study','#faf7f1','#34466b',True)]
    for a,op,b,f,st in rows:
        cmp=_mode(a)+(' <b>%s</b> '%op)+_mode(b)
        c+=[_cell(cmp),_cell(f),_cell(st,'#fff','#6b7280')]
    return _wrap(key,title,_grid('1.15fr 2fr 1.1fr',c,600),cap)
_n='Same-mode pairs (=) are where ICAP predicts no difference.'
FIGS['icapT3']=_pairs('icapT3','📊 Table 3 · Note taking in different modes',[
 ('A','>','P','Underlining the key sentence beats only reading','Rickards &amp; Friedman, 1978'),
 ('A','>','P','Taking notes beats no notes, for far transfer','Peper &amp; Mayer, 1986'),
 ('A','=','A','Highlighting equals copy-pasting notes','Bauer &amp; Koedinger, 2007'),
 ('A','=','A','Summarizing after each segment equals throughout','Peper &amp; Mayer, 1986'),
 ('C','>','P','Notes in an online notepad beat no notes (a correlation)','Trafton &amp; Trickett, 2001'),
 ('C','>','A','Free-form notes beat cut-and-paste notes','Bauer &amp; Koedinger, 2007'),
 ('I','vs','C','Better notes together, but no learning difference (small sample)','Kam et al., 2005')],
 'Redrawn in our words from Table 3 (p. 231). '+_n+' Other pairs: "no known studies".')
FIGS['icapT4']=_pairs('icapT4','📊 Table 4 · Concept mapping in different modes',[
 ('A','>','P','Copying a map beats reading it','Willerman &amp; Mac Harg, 1991'),
 ('C','>','P','Correcting a map beats reading text','Chang, Sung &amp; Chen, 2002'),
 ('C','>','P','Maps plus lecture beat lecture only (higher-level material, low prior knowledge)','Schmid &amp; Telaro, 1990'),
 ('C','>','P','Building maps beats studying with whole-class discussion','Chularut &amp; DeBacker, 2004; Guastello et al., 2000'),
 ('C','>','A','Generating link labels beats selecting them','Yin et al., 2005'),
 ('I','>','P','Lecture plus building a map together beats lecture','Czerniak &amp; Haney, 1998'),
 ('I','>','C','Building maps together beats building alone','Czerniak &amp; Haney, 1998; Okebukola &amp; Jegede, 1988'),
 ('I','=','I','Together with or without two extra resources: no difference','van Boxtel et al., 2000')],
 'Redrawn in our words from Table 4 (p. 231). '+_n+' The authors count whole-class discussion as passive for most students, who only listen.')
FIGS['icapT5']=_pairs('icapT5','📊 Table 5 · Self-explaining in different modes',[
 ('A','>','P','Explaining by choosing from a menu beats only studying the example','Conati &amp; VanLehn, 2000'),
 ('C','>','P','Explaining sentences beats repeating them','O\'Reilly et al., 1998'),
 ('C','>','P','Rereading with self-explaining beats rereading only','Griffin et al., 2008'),
 ('C','>','P','Prompted self-explaining beats rereading twice','Chi et al., 1994'),
 ('C','>','P','Explaining another\'s solution beats watching it','Pine &amp; Messer, 2000'),
 ('C','>','P','Incomplete worked examples beat complete ones','Atkinson et al., 2003; Stark, 1999'),
 ('C','=','C','Explaining your own answers equals explaining others\'','Pillow et al., 2002'),
 ('I','>','C','In groups, explaining others\' contributions beats explaining only your own','Kramarski &amp; Dudai, 2009'),
 ('I','>','C','Explaining with a partner beats explaining alone','Hausmann et al., 2008')],
 'Redrawn in our words from Table 5 (p. 232). '+_n+' The text calls repeating sentences active, although the table places O\'Reilly et al. in the passive column.')
FIGS['icapT6']=_pairs('icapT6','📊 Table 6 · Classroom studies',[
 ('A','>','P','Scaffolded partial notes beat a full handout','Russell et al., 1983'),
 ('C','>','P','Building concept maps beats whole-class discussion','Chularut &amp; DeBacker, 2004; Guastello et al., 2000'),
 ('C','>','A','Problem solving plus guided prompts, or plus compare and contrast, beats solving alone','Whitten, 2011; Docktor et al., 2010'),
 ('I','>','P','Cooperative groups, or peer discussion with feedback, beat a traditional lecture','Ebert-May et al., 1997; Deslauriers et al., 2011'),
 ('I','>','P','Discussing cause and effect with a peer beats watching the teacher do it','Hendricks, 2001'),
 ('I','>','A','Peer tutoring beats guided notes; jigsaw groups beat gathering information alone','Mastropieri et al., 2003; Doymus, 2008'),
 ('I','>','A','Generating with a partner beats selecting with a partner','Zhang &amp; Linn, 2013'),
 ('I','>','C','Self-explaining plus feedback from peers beats self-explaining alone','Kramarski &amp; Dudai, 2009')],
 'Redrawn in our words from Table 6 (p. 234). Classroom interventions that mix activities are classified by their highest mode.')
# at a glance, for the recap
c=[_cell('Activity','#faf7f1','#34466b',True),_cell('Pattern in the table','#faf7f1','#34466b',True)]
for a,b in [('📝 Note taking (Table 3)','A beats P; C beats P and A; same-mode pairs tie; I vs C: better notes, no learning difference'),
            ('🗺️ Concept mapping (Table 4)','A beats P; C beats P and A; I beats P and C; two interactive versions tie'),
            ('💬 Self-explaining (Table 5)','A beats P; C beats P (many studies); I beats C; two constructive versions tie'),
            ('🏫 Classroom studies (Table 6)','Every higher mode beats the lower mode it was compared with')]:
    c+=[_cell(a,'#faf7f1','#34466b',True),_cell(b)]
FIGS['icapT36']=_wrap('icapT36','📊 Tables 3 to 6 at a glance',_grid('1fr 2.2fr',c,480),'Our summary of Tables 3 to 6 (pp. 231–234). P = passive, A = active, C = constructive, I = interactive. Many cells say "no known studies".')

# ---------- Brod Table 1 (p. 1298) ----------
_BT=[('Concept mapping','FFFI'),('Explaining','FFMM'),('Predicting','FFFF'),('Questioning','FMMU'),('Testing','FFFF'),('Drawing','FFUU')]
_BC={'F':('Favorable','#2f8a57','#e2f1e6'),'M':('Mixed','#a8854a','#f6eedd'),'U':('Unfavorable','#c0392b','#fbecea'),'I':('Insufficient','#7d8799','#f1f2f4')}
def _btab(key,names=None,title='📊 Table 1 · Evidence per strategy and age group (Brod, 2021)',cap=None):
    rows=[r for r in _BT if names is None or r[0] in names]
    c=[_cell('Strategy','#faf7f1','#34466b',True)]+[_cell(h,'#faf7f1','#34466b',True,'center') for h in ['University','Secondary school','Grades 4–5','Below grade 4']]
    for n,v in rows:
        c+=[_cell(n,'#faf7f1','#34466b',True)]+[_cell(_BC[x][0],_BC[x][2],_BC[x][1],True,'center') for x in v]
    return _wrap(key,title,_grid('1.2fr 1fr 1fr 1fr 1fr',c,540),cap or 'Redrawn from Table 1 (p. 1298). Favorable = the evidence shows a benefit; mixed = some studies do, some do not; unfavorable = evidence that it does not help; insufficient = too little evidence. Brod calls the table tentative.')
FIGS['glsT1']=_btab('glsT1')
FIGS['glsT1map']=_btab('glsT1map',['Concept mapping'],'📊 Table 1, the concept-mapping row',"Row from Table 1 (p. 1298): favorable from grade 4 upwards; below grade 4 there is too little evidence.")
FIGS['glsT1expl']=_btab('glsT1expl',['Explaining'],'📊 Table 1, the explaining row','Row from Table 1 (p. 1298): favorable at university and secondary school, mixed in the younger groups.')
FIGS['glsT1early']=_btab('glsT1early',['Predicting','Testing'],'📊 Table 1, the predicting and testing rows','Rows from Table 1 (p. 1298): the only two strategies that are favorable in every age group.')
FIGS['glsT1late']=_btab('glsT1late',['Questioning','Drawing'],'📊 Table 1, the questioning and drawing rows','Rows from Table 1 (p. 1298): favorable at university, then mixed or unfavorable as learners get younger.')

# ---------- Gerbier & Toppino Figure 1 (p. 50) ----------
def _fig1():
    s='<svg viewBox="0 0 640 250" style="width:100%;max-width:640px;min-width:520px;display:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'
    s+='<text x="14" y="22" font-size="12" font-weight="700" fill="#34466b">Design 1 · one session: vary how many other items come between two presentations</text>'
    s+='<rect x="14" y="34" width="430" height="46" rx="10" fill="#faf7f1" stroke="#c9cfd9"/>'
    seq='A A B C B D E F D C F G E'.split();x=34
    for i,t in enumerate(seq):
        s+='<text x="%d" y="62" font-size="15" font-weight="700" fill="%s" font-family="monospace">%s</text>'%(x,'#c0392b' if t=='A' else '#2b2f3a',t);x+=31
    s+='<path d="M38 70 L62 70" stroke="#c0392b" stroke-width="3"/><text x="38" y="94" font-size="10.5" fill="#c0392b">A: massed (lag 0)</text>'
    s+='<path d="M93 70 L155 70" stroke="#34466b" stroke-width="3"/><text x="160" y="94" font-size="10.5" fill="#34466b">C: spaced (several items between)</text>'
    s+='<path d="M452 57 L500 57" stroke="#9aa1ad" stroke-width="3" marker-end="url(#ar)"/><rect x="508" y="36" width="118" height="42" rx="10" fill="#e3ecf7" stroke="#34466b"/><text x="567" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#34466b">Retention test</text>'
    s+='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#9aa1ad"/></marker></defs>'
    s+='<text x="14" y="132" font-size="12" font-weight="700" fill="#34466b">Design 2 · two sessions: vary the interval (lag) between them</text>'
    s+='<rect x="14" y="144" width="170" height="42" rx="10" fill="#faf7f1" stroke="#c9cfd9"/><text x="99" y="170" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="#2b2f3a">A B C D E F G</text>'
    s+='<path d="M190 165 L266 165" stroke="#2b2f3a" stroke-width="4" marker-end="url(#ar)"/><text x="228" y="157" text-anchor="middle" font-size="10.5" fill="#2b2f3a">the lag</text>'
    s+='<rect x="274" y="144" width="170" height="42" rx="10" fill="#faf7f1" stroke="#c9cfd9"/><text x="359" y="170" text-anchor="middle" font-size="13" font-weight="700" font-family="monospace" fill="#2b2f3a">C F B A G D E</text>'
    s+='<path d="M452 165 L500 165" stroke="#9aa1ad" stroke-width="3" marker-end="url(#ar)"/><rect x="508" y="144" width="118" height="42" rx="10" fill="#e3ecf7" stroke="#34466b"/><text x="567" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#34466b">Retention test</text>'
    s+='<path d="M14 204 L14 212 L444 212 L444 204" fill="none" stroke="#6b7280"/><text x="229" y="230" text-anchor="middle" font-size="11" fill="#6b7280">learning phase</text><text x="567" y="230" text-anchor="middle" font-size="11" fill="#6b7280">after the retention interval</text>'
    return s+'</svg>'
FIGS['dpF1']=_wrap('dpF1','📐 Figure 1 · The two ways spacing is studied',_fig1(),
 'Redrawn from Figure 1 (p. 50). Letters are study items. Top: in one session, item A repeats at once (massed) while other items repeat after others in between (spaced). Bottom: the same items are studied in two sessions, and the interval between them is varied. Then a retention test follows.')

# ---------- Gerbier & Toppino Figure 2 (p. 53), based on Cepeda et al. (2008) ----------
_F2=[('7 days','#2f8a57','',[(0,88),(1,97),(2,95),(7,94),(21,93.5),(105,81)],1),
     ('35 days','#34466b','6 4',[(0,52),(1,69),(3,74),(7,80),(11,82),(21,76),(105,59)],11),
     ('70 days','#a8854a','3 3',[(0,29),(1,42),(7,60),(14,51.5),(21,61),(105,42)],21),
     ('350 days','#c0392b','1 3',[(0,12.5),(1,12.5),(7,15),(21,22),(35,20),(70,20.5),(105,13.5)],21)]
def _fig2(h=344):
    W=470;x0=48;x1=455;y0=h-80;y1=14
    X=lambda d:x0+(x1-x0)*d/120;Y=lambda v:y0-(y0-y1)*v/100
    s='<svg viewBox="0 0 %d %d" style="width:100%%;max-width:560px;display:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'%(W,h)
    for v in range(0,101,20): s+='<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="#eee7da"/><text x="%d" y="%.1f" text-anchor="end" font-size="11" fill="#6b7280">%d</text>'%(x0,Y(v),x1,Y(v),x0-6,Y(v)+4,v)
    for d in range(0,121,20): s+='<text x="%.1f" y="%d" text-anchor="middle" font-size="11" fill="#6b7280">%d</text>'%(X(d),y0+16,d)
    s+='<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#9aa1ad"/>'%(x0,y0,x1,y0)
    s+='<text x="%d" y="%d" text-anchor="middle" font-size="11.5" fill="#2b2f3a">Lag: days between the two study sessions</text>'%((x0+x1)/2,y0+32)
    s+='<text x="16" y="%d" font-size="11.5" fill="#2b2f3a" transform="rotate(-90 16 %d)" text-anchor="middle">%% correct recall</text>'%((y0+y1)/2,(y0+y1)/2)
    for n,col,da,pts,best in _F2:
        s+='<polyline points="%s" fill="none" stroke="%s" stroke-width="2.4" stroke-dasharray="%s"/>'%(' '.join('%.1f,%.1f'%(X(d),Y(v)) for d,v in pts),col,da)
        for d,v in pts: s+='<circle cx="%.1f" cy="%.1f" r="%s" fill="%s"/>'%(X(d),Y(v),'5' if d==best else '3',col)
    y=h-30;s+='<text x="%d" y="%d" font-size="11.5" font-weight="700" fill="#34466b">Test after:</text>'%(x0-30,y+4)
    for i,(n,col,da,pts,best) in enumerate(_F2):
        x=x0+58+i*90;s+='<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="%s" stroke-width="2.6" stroke-dasharray="%s"/><text x="%d" y="%d" font-size="11.5" fill="#2b2f3a">%s</text>'%(x,y,x+24,y,col,da,x+29,y+4,n)
    s+='<text x="%d" y="%d" font-size="10.5" fill="#6b7280">Big dot = the highest point of each line</text>'%(x0-30,h-6)
    return s+'</svg>'
FIGS['dpF2']=_wrap('dpF2','📈 Figure 2 · Recall by lag, one line per retention interval (Cepeda et al., 2008)',_fig2(),
 'Redrawn from Figure 2 (p. 53), which is based on Cepeda et al. (2008); points read approximately from the graph. How to read it: each line is one test delay. Every line rises from lag 0 to a peak and then declines (the inverted U). The peak moves to longer lags as the test delay grows: about 1 day for a 7-day test, about 21 days for a 350-day test. Lines for longer delays sit lower.')

# ---------- placement ----------
def _put(S,i,j,key):
    lab,html=S[i]['cards'][j];f=FIGS[key]
    if '<b>Typical exam shapes:</b>' in html: html=html.replace('<b>Typical exam shapes:</b>',f+'<b>Typical exam shapes:</b>',1)
    elif '<span class="soth">' in html: html=html.replace('<span class="soth">',f+'<span class="soth">',1)
    else: html=html[:html.rfind('</p>')]+f+html[html.rfind('</p>'):]
    S[i]['cards'][j]=(lab,html)
_R=lambda S,i:len(S[i]['cards'])-1
for S,i,j,k in [(STEPS,1,4,'icapT1'),(STEPS,1,None,'icapT1'),(STEPS,3,1,'icapT2'),(STEPS,3,None,'icapT2'),
                (STEPS,4,1,'icapF2'),(STEPS,4,2,'icapF3'),(STEPS,4,None,'icapF2'),
                (STEPS,5,1,'icapT3'),(STEPS,5,2,'icapT4'),(STEPS,5,3,'icapT5'),(STEPS,5,4,'icapT6'),(STEPS,5,None,'icapT36'),
                (STEPS2,0,4,'glsT1'),(STEPS2,0,None,'glsT1'),(STEPS2,2,2,'glsT1map'),(STEPS2,2,None,'glsT1map'),
                (STEPS2,3,4,'glsT1expl'),(STEPS2,3,None,'glsT1expl'),(STEPS2,4,None,'glsT1early'),(STEPS2,4,3,'glsT1early'),
                (STEPS2,5,4,'glsT1late'),(STEPS2,5,None,'glsT1late'),(STEPS2,6,1,'glsT1'),(STEPS2,6,None,'glsT1'),
                (STEPS3,0,2,'dpF1'),(STEPS3,0,None,'dpF1'),(STEPS3,4,3,'dpF2'),(STEPS3,4,None,'dpF2')]:
    _put(S,i,_R(S,i) if j is None else j,k)
