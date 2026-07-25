import { AlertOctagon, AlertTriangle, CheckCircle2, Clock, FolderKanban, TrendingUp } from "lucide-react";
import type { DashboardSummary, Project } from "@/types/dashboard";
import { toPercent } from "@/lib/dashboard-utils";
import { KpiCard } from "./KpiCard";

interface KpiGridProps {
  summary: DashboardSummary;
  projects: Project[];
}

const getStatusDot = (status: Project["status"]) => {
  switch (status) {
    case "healthy":
      return "bg-vexnet-teal";

    case "attention":
      return "bg-vexnet-orange";

    case "critical":
      return "bg-vexnet-red";

    case "paused":
      return "bg-slate-400";

    default:
      return "bg-muted-foreground/30";
  }
};

export function KpiGrid({ summary, projects }: KpiGridProps) {
  const avg = summary.average_progress;
  const progressTone: "red" | "orange" | "primary" =
    avg < 0.3 ? "red" : avg <= 0.5 ? "orange" : "primary";
    
  const delayedProjects = projects.filter((p) => p.gap !== null && p.gap < -0.1 && p.status !== "paused");
  const healthyProjects = projects.filter((p) => p.status === "healthy");
  const attentionProjects = projects.filter((p) => p.status === "attention");
  const criticalProjects = projects.filter((p) => p.status === "critical");

  // NOVO: Função que cria a lista organizada para o tooltip
  const renderTooltipList = (list: Project[], emptyMessage: string) => {
    if (list.length === 0) return <p className="text-xs text-muted-foreground italic">{emptyMessage}</p>;
    
    return (
      <div className="flex flex-col gap-1.5 max-h-[200px] overflow-y-auto pr-2">
        <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground mb-1">
          {list.length} projeto(s) listado(s):
        </span>
        {list.map((p) => (
          <div key={p.project_id} className="text-xs font-medium flex items-start gap-1.5">
            <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${getStatusDot(p.status)}`} />
            <span className="truncate">{p.name}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section aria-label="Indicadores executivos" className="grid grid-cols-2 gap-4 md:grid-cols-3">
      <KpiCard
        label="Total de projetos"
        value={
          <div className="flex items-center gap-3">
            <span>{summary.total_projects}</span>
            {summary.paused > 0 && (
              <span className="text-sm font-medium text-slate-600 bg-slate-500/10 px-2 py-0.5 rounded-full border border-slate-500/20 whitespace-nowrap">
                {summary.paused} em pausa
              </span>
            )}
          </div>
        }
        icon={FolderKanban}
        tone="primary"
        description="Quantidade total de projetos estratégicos monitorados no portfólio."
        tooltip={renderTooltipList(projects, "Nenhum projeto encontrado.")}
      />

      <KpiCard
        label="Saudáveis"
        value={summary.healthy}
        icon={CheckCircle2}
        tone="teal"
        description="Projetos com boa evolução, dentro do cronograma e sem riscos relevantes."
        tooltip={renderTooltipList(healthyProjects, "Nenhum projeto saudável no momento.")}
      />

      <KpiCard
        label="Em atenção"
        value={summary.attention}
        icon={AlertTriangle}
        tone="orange"
        description="Projetos com desvios moderados que exigem acompanhamento mais próximo."
        tooltip={renderTooltipList(attentionProjects, "Nenhum projeto em atenção no momento.")}
      />

      <KpiCard
        label="Críticos"
        value={summary.critical}
        icon={AlertOctagon}
        tone="red"
        description="Projetos com alto risco de atraso, baixa execução ou falta de atividade."
        tooltip={renderTooltipList(criticalProjects, "Nenhum projeto crítico no momento.")}
      />

      <KpiCard
        label="Progresso médio"
        value={toPercent(summary.average_progress)}
        icon={TrendingUp}
        tone={progressTone}
        description="Média de execução dos projetos do portfólio com base nas tarefas concluídas."
        tooltip={<p className="text-xs">Média de execução dos projetos com base nas tarefas concluídas.</p>}
      />

      <KpiCard
        label="Com atraso"
        value={summary.projects_with_delay}
        icon={Clock}
        tone="red"
        description="Projetos com desempenho abaixo do esperado em relação ao cronograma. (Gap pior que -15%)"
        tooltip={renderTooltipList(delayedProjects, "Nenhum projeto com atraso relevante.")}
      />
    </section>
  );
}