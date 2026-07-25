import { useMemo, useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import type { Project, ProjectStatus } from "@/types/dashboard";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { formatDate, toPercent, toSignedPercent } from "@/lib/dashboard-utils";
import { ProgressBar } from "./ProgressBar";
import { StatusBadge } from "./StatusBadge";
import { HealthScoreBadge } from "./HealthScoreBadge";

function gapTooltipLabel(gap: number): string {
  if (gap < -0.3) return "Atraso significativo";
  if (gap < -0.1) return "Atraso moderado";
  return "Dentro do esperado";
}

type SortKey = "name" | "progress" | "expected" | "gap" | "overdue" | "health" | "status";
type SortDir = "asc" | "desc";

interface ProjectsTableProps {
  projects: Project[];
  onSelect: (p: Project) => void;
}

const statusOrder: Record<ProjectStatus, number> = { critical: 0, attention: 1, healthy: 2, paused: 10 };

export function ProjectsTable({ projects, onSelect }: ProjectsTableProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "all">("all");
  const [sortKey, setSortKey] = useState<SortKey>("health");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const rows = useMemo(() => {
    const filtered = projects.filter((p) => {
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.sector.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "all" || p.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    const sorted = [...filtered].sort((a, b) => {

      if (a.status === "paused" && b.status !== "paused") return 1;
      if (a.status !== "paused" && b.status === "paused") return -1;

      let va: number | string = 0;
      let vb: number | string = 0;
      switch (sortKey) {
        case "name":
          va = a.name.toLowerCase();
          vb = b.name.toLowerCase();
          break;
        case "progress":
          va = a.progress;
          vb = b.progress;
          break;
        case "expected":
          va = a.expected_progress;
          vb = b.expected_progress;
          break;
        case "gap":
          va = a.gap;
          vb = b.gap;
          break;
        case "overdue":
          va = a.tasks.overdue;
          vb = b.tasks.overdue;
          break;
        case "health":
          va = a.health_score;
          vb = b.health_score;
          break;
        case "status":
          va = statusOrder[a.status];
          vb = statusOrder[b.status];
          break;
      }
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [projects, query, statusFilter, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const SortHead = ({ k, children, className }: { k: SortKey; children: React.ReactNode; className?: string }) => (
    <TableHead className={className}>
      <button
        type="button"
        onClick={() => toggleSort(k)}
        className="inline-flex items-center gap-1 hover:text-foreground"
      >
        {children}
        <ArrowUpDown className={cn("h-3 w-3 opacity-60", sortKey === k && "opacity-100 text-vexnet-blue")} />
      </button>
    </TableHead>
  );

  return (
    <section aria-label="Tabela de projetos" className="overflow-hidden rounded-2xl border bg-card shadow-card">
      <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-base font-semibold text-foreground">Projetos</h2>
          <p className="text-xs text-muted-foreground">{rows.length} de {projects.length} projeto(s)</p>
        </div>
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome ou setor"
              className="h-9 pl-9 md:w-72"
            />
          </div>
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as ProjectStatus | "all")}>
            <SelectTrigger className="h-9 md:w-44">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os status</SelectItem>
              <SelectItem value="healthy">Saudável</SelectItem>
              <SelectItem value="attention">Atenção</SelectItem>
              <SelectItem value="critical">Crítico</SelectItem>
              <SelectItem value="paused">Pausado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table className="[&_th]:px-2 [&_th]:h-10 [&_td]:px-2 [&_td]:py-2.5 text-sm">
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">

              <TableHead title="Nome e identificação do projeto">
                Projeto
              </TableHead>

              <TableHead title="Área responsável pelo projeto">
                Setor
              </TableHead>

              <SortHead k="progress" className="min-w-[120px]">
                <span title="Mede o trabalho entregue: percentual de tarefas de execução já concluídas.">
                  Progresso
                </span>
              </SortHead>

              <SortHead k="expected" className="min-w-[120px]">
                <span title="Mede o trabalho prometido: percentual de tarefas com prazo de entrega até a data de hoje.">
                  Esperado
                </span>
              </SortHead>

              <SortHead k="gap">
                <span title="Diferença entre o progresso real e o esperado">
                  Gap
                </span>
              </SortHead>

              <SortHead k="overdue">
                <span title="Quantidade de tarefas com prazo vencido e não concluídas">
                  Atrasadas
                </span>
              </SortHead>

              <TableHead className="min-w-[140px]" title="Última atualização registrada no projeto">
                Última atividade
              </TableHead>

              <SortHead k="health">
                <span title="Indicador geral da saúde do projeto (0 a 100)">
                  Health Score
                </span>
              </SortHead>

              <SortHead k="status">
                <span title="Classificação do projeto: Saudável, Atenção ou Crítico">
                  Status
                </span>
              </SortHead>

            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} className="py-10 text-center text-sm text-muted-foreground">
                  Nenhum projeto encontrado
                </TableCell>
              </TableRow>
            )}
            {rows.map((p) => (
              <TableRow
                key={p.project_id}
                onClick={() => onSelect(p)}
                className={cn(
                  "cursor-pointer transition-all duration-300", 
                  // ADICIONE ESTA LINHA:
                  p.status === "paused" && "opacity-50 grayscale hover:opacity-80 hover:grayscale-0"
                )}
              >
                <TableCell className="max-w-[220px]">
                  <div className="truncate font-medium text-foreground">{p.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{p.description}</div>
                </TableCell>
                <TableCell>
                  <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
                    {p.sector}
                  </span>
                </TableCell>
                <TableCell>
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="cursor-help">
                          <ProgressBar value={p.progress} colorClass="bg-vexnet-blue" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        Progresso real: percentual de tarefas de execução já concluídas.
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
                <TableCell>
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="cursor-help">
                          <ProgressBar value={p.expected_progress} colorClass="bg-vexnet-light-blue" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        Esperado: tarefas que já deveriam estar prontas com base nos prazos (deadlines) até hoje.
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
                <TableCell className="px-2">
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span
                          className={cn(
                            "cursor-help rounded-md px-2 py-0.5 text-xs font-semibold tabular-nums",
                            p.gap < 0
                              ? "bg-vexnet-red/10 text-vexnet-red"
                              : "bg-vexnet-teal/10 text-vexnet-teal",
                          )}
                        >
                          {toSignedPercent(p.gap)}
                        </span>
                      </TooltipTrigger>
                      <TooltipContent>{gapTooltipLabel(p.gap)}</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
                <TableCell className="px-2">
                  <span
                    className={cn(
                      "inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-xs font-semibold tabular-nums",
                      p.tasks.overdue > 0
                        ? "bg-vexnet-red/10 text-vexnet-red"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {p.tasks.overdue}
                  </span>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  <div className="text-foreground">{formatDate(p.activity.last_update)}</div>
                  <div>{p.activity.days_without_update} dias sem atualização</div>
                </TableCell>
                <TableCell>
                  <HealthScoreBadge score={p.health_score} status={p.status} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={p.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Hidden helper so toPercent appears used in IDE for any future col addition */}
      <span className="sr-only">{toPercent(0)}</span>
    </section>
  );
}
