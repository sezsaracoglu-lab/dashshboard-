import re,os
exec(open('r1_cards.py',encoding='utf-8').read())
for _f in ['r2_cards.py','r2_end.py','r3_cards.py','r3_end.py']:
    if os.path.exists(_f): exec(open(_f,encoding='utf-8').read())
exec(open('r1_end.py',encoding='utf-8').read())
exec(open('figs.py',encoding='utf-8').read())
PLACE([(STEPS2,0,4,'cY1'),(STEPS2,0,None,'cY1'),(STEPS2,3,1,'cY2'),(STEPS2,3,4,'cY3'),(STEPS2,3,None,'cY3'),(STEPS2,4,2,'cY4'),(STEPS2,4,None,'cY4'),(STEPS3,2,3,'cK1'),(STEPS3,2,None,'cK1'),(STEPS3,3,2,'cK2'),(STEPS3,3,None,'cK2'),(STEPS3,5,2,'cK3'),(STEPS3,5,None,'cK3')])
PLACE([(STEPS,1,1,'cT1'),(STEPS,1,None,'cT1'),(STEPS,2,4,'cT2'),(STEPS,2,None,'cT2'),(STEPS,4,1,'cT3'),(STEPS,5,1,'cT4'),(STEPS,5,None,'cT4')])
TERMS=[('<b>social constructivist</b>','socc'),('<b>near transfer</b>','near'),('<b>far transfer</b>','far'),('<b>negative transfer</b>','neg'),('<b>hoped-for transfer</b>','hope'),('<b>far transfer</b>','far'),('<b>cognitive apprenticeship</b>','capp'),('<b>Low road</b>','lowr'),('<b>High road</b>','highr'),('<b>Hugging</b>','hug'),('<b>Bridging</b>','brdg'),('<b>schemas</b>','schm'),('<b>In situ</b>','situ'),('<b>legitimate peripheral participation</b>','lpp'),('<b>Self-directed learning</b>','sdl'),('<b>human resource development</b>','hrd'),('<b>Training inputs</b>','tinp'),('<b>Overlearning</b>','ovl'),('<b>principles theory</b>','prt'),('<b>positive feedback</b>','cnsq'),('<b>goal cues</b>','sitc'),('<b>Congruence</b>','cong'),('<b>non-routine problems</b>','adx'),('<b>preparation for future learning (PFL)</b>','pfl'),('<b>Content</b>','dist'),('<b>Deep structure</b>','deep'),('<b>transfer-appropriate processing</b>','tap'),('<b>affordance</b>','aff'),('<b>overzealous transfer</b>','ozt'),('<b>Overzealous transfer</b>','ozt'),('<b>conceptually-explicit simulation</b>','capp2'),('<b>guided-discovery learning</b>','gdl'),('<b>sequestered problem solving</b>','dyna'),('<b>test-enhanced learning</b>','tel')]
def tm(html):
    for a,g in TERMS:
        if a in html: html=html.replace(a,a.replace('<b>','<b class="tm" data-g="%s">'%g),1)
    return html
def step(n,d):
    labels='|'.join(l for l,_ in d['cards'][1:]).replace('"','&quot;')
    cards=d['cards'][0]+''.join((c if c.lstrip().startswith('<p') else '<p>'+c+'</p>') for _,c in d['cards'][1:])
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
body+=panel('r-ha','Reading 1 of 3 · Review article · The map','Transfer of learning and teaching: transfer theories and effective instructional practices','Hajian, S. (2019). Transfer of learning and teaching: A review of transfer theories and effective instructional practices. <i>IAFOR Journal of Education, 7</i>(1), 93–111.',STEPS,VERDICT,END)
body+=panel('r-ym','Reading 2 of 3 · Theory review · The workplace','Theories supporting transfer of training','Yamnill, S., &amp; McLean, G. N. (2001). Theories supporting transfer of training. <i>Human Resource Development Quarterly, 12</i>(2), 195–208.',STEPS2,VERDICT2,END2)
body+=panel('r-ck','Reading 3 of 3 · Review · The expert','Beyond the tensions within transfer theories: implications for adaptive expertise in the health professions','Cheung, J. J. H., &amp; Kulasegaram, K. M. (2022). Beyond the tensions within transfer theories: Implications for adaptive expertise in the health professions. <i>Advances in Health Sciences Education, 27</i>(5), 1293–1315.',STEPS3,VERDICT3,END3)
body+='\n<div id="readingPanels"></div>\n</main></div>\n'
open('body.html','w',encoding='utf-8').write(body)
ALL=STEPS+(STEPS2 if 'STEPS2' in dir() else [])+(STEPS3 if 'STEPS3' in dir() else [])
for d in ALL: assert '—' not in str(d), ('em dash',d['t'])
print('steps',len(ALL),'words',len(re.sub(r'<[^>]+>',' ',''.join(c if isinstance(c,str) else c[1] for d in ALL for c in d['cards'])).split()))
