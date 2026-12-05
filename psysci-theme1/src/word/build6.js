// Word notes for section 6, generated from cards6.json (run extract6.py first).
const fs=require('fs'),path=require('path');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,Table,TableRow,TableCell,WidthType,ShadingType,BorderStyle,LevelFormat,AlignmentType,Footer,PageNumber}=require('docx');
const D=JSON.parse(fs.readFileSync(path.join(__dirname,'cards6.json'),'utf8'));
const F='Garamond',NAVY='34466B',GOLD='A8854A';
const clean=s=>s.replace(/\s+/g,' ').replace(/⭐|→|✗|✓/g,'');
const R=(runs,o={})=>runs.map(r=>new TextRun({text:r[0].replace(/\s+/g,' '),bold:r[1]||o.bold,italics:r[2],font:F,size:24}));
const P=(runs,o={})=>new Paragraph({children:R(runs),spacing:{after:120,line:300},...o});
const txt=(t,o={})=>new TextRun({text:t,font:F,size:24,...o});
const none={style:BorderStyle.NONE,size:0,color:'FFFFFF'};
const kids=[];
kids.push(new Paragraph({children:[txt('PSYCHOLOGICAL SCIENCE · THEME 1 · MEETING 1',{size:22,bold:true,color:GOLD})],spacing:{after:60}}));
kids.push(new Paragraph({heading:HeadingLevel.TITLE,children:[new TextRun({text:'From the lecture: choosing a design and balancing it',font:F,size:44,bold:true,color:NAVY})],spacing:{after:120}}));
kids.push(new Paragraph({children:[txt('Teaching notes for section 6 of the dashboard, in the same order and wording as the cards. Prepared for Sezen. Source: the pass the year reader Practical: Psychological Science (edition 2026-27), Meeting 1, sections 1.2 and 1.10 to 1.13 (reader pp. 1 and 12 to 16). We have not seen the lecture slides, so these notes go only as far as the reader does. Examples marked "our example" are ours.',{italics:true,size:22})],spacing:{after:200,line:280}}));
D.steps.forEach((s,si)=>{
  kids.push(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:(si+1)+'. '+s.title,font:F,size:32,bold:true,color:NAVY})],spacing:{before:280,after:80},keepNext:true}));
  s.cards.forEach(c=>{
    if(c.type==='open'){kids.push(new Paragraph({children:[txt('The question: ',{bold:true,color:GOLD}),txt(clean(c.q),{bold:true})],spacing:{after:80,line:300}}));kids.push(P([['Why this matters. ',true,false]].concat(c.why)));return}
    if(/^What can you now answer/.test(c.q)){kids.push(new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun({text:'What you can now answer',font:F,size:26,bold:true,color:NAVY})],spacing:{before:160,after:60},keepNext:true}));
      c.items.forEach(it=>kids.push(new Paragraph({children:R(it),numbering:{reference:'bul',level:0},spacing:{after:40,line:290}})));if(c.after.length)kids.push(P(c.after));return}
    kids.push(new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun({text:c.q,font:F,size:26,bold:true,color:NAVY})],spacing:{before:160,after:60},keepNext:true}));
    kids.push(new Paragraph({children:[txt(clean(c.ans),{bold:true})],shading:{type:ShadingType.CLEAR,fill:'F6EEDD'},border:{left:{style:BorderStyle.SINGLE,size:18,color:'C9A96E',space:6}},spacing:{after:100,line:300},indent:{left:120}}));
    if(c.before.length)kids.push(P(c.before));
    c.items.forEach(it=>kids.push(new Paragraph({children:R(it),numbering:{reference:'bul',level:0},spacing:{after:40,line:290}})));
    if(c.after.some(r=>r[0].trim()))kids.push(P(c.after));
    if(c.so.length)kids.push(P(c.so));
  });
  kids.push(new Paragraph({children:[txt('The trap. ',{bold:true,color:'C0392B'}),txt('Wrong: '+clean(s.trap[0])+' ',{}),txt('Right: '+clean(s.trap[1]),{bold:true})],spacing:{before:80,after:120,line:300}}));
  if(si===1){const rows=D.tables[0],W=[2300,900,2700,3126];
    kids.push(new Paragraph({children:[txt('Four designs for oxytocin × stakes, N = 64 (redrawn from the reader, p. 13)',{bold:true,color:NAVY})],spacing:{before:100,after:60},keepNext:true}));
    kids.push(new Table({width:{size:9026,type:WidthType.DXA},columnWidths:W,rows:rows.map((r,ri)=>new TableRow({children:r.map((c,ci)=>new TableCell({width:{size:W[ci],type:WidthType.DXA},shading:ri===0?{type:ShadingType.CLEAR,fill:NAVY}:undefined,margins:{top:60,bottom:60,left:90,right:90},children:[new Paragraph({children:[txt(c,{size:22,bold:ri===0||ci===0,color:ri===0?'FFFFFF':undefined})]})]}))}))}));
    kids.push(new Paragraph({children:[],spacing:{after:80}}))}
});
kids.push(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:'The verdict in plain words',font:F,size:32,bold:true,color:NAVY})],spacing:{before:280,after:80},keepNext:true}));
D.tables[1].slice(1).forEach(r=>{kids.push(new Paragraph({children:[txt(r[0].replace(/^\d · /,'')+' ',{bold:true,color:NAVY}),txt(r[1]+' '),txt('Example: '+r[2].replace(/\s*\(Step \d\)/,'')+' ',{italics:true}),txt('Still open: '+r[3])],numbering:{reference:'num',level:0},spacing:{after:80,line:295}}))});
kids.push(new Paragraph({children:[txt('Overall conclusion, in the reader\'s own summary (p. 16): within-subjects designs give more power with fewer participants, but bring order effects, so you counterbalance both order and stimuli.',{bold:true})],shading:{type:ShadingType.CLEAR,fill:'F6EEDD'},spacing:{before:100,after:100,line:300}}));
kids.push(new Paragraph({children:[txt('Exam tip. ',{bold:true,color:GOLD}),txt('For any design question, write three things before you look at the options: the variables with their levels, between or within for each variable, and whether people were assigned or measured. Then count: cells = levels multiplied, versions = orders × sets.')],spacing:{after:80,line:300}}));
const doc=new Document({styles:{default:{document:{run:{font:F,size:24}},title:{run:{font:F,size:44,bold:true},paragraph:{spacing:{before:0,after:120}}},heading1:{run:{font:F,size:32,bold:true},paragraph:{spacing:{before:280,after:80},keepNext:true}},heading2:{run:{font:F,size:26,bold:true},paragraph:{spacing:{before:160,after:60},keepNext:true}}}},
 numbering:{config:[{reference:'bul',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:500,hanging:260}}}}]},{reference:'num',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:500,hanging:320}}}}]}]},
 sections:[{properties:{page:{margin:{top:1200,bottom:1200,left:1440,right:1440}}},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[txt('Psychological Science · Theme 1 · Section 6 · page ',{size:22,color:'6B7280'}),new TextRun({children:[PageNumber.CURRENT],font:F,size:22,color:'6B7280'})]})]})},children:kids}]});
Packer.toBuffer(doc).then(b=>{const o=path.join(__dirname,'..','..','Theme1_Section6_From_the_lecture_Notes.docx');fs.writeFileSync(o,b);console.log('wrote',o,b.length)});
