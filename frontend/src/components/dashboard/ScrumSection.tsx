import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import type { Project, ScrumSprint, ScrumSummary, ScrumTask } from "@/types/dashboard";
import { TaskStat } from "./TaskStat";
import { TaskStatusBadge } from "./TaskStatusBadge";
import {
  Rocket,
  ListTodo,
  Flag,
  Gauge,
  Calendar,
  ChevronDown,
  CheckCircle2,
  Loader2,
  PauseCircle,
} from "lucide-react";

interface ScrumSectionProps {
  project: Project;
}

function formatDateRange(start: string | null, end: string | null): string {
  const fmt = (iso: string | null) =>
    iso ? new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }) : "?";
  if (!start && !end) return "Sem data definida";
  return `${fmt(start)} — ${fmt(end)}`;
}

const sprintStatusLabel: Record<string, string> = {
  active: "Em andamento",
  planned: "Planejada",
  completed: "Concluída",
};

const sprintStatusTone: Record<string, string> = {
  active: "bg-vexnet-blue/10 text-vexnet-blue",
  planned: "bg-muted text-muted-foreground",
  completed: "bg-vexnet-teal/10 text-vexnet-teal",
};

// --- Filtro genérico de chips (reaproveita o padrão visual do TraditionalSection) ---

interface FilterOption<T extends string> {
  value: T;
  label: string;
  count?: number;
  activeClassName?: string;
}

function FilterChips<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: FilterOption<T>[];
}) {
  return (
    <div className="flex w-full overflow-x-auto pb-2 scrollbar-hide">
      <div className="flex items-center gap-1.5 bg-muted p-1 rounded-xl text-[11px] md:text-xs">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "px-3 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap",
              value === opt.value
                ? opt.activeClassName ?? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {opt.label}
            {opt.count !== undefined ? ` (${opt.count})` : ""}
          </button>
        ))}
      </div>
    </div>
  );
}

// --- Card de sprint / backlog / épico ---

type ScrumTaskFilter = "all" | "completed" | "in_progress" | "paused";

const taskFilterOptions: FilterOption<ScrumTaskFilter>[] = [
  { value: "all", label: "Todas" },
  { value: "completed", label: "Concluídas", activeClassName: "bg-vexnet-teal text-white shadow-sm" },
  { value: "in_progress", label: "Em andamento", activeClassName: "bg-vexnet-blue text-white shadow-sm" },
  { value: "paused", label: "Pausadas", activeClassName: "bg-slate-500 text-white shadow-sm" },
];

interface ScrumEntityCardProps {
  id: string;
  icon: typeof Rocket;
  title: string;
  subtitle?: string;
  badge?: { label: string; className: string };
  colorDot?: string;
  progress?: number;
  summary: ScrumSummary;
  tasks: ScrumTask[];
  expandedId: string | null;
  onToggle: (id: string) => void;
  kind: "sprint" | "backlog" | "epic";
}

function ScrumEntityCard({
  id,
  icon: Icon,
  title,
  subtitle,
  badge,
  colorDot,
  progress,
  summary,
  tasks,
  expandedId,
  onToggle,
  kind,
}: ScrumEntityCardProps) {
  const isExpanded = expandedId === id;
  // Filtro próprio por card: selecionar um filtro numa sprint não deve afetar as demais.
  const [taskFilter, setTaskFilter] = useState<ScrumTaskFilter>("all");

  const filteredTasks = useMemo(() => {
    if (kind === "epic") return tasks;
    return tasks.filter((task) => {
      if (taskFilter === "completed") return task.status === "5";
      if (taskFilter === "paused") return task.status === "6";
      if (taskFilter === "in_progress") return task.status !== "5" && task.status !== "2" && task.status !== "6";
      return true;
    });
  }, [tasks, taskFilter, kind]);

  return (
    <div className="rounded-xl border bg-card overflow-hidden transition-all shadow-sm">
      <div onClick={() => onToggle(id)} className="flex cursor-pointer items-start justify-between gap-3 p-4 hover:bg-muted/40 transition-colors">
        <div className="flex flex-1 items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-vexnet-blue/10 p-1.5 text-vexnet-blue shrink-0">
            <Icon className="h-4 w-4" />
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              {colorDot && <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: colorDot }} />}
              <span className="text-sm font-semibold text-foreground">{title}</span>
              {badge && (
                <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", badge.className)}>
                  {badge.label}
                </span>
              )}
            </div>
            {subtitle && (
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5 opacity-60" />
                <span>{subtitle}</span>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground/80">
              <span className="font-medium">{summary.total} tarefa(s) · {Math.round(summary.completion * 100)}%</span>
              {summary.completed > 0 && <span className="flex items-center gap-1 font-semibold text-vexnet-teal"><CheckCircle2 className="h-3 w-3" />{summary.completed} concluída{summary.completed > 1 ? 's' : ''}</span>}
              {summary.in_progress > 0 && <span className="flex items-center gap-1 font-semibold text-vexnet-blue"><Loader2 className="h-3 w-3" />{summary.in_progress} em andamento</span>}
              {summary.paused > 0 && <span className="flex items-center gap-1 font-semibold text-slate-500"><PauseCircle className="h-3 w-3" />{summary.paused} pausada{summary.paused > 1 ? 's' : ''}</span>}
            </div>
            {typeof progress === "number" && (
              <div className="h-1.5 w-full max-w-xs bg-muted/60 rounded-full overflow-hidden">
                <div className="h-full bg-vexnet-blue rounded-full" style={{ width: `${Math.round(progress * 100)}%` }} />
              </div>
            )}
          </div>
        </div>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200", isExpanded && "rotate-180")} />
      </div>

      {isExpanded && (
        <div className="space-y-3 border-t bg-muted/20 px-4 py-3">
          {kind !== "epic" && (
            <FilterChips value={taskFilter} onChange={(v) => setTaskFilter(v)} options={taskFilterOptions} />
          )}
          {filteredTasks.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground italic">
              {kind === "epic" ? "Nenhuma tarefa nesta lista." : "Nenhuma tarefa encontrada para este filtro."}
            </p>
          ) : (
            <div className="divide-y divide-border/40">
              {filteredTasks.map((task) => (
                <div key={task.id} className="flex flex-col sm:flex-row sm:items-center justify-between px-2 py-3 gap-3">
                  <span className="text-sm font-medium text-foreground/90 leading-snug flex-1 pr-4">{task.title}</span>
                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                    {task.story_points != null && (
                      <span className="text-xs text-muted-foreground">{task.story_points} pts</span>
                    )}
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5 opacity-60" />
                      <span>{task.deadline ? new Date(task.deadline).toLocaleDateString("pt-BR") : "Sem prazo"}</span>
                    </div>
                    <div className="w-[100px] flex justify-end">
                      <TaskStatusBadge status={task.status} />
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
}

// --- Seção principal ---

type OtherSprintsFilter = "all" | "planned" | "completed";

const COMPLETED_SPRINTS_PAGE_SIZE = 5;

function sortCompletedSprints(sprints: ScrumSprint[]): ScrumSprint[] {
  return [...sprints].sort((a, b) => {
    if (a.end_date === b.end_date) return 0;
    if (a.end_date === null) return 1;
    if (b.end_date === null) return -1;
    return b.end_date.localeCompare(a.end_date);
  });
}

export function ScrumSection({ project }: ScrumSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [otherSprintsFilter, setOtherSprintsFilter] = useState<OtherSprintsFilter>("all");
  const [showAllCompleted, setShowAllCompleted] = useState(false);
  const scrum = project.scrum;

  const toggle = (id: string) => setExpandedId((current) => (current === id ? null : id));

  const handleOtherSprintsFilterChange = (filter: OtherSprintsFilter) => {
    setOtherSprintsFilter(filter);
    setShowAllCompleted(false);
  };

  const velocityLabel = useMemo(() => {
    if (!scrum || scrum.velocity == null) return "—";
    return `${scrum.velocity} pts/sprint`;
  }, [scrum]);

  const sortedCompletedSprints = useMemo(
    () => sortCompletedSprints(scrum?.completed_sprints ?? []),
    [scrum],
  );

  const visibleCompletedSprints = useMemo(
    () => (showAllCompleted ? sortedCompletedSprints : sortedCompletedSprints.slice(0, COMPLETED_SPRINTS_PAGE_SIZE)),
    [sortedCompletedSprints, showAllCompleted],
  );

  const otherSprintsToShow = useMemo(() => {
    if (!scrum) return [];
    if (otherSprintsFilter === "planned") return scrum.planned_sprints;
    if (otherSprintsFilter === "completed") return visibleCompletedSprints;
    return [...scrum.planned_sprints, ...visibleCompletedSprints];
  }, [scrum, otherSprintsFilter, visibleCompletedSprints]);

  const showMoreCompletedButton =
    (otherSprintsFilter === "all" || otherSprintsFilter === "completed") &&
    sortedCompletedSprints.length > COMPLETED_SPRINTS_PAGE_SIZE;

  if (!scrum) {
    return (
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-foreground">Scrum</h3>
        <div className="rounded-xl border bg-card p-4 text-sm text-muted-foreground">
          Nenhum dado de Scrum disponível para este projeto.
        </div>
      </section>
    );
  }

  const sprintFilterOptions: FilterOption<OtherSprintsFilter>[] = [
    { value: "all", label: "Todas", count: scrum.planned_sprints.length + scrum.completed_sprints.length },
    { value: "planned", label: "Planejadas", count: scrum.planned_sprints.length, activeClassName: "bg-slate-500 text-white shadow-sm" },
    { value: "completed", label: "Concluídas", count: scrum.completed_sprints.length, activeClassName: "bg-vexnet-teal text-white shadow-sm" },
  ];

  return (
    <section className="space-y-4">
      {/* Resumo Scrum */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Resumo Scrum</h3>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <TaskStat label="Concluídas" value={scrum.summary.completed} icon={CheckCircle2} tone="teal" />
          <TaskStat label="Restantes" value={scrum.summary.remaining} icon={ListTodo} tone="blue" />
          <TaskStat label="Story Points" value={`${scrum.summary.story_points.completed}/${scrum.summary.story_points.total}`} icon={Gauge} tone="lblue" />
          <TaskStat label="Velocity" value={velocityLabel} icon={Rocket} tone="slate" />
        </div>
      </div>

      {/* Sprint atual */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Sprint atual</h3>
        {scrum.current_sprint ? (
          <ScrumEntityCard
            id={`sprint-${scrum.current_sprint.id}`}
            icon={Rocket}
            title={scrum.current_sprint.name}
            subtitle={formatDateRange(scrum.current_sprint.start_date, scrum.current_sprint.end_date)}
            badge={{
              label: sprintStatusLabel[scrum.current_sprint.status] ?? scrum.current_sprint.status,
              className: sprintStatusTone[scrum.current_sprint.status] ?? "bg-muted text-muted-foreground",
            }}
            progress={scrum.current_sprint.progress}
            summary={scrum.current_sprint.summary}
            tasks={scrum.current_sprint.tasks}
            expandedId={expandedId}
            onToggle={toggle}
            kind="sprint"
          />
        ) : (
          <div className="rounded-xl border bg-card p-4 text-sm text-muted-foreground">
            Nenhuma sprint ativa no momento.
          </div>
        )}
      </div>

      {/* Outras sprints (planejadas + concluídas, unificadas com filtro) */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Outras sprints</h3>
        <div className="mb-3">
          <FilterChips value={otherSprintsFilter} onChange={handleOtherSprintsFilterChange} options={sprintFilterOptions} />
        </div>

        {otherSprintsToShow.length === 0 ? (
          <div className="rounded-xl border bg-card p-4 text-sm text-muted-foreground">
            Nenhuma sprint encontrada para este filtro.
          </div>
        ) : (
          <div className="space-y-3">
            {otherSprintsToShow.map((sprint) => (
              <ScrumEntityCard
                key={sprint.id}
                id={`sprint-${sprint.id}`}
                icon={Rocket}
                title={sprint.name}
                subtitle={formatDateRange(sprint.start_date, sprint.end_date)}
                badge={{
                  label: sprintStatusLabel[sprint.status] ?? sprint.status,
                  className: sprintStatusTone[sprint.status] ?? "bg-muted text-muted-foreground",
                }}
                progress={sprint.progress}
                summary={sprint.summary}
                tasks={sprint.tasks}
                expandedId={expandedId}
                onToggle={toggle}
                kind="sprint"
              />
            ))}
          </div>
        )}

        {showMoreCompletedButton && (
          <button
            type="button"
            onClick={() => setShowAllCompleted((v) => !v)}
            className="mt-3 w-full rounded-xl border border-dashed py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
          >
            {showAllCompleted ? "Mostrar menos" : "Mostrar mais concluídas"}
          </button>
        )}
      </div>

      {/* Backlog */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Backlog</h3>
        {scrum.backlog ? (
          <ScrumEntityCard
            id={`backlog-${scrum.backlog.id}`}
            icon={ListTodo}
            title="Backlog do produto"
            summary={scrum.backlog.summary}
            tasks={scrum.backlog.tasks}
            expandedId={expandedId}
            onToggle={toggle}
            kind="backlog"
          />
        ) : (
          <div className="rounded-xl border bg-card p-4 text-sm text-muted-foreground">
            Backlog vazio.
          </div>
        )}
      </div>

      {/* Épicos */}
      {scrum.epics.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Épicos</h3>
          <div className="space-y-3">
            {scrum.epics.map((epic) => (
              <ScrumEntityCard
                key={epic.id}
                id={`epic-${epic.id}`}
                icon={Flag}
                title={epic.name}
                colorDot={epic.color}
                summary={epic.summary}
                tasks={epic.tasks}
                expandedId={expandedId}
                onToggle={toggle}
                kind="epic"
              />
            ))}
          </div>
        </div>
      )}

      {/* Tarefas sem vínculo */}
      {scrum.unassigned_tasks.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">Tarefas sem vínculo</h3>
          <div className="rounded-xl border bg-card p-4 shadow-sm">
            <div className="divide-y divide-border/40">
              {scrum.unassigned_tasks.map((task) => (
                <div key={task.id} className="flex flex-col sm:flex-row sm:items-center justify-between px-2 py-3 gap-3">
                  <span className="text-sm font-medium text-foreground/90 leading-snug flex-1 pr-4">{task.title}</span>
                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5 opacity-60" />
                      <span>{task.deadline ? new Date(task.deadline).toLocaleDateString("pt-BR") : "Sem prazo"}</span>
                    </div>
                    <div className="w-[100px] flex justify-end">
                      <TaskStatusBadge status={task.status} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
