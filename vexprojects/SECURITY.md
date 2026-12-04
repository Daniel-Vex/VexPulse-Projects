# Política de segurança do VexProjects

Esta política se aplica à pasta `vexprojects/`. Abrange o aplicativo web, a API, a persistência, as integrações Bitrix24 e o processo de publicação do VexProjects. O VexPulse possui ciclo e integração próprios.

## Dados e limites de confiança

O produto guarda decisões, informações financeiras, riscos e identidade corporativa mínima. O navegador, os parâmetros da integração e os identificadores fornecidos pelo cliente são entradas não confiáveis. O servidor deve validar o portal e o usuário antes de abrir uma sessão local. O Bitrix24 é a autoridade para suas próprias permissões. A autorização do VexProjects é responsabilidade da API do produto.

## Controles exigidos para o piloto

| Controle | Propriedade verificável |
|---|---|
| Identidade e sessão | Validação do lançamento e da identidade no servidor, TLS, sessões com expiração e configuração compatível com o iframe. Token, segredo e URL de webhook ficam fora do código entregue ao navegador e dos registros. O SDK da prova estática usa autorização transitória do usuário gerenciada pelo Bitrix24 |
| Acesso a projeto | Negar por padrão. Verificar portal, papel e vínculo do usuário em toda leitura ou edição. Consultas e listas usam a mesma política. Cargo, acesso global ao portal ou um ID conhecido não concedem acesso a dados internos por si só |
| Integração | Escopos mínimos, lista explícita de métodos e origem REST autorizada. Usar a identidade do usuário nas consultas interativas. Dados retornados por conta técnica jamais são exibidos a outra conta sem autorização específica |
| Validação e persistência | Validar entrada no servidor, usar consultas parametrizadas, impor unicidade dos vínculos e realizar gravações relacionadas em transação. Proteger ações de escrita contra CSRF conforme a estratégia de sessão |
| Auditoria | Registrar autor, horário, ação, entidade e versão sobre criação, mudança de fase, aprovação e permissões. Proteger acesso e integridade da trilha. Excluir credenciais e payloads desnecessários dos registros técnicos |
| Operação | Restringir enquadramento ao portal autorizado, proteger segredos no ambiente, limitar privilégios do processo e separar validação de produção. Verificar backup e recuperação antes de guardar dados operacionais |

## O que revisar

Tratar como bloqueador do piloto: acesso entre usuários, projetos ou portais sem autorização, elevação de papel, credencial exposta, escrita indevida no Bitrix24, mudança de aprovação sem trilha, vazamento por logs ou dados replicados, e falhas de integridade que possam duplicar registros. Avaliar impacto e alcance com o contexto do ambiente. Relatar achados de forma restrita aos responsáveis pelo projeto e à equipe de segurança da VEXNET.

O experimento em `experiments/bitrix-local-static/` demonstra leitura e guarda apenas exemplos na persistência local. O servidor de desenvolvimento usa loopback nesta branch. O snapshot histórico da prova técnica escuta em todas as interfaces. Os controles desta política para a próxima versão ainda precisam de implementação e evidência, inclusive com contas de papéis diferentes.

Referências: [Autorização OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) e [Logs OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html).

## MCP local do Codex

O conector local documentado em [MCP global Bitrix24 para o Codex](docs/integracoes/mcp-bitrix-webhook.md) usa uma credencial pessoal do Windows e pode chamar qualquer método REST disponível para o webhook. Ele é uma ferramenta administrativa do usuário, não parte do aplicativo web. O endereço do webhook não pode ser enviado ao navegador, incorporado no aplicativo VexProjects ou reutilizado como autorização de colaboradores. O risco e o alcance das operações são os escopos do webhook somados às permissões do usuário no Bitrix24.
