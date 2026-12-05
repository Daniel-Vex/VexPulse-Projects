# Abertura persistente do VexProjects

Primeiro incremento funcional do piloto. O painel abre dentro de um aplicativo local server-side do Bitrix24. Um PMO autenticado pode criar o rascunho único **VexProjects**. O VP persiste o resultado esperado, gestor, participantes e ações de auditoria no servidor. O projeto não precisa de um registro operacional correspondente no Bitrix.

| Perfil | Acesso nesta entrega |
|---|---|
| PMO | Cria e reabre o rascunho, edita o resultado esperado, designa o GP e inclui ou remove participantes. O ID é definido por configuração da instalação. |
| GP | Consulta e edita o rascunho do projeto ao qual foi designado. |
| Participante | Consulta quando vinculado ao projeto. |
| Conta sem vínculo | Pode autenticar sua identidade corporativa. Não recebe dados do projeto e não pode criar um rascunho. |

Na criação, o PMO autenticado é o gestor inicial. Para transferir a gestão ou incluir um participante, a outra pessoa abre o painel pelo Bitrix24 uma vez. O PMO informa o ID corporativo exibido para essa pessoa. A busca no diretório e os fluxos de notificação, calendário, Drive e tarefas estão fora deste incremento.

## Primeira execução no Docker Desktop

A imagem inclui Node.js 24 e serve a interface e a API do piloto. O Compose publica a porta 4177 apenas no computador que executa o Docker. O volume nomeado `pilot-data` mantém o SQLite quando o contêiner é recriado.

Dentro de `pilot/`, em PowerShell, execute o teste local com a configuração fictícia incluída no repositório:

```powershell
$env:VP_ENV_FILE = 'docker-smoke.env'
docker compose -p vexprojects-pilot-local up -d --build --wait
Remove-Item Env:VP_ENV_FILE
```

Abra `http://127.0.0.1:4177/` para conferir a tela de acesso. Sem lançamento do Bitrix24, a API de sessão responde `401`. O teste local usa seu próprio volume e não autentica contas do portal. Se a porta estiver ocupada, defina `VP_HOST_PORT` antes de executar o Compose.

A imagem foi verificada no Docker Desktop com Node.js 24.23.0. A página e seus arquivos retornaram `200`, a sessão anônima retornou `401` e um lançamento incompleto retornou `403`. Após recriar o contêiner, o SQLite permaneceu disponível no mesmo volume.

Para homologar com contas reais, use o projeto padrão do Compose com os valores reais no `.env` local, fora do Git. Num proxy ou túnel aprovado, termine o HTTPS e encaminhe a URL da aplicação para `http://127.0.0.1:4177`, preservando o método, a rota e o corpo do POST do Bitrix24. Configure `VP_ORIGIN` com a origem HTTPS do proxy e a URL do handler com o sufixo `/bitrix/launch`. Valide o acesso pela conta PMO e pelos demais perfis antes de substituir o endereço do protótipo. Caso o teste local esteja ligado na mesma porta, ele deve ser parado antes da homologação ou executado em outra porta.

[Volumes do Docker](https://docs.docker.com/engine/storage/volumes/) · [Portas locais no Docker](https://docs.docker.com/engine/network/port-publishing/)

## Vínculo local com o app 300

O modo local usa uma ponte HTTPS em `127.0.0.1:4443`. O endereço de handler salvo no app 300 é `https://127.0.0.1:4443/bitrix/launch`. O túnel encaminha somente para o contêiner em `127.0.0.1:4177` e não publica o serviço em interfaces da rede.

Na primeira execução, o navegador apresentou uma tela de acesso do certificado. A referência da instalação foi gravada em `%LOCALAPPDATA%\VexProjects\bitrix-app-300-local`, fora do repositório, com acesso reservado ao usuário do Windows. Ela contém o token de referência do app, então não publique, copie para imagens Docker nem compartilhe. O Docker recebe o arquivo somente como bind mount de leitura. OAuth de usuário só é usado no lançamento e para confirmar `app.info` e `user.current`.

Com o app instalado e a tela do Bitrix aberta, execute de `vexprojects\` em PowerShell:

```powershell
$target = Join-Path $env:LOCALAPPDATA 'VexProjects/bitrix-app-300-local'
$env:VP_ENV_FILE = Join-Path $target 'vp.env'
$env:VP_INSTALLATION_FILE = Join-Path $target 'bitrix-installation.json'
docker compose -p vexprojects-pilot-bitrix-local -f pilot/compose.yaml -f pilot/compose.local-bitrix.yaml up -d --build --wait
node .\pilot\tools\local-bitrix-https.mjs $target 'https://vexnet.bitrix24.com.br' '<client_id local do app 300>' '<ID do PMO>'
```

Mantenha a janela do processo HTTPS aberta durante o teste. Ele aceita somente o portal fixo e o app indicado e verifica a permissão administrativa na primeira vinculação. Ao reiniciar o computador, confirme primeiro que o certificado continua confiável e o contêiner está ativo. O teste de 05/12/2026 vinculou o app 300, confirmou a conta do PMO e criou no painel o rascunho **VexProjects** com sessão real do Bitrix24.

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
