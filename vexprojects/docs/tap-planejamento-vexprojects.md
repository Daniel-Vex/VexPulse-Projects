# VexProjects — TAP e plano inicial do produto

**Estado:** rascunho para validação do patrocinador e do gestor. Esta versão ainda não autoriza execução nem fixa prazo, capacidade ou orçamento.

**Data de preparação:** 02/12/2026
**Nome institucional:** pendente de validação da área responsável, pois setor e sigla ainda não estão definidos. “VexProjects” identifica o produto.
**Identificador Bitrix24:** ainda não criado. O grupo 316 foi usado como evidência técnica da leitura de tarefas e não faz parte deste piloto.

## 1. Justificativa

O Bitrix24 já apoia a colaboração, a identidade dos usuários e a execução de tarefas, mas a experiência observada no MVP de demonstração não oferece ao gestor um registro integrado do TAP, orçamento, riscos, indicadores de sucesso e decisões do projeto. Essas informações precisam acompanhar o projeto desde sua abertura e permanecer disponíveis para revisão.

A VEXNET quer evoluir o VexProjects para gerir projetos com dados próprios de governança e integração com o Bitrix24. A prova técnica mostrou leitura de tarefas conforme os acessos da conta, mas ainda não comprovou criação persistente de projetos, aprovação de planos ou histórico de versões.

O projeto atende à definição VEXNET de iniciativa temporária com objetivo, entregas, responsáveis e acompanhamento estruturado.

## 2. Objetivo SMART proposto

Até **[data de término a aprovar]**, entregar e validar um MVP do VexProjects que permita abrir e recuperar um projeto com persistência compartilhada, controlar seu acesso por usuário do Bitrix24, preparar e aprovar um plano baseado no TAP e consultar tarefas autorizadas do Bitrix24 em modo somente leitura.

A conclusão do piloto será avaliada com um projeto novo aberto no painel e duas revisões semanais do gestor e da equipe. Os critérios de aceite e indicadores da seção 3 deverão ser cumpridos. A data e a viabilidade do objetivo dependem da designação das pessoas, da capacidade da equipe e da confirmação da infraestrutura.

## 3. Benefícios e indicadores de sucesso

| Benefício esperado | Indicador e cálculo | Referência inicial | Meta proposta | Fonte e momento |
|---|---|---|---|---|
| O gestor dispõe de um TAP e plano aprovados em um só lugar | Campos aplicáveis preenchidos ÷ campos aplicáveis aprovados | Ainda não medida | 100% dos campos obrigatórios aplicáveis antes da aprovação do plano | Plano aprovado, na passagem para execução |
| Dados dos projetos ficam protegidos conforme o acesso | Cenários sem vínculo que recebem dados do projeto | MVP demonstrativo usa dados locais | 0 leituras indevidas em todos os cenários de autorização testados | Evidências de autorização a cada versão |
| O rascunho é recuperável sem duplicar registros | Casos de reabertura com mesmo registro e tentativas repetidas sem duplicata | Ainda não medidos | Reabertura do projeto criado após nova sessão e 0 duplicatas após repetição da solicitação | Validação da abertura |
| Decisões ficam rastreáveis | Decisões do piloto com autor, data, justificativa e ação registrada ÷ decisões registradas | Ainda não medida | 100% das decisões do piloto | Registro do projeto, a cada revisão |
| A gestão entende o custo de manter o método | Tempo de preparação por revisão e campos usados em decisões | Ainda não medidos | Medir nas duas revisões iniciais e definir eventual meta com o patrocinador | Registros das duas revisões semanais |

Indicadores de saúde do projeto, progresso das tarefas e benefícios de negócio medem aspectos diferentes. O cumprimento das tarefas do Bitrix24 informa a execução. O indicador de benefício mede o resultado pretendido. As metas do negócio serão definidas com o gestor e o patrocinador quando houver processo e referência de medição.

## 4. Produto e entregas

| Código | Entrega | Critério de aceite |
|---|---|---|
| E01 | Requisitos do MVP e arquitetura confirmados | Fluxo, papéis, dados, integração, infraestrutura e fronteira de acesso documentados e aprovados pelos responsáveis |
| E02 | Abertura persistente do projeto | Usuário autorizado cria e reabre o mesmo registro após nova sessão. Repetir a solicitação não cria duplicata |
| E03 | Governança do projeto a partir do TAP | O gestor preenche campos aplicáveis, registra entregas, riscos, custos e indicadores e submete o plano para aprovação ou revisão |
| E04 | Histórico e linha de base | A aprovação identifica versão, autor e data. Uma alteração registra a justificativa e mantém a versão aprovada consultável |
| E05 | Consulta autorizada de tarefas do Bitrix24 | O painel consulta tarefas dentro do acesso efetivo do usuário. O incremento permanece somente leitura |
| E06 | Validação do piloto | Um projeto novo é conduzido no painel por duas revisões semanais. Uso, esforço, lacunas e decisão de próximo incremento ficam registrados |

## 5. Requisitos e escopo

### Incluído no MVP

- Aplicativo acessado pelo painel do Bitrix24 com identidade individual do usuário.
- Cadastro e persistência compartilhada de projetos VEXNET.
- Perfis e autorização no servidor, aplicados a cada projeto.
- Dados de TAP e planejamento, incluindo escopo, entregáveis, marcos, orçamento, riscos, indicadores, decisões e versões aprovadas.
- Relação de tarefas do Bitrix24 exibida de acordo com as permissões do colaborador.
- Interface responsiva alinhada à identidade visual VEXNET e à linguagem do VexPulse Projects.
- Registros suficientes para identificar autoria, horário, decisão e alteração dos dados de governança.

### Fora deste piloto

- Gestão completa de programas e portfólios corporativos.
- Substituição do Bitrix24 para criação e execução de tarefas.
- Gravação, alteração ou criação automática de tarefas e grupos do Bitrix24.
- Integração de escrita com orçamento, estrutura organizacional, CRM ou financeiro.
- Previsões automáticas, ROI corporativo ou consolidação de indicadores sem dados validados.
- Contratação de servidor VibeCode. A decisão registrada é usar infraestrutura própria da VEXNET, após a equipe confirmar capacidade e modo de hospedagem.

Um novo projeto de negócio será escolhido para o piloto quando a abertura estiver disponível no painel. O grupo 316 permanece evidência técnica, não é o projeto piloto escolhido.

## 6. Stakeholders

| Papel | Interesse ou decisão | Designação |
|---|---|---|
| Patrocinador | Aprovar o TAP, priorizar recursos, aprovar ou devolver o plano e avaliar os resultados | A definir |
| Gerente do Projeto | Conduzir escopo, riscos, marcos, decisões e revisões do piloto | A definir |
| Product Owner ou representante do negócio | Ordenar necessidades do VexProjects e validar entregas | A definir |
| PMO VEXNET | Validar aplicação da metodologia, documentação e aprendizagem do piloto | A confirmar |
| Equipe técnica | Implementar e manter a solução, integração e autorização | A definir |
| Infraestrutura e segurança | Validar ambiente, disponibilidade, proteção, backup e recuperação | A definir |
| Gestores e colaboradores usuários | Validar clareza do TAP, leitura do projeto e utilidade nas revisões | Representantes a indicar |

## 7. Equipe do projeto

Não há nomes nem dedicação confirmados para a equipe de desenvolvimento. O patrocinador deverá designar um gerente do projeto e confirmar a disponibilidade dos papéis técnicos antes de aprovar datas e custo.

Os papéis funcionais propostos são Product Owner, desenvolvimento, experiência visual, infraestrutura, segurança e PMO. Uma pessoa poderá assumir mais de um papel se sua disponibilidade e autoridade forem compatíveis. O Scrum Master ou facilitador será indicado pela equipe quando sua composição estiver confirmada.

## 8. Premissas

- O Bitrix24 continuará sendo a fonte de identidade dos colaboradores e tarefas.
- O VexProjects será a fonte dos dados de TAP, planejamento, orçamento, riscos, indicadores, aprovações e versões.
- A abertura definitiva será testada com um projeto novo criado dentro do VexProjects, quando a funcionalidade estiver disponível.
- A VEXNET fornecerá infraestrutura própria para a aplicação e autorizará o acesso necessário. O host, runtime, banco de dados, capacidade e rotina de backup ainda precisam ser confirmados.
- O portal usa atualmente o aplicativo local Bitrix24 de id 300. Confirmar a configuração de abertura e o contexto seguro da identidade antes da integração operacional.
- A API de tarefas respeitará o usuário e as permissões efetivas do Bitrix24. A prova técnica observada não garante o comportamento de todos os tipos de projeto.
- A equipe e o patrocinador participarão das duas revisões semanais do piloto.

Premissas de infraestrutura e disponibilidade serão verificadas antes de comprometer uma linha do tempo.

## 9. Restrições

- Não será contratado um servidor do VibeCode para hospedar a aplicação.
- A entrada do MVP permanece dentro do Bitrix24. A aplicação e os dados de governança pertencem ao serviço VexProjects hospedado pela VEXNET.
- A integração de tarefas está planejada como consulta somente leitura, com identidade e autorização aplicadas no servidor.
- O desenvolvimento deve respeitar a [política de segurança](../SECURITY.md), a [identidade visual](../design/README.md), o Git e o processo versionado de mudanças.
- O código do VexProjects compartilha o repositório VexPulse Projects. A publicação precisa usar uma revisão identificada e preservar arquivos, serviços e dados das outras aplicações.
- O padrão institucional de nomenclatura exige setor e abreviação. O código do projeto será completado quando a área responsável confirmar esses dados.
- A disponibilidade do servidor e o investimento de horas da equipe ainda não foram quantificados.

## 10. Riscos

Avaliação qualitativa preliminar. Probabilidade, impacto e responsáveis devem ser confirmados no planejamento aprovado.

| ID | Risco | Probabilidade | Impacto | Resposta | Responsável proposto |
|---|---|---|---|---|---|
| R01 | Regra de acesso incorreta expõe dados de outro projeto | Média | Alto | Validar autorização no servidor em operações de leitura e escrita. Testar membro, gestor e usuário sem vínculo | Segurança e responsável técnico |
| R02 | Infraestrutura própria sem capacidade, banco ou recuperação adequada | Média | Alto | Confirmar arquitetura, capacidade, backup e restauração antes de publicar a primeira versão persistente | Infraestrutura |
| R03 | Permissões ou limites da API do Bitrix24 restringem a integração esperada | Média | Alto | Confirmar escopos e consultas necessárias. Manter estado da integração e leitura de tarefas explicitamente separados | Responsável técnico |
| R04 | Escopo crescer para substituir todas as funções de gestão antes de validar o MVP | Alta | Alto | Restringir a primeira aprovação a abertura, plano, acesso e consulta de tarefas. Levar funções adicionais para priorização após o piloto | Product Owner e patrocinador |
| R05 | Ausência de equipe ou disponibilidade torna inviáveis as datas estimadas | Alta | Alto | Nomear gerente, Product Owner e equipe. Só então estimar capacidade e fixar datas | Patrocinador |
| R06 | Campos de planejamento exigirem esforço que reduza adesão | Média | Médio | Observar o preenchimento e revisar o valor de cada campo nas duas revisões semanais | Gerente do projeto e PMO |
| R07 | Dados do piloto serem tratados como resultado representativo de todos os projetos Bitrix24 | Média | Médio | Registrar tipo do projeto, papel e conta de teste. Ampliar cenários antes de generalizar regras | Responsável técnico |

## 11. Fases, marcos e estrutura de trabalho

A recomendação é uma gestão híbrida. A autorização pelo TAP e a aprovação da linha de base seguem os pontos de decisão da governança VEXNET. A construção do software será organizada em incrementos. Os Padrões VEXNET recomendam Scrum para projetos de software. A aplicação de Scrum depende de a equipe e sua disponibilidade serem confirmadas. A decisão final da metodologia cabe ao patrocinador.

As etapas e tarefas seguem a estrutura hierárquica e a numeração definidas nos Padrões de Projetos VEXNET. Os nomes de pessoas e prazos serão registrados quando a equipe aprovar o plano.

| Etapa e tarefa | Atividade | Responsável proposto | Dependência | Critério de conclusão |
|---|---|---|---|---|
| Etapa 01 — Planejamento e autorização |  |  |  |  |
| 01.01 | Designar patrocinador, gerente e Product Owner | Patrocinador | Nenhuma | Nomes e poderes de decisão registrados |
| 01.01.01 | Confirmar nome institucional e área responsável | Gerente e área | 01.01 | Identificação conforme padrão VEXNET |
| 01.01.02 | Validar objetivo, escopo MVP e exclusões | Patrocinador e Product Owner | 01.01 | Escopo aprovado e entendimento do que não entra no piloto |
| 01.01.03 | Estimar esforço, capacidade, custos e limite disponível | Gerente, equipe e infraestrutura | 01.01 | Estimativa e limites disponíveis para decisão |
| 01.02 | Confirmar cronograma, metodologia e critérios de sucesso | Patrocinador e gerente | 01.01 | Datas, método e metas confirmados |
| 01.03 | Aprovar TAP e linha de base inicial | Patrocinador | 01.01, 01.02 | Decisão registrada com versão, autor e data |
| Etapa 02 — Descoberta técnica e experiência |  |  |  |  |
| 02.01 | Mapear jornadas, papéis e matriz de acesso | Product Owner, equipe e segurança | 01.03 | Fluxos de gestor, membro e usuário sem vínculo descritos |
| 02.02 | Confirmar arquitetura, armazenamento, hospedagem e recuperação | Responsável técnico e infraestrutura | 01.03 | Ambiente próprio validado, backup e recuperação definidos |
| 02.03 | Definir modelo de dados, histórico, decisões e integração | Responsável técnico | 02.01, 02.02 | Esquema e regras de vínculo documentados |
| 02.04 | Elaborar experiência visual e avaliar ameaças | Design, responsável técnico e segurança | 02.01, 02.03 | Fluxo revisto com identidade VEXNET e controles aprovados |
| Etapa 03 — Abertura persistente |  |  |  |  |
| 03.01 | Validar identidade de usuário a partir do contexto do Bitrix24 | Responsável técnico | 02.02, 02.03 | Identidade e portal validados no servidor |
| 03.02 | Implementar cadastro, gravação e reabertura do projeto | Equipe técnica | 03.01 | Registro permanece disponível após outra sessão |
| 03.03 | Implementar autorização, auditoria e proteção a repetição | Equipe técnica e segurança | 03.02 | Cenários autorizados e negados atendem os critérios da seção 3. Tentativa repetida não duplica |
| 03.04 | Validar a abertura com gestor, membro e conta sem vínculo | Product Owner e usuários | 03.03 | Resultados registrados para cada papel |
| Etapa 04 — Planejamento no VexProjects |  |  |  |  |
| 04.01 | Implementar campos do TAP e ficha de plano | Equipe técnica e Product Owner | 03.04 | Blocos aplicáveis do TAP podem ser preenchidos e salvos |
| 04.02 | Implementar revisão, decisão e histórico da linha de base | Equipe técnica | 04.01 | Aprovar ou devolver plano registra decisão e mantém versões anteriores consultáveis |
| 04.03 | Validar o fluxo de planejamento com o patrocinador e o gestor | Product Owner e PMO | 04.02 | A equipe completa o plano e confirma que tem informação suficiente para decidir |
| Etapa 05 — Consulta de tarefas Bitrix24 |  |  |  |  |
| 05.01 | Definir a relação entre o projeto VexProjects e o projeto operacional Bitrix24 e sua configuração conforme os Padrões VEXNET | Product Owner e responsável técnico | 04.03 | Identificador e regra de vínculo aprovados |
| 05.02 | Exibir tarefas autorizadas em modo somente leitura | Equipe técnica | 05.01 | Cada conta só recebe tarefas às quais tem acesso |
| 05.03 | Validar leitura, falta de acesso, falha de serviço e repetição | Equipe técnica e usuários | 05.02 | Resultado e estado de integração são claros, sem escrita de tarefas |
| Etapa 06 — Piloto e revisão |  |  |  |  |
| 06.01 | Criar um projeto novo pelo painel e iniciar o uso | Gerente e Product Owner | 04.03 | Projeto do piloto aberto no VexProjects |
| 06.02 | Conduzir duas revisões semanais e registrar decisões | Gerente e equipe | 06.01 | Dados de progresso, riscos, ações e esforço de atualização disponíveis |
| 06.03 | Medir resultados, registrar lições e priorizar próximo incremento | Patrocinador, PMO e Product Owner | 06.02 | Decisão documentada sobre continuidade e escopo seguinte |

O projeto usado para validar tarefas no Bitrix24 permanece evidência técnica. O piloto previsto na tarefa 06.01 será um projeto novo criado no VexProjects.
## 12. Linha do tempo

A data de início, a data final e a duração das fases dependem da nomeação do gerente, da equipe e da validação do ambiente. A sequência proposta é:

| Marco | Condição de entrada | Condição de saída | Data |
|---|---|---|---|
| M0 — TAP aprovado | Responsáveis designados e recursos analisados | Patrocinador aprova escopo, abordagem, capacidade e metas | A definir |
| M1 — Arquitetura validada | M0 concluído | Acesso, persistência, hospedagem e modelo de dados documentados | A definir |
| M2 — Abertura funcional | M1 concluído | Criar, persistir, recuperar, autorizar e auditar em cenário de validação | A definir |
| M3 — Plano aprovado no VexProjects | M2 concluído | Campos e decisão de baseline registrados e consultáveis | A definir |
| M4 — Tarefas vinculadas | M3 concluído e acesso Bitrix24 autorizado | Consulta somente leitura validada por papel | A definir |
| M5 — Piloto revisado | Projeto novo e gestor ativo | Duas revisões realizadas. Metas medidas e lições registradas | A definir |

O sequenciamento e as datas serão revisados junto à equipe antes de aprovar a execução. Não há estimativa de duração confirmada.

## 13. Custos

Não existe orçamento financeiro aprovado para esta iniciativa.

O custo deverá considerar o esforço das pessoas de produto, desenvolvimento, UX, segurança, infraestrutura e PMO, além de hospedagem, banco de dados, certificados, backup, monitoramento, operação e eventuais limites de API. A equipe deverá estimar esforço e capacidade. Infraestrutura precisa confirmar o custo incremental do ambiente próprio.

Não há contratação de hospedagem VibeCode planejada, conforme decisão do usuário. O custo total e eventual limite financeiro permanecem pendentes. O patrocinador deverá autorizar a verba ou registrar formalmente a utilização e o limite da capacidade interna antes da linha de base.

## Decisões necessárias para aprovar a linha de base

| Decisão | Responsável pela confirmação | Situação |
|---|---|---|
| Patrocinador e autoridade de aprovação | Diretoria ou liderança designada | Pendente |
| Gerente do projeto e Product Owner | Patrocinador | Pendentes |
| Área responsável, código do setor e abreviação institucional | Gerente e área responsável | Pendentes |
| Data de início, horizonte e capacidade semanal da equipe | Gerente e responsáveis técnicos | Pendentes |
| Limite de custo ou capacidade interna autorizada | Patrocinador e infraestrutura | Pendente |
| Host, runtime, banco de dados, backup e plano de recuperação | Infraestrutura e segurança | Pendentes |
| Confirmação da abordagem híbrida e cadência de incrementos | Patrocinador, gerente e equipe | Pendente |
| Critérios e fontes de medição dos benefícios de negócio | Patrocinador e gestor usuário | Pendentes |

A aprovação do patrocinador deverá registrar pessoa, data, versão e decisão. Até lá, este documento é um plano de trabalho para validação e não uma autorização de despesa ou compromisso de prazo.

## Referências utilizadas

O rascunho aplica o Playbook de Novo Projeto VEXNET, o Construtor do TAP (PM Canvas), os Padrões de Projetos VEXNET, a Governança de Projetos VEXNET e os documentos do VexProjects. Os materiais internos de políticas e governança estão identificados como em construção. As lacunas de prazo, pessoas, capacidade e orçamento permanecem abertas para decisão do patrocinador.
