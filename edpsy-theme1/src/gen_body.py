import re,os
exec(open('r1_cards.py',encoding='utf-8').read())
for _f in ['r2_cards.py','r2_end.py','r3_cards.py','r3_end.py']:
    if os.path.exists(_f): exec(open(_f,encoding='utf-8').read())
exec(open('figs.py',encoding='utf-8').read())
exec(open('r1_end.py',encoding='utf-8').read())
TERMS=[('<b>overt behaviours</b>','ovb'),('<b>Passive</b>','pas'),('<b>Active</b>','act'),('<b>Constructive</b>','con'),('<b>Interactive</b>','int'),('<b>passive</b>','pas'),('<b>active</b>','act'),('<b>constructive</b>','con'),('<b>interactive</b>','int'),('<b>schema</b>','schema'),('<b>inert</b>','inert'),('<b>individual dialogue</b>','indd'),('<b>concept map</b>','cmap'),('<b>Self-explaining</b>','self'),('<b>ICAP hypothesis</b>','icap'),('<b>prior knowledge</b>','prk'),('<b>Production</b>','prod'),('<b>Mediation</b>','medd'),('<b>Utilization</b>','util'),('<b>Executive functions</b>','ef'),('<b>Metacognition</b>','meta'),('<b>effect size in SDs</b>','es'),('<b>Practice testing</b>','ptest'),('<b>file-drawer problem</b>','fde'),('<b>Distributed practice</b>','dist'),('<b>spacing effect</b>','spe'),('<b>lag</b>','lag'),('<b>retention interval</b>','ri'),('<b>Priming</b>','prim'),('<b>Repetition suppression</b>','rsup'),('<b>consolidation</b>','cons'),('<b>Study-phase retrieval</b>','spr'),('<b>expanding schedule</b>','exp')]
def tm(html):
    for a,g in TERMS:
        if a in html: html=html.replace(a,a.replace('<b>','<b class="tm" data-g="%s">'%g),1)
    return html
def step(n,d):
    labels='|'.join(l for l,_ in d['cards'][1:]).replace('"','&quot;')
    cards=d['cards'][0]+''.join(c for _,c in d['cards'][1:])
    sid=d['scene'];out=sid.replace('Scene','Out')
    guide='<div class="qguide"><b>🎮 How to play</b><ol>'+''.join('<li>'+g+'</li>' for g in d['guide'])+'</ol></div>'
    w,r=d['trap']
    return f'''<section class="step" data-v2="1" data-t="{d['t']}">
  <div class="shead"><div class="snum">STEP<b>{n}</b></div><div><div class="k">{d['k']}</div><h2>{d['h2']}</h2></div></div>
  <div class="vq">❓ <b>This step answers:</b> {d['vq']}</div>
  <div class="scr">
<figure class="fig"><svg viewBox="0 0 640 506" id="{sid}" role="img" aria-label="{d['t']} (interactive)"></svg>{guide}<figcaption>{d['cap']}</figcaption></figure>
<div class="teach" data-lbl="{labels}"><div class="out" id="{out}" style="margin:0 0 12px"></div>{tm(cards)}<div class="trapb"><b>⚠ The trap</b><span class="w">✗ {w}</span><span class="r">✓ {r}</span></div></div></div>
'''
exec(open('side.py',encoding='utf-8').read())
def panel(rid,eye,h1,cite,steps,ver,end):
    b='\n<!-- ================= '+h1.upper()+' ================= -->\n<section class="panel" id="p-'+rid+'">\n<div class="eyebrow">'+eye+'</div>\n<h1>'+h1+'</h1>\n<p class="cite">'+cite+'</p>\n<div class="rail" data-walk="'+rid+'"></div>\n<div class="walk" id="w-'+rid+'">\n'
    for i,d in enumerate(steps):
        h=step(i+1,d)
        if i==len(steps)-1: h+=ver+end+'\n'
        b+='\n<!-- '+str(i+1)+' '+d['t'].upper()+' -->\n'+h+'</section>\n'
    return b+'\n</div></section>\n'
k=SIDE.index('\n<!-- ================= READING 1')
body=SIDE[:k]

# one 20-question practice set per reading, linked at the end of each reading
_TEST={'icap':('t1r1','ICAP'),'gls':('t1r2','generative learning by age'),'dp':('t1r3','distributed practice')}
_panel0=panel
def panel(rid,eye,h1,cite,steps,ver,end):
    if rid in _TEST:
        sid,nm=_TEST[rid]
        end=end+'<a class="card" style="border:2px solid var(--gold);border-radius:16px;padding:14px 16px;background:#fff;text-decoration:none;color:inherit;display:block;margin:14px 0" href="../edpsy-exams/#'+sid+'"><div class="eyebrow">Test yourself on this reading · 20 questions</div><h3 style="margin:.2em 0">📝 Practice set: '+nm+'</h3><p class="mini">New exam-style questions on this reading only. Try each question first; the explanation and the page in the article appear after you answer.</p></a>'
    return _panel0(rid,eye,h1,cite,steps,ver,end)
body+=panel('icap','Reading 1 of 3 · Article (theoretical framework with a review of evidence) · Modes of engagement','The ICAP framework','Chi, M. T. H., &amp; Wylie, R. (2014). The ICAP framework: Linking cognitive engagement to active learning outcomes. <i>Educational Psychologist, 49</i>(4), 219–243.',STEPS,VERDICT,END)
if 'STEPS2' in dir(): body+=panel('gls','Reading 2 of 3 · Review · Six generative strategies across ages','Generative learning by age','Brod, G. (2021). Generative learning: Which strategies for what age? <i>Educational Psychology Review, 33</i>, 1295–1318.',STEPS2,VERDICT2,END2)
if 'STEPS3' in dir(): body+=panel('dp','Reading 3 of 3 · Review · From brain cells to classrooms','Distributed practice','Gerbier, E., &amp; Toppino, T. C. (2015). The effect of distributed practice: Neuroscience, cognition, and education. <i>Trends in Neuroscience and Education, 4</i>, 49–59.',STEPS3,VERDICT3,END3)
body+='\n<div id="readingPanels"></div>\n</main></div>\n'
open('body.html','w',encoding='utf-8').write(body)
ALL=STEPS+(STEPS2 if 'STEPS2' in dir() else [])+(STEPS3 if 'STEPS3' in dir() else [])
for d in ALL: assert '—' not in str(d), ('em dash',d['t'])
print('steps',len(ALL),'words',len(re.sub(r'<[^>]+>',' ',''.join(c if isinstance(c,str) else c[1] for d in ALL for c in d['cards'])).split()))
