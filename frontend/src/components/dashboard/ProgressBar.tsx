import { cn } from "@/lib/utils";
import { toPercent, toPercentNumber } from "@/lib/dashboard-utils";

interface ProgressBarProps {
  value: number; // 0..1
  showLabel?: boolean;
  colorClass?: string; // tailwind bg-* class
  className?: string;
  trackClass?: string;
}

export function ProgressBar({
  value,
  showLabel = true,
  colorClass = "bg-vexnet-blue",
  className,
  trackClass,
}: ProgressBarProps) {
  const pct = toPercentNumber(value);
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn("relative h-2 flex-1 overflow-hidden rounded-full bg-muted", trackClass)}>
        <div
          className={cn("h-full rounded-full transition-all", colorClass)}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="w-10 text-right text-xs font-medium tabular-nums text-foreground">
          {toPercent(value)}
        </span>
      )}
    </div>
  );
}
