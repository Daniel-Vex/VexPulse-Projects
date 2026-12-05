# Primeiro piloto da metodologia

O VexProjects é o próprio projeto acompanhado pela versão inicial da ferramenta e o primeiro caso de uso do gerenciador. Na fase inicial, o PMO acumula os papéis de gestão, produto, patrocínio e validação, tomando as decisões como PMO. O produto atende a projetos, programas e portfólios em espaços lógicos com permissões por vínculo e perfil. Projetos, tarefas, Scrum e governança do piloto ficam no VP. A integração Bitrix24 fornece usuários, notificações, calendários e Drive. O grupo 316 permanece somente como evidência técnica.

| Campo | Informação esperada na abertura |
|---|---|
| Nome | Título que identifique a entrega |
| Resultado esperado | O que deve mudar para a área e como perceber essa mudança |
| Gestor | Colaborador do Bitrix24 responsável por conduzir o piloto |
| Patrocinador | Pessoa que pode validar o termo e priorizar a iniciativa |
| Escopo inicial | Entrega incluída e limite claro do que fica para depois |
| Indicador | Referência inicial, meta, fonte e data de revisão |
| Acesso | Gestor, membro e conta sem participação para a validação |

## Critérios de validação

1. O gestor cria o rascunho no painel e consegue reabrir o mesmo registro em outra sessão.
2. A pessoa autorizada visualiza o projeto conforme seu papel. Uma conta sem vínculo recebe acesso negado pela API, mesmo conhecendo o identificador.
3. A criação gera um único projeto e um registro auditável, inclusive após uma tentativa repetida.
4. O gestor usa o projeto em duas revisões e registra os campos que ajudaram a decidir uma ação.
5. No incremento de integração, confirmar que a pessoa escolhida no diretório recebe um aviso que abre sua tarefa no VP, recebe o compromisso no calendário autorizado e consegue vincular e abrir a evidência do Drive. Uma conta sem permissão para a tarefa ou o documento tem acesso negado no recurso correspondente.

## Planejamento do piloto

Após a autorização do planejamento, o gestor usa o [TAP VEXNET](planejamento-v0.1.md) e preenche a [ficha do plano inicial](modelos/plano-inicial.md) com a equipe. No incremento de planejamento, o patrocinador aprova ou devolve a proposta. Depois da aprovação, uma revisão deve preservar a consulta à versão anterior e registrar autor, data e justificativa.

## Evidência anterior

No teste de 02/12/2026, o aplicativo local 300 leu as tarefas do projeto 316, migrado para Scrum. A conta de teste via o projeto e retornava zero tarefas. Após entrar como membro comum, ela retornou os mesmos 77 IDs únicos da conta administradora. Essa evidência cobre a consulta do projeto e de suas tarefas no recorte observado.
