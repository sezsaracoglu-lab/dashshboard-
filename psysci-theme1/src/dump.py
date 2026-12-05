"""Dump the teaching text of sections 1 to 5 per step (helper for writing the v2 card data)."""
import re,sys,html,json
b=open('body.html').read(); s=open('script.js').read()
zi=s.index('const ZERO={'); zj=s.index('\n};',zi); Z=dict((m.group(1),m.group(2)) for m in re.finditer(r"'(r-[a-z]+-\d+)':'((?:[^'\\]|\\.)*)'",s[zi:zj]))
def txt(h): return html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',h))).strip()
def steps(wid):
    a=b.index('id="w-%s"'%wid); e=b.find('<section class="panel"',a); sec=b[a:e if e>0 else len(b)]
    return re.split(r'(?=<section class="step")',sec)[1:]
if __name__=='__main__':
    wid=sys.argv[1]; tot=0
    for i,st in enumerate(steps(wid),1):
        t=re.search(r'data-t="([^"]+)"',st).group(1); h2=txt(re.search(r'<h2>(.*?)</h2>',st,re.S).group(1))
        m=re.search(r'<div class="teach"[^>]*>(.*)',st,re.S); 
        ps=re.findall(r'<p>(.*?)</p>',m.group(1),re.S) if m else []
        # only top-level-ish paragraphs before boxes
        tb=re.search(r'<div class="trapb">(.*?)</div>',st,re.S)
        print('\n=== %s-%d | %s | %s | lbl=%s'%(wid,i,t,h2,(re.search(r'data-lbl="([^"]*)"',st) or [0,''])[1]))
        z=Z.get('%s-%d'%(wid,i),''); print('ZERO:',txt(z.split('<b>In the picture:</b>')[0]))
        for k,p in enumerate(ps,1): print('P%d:'%k,txt(p)); tot+=len(p)
        if tb: print('TRAP:',txt(tb.group(1)))
    print(tot)
