import type { ProjectStatus, RiskLevel } from "@/types/dashboard";

/** Converte decimal 0–1 em string percentual: 0.4125 -> "41%". */
export function toPercent(value: number, digits = 0): string {
  if (value === null || value === undefined || isNaN(value)) return "—";
  return `${(value * 100).toFixed(digits)}%`;
}

/** Converte decimal 0–1 em número percentual (para barras/charts). */
export function toPercentNumber(value: number): number {
  if (value === null || value === undefined || isNaN(value)) return 0;
  return Math.max(0, Math.min(100, value * 100));
}

/** Percentual com sinal explícito: 0.05 -> "+5%", -0.43 -> "-43%". */
export function toSignedPercent(value: number, digits = 0): string {
  if (value === null || value === undefined || isNaN(value)) return "—";
  const pct = value * 100;
  const sign = pct > 0 ? "+" : "";
  return `${sign}${pct.toFixed(digits)}%`;
}

/** Traduz status do projeto para pt-BR. */
export function translateStatus(status: ProjectStatus): string {
  switch (status) {
    case "healthy":
      return "Saudável";
    case "attention":
      return "Atenção";
    case "critical":
      return "Crítico";
    case "paused":
      return "Pausado";
    default:
      return status;
  }
}

/** Traduz nível de risco para pt-BR. */
export function translateRisk(level: RiskLevel): string {
  switch (level) {
    case "low":
      return "Baixo";
    case "medium":
      return "Médio";
    case "high":
      return "Alto";
    default:
      return level;
  }
}

/** Retorna o nome do token de cor (Tailwind) para o status. */
export function statusColor(status: ProjectStatus): {
  bg: string;
  text: string;
  ring: string;
  hex: string;
} {
  switch (status) {
    case "healthy":
      return { bg: "bg-vexnet-teal", text: "text-vexnet-teal", ring: "ring-vexnet-teal/30", hex: "#09BBB5" };
    case "attention":
      return { bg: "bg-vexnet-orange", text: "text-vexnet-orange", ring: "ring-vexnet-orange/30", hex: "#FFAB57" };
    case "critical":
      return { bg: "bg-vexnet-red", text: "text-vexnet-red", ring: "ring-vexnet-red/30", hex: "#FF5757" };
    case "paused":
      return { bg: "bg-slate-500", text: "text-slate-600", ring: "ring-slate-500/30", hex: "#64748b" };
  }
}

/** Faixa de cor por health score. */
export function healthColor(score: number): { bg: string; text: string; hex: string; label: string } {
  if (score >= 75) return { bg: "bg-vexnet-teal", text: "text-vexnet-teal", hex: "#09BBB5", label: "Saudável" };
  if (score >= 55) return { bg: "bg-vexnet-orange", text: "text-vexnet-orange", hex: "#FFAB57", label: "Atenção" };
  return { bg: "bg-vexnet-red", text: "text-vexnet-red", hex: "#FF5757", label: "Crítico" };
}

/** Formata data ISO para dd/MM/yyyy em pt-BR. */
export function formatDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
}

/** Formata data + hora para dd/MM/yyyy HH:mm em pt-BR. */
export function formatDateTime(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
