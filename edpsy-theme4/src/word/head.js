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

