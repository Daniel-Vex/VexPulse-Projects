---
status: proposed
---

# Fontes de dados e integração com o Bitrix24

A abertura e a governança do projeto precisam de persistência compartilhada, autorização e histórico próprios. A proposta é usar um aplicativo local do tipo Servidor, aberto no Bitrix24 e hospedado pela VEXNET. O VP é a interface principal de gestão e a fonte de termos, planos aprovados, orçamento, riscos e indicadores. O Bitrix24 confirma a identidade e o estado dos registros operacionais integrados. Os campos operacionais habilitados aceitam alterações nos dois sentidos.

O [contrato de dados](../integracoes/contrato-vp-bitrix24.md) define cada campo, a autoridade de edição e os casos de conflito. A conclusão operacional e o aceite no VP são registros distintos. Uma conclusão recebida do Bitrix atualiza a execução e pode deixar uma pendência de governança no VP.

## Primeiro fluxo

1. A pessoa abre o aplicativo no Bitrix24. O servidor valida o contexto de lançamento e a identidade contra o portal autorizado.
2. A aplicação verifica se a pessoa pode criar um projeto e persiste o rascunho com o gestor, o histórico e a versão inicial.
3. Um vínculo opcional registra portal e identificador do projeto operacional. Consultas de tarefas interativas usam o contexto autorizado do usuário.

O app estático fica como prova de viabilidade. A hospedagem e a tecnologia de persistência da versão de piloto serão definidas com a infraestrutura da VEXNET. O rascunho nasce no VP. Ao iniciar a execução, o gestor autorizado pode vincular um grupo existente ou provisionar um grupo no Bitrix. Projetos criados no Bitrix dentro do escopo integrado entram no VP com abertura pendente. O vínculo tem chave única por portal e grupo. Operações de integração precisam de tratamento para indisponibilidade, conflito e repetição.

O VexProjects compartilha o repositório com o VexPulse Projects. Antes de usar o servidor que contém uma cópia do VexPulse, identifique o mecanismo de publicação, confirme recursos e defina um serviço, banco, segredos e backup próprios para o VexProjects.

Referência: [Aplicativo local do tipo Servidor](https://apidocs.bitrix24.com/local-integrations/serverside-local-app-with-ui.html).

## Decisão para o piloto: VP como fonte única da execução

Confirmada em 05/12/2026. A execução e a governança do projeto piloto ficam no VP. O Bitrix é o ponto de acesso e fornece a integração de usuários, notificações, calendários e Drive. A proposta de sincronização operacional bidirecional acima permanece como alternativa para outros projetos. A paridade funcional do VP continua sendo a meta.

| Capacidade | Limite proposto no modo nativo do VP |
|---|---|
| Projetos, tarefas e Scrum | VP guarda e executa o trabalho, incluindo prazos, responsáveis, dependências, estados, quadro, backlog, sprints e histórico. A ação de concluir ocorre no VP. Esse modo não provisiona um projeto ou uma tarefa gêmea no Bitrix. |
| Usuários | Identidade do portal e diretório mínimo vêm do Bitrix. Equipe, papéis e autorização de projeto são do VP. Revalidar acesso quando a conta é desativada ou perde o vínculo. |
| Notificações | O VP calcula quem deve receber atribuições, lembretes, pedidos de aceite ou alertas. Publica no Bitrix uma mensagem com link de retorno ao item e conteúdo mínimo. Envio assíncrono e deduplicação no VP. Falha no aviso não desfaz o registro. |
| Drive | Bitrix guarda o arquivo, e o VP guarda a referência e o vínculo com o item. Abrir e anexar exige permissão do arquivo e do contexto do VP. Usar pasta compartilhada com controles correspondentes; documentos restritos exigem configuração de acesso própria. |
| Calendários | No piloto, agendar pelo VP e publicar a reunião no calendário autorizado do Bitrix. O evento referencia a tarefa do VP. A data da reunião e o prazo da tarefa são independentes. |
| Messenger | Opção posterior para compartilhar links ao contexto do trabalho. |
| Projetos existentes | Podem continuar no Bitrix enquanto em execução. Quando a equipe decidir migrar, projetar importação controlada, reconciliar IDs, estados, histórico e referências e definir a data a partir da qual o VP recebe as alterações. |

O benefício é remover, no modo nativo, a duplicação de registros operacionais, o conflito de edição entre plataformas e a retomada de escritas parciais de tarefa e Scrum. O VP ainda precisa garantir persistência, autorização, backup e tratamento de falhas do Drive, do login e das notificações. Tarefas nativas do VP aparecem em **Minhas tarefas** no VP e podem gerar notificações no Bitrix. Uma tarefa nativa do Bitrix tem ciclo próprio. A conclusão pela lista nativa do Bitrix só é refletida no VP para uma integração operacional habilitada.

Manter a alternativa bidirecional para projetos em que a equipe precise editar ou concluir tarefas pela interface nativa do Bitrix, ou em que uma automação indispensável dependa do registro operacional no Bitrix. A exigência precisa ser demonstrada no fluxo real. Se existir, habilitar por projeto e pela capacidade homologada. Não converter automaticamente um projeto entre os modos.

Para homologar o piloto, entrar via Bitrix com os papéis corretos, receber uma notificação que abre o item do VP, publicar uma reunião no calendário autorizado e anexar e abrir um arquivo do Drive com a autorização esperada. Validar também criação, conclusão e aceite no VP. Essas verificações ainda precisam ser executadas na implementação.

[Identidade do usuário](https://apidocs.bitrix24.com/api-reference/user/user-current.html) · [Notificação no Bitrix24](https://apidocs.bitrix24.com/api-reference/chats/notifications/im-notify-system-add.html) · [Arquivos no Drive](https://apidocs.bitrix24.com/api-reference/disk/folder/disk-folder-upload-file.html)
