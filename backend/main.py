"""
Dashboard orchestrator.

Usage:
    python main.py
    python main.py | jq .summary

Fetches data → groups by project → calculates KPIs → prints JSON.
"""

import os
import json
import logging
from datetime import datetime
from pathlib import Path

from bitrix_client import get_projects, get_tasks, upload_dashboard_json
from processor import (
    group_tasks_by_project,
    identify_phases,
    infer_sector,
    get_project_dates,
    get_last_activity,
    get_leaf_tasks,
)
from kpi_calculator import (
    calculate_progress,
    calculate_expected_progress,
    calculate_gap,
    calculate_task_summary,
    calculate_phases,
    calculate_activity,
    calculate_health_score,
    calculate_risk,
    determine_status,
    is_project_paused, # <--- IMPORTAÇÃO NOVA
)

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
logger = logging.getLogger(__name__)

TODAY = datetime.today().replace(hour=0, minute=0, second=0, microsecond=0)
TODAY_STR = TODAY.strftime("%Y-%m-%d")


# ---------------------------------------------------------------------------
# Per-project builder
# ---------------------------------------------------------------------------

def build_project_data(project: dict, tasks: list) -> dict:
    phases_raw, child_tasks = identify_phases(tasks)

    # Tarefas de execução (filhas) são a unidade de progresso real.
    # Fases são containers — contá-las duplicaria o trabalho.
    execution_tasks = get_leaf_tasks(tasks)
    if not execution_tasks:
        execution_tasks = tasks

    start_date, end_date = get_project_dates(project, tasks)
    last_update          = get_last_activity(project, tasks)

    progress = calculate_progress(execution_tasks)
    expected = calculate_expected_progress(execution_tasks)
    gap      = calculate_gap(progress, expected)

    task_summary = calculate_task_summary(execution_tasks)
    phases_data  = calculate_phases(phases_raw, tasks)
    activity     = calculate_activity(last_update)

    health = calculate_health_score(
        progress            = progress,
        gap                 = gap,
        tasks               = execution_tasks,
        phases_data         = phases_data,
        days_without_update = activity["days_without_update"],
    )

    # NOVO: Verifica se o projeto deve ser considerado Pausado
    paused_flag = is_project_paused(execution_tasks)
        
    if paused_flag:
        expected = 0.0  # Não esperamos mais nada dele agora
        gap = 0.0       # Zera o atraso
        health = 0.0    # Zera a pontuação (a badge cinza no React vai esconder este zero)
        # Nota: Mantemos o `progress` real intacto para saber onde parou!
    
    risk = calculate_risk(
        gap                 = gap,
        overdue_count       = task_summary["overdue"],
        health_score        = health,
        days_without_update = activity["days_without_update"],
        progress            = progress,
        tasks               = execution_tasks,
    )

    return {
        "project_id":        project["ID"],
        "name":              project["NAME"],
        "sector":            infer_sector(project["NAME"]),
        "start_date":        start_date.strftime("%Y-%m-%d") if start_date else None,
        "end_date":          end_date.strftime("%Y-%m-%d")   if end_date   else None,

        "progress":          round(progress, 4),
        "expected_progress": round(expected, 4),
        "gap":               round(gap, 4) if gap is not None else None,

        "tasks":             task_summary,
        "phases":            phases_data,
        "activity":          activity,
        "risk":              risk,

        "health_score":      health,
        # NOVO: Passamos a flag para definir se o status vira "paused" ou segue o health score
        "status":            determine_status(health, is_paused=paused_flag),

        "description": (
            f"Projeto gerenciado via Bitrix24 — "
            f"{len(tasks)} tarefas em {len(phases_raw)} fase(s)."
        ),
    }


# ---------------------------------------------------------------------------
# Portfolio-level aggregators
# ---------------------------------------------------------------------------

def build_summary(projects_data: list) -> dict:
    total = len(projects_data)
    if total == 0:
        return {}

    healthy   = sum(1 for p in projects_data if p["status"] == "healthy")
    attention = sum(1 for p in projects_data if p["status"] == "attention")
    critical  = sum(1 for p in projects_data if p["status"] == "critical")
    paused    = sum(1 for p in projects_data if p["status"] == "paused") # <--- NOVA CONTAGEM

    avg_progress = round(sum(p["progress"] for p in projects_data) / total, 2)

    projects_with_delay = sum(1 for p in projects_data if p["tasks"]["overdue"] > 0)

    return {
        "total_projects":      total,
        "healthy":             healthy,
        "attention":           attention,
        "critical":            critical,
        "paused":              paused, # <--- ADICIONADO AO RETORNO
        "average_progress":    avg_progress,
        "projects_with_delay": projects_with_delay,
    }


def build_alerts(projects_data: list) -> dict:
    return {
        "critical_projects": [
            {"project_id": p["project_id"], "name": p["name"], "health_score": p["health_score"]}
            for p in projects_data if p["status"] == "critical"
        ],
        "overdue_projects": [
            {"project_id": p["project_id"], "name": p["name"], "overdue_tasks": p["tasks"]["overdue"]}
            for p in projects_data if p["tasks"]["overdue"] > 0
        ],
        "inactive_projects": [
            {"project_id": p["project_id"], "name": p["name"], "days_without_update": p["activity"]["days_without_update"]}
            for p in projects_data if p["activity"]["days_without_update"] > 14
        ],
        "overdue_deadline_projects": [
            {"project_id": p["project_id"], "name": p["name"], "end_date": p["end_date"]}
            for p in projects_data if p["end_date"] and p["end_date"] < TODAY_STR
        ],
        # <--- NOVO ALERTA PARA A LISTA DO DASHBOARD
        "paused_projects": [
            {"project_id": p["project_id"], "name": p["name"]}
            for p in projects_data if p["status"] == "paused"
        ],
    }


# ---------------------------------------------------------------------------
# Main entry point
# ---------------------------------------------------------------------------

def build_dashboard_json() -> dict:
    projects = get_projects()
    tasks    = get_tasks()

    tasks_by_project = group_tasks_by_project(tasks)

    projects_data = [
        build_project_data(project, tasks_by_project.get(project["ID"], []))
        for project in projects
    ]

    # Mais críticos primeiro
    projects_data.sort(key=lambda p: p["health_score"])

    return {
        "generated_at": datetime.now().isoformat(),
        "summary":  build_summary(projects_data),
        "projects": projects_data,
        "alerts":   build_alerts(projects_data),
    }


if __name__ == "__main__":
    dashboard = build_dashboard_json()
    output    = json.dumps(dashboard, indent=2, ensure_ascii=False)

    backend_dir    = Path(__file__).resolve().parent
    output_path    = backend_dir / "dashboard_output.json"
    output_path.write_text(output, encoding="utf-8")
    logger.info("dashboard_output.json salvo em %s", output_path)

    folder_id = os.getenv("BITRIX_DRIVE_FOLDER_ID")
    if folder_id:
        try:
            upload_dashboard_json(output, folder_id=folder_id)
            logger.info("JSON enviado para o Drive do Bitrix24 com sucesso.")
        except Exception as e:
            logger.error("Erro ao enviar para o Bitrix24: %s", e)
    else:
        logger.warning("BITRIX_DRIVE_FOLDER_ID não configurado — upload ignorado.")