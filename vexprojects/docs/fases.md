# Fases de entrega

O primeiro piloto de metodologia começa com um projeto novo criado dentro do VexProjects. Cada incremento entrega um fluxo utilizável e tem um critério de saída próprio.

| Fase | Resultado | Critério de saída | Estado |
|---|---|---|---|
| 0. Fundação | Git, documentação, política de segurança, identidade oficial e mockup estático da visão geral | Fontes versionadas; mockup VexProjects-only acessível para revisão, com limites demonstrativos documentados | Em revisão |
| 1. Abertura | Criar e consultar um rascunho compartilhado no painel | A conta autorizada cria o VexProjects e consegue reabri-lo em outra sessão. A conta sem acesso é bloqueada pelo servidor. Há registro de criação e tratamento de duplicidade | Implementada localmente. Homologação Bitrix24 pendente |
| 2. Planejamento | [Plano a partir do TAP](planejamento-v0.1.md) com entregas, aceite, marcos, riscos, capacidade, custos aplicáveis e indicador de sucesso | O gestor submete o plano e o patrocinador pode aprovar ou devolver. A versão aprovada permanece consultável após uma mudança | Planejada |
| 3. Execução integrada | Executar projetos e tarefas no VP e conectar usuários, notificações, calendários e Drive do Bitrix24 | Cada conta vê as tarefas autorizadas. O aviso abre o item no VP. A revisão aparece no calendário autorizado e a evidência pode ser aberta com o acesso esperado. Uma falha de serviço pode ser tratada sem duplicar o registro de trabalho | Planejada |
| 4. Aprendizado | Revisar o piloto e decidir o próximo incremento | Evidência de uso, lacunas registradas e decisão sobre orçamento, programas ou portfólio | Planejada |

## Primeira entrega implementável

Autenticar a pessoa pelo Bitrix24, autorizar a criação, salvar título, resultado esperado e gestor em persistência compartilhada e voltar ao painel com um identificador de projeto. A reabertura do rascunho, o histórico de criação e os cenários de acesso compõem a mesma entrega.

O projeto piloto tem execução no VP. Projetos existentes que precisem de sincronização operacional nos dois sistemas seguem uma decisão e homologação próprias.
