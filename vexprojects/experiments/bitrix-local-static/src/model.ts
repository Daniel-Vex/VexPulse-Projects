export type RiskRating = "Baixa" | "Média" | "Alta";
export type RiskState = "Aberto" | "Em resposta" | "Encerrado";
export type ProjectState = "Em andamento" | "Atenção" | "Pausado" | "Concluído";

export interface Portfolio {
  id: string;
  name: string;
  objective: string;
  sponsor: string;
}

export interface Program {
  id: string;
  portfolioId: string;
  name: string;
  objective: string;
  owner: string;
}

export interface Project {
  id: string;
  programId: string;
  name: string;
  owner: string;
  sponsor: string;
  startDate: string;
  endDate: string;
  state: ProjectState;
  progress: number;
  approvedBudget: number;
  forecastBudget: number;
  actualCost: number;
  expectedBenefit: string;
}

export interface ProjectRisk {
  id: string;
  projectId: string;
  title: string;
  probability: RiskRating;
  impact: RiskRating;
  response: string;
  owner: string;
  state: RiskState;
}

export interface SuccessMeasure {
  id: string;
  projectId: string;
  name: string;
  baseline: number;
  target: number;
  current: number;
  unit: string;
  direction: "Maior é melhor" | "Menor é melhor";
  owner: string;
  reviewDate: string;
}

export interface WorkspaceData {
  portfolio: Portfolio;
  programs: Program[];
  projects: Project[];
  risks: ProjectRisk[];
  measures: SuccessMeasure[];
}

export const STORAGE_KEY = "vexprojects-mvp-workspace-v1";

export const demoWorkspace: WorkspaceData = {
  portfolio: {
    id: "portfolio-strategic",
    name: "Portfólio estratégico",
    objective: "Acompanhar projetos, investimentos e resultados prioritários.",
    sponsor: "Diretoria",
  },
  programs: [
    {
      id: "program-customer",
      portfolioId: "portfolio-strategic",
      name: "Experiência do cliente",
      objective: "Facilitar o autosserviço e melhorar a jornada digital.",
      owner: "Ana Ribeiro",
    },
    {
      id: "program-efficiency",
      portfolioId: "portfolio-strategic",
      name: "Eficiência operacional",
      objective: "Reduzir esforço manual e dar mais previsibilidade à operação.",
      owner: "Bruno Martins",
    },
  ],
  projects: [
    {
      id: "project-portal",
      programId: "program-customer",
      name: "Evolução do portal do cliente",
      owner: "Ana Ribeiro",
      sponsor: "Diretoria de operações",
      startDate: "2026-10-01",
      endDate: "2027-06-30",
      state: "Em andamento",
      progress: 42,
      approvedBudget: 420000,
      forecastBudget: 445000,
      actualCost: 118000,
      expectedBenefit: "Aumentar a resolução de solicitações no autosserviço.",
    },
    {
      id: "project-service",
      programId: "program-efficiency",
      name: "Automação de atendimento",
      owner: "Bruno Martins",
      sponsor: "Diretoria de operações",
      startDate: "2026-09-15",
      endDate: "2027-08-31",
      state: "Atenção",
      progress: 34,
      approvedBudget: 260000,
      forecastBudget: 281000,
      actualCost: 93000,
      expectedBenefit: "Diminuir o tempo de tratamento de solicitações recorrentes.",
    },
    {
      id: "project-process",
      programId: "program-efficiency",
      name: "Modernização de processos internos",
      owner: "Carla Souza",
      sponsor: "Diretoria administrativa",
      startDate: "2026-08-01",
      endDate: "2027-05-15",
      state: "Em andamento",
      progress: 58,
      approvedBudget: 310000,
      forecastBudget: 299000,
      actualCost: 142000,
      expectedBenefit: "Reduzir retrabalho em processos administrativos selecionados.",
    },
  ],
  risks: [
    {
      id: "risk-vendor",
      projectId: "project-portal",
      title: "Atraso na entrega do fornecedor",
      probability: "Média",
      impact: "Alta",
      response: "Acompanhar marcos semanais e preparar uma alternativa técnica.",
      owner: "Ana Ribeiro",
      state: "Aberto",
    },
    {
      id: "risk-integration",
      projectId: "project-portal",
      title: "Dependência de integração externa",
      probability: "Alta",
      impact: "Alta",
      response: "Validar contrato de integração antes do próximo marco.",
      owner: "Ana Ribeiro",
      state: "Em resposta",
    },
    {
      id: "risk-process",
      projectId: "project-process",
      title: "Adoção abaixo do esperado pelas equipes",
      probability: "Média",
      impact: "Média",
      response: "Planejar treinamento com as áreas que participarão do piloto.",
      owner: "Carla Souza",
      state: "Aberto",
    },
  ],
  measures: [
    {
      id: "measure-self-service",
      projectId: "project-portal",
      name: "Solicitações resolvidas no portal",
      baseline: 25,
      target: 70,
      current: 38,
      unit: "%",
      direction: "Maior é melhor",
      owner: "Ana Ribeiro",
      reviewDate: "2027-03-31",
    },
    {
      id: "measure-service-time",
      projectId: "project-service",
      name: "Tempo médio de atendimento",
      baseline: 12,
      target: 8,
      current: 10,
      unit: "horas",
      direction: "Menor é melhor",
      owner: "Bruno Martins",
      reviewDate: "2027-04-30",
    },
    {
      id: "measure-rework",
      projectId: "project-process",
      name: "Retrabalho nos processos do piloto",
      baseline: 18,
      target: 8,
      current: 12,
      unit: "%",
      direction: "Menor é melhor",
      owner: "Carla Souza",
      reviewDate: "2027-02-28",
    },
  ],
};

export function loadWorkspace(): WorkspaceData {
  if (typeof window === "undefined") return structuredClone(demoWorkspace);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(demoWorkspace);
    const parsed = JSON.parse(raw) as WorkspaceData;
    if (
      !parsed ||
      !parsed.portfolio ||
      !Array.isArray(parsed.programs) ||
      !Array.isArray(parsed.projects) ||
      !Array.isArray(parsed.risks) ||
      !Array.isArray(parsed.measures)
    ) {
      return structuredClone(demoWorkspace);
    }
    return parsed;
  } catch {
    return structuredClone(demoWorkspace);
  }
}

export function money(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

export function shortMoney(value: number): string {
  if (value >= 1_000_000) {
    return `R$ ${(value / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`;
  }
  if (value >= 1_000) {
    return `R$ ${(value / 1_000).toLocaleString("pt-BR", { maximumFractionDigits: 0 })} mil`;
  }
  return money(value);
}

export function formatDate(value: string): string {
  if (!value) return "—";
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return "—";
  return new Date(year, month - 1, day).toLocaleDateString("pt-BR");
}

const ratingScore: Record<RiskRating, number> = { Baixa: 1, Média: 2, Alta: 3 };

export function riskScore(risk: ProjectRisk): number {
  return ratingScore[risk.probability] * ratingScore[risk.impact];
}

export function riskLevel(risk: ProjectRisk): "Alto" | "Médio" | "Baixo" {
  const score = riskScore(risk);
  if (score >= 6) return "Alto";
  if (score >= 3) return "Médio";
  return "Baixo";
}

export function measureProgress(measure: SuccessMeasure): number {
  if (measure.direction === "Maior é melhor") {
    const span = measure.target - measure.baseline;
    if (span <= 0) return measure.current >= measure.target ? 100 : 0;
    return Math.max(0, Math.min(100, ((measure.current - measure.baseline) / span) * 100));
  }
  const span = measure.baseline - measure.target;
  if (span <= 0) return measure.current <= measure.target ? 100 : 0;
  return Math.max(0, Math.min(100, ((measure.baseline - measure.current) / span) * 100));
}

export function measureState(measure: SuccessMeasure): "Atingida" | "No caminho" | "Atenção" {
  const progress = measureProgress(measure);
  if (progress >= 100) return "Atingida";
  if (progress >= 60) return "No caminho";
  return "Atenção";
}
