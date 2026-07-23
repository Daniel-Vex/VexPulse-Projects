from datetime import datetime

import main

from kpi_calculator import (
    calculate_progress,
    calculate_task_summary,
    is_overdue,
)


FIXED_TODAY = datetime(2026, 7, 18)


def make_project(
    *,
    project_id: str = "100",
    name: str = "VEXNET-PRO-TESTE-001",
    management_type: str = "traditional",
    keywords: str = "processos",
) -> dict:

    return {
        "ID": project_id,
        "NAME": name,
        "MANAGEMENT_TYPE": management_type,
        "KEYWORDS": keywords,
        "PROJECT_DATE_START": "2026-03-01",
        "PROJECT_DATE_FINISH": "2026-12-31",
        "DATE_CREATE": "2026-03-01",
        "DATE_ACTIVITY": "2026-07-18",
    }


def make_task(
    *,
    task_id: str,
    title: str,
    status: str = "2",
    parent_id=None,
    deadline: str = "2026-12-31",
    group_id: str = "100",
    activity_date: str = "2026-07-18",
) -> dict:

    return {
        "ID": task_id,
        "TITLE": title,
        "GROUP_ID": group_id,
        "PARENT_ID": parent_id,
        "STATUS": status,
        "DEADLINE": deadline,
        "ACTIVITY_DATE": activity_date,
    }


def test_calculate_progress_uses_completed_tasks_only():

    tasks = [
        make_task(task_id="1", title="Concluída", status="5"),
        make_task(task_id="2", title="Pendente", status="2"),
        make_task(task_id="3", title="Em andamento", status="3"),
        make_task(task_id="4", title="Pausada", status="6"),
    ]

    assert calculate_progress(tasks) == 0.25


def test_paused_task_is_not_overdue():

    paused = make_task(
        task_id="1",
        title="Pausada",
        status="6",
        deadline="2026-06-01",
    )

    assert is_overdue(paused, FIXED_TODAY) is False


def test_task_summary_preserves_current_status_rules():

    tasks = [
        make_task(task_id="1", title="Concluída", status="5", deadline="2026-06-01"),
        make_task(task_id="2", title="Em andamento", status="3"),
        make_task(task_id="3", title="Pausada", status="6", deadline="2026-06-01"),
        make_task(task_id="4", title="Atrasada", status="2", deadline="2026-06-01"),
    ]

    result = calculate_task_summary(tasks, FIXED_TODAY)

    assert result == {
        "total": 4,
        "completed": 1,
        "in_progress": 1,
        "paused": 1,
        "overdue": 1,
    }


def test_traditional_project_keeps_task_phases():

    project = make_project(
        management_type="traditional",
    )

    tasks = [
        make_task(
            task_id="10",
            title="ETAPA 01 - Planejamento",
        ),
        make_task(
            task_id="11",
            title="1.1 Levantar requisitos",
            status="5",
            parent_id="10",
        ),
        make_task(
            task_id="12",
            title="1.2 Validar requisitos",
            parent_id="10",
        ),
    ]

    result = main.build_project_data(
        project,
        tasks,
        FIXED_TODAY,
    )

    assert result["management_type"] == "traditional"
    assert result["scrum"] is None

    assert len(result["phases"]) == 1
    assert result["phases"][0]["task_count"] == 2
    assert result["phases"][0]["progress"] == 0.5


def test_scrum_project_does_not_create_fake_phases(monkeypatch):

    project = make_project(
        project_id="314",
        management_type="scrum",
    )

    project.update(
        {
            "SCRUM_MASTER_ID": "1",
            "SCRUM_OWNER_ID": None,
            "SCRUM_SPRINT_DURATION": 1209600,
            "SCRUM_TASK_RESPONSIBLE": "A",
        }
    )

    tasks = [
        make_task(
            task_id="21",
            title="Item Scrum concluído",
            status="5",
            group_id="314",
        ),
        make_task(
            task_id="22",
            title="Item Scrum pendente",
            group_id="314",
        ),
    ]

    fake_scrum_data = {
        "master_id": "1",
        "owner_id": None,
        "sprint_duration_seconds": 1209600,
        "sprint_duration_days": 14.0,
        "task_responsible_mode": "A",
        "current_sprint": None,
        "backlog": None,
        "planned_sprints": [],
        "completed_sprints": [],
        "epics": [],
        "unassigned_tasks": [],
        "velocity": None,
    }

    monkeypatch.setattr(
        main,
        "build_scrum_data",
        lambda project, tasks: fake_scrum_data,
    )

    result = main.build_project_data(
        project,
        tasks,
        FIXED_TODAY,
    )

    assert result["management_type"] == "scrum"
    assert result["phases"] == []

    assert result["scrum"] is not None
    assert result["scrum"]["master_id"] == "1"
    assert result["scrum"]["task_responsible_mode"] == "A"

    assert result["tasks"] == {
        "total": 2,
        "completed": 1,
        "in_progress": 0,
        "paused": 0,
        "overdue": 0,
    }

    assert result["progress"] == 0.5


def test_project_is_paused_when_all_remaining_tasks_are_paused():

    project = make_project()

    tasks = [
        make_task(
            task_id="31",
            title="Concluída",
            status="5",
        ),
        make_task(
            task_id="32",
            title="Pausada",
            status="6",
            deadline="2026-06-01",
        ),
    ]

    result = main.build_project_data(
        project,
        tasks,
        FIXED_TODAY,
    )

    assert result["tasks"]["overdue"] == 0
    assert result["status"] == "paused"

    assert result["expected_progress"] == 0.0
    assert result["gap"] == 0.0
    assert result["health_score"] == 0.0