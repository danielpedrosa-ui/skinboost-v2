# Skinboost — Briefing do projeto

> Briefing inicial preservado. A proposta atual, com a definição de SkinBoost como case fictício para workshop, está no [documento completo do projeto](../outputs/SkinBoost-projeto.md).

Versão: 1.0  
Data: 23 de outubro de 2026  
Status: proposta inicial para revisão, antes de design e implementação.

## 1. Objetivo

Criar uma experiência digital de skincare para a Skinboost, combinando apresentação da marca e dos produtos com uma entrada interativa: enviar uma foto para receber uma recomendação de produto.

A principal direção fornecida no briefing é mesclar a home da Nolla Health com sua página de skincare. A experiência deve explicar como o serviço funciona, apresentar resultados e casos, destacar diferenciais e valorizar imagens dos produtos.

Este documento organiza o pedido da imagem enviada. As sugestões abaixo servem como ponto de partida e não representam decisões já aprovadas sobre negócio, identidade visual ou tecnologia.

## 2. Requisitos extraídos do briefing

| ID | Pedido | Resultado esperado |
| --- | --- | --- |
| R01 | Mesclar a home e a página de skincare da Nolla Health | Uma página que una apresentação da marca, experiência interativa e conteúdo de skincare. |
| R02 | Caixa de prompt para analisar uma imagem e indicar produto | Um ponto de entrada visível para envio de foto e solicitação de recomendação. |
| R03 | Mostrar como funciona | Uma explicação simples da jornada até a recomendação. |
| R04 | Antes e depois | Uma seção para comparações de resultados. |
| R05 | Bento grid sobre os diferenciais | Cartões de tamanhos variados que expliquem benefícios e diferenciais reais. |
| R06 | Cases | Histórias de uso ou relatos que ajudem a entender a experiência. |
| R07 | Imagens do produto | Fotografias ou renders que apresentem os produtos da marca. |

O briefing não define catálogo, preços, checkout, cadastro, tecnologia de análise, identidade visual ou integrações.

## 3. Referências

### Referências principais

- [Nolla Health — home](https://www.nollahealth.com/): a página consultada apresenta a marca, uma oferta de skincare e relatos com comparações de antes e depois. É a referência para combinar narrativa institucional e demonstração de resultados.
- [Nolla Health — skincare](https://www.nollahealth.com/skincare): na consulta, redirecionou para [Nolla Derm](https://www.nollahealth.com/derm), com explicação do processo e apresentação de fórmulas. É a referência para organizar a jornada e os produtos.

As referências orientam a composição e a experiência. Conteúdos, imagens, marcas, números, preços e promessas de outras empresas não são materiais da Skinboost.

### Referências complementares fornecidas

| Referência | Registro da consulta | Uso proposto, sujeito a validação visual |
| --- | --- | --- |
| [Handhold](https://handhold.io/) | Conteúdo centrado em demonstração e interação com agentes. | Tornar a experiência interativa fácil de entender e experimentar. |
| [Durable](https://durable.com/) | Apresentação de produto com IA e chamadas diretas para começar. | Clareza da proposta de valor e do próximo passo. |
| [Panxo](https://www.panxo.com/) | Apresentação de uma plataforma voltada ao ecossistema de IA. | Referência adicional para exploração de composição e hierarquia. |
| [Clovy / OpenSoftware](https://www.opensoftware.co/clovy?ref=seesaw) | A ferramenta de consulta não conseguiu acessar a página. | Manter como referência pendente de avaliação. |
| [Stem Beauty](https://stembeauty.com/) | Referência adicionada pelo usuário; análise pendente. | Avaliar na etapa de exploração visual e definição do design. |
| [L’Oiseau](https://loiseau.framer.website/) | Referência adicionada pelo usuário; análise pendente. | Avaliar na etapa de exploração visual e definição do design. |
| [The Outside In](https://theoutsidein.com/) | O usuário destacou que gosta do material dos produtos apresentados; análise visual pendente. | Referência específica para a materialidade e a aparência dos produtos. Identificar os atributos desejados na etapa de design. |

A consulta foi textual. Não foi realizada auditoria visual de layouts, animações, tipografia ou comportamento responsivo. As direções visuais a seguir são propostas para a Skinboost.

## 4. Estrutura proposta para a página inicial

| Ordem | Seção | Conteúdo e função |
| --- | --- | --- |
| 1 | Cabeçalho | Marca, navegação por seções e botão para iniciar a análise. |
| 2 | Abertura com caixa de prompt | Proposta de valor, envio de foto, campo de texto e ação principal. |
| 3 | Como funciona | Explicar envio da foto, informações complementares e recomendação. |
| 4 | Produtos | Imagens, nomes e descrições baseadas no catálogo real. |
| 5 | Diferenciais em bento grid | Benefícios comprováveis apresentados em cartões visuais. |
| 6 | Antes e depois | Comparações identificadas com contexto e período de uso. |
| 7 | Cases e depoimentos | Histórias reais, produtos utilizados e experiência relatada. |
| 8 | Perguntas frequentes | Explicar análise, recomendação, produtos e uso das fotos. |
| 9 | Chamada final | Retomar a ação de iniciar a análise. |
| 10 | Rodapé | Contato, informações da empresa e links de privacidade e termos. |

A ordem é uma proposta editorial. Antes e depois e cases podem ser combinados se houver pouco conteúdo disponível.

## 5. Experiência de análise e recomendação

### Jornada proposta

1. A pessoa chega à página e entende a proposta da Skinboost.
2. Seleciona uma foto e, opcionalmente, descreve o que busca no campo de texto.
3. Visualiza a imagem e pode substituí-la ou removê-la antes de enviar.
4. Recebe uma explicação sobre o uso da foto e confirma o envio.
5. A interface informa que a solicitação está sendo processada.
6. A pessoa recebe uma recomendação vinculada ao catálogo, com uma explicação compreensível.
7. Segue para o próximo passo comercial, que ainda precisa ser definido.

### Componentes propostos

- Campo de texto com uma orientação curta, por exemplo: “Conte o que você busca para sua pele”.
- Botão de selecionar foto, com funcionamento em celular e computador.
- Prévia da imagem com ações de remover e substituir.
- Botão principal, com texto provisório: “Receber recomendação”.
- Mensagens para arquivo incompatível, tamanho excedido, falha no envio e indisponibilidade do serviço.
- Alternativa para tentar novamente quando a imagem não permitir uma recomendação confiável.

Formatos, tamanho máximo de arquivo, informações complementares e necessidade de cadastro dependem da solução escolhida.

### Resultado proposto

- Produto ou seleção de produtos do catálogo real.
- Motivo da recomendação, em linguagem simples.
- Imagem e acesso às informações do produto.
- Próxima ação: compra, página de produto, contato ou outra opção a definir.

O briefing pede recomendação de produtos a partir de imagem. Diagnóstico, prescrição, acompanhamento clínico e promessas de resultado não fazem parte do escopo definido. Caso sejam pretendidos, exigem uma definição específica do serviço antes da implementação.

## 6. Direção visual proposta

- Equilibrar proximidade e cuidado com uma apresentação tecnológica acessível.
- Usar hierarquia clara, textos curtos e espaço entre blocos.
- Dar destaque à caixa de prompt na abertura da página.
- Valorizar imagens de pele e produtos com boa resolução e tratamento consistente.
- Construir o bento grid com variação de tamanho, sem comprometer a leitura no celular.
- Definir cores, fontes, ícones, bordas e movimento após receber ou aprovar a identidade da Skinboost.

Não há paleta, tipografia ou estilo fotográfico aprovados neste momento.

## 7. Conteúdos e materiais necessários

| Material | Informação necessária |
| --- | --- |
| Marca | Nome comercial confirmado, logotipo e identidade visual existente. |
| Catálogo | Produtos, descrições, benefícios sustentados, modo de uso e imagens autorizadas. |
| Posicionamento | Público prioritário, proposta de valor e diferenciais verificáveis. |
| Antes e depois | Imagens autorizadas, período, contexto e produtos utilizados. |
| Cases | Relatos reais, identificação autorizada e contexto da experiência. |
| Atendimento | Canal de contato e responsável pelo atendimento. |
| Operação da análise | Fornecedor ou serviço, entradas necessárias e limites da recomendação. |
| Uso das fotos | Finalidade, armazenamento, prazo de retenção e procedimento de exclusão. |
| Conversão | Destino da ação após a recomendação e eventuais links de compra. |

Materiais ausentes devem ser identificados como pendentes. Conteúdo demonstrativo deve estar claramente sinalizado no protótipo; depoimentos, resultados e métricas não devem ser inventados.

## 8. Escopo proposto e etapas

### Etapa 1 — Documentação

Entregável atual: briefing com requisitos, estrutura sugerida, jornada e decisões pendentes.

### Etapa 2 — Conteúdo e design

Validar posicionamento e catálogo, definir identidade visual e preparar o layout para celular e computador. A interação de análise pode ser apresentada em protótipo, com estados demonstrativos identificados.

### Etapa 3 — Implementação da página

Construir as seções aprovadas, navegação, responsividade e interface de envio de foto. Uma interface demonstrativa não equivale a uma análise real integrada.

### Etapa 4 — Integração funcional

Conectar o serviço de análise, as regras de recomendação e o catálogo; definir tratamento das imagens e o destino comercial. Esta etapa depende das decisões de produto e operação.

### Funcionalidades não solicitadas

Checkout próprio, pagamentos, assinaturas, área de cliente, histórico de fotos, aplicativo móvel, painel administrativo e consultas profissionais não integram o escopo inicial. Podem ser avaliados separadamente.

## 9. Critérios de aceite propostos

- A página apresenta a Skinboost e dá destaque à entrada de análise por foto.
- As seções solicitadas estão presentes, com conteúdo real ou pendências explicitamente indicadas na revisão.
- A interface funciona em celular e computador, com navegação por teclado, campos identificados e mensagens legíveis.
- A seleção de foto oferece prévia, remoção, substituição e mensagens de erro claras.
- A versão demonstrativa, se utilizada, comunica esse estado de forma visível.
- Para a versão integrada, a recomendação vem do serviço definido e corresponde a produtos existentes no catálogo.
- O uso das fotos é explicado antes do envio, de acordo com as decisões documentadas para o serviço.
- Botões comerciais levam ao destino aprovado.
- Imagens e animações não prejudicam a leitura ou o carregamento da página.

## 10. Decisões pendentes

1. Qual é o público principal e em qual mercado a Skinboost atuará?
2. Quais produtos serão apresentados e recomendados?
3. Já existem logotipo, identidade visual e fotografias?
4. Quais são os diferenciais comprováveis da marca?
5. A primeira entrega será uma página com demonstração ou incluirá análise real?
6. Qual serviço fará a análise e quais informações ele precisará receber?
7. Qual será a ação após a recomendação: comprar, conhecer o produto ou entrar em contato?
8. Existem cases e imagens de antes e depois autorizados?
9. Será necessário cadastro para usar a análise?
10. Como serão tratados o armazenamento e a exclusão das fotos?

## 11. Próximo passo sugerido

Revisar este briefing e resolver primeiro público, catálogo, identidade da marca e nível de funcionamento da análise na primeira entrega. Essas definições permitem preparar conteúdo e layout com um escopo claro.
