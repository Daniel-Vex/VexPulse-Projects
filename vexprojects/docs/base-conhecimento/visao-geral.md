# VexProjects — visão geral e processo de mudanças

O VexProjects é a iniciativa da VEXNET para apoiar a gestão de projetos, programas e portfólios. O Bitrix24 reúne a identidade dos colaboradores e as tarefas de execução. A gestão do projeto começa no VexProjects, com o registro de objetivo, responsável e resultado esperado.

Este resumo operacional complementa o [overview do produto](../overview-do-produto.md) e o [prompt de identidade visual](../../design/prompt-claude-identidade-visual.md), preparados para contextualizar decisões de produto e design.

## Situação na revisão 0.1

A prova técnica de leitura de projetos e tarefas do Bitrix24 foi concluída. O mockup estático da visão geral foi criado no Figma com identidade exclusiva do VexProjects, sem logo, barra, nome ou status visual do Bitrix24. O desenho não comprova integração, persistência nem controle de acesso; a interface funcional continua pendente.

## Identidade visual

O PMO adotou oficialmente o logo “01 · Paralelo exato” e o kit v1.0 de assinaturas e ícones para uso no VexProjects em 4 de dezembro de 2026. O símbolo comunica V e não forma um P; essa solução foi aceita para a versão atual. O [guia de uso](../../design/identidade/guia-de-uso.png) traz as versões, cores, contrastes, tamanhos e aplicações. A busca de anterioridade ainda não foi feita; a adoção interna não libera registro ou alegação de exclusividade. A identidade já está aplicada ao mockup estático do Figma; o painel funcional continua sem essa atualização.

O [plano de identidade e interface](../../design/plano-de-identidade-e-interface.md) registra o mockup, os critérios de revisão e as próximas etapas. A integração técnica com o Bitrix é tratada nos bastidores e não deve introduzir marca ou controles visuais do Bitrix no painel.

## Fluxo de trabalho

1. Abertura: registre o nome do projeto, o resultado esperado e o gestor. Complete o termo antes de aprovar a abertura.
2. Planejamento: registre os marcos, o critério de aceite, os riscos e o indicador de sucesso.
3. Execução: acompanhe as tarefas, os riscos e as decisões nas revisões do projeto.
4. Encerramento: formalize o aceite e defina como acompanhar o resultado entregue.

## Como mantemos este material atualizado

Em cada mudança, a equipe atualiza a documentação na pasta do VexProjects, registra e envia a revisão no Git, aplica a mesma revisão no servidor e atualiza esta base no Bitrix24. O registro da mudança indica o commit, o ambiente e o artigo atualizado. O primeiro piloto usará esse processo desde a abertura.

## Conteúdo do espelho

A pasta do servidor `/home/vexnet/projetos-processos/VexProjects` espelha a árvore do VexProjects: TAP, metodologia, critérios do piloto, política de segurança, guias, conceitos visuais, assets de referência e o código-fonte da prova estática. O pacote inclui o manual da marca necessário ao briefing de identidade. Esta cópia documental não publica nem inicia um aplicativo.

## MCP local do Codex para Bitrix24

O MCP `bitrix-webhook` está configurado globalmente no perfil do Codex e pode ser usado nos projetos deste usuário. Ele usa o webhook salvo no Windows Credential Manager. A ferramenta `bitrix_rest_call` aceita qualquer método REST permitido pelo Bitrix24 e pela conta proprietária do webhook. Métodos documentados em `/rest/` usam a rota `standard`; métodos documentados em `/rest/api/`, como `note.document.get` e `note.document.update`, usam `routeFamily: "api"`. A chamada genérica pode ler, criar, alterar ou excluir conforme as permissões do Bitrix. O MCP oficial `bitrix-actions` continua separado e inalterado.

O MCP roda localmente no Codex e não é parte do aplicativo VexProjects. A URL do webhook não deve ser copiada para o repositório, o `config.toml`, o navegador ou o aplicativo. A revisão inicial está registrada no Git e nesta Base de Conhecimento.

## Revisão 0.2 do painel e das telas de projeto

No portfólio, cabeçalho e linhas compartilham seis colunas, com 12 px entre as células. A faixa do cabeçalho e os divisores ocupam os 848 px internos do cartão de 850 px. Selos e barras ficam centralizados verticalmente em cada linha.

No protótipo desktop, **Novo projeto** abre o formulário de nome, resultado esperado e gestor. A primeira linha da tabela abre o detalhe de **Evolução do portal do cliente**, com orçamento, prazo, progresso, indicador e riscos. **Cancelar** e **Visão geral** permitem voltar ao portfólio. A navegação é demonstrativa e o salvamento do rascunho segue previsto para a implementação.

[Portfólio](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=20-9) · [Novo projeto](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=38-8) · [Detalhe do projeto](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=38-266)

## Revisão 0.3 — grade do portfólio e temas

A busca, o título e a tabela começam no mesmo eixo. A área de conteúdo tem 1280 px no desenho de desktop. Quatro cartões de 308 px formam a primeira linha de indicadores. Riscos e indicadores de sucesso ocupam dois cartões de 632 × 230 px abaixo da tabela, com 16 px de intervalo.

O botão **Tema escuro** no cabeçalho alterna a aparência da tela atual. **Tema claro** retorna à aparência inicial. O protótipo mantém o tema ao navegar entre portfólio, lista, abertura e detalhe. A preferência entre sessões pertence à implementação futura.

**Ver todos os projetos** abre a lista. A primeira linha abre o detalhe do projeto de demonstração. **Novo projeto** abre o formulário. O fluxo foi desenhado e conferido no Figma para desktop.

[Portfólio claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=20-9) · [Portfólio escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=41-334) · [Lista de projetos](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=41-73)

## Revisão 0.4 — portfólios, programas, tarefas e perfil

O menu lateral abre as sete áreas do protótipo desktop. A partir de Portfólios, selecione **Portfólio estratégico**, abra um dos dois programas e selecione um projeto. A distribuição do orçamento usa os valores aprovados dos projetos vinculados. Orçamentos, Riscos e Indicadores apresentam os dados de demonstração consolidados.

No detalhe de **Evolução do portal do cliente**, abra **Tarefas do projeto** e **Nova tarefa**. O formulário de exemplo apresenta título, responsável, prazo e critério de conclusão. **Criar tarefa** abre o detalhe simulado e **Ver tarefas** exibe a lista com a nova linha. A edição de campos, a persistência e a sincronização são etapas de implementação.

O avatar abre o perfil de demonstração. O botão de lua ou sol alterna o tema na mesma tela e tem área de 44 × 44 px. Na implementação, o controle precisa de nome acessível que indique a ação, como “Ativar tema claro”. Os 19 estados de tela têm versões clara e escura no Figma.

[Portfólios](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=43-163) · [Programas](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=43-580) · [Nova tarefa](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=43-4710) · [Perfil](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=43-5825)

## Revisão 0.5 — cadastro e vínculos

O protótipo ganhou formulários em temas claro e escuro para criar portfólios e programas, associar projetos a programas e cadastrar orçamento, risco e indicador de sucesso. O portfólio recebe objetivo estratégico, patrocinador, responsável e ciclo; o programa recebe seu portfólio pai e benefício esperado. A seleção de projetos demonstra associação múltipla. O orçamento separa aprovado, previsão e realizado. O risco registra probabilidade, impacto, responsável e resposta. O indicador separa unidade, sentido desejado, linha de base, atual e meta, além da frequência e fonte.

As telas mantêm o grid desktop anterior e mostram apenas a interface VexProjects. Ações e dados são protótipos estáticos: não navegam entre frames, não persistem registros e não implementam integração com o Bitrix24. O arquivo de design e as quatro prévias exportadas estão listados em [design/README.md](../../design/README.md).

[Criar portfólio — claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-8) · [Criar portfólio — escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-193) · [Criar programa — claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-379) · [Criar programa — escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-571)

[Vincular projetos — claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-764) · [Orçamento — claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1097) · [Risco — claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1532) · [Indicador — claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-1933)

## Revisão 0.6 — formulários reconstruídos

Os seis fluxos de portfólio, programa, vínculo de projetos, orçamento, risco e indicador foram recompostos em claro e escuro. Os formulários têm altura ajustada aos campos, as ações ficam no rodapé do cartão e o apoio lateral ocupa apenas o espaço necessário. O exemplo de vínculo distingue projetos disponíveis, selecionados e já vinculados e mostra o total aprovado dos selecionados. As telas são mockups estáticos para revisão.

[Portfólio claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-8) · [Vínculo escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=47-930) · [Todas as telas e prévias](../../design/README.md#revisão-06--composição-dos-formulários)

## Revisão 0.7 — visões de GP, participante e PMO

O mesmo projeto demonstrativo tem três visões. O GP gerencia tarefas, equipe, orçamento, riscos e indicadores. O participante trabalha na tarefa atribuída e vê o contexto necessário para executá-la. O PMO acompanha o mesmo projeto a partir do portfólio e do programa, com acesso aos desvios e à solicitação de atualização. As permissões são propostas para homologação.

A aba Scrum mostra backlog, meta e quadro da sprint, com a mesma tarefa que aparece na visão do participante. O piloto anterior confirmou leitura de tarefas do grupo migrado 316. A leitura dos objetos específicos de Scrum e a escrita ainda precisam de homologação. As oito telas são mockups estáticos, em claro e escuro.

GP [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-8) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-196) · Participante com uma tarefa [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-385) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-542) · PMO [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-700) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-881) · Execução Scrum [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-1063) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=58-1254)

## Levantamento do Bitrix24 Cloud para o VexProjects

O estudo de 05/12/2026 cruzou a interface de tarefas, projetos e Scrum com o contrato REST e a descoberta de operações na VEXNET. O catálogo cobre 235 páginas individuais de referência. O inventário do portal tem 221 pares de rota e operação no recorte. Consultas do projeto 316 confirmaram 77 tarefas, um backlog, cinco sprints planejadas, sete épicos e leitura de metadados Scrum em uma tarefa. Não havia sprint ativa no recorte.

A REST clássica filtrou por grupo em duas páginas. A REST 3.0 retornou 100 itens em uma consulta geral, mas recusou o filtro por grupo no ambiente consultado. A escolha de rota é feita por capacidade efetivamente homologada.

A proposta combina execução convencional e Scrum com governança do VexProjects. A paridade operacional inclui projeto, tarefas, equipe, revisão, prazos e acompanhamento. O VexProjects acrescenta TAP, papéis por projeto, estrutura de programas e portfólios, orçamento, riscos, indicadores e histórico de decisões. As escritas e a sincronização bidirecional permanecem para homologação.

O relatório e os anexos ficam em `docs/integracoes/levantamento-bitrix24-tarefas-projetos-scrum.md`, `docs/integracoes/bitrix24-catalogo-rest.csv` e `docs/integracoes/bitrix24-descoberta-portal.csv`.

## Contrato de dados entre VP e Bitrix24

O VP é o ponto principal de gestão. Em projetos integrados, tarefas, prazos e demais campos operacionais classificados como bidirecionais podem ser atualizados nos dois sistemas por pessoas autorizadas. O Bitrix confirma a execução. O VP mantém o TAP, o aceite, o planejamento aprovado, a governança, os riscos, o orçamento, os indicadores e a gestão de programas e portfólios.

Uma tarefa concluída no Bitrix aparece como concluída na execução quando o VP confirma a leitura. Se faltar evidência, medição ou aceite exigido pelo VP, fica uma pendência própria, com causa e responsável. A mesma tarefa pode estar concluída na execução e pendente para aceite.

Mudanças independentes podem ser combinadas. Edições incompatíveis são comparadas com o último valor confirmado, preservam as duas propostas e pedem decisão do responsável autorizado. A fase de homologação precisa provar leitura, escrita, permissões, conflitos, recuperação sem duplicidade e movimentação Scrum.

A proposta e a matriz por campo estão no [contrato de dados](../integracoes/contrato-vp-bitrix24.md).

## Direção de produto do VP

O VexProjects é o painel principal para operar e gerir tarefas, projetos e Scrum. A meta de produto é cobrir todas as capacidades pertinentes desse recorte do Bitrix24, melhorar a experiência de quem executa e gere o trabalho e acrescentar a governança de projetos, programas e portfólios.

O inventário funcional define a referência de cobertura. Cada capacidade entra no planejamento com estado próprio. Um atalho para a interface do Bitrix pode apoiar a transição, mas não conta como operação disponível no VP. A ordem do piloto indica prioridade de entrega. As capacidades que exigem homologação da REST continuam no escopo de produto.

O VP mantém a sincronização nos dois sentidos para os dados operacionais compartilhados que forem homologados. O TAP, as linhas de base, o orçamento, os riscos, as metas, os indicadores e o aceite fazem parte da governança do VP.

## Alternativa de integração para o piloto

Em avaliação. O VP pode ser a única fonte de projetos, tarefas e Scrum e continuar integrado aos usuários, às notificações e ao Drive do Bitrix. Nesse cenário, a equipe cria e conclui o trabalho no VP. Uma notificação no Bitrix abre o item correspondente. Os arquivos do Drive permanecem vinculados ao VP e sujeitos às permissões.

A recomendação para um projeto piloto novo é avaliar esse modo primeiro. A edição bidirecional dos registros operacionais permanece como opção quando um fluxo da equipe precisar da tela nativa ou de uma automação do Bitrix. Essa escolha trata de onde os dados ficam e como circulam. A meta de paridade funcional do VP continua a mesma.

## Revisão 0.8 — jornada do piloto

A VEXNET decidiu iniciar o piloto com projetos, tarefas, Scrum e governança no VP. O Bitrix integra usuários, notificações, calendários e Drive. O GP escolhe a responsável no diretório e agenda a revisão. A participante recebe a atribuição, abre a tarefa no VP e vincula a evidência no Drive. O PMO vê o andamento e acompanha o aceite atribuído à GP.

O Figma representa cinco estados dessa jornada nos temas claro e escuro. As telas são demonstrativas e os serviços ainda precisam de homologação.

GP atribui pelo diretório [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-8) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-195) · GP agenda a revisão [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-383) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-586) · Participante recebe o aviso [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-790) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-922) · Participante vincula a evidência e conclui [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-1055) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-1204) · PMO acompanha o aceite [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-1354) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=60-1541)

## Revisão 0.9 — da evidência ao aceite

O desenho do piloto agora cobre a seleção do arquivo no Drive, a revisão inicial, a solicitação de ajuste, o reenvio de evidência, o aceite pela GP, o acompanhamento pelo PMO e a recuperação de falhas nos serviços. A execução permanece concluída enquanto o aceite é revisado. A nova versão da evidência é registrada no histórico do VP. Ao receber falha no aviso, a GP pode reenviar. Se o calendário estiver sem confirmação, a GP verifica o estado antes de tentar publicar novamente.

São sete estados demonstrativos em claro e escuro. O registro de aceite e as integrações permanecem para homologação.

Participante seleciona evidência no Drive [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-8) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-156) · GP revisa a primeira versão [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-305) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-453) · GP solicita ajuste [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-602) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-746) · Participante reenvia evidência [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-891) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1031) · GP confirma o aceite [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1810) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1918) · PMO vê a entrega aceita [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1172) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1344) · GP recupera falha de aviso ou agenda [claro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1517) e [escuro](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=62-1663)

## Abertura persistente do projeto piloto

O primeiro incremento funcional da abertura foi implementado em `pilot/`. O VP valida a identidade com o aplicativo local server-side do Bitrix24, mantém a sessão no servidor e permite que o PMO crie um único rascunho chamado VexProjects. O GP edita, o participante vinculado consulta e a conta sem vínculo não recebe o projeto. O registro permanece após reabrir o painel e as mudanças de abertura e acesso deixam trilha de auditoria.

O TAP foi atualizado para manter projetos, tarefas, Scrum e governança no VP. Usuários, avisos, calendário e arquivos do Drive fazem parte da integração do piloto. A abertura já foi verificada localmente com identidades simuladas e banco temporário. O login real no portal, a ativação do serviço no domínio de homologação e a criação do registro real ainda precisam de validação.

## Primeiro acesso real pelo app 300 no Docker local

Em 05/12/2026, a instalação Bitrix24 do app 300 foi vinculada à ponte HTTPS de loopback e a conta administradora PMO abriu o VP com autenticação real. O contêiner validou a sessão com `app.info` e `user.current`. Pelo painel, o PMO criou o rascunho persistente do projeto **VexProjects**, cuja identidade inicial é também a do PMO.

O teste usa Docker Desktop e banco SQLite no volume local do serviço. Ainda faltam abrir uma sessão real de GP e de participante, validar a negação de uma quarta conta e configurar acesso remoto com HTTPS para homologação de outros usuários. Não há integração de notificação, calendário ou Drive nessa entrega.

[Guia de execução e vínculo local do app 300](../pilot/README.md)

## Execução inicial no Docker

O piloto persistente tem uma imagem com Node.js 24 e um serviço Compose, com o SQLite em volume próprio. O teste inicial roda no Docker Desktop e publica a porta apenas no computador de teste. A integração real depende de uma URL HTTPS que encaminhe para o serviço, da configuração do aplicativo local no Bitrix24 e da validação com contas reais.
