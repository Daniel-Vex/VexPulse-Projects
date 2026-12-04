# Plano de identidade e interface do VexProjects

**Data da decisão:** 4 de dezembro de 2026

**Estado:** logo oficial adotado; mockup estático da visão geral criado no Figma; implementação funcional e revisão do PMO pendentes.

## Decisão registrada

O PMO adotou como logo oficial do VexProjects o conceito **“01 · Paralelo exato”** e o kit v1.0 entregue pelo Claude: símbolo, assinaturas, ícones e variantes de cor. A adoção cobre o uso interno e a identidade do produto. O logo representa um V bicolor; não há um P literal no símbolo. A assinatura Quicksand Bold é a composição oficial da versão 1.0, embora a tipografia possa ser aprimorada em uma revisão futura.

A busca de anterioridade no INPI e em outras bases não foi feita. Isso não impede o uso interno aprovado pelo PMO, mas precisa ocorrer antes de qualquer pedido de registro ou alegação de exclusividade.

## Objetivo do trabalho restante

Levar a identidade aprovada ao VexProjects, com interface própria do produto, sem elementos visuais do Bitrix24. Preparar os principais fluxos de gestão de projetos, programas e portfólios.

## Plano inicial (revisão 0.1)

### 1. Mockup inicial do layout no Figma — concluído

O mockup inicial é um layout estático do produto — não um modal de diálogo nem um fluxo funcional.

- A tela mostra a **Visão geral do portfólio** e os módulos Portfólios, Programas, Projetos, Orçamentos, Riscos e Indicadores. Os itens de navegação são visuais, sem comportamento implementado.
- A tela usa somente a identidade do VexProjects: sem nome, logo, barra, status de conexão ou componentes visuais do Bitrix24. Aplica a marca oficial do produto na variante adequada.
- Foram usados dados de demonstração identificados como tais; não há dados reais de projetos na arte de apresentação.
- O fluxo de abertura de projeto e os detalhes do projeto permanecem como telas seguintes, fora do escopo deste mockup.
- O MVP e as referências Figma listadas em `design/README.md` serviram como ponto de partida visual.

**Saída:** tela estática da visão geral pronta para revisão do PMO. O mockup não representa um fluxo navegável nem uma implementação.

### 2. Sistema visual da interface

- Consolidar tokens de cor, tipografia de interface, espaçamento, raios, elevação, tabelas, estados, gráficos e componentes de formulário.
- Separar a tipografia da interface da tipografia do wordmark. Quicksand Bold permanece no logo v1.0; a interface segue a direção Inter com fontes de sistema até decisão específica.
- Aplicar as variantes oficiais de logo conforme fundo e tamanho. Abaixo do limite de leitura da assinatura, usar apenas o símbolo.
- Manter rótulos além das cores para status, risco, progresso e aprovação; validar contraste de cada combinação.

**Saída:** biblioteca/tokens mínimos usados pelo mockup, sem criar um sistema visual maior que as necessidades do MVP.

### 3. Revisão do mockup e requisitos de uso

- Revisar o layout com o PMO e representantes dos perfis gestor e colaborador.
- Confirmar hierarquia, informação por perfil, navegação, busca, estados vazios, carregamento, erro e apresentação das tarefas integradas como informação do VexProjects, sem marca ou chrome do Bitrix24.
- Verificar ajuste ao contêiner onde o produto será aberto e comportamento em larguras menores, mantendo a interface exclusivamente VexProjects.
- Rever orçamento, riscos e indicadores como objetos de gestão do VexProjects. A sincronização técnica com tarefas e projetos do Bitrix é uma regra de integração, não um elemento visual do painel.

**Saída:** mockup aprovado e requisitos da primeira implementação registrados.

### 4. Aplicação no painel

- Atualizar a marca no shell do VexProjects, favicon e ícones de instalação quando aplicável.
- Aplicar componentes e tokens aprovados ao painel, sem alterar o núcleo do Bitrix24.
- Manter a marca institucional VEXNET e a marca de produto VexProjects nos papéis definidos pelo manual.
- Atualizar o servidor e documentar a revisão a partir do mesmo commit Git.

**Saída:** interface atualizada em ambiente de validação, ligada à revisão e com procedimento de retorno à versão anterior.

### 5. Validação de interface e aplicações

- Conferir assinaturas e ícones em fundos claros, escuros e azuis, tamanhos mínimos, abertura no contêiner hospedeiro e navegadores suportados, sem incorporar elementos visuais do hospedeiro ao painel.
- Verificar contraste, zoom, teclado, foco, estados e leitura sem depender somente da cor.
- Testar impressão/CMYK e aplicações fotográficas antes de produzir materiais impressos ou institucionais.
- Fazer busca de anterioridade antes de iniciar eventual registro da marca.

**Saída:** lista de verificações concluídas, pendências e limitações documentadas; busca jurídica registrada separadamente.

## Critérios de aceite do mockup

1. A tela apresenta a visão do portfólio e deixa claros os módulos de projetos, programas, orçamento, riscos e indicadores; a navegação ainda é estática.
2. A marca oficial é aplicada sem distorção e com a variante prevista para cada fundo; o nome é omitido quando não puder ser lido no tamanho disponível.
3. A interface usa a paleta VEXNET, mantém texto legível e identifica status com texto além da cor.
4. A tela usa somente a identidade visual do VexProjects; não mostra marca, chrome ou status do Bitrix24. O mockup estático não sugere integração ou persistência já implementadas.
5. Os perfis e as permissões mostrados no mockup correspondem a requisitos confirmados; itens ainda indefinidos aparecem como decisão pendente.
6. O mockup é revisado antes de começar a implementação correspondente.

## Registro do mockup da visão geral

- **Figma:** [VexProjects · Painel do portfólio](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=20-9).
- **Dimensão:** frame de 1600 × 1000 px, com camadas nativas editáveis.
- **Conteúdo:** navegação VexProjects, KPIs de orçamento e risco, tabela de projetos e revisão de riscos e indicadores de sucesso, com dados demonstrativos.
- **Identidade:** assinatura oficial do produto, paleta VEXNET e tipografia Inter. Nenhum elemento visual do Bitrix24 aparece no painel.
- **QA visual:** hierarquia e legibilidade conferidas na captura; contraste verificado nos estados apresentados. O turquesa claro da paleta fica restrito a acentos sem texto pequeno; progresso e estados usam tons escuros para manter contraste.
- **Limites:** é uma composição estática. Não valida responsividade, navegação, interação, integração, persistência, autorização nem uso com participantes.

## Decisões que continuam abertas

- **Tipografia do logo:** manter Quicksand Bold como composição do kit v1.0 ou localizar o arquivo licenciado de Gotham Rounded e planejar uma revisão.
- **Escopo do primeiro mockup:** confirmar a prioridade da visão geral do portfólio e do fluxo de abertura de projeto antes de detalhar os demais módulos.
- **Perfis:** confirmar quais dados e ações gestor e colaborador podem ver e executar.
- **Entrega:** prazo, responsável de implementação, custo e ambiente de validação ainda não foram definidos; este plano não presume esses valores.
- **Registro da marca:** fazer a busca de anterioridade e obter orientação apropriada antes de protocolar o pedido.

## Próxima mudança

Revisar o mockup com o PMO, definir os ajustes e completar os estados responsivos e os fluxos prioritários antes de atualizar a interface funcional. Registrar as decisões e a revisão do Figma no histórico do projeto.

## Revisão 0.2 do painel e das telas de projeto

No portfólio, cabeçalho e linhas compartilham seis colunas, com 12 px entre as células. A faixa do cabeçalho e os divisores ocupam os 848 px internos do cartão de 850 px. Selos e barras ficam centralizados verticalmente em cada linha.

No protótipo desktop, **Novo projeto** abre o formulário de nome, resultado esperado e gestor. A primeira linha da tabela abre o detalhe de **Evolução do portal do cliente**, com orçamento, prazo, progresso, indicador e riscos. **Cancelar** e **Visão geral** permitem voltar ao portfólio. A navegação é demonstrativa e o salvamento do rascunho segue previsto para a implementação.

[Portfólio](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=20-9) · [Novo projeto](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=38-8) · [Detalhe do projeto](https://www.figma.com/design/zaqJX6L4zXUJqtVUjfttwX?node-id=38-266)
