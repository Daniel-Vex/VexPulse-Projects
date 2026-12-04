# Fases de entrega

O primeiro piloto de metodologia começa com um projeto novo criado dentro do VexProjects. Cada incremento entrega um fluxo utilizável e tem um critério de saída próprio.

| Fase | Resultado | Critério de saída | Estado |
|---|---|---|---|
| 0. Fundação | Git, documentação, política de segurança, identidade oficial e mockup estático da visão geral | Fontes versionadas; mockup VexProjects-only acessível para revisão, com limites demonstrativos documentados | Em revisão |
| 1. Abertura | Criar e consultar um rascunho compartilhado no painel | A conta autorizada cria um projeto e consegue reabri-lo em outra sessão. A conta sem acesso é bloqueada pelo servidor. Há registro de criação e tratamento de duplicidade | Planejada |
| 2. Planejamento | [Plano a partir do TAP](planejamento-v0.1.md) com entregas, aceite, marcos, riscos, capacidade, custos aplicáveis e indicador de sucesso | O gestor submete o plano e o patrocinador pode aprovar ou devolver. A versão aprovada permanece consultável após uma mudança | Planejada |
| 3. Execução integrada | Vincular ou provisionar a execução no Bitrix24 após definir a regra de negócio | As duas contas enxergam somente as tarefas autorizadas. Uma falha de integração é mostrada como tal e pode ser repetida sem duplicar projeto ou tarefas | Planejada |
| 4. Aprendizado | Revisar o piloto e decidir o próximo incremento | Evidência de uso, lacunas registradas e decisão sobre orçamento, programas ou portfólio | Planejada |

## Primeira entrega implementável

Autenticar a pessoa pelo Bitrix24, autorizar a criação, salvar título, resultado esperado e gestor em persistência compartilhada e voltar ao painel com um identificador de projeto. A reabertura do rascunho, o histórico de criação e os cenários de acesso compõem a mesma entrega.

A primeira abertura pode ser feita sem um projeto de execução no Bitrix24. A decisão de criar ou vincular a execução acontece quando o piloto precisar de tarefas reais.
