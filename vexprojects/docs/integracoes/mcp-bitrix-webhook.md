# MCP global Bitrix24 para o Codex

**Estado:** configurado em nível de usuário no Windows. A conexão usa o webhook de entrada salvo no Windows Credential Manager. Não faz parte do aplicativo local VexProjects e não publica um servidor MCP na internet.

## Para que serve

O conector permite que o Codex use a API REST do portal VEXNET. A ferramenta `bitrix_rest_call` aceita qualquer método REST e os parâmetros definidos pelo Bitrix24. Isso inclui leitura, criação, alteração, exclusão e outros métodos disponíveis para o webhook. O conector não mantém uma lista própria de métodos permitidos.

O Bitrix24 continua aplicando os escopos do webhook e as permissões do usuário que o criou. O MCP não concede permissões adicionais. As ferramentas auxiliares `bitrix_server_time` e `bitrix_available_scopes` consultam o portal e ajudam a confirmar a conexão e os escopos disponíveis.

## Arquivos e configuração

- Servidor MCP: `tools/bitrix-webhook-mcp/server.mjs`.
- Inicializador do Windows: `tools/bitrix-webhook-mcp/start-bitrix-mcp.ps1`.
- Dependências e lockfile: `tools/bitrix-webhook-mcp/package.json` e `package-lock.json`.
- Nome da credencial genérica: `Bitrix-webhook-mcp`.
- Nome de usuário esperado na credencial: `BitrixMCP`.
- Registro global do Codex: `vexprojects-bitrix`.

O PowerShell lê a credencial com a API do Windows Credential Manager e entrega a URL ao processo Node apenas no ambiente do processo em execução. O endereço não é salvo no `config.toml`, no repositório, em argumentos de linha de comando ou em logs. O servidor verifica HTTPS e o host `vexnet.bitrix24.com.br`, remove a variável de ambiente ao iniciar e mascara o token caso ele apareça em uma resposta.

## Como chamar

Use `bitrix_rest_call` com o nome do método Bitrix e o objeto de parâmetros documentado para aquele método. O campo opcional `routeFamily` escolhe a rota usada pela documentação: `standard` para `/rest/` (padrão) e `api` para `/rest/api/`.

Exemplo de listagem de tarefas pela rota padrão:

```json
{
  "method": "tasks.task.list",
  "routeFamily": "standard",
  "parameters": {
    "filter": { "GROUP_ID": 316 },
    "select": ["ID", "TITLE", "STATUS", "RESPONSIBLE_ID"]
  }
}
```

Para consultar projetos, use `sonet_group.get`; para criar um projeto, `sonet_group.create`; para criar tarefa, `tasks.task.add`. Para atualizar a Base de Conhecimento, os métodos `note.document.get` e `note.document.update` usam `routeFamily: "api"` conforme a documentação atual. Os nomes e parâmetros variam conforme os métodos da API. A documentação oficial de cada método é a referência para compor a chamada.

## Instalação e atualização

Pré-requisitos: Node.js 20 ou superior, PowerShell e a credencial genérica configurada no Windows Credential Manager. Instale as dependências na pasta desta integração com `npm ci` e registre ou atualize o servidor no Codex:

```powershell
codex mcp add vexprojects-bitrix -- powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "<caminho-do-repositorio>\vexprojects\tools\bitrix-webhook-mcp\start-bitrix-mcp.ps1"
```

Confira o registro com `codex mcp list`. A configuração MCP do Codex CLI também é usada pelo Codex Desktop. Para descobrir a conexão dentro de uma conversa já aberta, reinicie o Codex ou abra uma conversa nova depois do registro.

O MCP oficial `bitrix-actions` é independente e permanece inalterado. Se o webhook for revogado ou recriado, substitua o valor da mesma credencial genérica no Credential Manager; não cole a URL em conversas ou arquivos.

## Limites operacionais

- Uma chamada REST usa POST e não tem repetição automática. Assim, uma falha de rede não provoca criação ou alteração duplicada por retry do conector.
- O retorno é exibido ao Codex como JSON. Dados pessoais ou de projeto continuam sujeitos às permissões do usuário e às regras de tratamento da VEXNET.
- Qualquer operação destrutiva disponível ao webhook também pode ser solicitada pelo MCP. Confirme alvo, método e parâmetros antes de executar ações irreversíveis.
- O conector é local ao usuário do Windows. Outro computador ou conta do Windows precisa guardar a própria credencial e registrar o MCP.
- Esta integração não é usada pelo VexProjects web. A futura integração do produto precisará de credencial e autorização próprias no servidor, conforme a ADR de integração.

## Referências

- [Bitrix24 REST: `scope`](https://apidocs.bitrix24.com/api-reference/common/system/scope.html)
- [Bitrix24 REST: `sonet_group.get`](https://apidocs.bitrix24.com/api-reference/sonet-group/sonet-group-get.html)
- [Bitrix24 REST: `sonet_group.create`](https://apidocs.bitrix24.com/api-reference/sonet-group/sonet-group-create.html)
- [Bitrix24 REST: `tasks.task.list`](https://apidocs.bitrix24.com/api-reference/tasks/tasks-task-list.html)
- [Bitrix24 REST: `note.document.get`](https://apidocs.bitrix24.com/api-reference/note/document/note-document-get.html)
- [Bitrix24 REST: `note.document.update`](https://apidocs.bitrix24.com/api-reference/note/document/note-document-update.html)
- [Codex: Docs MCP e configuração compartilhada CLI/Desktop](https://developers.openai.com/learn/docs-mcp)
- [MCP TypeScript SDK: stdio](https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/serving/stdio.md)
