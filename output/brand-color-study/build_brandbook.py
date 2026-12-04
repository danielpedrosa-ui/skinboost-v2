from pathlib import Path
import re, math, xml.etree.ElementTree as ET
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'output/pdf'; OUT.mkdir(parents=True,exist_ok=True)
pdfmetrics.registerFont(TTFont('Inter',str(Path(__file__).parent/'fonts/Inter-Regular.ttf')))
pdfmetrics.registerFont(TTFont('InterB',str(Path(__file__).parent/'fonts/Inter-Bold.ttf')))
P='#352333'; S='#F4EFE9'; M='#BEA9B9'; C='#B59A75'; W='#FFFCF8'
svg=ET.parse(ROOT/'output/brand-color-study/skinboost-original.svg').getroot()
WID,HEI=960,600
c=canvas.Canvas(str(OUT/'skinboost-brandbook.pdf'),pagesize=(WID,HEI))
c.setTitle('Skinboost | Brandbook | Ameixa profunda')
c.setAuthor('Skinboost')

def color(x): return HexColor(x)
def rect(x,y,w,h,fill):
 c.setFillColor(color(fill));c.rect(x,y,w,h,fill=1,stroke=0)
def text(x,y,t,size=14,fill=P,font='Inter'):
 c.setFillColor(color(fill));c.setFont(font,size);c.drawString(x,y,t)
def para(x,y,t,width=380,size=14,fill=P):
 st=ParagraphStyle('body',fontName='Inter',fontSize=size,leading=size*1.48,textColor=color(fill))
 p=Paragraph(t,st);_,h=p.wrap(width,500);p.drawOn(c,x,y-h);return h
def line(x1,y1,x2,y2,col=M,width=.6):
 c.setStrokeColor(color(col));c.setLineWidth(width);c.line(x1,y1,x2,y2)

def svgpath(d):
 tokens=re.findall(r'[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?',d)
 path=c.beginPath();i=0;cmd=None;x=y=0;sx=sy=0;ctrl=None;prev=''
 counts={'M':2,'L':2,'H':1,'V':1,'C':6,'S':4,'Q':4,'T':2}
 while i<len(tokens):
  if tokens[i].isalpha():
   cmd=tokens[i];i+=1
   if cmd.upper()=='Z':path.close();x,y=sx,sy;ctrl=None;prev='Z';continue
  op=cmd.upper();n=counts[op];a=list(map(float,tokens[i:i+n]));i+=n
  rel=cmd.islower();ox,oy=x,y
  def pt(j):return (a[j]+(ox if rel else 0),a[j+1]+(oy if rel else 0))
  if op=='M':x,y=pt(0);path.moveTo(x,y);sx,sy=x,y;cmd='l' if rel else 'L';ctrl=None
  elif op=='L':x,y=pt(0);path.lineTo(x,y);ctrl=None
  elif op=='H':x=a[0]+(ox if rel else 0);path.lineTo(x,y);ctrl=None
  elif op=='V':y=a[0]+(oy if rel else 0);path.lineTo(x,y);ctrl=None
  elif op=='C':
   p1=pt(0);p2=pt(2);x,y=pt(4);path.curveTo(*p1,*p2,x,y);ctrl=p2
  elif op=='S':
   p1=(2*ox-ctrl[0],2*oy-ctrl[1]) if prev in ['C','S'] and ctrl else (ox,oy)
   p2=pt(0);x,y=pt(2);path.curveTo(*p1,*p2,x,y);ctrl=p2
  elif op in ['Q','T']:
   q=pt(0) if op=='Q' else ((2*ox-ctrl[0],2*oy-ctrl[1]) if prev in ['Q','T'] and ctrl else (ox,oy))
   x,y=pt(2 if op=='Q' else 0);path.curveTo(ox+2/3*(q[0]-ox),oy+2/3*(q[1]-oy),x+2/3*(q[0]-x),y+2/3*(q[1]-y),x,y);ctrl=q
  prev=op
 return path

def logo(x,y,w,fill=P):
 c.saveState();c.translate(x,y+w*211.16/1145.09);c.scale(w/1145.09,-w/1145.09);c.setFillColor(color(fill))
 for e in svg.iter():
  tag=e.tag.split('}')[-1]
  if tag=='path':c.drawPath(svgpath(e.attrib['d']),fill=1,stroke=0,fillMode=1)
  elif tag=='circle':c.circle(float(e.attrib['cx']),float(e.attrib['cy']),float(e.attrib['r']),stroke=0,fill=1)
 c.restoreState()

symbol_svg=ET.parse(ROOT/'output/brand-color-study/simbolos/skinboost-simbolo2-original.svg').getroot()
def symbol(x,y,w,fill=P):
 c.saveState();c.translate(x,y+w);c.scale(w/133.21,-w/133.21);c.setFillColor(color(fill))
 for e in symbol_svg.iter():
  if e.tag.split('}')[-1]=='path':c.drawPath(svgpath(e.attrib['d']),fill=1,stroke=0,fillMode=0)
 c.restoreState()

page=0
def start(section,title=None,dark=False):
 global page
 page+=1;bg=P if dark else S;fg=S if dark else P;rect(0,0,960,600,bg)
 text(48,556,'SKINBOOST / BRAND GUIDELINES',10,fg)
 text(48,520,section.upper(),11,C)
 if title:text(48,467,title,32,fg)
 line(48,40,912,40,M,.4);text(48,22,'AMEIXA PROFUNDA  /  OUTUBRO 2026',9,fg);text(868,22,f'{page:02d} / 15',9,fg)
def end():c.showPage()

start('Identidade visual',dark=True)
logo(70,275,820,S)
text(72,184,'Cuidado em sua essência.',25,S)
text(72,137,'Brandbook · Direção ameixa profunda',13,M)
text(72,110,'Logo fornecido preservado em vetor. Identidade complementar proposta.',11,M)
end()

start('01 / Essência','Delicadeza com presença.')
para(48,413,'Skinboost combina a sensibilidade do cuidado com uma expressão visual de potência. A marca se apresenta com calma, precisão e personalidade.',410,18)
for x,num,title,body in [(48,'01','Sensorial','Curvas orgânicas, imagens táteis e cores que convidam à proximidade.'),(350,'02','Precisa','Hierarquia clara, informação direta e aplicações consistentes.'),(652,'03','Sofisticada','Poucos elementos, bom contraste e espaço para a marca respirar.')]:
 text(x,246,num,12,C);text(x,209,title,23);para(x,182,body,250)
text(48,76,'Posicionamento e linguagem apresentados como proposta criativa.',11)
end()

start('02 / Assinatura','O desenho é a identidade.')
logo(75,284,810)
para(48,212,'Usar sempre o arquivo vetorial mestre. O contraste entre skin e boost, os entrelaçamentos e as gotas fazem parte de um único desenho.',410)
para(514,212,'O ponto circular do i é obrigatório. Não recompor o logo com uma fonte, nem alterar seus recortes, proporções ou espaçamentos.',390)
text(48,91,'Mestre: skinboost.svg · 5 formas de contorno + 1 círculo · proporção 5,42:1',11)
end()

start('03 / Construção e proteção','Espaço para respirar.')
x,y,w=120,220,700;h=w*211.16/1145.09;u=w*31.42/1145.09;pad=2*u
logo(x,y,w)
c.setDash(4,4);line(x-pad,y-pad,x+w+pad,y-pad,C);line(x-pad,y+h+pad,x+w+pad,y+h+pad,C);line(x-pad,y-pad,x-pad,y+h+pad,C);line(x+w+pad,y-pad,x+w+pad,y+h+pad,C);c.setDash()
text(51,y+h+20,'2u',12);text(420,173,'Área de proteção mínima: 2u em todos os lados',13)
para(48,115,'u = diâmetro do ponto do i. A margem de proteção não deve conter textos, bordas, imagens ou outros logotipos. Regra proposta para padronizar a aplicação.',860,13)
end()

start('04 / Versões','Uma assinatura, três contrastes.')
for x,bg,fg,label in [(48,S,P,'Principal · ameixa sobre seda'),(350,P,S,'Reversa · seda sobre ameixa'),(652,M,P,'Apoio · ameixa sobre malva')]:
 rect(x,249,260,157,bg);logo(x+18,302,224,fg);text(x,225,label,12)
para(48,166,'Preferir a versão principal. Usar a reversa em fundos escuros uniformes. Em produção monocromática, aplicar preto ou branco sólido, conforme o contraste.',820)
text(48,90,'Para usos de apoio, utilizar o símbolo autônomo aprovado: símbolo circular com gota interna.',11)
end()

start('05 / Paleta cromática','Ameixa profunda.')
palette=[('Ameixa profunda',P,'Principal'),('Seda',S,'Base'),('Malva mineral',M,'Apoio'),('Champanhe fosco',C,'Acento'),('Porcelana',W,'Neutro')]
for i,(name,col,role) in enumerate(palette):
 x=48+i*174;rect(x,262,164,150,col);text(x,239,name,13,font='InterB');text(x,215,col,13);text(x,193,role,11)
para(48,142,'Referências digitais em sRGB. Champanhe fosco é uma cor plana: o efeito metálico exige acabamento físico. Para impressão, converter usando o perfil ICC da gráfica e aprovar uma prova de cor.',850,13)
end()

start('06 / Sistema de cor','Equilíbrio antes de intensidade.')
widths=[518,216,86,44];pos=48
for wid,col in zip(widths,[S,P,M,C]):rect(pos,310,wid,95,col);pos+=wid
for x,label in [(48,'60% seda / porcelana'),(350,'25% ameixa'),(580,'10% malva'),(774,'5% champanhe')]:text(x,284,label,12)
para(48,229,'Proporção orientativa para a comunicação. Embalagens podem inverter a predominância e usar ameixa como fundo principal, com a assinatura em seda.',405)
def lum(v):
 a=[int(v[i:i+2],16)/255 for i in (1,3,5)];a=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in a];return sum(x*y for x,y in zip(a,[.2126,.7152,.0722]))
def ratio(a,b):return (max(lum(a),lum(b))+.05)/(min(lum(a),lum(b))+.05)
para(514,229,f'Ameixa sobre seda: {ratio(P,S):.1f}:1.<br/>Ameixa sobre malva: {ratio(P,M):.1f}:1.<br/>Contrastes calculados para cores planas. Reservar champanhe a detalhes gráficos; textos exigem contraste verificado.',390)
text(48,89,'Fundos fotográficos: usar uma área uniforme ou uma base sólida atrás da assinatura.',11)
end()

start('07 / Tipografia complementar','Clareza com leveza.')
text(48,393,'Inter',64);text(48,347,'Regular / Bold',18)
para(48,299,'Família complementar aprovada para textos e materiais operacionais. Moderna, sem serifa, com formas claras e ótima leitura. O logo permanece em curvas e nunca deve ser digitado com Inter.',370)
text(514,395,'Cuidado em sua essência.',29)
text(514,338,'Precisão que se sente.',20,font='InterB')
para(514,298,'Corpo de texto com frases curtas, bom respiro entre linhas e contraste confortável. Preferir alinhamento à esquerda e hierarquias com poucos níveis.',380,15)
text(514,181,'Títulos 28-40 pt · corpo 11-16 pt · notas 9-11 pt',11)
text(514,157,'Referências para materiais impressos neste formato.',11)
end()

start('08 / Direção de arte e voz','Sensorial, clara e contida.')
for x,title,body in [(48,'Fotografia','Luz suave, texturas reais de pele e produto, enquadramentos próximos e fundos quentes. Preservar a textura da pele e sua diversidade.'),(350,'Composição','Usar áreas livres generosas, poucos elementos por peça e informação bem hierarquizada. As curvas da marca orientam detalhes discretos.'),(652,'Linguagem','Frases diretas, acolhedoras e específicas. Evitar superlativos e promessas absolutas. Benefícios e eficácia devem refletir evidências do produto.')]:
 text(x,389,title,23);para(x,352,body,252,15)
rect(48,99,864,91,M);text(72,154,'EXEMPLO DE TOM',10);text(72,122,'Um momento de cuidado. Uma experiência sua.',23)
end()

start('09 / Aplicações conceituais','A identidade em uso.')
# Flat packaging studies, intentionally not photorealistic product claims.
rect(65,152,185,255,P);logo(82,336,151,S);text(83,291,'CUIDADO FACIAL',10,S);line(83,275,232,275,C);text(83,181,'skinboost',11,S)
rect(285,152,185,255,M);logo(302,336,151,P);text(303,291,'CUIDADO FACIAL',10,P);line(303,275,452,275,P);text(303,181,'skinboost',11,P)
rect(518,261,370,146,P);logo(544,313,318,S)
rect(518,152,370,97,W);text(542,211,'Cuidado em sua essência.',21);text(542,183,'Detalhes em champanhe. Informação em ameixa.',11)
text(65,119,'Estudos planos de embalagem',12);text(518,119,'Cartão / peça institucional',12)
text(48,76,'Aplicações ilustrativas: dimensões, rotulagem e acabamentos dependem do produto final.',11)
end()

start('10 / Consistência','O que preservar em cada uso.')
items=[('Forma','Não distorcer, inclinar, alterar a espessura ou reconstruir as letras.'),('Detalhes','Manter o ponto do i, as gotas e todos os recortes de sobreposição.'),('Cor','Usar as versões aprovadas. Evitar gradientes, contornos e sombras no logo.'),('Leitura','Respeitar a área de proteção e verificar a leitura no tamanho final.')]
for i,(title,body) in enumerate(items):
 yy=396-i*65;text(48,yy,title,19,font='InterB');para(235,yy+5,body,650,14)
text(48,95,'Redução inicial sugerida: 35 mm em impressão ou 180 px no digital.',13)
text(48,74,'Validar por prova no suporte final; aumentar se os recortes ou o ponto perderem definição.',11)
end()

start('11 / Símbolo de apoio','Um símbolo, uma presença autônoma.')
symbol(100,190,235)
para(440,405,'O símbolo aprovado reúne uma gota e dois movimentos circulares. O desenho do arquivo fornecido é preservado em vetor e traduz o movimento da marca em uma forma compacta.',430,17)
para(440,296,'Aplicar separadamente da assinatura principal, como elemento de apoio em lacres, avatares, selos, embalagens e padrões. Não formar uma assinatura fixa ao lado do nome.',430,14)
text(48,91,'Usar o SVG específico do símbolo. O logotipo original permanece intacto.',12)
end()

start('12 / Regras do símbolo','Autonomia com consistência.')
for x,bg,fg,label in [(48,S,P,'Ameixa sobre seda'),(350,P,S,'Seda sobre ameixa'),(652,M,P,'Ameixa sobre malva')]:
 rect(x,245,260,169,bg);symbol(x+85,267,90,fg);text(x,224,label,12)
para(48,179,'Proteção: reservar ao redor um espaço mínimo de 25% da largura do símbolo. Preservar sua proporção, a gota e os recortes; não girar, distorcer ou adicionar efeitos.',410,13)
para(514,179,'Redução inicial: 24 px no digital ou 8 mm em impressão. Conferir a leitura dos recortes no suporte final e ampliar quando necessário. Não substituir o logotipo em comunicações de primeiro contato.',390,13)
end()

start('13 / Pontos de contato','Um elemento, várias presenças.')
rect(48,184,260,230,P);c.setStrokeColor(color(C));c.setLineWidth(.7);c.rect(121,226,114,141,stroke=1,fill=0);symbol(140,259,76,S);text(48,159,'Lacre / selo de embalagem',12)
rect(350,184,260,230,M);c.setFillColor(color(S));c.circle(480,299,68,stroke=0,fill=1);symbol(439,258,82,P);text(350,159,'Avatar / destaque digital',12)
rect(652,184,260,230,W)
for row in range(3):
 for col in range(4):symbol(677+col*55,216+row*56,35,P)
text(652,159,'Papel de seda / padrão',12)
para(48,111,'Exemplos conceituais de aplicação independente. Em padrões, manter distância entre módulos e uma área de respiro para informações e assinatura.',850,12)
end()

start('14 / Entrega e implementação','Uma base consistente para crescer.',dark=True)
logo(48,324,640,S)
para(48,260,'Paleta definida: ameixa profunda, seda, malva mineral, champanhe fosco e porcelana. Usar o SVG mestre como referência para todas as aplicações.',550,18,S)
para(48,150,'Arquivos: logo original, símbolo de apoio e versões cromáticas em SVG, paleta digital, fontes Inter e este manual. Conferir os elementos vetoriais antes de exportar ou enviar para produção.',570,13,M)
text(48,73,'Versão 1.3 · Diretrizes visuais propostas · 27 de outubro de 2026',11,M)
end()
c.save()
print(OUT/'skinboost-brandbook.pdf')
