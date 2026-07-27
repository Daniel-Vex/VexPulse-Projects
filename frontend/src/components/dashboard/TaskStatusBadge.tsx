interface TaskStatusBadgeProps {
  status: string;
  isOverdue?: boolean;
}

export function TaskStatusBadge({ status, isOverdue }: TaskStatusBadgeProps) {
  if (status === "5") {
    return (
      <span className="inline-flex items-center justify-center rounded-full bg-vexnet-teal/10 px-2.5 py-0.5 text-[11px] font-semibold text-vexnet-teal">
        Concluída
      </span>
    );
  }

  if (status === "6") {
    return (
      <span className="inline-flex items-center justify-center rounded-full bg-slate-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
        Pausada
      </span>
    );
  }

  if (isOverdue) {
    return (
      <span className="inline-flex items-center justify-center rounded-full bg-vexnet-red/10 px-2.5 py-0.5 text-[11px] font-semibold text-vexnet-red ring-1 ring-inset ring-vexnet-red/20">
        Atrasada
      </span>
    );
  }

  if (status === "2") {
    return (
      <span className="inline-flex items-center justify-center rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">
        Não iniciada
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center rounded-full bg-vexnet-blue/10 px-2.5 py-0.5 text-[11px] font-semibold text-vexnet-blue">
      Em andamento
    </span>
  );
}
