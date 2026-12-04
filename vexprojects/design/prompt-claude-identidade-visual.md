# Prompt para Claude — identidade visual VexProjects

Use este prompt com acesso à raiz do projeto, definida como a pasta que contém `AGENTS.md`, `README.md`, `docs/` e `design/`. No servidor, essa raiz é `/home/vexnet/projetos-processos/VexProjects`. Se Claude não puder abrir os arquivos locais, envie `docs/overview-do-produto.md` e `design/references/VEXNET-Manual-de-uso-da-Marca.pdf`.

---

Atue como designer sênior de identidade visual e marcas de produto digital. Crie uma nova rodada exploratória para a identidade do **VexProjects**, respeitando o briefing abaixo e os arquivos do projeto.

## Antes de desenhar

1. Leia `docs/overview-do-produto.md`, o TAP `docs/tap-planejamento-vexprojects.md` e o ADR de integração `docs/adr/0001-fontes-de-dados-e-integracao.md`.
2. Leia o `AGENTS.md` disponível no repositório e consulte o manual de marca e os ativos em `design/references/VEXNET-Manual-de-uso-da-Marca.pdf` e `design/assets/`.
3. Examine a rodada anterior em `design/concepts/rodada-08-vp/` e use-a apenas para entender o que já foi tentado. **Não altere nem sobrescreva essa rodada.** Nenhum conceito de logo está aprovado.
4. Se consultar referências externas, use-as para reconhecer padrões e evitar soluções genéricas; não copie marcas existentes. Identifique as referências utilizadas. Não alegue que a marca está liberada para registro.

Se algum caminho não estiver acessível, não invente o conteúdo do arquivo: use o overview incorporado a este pedido e anote a limitação no README da rodada.

## Briefing de produto e marca

O VexProjects é a plataforma própria da VEXNET para gerenciar projetos, programas e portfólios. O produto conecta planejamento, execução e resultados. O PMO precisa acompanhar TAP, escopo, entregas, marcos, orçamentos, previsões, riscos, indicadores de sucesso, baselines, decisões, aprovações e visão executiva. O Bitrix24 é a porta de entrada e integra identidade, usuários, projetos e tarefas; a gestão ampliada acontece no VexProjects.

A própria evolução do VexProjects será um projeto piloto dentro do produto quando houver persistência e acesso compartilhados. A identidade deve funcionar para um produto de software usado por PMO, gestores e colaboradores, em telas de portfólio e projeto, navegação, ícone e documentação.

O nome deve aparecer exatamente como **VexProjects**. A identidade é original e própria do produto, aparentada com a linguagem VEXNET, mas não uma cópia da marca corporativa.

## Direção que queremos investigar

- Explore com criatividade o **V**, o **P** ou uma combinação realmente integrada de ambos. O **X** pode ser uma influência secundária por fazer parte do repertório visual VEXNET, mas evite apenas colar letras ou redesenhar o símbolo corporativo.
- Investigue a ideia **“do plano ao marco”**: sair de uma intenção estruturada e chegar a um resultado verificável. Expresse essa ideia com uma forma simples, distintiva e memorável, sem desenhar literalmente um cronograma, checklist, gráfico, seta de crescimento ou pacote de escritório.
- O histórico mostra que muitas propostas anteriores não agradaram. “Menos rejeitada” não significa aprovada. Evite repetir soluções genéricas de vértice, triângulo, montanha, check, barras de Gantt, seta, pasta, alvo ou letras simplesmente sobrepostas. Se alguma dessas formas for necessária, dê-lhe uma construção visual própria e justifique-a.
- Consulte o manual antes de escolher construção, tipografia, proporções e uso de cor. Paleta VEXNET de referência: `#005BAA`, `#09BBB5`, `#70A6FF`, `#FF5757`, `#FFAB57`. Prefira 1–2 cores na marca principal; não tente usar toda a paleta no símbolo.

## Processo e entregáveis desta rodada

1. Gere uma lista breve de 8–12 ideias de marca, distribuídas entre pelo menos dois tipos de marca (por exemplo, monograma/letra e símbolo abstrato/combinação). Cada ideia deve ter uma premissa visual específica, explicável numa frase.
2. Compare as ideias por clareza, originalidade, simplicidade, relevância para o produto e leitura em tamanho pequeno. Selecione **três conceitos bem diferentes entre si**, e explique por que cada um responde ao briefing e qual risco visual ainda precisa ser testado.
3. Construa os três em vetor, começando em uma cor sólida antes de aplicar a paleta. Use formas simples e geometria deliberada; evite efeitos, gradientes e detalhes finos que escondam um conceito fraco. Se a ferramenta permitir, use contornos/path para não depender de fontes instaladas.
4. Faça uma prancha comparativa com símbolo e nome, teste em fundos claro/escuro, uma cor e em 64, 32 e 16 px. Renderize e inspecione as saídas; registre honestamente os testes que não puder executar.
5. Salve tudo em uma pasta nova `design/concepts/rodada-09-claude/`, com os SVGs, prancha PNG/SVG e um `README.md` que descreva a ideia, construção, paleta, referências e limitações de cada conceito.
6. Preserve o restante do repositório. Não mude a aplicação, o manual oficial, o TAP, arquivos da rodada anterior ou outras áreas do produto. Não faça commit, push, publicação no Bitrix24 ou kit final de marca nesta etapa.

## Ponto de revisão

Entregue somente os três conceitos exploratórios e a prancha para avaliação do PMO. **Pare antes de produzir o pacote final da marca.** O PMO escolherá uma direção ou pedirá outra iteração. Não descreva nenhum símbolo como aprovado.

---

## Overview incorporado
# VexProjects — overview do produto

**Finalidade deste documento:** contextualizar o produto para conversas de design e planejamento. É um resumo de trabalho; as decisões em aberto abaixo continuam em aberto até o PMO VEXNET registrá-las.

## O que é

O **VexProjects** é a plataforma própria da VEXNET para gerir **projetos, programas e portfólios**. Seu objetivo é ligar intenção estratégica, planejamento, execução e resultados num fluxo compreensível para o PMO e para as equipes.

O próprio desenvolvimento do VexProjects será acompanhado dentro do produto quando sua fundação compartilhada estiver pronta. Assim, a ferramenta será construída e avaliada num projeto real.

## Para quem

- **PMO VEXNET:** governa prioridades, método, aprovações, orçamento e visão consolidada.
- **Gestores de portfólio, programa e projeto:** planejam, acompanham riscos, marcos, custos e resultados conforme suas responsabilidades.
- **Colaboradores e observadores:** consultam ou atualizam o trabalho a que foram associados, conforme seu perfil de acesso.

Cada pessoa deve ver e editar informações de acordo com seu papel e vínculo com o espaço de trabalho.

## O que o produto acrescenta

O Bitrix24 é a porta de entrada e um dos sistemas integrados para colaboração e execução. O VexProjects concentra a camada ampliada de gestão: TAP e plano, escopo e entregas, marcos, orçamento e previsão, riscos, indicadores de sucesso, baselines, decisões, aprovações e visões executivas.

A conclusão de tarefas mede execução; indicadores de sucesso medem se o resultado esperado foi alcançado. O produto precisa tornar essa diferença visível.

## Relação com o Bitrix24

O VexProjects será aberto dentro do Bitrix24, atualmente pelo aplicativo local de id 300. A integração deve considerar identidade, usuários, projetos e tarefas do portal. A operação de gestão acontece no painel VexProjects, com informações mais completas que os objetos operacionais correspondentes no Bitrix24.

**Requisitos e decisões ainda não fechadas:**

- O painel deve permitir criar ou associar itens de execução do Bitrix24 conforme uma regra a ser aprovada.
- Ainda não foi decidido se cada novo projeto ou tarefa cria automaticamente um objeto Bitrix24 ou se a pessoa escolhe criar ou vincular.
- A fonte oficial de cada campo, as regras de atualização nos dois sentidos, exclusão, repetição, falhas e conflitos também precisam ser definidas antes da escrita integrada.
- Não apresentar como existente uma sincronização bidirecional completa. A prova anterior foi de leitura de dados em um recorte específico.

## Direção de identidade

A identidade do produto deve ser **original e própria para VexProjects**, mantendo parentesco visual com a VEXNET sem copiar ou substituir a marca corporativa. A marca pode explorar o **V** e o **P** de VexProjects; o **X** também é uma referência familiar para a VEXNET, desde que a solução seja distinta e não uma reprodução do símbolo oficial.

A ideia de **“do plano ao marco”** é uma pista conceitual: transformar intenção em entrega/resultados verificáveis. Ela deve orientar a exploração sem virar ilustração literal de cronograma, seta ou lista de tarefas.

Paleta de referência VEXNET:

- Azul principal: `#005BAA`
- Turquesa: `#09BBB5`
- Azul claro: `#70A6FF`
- Coral: `#FF5757`
- Laranja: `#FFAB57`

Consultar o manual de marca e os arquivos oficiais em `design/references/VEXNET-Manual-de-uso-da-Marca.pdf` e `design/assets/`. Usar poucos tons na marca e manter versões monocromática, reversa e legível em tamanho pequeno.

## Estado do trabalho de marca

Há explorações vetoriais preliminares em `design/concepts/rodada-08-vp/`. Nenhuma direção foi aprovada. As reações anteriores foram majoritariamente negativas; um dos estudos recebeu preferência apenas relativa. Tratar todo o material como referência de aprendizagem, não como decisão de identidade. Preservar os arquivos existentes e criar uma nova rodada separada.

## Fontes de trabalho

- TAP e escopo do produto: `docs/tap-planejamento-vexprojects.md`
- Fontes e integração: `docs/adr/0001-fontes-de-dados-e-integracao.md`
- Método inicial: `docs/metodologia-v0.1.md`
- Piloto e critérios de aprendizagem: `docs/piloto.md`
- Processo de mudanças: `docs/processo-de-mudancas.md`
# Brief histórico — anterior à adoção do logo

Este prompt registrou a fase de exploração e foi escrito antes da decisão do PMO de 4 de dezembro de 2026. As instruções abaixo que dizem que nenhum conceito foi aprovado ou pedem novos conceitos não representam o estado atual. O logo “01 · Paralelo exato” e o kit v1.0 foram adotados oficialmente para o VexProjects. Para continuidade, consulte [o kit oficial](identidade/README.md) e o [plano de identidade e interface](plano-de-identidade-e-interface.md). Só reabra a exploração de logos se o usuário solicitar uma revisão da marca.
