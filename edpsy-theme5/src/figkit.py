# Shared kit · the readings' own tables and figures, redrawn in our words, placed in the teaching cards and in the
# "What can you now answer?" recap cards. Each figure is wrapped so the Word export can swap it for a PNG.
import re as _re
_MC={'P':('#7d8799','#f1f2f4','Passive'),'A':('#a8854a','#f6eedd','Active'),'C':('#2f8a57','#e2f1e6','Constructive'),'I':('#34466b','#e3ecf7','Interactive')}
FIGS={}
def _wrap(key,title,inner,cap):
    return ('<span class="cfig" data-fig="'+key+'" style="display:block;margin:14px 0 12px;background:#fff;border:1px solid #e8e1d3;border-radius:14px;padding:12px 14px 10px;overflow-x:auto;font-weight:400;text-align:left">'
            '<span style="display:block;font-weight:700;color:#34466b;font-size:.92rem;margin-bottom:8px">'+title+'</span>'+inner+
            '<span style="display:block;font-size:.78rem;color:#6b7280;margin-top:8px;line-height:1.4">'+cap+'</span></span><!--/fig-->')
def _cell(t,bg='#fff',col='#2b2f3a',b=False,al='left'):
    return ('<span style="display:block;padding:6px 8px;background:'+bg+';color:'+col+';border-bottom:1px solid #eee7da;font-size:.8rem;line-height:1.35;text-align:'+al+
            (';font-weight:700' if b else '')+'">'+t+'</span>')
def _grid(cols,cells,minw=560):
    return '<span class="swipe" style="display:none;font-size:.75rem;color:#a8854a;margin-bottom:4px">↔ swipe sideways to see the whole table</span><span style="display:grid;grid-template-columns:'+cols+';min-width:'+str(minw)+'px;border:1px solid #e8e1d3;border-radius:10px;overflow:hidden">'+''.join(cells)+'</span>'
def _mode(m):
    c,bg,n=_MC[m];return '<span style="display:inline-block;padding:1px 7px;border-radius:8px;background:'+bg+';color:'+c+';font-weight:700;font-size:.75rem">'+n+'</span>'
def _hdr(m):
    c,bg,n=_MC[m];return _cell(n,bg,c,True)

def _bars(groups,series,cols,ymax,ylab,yt,h=230,unit=''):
    W=470;x0=50;y0=h-60;ph=y0-20;gw=(W-x0-20)/len(groups);bw=min(34,gw/(len(series)+1.2))
    s='<svg viewBox="0 0 %d %d" style="width:100%%;max-width:560px;display:block" xmlns="http://www.w3.org/2000/svg" font-family="Inter,DM Sans,Arial,sans-serif">'%(W,h)
    for t in yt:
        y=y0-ph*t/ymax;s+='<line x1="%d" y1="%.1f" x2="%d" y2="%.1f" stroke="#eee7da"/><text x="%d" y="%.1f" text-anchor="end" font-size="11" fill="#6b7280">%s%s</text>'%(x0,y,W-10,y,x0-6,y+4,t,unit)
    s+='<text x="14" y="%d" font-size="11" fill="#6b7280" transform="rotate(-90 14 %d)" text-anchor="middle">%s</text>'%(y0/2+10,y0/2+10,ylab)
    for gi,(g,vals) in enumerate(groups):
        gx=x0+gi*gw+(gw-bw*len(series))/2
        for si,v in enumerate(vals):
            bh=ph*v/ymax;x=gx+si*bw
            s+='<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="3" fill="%s"/>'%(x+2,y0-bh,bw-4,bh,cols[si])
            s+='<text x="%.1f" y="%.1f" text-anchor="middle" font-size="10" fill="#2b2f3a">%s</text>'%(x+bw/2,y0-bh-4,('%g'%v))
        s+='<text x="%.1f" y="%d" text-anchor="middle" font-size="11.5" font-weight="700" fill="#34466b">%s</text>'%(x0+gi*gw+gw/2,y0+18,g)
    lx=x0;ly=h-26
    for si,n in enumerate(series):
        wdt=16+len(n)*6.4+16
        if lx+wdt>W: lx=x0;ly+=17
        s+='<rect x="%d" y="%d" width="12" height="12" rx="2" fill="%s"/><text x="%d" y="%d" font-size="11.5" fill="#2b2f3a">%s</text>'%(lx,ly-10,cols[si],lx+16,ly,n);lx+=wdt
    return s+'</svg>'
def _put(S,i,j,key):
    lab,html=S[i]['cards'][j];f=FIGS[key]
    if '<b>Typical exam shapes:</b>' in html: html=html.replace('<b>Typical exam shapes:</b>',f+'<b>Typical exam shapes:</b>',1)
    elif '<span class="soth">' in html: html=html.replace('<span class="soth">',f+'<span class="soth">',1)
    else: html=html[:html.rfind('</p>')]+f+html[html.rfind('</p>'):]
    S[i]['cards'][j]=(lab,html)
_R=lambda S,i:len(S[i]['cards'])-1
def PLACE(lst):
    for S,i,j,k in lst: _put(S,i,_R(S,i) if j is None else j,k)
