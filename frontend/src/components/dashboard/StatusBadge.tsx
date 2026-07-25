import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types/dashboard";
import { translateStatus } from "@/lib/dashboard-utils";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";
import { TooltipPortal } from "@radix-ui/react-tooltip"; // <-- IMPORTAÇÃO DIRETA

const styles: Record<ProjectStatus, string> = {
  healthy: "bg-vexnet-teal/10 text-vexnet-teal ring-1 ring-inset ring-vexnet-teal/30",
  attention: "bg-vexnet-orange/15 text-vexnet-orange ring-1 ring-inset ring-vexnet-orange/30",
  critical: "bg-vexnet-red/10 text-vexnet-red ring-1 ring-inset ring-vexnet-red/30",
  paused: "bg-slate-200/50 text-slate-700 ring-1 ring-inset ring-slate-400/50",
};

const statusDescription: Record<ProjectStatus, string> = {
  healthy: "Projeto com boa evolução e sem riscos relevantes",
  attention: "Projeto com desvios que exigem acompanhamento",
  critical: "Projeto com alto risco ou necessidade de intervenção imediata",
  paused: "Projeto temporariamente pausado ou em espera",
};

export function StatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold cursor-help whitespace-nowrap",
            styles[status],
            className,
          )}
        >
          <span
            className={cn("h-1.5 w-1.5 rounded-full", {
              "bg-vexnet-teal": status === "healthy",
              "bg-vexnet-orange": status === "attention",
              "bg-vexnet-red": status === "critical",
              "bg-slate-500": status === "paused",
            })}
          />
          {translateStatus(status)}
        </span>
      </TooltipTrigger>

      {/* ENVOLVEMOS COM O PORTAL */}
      <TooltipPortal>
        <TooltipContent side="top" align="center" className="z-[9999]">
          <div className="text-xs">
            {statusDescription[status]}
          </div>
        </TooltipContent>
      </TooltipPortal>
    </Tooltip>
  );
}