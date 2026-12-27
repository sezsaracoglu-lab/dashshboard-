import json,re,html,os
os.chdir('/home/claude/dashshboard-/edpsy-theme8/src')
for f in ['r2_end.py','r3_end.py']: exec(open(f,encoding='utf-8').read())
T=lambda s:html.unescape(re.sub('<[^>]+>','',s)).strip()
def rows(V): return [[T(c[0]),T(c[1])+' ('+T(c[2])+')',T(c[3])] for c in [re.findall(r'<td>(.*?)</td>',r) for r in re.findall(r'<tr>(<td>.*?)</tr>',V)]]
def conc(V):
    m=re.search(r'<b>(The authors\' conclusion[^<]*?):</b>(.*?)</p>',V,re.S);return T(m.group(1)),T(m.group(2))
C=[('r2','STEPS2','Theme8_Reading2_Transfer_of_Training_Summary.docx','Theories supporting transfer of training','Reading 2 · Yamnill & McLean (2001)',6,'Yamnill, S., & McLean, G. N. (2001). Theories supporting transfer of training. Human Resource Development Quarterly, 12(2), 195–208.',VERDICT2),
 ('r3','STEPS3','Theme8_Reading3_Adaptive_Expertise_Summary.docx','Beyond the tensions within transfer theories: implications for adaptive expertise','Reading 3 · Cheung & Kulasegaram (2022)',6,'Cheung, J. J. H., & Kulasegaram, K. M. (2022). Beyond the tensions within transfer theories: Implications for adaptive expertise in the health professions. Advances in Health Sciences Education, 27(5), 1293–1315.',VERDICT3)]
for k,st,out,title,short,n,cite,V in C:
    ct,cc=conc(V)
    json.dump({'json':'word/'+k+'.json','out':'/home/claude/dashshboard-/edpsy-theme8/'+out,'title':title,'short':short,'nsteps':n,'cite':cite,'verdict':rows(V),'concT':ct,'conc':cc},open('word/c'+k[1]+'.json','w'),ensure_ascii=False)
    print(k,len(rows(V)),ct)
