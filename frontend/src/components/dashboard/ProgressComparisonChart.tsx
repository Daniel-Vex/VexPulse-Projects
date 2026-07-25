import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis, LabelList } from "recharts";
import type { Project } from "@/types/dashboard";

interface ProgressComparisonChartProps {
  projects: Project[];
}

export function ProgressComparisonChart({ projects }: ProgressComparisonChartProps) {
  
  // Função auxiliar para calcular a média de um grupo específico de projetos
  const getMetrics = (statusFilter: (p: Project) => boolean) => {
    const filtered = projects.filter(statusFilter);
    if (filtered.length === 0) return { Real: 0, Esperado: 0 };
    
    const avgReal = filtered.reduce((acc, p) => acc + p.progress, 0) / filtered.length;
    // Gap = Real - Esperado, logo: Esperado = Real - Gap
    const avgExpected = filtered.reduce((acc, p) => acc + (p.progress - p.gap), 0) / filtered.length;
    
    return {
      Real: Math.round(avgReal * 100),
      Esperado: Math.round(avgExpected * 100)
    };
  };

  // Calcula as médias agrupando pelas notas do Health Score
  const saudaveis = getMetrics(p => p.health_score >= 75);
  const atencao = getMetrics(p => p.health_score >= 55 && p.health_score < 75);
  const criticos = getMetrics(p => p.health_score < 55);

  const chartData = [
    { name: "Saudáveis", ...saudaveis },
    { name: "Atenção", ...atencao },
    { name: "Críticos", ...criticos },
  ];

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-card h-full flex flex-col">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-foreground">Progresso real vs. esperado (Por Status)</h3>
        <p className="text-sm text-muted-foreground">Média do ritmo de entrega agrupada pela saúde dos projetos</p>
      </div>
      
      <div className="flex-1 w-full min-h-[250px] mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 25, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 13, fontWeight: 500 }} 
              stroke="hsl(var(--muted-foreground))" 
            />
            <YAxis 
              type="number" 
              domain={[0, 100]} 
              tick={{ fontSize: 12 }} 
              stroke="hsl(var(--muted-foreground))" 
            />
            <Tooltip
              cursor={{ fill: "hsl(var(--muted)/0.4)" }}
              contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))" }}
              formatter={(value: number) => [`${value}%`, undefined]}
            />
            <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />
            
            {/* Barra de Progresso Real */}
            <Bar dataKey="Real" fill="#1e3a8a" radius={[4, 4, 0, 0]} barSize={40}>
              <LabelList 
                dataKey="Real" 
                position="top" 
                formatter={(val: number) => `${val}%`}
                style={{ fill: "#1e3a8a", fontSize: 12, fontWeight: 600 }} 
              />
            </Bar>
            
            {/* Barra de Progresso Esperado */}
            <Bar dataKey="Esperado" fill="#60a5fa" radius={[4, 4, 0, 0]} barSize={40}>
              <LabelList 
                dataKey="Esperado" 
                position="top" 
                formatter={(val: number) => `${val}%`}
                style={{ fill: "#60a5fa", fontSize: 12, fontWeight: 600 }} 
              />
            </Bar>

          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}