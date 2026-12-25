import re,os
exec(open('r1_cards.py',encoding='utf-8').read())
for _f in ['r2_cards.py','r2_end.py','r3_cards.py','r3_end.py']:
    if os.path.exists(_f): exec(open(_f,encoding='utf-8').read())
exec(open('r1_end.py',encoding='utf-8').read())
exec(open('figs.py',encoding='utf-8').read())
PLACE([(STEPS,0,2,'cT0'),(STEPS,0,None,'cT0'),(STEPS,1,2,'cF1'),(STEPS,1,None,'cF1'),(STEPS,2,4,'cT1'),(STEPS,2,None,'cT1'),(STEPS,4,3,'cT2'),(STEPS,4,None,'cT2'),(STEPS,5,4,'cF2'),(STEPS,5,None,'cF2')])
TERMS=[('<b>textbook chapter</b>','tbook'),('<b>anecdotes</b>','anec'),('<b>alignment</b>','align'),('<b>metacognition</b>','metac'),('<b>disposition</b>','disp'),('<b>item banks</b>','ibank'),('<b>adaptive tests</b>','adapt'),('<b>scaffolding</b>','scaff'),('<b>transfer</b>','transf'),('<b>self-efficacy</b>','seff'),('<b>informative feedback</b>','infb'),('<b>objectively scored</b>','objs'),('<b>internal attributions</b>','iattr'),('<b>Learning standards</b>','lstd'),('<b>high-stakes test</b>','hst'),('<b>No Child Left Behind (NCLB)</b>','nclb'),('<b>adequate yearly progress (AYP)</b>','ayp'),('<b>Every Student Succeeds Act (ESSA)</b>','essa'),('<b>teaching to the test</b>','ttt'),('<b>data literate</b>','dlit'),('<b>Assessment literacy</b>','alit'),('<b>reliability</b>','relia'),('<b>validity</b>','valid'),('<b>classroom assessment</b>','casmt')]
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
body+=panel('r-mc','Reading 1 of 3 · Textbook chapter · The big picture','The role of assessment in teaching and learning','McMillan, J. H. (2017). <i>Classroom assessment: Principles and practice that enhance student learning and motivation</i> (7th ed.), Chapter 1: The role of assessment in teaching and learning, pp. 1–14 (required part). Pearson.',STEPS,VERDICT,END)
body+='\n<div id="readingPanels"></div>\n</main></div>\n'
open('body.html','w',encoding='utf-8').write(body)
ALL=STEPS+(STEPS2 if 'STEPS2' in dir() else [])+(STEPS3 if 'STEPS3' in dir() else [])
for d in ALL: assert '—' not in str(d), ('em dash',d['t'])
print('steps',len(ALL),'words',len(re.sub(r'<[^>]+>',' ',''.join(c if isinstance(c,str) else c[1] for d in ALL for c in d['cards'])).split()))
