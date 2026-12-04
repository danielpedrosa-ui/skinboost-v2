from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
root=Path('/Users/macbookd/Documents/ChatGPT/skinboost-V2')
out=root/'outputs'
base=Path('/Users/macbookd/Library/Application Support/Codex/artifact-sessions/exports/latest/c657bce6be3726a81ac7a6e3d8621d95f156d2b29b587176575d0a25e2f86ffd')
c=canvas.Canvas(str(out/'SkinBoost-apresentacao.pdf'),pagesize=(960,540));c.setTitle('skinboost — Conceito e defesa da tese / brandbook V1.3')
for i in range(1,25):
 c.drawImage(ImageReader(str(base/f'slide-{i}.png')),0,0,width=960,height=540);c.showPage()
c.save()
pdfmetrics.registerFont(TTFont('InterSB',str(out/'brand/fonts/Inter-Regular.ttf')))
pdfmetrics.registerFont(TTFont('InterSBBold',str(out/'brand/fonts/Inter-Bold.ttf')))
c=canvas.Canvas(str(out/'SkinBoost-apoio-visual.pdf'),pagesize=(960,675));c.setTitle('skinboost — Aplicações visuais / brandbook V1.3')
pages=[('Família de produtos','assets/skinboost-produtos.png','Mockup aprovado / Balance 30 ml, Comfort 50 ml e Renew 100 ml.'),('Moodboard','assets/skinboost-moodboard.png','Ameixa profunda, seda, malva mineral, champanhe fosco e porcelana.'),('Balance / material e assinatura','assets/skinboost-balance-material.png','Aplicação frontal do logo. Corpo sem anel, tampa malva translúcida e bico ameixa.'),('Peça institucional','assets/skinboost-apoio-institucional.png','SVG oficial preservado. Inter nos textos e símbolo em campo separado.')]
for i,(title,path,note) in enumerate(pages,1):
 c.setFillColorRGB(244/255,239/255,233/255);c.rect(0,0,960,675,fill=1,stroke=0)
 c.setFillColorRGB(53/255,35/255,51/255);c.setFont('InterSBBold',25);c.drawString(44,620,title)
 im=ImageReader(str(out/path));w,h=im.getSize();scale=min(872/w,480/h);iw,ih=w*scale,h*scale
 c.drawImage(im,(960-iw)/2,96+(480-ih)/2,width=iw,height=ih)
 c.setFont('InterSB',10);c.drawString(44,56,note);c.drawString(44,29,'CASE FICTÍCIO / BRANDBOOK V1.3');c.drawRightString(916,29,f'{i:02d} / 05');c.showPage()
c.setFillColorRGB(244/255,239/255,233/255);c.rect(0,0,960,675,fill=1,stroke=0);c.setFillColorRGB(53/255,35/255,51/255);c.setFont('InterSBBold',25);c.drawString(44,620,'Rótulos / artes editáveis')
for x,name in [(100,'balance'),(385,'comfort'),(670,'renew')]:c.drawImage(str(out/f'rotulos/rotulo-{name}.png'),x,170,width=190,height=285)
c.setFont('InterSB',11);c.drawString(44,100,'SVGs incluídos. Estudos de frente de rótulo, sem especificação final de produção.');c.drawString(44,78,'Validar conteúdo obrigatório, dimensões, acabamento e prova de cor antes de fabricar.');c.setFont('InterSB',10);c.drawString(44,29,'CASE FICTÍCIO / BRANDBOOK V1.3');c.drawRightString(916,29,'05 / 05');c.showPage();c.save()
print('Apresentação e apoio visual exportados.')
