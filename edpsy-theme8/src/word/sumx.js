const fs=require('fs');
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ShadingType,AlignmentType,BorderStyle,HeadingLevel,Footer,PageNumber,LevelFormat,ImageRun}=require('docx');
const path=require('path');function FIG(k){const f=path.join(__dirname,'figs',k+'.png');const b=fs.readFileSync(f);const w=b.readUInt32BE(16),h=b.readUInt32BE(20);const W2=600;return new Paragraph({children:[new ImageRun({type:'png',data:b,transformation:{width:W2,height:Math.round(h*W2/w)}})],spacing:{before:120,after:200},alignment:AlignmentType.CENTER})}
const NAVY='2B3A5C',GOLD='B8923A',GREY='5D6472',SAGE='4F7A5A',CLAY='A8553D',F='Garamond';
const W=9026;
function runs(t,o={}){const out=[];t.split(/(\*\*[^*]+\*\*)/).forEach(s=>{if(!s)return;const b=s.startsWith('**');out.push(new TextRun({text:b?s.slice(2,-2):s,bold:b||o.bold,italics:o.italics,color:o.color,font:F,size:o.size||24}))});return out}
const P=(t,o={})=>new Paragraph({children:runs(t,o),spacing:{after:o.after??140,line:o.size>40?(o.size*13):300},alignment:o.align,keepNext:o.keepNext});
const H1=t=>new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun({text:t,font:F,size:34,bold:true,color:NAVY})],spacing:{before:360,after:120},keepNext:true});
const H2=t=>new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun({text:t,font:F,size:26,bold:true,color:GOLD})],spacing:{before:200,after:80},keepNext:true});
const Q=t=>new Paragraph({children:[new TextRun({text:'The question: ',bold:true,font:F,size:24,color:NAVY}),...runs(t,{italics:true})],spacing:{after:160}});
const BUL=t=>new Paragraph({numbering:{reference:'b',level:0},children:runs(t),spacing:{after:80,line:290}});
const brd={style:BorderStyle.SINGLE,size:4,color:'D9D3C4'};
function cell(t,w,fill,bold){return new TableCell({width:{size:w,type:WidthType.DXA},shading:fill?{type:ShadingType.CLEAR,color:'auto',fill}:undefined,margins:{top:80,bottom:80,left:110,right:110},borders:{top:brd,bottom:brd,left:brd,right:brd},children:[new Paragraph({children:runs(t,{size:22,bold}),spacing:{after:0,line:270}})]})}
function table(head,rows,ws){return new Table({width:{size:W,type:WidthType.DXA},columnWidths:ws,rows:[new TableRow({tableHeader:true,children:head.map((h,i)=>cell(h,ws[i],'E7EBF3',true))}),...rows.map(r=>new TableRow({cantSplit:true,children:r.map((c,i)=>cell(c,ws[i],i===0?'FBF8F1':undefined))}))]})}
function box(title,lines,fill,col){return new Table({width:{size:W,type:WidthType.DXA},columnWidths:[W],rows:[new TableRow({cantSplit:true,children:[new TableCell({width:{size:W,type:WidthType.DXA},shading:{type:ShadingType.CLEAR,color:'auto',fill},margins:{top:120,bottom:120,left:180,right:180},borders:{top:{style:BorderStyle.SINGLE,size:4,color:col},bottom:{style:BorderStyle.SINGLE,size:4,color:col},left:{style:BorderStyle.SINGLE,size:24,color:col},right:{style:BorderStyle.SINGLE,size:4,color:col}},children:[new Paragraph({children:[new TextRun({text:title,bold:true,font:F,size:23,color:col})],spacing:{after:60}}),...lines.map(l=>new Paragraph({children:runs(l,{size:23}),spacing:{after:60,line:280}}))]})]})]})}
const TRAP=(w,r)=>box('The trap',['✗ '+w,'✓ '+r],'FBECEA',CLAY);
const SP=()=>new Paragraph({children:[],spacing:{after:120}});
const C=[];const add=(...x)=>C.push(...x);

const CFG=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const R1=JSON.parse(fs.readFileSync(CFG.json,'utf8'));
const ANS=t=>new Paragraph({children:[new TextRun({text:'★ ',bold:true,font:F,size:24,color:GOLD}),...runs(t,{bold:true})],shading:{type:ShadingType.CLEAR,color:'auto',fill:'F6EEDD'},border:{left:{style:BorderStyle.SINGLE,size:24,color:GOLD,space:8}},indent:{left:160,right:160},spacing:{before:60,after:160,line:300},keepNext:true});
const SO=t=>new Paragraph({children:[new TextRun({text:'So this means: ',bold:true,font:F,size:24,color:SAGE}),...runs(t)],spacing:{after:160,line:300}});
add(new Paragraph({children:[new TextRun({text:'EDUCATIONAL PSYCHOLOGY · THEME 8 · SKILL LEARNING AND TRANSFER',font:F,size:22,bold:true,color:GOLD})],spacing:{after:80}}),
 new Paragraph({children:[new TextRun({text:CFG.title,font:F,size:48,bold:true,color:NAVY})],spacing:{after:100}}),
 P(CFG.cite,{size:22,italics:true,color:GREY}),
 box('How to use this summary',['It follows the '+CFG.nsteps+' steps of the walk-through on your dashboard. Each step starts with the question it answers. Each section gives the answer first, then the logic, the studies in plain words, and what it means.','Examples marked "our example" are ours, not the authors\'. Page numbers refer to the reading.'],'E7EBF3',NAVY),SP());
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
 sections:[{properties:{page:{margin:{top:1200,bottom:1200,left:1440,right:1440}}},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:'Theme 8 · '+CFG.short+' · Teaching summary · ',font:F,size:22,color:GREY}),new TextRun({children:[PageNumber.CURRENT],font:F,size:22,color:GREY})]})]})},children:C}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(CFG.out,b);console.log('ok')});
