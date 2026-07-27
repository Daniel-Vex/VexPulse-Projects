import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "blue" | "teal" | "lblue" | "red" | "slate";

const styles: Record<Tone, string> = {
  blue: "bg-vexnet-blue/10 text-vexnet-blue",
  teal: "bg-vexnet-teal/10 text-vexnet-teal",
  lblue: "bg-vexnet-light-blue/15 text-vexnet-blue",
  red: "bg-vexnet-red/10 text-vexnet-red",
  slate: "bg-slate-500/10 text-slate-600",
};

interface TaskStatProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  tone: Tone;
}

export function TaskStat({ label, value, icon: Icon, tone }: TaskStatProps) {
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
