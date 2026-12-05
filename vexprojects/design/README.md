# Identidade visual do VexProjects

Esta pasta define a linguagem visual do VexProjects: interface clara, paleta VEXNET e informação organizada para acompanhar resultado, responsável e próxima decisão. O VexPulse Projects serve como referência de interface; o VexProjects tem identidade própria.

## Logo oficial

O PMO adotou oficialmente em 4 de dezembro de 2026 o símbolo “01 · Paralelo exato” e o kit v1.0 de assinaturas e ícones para uso no VexProjects. O desenho comunica V, sem tentar formar um P; essa foi a solução aprovada. Consulte o [kit e suas regras de uso](identidade/README.md) e o [guia visual](identidade/guia-de-uso.png). A busca de anterioridade segue pendente e será necessária antes de solicitar registro. O mockup visual da visão geral foi criado no Figma; a interface funcional ainda não foi alterada.

[Arquivos oficiais da identidade](identidade/)

## Paleta VEXNET

| Cor | Uso na interface |
|---|---|
| `#005BAA` | Cor principal. Ações, navegação ativa e foco |
| `#09BBB5` | Progresso confirmado e destaque positivo |
| `#70A6FF` | Referência, planos e estados informativos |
| `#FF5757` | Marcador de erro ou risco crítico |
| `#FFAB57` | Marcador de atenção e decisão pendente |

Use as cores de apoio em indicadores e fundos com texto escuro ou tons funcionais de contraste verificado. Estado de risco, andamento e aprovação precisam de rótulo legível. Texto normal segue a meta de contraste de 4,5:1. [Orientação do W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Tipografia e assinatura

O wordmark oficial v1.0 usa Quicksand Bold em contornos; Gotham Rounded permanece uma possibilidade se houver arquivo licenciado. Na interface, a direção inicial usa Inter com fontes de sistema como fallback, em pesos regulares e semibold para dados e títulos. O mockup do Figma usa o símbolo e a assinatura oficiais do VexProjects. O protótipo funcional existente não foi alterado e ainda usa o [símbolo branco oficial da VEXNET](assets/x-vex.png). Preserve proporção, cor e área de proteção. `VexProjects` é o nome do produto em texto separado.

O plano de mockup, aplicação e validação está em [plano de identidade e interface](plano-de-identidade-e-interface.md).

## Primeira composição do portfólio (0.1)

O painel apresenta exclusivamente o VexProjects. Não exibe nome, logo, barra, status de conexão nem outros componentes visuais do Bitrix24. A integração com o Bitrix pode existir nos bastidores, mas não compõe a identidade ou o conteúdo visual da interface.

O frame de 1600 × 1000 px reúne navegação do produto, resumo do portfólio, projetos, orçamento, riscos e indicadores. Os dados são demonstrativos. O mockup é estático: não comprova persistência, integração, permissões ou navegação funcional. A interface funcional não foi modificada.

[Visão geral do portfólio no Figma](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=20-9) · [Captura PNG](mockups/visao-geral-portfolio-v0.1.png) · [Paleta e tipografia no Figma](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=2-67)

## Revisão 0.2 do painel e das telas de projeto

No portfólio, cabeçalho e linhas compartilham seis colunas, com 12 px entre as células. A faixa do cabeçalho e os divisores ocupam os 848 px internos do cartão de 850 px. Selos e barras ficam centralizados verticalmente em cada linha.

No protótipo desktop, **Novo projeto** abre o formulário de nome, resultado esperado e gestor. A primeira linha da tabela abre o detalhe de **Evolução do portal do cliente**, com orçamento, prazo, progresso, indicador e riscos. **Cancelar** e **Visão geral** permitem voltar ao portfólio. A navegação é demonstrativa e o salvamento do rascunho segue previsto para a implementação.

[Portfólio](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=20-9) · [Novo projeto](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=38-8) · [Detalhe do projeto](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=38-266)

## Revisão 0.3 — grade do portfólio e temas

A busca, o título e a tabela começam no mesmo eixo. A área de conteúdo tem 1280 px no desenho de desktop. Quatro cartões de 308 px formam a primeira linha de indicadores. Riscos e indicadores de sucesso ocupam dois cartões de 632 × 230 px abaixo da tabela, com 16 px de intervalo.

O botão **Tema escuro** no cabeçalho alterna a aparência da tela atual. **Tema claro** retorna à aparência inicial. O protótipo mantém o tema ao navegar entre portfólio, lista, abertura e detalhe. A preferência entre sessões pertence à implementação futura.

**Ver todos os projetos** abre a lista. A primeira linha abre o detalhe do projeto de demonstração. **Novo projeto** abre o formulário. O fluxo foi desenhado e conferido no Figma para desktop.

[Portfólio claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=20-9) · [Portfólio escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=41-334) · [Lista de projetos](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=41-73)

## Revisão 0.4 — portfólios, programas, tarefas e perfil

O menu lateral abre as sete áreas do protótipo desktop. A partir de Portfólios, selecione **Portfólio estratégico**, abra um dos dois programas e selecione um projeto. A distribuição do orçamento usa os valores aprovados dos projetos vinculados. Orçamentos, Riscos e Indicadores apresentam os dados de demonstração consolidados.

No detalhe de **Evolução do portal do cliente**, abra **Tarefas do projeto** e **Nova tarefa**. O formulário de exemplo apresenta título, responsável, prazo e critério de conclusão. **Criar tarefa** abre o detalhe simulado e **Ver tarefas** exibe a lista com a nova linha. A edição de campos, a persistência e a sincronização são etapas de implementação.

O avatar abre o perfil de demonstração. O botão de lua ou sol alterna o tema na mesma tela e tem área de 44 × 44 px. Na implementação, o controle precisa de nome acessível que indique a ação, como “Ativar tema claro”. Os 19 estados de tela têm versões clara e escura no Figma.

[Portfólios](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=43-163) · [Programas](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=43-580) · [Nova tarefa](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=43-4710) · [Perfil](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=43-5825)

## Revisão 0.5 — cadastro de portfólios, programas e controles

Foram acrescentados seis formulários em versões clara e escura, na mesma moldura desktop de 1600 × 1000 px e na mesma área útil de 1280 px. O cabeçalho, a navegação do produto, os campos, o cartão de orientação e os botões mantêm os eixos e espaçamentos da grade anterior. As listas exibem ações correspondentes aos novos fluxos. O alternador por ícone permanece no cabeçalho de cada tela.

### Formulários cobertos

| Fluxo | Campos principais | Claro | Escuro |
|---|---|---|---|
| Criar portfólio | Nome, objetivo estratégico, patrocinador, responsável, período e critério de priorização | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-8) · [PNG](mockups/cadastrar-portfolio-claro-v0.5.png) | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-193) · [PNG](mockups/cadastrar-portfolio-escuro-v0.5.png) |
| Criar programa | Portfólio pai, benefício esperado, patrocinador, gerente e período | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-379) | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-571) |
| Vincular projetos | Programa e seleção múltipla de projetos, com responsável e orçamento de referência | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-764) | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-930) |
| Registrar orçamento | Contexto, aprovado, previsão, realizado, período e justificativa | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1097) · [PNG](mockups/cadastrar-orcamento-claro-v0.5.png) | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1314) |
| Registrar risco | Contexto, categoria, probabilidade, impacto, responsável, revisão e resposta | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1532) | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1732) |
| Cadastrar indicador de sucesso | Contexto, unidade, sentido, linha de base, valor atual, meta, frequência, responsável e fonte | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1933) | [Abrir](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-2147) · [PNG](mockups/cadastrar-indicador-escuro-v0.5.png) |

O formulário de orçamento distingue a linha de base aprovada, a previsão ao término e o realizado. O risco solicita resposta e responsável para permitir revisão periódica. O indicador explicita unidade e sentido desejado e separa linha de base, medição atual e meta. A seleção de projetos no programa mostra valores de demonstração e não altera os registros existentes.

Os frames e botões descrevem o fluxo, mas o Figma MCP usado nesta sessão não oferece gravação de interações de protótipo. Portanto, as ações **Cancelar**, **Criar**, **Vincular** e **Salvar** são controles visuais e ainda não navegam nem persistem dados. Os valores, pessoas e projetos mostrados são demonstrativos. Esta revisão não modifica a aplicação funcional nem define integração, permissões ou modelo de dados.

## Revisão 0.6 — composição dos formulários

Esta revisão substitui a composição 0.5 nos mesmos frames do Figma. Os seis fluxos têm a mesma largura útil do painel desktop, de 1280 px. O formulário ocupa 848 px e o cartão de apoio, 408 px, com 24 px entre eles. Os campos estão agrupados por assunto. A altura de cada formulário acompanha seu conteúdo e as ações ficam juntas logo abaixo dos campos. As marcas de campo obrigatório já aparecem junto aos rótulos e representam a proposta para avaliação.

A seleção de projetos distingue itens disponíveis, selecionados e já vinculados. O resumo mostra a contagem e o orçamento aprovado dos itens selecionados. No registro financeiro, os valores aprovado, previsto e realizado ficam na mesma linha. No indicador, a linha de base, a medição atual e a meta também compartilham uma linha.

| Fluxo | Claro | Escuro | Prévia da revisão |
|---|---|---|---|
| Novo portfólio | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-8) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-193) | [PNG](mockups/novo-portfolio-claro-v0.6.png) |
| Novo programa | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-379) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-571) | [PNG](mockups/novo-programa-claro-v0.6.png) |
| Vincular projetos | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-764) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-930) | [PNG](mockups/vincular-projetos-escuro-v0.6.png) |
| Registrar orçamento | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1097) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1314) | [PNG](mockups/orcamento-claro-v0.6.png) |
| Registrar risco | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1532) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1732) | [PNG](mockups/risco-escuro-v0.6.png) |
| Cadastrar indicador | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1933) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-2147) | [PNG](mockups/indicador-escuro-v0.6.png) |

Conferimos os limites das camadas nas 12 telas e a renderização de uma variante por fluxo. Os frames representam um mockup estático com dados demonstrativos. Campos obrigatórios, busca, seleção, navegação e gravação são decisões e comportamentos a validar na implementação.

## Revisão 0.7 — um projeto visto por três papéis

O projeto demonstrativo **Evolução do portal do cliente** foi desenhado como Scrum. As telas usam a grade desktop existente, com área de conteúdo de 1280 px, e estão disponíveis em tema claro e escuro.

| Visão | Claro | Escuro | Prévia |
|---|---|---|---|
| GP | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-8) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-196) | [PNG](mockups/gp-claro-v0.7.png) |
| Participante com uma tarefa | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-385) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-542) | [PNG](mockups/participante-escuro-v0.7.png) |
| PMO | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-700) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-881) | [PNG](mockups/pmo-claro-v0.7.png) |
| Execução Scrum | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-1063) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-1254) | [PNG](mockups/scrum-escuro-v0.7.png) |

- **GP:** entra por Meus projetos, edita o projeto, cria tarefas e gerencia equipe, cronograma, orçamento, riscos, metas e medições. As áreas de gestão pertencem ao projeto.
- **Participante com acesso à tarefa:** abre a tarefa atribuída, vê o contexto mínimo do projeto, o prazo e a sprint. Pode marcar critérios, comentar, anexar evidência e enviar para revisão no cenário desenhado. Outro vínculo pode ampliar a visão dessa pessoa em um projeto diferente. Um stakeholder sem tarefa tem outro tipo de vínculo e sua visibilidade precisa ser especificada.
- **PMO:** chega pelo portfólio e pelo programa. Examina os mesmos registros do projeto, abre sprint, orçamento, risco e indicador, e solicita atualização à gestora. As permissões adicionais de moderador são vinculadas ao projeto. A visão transversal do PMO é atribuída separadamente.
- **Execução Scrum:** mostra objetivo e datas da Sprint 04, quadro de execução, itens do backlog, épico e pontos. A tarefa de Marina Rocha no quadro é a mesma exibida na visão de participante. Planejar sprint e priorizar backlog são ações reservadas aos respectivos papéis. Papéis Scrum e papéis de governança devem ser configurados separadamente.

### Integração Scrum proposta

O projeto mantém a mesma estrutura de governança. A área de execução apresenta Scrum quando essa for sua modalidade. Projetos com execução convencional seguem com a lista e os marcos do projeto. O resumo do PMO distingue o andamento da sprint do progresso do projeto.

Para o primeiro projeto sincronizado, a proposta é ler o backlog, a sprint ativa, os estágios do quadro e suas tarefas, reconciliando grupo e tarefa com os identificadores do Bitrix. O plano piloto registra leitura de tarefas do grupo 316 migrado para Scrum. As leituras específicas e a escrita de Scrum ainda precisam de homologação. Para escrita, validar permissões, repetir a operação para detectar duplicidade e conferir o estado lido de volta. Definir uma origem por dado sincronizado antes de permitir edição em ambos os sistemas.

[Guia Scrum](https://scrumguides.org/scrum-guide.html) · [Métodos Scrum do Bitrix24](https://apidocs.bitrix24.com/api-reference/sonet-group/scrum/index.html) · [Atualização de tarefa Scrum](https://apidocs.bitrix24.com/api-reference/sonet-group/scrum/task/tasks-api-scrum-task-update.html)

Os exemplos são mockups estáticos. A autorização deve ser validada no servidor por projeto, tarefa e ação. As ações desenhadas representam intenção de produto. A composição foi conferida em screenshots e as oito telas foram inspecionadas por estrutura.

## Revisão 0.8 — piloto com execução no VP

O exemplo segue uma única tarefa da Sprint 04 de **Evolução do portal do cliente**. Ana Ribeiro é a GP e responsável pelo aceite. Marina Rocha recebe a atribuição, executa a tarefa e vincula uma evidência. O PMO acompanha a entrega pelo portfólio. São cinco estados em claro e escuro, na grade desktop de 1600 × 1000 px e com área útil de 1280 px.

| Etapa | Claro | Escuro | Prévia |
|---|---|---|---|
| GP atribui pelo diretório | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-8) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-195) | [PNG](mockups/piloto-gp-atribuir-claro-v0.8.png) |
| GP agenda a revisão | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-383) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-586) | [PNG](mockups/piloto-gp-calendario-escuro-v0.8.png) |
| Participante recebe o aviso | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-790) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-922) | [PNG](mockups/piloto-participante-aviso-claro-v0.8.png) |
| Participante vincula a evidência e conclui | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-1055) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-1204) | [PNG](mockups/piloto-participante-evidencia-escuro-v0.8.png) |
| PMO acompanha o aceite | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-1354) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-1541) | [PNG](mockups/piloto-pmo-aceite-claro-v0.8.png) |

O GP localiza a participante no diretório corporativo e cria a tarefa no VP. A atribuição prevê um aviso, com caminho de volta ao VP. O GP também agenda no VP uma reunião vinculada à tarefa, com publicação no calendário do Bitrix. A participante abre a tarefa, marca critérios e vincula um arquivo do Drive. O PMO vê a execução concluída, o aceite pendente com Ana, a evidência e o compromisso. A visão do PMO distingue acompanhamento e autoridade de aceite.

No piloto, os objetos de trabalho, como projeto, tarefa e sprint, são do VP. O Bitrix fornece identidade e diretório, notificações, calendário e Drive. [Decisão do piloto](../docs/adr/0001-fontes-de-dados-e-integracao.md#decisão-para-o-piloto-vp-como-fonte-única-da-execução)

As telas são mockups estáticos. O aviso desenhado é o estado interno de atividade do VP que corresponde à notificação prevista no Bitrix. Calendário, envio efetivo de aviso, acesso ao arquivo e gravação da tarefa precisam de homologação. Os dados são demonstrativos.

## Revisão 0.9 — evidência, revisão e aceite

A sequência continua a tarefa **Validar o fluxo de autosserviço**, na Sprint 04 de **Evolução do portal do cliente**. São sete estados em claro e escuro, na mesma grade desktop do piloto. Ana Ribeiro é a GP autorizada a aceitar a entrega. Marina Rocha executa e reenvia a evidência. O PMO acompanha o resultado e a trilha de revisão.

| Etapa | Claro | Escuro | Prévia |
|---|---|---|---|
| Participante seleciona evidência no Drive | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-8) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-156) | [PNG](mockups/piloto-drive-claro-v0.9.png) |
| GP revisa a primeira versão | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-305) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-453) | [PNG](mockups/piloto-revisar-escuro-v0.9.png) |
| GP solicita ajuste | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-602) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-746) | [PNG](mockups/piloto-devolver-claro-v0.9.png) |
| Participante reenvia evidência | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-891) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1031) | [PNG](mockups/piloto-reenviar-escuro-v0.9.png) |
| GP confirma o aceite | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1810) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1918) | [PNG](mockups/piloto-confirmar-aceite-claro-v0.9.png) |
| PMO vê a entrega aceita | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1172) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1344) | [PNG](mockups/piloto-pmo-aceita-escuro-v0.9.png) |
| GP recupera falha de aviso ou agenda | [Claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1517) | [Escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1663) | [PNG](mockups/piloto-falhas-claro-v0.9.png) |

O seletor mostra uma pasta do Drive e a referência escolhida para a tarefa. A GP revisa os critérios e o arquivo. Na primeira revisão, um critério ainda precisa ser confirmado, e a GP registra a solicitação de ajuste com motivo, prazo e responsável. Marina reenvia a evidência como uma nova versão. O aceite guarda a decisão, a pessoa, a data e a referência da versão avaliada. A execução original fica no histórico. No acompanhamento, o PMO distingue execução, aceite e evolução do indicador do projeto.

O cenário de falha mostra duas situações diferentes. O aviso com falha confirmada oferece reenvio. Se a resposta do calendário se perder, a GP consulta o estado do compromisso antes de tentar publicar de novo. Em ambos os casos, a tarefa salva permanece acessível.

Os frames são mockups estáticos. Os fluxos de permissão do Drive, gravação de versões, aceite, envio de notificação e confirmação de evento serão homologados na implementação.
