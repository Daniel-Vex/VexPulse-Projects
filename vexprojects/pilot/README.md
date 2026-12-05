# Abertura persistente do VexProjects

Primeiro incremento funcional do piloto. O painel abre dentro de um aplicativo local server-side do Bitrix24. Um PMO autenticado pode criar o rascunho único **VexProjects**. O VP persiste o resultado esperado, gestor, participantes e ações de auditoria no servidor. O projeto não precisa de um registro operacional correspondente no Bitrix.

| Perfil | Acesso nesta entrega |
|---|---|
| PMO | Cria e reabre o rascunho, edita o resultado esperado, designa o GP e inclui ou remove participantes. O ID é definido por configuração da instalação. |
| GP | Consulta e edita o rascunho do projeto ao qual foi designado. |
| Participante | Consulta quando vinculado ao projeto. |
| Conta sem vínculo | Pode autenticar sua identidade corporativa. Não recebe dados do projeto e não pode criar um rascunho. |

Na criação, o PMO autenticado é o gestor inicial. Para transferir a gestão ou incluir um participante, a outra pessoa abre o painel pelo Bitrix24 uma vez. O PMO informa o ID corporativo exibido para essa pessoa. A busca no diretório e os fluxos de notificação, calendário, Drive e tarefas estão fora deste incremento.

## Execução em homologação

Use Node.js 24 ou superior e um domínio HTTPS do VP diferente do domínio Bitrix. A aplicação usa os módulos nativos de HTTP e SQLite, sem dependências npm de execução. O processo escuta em loopback por padrão. Coloque um proxy HTTPS à frente, em uma instância de homologação, sem registrar corpos de requisição. Mantenha a pasta do banco fora da raiz pública, com acesso restrito ao usuário do serviço e backup. Nesta etapa, use uma instância da aplicação com um arquivo SQLite local. Antes de qualquer escala horizontal, escolher o banco compartilhado e reavaliar migrações e recuperação.

1. Em `pilot/`, copie `.env.example` para `.env` e preencha as variáveis pelo ambiente seguro de homologação. O repositório não recebe os valores da instalação.
2. Use um aplicativo local server-side de homologação do Bitrix com interface. Configure o handler para `https://<origem-vp>/bitrix/launch`. Use o cliente OAuth real `local.…`, o identificador `member_id` e o `APPLICATION_TOKEN` da instalação validada. Use os escopos de identidade necessários a `app.info` e `user.current`, começando por `user_brief`. Confirme a presença de `ACTIVE` e dos demais campos utilizados na resposta de homologação.
3. Confirme o token da instalação por canal administrativo. A aplicação de abertura espera os valores já provisionados e não oferece uma rota pública de cadastro de tokens de instalação. Caso o portal exija um callback de instalação, provisione e valide o aplicativo pelo procedimento administrativo antes de publicar o handler.
4. Rode `npm run check` e `npm start`. Entre pelo menu do Bitrix24. Abrir a URL do VP diretamente não inicia sessão.
5. Com uma conta PMO cadastrada em `VP_PMO_USER_IDS`, selecione **Criar rascunho**. Abra novamente em outra sessão e confira o mesmo projeto. Repita a criação em homologação e confira que o registro não duplicou. Depois atribua GP e participante e verifique o acesso com uma quarta conta sem vínculo.

Ao iniciar sessão, o VP confere domínio, instalação e token da aplicação, chama `app.info` e `user.current` na origem configurada e grava somente a identidade mínima. O token OAuth recebido é usado na requisição de lançamento e não fica no navegador, no banco ou em logs. A sessão do VP tem até 15 minutos, sem renovação automática nesta etapa. O cookie seguro particionado foi escolhido para uso no iframe. A compatibilidade e a sessão precisam ser verificadas nos navegadores da VEXNET e no contexto real do portal. O encerramento de sessão e as mudanças de acesso são processados no servidor.

A auditoria do banco registra o ator, a ação, a versão e a data para criação, alteração de resultado e mudanças de acesso. A versão do rascunho evita substituir uma alteração mais recente. A instalação também fica vinculada ao banco para impedir reutilização acidental em outro portal. Não use cópia de homologação para dados operacionais. Revalidação da conta Bitrix ocorre no próximo lançamento, com janela máxima da sessão local de 15 minutos. Remover a participação do projeto produz efeito na próxima requisição.

[Aplicativo local server-side](https://apidocs.bitrix24.com/local-integrations/serverside-local-app-with-ui.html) · [Verificação de instalação e app.info](https://apidocs.bitrix24.com/settings/app-installation/local-apps/installation-callback.html) · [Identidade atual](https://apidocs.bitrix24.com/api-reference/user/user-current.html)

## Evidência desta revisão

O código passou pela checagem sintática e por uma execução local com banco temporário, portal simulado e quatro perfis. Foram verificados lançamento válido e recusas para token, aplicação, portal e usuário inválidos, criação única, reabertura após reinício, edição pelo GP, consulta do participante, negativa da conta sem vínculo, remoção de acesso, conflito de versão, origem das escritas e expiração. Nenhum usuário corporativo foi usado nessa execução. Os serviços do Bitrix e a criação do primeiro registro real permanecem para homologação.
