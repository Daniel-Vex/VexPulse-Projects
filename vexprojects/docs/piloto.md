# Primeiro piloto da metodologia

O piloto de uso será um projeto novo aberto no VexProjects. O [plano do produto VexProjects](tap-planejamento-vexprojects.md) descreve o trabalho de construção da ferramenta e é separado do projeto de negócio que servirá para validar o painel. A ficha será preenchida no painel na primeira entrega funcional. Use as seguintes perguntas para escolher um projeto que tenha escopo claro, um gestor disponível e um resultado que possa ser observado em poucas revisões.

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
5. No incremento de integração, comparar os IDs de tarefas do Bitrix24 com os exibidos pelo painel para as mesmas contas. Medir a cobertura de backlog e sprint somente quando esses dados fizerem parte da entrega.

## Planejamento do piloto

Após a autorização do planejamento, o gestor usa o [TAP VEXNET](planejamento-v0.1.md) e preenche a [ficha do plano inicial](modelos/plano-inicial.md) com a equipe. No incremento de planejamento, o patrocinador aprova ou devolve a proposta. Depois da aprovação, uma revisão deve preservar a consulta à versão anterior e registrar autor, data e justificativa.

## Evidência anterior

No teste de 02/12/2026, o aplicativo local 300 leu as tarefas do projeto 316, migrado para Scrum. A conta de teste via o projeto e retornava zero tarefas. Após entrar como membro comum, ela retornou os mesmos 77 IDs únicos da conta administradora. Essa evidência cobre a consulta do projeto e de suas tarefas no recorte observado.
