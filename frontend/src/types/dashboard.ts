export type ProjectStatus = "healthy" | "attention" | "critical" | "paused";
export type RiskLevel = "low" | "medium" | "high";

export interface ProjectPhase {
  name: string;
  progress: number; // 0..1
  task_count: number;
}

export interface ProjectTasks {
  total: number;
  completed: number;
  in_progress: number;
  overdue: number;
  paused: number;
}

export interface ProjectActivity {
  last_update: string; // ISO date
  days_without_update: number;
}

export interface ProjectRisk {
  level: RiskLevel;
  reasons: string[];
}

export interface Project {
  project_id: string;
  name: string;
  sector: string;
  start_date: string;
  end_date: string;
  progress: number; // 0..1
  expected_progress: number; // 0..1
  gap: number; // 0..1 signed
  tasks: ProjectTasks;
  phases: ProjectPhase[];
  activity: ProjectActivity;
  risk: ProjectRisk;
  health_score: number; // 0..100
  status: ProjectStatus;
  description: string;
}

export interface DashboardSummary {
  total_projects: number;
  healthy: number;
  attention: number;
  critical: number;
  paused: number;
  average_progress: number;
  projects_with_delay: number;
}

export interface AlertCriticalProject {
  project_id: string;
  name: string;
  health_score: number;
}

export interface AlertOverdueProject {
  project_id: string;
  name: string;
  overdue_tasks: number;
}

export interface AlertInactiveProject {
  project_id: string;
  name: string;
  days_without_update: number;
}

export interface DashboardAlerts {
  critical_projects: AlertCriticalProject[];
  overdue_projects: AlertOverdueProject[];
  inactive_projects: AlertInactiveProject[];
  paused_projects: AlertInactiveProject[];
}

export interface DashboardData {
  summary: DashboardSummary;
  projects: Project[];
  alerts: DashboardAlerts;
  generated_at?: string;
}
export interface PhaseTask {
  id: string;
  title: string;
  status: string;      // <--- AQUI ESTÁ O CAMPO QUE ELE DIZ QUE NÃO EXISTE
  deadline: string | null;
  is_overdue: boolean;
}

export interface Phase {
  name: string;
  progress: number;
  task_count: number;
  tasks: PhaseTask[]; // <--- DIZEMOS QUE A FASE AGORA TEM UMA LISTA DE TAREFAS DETALHADAS
}