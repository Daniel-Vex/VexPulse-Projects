import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AlertOctagon, CalendarOff, Clock, PauseCircle } from "lucide-react";
import type { DashboardAlerts, Project } from "@/types/dashboard";
import { cn } from "@/lib/utils";

interface FocusSectionProps {
  alerts: DashboardAlerts;
  projects: Project[];
  onSelect: (project: Project) => void;
}

interface ListCardProps {
  title: string;
  emptyText: string;
  icon: typeof AlertOctagon;
  accent: "red" | "orange" | "blue";
  items: Array<{ id: string; primary: string; secondary: string }>;
  onItemClick: (id: string) => void;
}

const accentStyles = {
  red: { bar: "bg-vexnet-red", iconBg: "bg-vexnet-red/10", iconText: "text-vexnet-red", chip: "bg-vexnet-red/10 text-vexnet-red" },
  orange: {
    bar: "bg-vexnet-orange",
    iconBg: "bg-vexnet-orange/15",
    iconText: "text-vexnet-orange",
    chip: "bg-vexnet-orange/15 text-vexnet-orange",
  },
  blue: {
    bar: "bg-vexnet-blue",
    iconBg: "bg-vexnet-blue/10",
    iconText: "text-vexnet-blue",
    chip: "bg-vexnet-blue/10 text-vexnet-blue",
  },
} as const;

function ListCard({ title, emptyText, icon: Icon, accent, items, onItemClick }: ListCardProps) {
  const s = accentStyles[accent];
  const description =
    title === "Projetos críticos"
      ? "Projetos com alto risco, baixa execução ou necessidade de intervenção imediata."
      : title === "Tarefas em atraso"
        ? "Projetos que possuem tarefas com prazo vencido e ainda não concluídas."
        : title === "Projetos inativos"
          ? "Projetos sem atualizações recentes, podendo indicar paralisação."
          : "";
  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card shadow-card">
      <div className={cn("absolute inset-x-0 top-0 h-1", s.bar)} />
      <div className="flex items-center justify-between gap-3 p-5 pb-3">
        <div className="flex items-center gap-3">
          <div className={cn("rounded-xl p-2", s.iconBg)}>
            <Icon className={cn("h-4.5 w-4.5", s.iconText)} aria-hidden />
          </div>
          <TooltipProvider delayDuration={150}>
            <Tooltip>
              <TooltipTrigger asChild>
                <h3 className="cursor-help text-sm font-semibold text-foreground">
                  {title}
                </h3>
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs text-xs">{description}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <span className="text-xs font-medium text-muted-foreground">{items.length}</span>
      </div>
      <ul className="divide-y">
        {items.length === 0 && (
          <li className="px-5 py-6 text-center text-sm text-muted-foreground">{emptyText}</li>
        )}
        {items.map((it) => (
          <li key={it.id}>
            <button
              type="button"
              onClick={() => onItemClick(it.id)}
              className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/50"
            >
              <span className="truncate text-sm font-medium text-foreground">{it.primary}</span>
              <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums", s.chip)}>
                {it.secondary}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FocusSection({ alerts, projects, onSelect }: FocusSectionProps) {
  const handle = (id: string) => {
    const p = projects.find((p) => p.project_id === id);
    if (p) onSelect(p);
  };

  return (
    <section aria-label="Projetos em foco" className="space-y-3">
      <div className="flex items-baseline justify-between">
        <h2 className="text-base font-semibold text-foreground">Projetos em foco</h2>
        <p
          className="text-xs text-muted-foreground"
          title="Lista de projetos que exigem atenção imediata"
        >
          Clique em um projeto para abrir os detalhes
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <ListCard
          title="Projetos críticos"
          emptyText="Nenhum projeto crítico"
          icon={AlertOctagon}
          accent="red"
          items={alerts.critical_projects.map((p) => ({
            id: p.project_id,
            primary: p.name,
            secondary: `${Math.round(p.health_score)} pts`,
          }))}
          onItemClick={handle}
        />
        <ListCard
          title="Tarefas em atraso"
          emptyText="Nenhuma tarefa atrasada"
          icon={Clock}
          accent="orange"
          items={alerts.overdue_projects.map((p) => ({
            id: p.project_id,
            primary: p.name,
            secondary: `${p.overdue_tasks} atraso(s)`,
          }))}
          onItemClick={handle}
        />
        <ListCard
          title="Projetos inativos"
          emptyText="Nenhum projeto inativo"
          icon={CalendarOff}
          accent="blue"
          items={alerts.inactive_projects.map((p) => ({
            id: p.project_id,
            primary: p.name,
            secondary: `${p.days_without_update}d sem atividade`,
          }))}
          onItemClick={handle}
        />
      </div>
    </section>
  );
}
