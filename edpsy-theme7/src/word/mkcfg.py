import json,re,html,os
os.chdir('/home/claude/dashshboard-/edpsy-theme7/src')
for f in ['r2_end.py','r3_end.py']: exec(open(f,encoding='utf-8').read())
T=lambda s:html.unescape(re.sub('<[^>]+>','',s)).strip()
def rows(V): return [[T(c[0]),T(c[1])+' ('+T(c[2])+')',T(c[3])] for c in [re.findall(r'<td>(.*?)</td>',r) for r in re.findall(r'<tr>(<td>.*?)</tr>',V)]]
def conc(V):
    m=re.search(r'<b>(The authors\' conclusion[^<]*?):</b>(.*?)</p>',V,re.S);return T(m.group(1)),T(m.group(2))
C=[('r2','STEPS2','Theme7_Reading2_Formative_Assessment_Summary.docx','Formative assessment techniques to support motivation and achievement','Reading 2 · Cauley & McMillan (2010)',5,'Cauley, K. M., & McMillan, J. H. (2010). Formative assessment techniques to support student motivation and achievement. The Clearing House, 83(1), 1–6.',VERDICT2),
 ('r3','STEPS3','Theme7_Reading3_CASRL_Framework_Summary.docx','A framework for classroom assessment, learning and self-regulation','Reading 3 · Chen & Bonner (2020)',6,'Chen, P. P., & Bonner, S. M. (2020). A framework for classroom assessment, learning, and self-regulation. Assessment in Education: Principles, Policy & Practice, 27(4), 373–393.',VERDICT3)]
for k,st,out,title,short,n,cite,V in C:
    ct,cc=conc(V)
    json.dump({'json':'word/'+k+'.json','out':'/home/claude/dashshboard-/edpsy-theme7/'+out,'title':title,'short':short,'nsteps':n,'cite':cite,'verdict':rows(V),'concT':ct,'conc':cc},open('word/c'+k[1]+'.json','w'),ensure_ascii=False)
    print(k,len(rows(V)),ct)
