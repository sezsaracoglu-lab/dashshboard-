"""Build psysci-theme1/index.html from the sources in this folder.
Run from this folder:  python3 build.py
Sources: head.html (styles), body.html (side menu, start panel, sections 1 to 5),
body6.html ... (later sections), script.js (engine + labs for sections 1 to 5),
scenes6.js ... (games for later sections), layout_b.js (Learn | Play tabs + four tiles).
"""
import os, glob
here = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(here, f), encoding='utf-8').read()
head, body, script = R('head.html'), R('body.html'), R('script.js')

# --- approved card format (same CSS as edpsy-theme3) ---
V2CSS = '''.pager .pl.q{flex-wrap:nowrap;align-items:flex-start}.pager .pl.q span{font-family:'Cormorant Garamond',serif;text-transform:none;letter-spacing:0;font-size:1.32rem;line-height:1.2;color:var(--navy);font-weight:700}
.pager .pg .ans{display:block;background:var(--pgold);border-left:4px solid var(--gold);border-radius:10px;padding:9px 13px;margin:0 0 12px;font-weight:600;color:var(--ink)}
.pager .pg .soth{display:block;margin-top:12px;padding-top:10px;border-top:1px dashed var(--line)}
.pager .pg .bridge{display:block;margin-top:10px;color:var(--dgold);font-weight:600;font-size:.95rem}
.pager .pg.qstart{background:transparent;padding:0}.pager .pg .qq{display:block;font-family:'Cormorant Garamond',serif;font-size:1.38rem;line-height:1.25;font-weight:700;color:var(--navy);margin:0 0 12px;padding:12px 14px;background:var(--pgold);border-radius:12px}
.pager .pg .rm{display:flex;flex-direction:column;gap:6px;margin:12px 0 4px}.pager .pg .rm>b{margin-bottom:2px}.pager .pg .rm>span{display:block;background:#fff;border:1px solid var(--line);border-radius:10px;padding:7px 11px;font-size:.96rem}
.pager .pg .rm>span>i{font-style:normal;min-width:22px;height:22px;margin-right:8px;vertical-align:1px;border-radius:50%;background:var(--navy);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:.78rem;font-weight:700}
.qguide{background:#fff;border:1px solid var(--line);border-left:4px solid var(--navy);border-radius:12px;padding:10px 14px;margin:10px 0 6px;font-size:.95rem;line-height:1.5;text-align:left}.qguide>b{display:block;color:var(--navy);margin-bottom:4px}.qguide ol{margin:0;padding-left:1.2em}.qguide li{margin:3px 0}
.pager .pg.recap .rm>span>i{background:var(--ok)}
'''
GAMECSS = '''.qr{margin:10px 0 4px;text-align:left}.qr .qn{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--dgold);font-weight:700}.qr .qq2{font-weight:600;margin:4px 0 8px;line-height:1.45}.qr .qo{display:flex;flex-direction:column;gap:6px}.qr .qo.row{flex-direction:row;flex-wrap:wrap;margin-bottom:8px}.qr .qo.row button{min-width:44px;text-align:center;font-weight:700}
.qr .qo button{text-align:left;border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:9px 13px;font:inherit;cursor:pointer;color:var(--ink)}.qr .qo button.ok{border-color:var(--ok);background:var(--green)}.qr .qo button.no{border-color:var(--bad);background:var(--rose)}
.qr .qfb{margin-top:8px;border-radius:12px;padding:9px 13px;background:#fff;border:1px solid var(--line);border-left:5px solid var(--line);font-size:.95rem;line-height:1.5}.qr .qfb:empty{display:none}.qr .qfb.ok{border-left-color:var(--ok)}.qr .qfb.no{border-left-color:var(--bad)}.qr .qnx{margin-top:8px}
'''
head = head.replace('</style>', V2CSS + GAMECSS + '</style>', 1)

def rep(text, a, b):
    assert a in text, a[:60]
    return text.replace(a, b, 1)

# "How it fits" on every question box of a step
script = rep(script,
  "const vq=st.querySelector('.vq');if(vq&&d.fit&&!vq.querySelector('.fit')){const f=document.createElement('div');f.className='fit';f.innerHTML='↳ <b>How it fits the theme:</b> '+d.fit;vq.appendChild(f)}",
  "if(d.fit)st.querySelectorAll('.vq').forEach(vq=>{if(vq.querySelector('.fit'))return;const f=document.createElement('div');f.className='fit';f.innerHTML='↳ <b>How it fits the theme:</b> '+d.fit;vq.appendChild(f)});")
# steps in the new card format bring their own opener: no "From zero" card on top
script = rep(script,
  "const z=ZERO[id+'-'+(i+1)];if(!z)return;",
  "const z=ZERO[id+'-'+(i+1)];if(!z||st.dataset.v2)return;")
script = rep(script,
  "if(zp){ps=[zp].concat(ps);L=['🧭 From zero'].concat(L)}",
  "if(zp){ps=[zp].concat(ps);L=[zp.classList.contains('qstart')?'🧭 What this step answers':'🧭 From zero'].concat(L)}")
b = "pg.querySelector('.pl span').textContent=L[i];"
script = rep(script, b, b + "pg.querySelector('.pl').classList.toggle('q',/\\?$/.test(L[i]));")

# later sections: body6.html, body7.html ... and scenes6.js ...
extra = ''.join(R(os.path.basename(f)) for f in sorted(glob.glob(os.path.join(here, 'body[0-9]*.html'))))
if extra:
    body = rep(body, '<!-- MORE PANELS -->', extra + '\n<!-- MORE PANELS -->')
scenes = '\n'.join(R(os.path.basename(f)) for f in sorted(glob.glob(os.path.join(here, 'scenes[0-9]*.js'))))
if scenes:
    script = rep(script, '/* MORE SCENES */', scenes + '\n/* MORE SCENES */')
script = script.rstrip() + '\n' + R('layout_b.js') + '\n'

out = head + body + '<script>\n' + script + '</script>\n<script src="https://sezsaracoglu-lab.github.io/dashshboard-/assets/sitenav.js" defer></script>\n</body></html>\n'
open(os.path.join(here, '..', 'index.html'), 'w', encoding='utf-8').write(out)
print('built', len(out))
