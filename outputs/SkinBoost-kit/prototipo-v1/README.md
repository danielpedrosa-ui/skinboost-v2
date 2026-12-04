# SkinBoost · Protótipo visual V1

Proposta para revisão, criada em 27 de outubro de 2026. Não publicada e não incorporada aos PDFs, apresentação ou kit existentes.

## Abrir

Abra `index.html` em um navegador. O protótipo é buildless, não requer instalação e usa apenas assets e fontes locais. Preserve a posição da pasta dentro de `outputs`, pois imagens e SVGs oficiais são referenciados por caminhos relativos.

A área `revisao/index.html` separa os controles desktop/mobile, o roteiro de revisão e os limites de produção da experiência principal. `index.html?review=erro` permite inspecionar a recuperação de indisponibilidade.

Para servir localmente, na raiz do projeto:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:8765/outputs/prototipo-v1/`. Encerre com Ctrl+C. O servidor usado durante a verificação foi encerrado após a entrega; os HTMLs continuam utilizáveis por abertura local.

## Conteúdo e direção

Fonte principal: apresentação rasterizada de 24 slides, conferida em montagem visual. Estrutura: wireframe e narrativa atualizados. Identidade: brandbook V1.3, Inter Regular/Bold locais, paleta ameixa/seda/malva/champanhe/porcelana e SVGs oficiais sem reconstrução.

Hero fixo com a família aprovada, sem alternância, sorteio ou carrossel. A imagem completa é preservada no hero e na coleção. Bento tipográfico permite diferenciar Balance 30 ml, Comfort 50 ml e Renew 100 ml enquanto faltam packshots individuais. Não há novos renders ou redesenho de embalagens.

Seções: hero/prompt → números objetivos → bento e família → materialidade para futuro 3D → storyboard para futuro vídeo → comparação sintética → stack de Lucas, Marina e Helena → FAQ → CTA → rodapé.

## Interações implementadas

- Sugestões preenchem o prompt sem enviar.
- Conversa em modal nativo: consentimento, contexto editável, foto opcional, etapa simulada, resultado fixo de Lucas/Balance e correção das respostas.
- A entrada de foto do hero também passa pelo consentimento e pelo contexto antes da seleção de arquivo.
- Foto com prévia local, remoção e validação de MIME, limite de 8 MB e decodificação de imagem. Não avalia qualidade, rosto ou pele. Formatos: JPG, PNG e WebP.
- Nenhum texto, resposta ou foto é enviado. Não há fetch, analytics, armazenamento persistente, API de IA, banco de dados ou serviço de upload.
- Resultado distingue cenário-base, respostas de teste, ausência de observação visual e lacunas. As respostas de teste não mudam a seleção fixa, conforme aviso visível.
- Fichas conceituais dos três produtos em modal, com fechamento por botão e Escape.
- Estudo 3D: render 2D com aproximação e três detalhes, controlados por scroll ou botões. Não existe modelo 3D ou rotação real.
- Prévia de vídeo: três capítulos em HTML; desktop sincroniza capítulo e barra com scroll. Há controles manuais, reprodução voluntária de 12 segundos e pausa. Não existe arquivo de vídeo, áudio ou transcrição de vídeo final. O próprio storyboard fornece os textos.
- Stack manual de três personas fictícias, sem autoplay. Cards encobertos recebem `aria-hidden`; status anuncia a persona ativa.
- FAQ com `details/summary`, link de privacidade que abre a pergunta, CTA final que retorna o foco ao prompt.

## Mobile e movimento

Em até 760 px, a página empilha conteúdos e remove o sticky. Os controles manuais mantêm o acesso aos capítulos e detalhes. Não há interceptação de wheel/touch, scroll travado ou CTA fixo cobrindo conteúdo.

`prefers-reduced-motion: reduce` remove pinning, transições, rolagem suave, zoom e inclinação dos cards. A reprodução do storyboard continua disponível somente por ação explícita.

## Verificação realizada

Verificação iniciada em 27 e concluída em 28 de outubro de 2026.

- Sintaxe de `app.js`: `node --check`, aprovada.
- HTML: IDs únicos, âncoras, caminhos de assets e fontes locais conferidos por parser/script.
- HTTP local: retorno 200, usando permissão de rede específica concedida nesta sessão.
- Navegador in-app: capturas e revisão visual em 1440 × 1000 e 390 × 844; medição adicional em 320 × 812. Sem overflow horizontal da página nas larguras mobile verificadas (390/390 e 320/320). Elemento decorativo do bento é recortado dentro do próprio card.
- Todas as imagens da página carregadas, sem erros ou avisos capturados no console na sessão verificada.
- Exercitados: sugestão de prompt; bloqueio de consentimento; questionário; caminho sem foto; resultado; edição preservada; ficha de Comfort e fechamento com Escape; detalhe da tampa; capítulos; reprodução/pausa; três personas; privacidade; indisponibilidade e abertura do exemplo fictício.
- Prévia com o PNG sintético da família e remoção verificadas no navegador. Não foram usadas fotos pessoais.
- Scroll desktop: troca de detalhe de materialidade e capítulo 03 com barra de roteiro em 91% observados no navegador.
- Fontes e imagens originais mantidas; wireframe, PDFs e kit não alterados.

## Limites de validação

Não é auditoria completa de acessibilidade, teste com leitor de tela, teste em dispositivo físico ou cobertura de todos os navegadores. O comportamento de redução de movimento foi inspecionado no código; não foi alterada a preferência global do sistema para testá-lo. Rejeições por formato, tamanho e falha de decodificação estão implementadas, mas a verificação no navegador desta sessão cobriu apenas arquivo PNG válido e remoção. Sem integração, não há teste de qualidade de IA, precisão visual, segurança de backend ou eficácia de produto.

## Arquivos de revisão

- `revisao/hero-desktop.jpg`: abertura desktop.
- `revisao/desktop-1440.jpg`: captura longa desktop.
- `revisao/mobile-390.jpg`: captura longa mobile.
- `revisao/apresentacao-contato.jpg`: montagem usada para conferir a apresentação-fonte.

Pendências após aprovação: packshots individuais, modelo 3D fiel, vídeo final com legendas e transcrição, conteúdo profissional e política operacional de dados para uma eventual integração.
