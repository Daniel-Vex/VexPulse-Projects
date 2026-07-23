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

from scrum_builder import build_scrum_structure

from scrum_client import (
    get_scrum_backlog,
    get_scrum_sprints,
    get_scrum_epics,
    get_scrum_tasks_data,
)

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
logger = logging.getLogger(__name__)

def get_today() -> datetime:
    """
    Retorna a data de referência da execução.

    Toda a geração do dashboard deve utilizar exatamente
    a mesma data, evitando diferenças caso a execução
    atravesse a meia-noite.
    """
    return datetime.today().replace(
        hour=0,
        minute=0,
        second=0,
        microsecond=0,
    )


# ---------------------------------------------------------------------------
# Per-project builder
# ---------------------------------------------------------------------------

def resolve_project_sector(project: dict) -> str:
    """
    Define o setor responsável pelo projeto.

    Prioridade:
    1. KEYWORDS informado no Bitrix;
    2. inferência a partir do nome do projeto;
    3. valor padrão "Geral".
    """
    keywords = project.get("KEYWORDS")

    if isinstance(keywords, str):
        keywords = keywords.strip()

        if keywords:
            return keywords

    if isinstance(keywords, list):
        valid_keywords = [
            str(keyword).strip()
            for keyword in keywords
            if str(keyword).strip()
        ]

        if valid_keywords:
            return valid_keywords[0]

    project_name = project.get("NAME", "")
    inferred_sector = infer_sector(project_name)

    return inferred_sector or "Geral"

def build_common_project_data(project: dict, tasks: list, today: datetime) -> dict:
    management_type = project.get("MANAGEMENT_TYPE", "traditional")

    if management_type == "scrum":
        # Projetos Scrum não utilizam tarefas-pai como fases.
        # A estrutura será formada posteriormente por backlog,
        # sprints e épicos no scrum_builder.py.
        phases_raw = []
        phases_data = []
    else:
        phases_raw, _ = identify_phases(tasks)
        phases_data = calculate_phases(phases_raw, tasks, today)

    # Tarefas-folha representam o trabalho executável.
    execution_tasks = get_leaf_tasks(tasks)

    if not execution_tasks:
        execution_tasks = tasks

    start_date, end_date = get_project_dates(project, tasks)
    last_update = get_last_activity(project, tasks)

    progress = calculate_progress(execution_tasks)
    expected = calculate_expected_progress(execution_tasks, today)
    gap = calculate_gap(progress, expected)

    task_summary = calculate_task_summary(execution_tasks, today)
    activity = calculate_activity(last_update, today)

    health = calculate_health_score(
        progress=progress,
        gap=gap,
        tasks=execution_tasks,
        phases_data=phases_data,
        days_without_update=activity["days_without_update"],
        today=today,
    )

    paused_flag = is_project_paused(execution_tasks)

    if paused_flag:
        expected = 0.0
        gap = 0.0
        health = 0.0

    risk = calculate_risk(
        gap=gap,
        overdue_count=task_summary["overdue"],
        health_score=health,
        days_without_update=activity["days_without_update"],
        progress=progress,
        tasks=execution_tasks,
        today=today,
    )

    if management_type == "scrum":
        project_description = (
            f"Projeto Scrum gerenciado via Bitrix24 — "
            f"{len(tasks)} tarefa(s)."
        )
    else:
        project_description = (
            f"Projeto tradicional gerenciado via Bitrix24 — "
            f"{len(tasks)} tarefa(s) em {len(phases_raw)} fase(s)."
        )

    return {
        "project_id": project["ID"],
        "name": project["NAME"],
        "management_type": management_type,
        "sector": resolve_project_sector(project),
        "start_date": (
            start_date.strftime("%Y-%m-%d")
            if start_date
            else None
        ),
        "end_date": (
            end_date.strftime("%Y-%m-%d")
            if end_date
            else None
        ),

        "progress": round(progress, 4),
        "expected_progress": round(expected, 4),
        "gap": round(gap, 4) if gap is not None else None,

        "tasks": task_summary,
        "phases": phases_data,
        "activity": activity,
        "risk": risk,

        "health_score": health,
        "status": determine_status(
            health,
            is_paused=paused_flag,
        ),

        "description": project_description,
    }

def build_project_data(project: dict, tasks: list, today: datetime) -> dict:
    common_data = build_common_project_data(project, tasks, today)

    if project.get("MANAGEMENT_TYPE", "traditional") == "scrum":
        common_data["scrum"] = build_scrum_data(project, tasks)
    else:
        common_data["scrum"] = None

    return common_data


def build_scrum_data(project: dict, tasks: list) -> dict:
    """
    Busca a estrutura Scrum real do projeto no Bitrix24 e transforma
    os dados brutos no contrato utilizado pelo dashboard.

    Fluxo:

    Projeto
        -> Backlog
        -> Sprints
        -> Épicos
        -> Tarefas
    """

    group_id = str(project["ID"])
    duration_seconds = project.get("SCRUM_SPRINT_DURATION")

    try:
        backlog = get_scrum_backlog(group_id)
        sprints = get_scrum_sprints(group_id)
        epics = get_scrum_epics(group_id)
        scrum_tasks = get_scrum_tasks_data(tasks)

        return build_scrum_structure(
            project=project,
            tasks=tasks,
            backlog=backlog,
            sprints=sprints,
            epics=epics,
            scrum_tasks=scrum_tasks,
        )

    except Exception as error:
        print(
            f"[SCRUM] Não foi possível carregar os dados Scrum "
            f"do projeto {group_id}: {error}"
        )

        return {
            "master_id": project.get("SCRUM_MASTER_ID"),
            "owner_id": project.get("SCRUM_OWNER_ID"),
            "sprint_duration_seconds": duration_seconds,
            "sprint_duration_days": (
                round(duration_seconds / 86400, 1)
                if duration_seconds
                else None
            ),
            "task_responsible_mode": project.get(
                "SCRUM_TASK_RESPONSIBLE"
            ),
            "current_sprint": None,
            "backlog": None,
            "planned_sprints": [],
            "completed_sprints": [],
            "epics": [],
            "unassigned_tasks": [],
            "velocity": None,
            "summary": {
                "total_tasks": len(tasks),
                "backlog_tasks": 0,
                "current_sprint_tasks": 0,
                "unassigned_tasks": len(tasks),
            },
            "error": str(error),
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


def build_alerts(projects_data: list, today_str: str) -> dict:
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
            for p in projects_data if p["end_date"] and p["end_date"] < today_str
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
    today = get_today()
    today_str = today.strftime("%Y-%m-%d")
    projects = get_projects()
    tasks = get_tasks()

    tasks_by_project = group_tasks_by_project(tasks)

    projects_data = [
        build_project_data(
            project,
            tasks_by_project.get(project["ID"], []),
            today,
        )
        for project in projects
    ]

    # Mais críticos primeiro
    projects_data.sort(key=lambda project: project["health_score"])

    return {
        "generated_at": datetime.now().isoformat(),
        "summary": build_summary(projects_data),
        "projects": projects_data,
        "alerts": build_alerts(projects_data, today_str),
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