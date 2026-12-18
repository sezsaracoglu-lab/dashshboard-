import re
exec(open('r1_cards.py',encoding='utf-8').read())
import os
for _f in ['r2_cards.py','r2_end.py','r3_cards.py','r3_end.py']:
    if os.path.exists(_f): exec(open(_f,encoding='utf-8').read())
exec(open('figs.py',encoding='utf-8').read())
TERMS=[('<b>Media multitasking</b>','mmt'),('<b>Attention</b>','attn'),('<b>Information processing theory</b>','ipt'),('<b>bottleneck theory</b>','bott'),('<b>cognitive control</b>','cogc'),('<b>scattered attention hypothesis</b>','scat'),('<b>trained attention hypothesis</b>','trai'),('<b>visual working memory</b>','wmem'),('<b>on-task</b>','onoff'),('<b>mediator</b>','medi'),('<b>time-contingent</b>','tcon'),('<b>CPU_Multitasking</b>','cpum'),('<b>CPU_SRLBehavior</b>','cpus'),('<b>switch-load theory</b>','swit'),('<b>Cronbach\'s alpha</b>','alph'),('<b>Spearman\'s rho</b>','spear'),('<b>Hierarchical regression</b>','hreg'),('<b>trait self-control</b>','tsc'),('<b>procrastination</b>','proc'),('<b>mediation</b>','medi2'),('<b>habit</b>','habit'),('<b>Mediation</b>','medi2'),('<b>Procrastination</b>','proc')]
def tm(html):
    for a,g in TERMS:
        if a in html: html=html.replace(a,a.replace('<b>','<b class="tm" data-g="%s">'%g),1)
    return html
def step(n,d):
    labels='|'.join(l for l,_ in d['cards'][1:]).replace('"','&quot;')
    cards=d['cards'][0]+''.join(c for _,c in d['cards'][1:])
    sid=d['scene'];out=sid.replace('Scene','Out')
    guide='<div class="qguide"><b>🎮 How to play</b><ol>'+''.join('<li>'+g+'</li>' for g in d['guide'])+'</ol></div>'
    w,r=d['trap']
    return f'''<section class="step" data-v2="1" data-t="{d['t']}">
  <div class="shead"><div class="snum">STEP<b>{n}</b></div><div><div class="k">{d['k']}</div><h2>{d['h2']}</h2></div></div>
  <div class="vq">❓ <b>This step answers:</b> {d['vq']}</div>
  <div class="scr">
<figure class="fig"><svg viewBox="0 0 640 506" id="{sid}" role="img" aria-label="{d['t']} (interactive)"></svg>{guide}<figcaption>{d['cap']}</figcaption></figure>
<div class="teach" data-lbl="{labels}"><div class="out" id="{out}" style="margin:0 0 12px"></div>{tm(cards)}<div class="trapb"><b>⚠ The trap</b><span class="w">✗ {w}</span><span class="r">✓ {r}</span></div></div></div>
'''
VERDICT='''<div class="verdict" style="background:#fff;border:2px solid var(--gold);border-radius:16px;padding:14px 16px;margin:14px 0"><div class="eyebrow">📌 The verdict in plain words</div><p class="mini" style="margin:.3em 0 .6em">Each question the review answers, its answer, the evidence behind it, and what is still open.</p><div class="tw"><table class="tb"><thead><tr><th>Question</th><th>Answer</th><th>Evidence</th><th>Still open</th></tr></thead><tbody>
<tr><td><b>Why could media multitasking harm learning?</b></td><td>Attention and working memory are limited; a second medium uses up the capacity learning needs, and the mind switches rather than doing two things at once.</td><td>Information processing theory; bottleneck theory (Broadbent, 1958); working memory predicts multitasking (Redick, 2016).</td><td>Why people differ: working memory is "perhaps" fundamental.</td></tr>
<tr><td><b>Does long-term multitasking scatter or train attention?</b></td><td>Mostly scatter: the evidence fits the scattered attention hypothesis better.</td><td>Dual-task research; in-class studies; no gain with practice (Wood et al., 2012; our link). Pointing the other way: wider attentional scope in heavy multitaskers (Cain &amp; Mitroff, 2011); comprehension intact when the pace can be paused (Pashler et al., 2013).</td><td>Long-term follow-up studies; most studies were short.</td></tr>
<tr><td><b>What does it do in class?</b></td><td>Lower test scores, recall, notes, comprehension and grades, mainly when off-task; it also lowers the scores of neighbours.</td><td>Rosen et al. (2011); Kuznekoff studies; Wood et al. (2012); Downs et al. (2015); Sana et al. (2013); McDonald (2013).</td><td>Other teaching formats: flipped, collaborative, participatory.</td></tr>
<tr><td><b>What does it do while studying?</b></td><td>Lower GPA and exam scores, even with equal study time; much lower efficiency.</td><td>Junco (2012); Karpinski et al. (2013); Patterson (2017); Subrahmanyam et al. (2013); Bowman et al. (2010).</td><td>Types of tasks, difficulty and interest; motivation to multitask.</td></tr>
<tr><td><b>What role do self-regulation and metacognition play?</b></td><td>Students are poor at judging and regulating the cost; more self-regulation goes with less texting and more attention; rereading can save comprehension when the pace is their own.</td><td>Calderwood et al. (2016); Clayson &amp; Haley (2012); Wei et al. (2012); Pashler et al. (2013).</td><td>How to build students' self-regulation of their media use.</td></tr>
</tbody></table></div>
<p style="margin:.8em 0 0;background:var(--pgold);border-radius:12px;padding:10px 14px"><b>The authors' conclusion:</b> media multitasking is "detrimental to academic capacities of college learners" (p. 12). <i>In plain words:</i> using a second medium while learning makes students learn less, or more slowly, and the best long-term protection is their own self-regulation, supported by teachers who design tasks and set clear rules.</p>
<p class="mini" style="margin:.6em 0 0"><b>How this step supports the verdict:</b> Table 1 in the game above shows how many studies found each effect; the guideline cards are the review's own implications (pp. 13–14).</p></div>'''
END='''<div class="endb"><h3>🔒 Lock it in</h3><div class="lock"><div class="t"><b>✎ TIP</b>When a question describes a finding, ask three things. Is it about one moment (bottleneck) or about years of habit (scattered or trained)? Was the use on-task or off-task? Could the student control the pace (homework) or not (lecture)? Those three questions sort almost every exam item on this reading.</div></div><h4>💭 Think of it this way</h4><p class="think">Attention is a single torch in a dark room (our metaphor). You can swing it quickly between two corners, and it feels as if you see both, but each time it leaves the book, the book goes dark. If the book waits for you, you can shine the torch back and reread; in a lecture the speaker keeps talking in the dark. Self-regulation is deciding where to point the torch, and keeping it there.</p><h4>✅ Comprehension check</h4><details class="qc"><summary>1. A student says: "I multitask all day, so I've trained myself to do it well." Which hypothesis is she using, and what does the review say about it?</summary><p>The trained attention hypothesis: frequent media multitasking could train cognitive control. The review says research is more consistent with the scattered attention hypothesis: dual-task research shows a limited system, in-class studies show costs, and practice over three lectures did not help (Wood et al., 2012; we read this as evidence against the trained view). The trained view is not ruled out, because long-term studies are missing, and Cain and Mitroff (2011) found a wider attentional scope in heavy multitaskers.</p></details><details class="qc"><summary>2. Why did students who chatted while reading sometimes understand the text as well as others, while students who chatted during an audio story that kept running did not?</summary><p>Because reading is self-paced: metacognitive students notice the gap and reread, which repairs comprehension at a cost in time (Fox et al., 2009; Bowman et al., 2010). When the audio runs on, missed parts cannot be recovered, so comprehension drops (Pashler et al., 2013). The same logic makes lectures, where the instructor sets the pace, more vulnerable than homework.</p></details><details class="qc"><summary>3. How does self-regulation protect learning according to Wei, Wang and Klausner (2012)?</summary><p>In this survey, students with more self-regulation texted less in class, and less texting went with more sustained attention to classroom learning; texting partly mediates the effect of self-regulation on attention, and attention fully mediates the effect of texting on learning. So: self-regulation → less texting → more attention → more learning.</p></details><h4>🔗 Connection</h4><p>Reading 2 (Joshi, Woodward and Woltering, 2023) takes up two threads of this review: the cost of phone multitasking during academic work, explained with a theory of switching, and the question whether the phone can also support self-regulated learning (Zimmerman's theory from Theme 3). Reading 3 (Troll, Friese and Loschelder, 2021) takes up the review's final message, self-regulation, from the angle of trait self-control and how students handle their phones. Theme 1 returns too: attention and working memory are the limited resources behind every finding here.</p></div>'''
SIDE='''<body>
<div class="app"><aside class="side">
<div><div class="crumb">Educational Psychology · Year 2 · Block 2</div><div class="brand" style="margin-top:6px">Theme 4<span>Digital learning</span></div></div>
<nav class="nav" aria-label="Theme 4 sections">
<button class="nb on" data-p="start">🧭 <span>Start here<small>The theme as one story</small></span></button>
<button class="nb" data-nb="1" type="button">📒 <span>My notebook<small>Words and simple explanations · private</small></span></button>
<div class="nsep">The three readings</div>
<button class="nb" data-p="r-mm">📘 <span>1 · Media multitasking and academic performance<small>May &amp; Elder (2018) · literature review</small></span></button>
<button class="nb" data-p="r-cpu">📗 <span>2 · Cell phone use and self-regulation<small>Joshi et al. (2023) · survey study</small></span></button>
<button class="nb" data-p="r-sc">📙 <span>3 · Self-control and smartphone use<small>Troll et al. (2021) · three studies</small></span></button>
<div class="nsep">Put it together</div>
<button class="nb" data-p="apply">🧩 <span>Compare and apply<small>Readings side by side · guidelines · case clinic</small></span></button>
<div class="nsep">Practise</div>
<a class="nb" href="Theme4_Reading1_Media_Multitasking_Summary.docx" download>📄 <span>Summary reading 1 (Word)<small>Teaching summary to print</small></span></a>
<a class="nb" href="Theme4_Reading2_Cell_Phone_SRL_Summary.docx" download>📄 <span>Summary reading 2 (Word)<small>Teaching summary to print</small></span></a>
<a class="nb" href="Theme4_Reading3_Self_Control_Smartphone_Summary.docx" download>📄 <span>Summary reading 3 (Word)<small>Teaching summary to print</small></span></a>
<a class="nb" href="../edpsy-exams/#t4s1">📝 <span>Practice exams ↗<small>Two Theme 4 sets of 25</small></span></a>
<a class="nb" href="../edpsy-course/">🗺️ <span>Course story ↗<small>All themes on one journey</small></span></a>
</nav>
<div class="prog"><span id="progT">Walk-through steps</span><div class="pbar"><i id="progB"></i></div></div>
</aside>
<main>

<!-- ================= START HERE ================= -->
<section class="panel on" id="p-start">
<div class="hero"><div class="emo">🧭📱</div>
<div class="eyebrow">Theme 4 · Digital learning · Prepared for Sezen</div>
<h1 style="max-width:calc(100% - 120px)">What does the phone in a student's hand do to learning, and how can she stay in charge of it?</h1>
<p class="sub">Almost every student carries a phone into every lecture and every study session. This theme asks what a second screen does to attention and learning, why students misjudge it, and what self-regulation and self-control have to do with it.</p>
</div>

<div class="eyebrow" style="margin-top:6px">The story of this theme · 5 short chapters</div>
<h2 style="margin-top:.1em">What is this theme really for, and how do the readings fit?</h2>
<div class="lede" style="max-width:none;margin:10px 0 14px">
<p><b>🔭 Zoomed out.</b> Theme 1 was about attention and learning strategies, Theme 2 about motivation, Theme 3 about self-regulation. Theme 4 brings them together around one object: the phone or laptop that competes for a student's attention while she learns.</p>
<p><b>Three readings, one line.</b> (1) <b>Media multitasking and academic performance</b> is a literature review: the theories of why multitasking could harm learning, and the evidence in class and while studying. It is the map of the theme. (2) <b>Cell phone use and self-regulation</b> asks whether the phone can also be a tool for self-regulated learning. (3) <b>Self-control and smartphone use</b> asks why students high in self-control do better, and finds that how they handle their phone matters.</p>
<p><b>The five questions of this theme</b> (the meeting's learning goals): What are the different hypotheses about media multitasking, and how are they alike and different? How does media multitasking affect cognitive processes and academic performance? How can self-regulated learning behaviours supported by phone use help performance, and how can phone activities be categorized by self-regulation strategy? What roles do self-regulated learning and self-control play in media multitasking and its effect on achievement? And which strategies can reduce the negative effects of media multitasking in education?</p>
</div>
<p class="mini">Then follow the story chapter by chapter. Use ◀ ▶, the bars or your arrow keys.</p>
<div id="storyDeck" style="margin:10px 0 26px"></div>

<h3>The readings, and what each one is for</h3>
<p class="mini">Each reading has its own walk-through: at every step, Learn (the teaching cards) and Play (a game you act on), with the four tiles below.</p>
<div class="rmap" id="rmap"></div>
</section>

<!-- ================= READING 1 · MEDIA MULTITASKING (May & Elder, 2018) ================= -->
<section class="panel" id="p-r-mm">
<div class="eyebrow">Reading 1 of 3 · Article (literature review) · The map of the theme</div>
<h1>Media multitasking and academic performance</h1>
<p class="cite">May, K. E., &amp; Elder, A. D. (2018). Efficient, helpful, or distracting? A literature review of media multitasking in relation to academic performance. <i>International Journal of Educational Technology in Higher Education, 15</i>, 13.</p>
<div class="rail" data-walk="r-mm"></div>
<div class="walk" id="w-r-mm">
'''
def panel(rid,eye,h1,cite,steps,ver,end):
    b='\n<!-- ================= '+h1.upper()+' ================= -->\n<section class="panel" id="p-'+rid+'">\n<div class="eyebrow">'+eye+'</div>\n<h1>'+h1+'</h1>\n<p class="cite">'+cite+'</p>\n<div class="rail" data-walk="'+rid+'"></div>\n<div class="walk" id="w-'+rid+'">\n'
    for i,d in enumerate(steps):
        h=step(i+1,d)
        if i==len(steps)-1: h+=ver+end+'\n'
        b+='\n<!-- '+str(i+1)+' '+d['t'].upper()+' -->\n'+h+'</section>\n'
    return b+'\n</div></section>\n'
k=SIDE.index('\n<!-- ================= READING 1')
body=SIDE[:k]
body+=panel('r-mm','Reading 1 of 3 · Article (literature review) · The map of the theme','Media multitasking and academic performance','May, K. E., &amp; Elder, A. D. (2018). Efficient, helpful, or distracting? A literature review of media multitasking in relation to academic performance. <i>International Journal of Educational Technology in Higher Education, 15</i>, 13.',STEPS,VERDICT,END)
if 'STEPS2' in dir(): body+=panel('r-cpu','Reading 2 of 3 · Article (survey study) · The phone as distraction and as tool','Cell phone use and self-regulation','Joshi, S. C., Woodward, J., &amp; Woltering, S. (2023). Cell phone use distracts young adults from academic work with limited benefit to self-regulatory behavior. <i>Current Psychology, 42</i>, 27071–27087.',STEPS2,VERDICT2,END2)
if 'STEPS3' in dir(): body+=panel('r-sc','Reading 3 of 3 · Article (three studies) · Self-control and the phone','Self-control and smartphone use','Troll, E. S., Friese, M., &amp; Loschelder, D. D. (2021). How students’ self-control and smartphone-use explain their academic performance. <i>Computers in Human Behavior, 117</i>, 106624.',STEPS3,VERDICT3,END3)
body+='\n<div id="readingPanels"></div>\n</main></div>\n'
open('body.html','w',encoding='utf-8').write(body)
ALL=STEPS+(STEPS2 if 'STEPS2' in dir() else [])+(STEPS3 if 'STEPS3' in dir() else [])
for d in ALL:
    assert '—' not in str(d), ('em dash',d['t'])
    n=len(d['cards'])-1
print('steps',len(ALL),'words',len(re.sub(r'<[^>]+>',' ',''.join(c if isinstance(c,str) else c[1] for d in ALL for c in d['cards'])).split()))
