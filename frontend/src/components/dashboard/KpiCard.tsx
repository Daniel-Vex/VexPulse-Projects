import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import React from "react";

type Tone = "primary" | "teal" | "orange" | "red" | "light-blue";

const toneStyles: Record<Tone, { bar: string; iconBg: string; iconText: string }> = {
  primary: { bar: "bg-vexnet-blue", iconBg: "bg-vexnet-blue/10", iconText: "text-vexnet-blue" },
  teal: { bar: "bg-vexnet-teal", iconBg: "bg-vexnet-teal/10", iconText: "text-vexnet-teal" },
  orange: { bar: "bg-vexnet-orange", iconBg: "bg-vexnet-orange/15", iconText: "text-vexnet-orange" },
  red: { bar: "bg-vexnet-red", iconBg: "bg-vexnet-red/10", iconText: "text-vexnet-red" },
  "light-blue": { bar: "bg-vexnet-light-blue", iconBg: "bg-vexnet-light-blue/15", iconText: "text-vexnet-blue" },
};

interface KpiCardProps {
  label: string;
  value: React.ReactNode;
  icon: LucideIcon;
  tone: Tone;
  description?: string;
  tooltip?: React.ReactNode; // <-- NOVO: Agora aceita HTML/React formatado
}

export function KpiCard({ label, value, icon: Icon, tone, description, tooltip }: KpiCardProps) {
  const t = toneStyles[tone];

  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="group relative overflow-hidden rounded-2xl border bg-card shadow-card transition-all hover:shadow-elevated cursor-help">
            <div className={cn("absolute inset-x-0 top-0 h-1", t.bar)} />
            <div className="flex items-start justify-between gap-3 p-5">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
                <div className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{value}</div>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
              <div className={cn("rounded-xl p-2.5", t.iconBg)}>
                <Icon className={cn("h-5 w-5", t.iconText)} aria-hidden />
              </div>
            </div>
          </div>
        </TooltipTrigger>

        {tooltip && (
          <TooltipContent className="max-w-sm p-3">
            {tooltip}
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}