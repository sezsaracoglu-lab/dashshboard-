# Word figure PNGs for Theme 5: text in tables at least 11 pt; SVG text scaled up for print
import re,subprocess,os
os.chdir('/home/claude/dashshboard-/edpsy-theme7/src')
exec(open('figs.py',encoding='utf-8').read())
css='''body{font-family:Inter,DM Sans,Arial,sans-serif;background:#fff;margin:0;color:#2b2f3a}
.w{width:600px;padding:4px}.cfig{border:none!important;margin:0!important;padding:4px!important;overflow:visible!important}
.cfig>span:first-child{font-size:16px!important}.cfig span[style*="grid"]>span{font-size:14.7px!important;line-height:1.3!important}
.cfig>span:last-child{font-size:15px!important;color:#4b5563!important}.cfig span[style*="grid"]{min-width:0!important}.swipe{display:none!important}
.cfig svg{min-width:0!important;max-width:600px!important}'''
def big(v,f):
    return re.sub(r'font-size="([\d.]+)"',lambda m:'font-size="%.1f"'%(float(m.group(1))*f),v)
SC={'cF1':1.15,'cF2':1.12}
h='<html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'
for k,v in FIGS.items():
    v=FIGS_P.get(k,v); h+='<div class="w" id="f_'+k+'">'+big(v,SC.get(k,1))+'</div>'
open('/tmp/figs7.html','w').write(h+'</body></html>')
os.makedirs('word/figs',exist_ok=True)
js='''const {chromium}=require("playwright");(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:900},deviceScaleFactor:2.5});await p.goto("file:///tmp/figs7.html");
const ids=await p.$$eval(".w",e=>e.map(x=>x.id));for(const id of ids){await (await p.$("#"+id)).screenshot({path:"word/figs/"+id.slice(2)+".png"})}console.log("figs",ids.length);await b.close()})()'''
subprocess.run(['node','-e',js],check=True)
