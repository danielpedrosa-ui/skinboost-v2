from pathlib import Path
p=Path('outputs/SkinBoost-projeto.md');s=p.read_text();a=s.index('## 9. Identidade visual');b=s.index('## 10. Imagens e histórias simuladas')
new='''## 9. Identidade visual — brandbook V1.3

A referência vigente é o brandbook V1.3, atualizado em 27 de outubro de 2026 e incluído no kit. Ele substitui as explorações anteriores. Essência: delicadeza com presença, com expressão sensorial, precisa e sofisticada.

### Logotipo e símbolo

Aplicar o SVG oficial de **skinboost em minúsculas**, preservando ponto do i, gotas, entrelaçamentos e proporção. Não reconstruir a assinatura com uma fonte. O símbolo circular com gota é autônomo e aparece separado do nome, em tampas, lacres e peças de apoio.

Proteção do logo: duas vezes o diâmetro do ponto do i. Proteção do símbolo: 25% da largura. Referências mínimas: logo de 180 px ou 35 mm; símbolo de 24 px ou 8 mm, sujeitos à leitura no suporte final.

### Paleta aprovada

| Cor | Código | Função |
| --- | --- | --- |
| Ameixa profunda | #352333 | Cor principal, assinatura e títulos. |
| Seda | #F4EFE9 | Fundos e assinatura reversa. |
| Malva mineral | #BEA9B9 | Superfícies de apoio. |
| Champanhe fosco | #B59A75 | Detalhes e acentos. |
| Porcelana | #FFFCF8 | Neutro claro e respiro. |

Proporção orientativa na comunicação: 60% base clara, 25% ameixa, 10% malva e 5% champanhe. Embalagens podem usar ameixa como fundo predominante. Champanhe é uma cor plana, sem promessa de acabamento metálico. Fotografias são estudos de material: reprodução física exige prova de cor e especificação de acabamento.

### Família e aplicação

Balance usa base seda e assinatura ameixa. Comfort usa base malva mineral e assinatura ameixa. Renew usa base ameixa e assinatura seda. As cores identificam linhas, sem atribuir necessidades por gênero. Tampas e peças de apoio usam o símbolo autônomo. Os mockups aplicam os vetores oficiais em rótulos planos sobre fotografia conceitual, com fontes e arquivos de edição incluídos.

### Tipografia, fotografia e voz

Inter Regular e Bold para títulos, texto e interface. O logotipo permanece em curvas. Luz suave, pele com textura real, fundos quentes e áreas livres generosas. Frases acolhedoras, específicas e sem promessas absolutas. Assinatura verbal do manual: “Cuidado em sua essência.”

### Moodboard e aplicações

![Moodboard conforme brandbook](assets/skinboost-moodboard.png)

Fotografia conceitual gerada por IA, com paleta e materiais orientados pelo manual. Pessoas sintéticas.

![Família conforme brandbook](assets/skinboost-produtos.png)

Fotografia conceitual com rótulos e símbolos aplicados a partir dos SVGs oficiais. As superfícies têm variação de luz; as artes vetoriais preservam as cores digitais aprovadas.

![Peça institucional](assets/skinboost-apoio-institucional.png)

Peça com assinatura vetorial e símbolo autônomo. SVGs editáveis acompanham o kit. Rótulos são estudos de aplicação, não artes regulatórias prontas para fabricação.

'''
s=s[:a]+new+s[b:];s=s.replace('Versão 2.0 · 23 de outubro de 2026','Versão 2.1 · 27 de outubro de 2026');s=s.replace('Os renders anteriores preservam a exploração em pistache, amarelo manteiga e azul névoa.','Os renders atuais aplicam o brandbook V1.3.');s=s.replace('Nome, assinatura verbal, paleta e direção tipográfica.','Brandbook V1.3 e vetores oficiais.').replace('Logotipo vetorial e manual de aplicações.','Aplicações específicas e validação no suporte final.');p.write_text(s)
p=Path('outputs/SkinBoost-roteiro.md');s=p.read_text();a=s.index('Explicar a direção atualizada:');b=s.index('\n',a);s=s[:a]+'Explicar a identidade vigente do brandbook V1.3: ameixa profunda, seda, malva mineral, champanhe fosco e porcelana. Balance em seda, Comfort em malva e Renew em ameixa. Aplicar os vetores oficiais, com símbolo separado do nome e Inter nos textos.'+s[b:];s=s.replace('Distinguir direção inicial de marca de um manual final de identidade.','Apresentar o brandbook V1.3 como referência atual, com dimensões de embalagem sujeitas à validação de produção.').replace('transparência em fumê incolor, metal prata acetinada','ameixa nas tampas e detalhes em champanhe fosco');p.write_text(s)
p=Path('outputs/README.md');s=p.read_text();lines=[('Identidade vigente: brandbook V1.3. Ameixa profunda, seda, malva mineral, champanhe fosco e porcelana. Vetores oficiais e Inter Regular/Bold incluídos.' if l.startswith('Paleta da família atualizada:') else l) for l in s.splitlines()];s='\n'.join(lines)+'\n';s+='\n- [Brandbook vigente](SkinBoost-brandbook.pdf).\n- [Peça institucional](assets/skinboost-apoio-institucional.png), com SVG editável.\n- Rótulos conceituais em `rotulos/`, vetores e fontes em `brand/`.\n';p.write_text(s)
p=Path('work/build_kit.py');s=p.read_text().replace('/System/Library/Fonts/Supplemental/Arial.ttf','/Users/macbookd/Documents/ChatGPT/skinboost-V2/output/brand-color-study/fonts/Inter-Regular.ttf').replace('/System/Library/Fonts/Supplemental/Arial Bold.ttf','/Users/macbookd/Documents/ChatGPT/skinboost-V2/output/brand-color-study/fonts/Inter-Bold.ttf').replace('#302A25','#352333').replace('#6E6258','#352333').replace('#79513b','#352333').replace('#E9E1D5','#F4EFE9').replace('#D8CFC2','#BEA9B9');p.write_text(s)
