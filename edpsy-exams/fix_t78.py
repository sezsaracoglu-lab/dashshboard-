# Fact-check fixes for Meetings 7 and 8 (applied after build_t7.py / build_t8.py)
import json
F={
('t8s2',17):{'q':"In Exhibit 1, which two consequence cues are reverse-scored, so that more of them means a worse climate?",'o3':"Positive feedback and punishment",'why':"Among the consequence cues, <b>punishment</b> and <b>no feedback</b> are reverse-scored. Social cues, a situation cue, are reverse-scored too."},
('t7s1',8):{'why':"<b>NCLB (2002)</b>: by 2005–2006 all states tested reading and maths annually in grades 3–11 (once in grades 10–12), with adequate yearly progress. ESSA (2015) gave states more flexibility."},
('hyt7',22):{'o3':"Teachers rarely interpreted evidence correctly, so they did not act on it"},
('t7s1',4):{'o3':"Schools should stop assessing content knowledge and assess only dispositions"},
('t7s2',9):{'o3':"Teachers did not endorse views of learning consistent with SRL"},
('t7s2',19):{'o3':"Feedback: she should have told him the rule again first"},
('hyt7',10):{'q':"Cauley and McMillan cite Butler and Nisan (1986) on feedback. Which kind of feedback influenced students' interest and commitment most positively?",'o2':"No feedback at all",'o3':"A rank compared with the class"},
('hyt7',4):{'why':"<b>Data literacy</b> means using multiple sources of data (climate, attendance, behaviour, family information). It is broader than assessment: McMillan notes assessment is typically portrayed as one, relatively small, component of it."},
('t7s1',9):{'o0':"Assessment is typically portrayed as one, relatively small, part of data literacy",'why':"Data literacy also covers climate, attendance, behaviour and family data; assessment is typically portrayed as one, relatively small, component of it."},
('hyt7',7):{'why':"Formative assessment needs three components: <b>evidence</b> of understanding, the <b>feedback</b> given to students, and <b>shifts</b> in the way students learn; by Popham's definition, teachers also adjust instruction in response. Evidence alone is not formative assessment."},
}
for fn in ('hyt7.js','t7.js','hyt8.js','t8.js'):
    out=[]
    for line in open('sets/'+fn,encoding='utf-8').read().split('\n'):
        if line.startswith('EXAMS.push('):
            o=json.loads(line[len('EXAMS.push('):-2])
            for i,q in enumerate(o['questions']):
                for k,v in F.get((o['id'],i),{}).items():
                    if k[0]=='o' and k[1:].isdigit(): q['o'][int(k[1:])]=v
                    else: q[k]=v
            line='EXAMS.push('+json.dumps(o,ensure_ascii=False)+');'
        out.append(line)
    open('sets/'+fn,'w',encoding='utf-8').write('\n'.join(out))
