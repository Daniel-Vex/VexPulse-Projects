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
