# TAP e plano inicial do VexProjects

**Estado:** rascunho para validação do patrocinador. Ainda não aprova execução, orçamento ou prazo.

O VexProjects é uma iniciativa da VEXNET para acrescentar gestão de projeto, orçamento, risco, indicadores de sucesso e decisões ao fluxo de tarefas e identidade já usados no Bitrix24. O aplicativo será aberto dentro do Bitrix24. A hospedagem da aplicação é prevista em infraestrutura da VEXNET, sujeita a validação. Não há contratação de servidor VibeCode planejada.

## Objetivo do MVP

Entregar e validar um fluxo que permita abrir e recuperar um novo projeto, controlar acesso por usuário, preencher e aprovar um plano baseado no TAP e consultar tarefas do Bitrix24 em modo somente leitura. O piloto será avaliado em um projeto novo criado pelo painel e em duas revisões semanais.

## Abordagem proposta

Gestão híbrida, com o TAP e as autorizações como marcos formais e a construção do produto por incrementos validados. O patrocinador confirmará método, prazo e cadência após a equipe e sua capacidade serem definidas.

## Entregas planejadas

1. Aprovar este TAP, a equipe, o orçamento ou a capacidade e o ambiente.
2. Validar identidade, permissões, arquitetura e jornadas.
3. Implementar abertura persistente, consulta e autorização.
4. Implementar campos do plano, versões e aprovação.
5. Integrar tarefas do Bitrix24 em modo somente leitura.
6. Conduzir o piloto e decidir próximos incrementos com base em evidência.

O desenvolvimento de gestão completa de programas e portfólios está fora do primeiro piloto.

## Como medir

- Todos os campos aplicáveis obrigatórios devem estar preenchidos antes de aprovar o plano.
- Nenhum cenário sem vínculo deve receber dados do projeto durante os testes de acesso.
- A pessoa autorizada deve recuperar o mesmo registro após nova sessão. Repetir o envio não deve gerar duplicata.
- As decisões do piloto ficam rastreáveis por autor, data, justificativa e ação.
- O gestor e a equipe farão duas revisões semanais. O esforço e o valor dos campos serão observados nesse período.

## Decisões pendentes

O patrocinador, o gerente, o Product Owner, a área e nomenclatura, a equipe e sua capacidade, o prazo, o limite de custo e a arquitetura de hospedagem ainda não foram confirmados. O plano detalhado e versionado está no documento tap-planejamento-vexprojects.md, na pasta docs do repositório VexProjects. A publicação na Base de Conhecimento indica a revisão exata utilizada.
