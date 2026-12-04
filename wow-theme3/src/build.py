"""Builds wow-theme3/index.html from the platform standard (edpsy-theme2/index.html, as wow-theme2 does):
same head, styles, walk-through engine, scene kit and step layout; only the content files in this folder differ."""
import re,os
HERE=os.path.dirname(os.path.abspath(__file__))
rd=lambda n:open(os.path.join(HERE,n),encoding='utf-8').read()
B=open(os.path.join(HERE,'../../edpsy-theme2/index.html'),encoding='utf-8').read()
def rep(s,a,b,n=1):
    assert s.count(a)==n,(a[:60],s.count(a)); return s.replace(a,b)
head=B[:B.index('<body>')]
i1=B.index('<script>',B.index('<body>'));e1=B.index('</script>',i1);s1=B[i1+8:e1]
i2=B.index('<script>',e1);e2=B.index('</script>',i2);s2=B[i2+8:e2]
tail=B[e2+9:]
a=s1.index('/* ---------- readings ---------- */');b=s1.index("const host=$('#storyDeck');")
s1=s1[:a]+rd('script1.src.js')+'\n'+s1[b:]
s1=s1.replace('edpsy2_gotst','wow3_gotst')
s2=rep(s2,"localStorage.getItem('edpsy2_'+k)","localStorage.getItem('wow3_'+k)")
s2=rep(s2,"localStorage.setItem('edpsy2_'+k","localStorage.setItem('wow3_'+k")
s2=re.sub(r"const ORDER=\[[^\n]*\n",lambda m:"const ORDER=['r-steed','r-sonn','r-ash','r-tasw','r-dbak','r-dvms'];\n",s2,count=1)
s2=re.sub(r"const NEXTL=\{[^\n]*\n",lambda m:"const NEXTL={'r-steed':'Next: reading 2 · Recovery from work →','r-sonn':'Next: Meeting 6 · reading 3 →','r-ash':'Next: reading 4 →','r-tasw':'Next: reading 5 →','r-dbak':'Next: reading 6 →','r-dvms':'Back to Start here →'};\n",s2,count=1)
s2=rep(s2,"window.wowShow(ORDER[ORDER.indexOf(id)+1]||'start')","window.wowShow(NEXTL[id]&&NEXTL[id].startsWith('Back')?'start':(ORDER[ORDER.indexOf(id)+1]||'start'))")
a=s2.index('/* ---------- step 2 · the map: six theories');b=s2.index('/* Side panels: first sentence visible')
scenes=''.join(rd(f) for f in sorted(os.listdir(HERE)) if re.fullmatch(r'scenes\d*\.js',f))
s2=s2[:a]+scenes+'\n'+s2[b:]
s2=rep(s2,'/* ================= THEME 2 · READING 1 · MOTIVATION (Linnenbrink-Garcia & Patall, 2015) ================= */','/* ================= WORLD OF WORK · THEME 3 ================= */')
s2=rep(s2,"t.closest('#w-r-mot,#w-r-prac')","t.closest('#w-r-chapter')")
s2=rep(s2,"if(zp){ps=[zp].concat(ps);L=['🧭 From zero'].concat(L)}","if(zp){ps=[zp].concat(ps);L=[zp.classList.contains('qstart')?'🧭 What this step answers':'🧭 From zero'].concat(L)}")
s2=rep(s2,"L=[t.closest('#w-r-chapter')?'The chapter at a glance':'The article at a glance'].concat(L)}","const qs=zp&&zp.classList.contains('qstart'),ch=t.closest('#w-r-chapter');L=[qs?(ch?'Which chapter is this, at a glance?':'Which article is this, at a glance?'):(ch?'The chapter at a glance':'The article at a glance')].concat(L)}")
s2=rep(s2,"pg.querySelector('.pl span').textContent=L[i];","pg.querySelector('.pl span').textContent=L[i];pg.querySelector('.pl').classList.toggle('q',/\\?$/.test(L[i]));")
s2=re.sub(r"const NBSHORT=\{[^\n]*\n",lambda m:"const NBSHORT={start:'Start here','r-steed':'Reading 1 · Leaving work at work','r-sonn':'Reading 2 · Recovery from work','r-ash':'Reading 3 · Boundaries and micro role transitions','r-tasw':'Reading 4 · Technology-assisted supplemental work','r-dbak':'Reading 5 · Smartphones, work–home interference and burnout','r-dvms':'Reading 6 · Smartphones and the segmentation norm'};\n",s2,count=1)
s2=rep(s2,"course:'Educational Psychology'","course:'World of Work'")
body=rd('body.html')
assert body.count('<div id="readingPanels"></div>')==1
body=body.replace('<div id="readingPanels"></div>',''.join(rd(f) for f in sorted(os.listdir(HERE)) if re.fullmatch(r'body\d+\.html',f))+'\n<div id="readingPanels"></div>')
head=rep(head,'</style>','/* TEACHV2 CSS */'+rd('v2css.css')+'.walk details.exq.tb1{display:block!important}</style>')
head=rep(head,'<title>Theme 2 · Motivation</title>','<title>World of Work · Theme 3</title>')
head=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="World of Work Theme 3: recovery from work and the work-home interface in the digital age. The readings as interactive walk-throughs with teaching cards, games and four tiles per step.">',head)
out=head+body+'\n<script>'+s1+'</script>\n<script>'+s2+'</script>'+tail
out=rep(out,"!c.classList.contains('exq')","!(c.classList.contains('exq')&&!c.classList.contains('tb1'))")
for bad in ['edpsy','Motivation','r-mot','r-sdt','r-prac','Educational Psychology']:
    n=out.count(bad)
    if n: print('LEFTOVER',bad,n)
open(os.path.join(HERE,'../index.html'),'w',encoding='utf-8').write(out)
print('built',len(out))
