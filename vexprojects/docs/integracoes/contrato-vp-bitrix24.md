# Contrato de dados entre o VP e o Bitrix24

Decisão de produto proposta para revisão, em 05/12/2026. Aplica-se a projetos, tarefas e Scrum dentro do escopo integrado. Os campos descritos como bidirecionais são o contrato pretendido. A disponibilidade de escrita e leitura em cada rota permanece sujeita aos critérios de homologação.

## Regra do produto

O VP deve cobrir a gestão completa de tarefas, projetos e Scrum correspondente ao recorte do Bitrix24 e ampliar a governança. As classificações de sincronização abaixo indicam como cada dado circula e o que já pode entrar na primeira entrega. A [direção do produto](../overview-do-produto.md) define a paridade funcional a alcançar.

O **VexProjects (VP)** é o lugar indicado para gerir o projeto. Dentro do escopo integrado, a equipe pode executar ações operacionais no Bitrix24 e essas ações voltam para o VP. A edição de um campo compartilhado no VP é publicada no Bitrix e confirmada por leitura. O Bitrix registra o estado operacional confirmado. O VP guarda sua projeção desse estado, a alteração local em trânsito e os dados de gestão.

O Bitrix permanece fonte de identidade e permissões do próprio portal. O VP decide o acesso aos dados e ações de governança. O vínculo com o Bitrix não transfere permissões para orçamento, riscos, decisões, programas ou portfólios. Os campos exclusivos do VP não são necessários para abrir, ler ou concluir uma tarefa operacional no Bitrix.

| Regra | Edição e sincronização |
|---|---|
| **Nos dois sentidos** | Usuário autorizado pode alterar pelo VP ou pelo Bitrix. Edição no VP vai para o Bitrix. Edição no Bitrix volta para o VP. As regras de conflito se aplicam aos dois lados. |
| **Bitrix → VP** | O VP consulta e pode exibir ao usuário autorizado. Para mudar, usa-se o recurso nativo ou uma ação que será avaliada e homologada à parte. |
| **Só no VP** | O VP grava, controla acesso e mantém o histórico. O conector não exporta o dado para o Bitrix. |
| **No Bitrix, por referência** | Arquivo, chat ou outro recurso permanece onde foi criado. O VP pode apresentar link ou operar sobre a mesma referência, conforme permissão e suporte REST. |
| **Fora da sincronização inicial** | Preferências pessoais e recursos sem paridade confirmada continuam no produto de origem. O VP não deve exibir um botão que prometa uma ação sincronizada ainda indisponível. |

## Projeto e vínculo

| Campo ou relação | Regra | Como funciona |
|---|---|---|
| ID do projeto no VP | Só no VP | Imutável. Usado em termos, riscos, medição, programas e portfólios. |
| Portal e ID do grupo/projeto no Bitrix | Bitrix → VP | Chave externa. Um vínculo ativo por par portal e grupo. Nenhum pareamento automático por nome. |
| Nome do projeto | Nos dois sentidos | Um nome operacional compartilhado. Título histórico continua na versão aprovada do TAP. |
| Descrição operacional | Nos dois sentidos | Texto identificado como descrição compartilhada. O termo e notas privadas ficam no VP. |
| Início operacional | Nos dois sentidos | Data atual de trabalho, conforme o calendário do projeto. |
| Fim operacional | Nos dois sentidos | Previsão atual. Alteração externa fica no histórico e pode gerar desvio frente à linha de base. |
| Etiquetas operacionais | Nos dois sentidos | Sincronizar conjunto de etiquetas do projeto após homologar diferenças de remoção e adição. |
| Proprietário do grupo | Nos dois sentidos, via ação explícita | Mudança autorizada e auditada. Propriedade do grupo não substitui a designação do GP. |
| Moderadores do grupo | Nos dois sentidos, via ação explícita | Mudança por pessoa e papel. Respeita quem pode delegar no Bitrix. |
| Membros operacionais | Nos dois sentidos, via ação explícita | Reflete adição, remoção e papel do integrante. Convite em aberto fica separado de membro ativo. Remoção altera o acesso operacional no VP após confirmação. |
| Convidados e convites em aberto | Bitrix → VP inicialmente | Exibir estado se disponível. Convite ou aceite segue o fluxo do portal até haver homologação. |
| Privacidade, ingresso e ACLs nativas | Bitrix → VP | Aplicadas à leitura operacional. Uma mudança que amplie visibilidade no Bitrix não amplia acesso à governança. |
| Projeto convencional ou Scrum | Bitrix → VP após o vínculo | VP oferece escolha antes de provisionar. Mudança de modalidade em projeto existente passa por ação de conversão, inventário e conferência. Se vier do Bitrix, VP exibe a modalidade observada e abre revisão do vínculo. |
| Grupo ativo ou arquivado | Nos dois sentidos, via comando explícito | Pode arquivar a execução por ação autorizada no VP ou no Bitrix. Arquivamento externo não fecha a governança no VP. |
| Exclusão ou desaparecimento do grupo | Bitrix → VP, com verificação | Se exclusão for confirmada, vínculo fica indisponível e histórico permanece conforme política. Erro de permissão ou ausência numa busca isolada não prova exclusão. Excluir um rascunho no VP nunca exclui o grupo no Bitrix. |
| Foto, configuração de chat, calendário, Feed, Drive e apps | No Bitrix, por referência | A governança do VP continua acessível no seu espaço. Recursos nativos abrem no contexto autorizado. |
| Cargo, departamento, conta ativa e perfil de usuário | Bitrix → VP | Identidade mínima. Usuário desligado ou acesso operacional revogado exige reavaliação de ações pendentes. |
| Gestor do projeto (GP) | Só no VP | Ao provisionar pode ser proposto como proprietário operacional. Após o vínculo, trocar GP ou proprietário exige ações distintas, com opção explícita de aplicar ambas. |
| Acesso transversal do PMO, patrocinador e stakeholders de governança | Só no VP | Por política e escopo. O papel de moderador no Bitrix não basta para conceder acesso financeiro ou de decisão. |
| Abertura, TAP, justificativa, escopo e exclusões | Só no VP | Registros versionados. A descrição operacional pode ser preparada separadamente para publicação. |
| Fase, estado gerencial, marcos, EAP e critérios de aceite | Só no VP | Marcos podem referenciar tarefas. Concluir tarefa ou arquivar grupo é uma evidência operacional para a governança. |
| Linha de base do cronograma e mudanças aprovadas | Só no VP | Guarda datas aprovadas e histórico. Divergência operacional não altera o plano aprovado. |
| Programa, portfólio e vínculos estratégicos | Só no VP | Inclusão e mudança registradas com autor. Grupos do Bitrix não são usados como hierarquia do portfólio. |
| Orçamento aprovado, revisões, comprometido, realizado e previsão | Só no VP | Aprovado, realizado e previsto têm papéis próprios. Histórico financeiro segue autorização do VP. |
| Risco, probabilidade, impacto, resposta, dono e revisão | Só no VP | Pode vincular tarefa de mitigação, sem copiar detalhes restritos para sua descrição. |
| Meta, indicador, linha de base, fonte, frequência, medição e dono | Só no VP | Pode vincular uma tarefa de medição. Concluir a tarefa não cria nem aprova um valor. |
| Impedimentos de gestão, decisões, benefícios, capacidade e encerramento | Só no VP | Preservar responsáveis, datas, evidências, aprovações e histórico. |

No piloto, habilitar a sincronização para projetos autorizados. Um projeto novo criado no VP nasce em rascunho. Na ação **Iniciar execução**, o GP vincula um projeto existente ou provisiona um grupo Bitrix. Projeto novo criado no Bitrix dentro do escopo habilitado entra no VP como **Projeto importado**, com **Abertura pendente**. A importação não cria GP, TAP ou orçamento por hipótese. Enquanto não houver designação de GP, o PMO recebe a triagem. Projetos fora do escopo não são importados automaticamente. [Campos e atualização de projeto no Bitrix](https://apidocs.bitrix24.com/api-reference/sonet-group/sonet-group-update.html) · [Participantes do grupo](https://apidocs.bitrix24.com/api-reference/sonet-group/members/index.html)

## Tarefas

| Campo ou relação | Regra | Como funciona |
|---|---|---|
| ID local, portal e ID Bitrix | Local e Bitrix → VP | Identidades imutáveis e vínculo único. Criar apenas uma tarefa operacional por intenção. |
| Título | Nos dois sentidos | Tratar alteração concorrente do mesmo título como conflito. |
| Descrição operacional | Nos dois sentidos | Comparar texto normalizado sem apagar formatação significativa. Não concatenar alterações concorrentes. |
| Projeto operacional da tarefa | Nos dois sentidos, via comando explícito | Validar destino, direitos, hierarquia e relação Scrum. Ao mover para fora do escopo, pausar o vínculo operacional e preservar as referências de gestão. Não copiar a tarefa. |
| Criador | Bitrix → VP após a criação | Antes da criação o VP registra o solicitante. Depois, o criador confirmado é lido do Bitrix. O histórico conserva a origem real e a identidade executora do conector, se distinta. |
| Responsável | Nos dois sentidos | Mudança por usuário com permissão. Se houver divergência e uma das contas tiver sido desativada ou removida, impedir atribuição inválida. |
| Participantes | Nos dois sentidos | Aplicar adição e remoção por pessoa. Mudanças opostas sobre a mesma pessoa entram em revisão. |
| Observadores | Nos dois sentidos | Regra por pessoa equivalente à de participantes. Observador nativo não vira aprovador ou membro do VP automaticamente. |
| Início planejado | Nos dois sentidos | Proposto no VP ou informado no Bitrix. Integra o conjunto de datas quando uma mudança afeta a validade do intervalo. |
| Fim planejado | Nos dois sentidos | Distinto do prazo final. Validar coerência com início, duração e efeitos de calendário. |
| Prazo final | Nos dois sentidos | Preservar data, hora e fuso. Mudança aprovada na linha de base é decisão separada do prazo atual. |
| Duração planejada | Nos dois sentidos se gravável | Se calculada pelo Bitrix a partir de datas, refletir o valor confirmado. O adaptador não escreve um valor derivado em concorrência com seu campo de origem. |
| Prioridade e etiquetas operacionais | Nos dois sentidos | Prioridade é escalar. Etiquetas usam diferenças por item. Risco de gestão é registro separado. |
| Estado operacional | Nos dois sentidos, via transições | Iniciar, pausar, adiar, enviar à revisão, aprovar, concluir ou reabrir conforme condição e autorização. O VP reflete o estado devolvido. Uma conclusão que volta em revisão ainda aparece em revisão operacional. |
| Quem concluiu, iniciou ou alterou e quando | Bitrix → VP | Datas e autor confirmados por leitura ou histórico onde disponível. Trilha local registra a intenção sem inventar autoria externa. |
| Tarefa pai | Nos dois sentidos, via relação | Validar que a tarefa pai existe, o novo vínculo é permitido e a hierarquia não tem ciclo. |
| Dependências Gantt | Nos dois sentidos após homologação | Preservar IDs e tipo da relação. Validar ciclo, permissões e alterações nas pontas. A linha de base segue versionada no VP. |
| Etapa do Kanban de projeto | Nos dois sentidos após homologação | Operação de quadro. Estado da tarefa permanece distinto. Ler o efeito de automações antes de iniciar outra operação. |
| Checklist operacional e marcação dos itens | Nos dois sentidos após homologação | Usar IDs das listas e itens. Atualizar texto, ordem e marcação separadamente. Critérios de aceite do VP são próprios. |
| Regra nativa de revisão, resultado obrigatório ou edição do prazo | Bitrix → VP inicialmente | Observar a configuração e aplicar transições nativas. Liberar edição pelo VP só para campos graváveis testados. |
| Estimativa de esforço | Nos dois sentidos após homologação | Tempo planejado é diferente de duração de calendário e de pontos Scrum. |
| Tempo efetivo e apontamentos | Bitrix → VP inicialmente | Ler lançamentos/total. Se o VP permitir apontar, escrever no mesmo registro operacional com autorização, identificador próprio e deduplicação. |
| Resultado operacional | Nos dois sentidos após homologação | Exibir e registrar resultado no Bitrix quando essa ação for habilitada. Evidência de aceite do VP pode referenciar esse resultado. |
| Comentário ou mensagem | No Bitrix, por referência | Pode ler e enviar ao mesmo histórico quando API e permissão permitirem. Chat e comentários legados têm contratos distintos. Sem edição cruzada automática de mensagens. |
| Arquivos operacionais | No Bitrix, por referência | Vincular ou anexar pela API do Bitrix quando houver permissão. Não deduplicar por nome ou enviar documentos restritos do VP por padrão. |
| Arquivos de evidência reservados e notas privadas | Só no VP | Podem sustentar o aceite conforme o papel permitido. |
| Critério de aceite do VP, aprovação e pendência | Só no VP | Associados a tarefa ou entrega. Pendência tem causa, responsável e prazo quando aplicável. |
| Tarefas ligadas a marco, risco, decisão, orçamento ou indicador | Só no VP | A tarefa operacional pode ser sincronizada. O conector não exporta conteúdo ou vínculo de governança por padrão. |
| Campos personalizados | Mapeamento explícito | Mapeamento por campo, tipo, visibilidade e direção. Campo sem registro no contrato não é replicado por semelhança de nome. |
| Templates, recorrência, Flows e preferências pessoais | Fora da sincronização inicial | Uma tarefa criada por automação ou template no escopo entra no VP. O agendamento e as preferências continuam no sistema de origem. |
| Exclusão e restauração | Bitrix → VP, com verificação | Exclusão confirmada deixa a tarefa como removida na execução e preserva histórico e relações de governança. Restaurar pelo mesmo ID reativa o vínculo. Novo ID exige novo vínculo ou ação explícita. Excluir no VP não apaga automaticamente a tarefa Bitrix. |

Tarefa nova criada no Bitrix em projeto vinculado aparece no VP sem exigir preenchimento de metadado interno. O VP abre pendência somente quando há regra de governança aplicável. Em rascunho sem vínculo, nova tarefa fica no VP até a ação de iniciar a execução. [Campos clássicos da tarefa](https://apidocs.bitrix24.com/api-reference/tasks/fields.html) · [Estados](https://apidocs.bitrix24.com/api-reference/tasks/status/index.html) · [Resultados](https://apidocs.bitrix24.com/api-reference/tasks/result/index.html)

## Scrum

| Campo ou relação | Regra | Como funciona |
|---|---|---|
| ID do grupo Scrum | Bitrix → VP | Compartilha o vínculo do projeto operacional. |
| Product Owner | Nos dois sentidos após homologação do papel | Usa a atribuição operacional confirmada. O GP do VP tem designação própria. |
| Scrum Master | Nos dois sentidos após homologação do papel | Papel operacional e, para grupo existente, parte de uma mudança controlada de modalidade quando aplicável. |
| Equipe Scrum | Nos dois sentidos após homologação do papel | Mudança de associação explícita e por pessoa. |
| Stakeholders Scrum | Nos dois sentidos após homologação do papel | Espelhar papel nativo sem dar acesso transversal ou à governança do VP. |
| ID do backlog | Bitrix → VP | Referência ao backlog operacional. O VP não cria um segundo backlog para o mesmo projeto. |
| Item no backlog ou na sprint | Nos dois sentidos via ação de mover | A tarefa deve pertencer ao grupo. A associação e a colocação no quadro têm confirmação própria. |
| Ordem do backlog | Nos dois sentidos após homologação | Resolver por movimento de item relativo a outros IDs. Alterações incompatíveis pedem revisão, sem sobrescrever a lista inteira. |
| Story points | Nos dois sentidos após homologação | Pontos são estimativa da equipe. Alterações concorrentes pedem revisão e não afetam o orçamento. |
| Épico do item | Nos dois sentidos após homologação | Confirmar que o épico pertence ao grupo. |
| ID do épico | Bitrix → VP | Identidade externa. |
| Nome, descrição e cor do épico | Nos dois sentidos após homologação | Excluir épico nativo exige decisão explícita. Preservar referências históricas no VP. |
| ID da sprint | Bitrix → VP | Identidade externa. |
| Nome da sprint | Nos dois sentidos após homologação | Sem efeito sobre o nome do projeto. |
| Início e término da sprint | Nos dois sentidos após homologação | Alterar como janela coerente. Datas aprovadas de marcos ficam próprias do VP. |
| Meta da sprint | Bitrix → VP inicialmente | Exibir a meta nativa. Liberar edição pelo VP após confirmar contrato de escrita específico no portal. |
| Estado da sprint | Nos dois sentidos via comando, após homologação | Planejar, iniciar ou encerrar por ação autorizada. Reconferir estado, itens, contêiner e destino dos pendentes. Encerrar a sprint pode devolver itens ao backlog. |
| Estágios do quadro da sprint | Nos dois sentidos após homologação | Nome, cor e ordem de colunas, quando graváveis. Alterar ou remover coluna com tarefas exige comando explícito e conferência do destino. |
| Etapa e posição da tarefa no quadro Scrum | Nos dois sentidos após homologação | Relação de sprint e estágio não substitui o estado operacional da tarefa. Se a operação só gravar uma relação, retomar apenas o passo faltante. |
| Definition of Done ou checklist nativo | Bitrix → VP inicialmente | Reutilizar checklist operacional quando mapeado. Aceite e evidência de governança do VP são independentes. |
| Velocidade, burndown e progresso da sprint | VP calcula ou exibe referência ao Bitrix | Exibir origem, unidade e data do cálculo. Não enviar a métrica calculada de volta como estado de tarefa. |
| Rituais, atas e arquivos | No Bitrix, por referência, ou só no VP | Reunião, chat e Drive podem ficar no Bitrix. Decisão de projeto e evidência de aceite permanecem no VP. |

No grupo 316 foi confirmada leitura de backlog, cinco sprints planejadas, sete épicos e metadados de uma tarefa. Escritas e quadro com sprint ativa precisam de homologação. [Levantamento anterior](levantamento-bitrix24-tarefas-projetos-scrum.md) · [Atualização de tarefa Scrum](https://apidocs.bitrix24.com/api-reference/sonet-group/scrum/task/tasks-api-scrum-task-update.html) · [Encerramento de sprint](https://apidocs.bitrix24.com/api-reference/sonet-group/scrum/sprint/tasks-api-scrum-sprint-complete.html)

## Três estados que a pessoa vê

| Dimensão | Exemplos | Quem muda |
|---|---|---|
| **Execução** | A fazer, em andamento, em revisão operacional, concluída, removida | Ação operacional em qualquer lado. Resultado confirmado pela leitura do Bitrix. |
| **Aceite no VP** | Sem exigência adicional, pendência de evidência, aguardando aceite, aceito, reavaliação necessária | Critérios de governança e pessoa autorizada no VP. |
| **Sincronização** | Sincronizado, enviando, confirmação pendente, erro, conflito, vínculo indisponível | Integração. Usuário autorizado pode revisar ou resolver com ação explícita. |

Quando a pessoa conclui diretamente no Bitrix, **Execução = Concluída** no VP assim que a leitura confirmar. Se a regra exigir evidência, medição ou aceite que ainda falta, a mesma tarefa mostra **Concluída · Pendência no VP**. A pendência é única por requisito, tarefa e ciclo de conclusão. Tem motivo, responsável e prazo quando definido. O GP vê a pendência no projeto. O PMO acompanha no consolidado conforme permissão. A tarefa conta como concluída na execução, e a entrega ainda não entra no total aceito. Não há reabertura automática no Bitrix.

Pelo VP, a pessoa pode **Concluir execução** e tratar o aceite em seguida. A ação **Aceitar entrega** exige que as condições do VP sejam satisfeitas. Se o Bitrix pedir revisão antes de concluir, o VP mostra **Em revisão** até a aceitação operacional confirmada. Se a tarefa for reaberta, preservar o histórico e reavaliar as pendências daquele ciclo. Se já havia aceite formal, sinalizar **Reavaliação necessária** para quem tem autoridade, sem invalidar ou conceder aceite silenciosamente. Se não houver regra adicional, uma conclusão operacional não abre pendência.

## Sincronização em cada direção

**VP → Bitrix.** O VP valida identidade, ação e escopo do projeto. Salva a intenção com ID único, autor, campos alterados, valor de referência e estado de envio. O envio passa por uma fila durável. A integração relê o Bitrix, guarda diferenças e, quando puder enviar, escreve apenas os campos alterados ou executa o comando nativo. Em seguida relê os campos afetados, atualiza a referência e mostra o resultado. Se o prazo proposto estiver em fila, a tela diferencia **prazo confirmado** e **alteração pendente**. Mudanças exclusivas do VP podem continuar enquanto um campo operacional aguarda solução.

**Bitrix → VP.** Evento de tarefa/grupo sinaliza que o objeto deve ser relido. A integração valida a origem, consulta o estado atual e aplica a mesma política de comparação. Eventos duplicados, atrasados ou fora de ordem não substituem a leitura mais recente. Se o evento for eco de uma gravação do VP, confirmar o valor efetivo sem gerar novo envio. Tarefas, grupos e objetos Scrum também são reconciliados periodicamente. A rotina deve cobrir páginas, limites de chamada e excesso de atraso. Campos que a credencial não pode consultar tornam-se indisponíveis e exigem nova leitura autorizada.

**Criação, repetição e resultado parcial.** O VP preserva a mesma chave da operação em toda repetição do mesmo conteúdo. Em REST 3.0, usar `Idempotency-Key` onde suportado. A documentação prevê retenção de 24 horas e alerta contra chamadas simultâneas com a mesma chave. Uma criação clássica cuja resposta se perdeu exige localizar o objeto por uma chave externa confiável, quando homologada. Sem correspondência inequívoca, mostrar **Confirmação pendente** e evitar nova criação até reconciliar. Se a tarefa existe, mas a associação Scrum falhou, guardar o ID e reenviar só a associação. [Eventos REST](https://apidocs.bitrix24.com/api-reference/events/index.html) · [Idempotência REST 3.0](https://apidocs.bitrix24.com/api-reference/rest-v3.html#idempotency)

## Conflitos

A comparação usa três valores por campo ou conjunto relacionado: **último valor confirmado nos dois lados**, **mudança proposta no VP** e **valor atual no Bitrix**. Com tempos, comparar instantes e preservar fuso para exibição. Em listas, comparar por ID. Campo desconhecido, ausente por permissão ou omitido na resposta nunca equivale automaticamente a apagar um dado.

| Situação | Regra |
|---|---|
| Mudou só no Bitrix | Atualizar a projeção no VP e registrar origem. Se atingir uma linha de base, mostrar o desvio. |
| Mudou só no VP | Enviar após reler e autorizar. Confirmar valor efetivo devolvido. |
| Ambos chegaram ao mesmo valor | Confirmar e encerrar a operação duplicada. |
| Alteraram campos diferentes | Combinar se forem independentes. Por exemplo, descrição no VP e prazo no Bitrix. Se fizerem parte do mesmo conjunto, validar a combinação antes de enviar. |
| Alteraram o mesmo campo com valores diferentes | Abrir conflito. Exibir valor confirmado no Bitrix e proposta do VP, com base anterior, autoria quando disponível e horário. Enviar decisão somente após nova leitura e autorização. |
| Duas mudanças em campos dependentes | Tratar como conjunto com invariantes. Exemplos: início/fim/duração, responsável e vínculo exigido, projeto/sprint/etapa, hierarquia e dependências. Se a composição produzir vínculo inválido, abrir conflito. |
| Lista de integrantes, etiquetas, itens ou ordem | Combinar mudanças em itens diferentes quando forem compatíveis. Adicionar e remover a mesma pessoa, mover o mesmo item para lugares distintos ou produzir ordem incoerente gera revisão. |
| Conclusão no Bitrix contra aceite pendente no VP | São dimensões distintas. Registrar conclusão e criar ou atualizar a pendência. Um prazo editado por ambos ainda pode gerar conflito separado. |
| Conclusão em um lado e reabertura concorrente em outro | Reler o estado e o histórico disponível, registrar as duas intenções e suspender a transição concorrente. O responsável autorizado escolhe o próximo estado permitido. |
| Mudança de proprietário, permissão, modalidade ou destinação de tarefa | Aplicar restrição de acesso imediatamente quando observada. Para ampliar acesso, mover tarefa ou converter modalidade, validar com a pessoa autorizada e conferir o efeito antes de aceitar. |
| Item sumiu da consulta, houve falha ou perda de permissão | Marcar leitura indisponível e verificar separadamente. Exclusão confirmada preserva vínculo histórico e bloqueia escritas futuras. |
| Bitrix ajustou automaticamente data, estado, etapa ou outro campo | Reler os campos afetados, registrar o resultado confirmado e mostrar o ajuste. Se houver uma intenção concorrente incompatível, abrir conflito. |
| Bitrix mudou depois da leitura anterior à escrita | Serializar os envios do VP por objeto, fazer leitura antes e depois e observar o histórico disponível. Sem controle de versão condicional homologado, há uma janela de corrida com escrita direta no Bitrix. Detectar quando houver evidência, registrar e encaminhar para revisão. Não prometer prevenção total de sobrescrita nessa janela. |

**Quem resolve.** O GP ou responsável operacional com direito no projeto resolve prazos, responsáveis, descrições e organização da execução. Mudanças de proprietário e segurança exigem a autoridade correspondente. O PMO resolve ou encaminha conflitos de governança quando tem esse papel. A resolução permite aceitar o valor do Bitrix, reaplicar a proposta do VP ou definir um terceiro valor. Cada decisão registra pessoa, hora, valores e justificativa. Uma alteração posterior reabre a comparação se necessário. O VP evita a regra de “última edição vence” para alterações distintas sobre a mesma informação.

## Casos que liberam o desenho e depois a implementação

| Cenário | Resultado esperado |
|---|---|
| Concluir no Bitrix com evidência do VP faltando | Execução aparece como concluída e abre uma única pendência. O aceite permanece aberto. |
| Concluir no Bitrix quando a tarefa exige revisão operacional | VP exibe revisão até receber confirmação da aprovação. |
| Bitrix muda prazo de 10 para 12 e VP de 10 para 15 | VP mostra 12 confirmado e 15 proposto até resolução. Se houver linha de base em 10, ela permanece versionada. |
| Bitrix muda prazo e VP muda descrição | Combina as duas alterações. A atualização da descrição não envia uma cópia do prazo antigo. |
| Grupo criado no Bitrix dentro do escopo | VP importa uma vez e sinaliza abertura pendente. GP e vínculo de governança seguem triagem. |
| Tarefa criada no VP com timeout | Reconciliar antes de repetir criação, preservando um único vínculo. |
| Tarefa criada, mas falha ao colocá-la na sprint | Tarefa permanece vinculada. O VP retoma só a etapa Scrum que falhou. |
| Movimento ou encerramento de sprint no Bitrix | VP relê sprint, backlog e quadro. A proposta de aceite do VP segue independente. |
| Conta só tem uma tarefa ou perde o vínculo | Visão e ação operacional ficam limitadas. Acesso do PMO e dados privados continuam governados pela política do VP. |
| Dois eventos inversos, duplicados ou com atraso | VP consulta o estado confirmado e mantém uma trilha da operação. Não executa a mesma escrita de volta. |

Antes de simular um fluxo no Figma, usar o vocabulário deste contrato para os estados e destacar bloqueios de escrita quando aplicáveis. Antes de liberar a integração, homologar operações do piloto com um projeto convencional e um Scrum ativo, perfis diferentes, falhas de rede, mudanças concorrentes e os escopos reais do portal.
