import { useEffect, useState } from "react";
import { fetchDashboard } from "@/data/dashboardData";
import type { DashboardData, Project } from "@/types/dashboard";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KpiGrid } from "@/components/dashboard/KpiGrid";
import { FocusSection } from "@/components/dashboard/FocusSection";
import { ProjectsTable } from "@/components/dashboard/ProjectsTable";
import { ProjectDetailSheet } from "@/components/dashboard/ProjectDetailSheet";
import { StatusDonutChart } from "@/components/dashboard/StatusDonutChart";
import { ProgressComparisonChart } from "@/components/dashboard/ProgressComparisonChart";
import { HealthRankingChart } from "@/components/dashboard/HealthRankingChart";

const Index = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selected, setSelected] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetchDashboard()
      .then((dashboard) => {
        setData(dashboard);
        setError(null);
      })
      .catch(() => {
        setError("Não foi possível carregar os dados do dashboard.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleSelect = (p: Project) => {
    setSelected(p);
    setOpen(true);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        Carregando dashboard...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center text-destructive">
        {error || "Não foi possível carregar os dados do dashboard."}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader generatedAt={data.generated_at} />

      <main className="container mx-auto space-y-6 px-4 py-6 md:py-8">
        <KpiGrid summary={data.summary} projects={data.projects} />

        <FocusSection alerts={data.alerts} projects={data.projects} onSelect={handleSelect} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <StatusDonutChart summary={data.summary} />
          <div className="lg:col-span-2">
            <ProgressComparisonChart projects={data.projects} />
          </div>
        </div>

        <ProjectsTable projects={data.projects} onSelect={handleSelect} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <HealthRankingChart projects={data.projects} />
          {(() => {
            const delayed = data.projects.filter((p) => p.gap !== null && p.gap < -0.1 && p.status !== "paused").length;
            const inactive = data.projects.filter((p) => p.activity.days_without_update > 7 && p.status !== "paused").length;
            const overdueTasks = data.projects.reduce((sum, p) => sum + p.tasks.overdue, 0);
            
            // NOVO: Captura os projetos pausados do summary
            const pausedProjects = data.summary.paused || 0;

            const causes: string[] = [];
            if (delayed > 0) causes.push(`${delayed} projeto(s) com atraso vs. cronograma`);
            if (overdueTasks > 0) causes.push(`${overdueTasks} tarefa(s) atrasada(s) no portfólio`);
            if (inactive > 0) causes.push(`${inactive} projeto(s) com baixa atividade (>7 dias)`);
            
            // NOVO: Adiciona a causa de pausa se existirem projetos parados
            if (pausedProjects > 0) causes.push(`${pausedProjects} projeto(s) em pausa/adiado(s)`);

            return (
              <div className="rounded-2xl border bg-gradient-primary p-6 text-vexnet-blue-foreground shadow-card">
                <h3 className="text-sm font-semibold uppercase tracking-wide opacity-80">Insight executivo</h3>
                <p className="mt-2 text-2xl font-semibold leading-snug">
                  {data.summary.critical > 0
                    ? `${data.summary.critical} projeto(s) crítico(s) demandam intervenção imediata.`
                    : "Nenhum projeto em estado crítico no momento."}
                </p>
                <p className="mt-2 text-sm opacity-90">
                  Progresso médio do portfólio: {Math.round(data.summary.average_progress * 100)}%.{" "}
                  {data.summary.projects_with_delay} projeto(s) com algum tipo de atraso.
                </p>
                {causes.length > 0 && (
                  <div className="mt-4 border-t border-white/20 pt-3">
                    <p className="text-xs font-semibold uppercase tracking-wide opacity-80">Causas principais</p>
                    <ul className="mt-2 space-y-1.5 text-sm opacity-95">
                      {causes.map((c) => (
                        <li key={c} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/80" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        <footer className="pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Vexnet · Dashboard de Portfólio de Projetos
        </footer>
      </main>

      <ProjectDetailSheet project={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default Index;