import re,os
exec(open('r1_cards.py',encoding='utf-8').read())
for _f in ['r2_cards.py','r2_end.py','r3_cards.py','r3_end.py']:
    if os.path.exists(_f): exec(open(_f,encoding='utf-8').read())
exec(open('r1_end.py',encoding='utf-8').read())

def VIS(img,title,note,portrait=False):
    mw='520px' if portrait else '100%'
    return ('<div class="vsum" style="background:#fff;border:2px solid var(--gold);border-radius:16px;padding:14px 16px;margin:14px 0">'
     '<div class="eyebrow">🖼️ The whole article on one page</div><h3 style="margin:.2em 0 .5em">'+title+'</h3>'
     '<a href="visuals/'+img+'" target="_blank" rel="noopener" title="Open full screen"><img src="visuals/'+img+'" alt="One-page visual summary: '+title+'" loading="lazy" style="display:block;width:100%;max-width:'+mw+';margin:0 auto;border-radius:12px;border:1px solid var(--line)"></a>'
     '<p class="mini" style="margin:.6em 0 0">'+note+' · <a href="visuals/'+img+'" target="_blank" rel="noopener">Open full screen</a> · <a href="visuals/'+img+'" download>Download to print</a></p></div>')
VERDICT+=VIS('t5_r1_inference_making.jpg','Stimulating inference-making in beginning readers (van Zeijts et al., 2024)','Made in Gemini; key numbers checked against the article (Table 4: free recall 0.30 vs 0.36 reading, 0.29 vs 0.38 listening). In Experiment 3 the questioning and no-questioning children were different groups')
if 'VERDICT2' in dir(): VERDICT2+=VIS('t5_r2_ilc_framework.jpg','The iLC framework: inference skills through visual narratives (Kendeou et al., 2020)','Made in Gemini; checked against the article (24 modules, 12 fiction and 12 non-fiction; elaborators and paraphrasers)',True)
if 'VERDICT3' in dir(): VERDICT3+=VIS('t5_r3_audio_support_dyslexia.jpg','Audio-support and dyslexia in reading comprehension (Knoop-van Campen et al., 2022)','Made in Gemini; checked against the article (35 students analysed: 18 with dyslexia, 17 controls; mean age 13.20)')
exec(open('figs.py',encoding='utf-8').read())
PLACE([(STEPS,3,4,'zF1'),(STEPS,4,3,'zT1'),(STEPS,4,None,'zT1'),(STEPS,5,3,'zT2'),(STEPS,5,None,'zT2'),
       (STEPS,6,2,'zF2'),(STEPS,6,3,'zT3'),(STEPS,6,4,'zT4'),(STEPS,6,None,'zT4'),
       (STEPS2,1,4,'iF1'),(STEPS2,1,None,'iF1'),(STEPS2,5,2,'iF2'),(STEPS2,5,4,'iT1'),(STEPS2,5,None,'iT1'),(STEPS2,6,3,'iF3'),(STEPS2,6,None,'iF3'),
       (STEPS3,3,4,'kT1'),(STEPS3,3,None,'kT1'),(STEPS3,4,1,'kF1'),(STEPS3,4,4,'kF2'),(STEPS3,4,None,'kF1'),
       (STEPS3,5,2,'kF3'),(STEPS3,5,4,'kT3'),(STEPS3,5,None,'kF3'),(STEPS3,6,1,'kT3')])
TERMS=[('<b>Inference-making</b>','infm'),('<b>text-connecting inference</b>','tcon5'),('<b>gap-filling inference</b>','gapf'),('<b>decoding</b>','deco'),('<b>Simple View of Reading</b>','svr'),('<b>inferential Language Comprehension (iLC) framework</b>','iLC'),('<b>cognitive load</b>','cload'),('<b>Cognitive load</b>','cload'),('<b>Within-subjects</b>','wsub'),('<b>between-subjects</b>','bsub'),('<b>transparent orthography</b>','orth'),('<b>Visual narratives</b>','vnar'),('<b>situation model</b>','situ'),('<b>Activation</b>','actv'),('<b>Integration</b>','intg'),('<b>Scaffolding</b>','scaf'),('<b>Standards of coherence</b>','stdc'),('<b>front-end processes</b>','fend'),('<b>back-end process</b>','bend'),('<b>affordance</b>','afford'),('<b>Dyslexia</b>','dysl'),('<b>Audio-support</b>','auds'),('<b>selective reading</b>','selr'),('<b>intensive reading</b>','intr'),('<b>disparity score</b>','disp'),('<b>areas of interest (AOIs)</b>','aoi'),('<b>ceiling effects</b>','ceil')]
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
body+=panel('r-inf','Reading 1 of 3 · Article (three experiments) · Reading versus listening','Stimulating inference-making when reading and listening','van Zeijts, B. E. J., Ganushchak, L. Y., de Koning, B. B., &amp; Tabbers, H. K. (2024). Stimulating inference-making in second grade children when reading and listening to narrative texts. <i>Reading and Writing, 37</i>, 2201–2227.',STEPS,VERDICT,END)
if 'STEPS2' in dir(): body+=panel('r-ilc','Reading 2 of 3 · Article (theoretical framework) · Inference across media','The iLC framework and visual narratives','Kendeou, P., McMaster, K. L., Butterfuss, R., Kim, J., Bresina, B., &amp; Wagner, K. (2020). The Inferential Language Comprehension (iLC) framework: Supporting children’s comprehension of visual narratives. <i>Topics in Cognitive Science, 12</i>, 256–273.',STEPS2,VERDICT2,END2)
if 'STEPS3' in dir(): body+=panel('r-aud','Reading 3 of 3 · Article (eye-tracking study) · Audio-support','Audio-support and dyslexia','Knoop-van Campen, C. A. N., ter Doest, D., Verhoeven, L., &amp; Segers, E. (2022). The effect of audio-support on strategy, time, and performance on reading comprehension in secondary school students with dyslexia. <i>Annals of Dyslexia, 72</i>, 341–360.',STEPS3,VERDICT3,END3)
body+='\n<div id="readingPanels"></div>\n</main></div>\n'
open('body.html','w',encoding='utf-8').write(body)
ALL=STEPS+(STEPS2 if 'STEPS2' in dir() else [])+(STEPS3 if 'STEPS3' in dir() else [])
for d in ALL: assert '—' not in str(d), ('em dash',d['t'])
print('steps',len(ALL),'words',len(re.sub(r'<[^>]+>',' ',''.join(c if isinstance(c,str) else c[1] for d in ALL for c in d['cards'])).split()))
