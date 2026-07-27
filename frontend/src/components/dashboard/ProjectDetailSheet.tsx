import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { Project } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import { formatDate, healthColor, toPercent, toSignedPercent } from "@/lib/dashboard-utils";
import { ProgressBar } from "./ProgressBar";
import { StatusBadge } from "./StatusBadge";
import { TraditionalSection } from "./TraditionalSection";
import { ScrumSection } from "./ScrumSection";
import { TaskStat } from "./TaskStat";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  ListChecks,
  Loader2,
  Info,
  PauseCircle,
} from "lucide-react";

interface ProjectDetailSheetProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailSheet({ project, open, onOpenChange }: ProjectDetailSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto p-0 sm:max-w-xl">
        {project && (
          <div>
            {/* Header */}
            <div className="border-b bg-gradient-header p-6">
              <SheetHeader className="space-y-3">
                <div className="flex items-start gap-3 pr-8">
                  <div className="flex-1">
                    <SheetTitle className="text-xl font-semibold leading-tight">
                      {project.name}
                    </SheetTitle>
                    <SheetDescription className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
                        {project.sector}
                      </span>
                      <StatusBadge status={project.status} />
                    </SheetDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" />
                  <span>
                    {formatDate(project.start_date)} — {formatDate(project.end_date)}
                  </span>
                </div>
              </SheetHeader>
            </div>

            <div className="space-y-6 p-6">
              {/* Progresso vs Esperado */}
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">Progresso</h3>
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 cursor-help text-muted-foreground hover:text-foreground transition-colors" />
                      </TooltipTrigger>
                      <TooltipContent side="right" align="start" className="max-w-xs p-3">
                        <div className="space-y-2 text-xs leading-relaxed">
                          <p><strong>Progresso real:</strong> Trabalho entregue (tarefas de execução concluídas).</p>
                          <p><strong>Progresso esperado:</strong> Trabalho prometido (tarefas com prazo até a data de hoje).</p>
                          <p><strong>Gap:</strong> A diferença entre o real e o esperado. Valores negativos indicam lentidão no ritmo do projeto.</p>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <div className="space-y-3 rounded-xl border bg-card p-4">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progresso real</span>
                      <span className="font-semibold tabular-nums text-foreground">{toPercent(project.progress)}</span>
                    </div>
                    <ProgressBar value={project.progress} colorClass="bg-vexnet-blue" showLabel={false} />
                  </div>
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Progresso esperado</span>
                      <span className="font-semibold tabular-nums text-foreground">{toPercent(project.expected_progress)}</span>
                    </div>
                    <ProgressBar value={project.expected_progress} colorClass="bg-vexnet-light-blue" showLabel={false} />
                  </div>
                  <div className="flex items-center justify-between border-t pt-3">
                    <span className="text-xs text-muted-foreground">Gap</span>
                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums",
                        project.gap < 0 ? "bg-vexnet-red/10 text-vexnet-red" : "bg-vexnet-teal/10 text-vexnet-teal",
                      )}
                    >
                      {toSignedPercent(project.gap)}
                    </span>
                  </div>
                </div>
              </section>

              {/* Health Score */}
              <section className="space-y-3">
                <div className="rounded-xl border bg-card p-4 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-muted-foreground">
                      Health Score
                    </h3>

                    {project.status === "paused" && (
                      <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                        <PauseCircle className="h-3 w-3" />
                        Em espera
                      </span>
                    )}
                  </div>

                  {project.status === "paused" ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                      Projeto em espera. Health Score suspenso enquanto o projeto estiver pausado.
                    </div>
                  ) : (
                    <HealthScoreBlock score={project.health_score} />
                  )}
                </div>
              </section>

              {/* Riscos */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">
                    Riscos identificados
                  </h3>

                  {project.status !== "paused" && (
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-bold",
                        project.risk.level === "high"
                          ? "bg-vexnet-red/10 text-vexnet-red"
                          : project.risk.level === "medium"
                            ? "bg-vexnet-orange/15 text-vexnet-orange"
                            : "bg-vexnet-teal/10 text-vexnet-teal"
                      )}
                    >
                      Nível: {project.risk.level === "high" ? "Alto" : project.risk.level === "medium" ? "Médio" : "Baixo"}
                    </span>
                  )}
                </div>

                <div className="rounded-xl border bg-card p-4 shadow-sm">
                  {project.status === "paused" ? (
                    <div className="flex items-start gap-3 text-sm text-muted-foreground">
                      <PauseCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      <span>Projeto em espera. Tarefas congeladas e sem riscos ativos.</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {project.tasks.paused > 0 && (
                        <div className="flex items-start gap-3 text-sm text-foreground">
                          <PauseCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                          <span>{project.tasks.paused} tarefa(s) pausada(s) ou adiadas</span>
                        </div>
                      )}

                      {project.risk.reasons?.length > 0 ? (
                        project.risk.reasons.map((reason, i) => (
                          <div key={i} className="flex items-start gap-3 text-sm text-foreground">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-vexnet-red" />
                            <span>{reason}</span>
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-muted-foreground">
                          Nenhum risco crítico identificado.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>

              {/* KPI Tarefas */}
              <section>
                <h3 className="mb-3 text-sm font-semibold text-foreground">Tarefas</h3>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                  <TaskStat label="Total" value={project.tasks?.total || 0} icon={ListChecks} tone="blue" />
                  <TaskStat label="Concluídas" value={project.tasks?.completed || 0} icon={CheckCircle2} tone="teal" />
                  <TaskStat label="Em andamento" value={project.tasks?.in_progress || 0} icon={Loader2} tone="lblue" />
                  <TaskStat label="Pausadas" value={project.tasks?.paused || 0} icon={PauseCircle} tone="slate" />
                  <TaskStat label="Atrasadas" value={project.tasks?.overdue || 0} icon={Clock} tone="red" />
                </div>
              </section>

              {/* Fases (tradicional) ou Scrum, conforme o modelo de gestão do projeto */}
              {project.management_type === "scrum" ? (
                <ScrumSection project={project} />
              ) : (
                <TraditionalSection project={project} />
              )}

              <section>
                <h3 className="mb-3 text-sm font-semibold text-foreground">Atividade recente</h3>
                <div className="flex items-center justify-between rounded-xl border bg-card p-4 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Última atualização</p>
                    <p className="font-medium text-foreground">{formatDate(project.activity.last_update)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Sem atividade</p>
                    <p className={cn("font-semibold tabular-nums", project.activity.days_without_update > 14 ? "text-vexnet-red" : "text-foreground")}>
                      {project.activity.days_without_update} dias
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function HealthScoreBlock({ score }: { score: number }) {
  const c = healthColor(score);
  const pct = Math.max(0, Math.min(100, score));

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground">Pontuação</p>
          <p className={cn("mt-1 text-4xl font-bold tabular-nums", c.text)}>
            {Math.round(score)}
          </p>
        </div>

        <span className={cn("rounded-full px-3 py-1 text-xs font-bold", c.bg, "text-white")}>
          {c.label}
        </span>
      </div>

      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all", c.bg)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
