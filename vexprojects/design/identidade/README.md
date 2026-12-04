# VexProjects · identidade visual v1.0

4 de dezembro de 2026. Kit da identidade do VexProjects, construído sobre o símbolo **01 · Paralelo exato** da [rodada 12](../concepts/rodada-12-claude/README.md) (uma sequência que começou na [rodada 09](../concepts/rodada-09-claude/README.md)).

**Estado:** logo oficial do VexProjects, adotado pelo PMO em 4 de dezembro de 2026. A decisão aprova o símbolo “01 · Paralelo exato” e o kit v1.0 de assinaturas e ícones para uso no produto e nos materiais do VexProjects. A tipografia Quicksand Bold é a solução em uso nesta versão; aprimorá-la é trabalho posterior, não uma condição da adoção. **Ainda não houve busca de anterioridade**, portanto a adoção interna não libera registro ou alegação de exclusividade.

Guia visual resumido: [guia-de-uso.png](guia-de-uso.png) · [SVG](guia-de-uso.svg).

## O símbolo

Um V partido por um corte que continua a aresta interna do braço esquerdo. O braço azul é o plano (a especificação) e o turquesa é o marco (a verificação), como no modelo em V da engenharia de sistemas (Forsberg e Mooz, 1991). O pé estreito (3,5 u por metade) termina em ponta quase aguda.

Construção: grade 100×100, caixa útil de 88×92 u. Braços de 28 u no topo, canal de 10 u medido perpendicularmente, corte a 23,8° da vertical (o ângulo da própria aresta). Os arquivos têm o `viewBox` ajustado à caixa do símbolo, sem margem; a área de proteção é responsabilidade de quem aplica.

## Arquivos

Os SVGs do símbolo, das assinaturas e dos ícones usam contornos (nenhuma fonte instalada é necessária). No SVG do guia, a linha de adoção e a nota tipográfica permanecem como texto editável.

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

1. **Tipografia da assinatura.** O nome está em **Quicksand Bold** (SIL OFL), em contornos. O manual da VEXNET prevê Gotham Rounded Bold, sem arquivo licenciado disponível. Quicksand compõe a assinatura oficial v1.0; se a fonte de marca licenciada for localizada ou outra tipografia for escolhida, revisar e versionar a assinatura. O símbolo não depende da fonte.
2. **Anterioridade e registro.** A busca no INPI e em outras bases de marcas ainda não foi feita. A decisão do PMO autoriza a adoção interna e o uso do logo no produto VexProjects, mas não representa parecer jurídico, liberação para registro ou exclusividade sobre a marca.
3. **Validações futuras:** impressão e CMYK/Pantone; daltonismo; fundos fotográficos; aplicação na interface real do VexProjects e no cabeçalho/navegação do Bitrix24.
4. **Ícones:** o `.ico` tem PNGs de 16, 32 e 48 px embutidos; foi validado estruturalmente, mas não aberto em Windows nem em navegadores reais.
5. **Leitura do símbolo:** o logo oficial comunica um V bicolor; ele não representa graficamente o P. O PMO adotou essa solução para a versão 1.0.

## Revisão visual e técnica preliminar

Revisão feita em 4 de dezembro de 2026 com a folha de prova em escala, fundos, monocromia, inversão, desfoque, favicon e contextos de interface. É uma avaliação interna do artefato, não uma pesquisa de reconhecimento com usuários.

| Critério | Nota (1–5) | Observação |
|---|---:|---|
| Leitura do símbolo | 4 | O V bicolor permanece reconhecível em tamanhos pequenos; a leitura do P não é evidente. |
| Versatilidade | 4 | Há assinaturas horizontal e vertical, versões monocromáticas, reversas e ícones. O lockup horizontal não serve para espaços estreitos. |
| Aderência à paleta VEXNET | 5 | As versões usam as cores de marca previstas; as limitações de contraste estão documentadas. |
| Distintividade e prontidão jurídica | 2 | Sem busca de anterioridade ou avaliação externa; essa nota não revoga a decisão de adoção interna do PMO. |

O PMO adotou oficialmente o logo v1.0 para uso no VexProjects. A nota de prontidão jurídica indica apenas a busca pendente, não uma condição para usar internamente o logo aprovado.

Verificações: o símbolo principal passou a auditoria estrutural SVG sem apontamentos; as assinaturas tiveram aviso de complexidade (440 pontos de ancoragem, devido ao texto convertido em contornos); o favicon teve apenas aviso informativo sobre o fundo de ícone. Os contrastes calculados nesta revisão coincidem com os valores da tabela. O cabeçalho `.ico` declara três imagens PNG embutidas. As pontuações de prontidão da ferramenta são heurísticas, não certificação.

**Próximas melhorias após a adoção:** avaliar a assinatura com Gotham Rounded licenciado ou manter Quicksand como solução permanente; aplicar o kit ao mockup e à interface do produto; validar tamanhos, contraste, impressão e fundos fotográficos. Fazer a busca de anterioridade antes de qualquer pedido de registro.

## Referências

Manual da VEXNET (paleta e linguagem); modelo em V de Forsberg e Mooz (1991), via [SEBoK](https://sebokwiki.org/wiki/Vee_(V)_Model_(glossary)). Nenhuma marca existente foi copiada.
