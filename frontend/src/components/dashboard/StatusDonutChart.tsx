import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { DashboardSummary } from "@/types/dashboard";

interface StatusDonutChartProps {
  summary: DashboardSummary;
}

export function StatusDonutChart({ summary }: StatusDonutChartProps) {
  // Agora exibe as 4 categorias (Saudáveis, Atenção, Pausados, Críticos)
  const data = [
    { name: "Saudáveis", value: summary.healthy || 0, color: "#09BBB5" },
    { name: "Atenção", value: summary.attention || 0, color: "#FFAB57" },
    { name: "Pausados", value: summary.paused || 0, color: "#64748b" }, // <-- Nova cor Cinza
    { name: "Críticos", value: summary.critical || 0, color: "#FF5757" },
  ];
  
  const allZero = data.every((d) => d.value === 0);
  
  // renderData é usado para não bugar o gráfico quando todos os valores são 0
  const renderData = allZero
    ? data.map((d) => ({ ...d, value: 1, _placeholder: true }))
    : data;

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-card">
      <h3 className="text-sm font-semibold text-foreground">Distribuição por status</h3>
      <p className="text-xs text-muted-foreground">Total: {summary.total_projects} projeto(s)</p>
      <div className="mt-3 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={renderData} // Usando o renderData aqui para proteção de zerados!
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              labelLine={!allZero} // Só mostra a linha se tiver dados
              label={({ value, percent, _placeholder }) => {
                // Não mostra o label flutuante se o valor for 0 ou placeholder (Deixa o visual limpo)
                if (_placeholder || value === 0) return null;
                return `${value} (${(percent * 100).toFixed(0)}%)`;
              }}
            >
              {renderData.map((entry: any, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  // Se for placeholder, pinta de cinza clarinho
                  fill={entry._placeholder ? "hsl(var(--muted))" : entry.color} 
                />
              ))}
            </Pie>
            {!allZero && (
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
            )}
            <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}