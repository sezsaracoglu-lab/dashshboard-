"""Extract the checked card text of section 6 (body6.html) to cards6.json for the Word notes."""
import re, json, html, os
here=os.path.dirname(os.path.abspath(__file__))
b=open(os.path.join(here,'..','body6.html'),encoding='utf-8').read()
def runs(h):
    """html fragment -> list of [text, bold, italic]"""
    out=[];bold=ital=0
    for tok in re.split(r'(<[^>]+>)',h):
        if not tok: continue
        if tok.startswith('<'):
            t=tok.lower()
            if re.match(r'<b[ >]',t): bold+=1
            elif t=='</b>': bold-=1
            elif re.match(r'<(i|em)[ >]',t): ital+=1
            elif t in('</i>','</em>'): ital-=1
        else: out.append([html.unescape(tok),bold>0,ital>0])
    return out
steps=[]
for st in re.split(r'(?=<section class="step")',b)[1:]:
    if 'data-v2' not in st[:60]: continue
    title=re.search(r'<h2>(.*?)</h2>',st).group(1); ans_q=re.search(r'<div class="vq">.*?</b>(.*?)</div>',st,re.S).group(1).strip()
    lbl=re.search(r'data-lbl="([^"]*)"',st).group(1).split('|')
    ps=re.findall(r'<p(?: class="[^"]*")?>(.*?)</p>',st[st.index('<div class="teach"'):st.index('<div class="trapb">')],re.S)
    cards=[]
    for i,p in enumerate(ps):
        if i==0: # opener
            qq=re.search(r'<span class="qq">(.*?)</span>',p,re.S).group(1)
            why=re.search(r'</span><b>Why this matters\.</b>(.*?)<span class="rm">',p,re.S).group(1)
            cards.append({'type':'open','q':html.unescape(qq),'why':runs(why)}); continue
        ans=re.search(r'<span class="ans">(.*?)</span>',p,re.S).group(1)
        rest=p[p.index('</span>')+7:]
        rest=re.sub(r'<span class="bridge">.*?</span>','',rest,flags=re.S)
        so=re.search(r'<span class="soth">(.*?)</span>\s*$',rest,re.S)
        if so: rest=rest[:so.start()]
        items=[]
        def grab(m):
            for it in re.findall(r'<span><i>.*?</i>(.*?)</span>',m.group(0),re.S): items.append(runs(it))
            return '\x00'
        rest=re.sub(r'<span class="rm">.*?</span></span>',grab,rest,flags=re.S)
        parts=rest.split('\x00')
        cards.append({'type':'card','q':html.unescape(lbl[i-1]),'ans':html.unescape(re.sub(r'<[^>]+>','',ans)).replace('⭐ ',''),'before':runs(parts[0]),'items':items,'after':runs(parts[1]) if len(parts)>1 else [],'so':runs(so.group(1)) if so else []})
    w=re.search(r'<span class="w">(.*?)</span><span class="r">(.*?)</span>',st,re.S)
    steps.append({'title':html.unescape(title),'answers':html.unescape(ans_q),'cards':cards,'trap':[html.unescape(w.group(1)),html.unescape(w.group(2))]})
tabs=[]
for t in re.findall(r'<table class="tb">(.*?)</table>',b,re.S)[:2]:
    rows=[[html.unescape(re.sub(r'<[^>]+>','',c)).strip() for c in re.findall(r'<t[hd]>(.*?)</t[hd]>',r,re.S)] for r in re.findall(r'<tr>(.*?)</tr>',t,re.S)]
    tabs.append(rows)
json.dump({'steps':steps,'tables':tabs},open(os.path.join(here,'cards6.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(steps),[len(s['cards']) for s in steps],[len(t) for t in tabs])
