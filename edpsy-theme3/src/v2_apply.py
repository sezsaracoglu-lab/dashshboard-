# Theme 3: applies the v2 teaching cards to body.html, body2.html, body3.html (run on the pre-v2 sources; reading 1 step 5 was already v2)
import re,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
exec(open('v2_kit.py',encoding='utf-8').read())
for f in ['v2_r1a.py','v2_r1b.py','v2_r1c.py','v2_r2.py','v2_r3.py']: exec(open(f,encoding='utf-8').read())
import os.path
if os.path.exists('v2_fixes.py'): exec(open('v2_fixes.py',encoding='utf-8').read())

def div_end(s,start):
    """index just after the </div> that closes the <div ...> opening at start"""
    depth=0;i=start
    for m in re.finditer(r'<div\b|</div>',s[start:]):
        depth+=1 if m.group(0)=='<div' else -1
        if depth==0: return start+m.end()
    raise ValueError('unclosed div')

def build_cards(d):
    ps=[QS(d['q'],d['why'],d['road'],d.get('unit','step'))]+[h for _,h in d['cards']]
    lbl='|'.join(l for l,_ in d['cards'])
    return ''.join(ps),lbl

FILES=[('body.html','r1'),('body2.html','r2'),('body3.html','r3')]
report=[]
for f,r in FILES:
    s=open('pre_v2/'+f,encoding='utf-8').read()
    parts=re.split(r'(?=<section class="step")',s)
    head,steps=parts[0],parts[1:]
    for i in range(len(steps)):
        st=steps[i];n=i+1;j=0;pos=0;out=''
        for m in re.finditer(r'<div class="teach" data-lbl="[^"]*">',st):
            key=(r,n,j);j+=1
            if key not in C: continue
            tend=div_end(st,m.start())
            tb=st.find('<div class="trapb">',m.end(),tend)
            rend=tb if tb>=0 else tend-6
            region=st[m.end():rend]
            ps=list(re.finditer(r'<p\b[^>]*>.*?</p>',region,flags=re.S))
            assert ps,key
            html,lbl=build_cards(C[key])
            first=ps[0].start()
            region2=region[:first]+'\x00'+region[first:]
            region2=re.sub(r'<p\b[^>]*>.*?</p>','',region2,flags=re.S).replace('\x00',html)
            # guide after the figure's svg that precedes this teach
            pre=st[pos:m.start()]
            if C[key]['guide'] and 'class="qguide"' not in pre:
                k=pre.rfind('</svg>')
                if k>=0: pre=pre[:k+6]+GUIDE(C[key]['guide'])+pre[k+6:]
                else: report.append(('no svg',key))
            out+=pre+'<div class="teach" data-lbl="'+lbl+'">'+region2
            pos=rend
            report.append(('ok',key,len(C[key]['cards'])))
        out+=st[pos:]
        out=re.sub(r'\s*<div class="ask">.*?</div>','',out,flags=re.S)
        out=re.sub(r'<details class="exq".*?</details>','',out,flags=re.S)
        steps[i]=out
    t=head+''.join(steps)
    t=re.sub(r'<div class="f"><b>💬 SAY IT TO A FRIEND</b>.*?</div>','',t,flags=re.S)
    t=re.sub(r'<div class="h"><b>🔑 MEMORY HOOK</b>.*?</div>','',t,flags=re.S)
    t=t.replace('📌 The chapter in plain words','📌 The verdict in plain words')
    open(f,'w',encoding='utf-8').write(t)
missing=[k for k in C if not any(x[0]=='ok' and x[1]==k for x in report)]
print(len([x for x in report if x[0]=='ok']),'sections applied; missing:',missing,[x for x in report if x[0]!='ok'])
