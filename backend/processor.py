"""
Data grouping and structural helpers.

Transforms raw Bitrix24 API lists into the shapes that kpi_calculator expects.
No scoring logic lives here — only data organisation.
"""

from datetime import datetime
from typing import Optional


# ---------------------------------------------------------------------------
# Date helpers
# ---------------------------------------------------------------------------

def parse_date(date_str: Optional[str]) -> Optional[datetime]:
    """
    Parse uma string de data para datetime.

    Suporta:
      - ISO-8601 com ou sem hora: "2025-04-01" / "2025-04-01T00:00:00"
      - ISO-8601 com timezone:    "2025-04-01T00:00:00+03:00"  (timezone ignorado)
      - Unix timestamp como str:  "1743465600"
    """
    if not date_str:
        return None
    try:
        s = str(date_str).strip()
        # Unix timestamp: string composta só de dígitos
        if s.isdigit():
            return datetime.fromtimestamp(int(s)).replace(
                hour=0, minute=0, second=0, microsecond=0
            )
        # ISO-8601: descarta hora e timezone, trabalha só com a data
        return datetime.fromisoformat(s.split("T")[0])
    except (ValueError, AttributeError, OSError):
        return None


# ---------------------------------------------------------------------------
# Task grouping
# ---------------------------------------------------------------------------

def group_tasks_by_project(tasks: list) -> dict:
    """Return {project_id: [task, ...]} for every task in the list."""
    grouped = {}
    for task in tasks:
        pid = task["GROUP_ID"]
        grouped.setdefault(pid, []).append(task)
    return grouped


def identify_phases(project_tasks: list) -> tuple:
    """
    Split project tasks into phases and execution tasks.

    Phases   = tasks with no PARENT_ID  (milestones / containers)
    Children = tasks with a PARENT_ID   (work items inside a phase)
    """
    phases   = [t for t in project_tasks if not t.get("PARENT_ID")]
    children = [t for t in project_tasks if t.get("PARENT_ID")]
    return phases, children


def build_children_map(tasks: list) -> dict:
    children_map = {}
    for task in tasks:
        parent_id = task.get("PARENT_ID")
        if parent_id:
            children_map.setdefault(parent_id, []).append(task)
    return children_map


def get_descendants(task_id: str, children_map: dict, visited: Optional[set] = None) -> list:
    """
    Retorna todos os descendentes de uma tarefa de forma recursiva.

    `visited` previne loop infinito caso haja referência circular nos dados
    do Bitrix (ex: tarefa A é pai de B e B é pai de A).
    """
    if visited is None:
        visited = set()
    if task_id in visited:
        return []
    visited.add(task_id)

    descendants = []
    for child in children_map.get(task_id, []):
        descendants.append(child)
        descendants.extend(get_descendants(child["ID"], children_map, visited))
    return descendants


def get_leaf_tasks(tasks: list) -> list:
    """Retorna apenas tarefas que não são pai de nenhuma outra na lista."""
    parent_ids = {t.get("PARENT_ID") for t in tasks if t.get("PARENT_ID")}
    return [t for t in tasks if t["ID"] not in parent_ids]


def get_phase_children(phase_id: str, child_tasks: list) -> list:
    """Return all child tasks that belong to the given phase."""
    return [t for t in child_tasks if t.get("PARENT_ID") == phase_id]


# ---------------------------------------------------------------------------
# Project metadata helpers
# ---------------------------------------------------------------------------

_SECTOR_MAP = {
    "TI":  "TI",
    "FIN": "Financeiro",
    "RH":  "RH",
    "COM": "Comercial",
    "NOC": "NOC",
    "SAC": "SAC",
    "CX":  "CX",
    "PRO": "Processos",
}


def infer_sector(project_name: str) -> str:
    """Extrai o setor do padrão VEXNET-{SETOR}-{NOME}-{NUM}."""
    parts = project_name.split("-")
    if len(parts) >= 3 and parts[0].upper() == "VEXNET":
        sector_code = parts[1].upper()
        return _SECTOR_MAP.get(sector_code, sector_code)
    return "Geral"


def get_project_dates(project: dict, tasks: list) -> tuple:
    """
    Define as datas do projeto.

    Prioridade:
    1. Datas oficiais do projeto, quando existirem;
    2. Data de criação do grupo/projeto como início;
    3. Maior prazo das tarefas como término.
    """

    start = parse_date(project.get("PROJECT_DATE_START"))
    end = parse_date(project.get("PROJECT_DATE_FINISH"))

    if not start:
        start = parse_date(project.get("DATE_CREATE"))

    if not end:
        deadlines = [
            parse_date(task.get("DEADLINE"))
            for task in tasks
            if task.get("DEADLINE")
        ]

        valid_deadlines = [date for date in deadlines if date]
        end = max(valid_deadlines) if valid_deadlines else None

    return start, end


def get_last_activity(project: dict, tasks: list) -> Optional[datetime]:
    """
    Retorna a data de atividade mais recente entre o projeto e suas tarefas.
    Usa DATE_ACTIVITY do projeto e ACTIVITY_DATE das tarefas.
    Tarefas sem ACTIVITY_DATE (None) são ignoradas — não mascaram staleness.
    """
    dates = []

    project_activity = parse_date(project.get("DATE_ACTIVITY"))
    if project_activity:
        dates.append(project_activity)

    task_dates = [
        parse_date(t.get("ACTIVITY_DATE"))
        for t in tasks
        if t.get("ACTIVITY_DATE")
    ]
    dates.extend(d for d in task_dates if d)

    return max(dates) if dates else None
