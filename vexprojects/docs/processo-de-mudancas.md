# Processo de mudanças do VexProjects

Siga esta ordem para cada entrega. Quem conduz a mudança registra a evidência de cada etapa e retoma a partir da primeira etapa pendente se houver bloqueio.

| Etapa | O que fazer | Evidência de conclusão |
|---|---|---|
| 1. Documentar na pasta | Atualizar a documentação afetada em `vexprojects/`. Descrever o motivo, o que mudou para as pessoas, como validar e os impactos em permissões, dados ou operação quando existirem. Atualizar também a [fonte da base de conhecimento](base-conhecimento/visao-geral.md) quando mudar o conteúdo que a equipe consulta. | Caminhos dos documentos e verificações pertinentes. |
| 2. Atualizar o Git | Revisar o diff e o escopo, fazer commit em branch do VexProjects e enviar ao repositório remoto. Para publicação de aplicação, identificar o commit aprovado ou a tag que origina o artefato. | Commit, branch ou tag no remoto e PR quando exigido pelo fluxo do repositório. |
| 3. Atualizar o servidor | Publicar o conteúdo ou artefato gerado do mesmo commit na pasta ou ambiente do VexProjects. Em mudanças só de documentação, atualizar o espelho de documentação e verificar a revisão, sem recarregar serviços. Em mudanças de aplicação, seguir a publicação do ambiente, conferir saúde e smoke checks e manter a versão anterior recuperável. | Ambiente, revisão confirmada, resultado da conferência e referência da versão anterior para reversão quando aplicável. |
| 4. Atualizar a Base de Conhecimento | Atualizar a base `VexProjects` na Base de Conhecimento 2.0. Registrar o resultado para a equipe e a referência da versão. Manter a página correspondente atualizada e usar uma nota de mudança curta quando a alteração não exigir reescrever o guia. | Link do artigo, data da atualização e revisão a que se refere. |

## Como registrar a entrega

Preencha no PR ou no registro da mudança. Para cada etapa, use **concluída**, **pendente** ou **bloqueada**, com uma evidência. Uma etapa inaplicável, como reiniciar o serviço numa mudança de texto, deve ser descrita na verificação correspondente.

```text
Mudança e motivo:
Documentação local:
Git (commit, branch/tag e PR se houver):
Servidor (ambiente, revisão e verificação):
Bitrix24 (artigo, data e revisão):
Pendência ou reversão:
```

## Fonte, publicação e retorno

- O conteúdo versionado fica em `vexprojects/`. A Base de Conhecimento explica a operação em linguagem da equipe e aponta para a revisão correspondente.
- Gere a cópia do servidor a partir de um commit exato. Verifique se o destino pertence ao VexProjects e preserve arquivos locais de ambiente, dados e serviços. A cópia de documentação não define o ambiente de execução.
- Em publicação de aplicação, se a verificação falhar, retorne à versão anterior conhecida e registre o ocorrido. No Bitrix24, informe a versão em uso e o estado da mudança.
- Segredos, tokens, credenciais, dumps e dados privados de projeto ficam fora do Git e da Base de Conhecimento. A publicação segue os acessos já concedidos para o repositório, o servidor e a base.
