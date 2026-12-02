# VexProjects MVP

MVP visual e funcional para experimentar a gestão de portfólios, programas, projetos, orçamento, riscos e indicadores de sucesso dentro do Bitrix24.

## O que já funciona

- Resumo do portfólio e navegação por portfólio, programa, projeto, orçamento, risco e indicador.
- Criar e editar projetos, riscos e indicadores.
- Cálculo de variação entre orçamento aprovado e previsão final.
- Cálculo demonstrativo da severidade de risco e do avanço em direção à meta.
- Leitura opcional do usuário atual pelo SDK oficial do Bitrix24 quando o app é aberto dentro do portal.
- Persistência de demonstração no `localStorage` do navegador.

## Limites deste MVP

Os registros são exemplos e ficam no navegador de cada pessoa. Não há banco compartilhado, controle de permissões, trilha de auditoria, notificações ou sincronização de tarefas/arquivos. A interface avisa para não inserir dados reais. Essas capacidades precisam ser definidas antes de uso operacional.

O app não contém chaves ou tokens. A chave pessoal do VibeCode é usada somente para operações administrativas de implantação, fora do código do app.

## Desenvolvimento local

```powershell
npm run dev
```

```powershell
npm run build
```

## Aplicativo local estático no Bitrix24

Compacte o conteúdo de `dist` com `index.html` na raiz do ZIP. O build usa caminhos
relativos para carregar os arquivos na subpasta criada pelo Bitrix24. Na configuração
do aplicativo local estático, envie o ZIP e selecione `user_brief` (Usuários mínimo),
`socialnetwork` (Rede social) e `task` (Tarefas) para o piloto.

A aba **Projeto no Bitrix24** consulta o projeto 316 e lista as tarefas disponíveis para
a conta que abriu o aplicativo. Os dados reais ficam na memória da página. As abas
de demonstração continuam usando exemplos locais.

Abra a mesma aba com duas contas diferentes autorizadas, do gestor e do colaborador.
Registre para cada conta a visibilidade do projeto, a quantidade e os IDs das tarefas
retornadas. Resultado vazio e falha de consulta são apresentados separadamente.
