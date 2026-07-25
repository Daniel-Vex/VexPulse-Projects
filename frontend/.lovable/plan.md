
# Dashboard Executivo de Portfólio — Vexnet

Interface 100% frontend, responsiva, com dados mockados no formato do JSON fornecido. Sem backend, sem banco, sem auth. Pronta para no futuro trocar a constante mock por uma chamada real de API.

## Identidade visual
- Paleta Vexnet aplicada via design tokens (HSL) no `index.css` e `tailwind.config.ts`:
  - `vexnet-blue` `#005BAA` (principal)
  - `vexnet-teal` `#09BBB5` (saudável)
  - `vexnet-light-blue` `#70A6FF`
  - `vexnet-red` `#FF5757` (crítico)
  - `vexnet-orange` `#FFAB57` (atenção)
- Fundo claro, cards com cantos arredondados (`rounded-2xl`), sombras suaves, tipografia limpa estilo SaaS/BI enterprise.
- Logo completa azul no header; favicon usa o símbolo azul.
- Todo o texto em **português do Brasil**.

## Estrutura da tela (rota `/`)

### 1. Header
- Logo completa azul Vexnet à esquerda (`https://i.imgur.com/FxYzWsN.png`).
- Título: **“Dashboard de Portfólio de Projetos”**.
- Subtítulo: **“Visão executiva de progresso, riscos e saúde dos projetos”**.
- À direita: data/hora da última atualização (formato `dd/MM/yyyy HH:mm`).

### 2. Cards executivos (KPIs) — `summary`
Grid responsivo (2 col mobile, 3 col tablet, 6 col desktop):
- Total de projetos (azul principal)
- Projetos saudáveis (teal)
- Projetos em atenção (laranja)
- Projetos críticos (vermelho)
- Progresso médio (azul claro, % formatado)
- Projetos com atraso (vermelho suave)

Cada card: ícone Lucide, label, valor grande, leve gradiente/borda colorida no topo.

### 3. Seção “Projetos em foco” — `alerts`
Três cards lado a lado:
- **Projetos críticos** — lista nome + Health Score em badge vermelho
- **Projetos com tarefas atrasadas** — lista nome + número de tarefas atrasadas
- **Projetos inativos** — lista nome + dias sem atualização
Cada item clicável abre o detalhe do projeto.

### 4. Tabela principal de projetos
Colunas: Projeto · Setor · Progresso · Esperado · Gap · Tarefas atrasadas · Última atividade · Health Score · Status.
- Progresso/Esperado: barra fina + percentual (decimal → %).
- Gap: percentual com sinal, vermelho se negativo, verde se positivo.
- Health Score: número + mini barra colorida por faixa (≥70 teal, 40–69 laranja, <40 vermelho).
- Status: badge colorido traduzido (Saudável / Atenção / Crítico).
- Linha clicável → abre painel de detalhe.
- Filtros simples no topo da tabela: busca por nome e filtro por status.
- Ordenação por coluna (Health Score, Gap, Progresso).

### 5. Detalhe do projeto (Sheet lateral)
Usando `components/ui/sheet.tsx`, abre da direita:
- Cabeçalho: nome, setor, badge de status.
- Período (start_date – end_date) formatado em pt-BR.
- Bloco de progresso: real vs. esperado vs. gap com barras comparativas.
- Health Score em destaque com cor por faixa.
- Cards de tarefas: total, concluídas, em andamento, atrasadas.
- Lista de fases com barra de progresso e contagem de tarefas.
- Atividade recente: última atualização + dias sem atualização.
- Riscos: nível (badge) + lista de `reasons`.
- Description ao final.

### 6. Gráficos (recharts, já disponível via shadcn `chart.tsx`)
- **Donut** com distribuição por status (saudável / atenção / crítico) usando cores Vexnet.
- **Barras horizontais** comparando progresso real vs. esperado por projeto.
- **Ranking** (barras) dos projetos com menor Health Score.

## Arquitetura de código

```
src/
├── data/
│   └── dashboardData.ts        # MOCK — TODO: substituir por fetch('/api/...')
├── types/
│   └── dashboard.ts            # tipagens do contrato JSON
├── lib/
│   └── dashboard-utils.ts      # toPercent(), translateStatus(), statusColor(), healthColor(), formatDate()
├── components/
│   └── dashboard/
│       ├── DashboardHeader.tsx
│       ├── KpiCard.tsx
│       ├── KpiGrid.tsx
│       ├── FocusSection.tsx
│       ├── FocusList.tsx
│       ├── ProjectsTable.tsx
│       ├── StatusBadge.tsx
│       ├── ProgressBar.tsx
│       ├── HealthScoreBadge.tsx
│       ├── ProjectDetailSheet.tsx
│       ├── StatusDonutChart.tsx
│       ├── ProgressComparisonChart.tsx
│       └── HealthRankingChart.tsx
└── pages/
    └── Index.tsx               # compõe tudo
```

### Utilitários (`dashboard-utils.ts`)
- `toPercent(value: number, digits = 0)` → `"41%"` a partir de `0.4125`.
- `translateStatus(status)` → `"Saudável" | "Atenção" | "Crítico"`.
- `statusColor(status)` → token Tailwind correspondente.
- `healthColor(score)` → faixa de cor por score.
- `formatDate(iso)` → `dd/MM/yyyy` em pt-BR.

### Mock e troca futura por API
`dashboardData.ts` exporta `dashboardData: DashboardData` com o JSON de exemplo (e alguns projetos extras para demonstrar variedade de status). Comentário explícito:
```ts
// TODO: substituir por chamada real
// export const fetchDashboard = () => fetch('/api/dashboard').then(r => r.json());
```
No `Index.tsx`, um único `const data = dashboardData;` — trocar por `useQuery` no futuro (TanStack Query já configurado).

## Responsividade
- Mobile: KPIs em 2 colunas, foco empilhado, tabela com scroll horizontal.
- Tablet/Notebook: layouts intermediários.
- Desktop: 6 KPIs em linha, gráficos lado a lado, tabela completa.

## Entregável
Primeira versão funcional, polida visualmente, navegável (clique em qualquer projeto abre o detalhe), com dados mockados representativos e código pronto para integração futura com API real.
