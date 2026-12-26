import re,os
exec(open('r1_cards.py',encoding='utf-8').read())
for _f in ['r2_cards.py','r2_end.py','r3_cards.py','r3_end.py']:
    if os.path.exists(_f): exec(open(_f,encoding='utf-8').read())
exec(open('r1_end.py',encoding='utf-8').read())
exec(open('figs.py',encoding='utf-8').read())

def VIS(img,title,note):
    return ('<div class="vsum" style="background:#fff;border:2px solid var(--gold);border-radius:16px;padding:14px 16px;margin:14px 0">'
     '<div class="eyebrow">🖼️ The whole reading on one page</div><h3 style="margin:.2em 0 .5em">'+title+'</h3>'
     '<a href="visuals/'+img+'" target="_blank" rel="noopener" title="Open full screen"><img src="visuals/'+img+'" alt="One-page visual summary: '+title+'" loading="lazy" style="display:block;width:100%;border-radius:12px;border:1px solid var(--line)"></a>'
     '<p class="mini" style="margin:.6em 0 0">'+note+' · <a href="visuals/'+img+'" target="_blank" rel="noopener">Open full screen</a> · <a href="visuals/'+img+'" download>Download to print</a></p></div>')
VIS6={1:VIS('t6_r1_inclusion_sen.jpg','Inclusion for children with SEN (Lambert &amp; Frederickson, 2023)','Made in Gemini; checked against the chapter (Table 4.1 meta-analyses; Kalambouka et al.: 23% positive, 53% neutral, 10% mixed, 15% negative; labels matter less than behaviour). Careful with the red "Impact on classmates" stamp: what is not supported is the fear that inclusion harms classmates; the reviews found neutral to positive effects, and these are not proof of cause'),
 2:VIS('t6_r2_contact_theory.jpg','The value of contact (McKay, 2018)','Made in Gemini; checked against the article (Pettigrew &amp; Tropp, 2006: effects highest when all four conditions are met, but positive outcomes possible with none, one or two). The bar chart has no numbers: its bar lengths are illustrative only'),
 3:VIS('t6_r3_contact_review.jpg','Contact and information in inclusive education (Rademaker et al., 2020)','Made in Gemini; checked against the review (55 studies; solely contact mainly non-significant; solely information 43% positive, 53% non-significant; contact plus information mainly positive; mediation by attitudes could not be studied)')}
VERDICT+=VIS6[1]
if 'VERDICT2' in dir(): VERDICT2+=VIS6[2]
if 'VERDICT3' in dir(): VERDICT3+=VIS6[3]
if 'VERDICT3' in dir(): VERDICT3+=VIS('t6_r3_contact_review_2.jpg','Contact and information: key exam concepts (Rademaker et al., 2020), second version','Made in Gemini; checked against the review (Table 4). Careful with the small grey numbers in brackets: contact only was 6% positive, 89% non-significant and 6% not reported; information only 43% positive, 53% non-significant; contact plus information 89% positive and 11% not reported (not "non-significant")')
PLACE([(STEPS,0,4,'cF1'),(STEPS,0,None,'cF1'),(STEPS,1,3,'cF2'),(STEPS,1,None,'cF2'),
       (STEPS,3,2,'cT1'),(STEPS,3,3,'cF3'),(STEPS,3,None,'cT1'),
       (STEPS,4,5,'cT2'),(STEPS,4,None,'cT2'),(STEPS,5,1,'cF4'),(STEPS,5,None,'cF4'),
       (STEPS,6,2,'cF5'),(STEPS,6,None,'cF5'),(STEPS,8,5,'cF6'),(STEPS,8,None,'cF6'),(STEPS,9,2,'cF7'),(STEPS,9,None,'cF7'),
       (STEPS2,1,5,'mF1'),(STEPS2,1,None,'mF1'),(STEPS3,1,4,'rF1'),(STEPS3,1,None,'rF1'),(STEPS3,2,2,'rF2'),(STEPS3,2,4,'rT1'),(STEPS3,2,None,'rF2'),
       (STEPS3,3,3,'rT2'),(STEPS3,3,None,'rT2'),(STEPS3,4,2,'rT3'),(STEPS3,4,None,'rT3')])
TERMS=[('<b>Special educational needs (SEN)</b>','sen'),('<b>mainstream</b>','mainst'),('<b>Integration</b>','integ'),('<b>inclusion</b>','incl'),('<b>continuum</b>','cont'),('<b>review chapter</b>','narr'),('<b>efficacy</b>','effic'),('<b>independent variable</b>','ivar'),('<b>narrative reviews</b>','narr'),('<b>meta-analysis</b>','meta'),('<b>effect size</b>','esz'),('<b>systematic review</b>','sysr'),('<b>bioecological model</b>','bioeco'),('<b>misguided mainstreaming</b>','mism'),('<b>high-incidence SEN</b>','hinc'),('<b>self-concept</b>','selfc'),('<b>social comparison theory</b>','scomp'),('<b>social participation</b>','spart'),('<b>theory of planned behaviour</b>','tpb'),('<b>subjective norm</b>','subn'),('<b>perceived behavioural control</b>','pbc'),('<b>intention</b>','intent'),('<b>in-group</b>','ingr'),('<b>decategorisation model</b>','decat'),('<b>intergroup contact model</b>','intgr'),('<b>generalises</b>','gener'),('<b>extended contact effect</b>','extc'),('<b>Imagined contact</b>','imgc'),('<b>self-fulfilling prophecy</b>','sfp'),('<b>Attribution theory</b>','attr'),('<b>Social exchange theory</b>','sext'),('<b>comparison level</b>','cmpl'),('<b>exchange relationships</b>','exch'),('<b>communal relationships</b>','comm'),('<b>adapted physical education (APE)</b>','ape'),('<b>contact theory</b>','ctheory'),('<b>meaningful contact</b>','meanc'),('<b>typical</b>','typc'),('<b>equity pedagogy</b>','eqp'),('<b>multi-ability curriculum</b>','multi'),('<b>jigsaw technique</b>','jigsaw'),('<b>social interdependence</b>','sinter'),('<b>Paralympic School Day (PSD)</b>','psd'),('<b>control group</b>','ctrl'),('<b>social participation</b>','socp'),('<b>attitude</b>','attd'),('<b>downward spiral</b>','spiral'),('<b>ingroup</b>','ingout'),('<b>confirmation bias</b>','confb'),('<b>mediate</b>','medi'),('<b>PRISMA</b>','prisma'),('<b>κ (kappa)</b>','kappa'),('<b>level of evidence</b>','loe'),('<b>experiential learning</b>','expl'),('<b>guided group discussions</b>','gdisc'),('<b>extrinsic motivation</b>','extrm'),('<b>intrinsic motivation</b>','intrm')]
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
body+=panel('r-inc','Reading 1 of 3 · Textbook chapter · The whole inclusion debate','Inclusion for children with special educational needs: How can psychology help?','Lambert, N., &amp; Frederickson, N. (2023). Inclusion for children with special educational needs: How can psychology help? Chapter 4 of an educational psychology textbook. https://doi.org/10.4324/9780429322815-6',STEPS,VERDICT,END)
if 'STEPS2' in dir(): body+=panel('r-con','Reading 2 of 3 · Article (theory to practice) · Contact theory','The value of contact','McKay, C. (2018). The value of contact: Unpacking Allport&#8217;s contact theory to support inclusive education. <i>Palaestra, 32</i>(1), 21–25.',STEPS2,VERDICT2,END2)
if 'STEPS3' in dir(): body+=panel('r-sys','Reading 3 of 3 · Systematic review · Contact and information','Applying contact theory in inclusive education','Rademaker, F., de Boer, A., Kupers, E., &amp; Minnaert, A. (2020). Applying the contact theory in inclusive education: A systematic review on the impact of contact and information on the social participation of students with disabilities. <i>Frontiers in Education, 5</i>, 602414.',STEPS3,VERDICT3,END3)
body+='\n<div id="readingPanels"></div>\n</main></div>\n'
open('body.html','w',encoding='utf-8').write(body)
ALL=STEPS+(STEPS2 if 'STEPS2' in dir() else [])+(STEPS3 if 'STEPS3' in dir() else [])
for d in ALL: assert '—' not in str(d), ('em dash',d['t'])
print('steps',len(ALL),'words',len(re.sub(r'<[^>]+>',' ',''.join(c if isinstance(c,str) else c[1] for d in ALL for c in d['cards'])).split()))
