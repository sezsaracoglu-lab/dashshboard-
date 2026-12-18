const CFG=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const R1=JSON.parse(fs.readFileSync(CFG.json,'utf8'));
const ANS=t=>new Paragraph({children:[new TextRun({text:'★ ',bold:true,font:F,size:24,color:GOLD}),...runs(t,{bold:true})],shading:{type:ShadingType.CLEAR,color:'auto',fill:'F6EEDD'},border:{left:{style:BorderStyle.SINGLE,size:24,color:GOLD,space:8}},indent:{left:160,right:160},spacing:{before:60,after:160,line:300},keepNext:true});
const SO=t=>new Paragraph({children:[new TextRun({text:'So this means: ',bold:true,font:F,size:24,color:SAGE}),...runs(t)],spacing:{after:160,line:300}});
add(new Paragraph({children:[new TextRun({text:'EDUCATIONAL PSYCHOLOGY · THEME 4 · DIGITAL LEARNING',font:F,size:22,bold:true,color:GOLD})],spacing:{after:80}}),
 new Paragraph({children:[new TextRun({text:CFG.title,font:F,size:48,bold:true,color:NAVY})],spacing:{after:100}}),
 P(CFG.cite,{size:22,italics:true,color:GREY}),
 box('How to use this summary',['It follows the '+CFG.nsteps+' steps of the walk-through on your dashboard. Each step starts with the question it answers. Each section gives the answer first, then the logic, the studies in plain words, and what it means.','Examples marked "our example" are ours, not the authors\'. Page numbers refer to the article.'],'E7EBF3',NAVY),SP());
R1.forEach(s=>{
 add(H1('Step '+s.n+' · '+s.h2),Q(s.q),P('**Why this matters.** '+s.why));
 s.cards.forEach(c=>{add(H2(c.h));
  c.lines.forEach(l=>{if(l.startsWith('§FIG '))add(FIG(l.slice(5).trim()));else if(l.startsWith('§ANS '))add(ANS(l.slice(5)));else if(l.startsWith('§SO '))add(SO(l.slice(4).trim()));else if(l.startsWith('§LI '))add(BUL(l.slice(4)));else add(P(l))})});
 add(TRAP(s.trap[0],s.trap[1]),SP());
 add(table(['What you can now answer','In short'],s.recap.map(r=>[r[0],r[1]]),[2900,W-2900]),SP());
});
add(H1('The verdict in plain words'),table(['Question','Answer','Still open'],CFG.verdict,[2600,4000,W-6600]),SP(),box(CFG.concT,[CFG.conc],'F6EEDD',GOLD));
const doc=new Document({numbering:{config:[{reference:'b',levels:[{level:0,format:LevelFormat.BULLET,text:'•',alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:300}}}}]}]},
 styles:{default:{document:{run:{font:F,size:24}}},paragraphStyles:[{id:'Heading1',name:'Heading 1',basedOn:'Normal',next:'Normal',run:{font:F,size:34,bold:true,color:NAVY},paragraph:{spacing:{before:360,after:120},keepNext:true,outlineLevel:0}},{id:'Heading2',name:'Heading 2',basedOn:'Normal',next:'Normal',run:{font:F,size:26,bold:true,color:GOLD},paragraph:{spacing:{before:200,after:80},keepNext:true,outlineLevel:1}}]},
 sections:[{properties:{page:{margin:{top:1200,bottom:1200,left:1440,right:1440}}},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:'Theme 4 · '+CFG.short+' · Teaching summary · ',font:F,size:22,color:GREY}),new TextRun({children:[PageNumber.CURRENT],font:F,size:22,color:GREY})]})]})},children:C}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(CFG.out,b);console.log('ok')});
