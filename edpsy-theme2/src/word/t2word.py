# Exports the Theme 2 v2 cards to JSON for sumx.js (one teaching summary per reading), and renders figure PNGs
import re,json,html,os,subprocess,sys
SRC=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(SRC)
exec(open('v2_kit.py',encoding='utf-8').read())
for f in ['v2_r1.py','v2_r1b.py','v2_r2.py','v2_r3.py','v2_guides.py','v2_fixes.py']: exec(open(f,encoding='utf-8').read())
exec(open('figs2.py',encoding='utf-8').read())
_h,_c=C[('r2',3,0)]['cards'][1];C[('r2',3,0)]['cards'][1]=(_h,_c.replace('<span class="soth">',FIGS['sdtF1w']+'<span class="soth">',1))
OUT=sys.argv[1] if len(sys.argv)>1 else '/home/claude/t2w'
os.makedirs(OUT,exist_ok=True)
def md(h):
    h=re.sub(r'<span class="cfig" data-fig="(\w+)".*?<!--/fig-->',r'\n§FIG \1\n',h,flags=re.S)
    h=re.sub(r'<span class="bridge">.*?</span>','',h)
    h=h.replace('<span class="soth"><b>So this means:</b>','\n§SO ')
    h=re.sub(r'<span class="ans">⭐ (.*?)</span>',r'§ANS \1\n',h)
    h=re.sub(r'<span class="rm tl">(.*?)</span></span>',lambda m:'\n'+''.join('§LI **'+a+'**: '+b+'\n' for a,b in re.findall(r'<span><i>(.*?)</i>(.*?)</span>',m.group(1)+'</span>')),h)
    h=re.sub(r'</?(b|strong)( [^>]*)?>','**',h)
    h=re.sub(r'<[^>]+>','',h);h=html.unescape(h).replace('****','')
    return [l.strip() for l in h.split('\n') if l.strip()]
def plain(h): return html.unescape(re.sub(r'<[^>]+>','',h)).strip()
# step titles, tab names and traps from the built bodies
META={}
for f,r in [('body.html','r1'),('body2.html','r2'),('body3.html','r3')]:
    s=open(f,encoding='utf-8').read()
    for n,st in enumerate(re.split(r'(?=<section class="step")',s)[1:],1):
        h2=plain(re.search(r'<h2>(.*?)</h2>',st,re.S).group(1))
        tabs=[plain(x) for x in re.findall(r'<button type="button" class="ptab[^"]*" data-pane="\d">(.*?)</button>',st)]
        traps=[]
        for m in re.finditer(r'<div class="trapb">(.*?)</div>',st,re.S):
            t=plain(m.group(1)).replace('⚠ The trap','').strip()
            w,_,rr=t.partition('✓');traps.append((w.replace('✗','').strip(),rr.strip()))
        META[(r,n)]=(h2,tabs,traps)
TABLES={}
s3=open('body3.html',encoding='utf-8').read()
for m in re.finditer(r'📋 (Table \d) of the chapter, in our words: ([^<]*)<.*?(<div class="tw"><table class="tb">.*?</table></div>)',s3,re.S):
    TABLES['t'+m.group(1)[-1]]=('📋 '+m.group(1)+' · '+m.group(2).strip(),m.group(3))
for r in ['r1','r2','r3']:
    out=[]
    keys=sorted(k for k in C if k[0]==r)
    for k in keys:
        _,n,j=k;d=C[k];h2,tabs,traps=META[(r,n)]
        multi=sum(1 for kk in keys if kk[1]==n)>1
        label=str(n)+('abc'[j] if multi else '')
        title=(re.sub(r'^[①②③]\s*\S*\s*','',tabs[j]) if multi and j<len(tabs) else h2)
        cards=[{'h':plain(h),'lines':md(c)} for h,c in d['cards'][:-1]]
        if r=='r3' and n in (3,4,5,6,7): cards[-1]['lines'].append('§FIG t'+str(n-2))
        rec=d['cards'][-1][1]
        recap=[(plain(a),plain(b)) for a,b in re.findall(r'<span><i>✓</i><b>(.*?)</b> (.*?)</span>',rec)]
        trap=traps[j] if j<len(traps) else None
        out.append({'n':label,'h2':title,'q':plain(d['q']),'why':plain(d['why']),'cards':cards,'recap':recap,'trap':trap})
    json.dump(out,open(os.path.join(OUT,r+'.json'),'w'),ensure_ascii=False,indent=0)
    print(r,len(out),'sections',sum(len(' '.join(' '.join(c['lines']) for c in s_['cards']).split()) for s_ in out),'words')
# figure PNGs (print size: text at least 11 pt)
css='''body{font-family:Inter,DM Sans,Arial,sans-serif;background:#fff;margin:0;color:#2b2f3a}
.w{width:600px;padding:4px}.cfig{border:none!important;margin:0!important;padding:4px!important;overflow:visible!important}
.cfig>span:first-child{font-size:16px!important}.cfig span[style*="grid"]>span{font-size:15px!important;line-height:1.3!important}
.cfig>span:last-child{font-size:15px!important;color:#4b5563!important}.cfig span[style*="grid"]{min-width:0!important}.swipe{display:none!important}
.tb{border-collapse:collapse;width:100%;font-size:14.5px;line-height:1.3}.tb th{background:#e3ecf7;color:#34466b;text-align:left;padding:6px;border:1px solid #e8e1d3}.tb td{padding:6px;border:1px solid #e8e1d3;vertical-align:top}
.tt{font-weight:700;color:#34466b;font-size:16px;margin:0 0 8px}'''
h='<html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'
for k,v in FIGS.items(): h+='<div class="w" id="f_'+k+'">'+v+'</div>'
for k,(t,tab) in TABLES.items(): h+='<div class="w" id="f_'+k+'"><div class="tt">'+t+'</div>'+tab+'<div style="font-size:15px;color:#4b5563;margin-top:6px">Redrawn in our own words from the chapter\'s '+t.split(' · ')[0][2:]+'.</div></div>'
open('/tmp/figs2.html','w').write(h+'</body></html>')
js='''const {chromium}=require("playwright");(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:900},deviceScaleFactor:2.5});await p.goto("file:///tmp/figs2.html");
const ids=await p.$$eval(".w",e=>e.map(x=>x.id));for(const id of ids){await (await p.$("#"+id)).screenshot({path:"word/figs/"+id.slice(2)+".png"})}console.log("figs",ids.length);await b.close()})()'''
subprocess.run(['node','-e',js],check=True)
