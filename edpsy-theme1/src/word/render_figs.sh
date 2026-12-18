#!/bin/sh
# Renders every figure in figs.py to word/figs/<key>.png at print size (text >= 11 pt in Word)
cd "$(dirname "$0")/.." && python3 - <<'P'
exec(open('r1_cards.py').read())
for f in ['r2_cards.py','r3_cards.py']: exec(open(f).read())
exec(open('figs.py').read())
css='''body{font-family:Inter,DM Sans,Arial,sans-serif;background:#fff;margin:0;color:#2b2f3a}
.w{width:600px;padding:4px}.cfig{border:none!important;margin:0!important;padding:4px!important;overflow:visible!important}
.cfig>span:first-child{font-size:16px!important}
.cfig span[style*="grid"]>span{font-size:15.5px!important;line-height:1.3!important}
.cfig>span:last-child{font-size:15px!important;color:#4b5563!important}
.cfig span[style*="grid"]{min-width:0!important}
.cfig span span span{font-size:13px!important}
svg text{font-size:14.5px!important}
.swipe{display:none!important}'''
h='<html><head><meta charset="utf-8"><style>'+css+'</style></head><body>'
for k,v in FIGS.items(): h+='<div class="w" id="f_'+k+'">'+v.replace('min-width:520px;','')+'</div>'
open('/tmp/figs.html','w').write(h+'</body></html>')
P
node -e '
const {chromium}=require("playwright");(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:900},deviceScaleFactor:2.5});await p.goto("file:///tmp/figs.html");
const ids=await p.$$eval(".w",e=>e.map(x=>x.id));for(const id of ids){await (await p.$("#"+id)).screenshot({path:"word/figs/"+id.slice(2)+".png"})}console.log("figs",ids.length);await b.close()})()'
