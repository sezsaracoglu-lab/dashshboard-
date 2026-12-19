# Theme 3 · v2 teaching-card helpers (same markup as edpsy-theme3 v2 and edpsy-theme1/4/5)
A=lambda s:'<span class="ans">⭐ '+s+'</span>'
SO=lambda s:'<span class="soth"><b>So this means:</b> '+s+'</span>'
BR=lambda s:'<span class="bridge">→ '+s+'</span>'
EX=lambda s:'<i>Our example:</i> '+s
T=lambda key,word:'<b class="tm" data-g="'+key+'">'+word+'</b>'
def QS(q,why,items,unit='step'):
    n=['','one thing','two things','three things','four things','five things','six things'][len(items)]
    return ('<p class="zero qstart"><span class="qq">'+q+'</span><b>Why this matters.</b> '+why+
            '<span class="rm"><b>In this '+unit+' you learn '+n+':</b>'+''.join('<span><i>'+str(i+1)+'</i>'+t+'</span>' for i,t in enumerate(items))+'</span></p>')
def CARD(gold,body,so,br):
    return '<p>'+A(gold)+body+SO(so)+BR(br)+'</p>'
def RECAP(line,items,shapes,nxt):
    return ('<p class="recap">'+A(line)+'<span class="rm">'+''.join('<span><i>✓</i><b>'+q+'</b> '+a+'</span>' for q,a in items)+
            '</span><b>Typical exam shapes:</b> '+shapes+BR(nxt)+'</p>')
TL=lambda rows:'<span class="rm tl">'+''.join('<span><i>'+a+'</i>'+b+'</span>' for a,b in rows)+'</span>'
def GUIDE(steps):
    return '<div class="qguide"><b>🎮 How to play</b><ol>'+''.join('<li>'+s+'</li>' for s in steps)+'</ol></div>'
C={}   # (reading, step, teach) -> dict(q, why, road, cards=[(header,html)], recap=html, guide=[...])
def SEC(key,q,why,road,cards,guide=None,unit='step'):
    C[key]=dict(q=q,why=why,road=road,cards=cards,guide=guide,unit=unit)
