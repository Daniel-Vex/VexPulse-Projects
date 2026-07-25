import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { ProjectStatus } from "@/types/dashboard";
import { cn } from "@/lib/utils";

export function HealthScoreBadge({
  score,
  status,
  className,
}: {
  score: number;
  status: ProjectStatus;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, score));

  // Faixas conforme regra de negócio:
  // > 80 → Saudável | 60–80 → Atenção | < 60 → Crítico
  const map = {
    healthy: {
      text: "text-vexnet-teal",
      bg: "bg-vexnet-teal",
      label: "Saudável",
    },
    attention: {
      text: "text-vexnet-orange",
      bg: "bg-vexnet-orange",
      label: "Atenção",
    },
    critical: {
      text: "text-vexnet-red",
      bg: "bg-vexnet-red",
      label: "Crítico",
    },
    paused: {
      text: "text-slate-600",
      bg: "bg-slate-500",
      label: "Em espera",
    },
  } as const;

  const { text, bg, label } = map[status as keyof typeof map] ?? map.attention;

  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className={cn("flex items-center gap-2 cursor-help", className)}>
            <span className={cn("text-sm font-semibold tabular-nums", text)}>
              {Math.round(score)}
            </span>
            <div className="relative h-1.5 w-12 overflow-hidden rounded-full bg-muted">
              <div className={cn("h-full rounded-full", bg)} style={{ width: `${pct}%` }} />
            </div>
            <span className={cn("text-xs font-medium", text)}>{label}</span>
          </div>
        </TooltipTrigger>

        <TooltipContent>
          <div className="text-xs space-y-1">
            <div><strong>Health Score</strong></div>
            <div>Indicador da saúde do projeto, composto por:</div>
            <div className="pt-1">• 35% Cronograma (Gap)</div>
            <div>• 25% Progresso real</div>
            <div>• 25% Tarefas atrasadas</div>
            <div>• 15% Atividade recente</div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
