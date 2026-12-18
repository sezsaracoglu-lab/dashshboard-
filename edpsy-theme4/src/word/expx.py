import re,json,html
import sys
import os
for _f in ['r1_cards','r2_cards','r3_cards','figs']:
    exec(open('/home/claude/dashshboard-/edpsy-theme4/src/'+_f+'.py',encoding='utf-8').read())
STEPS=globals()[sys.argv[2]]
def md(h):
    h=re.sub(r'<span class="cfig" data-fig="(\w+)".*?<!--/fig-->',r'\n§FIG \1\n',h,flags=re.S)
    h=re.sub(r'<span class="bridge">.*?</span>','',h)
    h=h.replace('<span class="soth"><b>So this means:</b>','\n§SO ')
    h=re.sub(r'<span class="ans">⭐ (.*?)</span>',r'§ANS \1\n',h)
    h=re.sub(r'<span class="rm tl">(.*?)</span></span>',lambda m:'\n'+''.join('§LI **'+a+'**: '+b+'\n' for a,b in re.findall(r'<span><i>(.*?)</i>(.*?)</span>',m.group(1)+'</span>')),h)
    h=re.sub(r'</?(b|strong)( [^>]*)?>','**',h)
    h=re.sub(r'<[^>]+>','',h);h=html.unescape(h)
    h=h.replace('****','')
    return [l.strip() for l in h.split('\n') if l.strip()]
out=[]
for i,d in enumerate(STEPS):
    q=re.search(r'<span class="qq">(.*?)</span>',d['cards'][0]).group(1)
    why=re.search(r'<b>Why this matters.</b> (.*?)<span class="rm">',d['cards'][0]).group(1)
    cards=[{'h':html.unescape(re.sub('<[^>]+>','',l)),'lines':md(c)} for l,c in d['cards'][1:-1]]
    rec=d['cards'][-1][1]
    recap=[(html.unescape(re.sub('<[^>]+>','',a)),html.unescape(re.sub('<[^>]+>','',b))) for a,b in re.findall(r'<span><i>✓</i><b>(.*?)</b> (.*?)</span>',rec)]
    out.append({'n':i+1,'t':d['t'],'h2':d['h2'],'q':html.unescape(re.sub('<[^>]+>','',q)),'why':html.unescape(re.sub('<[^>]+>','',why)),'cards':cards,'recap':recap,'trap':d['trap']})
json.dump(out,open(sys.argv[1]+'.json','w'),ensure_ascii=False,indent=0)
print(sum(len(' '.join(' '.join(c['lines']) for c in s['cards']).split()) for s in out),'words')
