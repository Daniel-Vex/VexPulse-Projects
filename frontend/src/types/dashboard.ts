export type ManagementType = "traditional" | "scrum";
export type ProjectStatus = "healthy" | "attention" | "critical" | "paused";
export type RiskLevel = "low" | "medium" | "high";

export interface PhaseTask {
  id: string;
  title: string;
  status: string;
  deadline: string | null;
  is_overdue: boolean;
}

export interface ProjectPhase {
  name: string;
  progress: number; // 0..1
  task_count: number;
  tasks: PhaseTask[];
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

// --- Scrum -----------------------------------------------------------------

export interface ScrumStoryPoints {
  total: number;
  completed: number;
  remaining: number;
}

export interface ScrumSummary {
  total: number;
  completed: number;
  in_progress: number;
  paused: number;
  remaining: number;
  completion: number; // 0..1
  story_points: ScrumStoryPoints;
}

export interface ScrumTask {
  id: string;
  title: string;
  status: string;
  responsible_id: string | null;
  deadline: string | null;
  entity_id: string | null;
  epic_id: string | null;
  story_points: number | null;
}

export interface ScrumEpic {
  id: string;
  name: string;
  description: string | null;
  color: string;
  tasks: ScrumTask[];
  summary: ScrumSummary;
}

export type SprintStatus = "active" | "planned" | "completed";

export interface ScrumSprint {
  id: string;
  name: string;
  status: SprintStatus;
  goal: string | null;
  start_date: string | null;
  end_date: string | null;
  tasks: ScrumTask[];
  epics: ScrumEpic[];
  summary: ScrumSummary;
  progress: number; // 0..1
}

export interface ScrumBacklog {
  id: string | null;
  tasks: ScrumTask[];
  summary: ScrumSummary;
}

export interface ScrumData {
  master_id: string | null;
  owner_id: string | null;
  sprint_duration_seconds: number | null;
  sprint_duration_days: number | null;
  task_responsible_mode: string | null;
  current_sprint: ScrumSprint | null;
  planned_sprints: ScrumSprint[];
  completed_sprints: ScrumSprint[];
  backlog: ScrumBacklog | null;
  epics: ScrumEpic[];
  unassigned_tasks: ScrumTask[];
  summary: ScrumSummary;
  velocity: number | null;
}

// --- Project -----------------------------------------------------------------

export interface Project {
  project_id: string;
  name: string;
  management_type: ManagementType;
  sector: string;
  start_date: string;
  end_date: string;
  progress: number; // 0..1
  expected_progress: number; // 0..1
  gap: number; // signed
  tasks: ProjectTasks;
  phases: ProjectPhase[];
  activity: ProjectActivity;
  risk: ProjectRisk;
  health_score: number; // 0..100
  status: ProjectStatus;
  description: string;
  scrum: ScrumData | null;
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
