# SkinBoost — Proposta V4

Nova proposta local, 28/10/2026. A V3 está preservada.

## Direção

Referências recuperadas de `docs/briefing.md` e `outputs/SkinBoost-projeto.md`: [Nolla Derm](https://www.nollahealth.com/derm) para presença de pessoas e jornada; [Stem Beauty](https://stembeauty.com/) para apresentação da coleção; [L’Oiseau Dé](https://loiseau.framer.website/) para linguagem editorial de beleza. As três páginas foram consultadas novamente nesta revisão. São referências de direção, sem reutilização de suas fotos, marcas ou promessas.

Bento com cinco cards: Balance vertical ocupa duas linhas; Comfort e Renew ficam à direita; explicação e coleção formam a base com larguras e alturas iguais. Em 1440px, o par mede 640 × 340px; em 390px, cada card mede 322 × 390px.

Fotografia de pessoas na abertura, seção editorial, bento, jornada, personas e fechamento. Paleta e logo oficiais mantidos. Imagem nova feita com a ferramenta nativa Imagegen, salva em `assets/pessoas-editorial.png`; prompt integral em `assets/pessoas-editorial.prompt.txt`. Pessoas e falas fictícias identificadas. Retratos são enquadrados por CSS, sem alteração do arquivo original.

NAV sticky, frasco CSS 3D com ambiente por scroll, comparador, capítulos, navegação de personas e demonstração local herdados da V3. Sem integração com IA, diagnóstico ou publicação.

## Verificação

JavaScript passou na checagem de sintaxe. Página serviu HTTP 200. Inspeção visual em 1440px e 390px; cinco cards; par inferior igual; imagens carregadas; sem overflow horizontal e sem erros ou avisos no console. Alternância de persona confirmada. Capturas em `revisao/`. Não testado em dispositivo físico.

## Grid de layout

Largura máxima centralizada de 1440 px. Área útil de 1312 px: 12 colunas de 80 px e 11 gutters de 32 px; margens externas de 64 px. Bento e seções duplas usam spans de seis colunas (640 px). Fundos com inset de 16 px compensam o padding para manter o mesmo alinhamento. Tablet e mobile adaptam as medidas. Acesse `index.html?grid=1` para visualizar a guia sobreposta, sem capturar cliques.
