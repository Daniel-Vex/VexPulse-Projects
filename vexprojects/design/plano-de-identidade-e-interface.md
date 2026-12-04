# Plano de identidade e interface do VexProjects

**Data da decisão:** 4 de dezembro de 2026

**Estado:** logo oficial adotado pelo PMO; mockup e aplicação na interface ainda não iniciados.

## Decisão registrada

O PMO adotou como logo oficial do VexProjects o conceito **“01 · Paralelo exato”** e o kit v1.0 entregue pelo Claude: símbolo, assinaturas, ícones e variantes de cor. A adoção cobre o uso interno e a identidade do produto. O logo representa um V bicolor; não há um P literal no símbolo. A assinatura Quicksand Bold é a composição oficial da versão 1.0, embora a tipografia possa ser aprimorada em uma revisão futura.

A busca de anterioridade no INPI e em outras bases não foi feita. Isso não impede o uso interno aprovado pelo PMO, mas precisa ocorrer antes de qualquer pedido de registro ou alegação de exclusividade.

## Objetivo do trabalho restante

Levar a identidade aprovada ao layout e à interface do VexProjects, mantendo a leitura clara dentro do Bitrix24 e preparando os principais fluxos de gestão de projetos, programas e portfólios.

## Fases propostas

### 1. Mockup do layout no Figma

Criar o mockup da aplicação VexProjects no arquivo Figma existente, como layout de produto — não como modal de diálogo.

- Começar pela **Visão geral do portfólio**, com navegação para Portfólios, Programas, Projetos, Orçamentos, Riscos e Indicadores.
- Mostrar o contexto Bitrix24 no shell da aplicação e usar o logo oficial do VexProjects nas variantes adequadas.
- Usar dados de demonstração identificados como tais; não incluir dados reais de projetos na arte de apresentação.
- Considerar o fluxo de abertura de projeto e os detalhes do projeto como telas seguintes, sem tentar resolver todos os módulos em uma única tela.
- Usar o MVP e as referências Figma já ligadas em `design/README.md` como ponto de partida visual.

**Saída:** tela principal e primeiro fluxo navegável, preparados para revisão do PMO antes da implementação.

### 2. Sistema visual da interface

- Consolidar tokens de cor, tipografia de interface, espaçamento, raios, elevação, tabelas, estados, gráficos e componentes de formulário.
- Separar a tipografia da interface da tipografia do wordmark. Quicksand Bold permanece no logo v1.0; a interface segue a direção Inter com fontes de sistema até decisão específica.
- Aplicar as variantes oficiais de logo conforme fundo e tamanho. Abaixo do limite de leitura da assinatura, usar apenas o símbolo.
- Manter rótulos além das cores para status, risco, progresso e aprovação; validar contraste de cada combinação.

**Saída:** biblioteca/tokens mínimos usados pelo mockup, sem criar um sistema visual maior que as necessidades do MVP.

### 3. Revisão do mockup e requisitos de uso

- Revisar o layout com o PMO e representantes dos perfis gestor e colaborador.
- Confirmar hierarquia, informação visível por perfil, navegação, busca, estados vazios, carregamento, erro e acesso a tarefas do Bitrix24.
- Verificar comportamento na área embutida do Bitrix24 e em larguras menores.
- Rever orçamento, riscos e indicadores de sucesso como objetos de gestão do VexProjects, mantendo a integração com projetos e tarefas do Bitrix.

**Saída:** mockup aprovado e requisitos da primeira implementação registrados.

### 4. Aplicação no painel

- Atualizar a marca no shell do VexProjects, favicon e ícones de instalação quando aplicável.
- Aplicar componentes e tokens aprovados ao painel, sem alterar o núcleo do Bitrix24.
- Manter a marca institucional VEXNET e a marca de produto VexProjects nos papéis definidos pelo manual.
- Atualizar o servidor e documentar a revisão a partir do mesmo commit Git.

**Saída:** interface atualizada em ambiente de validação, ligada à revisão e com procedimento de retorno à versão anterior.

### 5. Validação de interface e aplicações

- Conferir assinaturas e ícones em fundos claros, escuros e azuis, tamanhos mínimos, navegação dentro do Bitrix24 e navegadores suportados.
- Verificar contraste, zoom, teclado, foco, estados e leitura sem depender somente da cor.
- Testar impressão/CMYK e aplicações fotográficas antes de produzir materiais impressos ou institucionais.
- Fazer busca de anterioridade antes de iniciar eventual registro da marca.

**Saída:** lista de verificações concluídas, pendências e limitações documentadas; busca jurídica registrada separadamente.

## Critérios de aceite do mockup

1. A tela principal representa gestão de portfólio e encaminha claramente para projetos, programas, orçamento, riscos e indicadores.
2. A marca oficial é aplicada sem distorção e com a variante prevista para cada fundo; o nome é omitido quando não puder ser lido no tamanho disponível.
3. A interface usa a paleta VEXNET, mantém texto legível e identifica status com texto além da cor.
4. O layout mostra que o produto é acessado pelo Bitrix24, sem sugerir que o mockup já está integrado ou persistindo dados.
5. Os perfis e as permissões mostrados no mockup correspondem a requisitos confirmados; itens ainda indefinidos aparecem como decisão pendente.
6. O mockup é revisado antes de começar a implementação correspondente.

## Decisões que continuam abertas

- **Tipografia do logo:** manter Quicksand Bold como composição do kit v1.0 ou localizar o arquivo licenciado de Gotham Rounded e planejar uma revisão.
- **Escopo do primeiro mockup:** confirmar a prioridade da visão geral do portfólio e do fluxo de abertura de projeto antes de detalhar os demais módulos.
- **Perfis:** confirmar quais dados e ações gestor e colaborador podem ver e executar.
- **Entrega:** prazo, responsável de implementação, custo e ambiente de validação ainda não foram definidos; este plano não presume esses valores.
- **Registro da marca:** fazer a busca de anterioridade e obter orientação apropriada antes de protocolar o pedido.

## Registro da próxima mudança

O mockup no Figma é a próxima entrega visual. Depois da revisão, registrar escopo aprovado, decisões pendentes, telas incluídas e revisão do Figma no histórico do projeto antes de aplicar o desenho ao painel.
