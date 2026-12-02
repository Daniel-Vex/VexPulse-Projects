# Desenvolvimento e versões

Siga o [processo de mudanças](docs/processo-de-mudancas.md) em cada entrega, inclusive quando a alteração for apenas de documentação.

- Trabalhe em branches `codex/vexprojects-*` ou em branches da equipe com escopo equivalente. Mantenha as mudanças do produto na pasta `vexprojects/`.
- Revise o diff e faça commits pequenos com mensagens como `feat(vexprojects): salva rascunho de projeto`. Anexe ao PR a mudança, os critérios atendidos e as evidências de validação.
- Atualize a metodologia, o glossário e as decisões técnicas quando mudar uma regra de negócio. O código e os documentos devem contar a mesma história.
- Versione o lockfile quando uma aplicação passar a ser instalada pelo fluxo normal. Mantenha builds, credenciais e dados operacionais fora do Git. Para releases do VexProjects use tags `vexprojects/vX.Y.Z`, com prévias identificadas por sufixo.
- Antes de liberar um incremento funcional, execute build, verificação de tipos, checagem de dependências e testes de autorização pertinentes. Revise o diff por segredo e migrações por compatibilidade e capacidade de recuperação.
- Prepare a atualização em ambiente de validação e registre o artefato, a versão anterior e o procedimento de retorno. A publicação do app exige revisão da alteração e dos escopos do Bitrix24 que ela requer.
