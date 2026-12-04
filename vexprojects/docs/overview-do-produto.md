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

O Manual de Uso da Marca VEXNET acompanha o pacote em `design/references/VEXNET-Manual-de-uso-da-Marca.pdf`; o símbolo oficial de referência está em `design/assets/x-vex.png`. Esses caminhos são relativos à raiz do projeto. Usar poucos tons na marca e manter versões monocromática, reversa e legível em tamanho pequeno.

## Estado do trabalho de marca

Na raiz do projeto, há explorações vetoriais preliminares em `design/concepts/rodada-08-vp/`. Nenhuma direção foi aprovada. As reações anteriores foram majoritariamente negativas; um dos estudos recebeu preferência apenas relativa. Tratar todo o material como referência de aprendizagem, não como decisão de identidade. Preservar os arquivos existentes e criar uma nova rodada separada.

## Fontes de trabalho

- [TAP e escopo do produto](tap-planejamento-vexprojects.md)
- [Fontes e integração](adr/0001-fontes-de-dados-e-integracao.md)
- [Método inicial](metodologia-v0.1.md)
- [Piloto e critérios de aprendizagem](piloto.md)
- [Processo de mudanças](processo-de-mudancas.md)
- [Prompt para Claude da identidade visual](../design/prompt-claude-identidade-visual.md)
