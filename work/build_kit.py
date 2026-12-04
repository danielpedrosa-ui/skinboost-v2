from pathlib import Path
import re, html, json, zipfile
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, Preformatted, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from pypdf import PdfReader

ROOT=Path('/Users/macbookd/Documents/ChatGPT/skinboost-V2/outputs')
pdfmetrics.registerFont(TTFont('SB','/Users/macbookd/Documents/ChatGPT/skinboost-V2/output/brand-color-study/fonts/Inter-Regular.ttf'))
pdfmetrics.registerFont(TTFont('SB-Bold','/Users/macbookd/Documents/ChatGPT/skinboost-V2/output/brand-color-study/fonts/Inter-Bold.ttf'))
pdfmetrics.registerFontFamily('SB',normal='SB',bold='SB-Bold',italic='SB',boldItalic='SB-Bold')
styles=getSampleStyleSheet()
styles.add(ParagraphStyle(name='BodySB',fontName='SB',fontSize=10,leading=15,spaceAfter=6,textColor=HexColor('#352333')))
for name,size,leading in [('TitleSB',27,33),('H1SB',18,23),('H2SB',13,18),('H3SB',11,16)]:
    styles.add(ParagraphStyle(name=name,fontName='SB-Bold',fontSize=size,leading=leading,spaceBefore=13,spaceAfter=9,keepWithNext=True,textColor=HexColor('#352333')))
styles.add(ParagraphStyle(name='CellSB',fontName='SB',fontSize=8,leading=11,textColor=HexColor('#352333')))

def rich(text):
    text=html.escape(text)
    text=re.sub(r'\[([^\]]+)\]\((https?://[^)]+)\)',r'<link href="\2" color="#352333">\1</link>',text)
    text=re.sub(r'\[([^\]]+)\]\(([^)]+)\)',r'\1',text)
    text=re.sub(r'\*\*(.*?)\*\*',r'<b>\1</b>',text)
    return text.replace('`','')

def footer(c,doc):
    c.setFillColor(HexColor('#352333'));c.setFont('SB',8)
    c.drawString(45,25,'SkinBoost / case fictício para workshop')
    c.drawRightString(550,25,str(doc.page))

def build(src,dst,append_refs=False):
    lines=(ROOT/src).read_text().splitlines()
    if append_refs:
        refs=(ROOT/'SkinBoost-referencias.md').read_text()
        hero=refs.split('## Prompt e conversa no hero\n',1)[1].split('## Complementares do briefing',1)[0]
        lines += ['','## Apêndice — prompt e conversa no hero','', 'Referências visuais consultadas em 25 de outubro de 2026. A avaliação se concentra na interface, sem testar a qualidade das respostas.','']+hero.splitlines()
    story=[];i=0
    while i<len(lines):
        l=lines[i].strip()
        if not l: i+=1;continue
        if l.startswith('```'):
            code=[];i+=1
            while i<len(lines) and not lines[i].startswith('```'):
                code.append(lines[i]);i+=1
            # Keep the sitemap as searchable text, using indentation supported by Arial.
            for line in code:
                depth=len(line)-len(line.lstrip())
                clean=line.replace('├','').replace('└','').replace('─','').replace('│',' ').strip()
                story.append(Paragraph('&nbsp;'*(depth+2)+html.escape(clean),styles['BodySB']))
        elif l.startswith('|'):
            rows=[]
            while i<len(lines) and lines[i].strip().startswith('|'):
                cells=[s.strip() for s in lines[i].strip().strip('|').split('|')]
                if not all(re.fullmatch(r'[:\- ]+',s or '-') for s in cells):rows.append(cells)
                i+=1
            count=max(map(len,rows));widths=[505/count]*count
            data=[[Paragraph(rich(v),styles['CellSB']) for v in row] for row in rows]
            t=Table(data,colWidths=widths,repeatRows=1,hAlign='LEFT')
            t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),HexColor('#F4EFE9')),('VALIGN',(0,0),(-1,-1),'TOP'),('BOTTOMPADDING',(0,0),(-1,-1),7),('TOPPADDING',(0,0),(-1,-1),7),('LINEBELOW',(0,0),(-1,-1),0.3,HexColor('#BEA9B9'))]))
            story.extend([t,Spacer(1,10)]);continue
        elif l.startswith('!['):
            m=re.search(r'\(([^)]+)\)',l)
            p=ROOT/m.group(1)
            w,h=ImageReader(str(p)).getSize();iw=505;ih=iw*h/w
            if ih>325:iw*=325/ih;ih=325
            story.extend([Image(str(p),width=iw,height=ih),Spacer(1,10)])
        elif l.startswith('#'):
            n=len(l)-len(l.lstrip('#'));sty={1:'TitleSB',2:'H1SB',3:'H2SB'}.get(n,'H3SB')
            story.append(Paragraph(rich(l.lstrip('#').strip()),styles[sty]))
        else:
            if l.startswith('- '):l='• '+l[2:]
            story.append(Paragraph(rich(l),styles['BodySB']))
        i+=1
    if src == 'SkinBoost-roteiro.md':
        for j,item in enumerate(story):
            if isinstance(item,Paragraph) and item.getPlainText().startswith('8. Checklist de encerramento'):
                story=story[:j]+[KeepTogether(story[j:])]
                break
    doc=SimpleDocTemplate(str(ROOT/dst),pagesize=(595.28,841.89),leftMargin=45,rightMargin=45,topMargin=40,bottomMargin=47,title=src.removesuffix('.md'),author='SkinBoost / workshop')
    doc.build(story,onFirstPage=footer,onLaterPages=footer)

build('SkinBoost-projeto.md','SkinBoost-documentacao.pdf',True)
build('SkinBoost-roteiro.md','SkinBoost-roteiro.pdf')
manifest={}
for name in ['SkinBoost-apresentacao.pdf','SkinBoost-documentacao.pdf','SkinBoost-roteiro.pdf']:
    p=ROOT/name;r=PdfReader(p);manifest[name]={'pages':len(r.pages),'bytes':p.stat().st_size}
    assert len(r.pages)>0
assert manifest['SkinBoost-apresentacao.pdf']['pages']==24
with zipfile.ZipFile(ROOT/'SkinBoost-kit-completo.zip','w',zipfile.ZIP_DEFLATED) as z:
    for p in sorted(ROOT.rglob('*')):
        if p.is_file() and p.suffix!='.zip' and 'previas' not in p.relative_to(ROOT).parts:z.write(p,'SkinBoost-kit/'+str(p.relative_to(ROOT)))
print(json.dumps(manifest,indent=2))
print('ZIP:',(ROOT/'SkinBoost-kit-completo.zip').stat().st_size)
