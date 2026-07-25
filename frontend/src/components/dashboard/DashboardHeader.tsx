import { formatDateTime } from "@/lib/dashboard-utils";
import { RefreshCw } from "lucide-react";

interface DashboardHeaderProps {
  generatedAt?: string;
}

export function DashboardHeader({ generatedAt }: DashboardHeaderProps) {
  return (
    <header className="border-b bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60 sticky top-0 z-30">
      <div className="container mx-auto flex flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:py-5">
        <div className="flex items-center gap-4">
          <img
            src="https://i.imgur.com/FxYzWsN.png"
            alt="Vexnet"
            className="h-9 w-auto md:h-10"
            loading="eager"
          />
          <div className="hidden h-10 w-px bg-border md:block" />
          <div>
            <h1 className="text-lg font-semibold leading-tight text-foreground md:text-xl">
              Dashboard de Portfólio de Projetos
            </h1>
            <p className="text-xs text-muted-foreground md:text-sm">
              Visão executiva de progresso, riscos e saúde dos projetos
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground md:text-sm">
          <RefreshCw className="h-3.5 w-3.5" aria-hidden />
          <span>
            Atualizado em <span className="font-medium text-foreground">{generatedAt ? formatDateTime(generatedAt) : "Data não informada"}</span>
          </span>
        </div>
      </div>
    </header>
  );
}
