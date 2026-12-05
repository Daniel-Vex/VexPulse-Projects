# VexProjects — TAP do gerenciador de projetos, programas e portfólios

**Estado:** rascunho atualizado com a decisão do piloto. O PMO VEXNET assume conjuntamente os papéis de gestão, produto e decisão. A implantação, o cronograma e o orçamento ainda dependem de homologação e aprovação.

**Data do rascunho:** 03/12/2026 · **Revisão da decisão do piloto:** 05/12/2026

**Nome institucional:** pendente de validação da área responsável. VexProjects é o nome do produto e da iniciativa que a primeira versão ajudará a gerir.

## 1. Justificativa

A VEXNET quer um gerenciador próprio de projetos, programas e portfólios. O Bitrix24 oferece identidade, colaboração e execução de tarefas, mas o planejamento ampliado, orçamento, riscos, indicadores de sucesso, aprovações e visão executiva precisam ser tratados no VexProjects.

O VexProjects será acessado pelo Bitrix24. A equipe fará a gestão e a execução no VP. O Bitrix fornecerá login, diretório de usuários, notificações, calendários e Drive. Projetos, tarefas, Scrum e governança do piloto serão registros do VP.

A própria criação e evolução do VexProjects será o primeiro projeto acompanhado pela ferramenta. A equipe usará o produto no trabalho real enquanto o desenvolve. Isso depende da primeira entrega de persistência e autorização por usuário.

## 2. Objetivo SMART proposto

Até **[data a aprovar]**, implantar progressivamente o VexProjects no portal da VEXNET como gerenciador de projetos, programas e portfólios, aberto pelo Bitrix24, com espaços de trabalho e permissões conforme o perfil e o vínculo de cada usuário.

A primeira entrega permite abrir o VP pelo Bitrix24, criar e reabrir o rascunho persistente do próprio VexProjects e aplicar permissões de PMO, GP e participante. Abertura e criação pelo app 300 foram verificadas com a conta real do PMO em 05/12/2026. O teste de demais perfis e a avaliação do piloto em duas revisões semanais continuam pendentes. Data, metas e viabilidade dependem dos recursos, da infraestrutura e da homologação dos serviços.

## 3. Benefícios e indicadores de sucesso

| Benefício esperado | Indicador | Referência inicial | Meta proposta | Fonte e momento |
|---|---|---|---|---|
| Acompanhar o VexProjects no próprio produto | Registro persistente do projeto VexProjects reaberto por usuário autorizado | O painel demonstrativo não possui persistência compartilhada | 1 registro recuperável após nova sessão | Painel, após a fundação persistente |
| Restringir dados de cada espaço de trabalho | Leituras de dados feitas por conta sem permissão | Validação anterior cobriu apenas um recorte técnico | 0 leituras indevidas nos cenários definidos pelo PMO | Evidência de autorização por versão |
| Manter o planejamento completo e aprovado | Campos aplicáveis completos e aprovados pelo PMO ÷ campos obrigatórios aplicáveis | Ainda não medido | 100% antes de cada baseline aprovada | Registros do VexProjects |
| Integrar os serviços corporativos | Login validado, aviso com retorno à tarefa, reunião visível no calendário autorizado e evidência acessível no Drive | A prova anterior cobriu leitura em um recorte | 1 jornada completa com os quatro serviços homologados e negativa de acesso para a conta sem permissão | Evidência por serviço e perfil |
| Avaliar o uso na rotina do PMO | Revisões com progresso, riscos, decisões e ações registrados | Ainda não medido | Duas revisões semanais e avaliação do esforço de atualização | Projeto VexProjects no painel |

O sucesso do produto inclui registrar e acompanhar indicadores de benefício de cada projeto. Os indicadores de execução das tarefas não substituem os resultados de negócio esperados.

## 4. Produto e entregas

| Código | Entrega | Critério de aceite |
|---|---|---|
| E01 | Definição de produto, dados e acesso | Os espaços de portfólio, programa e projeto, os perfis, as permissões e o isolamento lógico estão documentados e aprovados pelo PMO |
| E02 | Acesso Bitrix24 e fundação compartilhada | O usuário abre o painel pelo Bitrix24. O servidor aplica autorização por espaço e conserva os registros entre sessões |
| E03 | Gestão de projeto no VexProjects | O PMO acompanha TAP, escopo, entregas, marcos, custos, riscos, indicadores, decisões, aprovações e versões |
| E04 | Integração com usuários, notificações, calendários e Drive do Bitrix24 | Diretório autorizado, aviso com retorno ao VP, compromisso verificável no calendário e evidência acessível conforme autorização |
| E05 | Espaços de programa e portfólio | Gestores autorizados agrupam projetos em programas e consultam e priorizam o portfólio conforme seu acesso |
| E06 | Autogestão do VexProjects | A iniciativa é registrada no painel e usada em duas revisões semanais para acompanhar sua evolução |

## 5. Requisitos e escopo

### Visão do produto

- Gerenciar projetos, programas e portfólios no VexProjects.
- Cada objeto tem espaço lógico próprio. O acesso aos dados depende do papel e do vínculo do usuário.
- Abrir o VexProjects dentro do Bitrix24. Usar o portal como ponto de acesso e provedor de identidade.
- Fazer a operação de gestão no painel do VexProjects.
- Integrar identidade e diretório do Bitrix24 e manter tarefas, projetos e Scrum do piloto no VP.
- Manter no VexProjects os campos ampliados de governança, como orçamento, riscos, indicadores, baselines, decisões e aprovações.
- Integrar notificações, calendários e Drive na etapa de execução do piloto.

### Primeira entrega e evolução

A implantação começa pela gestão de projeto, necessária para acompanhar a própria evolução do VexProjects. Programas e portfólios pertencem ao escopo do produto e serão implantados em etapas. A primeira versão da arquitetura deverá considerar os três tipos de espaço e as permissões entre eles.

### Regra do piloto no VP

A decisão do PMO define o VP como fonte única de projetos, tarefas, Scrum e governança do piloto. O primeiro projeto é o próprio **VexProjects**. A criação ocorre no painel, preserva o mesmo registro em uma repetição e não provisiona um grupo ou tarefa no Bitrix24. A opção de sincronização operacional fica separada para outros projetos.

O PMO autorizado cria a abertura e atribui o GP e participantes. O GP consulta e edita o rascunho. O participante vinculado consulta, e uma conta sem vínculo não acessa o registro. Na implementação inicial, a pessoa precisa abrir o painel pelo Bitrix24 antes de receber o perfil no projeto. A aprovação formal do termo e a evolução para tarefas e Scrum ficam nos incrementos próprios.

[Decisão da arquitetura do piloto](adr/0001-fontes-de-dados-e-integracao.md#decisão-para-o-piloto-vp-como-fonte-única-da-execução)

### Fora da primeira entrega

- Gestão financeira corporativa e integrações com ERP.
- Previsões automáticas de ROI ou análise automática de risco.
- Cobertura imediata de todas as capacidades avançadas de portfólio antes de validar o espaço de projeto.
- Implementação dos fluxos completos de execução e dos serviços de notificação, calendário e Drive antes da abertura persistente.
- Duplicação de projetos e tarefas do piloto no Bitrix24.

## 6. Stakeholders e decisões

| Papel ou grupo | Atuação no VexProjects | Situação |
|---|---|---|
| PMO VEXNET | Assume coletivamente patrocínio, gerência, Product Owner, método, aprovação e decisões. Prioriza o produto e valida o próprio projeto | Confirmado como modelo inicial |
| PMO VEXNET | Atua como primeiro grupo gestor e usuário do piloto | Confirmado |
| Recursos técnicos | Contribuem em desenvolvimento, integração, arquitetura, segurança e infraestrutura, com estimativas e restrições | Capacidade a organizar pelo PMO |
| Colaboradores das áreas | Participam da validação de perfis e rotinas conforme a solução evoluir | Podem ser envolvidos pelo PMO |

As decisões de escopo, prioridade, método, sincronização e passagem de fase cabem ao PMO. Quando uma decisão exigir autoria individual, o PMO registrará quem a formalizou.

## 7. Equipe do projeto

No início, o PMO exercerá conjuntamente os papéis de patrocinador, gerente, Product Owner, governança e validação de usuário. O PMO tomará as decisões do projeto como grupo.

A execução técnica exige conhecimento e capacidade adequados. O PMO organizará os recursos necessários e tomará as decisões depois de receber as estimativas e validações técnicas. A disponibilidade e o custo desses recursos ainda não estão definidos.

Uma proposta inicial de perfis de acesso inclui administrador da plataforma, gestor de portfólio, gestor de programa, gerente de projeto, colaborador e observador. O PMO definirá as permissões de leitura, criação, aprovação e edição por objeto e associação.

## 8. Premissas

- O VexProjects será uma aplicação própria hospedada pela VEXNET e aberta dentro do Bitrix24.
- O aplicativo local de id 300 é a referência da prova estática. A aplicação server-side de homologação requer seu próprio lançamento e configuração de identidade.
- O Bitrix24 fornece identidade, diretório, notificações, calendário e Drive para o VP.
- O VexProjects mantém dados ampliados de planejamento e governança.
- “Instância” neste rascunho significa espaço lógico próprio para cada objeto. A necessidade de separação física de bancos ou serviços é uma decisão técnica a validar.
- O projeto de evolução do VexProjects será o primeiro projeto gerido dentro do painel quando existir persistência compartilhada.
- O projeto Bitrix24 316 é somente evidência técnica de leitura e visibilidade de tarefas. Não é o piloto.
- A hospedagem será em infraestrutura própria. Host, runtime, banco, capacidade, backup e recuperação ainda precisam de confirmação.

## 9. Restrições

- Não há contratação de servidor VibeCode planejada.
- Orçamento, riscos, indicadores, aprovações e baselines são responsabilidade do VexProjects, mesmo quando o Bitrix24 tiver um objeto correspondente.
- A autorização deve ser aplicada no servidor e respeitar vínculo e permissão do usuário.
- Operações de escrita no Bitrix24 devem suportar repetição e falha sem duplicar ou perder vínculos.
- A publicação compartilha repositório e ambiente documental com o VexPulse Projects. Cada revisão deve ser identificável e isolada das demais aplicações.
- Área, setor e abreviação para o nome institucional ainda não foram confirmados.

## 10. Riscos

Avaliação qualitativa preliminar. O PMO revisará responsáveis, probabilidade e impacto antes de aprovar a baseline.

| ID | Risco | Probabilidade | Impacto | Resposta | Responsável proposto |
|---|---|---|---|---|---|
| R01 | Usuário recebe dados de projeto, programa ou portfólio sem permissão | Média | Alto | Definir matriz por objeto e validar autorização no servidor em cada operação | PMO com validação técnica de segurança |
| R02 | Aviso, evento de agenda ou arquivo não está disponível no serviço integrado | Média | Alto | Preservar o registro no VP, distinguir falha de confirmação e repetir somente a operação necessária | PMO após consulta técnica |
| R03 | Repetição ou falha cria projetos ou tarefas duplicados | Média | Alto | Usar vínculo estável, operação idempotente e rotina de reconciliação | PMO e recursos técnicos |
| R04 | Infraestrutura ou API limita a integração esperada | Média | Alto | Validar identidade, acesso, host e capacidade antes de fixar o cronograma | PMO com recursos técnicos |
| R05 | A implantação de projetos, programas e portfólios cresce sem sequência clara | Alta | Alto | Manter os três na visão de produto e aprovar incrementos por capacidade e valor | PMO |
| R06 | A atualização dos campos torna o painel trabalhoso | Média | Médio | Avaliar utilidade e esforço nas duas revisões do próprio projeto | PMO |
| R07 | A equipe depende de recurso que ainda não está disponível | Alta | Alto | Entregar persistência e acesso como fundação. Usar o TAP versionado como semente até criar o registro no painel | PMO e recursos técnicos |

## 11. Fases, método e estrutura de trabalho

A recomendação é uma gestão híbrida. O TAP e a autorização de recursos seguem marcos formais. A equipe constrói o produto em incrementos, começando pela gestão do projeto necessária para autogerir o VexProjects. O PMO decide a metodologia e a cadência após receber estimativas e disponibilidade dos recursos técnicos.

| Etapa e tarefa | Atividade | Responsável proposto | Dependência | Critério de conclusão |
|---|---|---|---|---|
| Etapa 01 — Visão e aprovação |  |  |  |  |
| 01.01 | Confirmar o PMO como responsável coletivo por patrocínio, gestão, produto e decisões | PMO | Nenhuma | Arranjo inicial de papéis registrado |
| 01.02 | Validar visão, escopo inicial e evolução de projetos, programas e portfólios | PMO | 01.01 | Visão e sequência aprovadas pelo PMO |
| 01.03 | Definir matriz preliminar de papéis e espaços lógicos | PMO com validação técnica de segurança | 01.01 | Acessos por perfil e vínculo registrados |
| 01.04 | Registrar a fonte única da execução no VP e os quatro serviços Bitrix24 | PMO | 01.01 | Escopo do piloto confirmado e decisão registrada |
| 01.05 | Estimar recursos, infraestrutura, custos, metas e prazo | PMO com insumos técnicos | 01.02, 01.03, 01.04 | Estimativas e restrições disponíveis para decisão |
| 01.06 | Aprovar TAP e linha de base inicial | PMO | 01.05 | Versão, autoria, data e decisão do PMO registrados |
| Etapa 02 — Acesso e fundação da plataforma |  |  |  |  |
| 02.01 | Confirmar abertura pelo aplicativo local Bitrix24 | Recursos técnicos de integração e segurança | 01.06 | Contexto e identidade validados no servidor |
| 02.02 | Implementar persistência e isolamento lógico | Recursos técnicos alocados pelo PMO | 02.01 | Registros permanecem disponíveis por espaço |
| 02.03 | Aplicar autorização por papel e associação | Recursos técnicos alocados pelo PMO | 02.02 | Usuários autorizados acessam somente os espaços atribuídos |
| Etapa 03 — Gestão do projeto e autogerenciamento |  |  |  |  |
| 03.01 | Implementar cadastro e abertura do projeto | Recursos técnicos, com prioridade definida pelo PMO | 02.03 | Projeto é criado e recuperado após nova sessão |
| 03.02 | Implementar TAP, entregas, marcos, custos, riscos e indicadores | Recursos técnicos, com prioridade definida pelo PMO | 03.01 | O PMO acompanha os dados acordados pelo painel |
| 03.03 | Criar o rascunho de evolução do VexProjects no próprio painel | PMO | 03.01 | Primeiro projeto persistente é o próprio VexProjects |
| 03.04 | Implementar aprovações, baseline e histórico | Recursos técnicos, conforme prioridade do PMO | 03.02 | A versão aprovada e suas alterações permanecem consultáveis |
| Etapa 04 — Integração Bitrix24 |  |  |  |  |
| 04.01 | Integrar identidade, usuário e permissões | Recursos técnicos alocados pelo PMO | 02.01, 02.03 | Identidade e autorização respeitam portal e associação |
| 04.02 | Implementar tarefas e Scrum nativos do VP | Recursos técnicos conforme decisão do PMO | 01.04, 03.03 | Tarefa é atribuída e executada em projeto do VP, com aceite rastreável |
| 04.03 | Integrar aviso, calendário e Drive | Recursos técnicos conforme decisão do PMO | 01.04, 04.02 | Aviso abre a tarefa no VP, compromisso é publicado e evidência é acessível com autorização |
| 04.04 | Validar falhas, repetição e visibilidade por papel | PMO e recursos técnicos alocados | 04.02, 04.03 | Casos de acesso e integração têm resultado rastreável |
| Etapa 05 — Uso e revisão do projeto VexProjects |  |  |  |  |
| 05.01 | Fazer duas revisões do próprio projeto VexProjects | PMO e recursos técnicos alocados | 03.03, 04.04 | Progresso, riscos, tarefas e decisões registrados |
| 05.02 | Avaliar acesso, integração, utilidade e esforço | PMO | 05.01 | Aprendizados e lacunas priorizados |
| 05.03 | Aprovar o próximo incremento | PMO | 05.02 | Decisão registrada no próprio VexProjects |
| Etapa 06 — Programas e portfólios |  |  |  |  |
| 06.01 | Implementar espaço de programa e relação entre projetos | Recursos técnicos, com prioridade definida pelo PMO | 05.03 | Gestores autorizados veem programas e projetos associados |
| 06.02 | Implementar espaço de portfólio, indicadores e priorização | Recursos técnicos, com prioridade definida pelo PMO | 06.01 | Gestores autorizados consultam os dados consolidados acordados |

## 12. Linha do tempo

Datas e durações serão estabelecidas quando o PMO decidir o escopo inicial e receber estimativas de recursos e infraestrutura.

| Marco | Condição de entrada | Condição de saída | Data |
|---|---|---|---|
| M0 — TAP e integração aprovados | Escopo e estimativas iniciais disponíveis ao PMO | Visão, primeira entrega, acessos, serviços do piloto, custos e metas aprovados pelo PMO | A definir |
| M1 — Acesso e persistência | M0 concluído | Usuário abre o VexProjects e acessa os espaços permitidos | A definir |
| M2 — Projeto VexProjects gerido pelo painel | M1 concluído | TAP, baseline e histórico do próprio produto disponíveis | A definir |
| M3 — Execução e serviços do piloto homologados | M2 concluído | Tarefa é executada no VP e login, aviso, agenda e evidência foram validados por perfil | A definir |
| M4 — Revisões do projeto VexProjects | M3 concluído | Duas revisões realizadas e esforço, riscos e decisões registrados | A definir |
| M5 — Programas e portfólios priorizados | M4 concluído | Próximas capacidades aprovadas pelo PMO com base nas evidências do projeto VexProjects | A definir |

## 13. Custos

Não há orçamento aprovado.

A estimativa deverá incluir esforço de produto, gestão, desenvolvimento, UX, segurança, infraestrutura, integração, operação e PMO. Também será preciso confirmar custos incrementais de hospedagem própria, armazenamento, backup, monitoramento, suporte, recursos Bitrix24 e uso de APIs.

Não há contratação de servidor VibeCode planejada. O PMO definirá o limite financeiro ou a utilização da capacidade interna após receber as estimativas de infraestrutura e equipe técnica.

## Decisões para fechar o TAP

| Decisão | Responsável pela confirmação | Situação |
|---|---|---|
| Modelo inicial com PMO acumulando papéis e decisões | PMO | Confirmado |
| Visão e primeira entrega, mantendo projetos, programas e portfólios no escopo do produto | PMO | Para validação |
| Perfis, permissões e isolamento de cada espaço | PMO após validação técnica de segurança | Pendente |
| Execução e governança nativas do VP no piloto | PMO | Confirmado |
| Fonte do piloto e tratamento de falhas de serviços | PMO após consulta técnica | Fonte VP confirmada; testes dos serviços pendentes |
| Usuários, notificações, calendário e Drive integrados | PMO após consulta técnica | Escopo confirmado; homologação pendente |
| Área responsável e nome institucional | PMO | Pendente |
| Prazo, capacidade, recursos e limite de custos | PMO com estimativas técnicas | Pendentes |
| Host, banco, recuperação e ambiente de produção | PMO após validação de infraestrutura | Pendente |
| Indicadores e metas do projeto | PMO | Pendente |

O PMO registrará quem formalizou cada decisão, a data e a versão aprovada. Até a aprovação, este TAP é um rascunho de alinhamento de produto e não autoriza despesa, contratação ou execução.
