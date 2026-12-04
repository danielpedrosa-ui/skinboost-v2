# SkinBoost · Proposta corrigida V3

28 de outubro de 2026. Correção da leitura visual da referência Nolla: pessoa no fundo da abertura e comparador interativo antes/depois. V1, V2, wireframe e materiais aprovados preservados. Sem publicação.

## Abrir

Abra `index.html` em um navegador. Preserve a pasta dentro de `outputs`, pois usa assets oficiais em caminhos relativos. `revisao/index.html` tem preview e comparação com as propostas anteriores.

Para HTTP local, execute na raiz do projeto:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:8765/outputs/prototipo-v3/`. O servidor de QA foi encerrado ao concluir.

## Correções

- Hero: fotografia editorial de pessoa adulta sintética como fundo fixo, com título e prompt sobrepostos. Sem alternância ou carrossel. A família aprovada permanece no bento, em vez do destaque anterior no hero.
- Mantidas as cores SkinBoost, Inter, SVGs oficiais e bento de oito boxes.
- Antes/depois: imagens sobrepostas com divisória que segue o mouse sem clique. Controle nativo range permite arraste e teclado (setas, Home e End). Não há animação automática.
- A comparação usa exatamente as duas metades do PNG sintético existente. O CSS enquadra ambas no mesmo tamanho, sem retoque, nova geração ou alteração do conteúdo. Os títulos e a faixa impressos no PNG original ficam fora do enquadramento; a identificação “Antes simulado / Depois simulado” e os avisos de IA e ausência de resultado de uso ficam no próprio componente e abaixo dele.
- Personagem, comparação, produtos e fluxo continuam fictícios. Nenhuma análise, diagnóstico, eficácia ou avaliação real é alegada.

## Imagem nova

Criada com a ferramenta nativa de geração de imagens, sem CLI/API própria. Ativo de projeto: `assets/hero-pessoa.png`. Prompt final completo: `assets/hero-pessoa.prompt.txt`. A pessoa não é cliente e não representa um depoimento. A interface identifica a origem sintética.

## Verificação

- Sintaxe JS aprovada com `node --check`.
- IDs únicos, âncoras, assets HTML/CSS e fontes locais conferidos por script.
- Hero conferido visualmente em 1440 × 1000 e 390 × 844; largura adicional 320 × 812 sem overflow horizontal e sem sticky mobile.
- Comparador: mouse/arraste no navegador alteraram a revelação de 24% para 76%. Teclado Home/End/seta esquerda verificou 0%, 100% e 99%; posição de 50% também confirmada.
- Imagens carregadas e nenhum erro/aviso capturado no console durante a sessão de QA.
- Capturas: `revisao/hero-desktop.jpg`, `revisao/comparador-desktop.jpg`, `revisao/desktop-1440.jpg` e `revisao/mobile-390.jpg`.

Não houve teste em aparelho físico ou auditoria completa com leitor de tela. Arraste por toque utiliza o controle nativo, mas esta sessão não fez teste em tela de toque física. Fluxo de conversa, fichas, personas e storyboard foram herdados da V2; não foi repetido todo o roteiro de regressão. 3D e vídeo finais continuam pendentes e identificados como alternativas demonstrativas.

## Atualização: NAV horizontal sticky

Menu lateral removido nesta V3. Logo oficial à esquerda, navegação horizontal ao centro e CTA à direita; cabeçalho sticky com fundo porcelana e blur discreto. Layout sem margem lateral reservada. No mobile, menu expansível com os mesmos links e CTA, fechamento ao selecionar destino ou pressionar Escape. As âncoras e os painéis por scroll consideram a altura do NAV.

Verificado no navegador: NAV permaneceu em top=0 após scroll de 1164 px, título da coleção abaixo do cabeçalho; menu mobile abriu e fechou ao selecionar Dúvidas. Capturas do hero, página desktop e mobile atualizadas.

## Atualização: bento com cinco boxes

Grade reduzida para Balance, Comfort, Renew, escolha explicada e família aprovada. Removidos os boxes de foto opcional, contexto editável e Custom; essas funções/conceitos continuam no fluxo do hero e FAQ. A família ocupa a largura da última linha no desktop e tablet.

Boxes 4 e 5 ajustados para dimensões iguais: 651 × 300 px no desktop de 1440 px e 326 × 400 px no mobile de 390 px, sem conteúdo excedente na checagem do navegador.

## Atualização: frasco 3D ligado ao scroll

Render 2D substituído por montagem espacial em CSS 3D: cilindros de 48 faces para corpo, tampa translúcida, pump e haste; seis planos para o bico; SVG oficial sobre a frente do corpo. Forma aproximada para simular a interação, sem afirmar fidelidade de modelo industrial. O scroll controla continuamente 0–360° e interpola fundo ameixa → malva → seda; o texto recebe contraste ajustado e superfície de leitura.

Slider nativo e botões de detalhes também controlam ângulo e fundo. Mobile e movimento reduzido mantêm controle manual sem pinning ou rolagem obrigatória. Não há biblioteca externa, GLB ou download de modelo.

Verificação 3D no navegador: scroll natural mudou 0°/ameixa para 66°/rgb(104,84,100); botões verificaram 0° e 180°/malva; teclado End verificou 360°/seda. Em 390 px, painel sem sticky e sem overflow horizontal. Console sem erros na sessão. Não houve teste em aparelho físico. Capturas: revisao/frasco-3d-frente.jpg e revisao/frasco-3d-verso.jpg.
