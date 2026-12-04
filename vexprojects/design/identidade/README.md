# VexProjects · identidade visual v1.0

4 de dezembro de 2026. Kit da identidade do VexProjects, construído sobre o símbolo **01 · Paralelo exato** da [rodada 12](../concepts/rodada-12-claude/README.md) (uma sequência que começou na [rodada 09](../concepts/rodada-09-claude/README.md)).

**Estado:** proposta visual v1.0 para avaliação do PMO. O conceito “Paralelo exato” foi selecionado para desenvolvimento em 4 de dezembro de 2026, mas **a identidade ainda não foi formalmente aprovada**. Não houve busca de anterioridade; a marca **não está liberada para registro** nem para substituir a marca atual do produto.

Guia visual resumido: [guia-de-uso.png](guia-de-uso.png) · [SVG](guia-de-uso.svg).

## O símbolo

Um V partido por um corte que continua a aresta interna do braço esquerdo. O braço azul é o plano (a especificação) e o turquesa é o marco (a verificação), como no modelo em V da engenharia de sistemas (Forsberg e Mooz, 1991). O pé estreito (3,5 u por metade) termina em ponta quase aguda.

Construção: grade 100×100, caixa útil de 88×92 u. Braços de 28 u no topo, canal de 10 u medido perpendicularmente, corte a 23,8° da vertical (o ângulo da própria aresta). Os arquivos têm o `viewBox` ajustado à caixa do símbolo, sem margem; a área de proteção é responsabilidade de quem aplica.

## Arquivos

Todos os SVGs usam contornos (nenhuma fonte instalada é necessária).

| Pasta | Conteúdo |
|---|---|
| [simbolo/](simbolo/) | `vexprojects-simbolo-{cores,azul,preto,branco,reverso}.svg` |
| [assinatura/](assinatura/) | `vexprojects-horizontal-*.svg` (preferencial) e `vexprojects-vertical-*.svg`, nas mesmas cinco versões |
| [icone/](icone/) | `vexprojects-icone.svg` (cantos arredondados), `-sangrado.svg` (iOS), `-maskable.svg` (PWA), `favicon.svg` e `favicon.ico` (16, 32 e 48 px) |
| [png/](png/) | exportações transparentes: símbolo (64 a 1024 px), assinaturas (horizontal 1200 px, vertical 800 px), ícones (48 a 512 px), `apple-touch-icon-180.png`, `maskable-192/512.png`, `favicon-16/32/48.png` |
| [cores.css](cores.css) | variáveis CSS da paleta |
| [testes/](testes/) | evidência do tamanho mínimo da assinatura horizontal (pixels reais ampliados) |

Versões: **cores** (azul e turquesa), **azul**, **preto** e **branco** (uma cor) e **reverso** (branco e turquesa, para fundos escuros).

## Cores

| Cor | Hex | Uso |
|---|---|---|
| Azul principal | `#005BAA` | símbolo, nome, ações, navegação ativa |
| Turquesa | `#09BBB5` | braço do marco no símbolo, progresso |
| Azul claro | `#70A6FF` | só interface: referência, informativo |
| Coral | `#FF5757` | só interface: erro, risco crítico |
| Laranja | `#FFAB57` | só interface: atenção, decisão pendente |

O símbolo usa **só azul e turquesa**. Contrastes medidos (relação de luminância, WCAG):

| Combinação | Relação | Consequência |
|---|---|---|
| azul sobre branco / branco sobre azul | 6,83:1 | uso livre, inclusive texto |
| turquesa sobre branco | 2,39:1 | não usar para texto nem como único sinal |
| turquesa sobre azul `#005BAA` | 2,86:1 | abaixo de 3:1; sobre o azul de marca, preferir o símbolo todo branco |
| azul sobre escuro `#0E2236` | 2,37:1 | **não usar**; nesse fundo, só o reverso |
| branco sobre `#0E2236` | 16,14:1 | |
| turquesa sobre `#0E2236` | 6,76:1 | |

`#0E2236` é um neutro usado só para testes e não faz parte da paleta da marca.

## Regras de uso

- **Área de proteção:** X = 25% da altura do símbolo, em todos os lados, medida a partir da borda mais externa da assinatura.
- **Tamanho mínimo (digital, testado em pixels reais):** símbolo, 16 px de altura; assinatura horizontal, símbolo com 24 px de altura (cerca de 120 px de largura). A 20 px o nome já embaralha. Abaixo desses valores, usar só o símbolo. **Impressão: não testada**; definir com a gráfica.
- **Fundos:** claro, em cores; azul de marca, branco; escuro, reverso; sobre foto ou fundo sem contraste, caixa branca atrás da assinatura (como no manual da VEXNET).
- **Ícones:** o favicon e tamanhos até 32 px usam o símbolo todo branco sobre azul (6,83:1). O reverso branco e turquesa fica para ícones de 48 px para cima.
- **Não fazer:** distorcer, mudar as cores, aplicar sombras ou efeitos, girar, remover o braço turquesa, usar o azul sobre o escuro.
- O nome aparece sempre como **VexProjects**, uma palavra, com esse uso de maiúsculas.

## Limitações e pendências

1. **Tipografia provisória.** O nome está em **Quicksand Bold** (SIL OFL), em contornos. O manual da VEXNET prevê Gotham Rounded Bold, sem arquivo licenciado disponível. Trocar o nome nas assinaturas quando houver a fonte; o símbolo não depende dela. As assinaturas v1.0 devem ser consideradas provisórias por esse motivo.
2. **Sem aprovação formal do PMO** e **sem busca de anterioridade** (INPI e bases de marcas). Sem comparação com marcas existentes de V bicolor; o risco de lembrar o check (braço longo à esquerda) foi reduzido, mas não eliminado, e não foi verificado com pessoas.
3. **Não testados:** impressão e CMYK/Pantone; daltonismo; fundos fotográficos; aplicação na interface real do VexProjects, no cabeçalho ou na navegação do Bitrix24.
4. **Ícones:** o `.ico` tem PNGs de 16, 32 e 48 px embutidos; não foi aberto em Windows nem em navegadores reais, apenas validado como arquivo ICO com PNGs.
5. **Leitura do símbolo:** a forma comunica um V bicolor com clareza; o P de “VexProjects” não aparece de modo explícito. Confirmar se essa interpretação atende ao briefing V/P antes da aprovação.

## Revisão visual e técnica preliminar

Revisão feita em 4 de dezembro de 2026 com a folha de prova em escala, fundos, monocromia, inversão, desfoque, favicon e contextos de interface. É uma avaliação interna do artefato, não uma pesquisa de reconhecimento com usuários nem uma aprovação de marca.

| Critério | Nota (1–5) | Observação |
|---|---:|---|
| Leitura do símbolo | 4 | O V bicolor permanece reconhecível em tamanhos pequenos; a leitura do P não é evidente. |
| Versatilidade | 4 | Há assinaturas horizontal e vertical, versões monocromáticas, reversas e ícones. O lockup horizontal não serve para espaços estreitos. |
| Aderência à paleta VEXNET | 5 | As versões usam as cores de marca previstas; as limitações de contraste estão documentadas. |
| Distintividade e adequação final | 2 | Ainda sem comparação de anterioridade, aplicação real no VexProjects ou avaliação com pessoas. |

Verificações: o símbolo principal passou a auditoria estrutural SVG sem apontamentos; as assinaturas tiveram aviso de complexidade (440 pontos de ancoragem, devido ao texto convertido em contornos); o favicon teve apenas aviso informativo sobre o fundo de ícone. Os contrastes calculados nesta revisão coincidem com os valores da tabela. O cabeçalho `.ico` declara três imagens PNG embutidas. As pontuações de prontidão da ferramenta são heurísticas, não certificação.

**Três próximos ajustes antes de aprovar:** simplificar os contornos do nome sem alterar seu desenho; testar a assinatura na interface real e em aplicações impressas; validar com pessoas se a marca comunica o produto e se a ausência de um P explícito é aceitável. Busca de anterioridade e aprovação do PMO continuam obrigatórias para liberar a identidade.

## Referências

Manual da VEXNET (paleta e linguagem); modelo em V de Forsberg e Mooz (1991), via [SEBoK](https://sebokwiki.org/wiki/Vee_(V)_Model_(glossary)). Nenhuma marca existente foi copiada.
