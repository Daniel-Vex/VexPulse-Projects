import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { Project } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import {
  formatDate,
  healthColor,
  toPercent,
  toSignedPercent,
  translateRisk,
} from "@/lib/dashboard-utils";
import { ProgressBar } from "./ProgressBar";
import { StatusBadge } from "./StatusBadge";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  ListChecks,
  Loader2,
  Info,
  Calendar,
  PauseCircle, // <-- Ícone importado para as Pausadas
} from "lucide-react";

interface ProjectDetailSheetProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetailSheet({ project, open, onOpenChange }: ProjectDetailSheetProps) {
  const [expandedPhase, setExpandedPhase] = useState<string | null>(null);
  const [taskFilter, setTaskFilter] = useState<"all" | "completed" | "in_progress" | "paused" | "overdue">("all");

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

              {/* KPI Tarefas - AGORA COM 5 COLUNAS */}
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

              {/* SECÇÃO ÚNICA: Fases do projeto */}
              <section className="space-y-4">
                <div className="flex flex-col gap-3 border-b pb-3">
                  <h3 className="text-sm font-semibold text-foreground">Fases do projeto</h3>

                  <div className="flex w-full overflow-x-auto pb-2 scrollbar-hide">
                    <div className="flex items-center gap-1.5 bg-muted p-1 rounded-xl text-[11px] md:text-xs">
                      <button
                        onClick={() => setTaskFilter("all")}
                        className={cn("px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap", taskFilter === "all" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}
                      >
                        Todas
                      </button>
                      <button
                        onClick={() => setTaskFilter("completed")}
                        className={cn("px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap", taskFilter === "completed" ? "bg-vexnet-teal text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
                      >
                        Concluídas
                      </button>
                      <button
                        onClick={() => setTaskFilter("in_progress")}
                        className={cn("px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap", taskFilter === "in_progress" ? "bg-vexnet-blue text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
                      >
                        Em andamento
                      </button>
                      <button
                        onClick={() => setTaskFilter("paused")}
                        className={cn("px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap", taskFilter === "paused" ? "bg-slate-500 text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
                      >
                        Pausadas
                      </button>
                      <button
                        onClick={() => setTaskFilter("overdue")}
                        className={cn("px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap", taskFilter === "overdue" ? "bg-vexnet-red text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}
                      >
                        Atrasadas
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {project.phases?.map((phase: any) => {
                    const filteredTasks = (phase.tasks || []).filter((task: any) => {
                      if (taskFilter === "completed") return task.status === "5";
                      if (taskFilter === "paused") return task.status === "6";
                      if (taskFilter === "overdue") return task.status !== "5" && task.status !== "6" && task.is_overdue;
                      if (taskFilter === "in_progress") return task.status !== "5" && task.status !== "2" && task.status !== "6";
                      return true;
                    });

                    const isCurrentExpanded = expandedPhase === phase.name;

                    const totalTasks = phase.task_count || (phase.tasks || []).length;
                    const completedCount = (phase.tasks || []).filter((t: any) => t.status === "5").length;
                    const pausedCount = (phase.tasks || []).filter((t: any) => t.status === "6").length;
                    const notStartedCount = (phase.tasks || []).filter((t: any) => t.status === "2").length;
                    const overdueCount = (phase.tasks || []).filter((t: any) => t.status !== "5" && t.status !== "6" && t.is_overdue).length;
                    const inProgressCount = totalTasks - completedCount - notStartedCount - pausedCount;

                    const healthyInProgress = Math.max(0, inProgressCount - overdueCount);

                    const pctCompleted = totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;
                    const pctPaused = totalTasks > 0 ? (pausedCount / totalTasks) * 100 : 0;
                    const pctInProgress = totalTasks > 0 ? (healthyInProgress / totalTasks) * 100 : 0;
                    const pctOverdue = totalTasks > 0 ? (overdueCount / totalTasks) * 100 : 0;

                    return (
                      <div key={phase.name} className="rounded-xl border bg-card overflow-hidden transition-all shadow-sm">
                        <div onClick={() => setExpandedPhase(isCurrentExpanded ? null : phase.name)} className="flex cursor-pointer items-center justify-between p-4 hover:bg-muted/40 transition-colors">
                          <div className="space-y-2 flex-1 pr-4">
                            <div className="flex items-center justify-between text-sm font-medium text-foreground">
                              <span className="font-semibold">{phase.name}</span>
                              <span className="text-xs text-muted-foreground font-normal">
                                {totalTasks} tarefa(s) · {Math.round(phase.progress * 100)}%
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground/80">
                              {completedCount > 0 && <span className="flex items-center gap-1 font-semibold text-vexnet-teal"><span className="h-1.5 w-1.5 rounded-full bg-vexnet-teal" />{completedCount} concluída{completedCount > 1 ? 's' : ''}</span>}
                              {inProgressCount > 0 && <span className="flex items-center gap-1 font-semibold text-vexnet-blue"><span className="h-1.5 w-1.5 rounded-full bg-vexnet-blue" />{inProgressCount} em andamento</span>}
                              {pausedCount > 0 && <span className="flex items-center gap-1 font-semibold text-slate-500"><span className="h-1.5 w-1.5 rounded-full bg-slate-500" />{pausedCount} pausada{pausedCount > 1 ? 's' : ''}</span>}
                              {overdueCount > 0 && <span className="flex items-center gap-1 font-semibold text-vexnet-red animate-pulse"><span className="h-1.5 w-1.5 rounded-full bg-vexnet-red" />{overdueCount} atrasada{overdueCount > 1 ? 's' : ''}</span>}
                              {notStartedCount > 0 && <span className="flex items-center gap-1 font-medium text-muted-foreground/60"><span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />{notStartedCount} não iniciada{notStartedCount > 1 ? 's' : ''}</span>}
                            </div>

                            <div className="h-2 w-full bg-muted/60 rounded-full overflow-hidden flex">
                              {totalTasks === 0 ? (
                                <div className={`h-full ${phase.progress === 1 ? 'bg-vexnet-teal' : 'bg-muted-foreground/20'}`} style={{ width: '100%' }} />
                              ) : (
                                <>
                                  {pctCompleted > 0 && <div className="h-full bg-vexnet-teal" style={{ width: `${pctCompleted}%` }} />}
                                  {pctInProgress > 0 && <div className="h-full bg-vexnet-blue" style={{ width: `${pctInProgress}%` }} />}
                                  {pctPaused > 0 && <div className="h-full bg-slate-500" style={{ width: `${pctPaused}%` }} />}
                                  {pctOverdue > 0 && <div className="h-full bg-vexnet-red" style={{ width: `${pctOverdue}%` }} />}
                                </>
                              )}
                            </div>
                          </div>
                          <div className={`text-muted-foreground transition-transform duration-200 ${isCurrentExpanded ? "rotate-180" : ""}`}>▼</div>
                        </div>

                        {isCurrentExpanded && (
                          <div className="border-t bg-muted/20 px-4 py-3">
                            {filteredTasks.length === 0 ? (
                              <p className="py-4 text-center text-sm text-muted-foreground italic">Nenhuma tarefa encontrada para este filtro.</p>
                            ) : (
                              <div className="divide-y divide-border/40">
                                {filteredTasks.map((task: any) => (
                                  <div key={task.id} className="group flex flex-col sm:flex-row sm:items-center justify-between px-2 py-3 hover:bg-muted/30 transition-colors gap-3">
                                    <span className="text-sm font-medium text-foreground/90 leading-snug flex-1 pr-4">{task.title}</span>
                                    <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                        <Calendar className="h-3.5 w-3.5 opacity-60" />
                                        <span>{task.deadline ? new Date(task.deadline).toLocaleDateString('pt-BR') : 'Sem prazo'}</span>
                                      </div>
                                      <div className="w-[100px] flex justify-end">
                                        {task.status === "5" ? (
                                          <span className="inline-flex items-center justify-center rounded-full bg-vexnet-teal/10 px-2.5 py-0.5 text-[11px] font-semibold text-vexnet-teal">Concluída</span>
                                        ) : task.status === "6" ? (
                                          <span className="inline-flex items-center justify-center rounded-full bg-slate-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">Pausada</span>
                                        ) : task.is_overdue ? (
                                          <span className="inline-flex items-center justify-center rounded-full bg-vexnet-red/10 px-2.5 py-0.5 text-[11px] font-semibold text-vexnet-red ring-1 ring-inset ring-vexnet-red/20">Atrasada</span>
                                        ) : task.status === "2" ? (
                                          <span className="inline-flex items-center justify-center rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">Não iniciada</span>
                                        ) : (
                                          <span className="inline-flex items-center justify-center rounded-full bg-vexnet-blue/10 px-2.5 py-0.5 text-[11px] font-semibold text-vexnet-blue">Em andamento</span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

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

// ADICIONEI O TOM slate (LARANJA) NO COMPONENTE ABAIXO
function TaskStat({
  label,
  value,
  icon: Icon,
  tone,
}: {
  label: string;
  value: number;
  icon: typeof ListChecks;
  tone: "blue" | "teal" | "lblue" | "red" | "slate";
}) {
  const styles = {
    blue: "bg-vexnet-blue/10 text-vexnet-blue",
    teal: "bg-vexnet-teal/10 text-vexnet-teal",
    lblue: "bg-vexnet-light-blue/15 text-vexnet-blue",
    red: "bg-vexnet-red/10 text-vexnet-red",
    slate: "bg-slate-500/10 text-slate-600",
  } as const;

  return (
    <div className="rounded-xl border bg-card p-3">
      <div className={cn("mb-2 inline-flex rounded-lg p-1.5", styles[tone])}>
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold tabular-nums text-foreground">{value}</p>
    </div>
  );
}