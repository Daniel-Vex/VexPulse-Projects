from __future__ import annotations

from typing import Any


def _normalize_id(value: Any) -> str | None:
    """
    Normaliza identificadores vindos do Bitrix.

    A API pode retornar IDs como inteiro ou string.
    """
    if value is None:
        return None

    normalized = str(value).strip()

    return normalized or None


def _get_value(data: dict | None, *keys: str, default=None):
    """
    Obtém um campo aceitando diferentes convenções do Bitrix.

    Exemplos:
        entityId
        ENTITY_ID
        entity_id
    """
    if not data:
        return default

    for key in keys:
        if key in data:
            return data[key]

    return default


def _normalize_sprint(sprint: dict) -> dict:
    return {
        "id": _normalize_id(
            _get_value(
                sprint,
                "id",
                "ID",
            )
        ),
        "name": _get_value(
            sprint,
            "name",
            "NAME",
            default="Sprint sem nome",
        ),
        "status": _get_value(
            sprint,
            "status",
            "STATUS",
        ),
        "goal": _get_value(
            sprint,
            "goal",
            "GOAL",
        ),
        "start_date": _get_value(
            sprint,
            "dateStart",
            "DATE_START",
        ),
        "end_date": _get_value(
            sprint,
            "dateEnd",
            "DATE_END",
        ),
    }


def _normalize_epic(epic: dict) -> dict:
    return {
        "id": _normalize_id(
            _get_value(
                epic,
                "id",
                "ID",
            )
        ),
        "name": _get_value(
            epic,
            "name",
            "NAME",
            default="Épico sem nome",
        ),
        "description": _get_value(
            epic,
            "description",
            "DESCRIPTION",
        ),
        "color": _get_value(
            epic,
            "color",
            "COLOR",
        ),
        "tasks": [],
    }


def _normalize_task(
    task: dict,
    scrum_data: dict | None,
) -> dict:
    scrum_data = scrum_data or {}

    return {
        "id": _normalize_id(task.get("ID")),
        "title": task.get("TITLE"),
        "status": task.get("STATUS"),
        "responsible_id": _normalize_id(
            task.get("RESPONSIBLE_ID")
        ),
        "deadline": task.get("DEADLINE"),
        "entity_id": normalize_optional_id(
            scrum_data.get("entityId")
        ),
        "epic_id": normalize_optional_id(
            scrum_data.get("epicId")
        ),
        "story_points": normalize_story_points(
            scrum_data.get("storyPoints")
        ),
    }

def normalize_optional_id(value):
    """
    Normaliza identificadores opcionais retornados pelo Bitrix.

    Valores como None, string vazia e zero representam ausência
    de associação.
    """

    if value in (None, "", 0, "0"):
        return None

    return str(value)

def normalize_story_points(value):
    """
    Converte Story Points para número quando houver valor válido.
    """

    if value in (None, ""):
        return None

    try:
        number = float(value)
    except (TypeError, ValueError):
        return None

    if number.is_integer():
        return int(number)

    return number


def _summarize_tasks(tasks: list[dict]) -> dict:
    completed_statuses = {"5", 5}
    in_progress_statuses = {"3", 3}
    paused_statuses = {"6", 6}

    completed = 0
    in_progress = 0
    paused = 0

    total_story_points = 0.0
    completed_story_points = 0.0

    for task in tasks:
        status = task.get("status")

        if status in completed_statuses:
            completed += 1

        elif status in in_progress_statuses:
            in_progress += 1

        elif status in paused_statuses:
            paused += 1

        story_points = task.get("story_points")

        if isinstance(story_points, (int, float)):
            total_story_points += story_points

            if status in completed_statuses:
                completed_story_points += story_points

    total = len(tasks)
    remaining = total - completed

    completion = (
        completed / total
        if total
        else 0.0
    )

    return {
        "total": total,
        "completed": completed,
        "in_progress": in_progress,
        "paused": paused,
        "remaining": remaining,
        "completion": round(completion, 4),
        "story_points": {
            "total": total_story_points,
            "completed": completed_story_points,
            "remaining": total_story_points - completed_story_points,
        },
    }


def build_scrum_structure(
    project: dict,
    tasks: list[dict],
    backlog: dict | None,
    sprints: list[dict],
    epics: list[dict],
    scrum_tasks: dict[str, dict | None],
) -> dict:
    """
    Monta a estrutura Scrum sem realizar chamadas externas.

    scrum_tasks deve seguir o formato:

        {
            "123": {
                "entityId": 10,
                "epicId": 5,
                "storyPoints": 3,
            }
        }
    """

    duration_seconds = project.get("SCRUM_SPRINT_DURATION")

    duration_days = (
        round(duration_seconds / 86400, 1)
        if duration_seconds
        else None
    )

    normalized_backlog_id = _normalize_id(
        _get_value(
            backlog,
            "id",
            "ID",
        )
    )

    normalized_sprints = [
        {
            **_normalize_sprint(sprint),
            "tasks": [],
            "epics": [],
        }
        for sprint in sprints
    ]

    sprint_map = {
        sprint["id"]: sprint
        for sprint in normalized_sprints
        if sprint["id"] is not None
    }

    normalized_epics = [
        _normalize_epic(epic)
        for epic in epics
    ]

    epic_map = {
        epic["id"]: epic
        for epic in normalized_epics
        if epic["id"] is not None
    }

    backlog_tasks: list[dict] = []
    unassigned_tasks: list[dict] = []
    normalized_tasks: list[dict] = []

    for task in tasks:
        task_id = _normalize_id(task.get("ID"))
        scrum_data = scrum_tasks.get(task_id)

        normalized_task = _normalize_task(
            task,
            scrum_data,
        )

        normalized_tasks.append(normalized_task)

        entity_id = normalized_task["entity_id"]
        epic_id = normalized_task["epic_id"]

        if entity_id == normalized_backlog_id:
            backlog_tasks.append(normalized_task)

        elif entity_id in sprint_map:
            sprint_map[entity_id]["tasks"].append(
                normalized_task
            )

        else:
            unassigned_tasks.append(normalized_task)

        if epic_id in epic_map:
            epic_map[epic_id]["tasks"].append(
                normalized_task
            )

    for sprint in normalized_sprints:
        sprint["summary"] = _summarize_tasks(
            sprint["tasks"]
        )

        sprint["progress"] = sprint["summary"]["completion"]

        sprint_epic_ids = {
            task["epic_id"]
            for task in sprint["tasks"]
            if task.get("epic_id")
        }

        sprint["epics"] = []

        for epic_id, epic in epic_map.items():
            if epic_id not in sprint_epic_ids:
                continue

            sprint_epic_tasks = [
                task
                for task in epic["tasks"]
                if task.get("entity_id") == sprint["id"]
            ]

            sprint["epics"].append(
                {
                    **epic,
                    "tasks": sprint_epic_tasks,
                    "summary": _summarize_tasks(
                        sprint_epic_tasks
                    ),
                }
            )

    backlog_data = {
        "id": normalized_backlog_id,
        "tasks": backlog_tasks,
        "summary": _summarize_tasks(backlog_tasks),
    }

    current_sprint = next(
        (
            sprint
            for sprint in normalized_sprints
            if sprint.get("status") == "active"
        ),
        None,
    )

    planned_sprints = [
        sprint
        for sprint in normalized_sprints
        if sprint.get("status") == "planned"
    ]

    completed_sprints = [
        sprint
        for sprint in normalized_sprints
        if sprint.get("status") == "completed"
    ]

    for epic in normalized_epics:
        epic["summary"] = _summarize_tasks(
            epic["tasks"]
        )

    return {
        "master_id": project.get("SCRUM_MASTER_ID"),
        "owner_id": project.get("SCRUM_OWNER_ID"),
        "sprint_duration_seconds": duration_seconds,
        "sprint_duration_days": duration_days,
        "task_responsible_mode": project.get(
            "SCRUM_TASK_RESPONSIBLE"
        ),
        "current_sprint": current_sprint,
        "planned_sprints": planned_sprints,
        "completed_sprints": completed_sprints,
        "backlog": backlog_data,
        "epics": normalized_epics,
        "unassigned_tasks": unassigned_tasks,
        "summary": _summarize_tasks(normalized_tasks),
        "velocity": None,
    }