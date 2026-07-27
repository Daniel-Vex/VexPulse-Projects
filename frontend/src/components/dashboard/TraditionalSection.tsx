import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/dashboard";
import { TaskStatusBadge } from "./TaskStatusBadge";
import { Calendar, ChevronDown } from "lucide-react";

interface TraditionalSectionProps {
  project: Project;
}

type TaskFilter = "all" | "completed" | "in_progress" | "paused" | "overdue";

export function TraditionalSection({ project }: TraditionalSectionProps) {
  const [expandedPhase, setExpandedPhase] = useState<string | null>(null);
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("all");

  return (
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
        {project.phases?.map((phase) => {
          const filteredTasks = (phase.tasks || []).filter((task) => {
            if (taskFilter === "completed") return task.status === "5";
            if (taskFilter === "paused") return task.status === "6";
            if (taskFilter === "overdue") return task.status !== "5" && task.status !== "6" && task.is_overdue;
            if (taskFilter === "in_progress") return task.status !== "5" && task.status !== "2" && task.status !== "6";
            return true;
          });

          const isCurrentExpanded = expandedPhase === phase.name;

          const totalTasks = phase.task_count || (phase.tasks || []).length;
          const completedCount = (phase.tasks || []).filter((t) => t.status === "5").length;
          const pausedCount = (phase.tasks || []).filter((t) => t.status === "6").length;
          const notStartedCount = (phase.tasks || []).filter((t) => t.status === "2").length;
          const overdueCount = (phase.tasks || []).filter((t) => t.status !== "5" && t.status !== "6" && t.is_overdue).length;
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
                <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200", isCurrentExpanded && "rotate-180")} />
              </div>

              {isCurrentExpanded && (
                <div className="border-t bg-muted/20 px-4 py-3">
                  {filteredTasks.length === 0 ? (
                    <p className="py-4 text-center text-sm text-muted-foreground italic">Nenhuma tarefa encontrada para este filtro.</p>
                  ) : (
                    <div className="divide-y divide-border/40">
                      {filteredTasks.map((task) => (
                        <div key={task.id} className="group flex flex-col sm:flex-row sm:items-center justify-between px-2 py-3 hover:bg-muted/30 transition-colors gap-3">
                          <span className="text-sm font-medium text-foreground/90 leading-snug flex-1 pr-4">{task.title}</span>
                          <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Calendar className="h-3.5 w-3.5 opacity-60" />
                              <span>{task.deadline ? new Date(task.deadline).toLocaleDateString('pt-BR') : 'Sem prazo'}</span>
                            </div>
                            <div className="w-[100px] flex justify-end">
                              <TaskStatusBadge status={task.status} isOverdue={task.is_overdue} />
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
  );
}
