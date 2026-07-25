import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Project } from "@/types/dashboard";
import { healthColor } from "@/lib/dashboard-utils";

interface HealthRankingChartProps {
  projects: Project[];
}

export function HealthRankingChart({ projects }: HealthRankingChartProps) {
  const activeProjects = projects.filter(p => p.status !== "paused");
  const data = [...activeProjects]
    .sort((a, b) => a.health_score - b.health_score)
    .slice(0, 6)
    .map((p) => ({
      name: p.name.length > 18 ? p.name.slice(0, 18) + "…" : p.name,
      score: Math.round(p.health_score),
      color: healthColor(p.health_score).hex,
    }));

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground">Ranking por menor Health Score</h3>
      <p className="text-xs text-muted-foreground">Projetos que exigem mais atenção</p>
      <div className="mt-3 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 8, right: 24, bottom: 8, left: 8 }}>
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
            <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 12,
                fontSize: 12,
              }}
            />
            <Bar dataKey="score" radius={[0, 6, 6, 0]}>
              {data.map((d, i) => (
                <Cell key={i} fill={d.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
