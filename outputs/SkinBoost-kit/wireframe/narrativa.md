# SkinBoost — wireframe V1

27 de outubro de 2026 · Proposta para revisão · Não publicado

Abra `index.html` no navegador. A barra superior permite alternar desktop e mobile de 390 px, ocultar notas e reduzir movimento. O layout também responde à largura real da janela. Todos os estados de análise são roteirizados: não há serviço de IA, envio de foto, comércio ou armazenamento. Os controles de revisão não pertencem à landing final.

## Direção e fontes

Fonte principal: `../SkinBoost-apresentacao.pdf`, 24 slides, conferidos visualmente porque o PDF é rasterizado. Abertura e tese nos slides 1–3; proposta de valor no 8; catálogo e visão Custom no 9; família aprovada no 10; identidade e moodboard nos 11–12; simulação no 13; IA e limites nos 14–15; jornada e home nos 16–19. Arquitetura, validação e próximos passos nos 20–24 informam o escopo do protótipo.

Complementos: `../SkinBoost-projeto.md`, `../../docs/brandbook.md` V1.3, `../SkinBoost-benchmark.md` e `../SkinBoost-referencias.md`. A estrutura solicitada, acrescida da seção de depoimentos ilustrativos, prevalece sobre a sequência anterior sugerida na apresentação.

Uso das referências documentadas: Nolla orienta a relação entre serviço e produto; Skinwise, as entradas alternativas; Cetaphil, a ligação entre análise e catálogo; PROVEN, a distinção entre seleção e fórmula individual. August, Manus e Lovable orientam a prioridade visual do campo de conversa. Não houve nova avaliação da aparência atual desses sites; o wireframe se apoia na pesquisa já fornecida.

Paleta, Inter e SVG oficial preservados. Os renders aprovados são referências de material, sem redesenho das embalagens. Não se atribuem ingredientes, preço ou resultados aos conceitos. A página fala a todos os gêneros, com delicadeza e presença, sem relacionar gênero a tipo de pele.

## Hierarquia e narrativa

| Ordem | Papel único | Conteúdo e ação | Desktop | Mobile |
|---|---|---|---|---|
| 1. Hero | Iniciar a conversa | “Entenda o que faz sentido para sua pele.” Prompt, objetivos, foto opcional e CTA “Descobrir minha rotina”. | Interação à esquerda; imagem fixa da família aprovada à direita. Navegação enxuta. | Título, prompt e ações primeiro; cena abaixo. Sem carousel como barreira de entrada. |
| 2. Vantagens | Tornar a oferta compreensível | 03 produtos; 03 tamanhos; 01 escolha explicada. A última é unidade narrativa da proposta, não métrica validada. | Três colunas com respiro e números grandes. | Blocos verticais, sem carrossel horizontal. |
| 3. Bento de produtos | Ajudar a comparar | Balance 30 ml, Comfort 50 ml, Renew 100 ml; objetivos conceituais e abertura de ficha. | Grade assimétrica, Balance em maior largura; render da família abaixo. | Cards empilhados, cada um com nome, volume, papel e ação. |
| 4. Produto 3D | Tornar a materialidade tangível | Corpo contínuo → tampa translúcida e bico → assinatura. | Produto e texto fixos durante trecho de scroll; futura rotação e aproximação do modelo. | Sem pinning; imagem estática e controle manual por detalhes. |
| 5. Vídeo por scroll | Explicar o processo | 03 capítulos; 02 entradas. Objetivo → contexto → seleção explicada. | Storyboard fixo durante trecho de scroll; posição da rolagem determina o frame. | Poster e capítulos, com reprodução acionada pela pessoa e controle manual. |
| 6. Antes/depois | Apresentar a ideia de acompanhamento | Comparação sintética, sem data, promessa ou evidência de eficácia. | Duas imagens lado a lado. | Manter enquadramentos comparáveis e aviso em texto externo legível. |
| 7. Depoimentos ilustrativos | Humanizar as necessidades | Lucas, Marina e Helena em três cards empilhados; falas fictícias, sem alegação de uso. | Stack central com troca manual por anterior/próxima. | Mesmo stack, cards mais altos e texto integral; sem autoplay. |
| 8. FAQ | Resolver objeções e limites | Diagnóstico, foto opcional, privacidade, produtos fictícios, Custom e explicabilidade. | Acordeões em coluna de leitura. | Mesmos textos, acionáveis por toque e teclado. |
| 9. CTA | Retomar a decisão após a leitura | “Comece pelo que você sente.” Retorno ao campo do hero. | Bloco amplo, uma ação principal. | Botão com área de toque ampla, sem CTA fixo encobrindo o conteúdo. |
| 10. Rodapé | Dar orientação e contexto | Marca, navegação, privacidade e identificação do case. | Colunas. | Blocos empilhados. |

Não repetir os benefícios em todas as seções: números explicam escopo; bento diferencia opções; 3D mostra forma; vídeo explica jornada; comparação introduz acompanhamento. Custom aparece no FAQ como visão futura, sem competir com o CTA de catálogo. Clean não faz parte do conjunto de três embalagens aprovado.

## Hero e estados da análise

O hero usa uma imagem fixa da família de produtos aprovada. Não há sorteio de cena, alternância automática ou controles de carrossel. Headline e campo permanecem estáveis; no mobile, a imagem vem depois da interação.

1. **Entrada:** texto livre e sugestões que preenchem o campo sem enviar. Foto opcional; sempre permitir começar sem foto.
2. **Contexto e consentimento:** explicar modo, finalidade e dados antes do envio. MVP público adulto. No wireframe o aceite é apenas demonstrativo.
3. **Perguntas:** objetivo, preferências, sensibilidade relatada, rotina atual e hábitos. A integração deve coletar respostas editáveis; a V1 mostra um cenário fixo de Lucas para revisão.
4. **Qualidade da foto:** caso inválido ou insuficiente, pedir nova foto ou oferecer continuidade sem imagem. Na implementação, validar formato, tamanho e capacidade de observação; não apresentar tipo de pele como conclusão segura.
5. **Processamento:** checar imagem, reunir contexto, filtrar catálogo e gerar explicação. Sem percentual fictício de análise nem estimativa não medida. O botão do wireframe permite avançar manualmente para inspeção.
6. **Resultado:** separar relato, observação visual limitada, seleção, justificativa e lacunas. Cenário demonstrativo: Balance por preferência por rotina leve; não confirmação de tipo de pele. Oferecer correção das respostas e detalhes do produto. Não sugerir os três itens como um kit obrigatório nem inventar ordem/frequência de uso.
7. **Erro/indisponibilidade:** informar que a análise não ocorreu; permitir repetir ou abrir um exemplo explicitamente fictício, sem disfarçar fallback como IA real.

No produto integrado, a IA organiza entradas e explica uma seleção limitada por regras aprovadas. Backend valida IDs e restrições. Credenciais não ficam no navegador. Sem integração nesta entrega. Política de foto, retenção, exclusão, fornecedores e consentimento precisam ser definidos antes do envio de dados reais; o wireframe não promete prazos de exclusão inexistentes.

## Movimento: duas funções distintas

**3D:** seção de aproximadamente 180 vh no desktop, com área sticky. Progresso normalizado 0–1 controla rotação e aproximação do modelo, com três detalhes textuais. O wireframe usa render estático com aproximação discreta, identificado como placeholder; não contém modelo 3D nem demonstra vistas novas da embalagem. O ativo futuro deve respeitar corpos seda/porcelana sem anel, tampas malva transparentes sem símbolo, bicos ameixa e logo oficial no corpo.

**Vídeo:** também com trecho de aproximadamente 180 vh. No produto, `currentTime = progresso de scroll × duração` após metadados carregados; vídeo pausado no modo scroll, sem áudio automático. Isso difere de um vídeo comum, que avança por tempo após play. A barra representa a posição no roteiro, não tempo de espera da IA, eficácia ou avanço da página inteira. O wireframe altera textos de três capítulos e a barra; não contém um MP4. “Reproduzir roteiro” percorre o storyboard por tempo para demonstrar o modo alternativo e oferece pausa.

Controles manuais acessíveis por teclado em ambas as seções. Redução de movimento remove o pinning e a transformação, mantém conteúdo estático. No mobile, sem travar a rolagem; controles de capítulos e reprodução voluntária substituem a dependência de scroll. Sem armadilhas de scroll ou gestos obrigatórios. Quando produzido, o vídeo deve ter legendas e transcrição e um poster legível para falha de carregamento.

## Conteúdo e ativos a produzir após aprovação

- Packshots individuais, sem recortar ou redesenhar arbitrariamente o render aprovado; slots indicados no bento.
- Modelo 3D fiel às embalagens. O hero mantém o render fixo aprovado.
- Vídeo curto de interface com três capítulos, sem narração de eficácia. Duração e codificação dependem do teste de carregamento e scrubbing.
- Fichas de produto com conteúdo profissional aprovado antes de instruções de uso ou venda.
- Página própria de privacidade e explicação do case; no wireframe o rodapé aponta ao FAQ.

## Critérios para a revisão

1. A entrada por prompt é compreensível sem foto e sem conhecer termos técnicos?
2. A diferença entre orientação, diagnóstico e simulação fica clara junto aos pontos relevantes?
3. Bento e materialidade ajudam a entender os produtos sem parecer uma rotina prescrita?
4. A distinção entre 3D por scroll e vídeo por scroll faz sentido para a narrativa?
5. O mobile preserva leitura e controles sem pinning ou textos sobre imagens?
6. A comparação sintética é reconhecida como simulação e não como prova?

Aprovação solicitada sobre hierarquia, narrativa, peso visual do hero e função das duas seções de movimento. Esta proposta não foi incorporada à apresentação, PDFs ou kit existentes.

## Depoimentos com card stack — atualização

Inseridos entre antes/depois e FAQ. O papel é dar voz às necessidades das três personas já documentadas, sem repetir a comparação visual ou criar prova social inexistente. Lucas, 26, quer poucos passos e justificativa; Marina, 34, busca consistência e cuidado com a aparência da textura; Helena, 49, prioriza conforto e hidratação. As falas são redação ilustrativa nova para revisão, não entrevistas ou avaliações de clientes.

Três cards sobrepostos, um ativo por vez. Botões anterior/próxima percorrem circularmente o conjunto; posição e nome são anunciados em região de status. Cards encobertos ficam fora da leitura assistiva. Sem avanço automático ou gesto obrigatório. Redução de movimento mantém a troca instantânea, sem inclinação. No mobile de 390 px, altura ampliada e tipografia ajustada mantêm o texto completo. Avatares usam iniciais, evitando sugerir fotografias de clientes reais. O aviso de ficção permanece visível fora dos cards.
