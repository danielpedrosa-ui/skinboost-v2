# SkinBoost · Proposta visual V2

28 de outubro de 2026. Proposta local para revisão, sem publicação. A V1, wireframe, apresentação, PDFs, marca e kit foram preservados.

## Abrir

Abra `index.html` no navegador, mantendo esta pasta dentro de `outputs` para resolver os assets locais. Não requer build ou dependências.

A área `revisao/index.html` oferece preview em 390 px, comparação com a V1, roteiro de teste e notas. Para usar HTTP local, execute na raiz do projeto:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:8765/outputs/prototipo-v2/`. O servidor temporário de verificação foi encerrado ao concluir; os HTMLs podem ser abertos localmente.

## Direção proposta

Da Nolla: organização visual de serviço, navegação lateral no desktop, abertura ampla e uma sequência curta de processo. Referências oficiais consultadas em 28/10/2026: https://www.nollahealth.com/ e https://www.nollahealth.com/derm. A página Derm também foi inspecionada visualmente no navegador.

Da V1: prompt como início da jornada, família fixa aprovada, materialidade, conteúdo, seções e interações demonstrativas. O hero recebe a chamada “Um cuidado que começa com você” e um percurso curto “Conte / Contextualize / Explore”.

Da marca: ameixa #352333, seda #F4EFE9, malva #BEA9B9, champanhe #B59A75 e porcelana #FFFCF8. Inter Regular/Bold e SVGs oficiais. Variações de superfície usam transparências da própria paleta. Nenhum ativo visual ou logotipo da Nolla foi incorporado.

## Bento ampliado: oito boxes

1. Balance 30 ml: card principal e ficha conceitual.
2. Comfort 50 ml: ponto de partida de conforto/hidratação e ficha.
3. Renew 100 ml: aparência da textura e ficha.
4. Uma escolha explicada: exemplo ilustrativo e acesso ao roteiro.
5. Família em conjunto: render aprovado completo, sem packshots recortados.
6. Foto opcional: entrada no fluxo demonstrativo com possibilidade de seguir sem foto.
7. Contexto editável: outra entrada para experimentar respostas e edição.
8. Custom: visão futura e acesso à explicação no FAQ, sem sugerir disponibilidade.

Grade assimétrica em 12 colunas no desktop. Tablet usa colunas mais amplas para evitar palavras apertadas; mobile empilha os oito boxes. A navegação lateral se transforma em cabeçalho compacto até 1100 px. Nessas larguras, materialidade e storyboard não usam sticky.

## Interações e limites

Conversa, consentimento, questionário, prévia local de imagem, remoção, resultado roteirizado, edição, fichas, personas e FAQ foram mantidos da V1. Os novos boxes se conectam a essas interações. A seleção é sempre o cenário fictício Lucas/Balance, identificado junto ao fluxo. A entrada digitada e a foto não são analisadas; nenhum dado é enviado.

Materialidade continua sendo um render 2D para uma futura seção 3D. O roteiro continua sendo um storyboard HTML de três capítulos para um futuro vídeo. Há controles manuais; movimento reduzido mantém o conteúdo acessível sem pinning, zoom ou transições. Nenhum modelo 3D, vídeo ou serviço de IA foi produzido nesta proposta.

Antes/depois é sintético e identificado. Lucas, Marina e Helena são personas com falas fictícias, sem sugerir avaliações de clientes. Não há preços, compra, promessas de eficácia, ingredientes ou instruções de uso inventados.

## Verificação desta versão

- `node --check app.js`: aprovado.
- IDs, âncoras, referências e assets locais conferidos por script; HTTP local retornou 200.
- Navegador in-app: revisão visual em 1440 × 1000 e 390 × 844; medição adicional em 320 × 812, 768 × 1024 e 1101 × 900.
- Sem overflow horizontal da página nas larguras verificadas. Ajustada a grade intermediária para eliminar texto que excedia a largura dos cards.
- Oito filhos na grade bento; nenhum box excedia a altura disponível na verificação desktop e mobile.
- Nova entrada “Explorar sem foto”: consentimento obrigatório, questionário, foto opcional, processamento simulado e resultado verificados.
- Entrada “Experimentar o fluxo”, navegação lateral, acesso ao FAQ de Custom e troca de persona verificados.
- Todas as imagens carregadas e nenhum erro/aviso capturado no console durante a sessão de verificação.
- A validação de foto não foi repetida nesta V2; seu código foi mantido da V1, onde PNG local e remoção haviam sido verificados.

Não é uma auditoria completa de acessibilidade, teste em dispositivo físico ou cobertura de todos os navegadores. A preferência global de movimento reduzido não foi alterada; suas regras foram preservadas e inspecionadas no código.

## Capturas

- `revisao/hero-desktop.jpg`: abertura e navegação lateral.
- `revisao/bento-desktop.jpg`: recorte da seção inteira, extraído da captura longa para inspecionar os oito boxes.
- `revisao/desktop-1440.jpg`: página completa desktop.
- `revisao/mobile-390.jpg`: página completa mobile.

Pendências de produção: packshots individuais, modelo 3D, vídeo com legendas/transcrição, conteúdo profissional de produto e operação de dados antes de qualquer integração real.
