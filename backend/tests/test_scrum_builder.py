from scrum_builder import build_scrum_structure


def make_project() -> dict:
    return {
        "ID": "314",
        "NAME": "Projeto Scrum",
        "SCRUM_MASTER_ID": "1",
        "SCRUM_OWNER_ID": "10",
        "SCRUM_SPRINT_DURATION": 1209600,
        "SCRUM_TASK_RESPONSIBLE": "A",
    }


def make_task(
    task_id: str,
    title: str,
    status: str = "2",
) -> dict:
    return {
        "ID": task_id,
        "TITLE": title,
        "STATUS": status,
        "RESPONSIBLE_ID": "7",
        "DEADLINE": None,
    }


def test_builder_separates_backlog_and_active_sprint():
    project = make_project()

    tasks = [
        make_task("1", "Tarefa no backlog"),
        make_task("2", "Tarefa na sprint", status="5"),
    ]

    backlog = {
        "id": 100,
    }

    sprints = [
        {
            "id": 200,
            "name": "Sprint 01",
            "status": "active",
            "dateStart": "2026-07-01T00:00:00+03:00",
            "dateEnd": "2026-07-15T00:00:00+03:00",
        }
    ]

    scrum_tasks = {
        "1": {
            "entityId": 100,
            "epicId": None,
            "storyPoints": 3,
        },
        "2": {
            "entityId": 200,
            "epicId": None,
            "storyPoints": 5,
        },
    }

    result = build_scrum_structure(
        project=project,
        tasks=tasks,
        backlog=backlog,
        sprints=sprints,
        epics=[],
        scrum_tasks=scrum_tasks,
    )

    summary = result["backlog"]["summary"]

    assert summary["total"] == 1
    assert summary["completed"] == 0
    assert summary["remaining"] == 1
    assert summary["completion"] == 0.0

    assert summary["story_points"]["total"] == 3
    assert summary["story_points"]["completed"] == 0
    assert summary["story_points"]["remaining"] == 3

    assert result["current_sprint"]["id"] == "200"

    summary = result["current_sprint"]["summary"]

    assert summary["total"] == 1
    assert summary["completed"] == 1
    assert summary["remaining"] == 0
    assert summary["completion"] == 1.0

    assert summary["story_points"]["total"] == 5
    assert summary["story_points"]["completed"] == 5
    assert summary["story_points"]["remaining"] == 0


def test_builder_associates_task_with_epic():
    project = make_project()

    tasks = [
        make_task("10", "Implementar autenticação"),
    ]

    backlog = {
        "id": "100",
    }

    sprints = [
        {
            "id": "200",
            "name": "Sprint 01",
            "status": "active",
        }
    ]

    epics = [
        {
            "id": "300",
            "name": "Segurança",
        }
    ]

    scrum_tasks = {
        "10": {
            "entityId": "200",
            "epicId": "300",
            "storyPoints": 8,
        }
    }

    result = build_scrum_structure(
        project=project,
        tasks=tasks,
        backlog=backlog,
        sprints=sprints,
        epics=epics,
        scrum_tasks=scrum_tasks,
    )

    assert len(result["epics"]) == 1
    assert result["epics"][0]["id"] == "300"
    assert result["epics"][0]["tasks"][0]["id"] == "10"

    sprint_epics = result["current_sprint"]["epics"]

    assert len(sprint_epics) == 1
    assert sprint_epics[0]["name"] == "Segurança"
    assert sprint_epics[0]["tasks"][0]["id"] == "10"


def test_builder_preserves_unassigned_tasks():
    project = make_project()

    tasks = [
        make_task("20", "Tarefa sem entidade Scrum"),
    ]

    result = build_scrum_structure(
        project=project,
        tasks=tasks,
        backlog={"id": "100"},
        sprints=[],
        epics=[],
        scrum_tasks={
            "20": {
                "entityId": None,
                "epicId": None,
                "storyPoints": None,
            }
        },
    )

    assert result["backlog"]["tasks"] == []
    assert len(result["unassigned_tasks"]) == 1
    assert result["unassigned_tasks"][0]["id"] == "20"

def test_builder_normalizes_empty_scrum_values():
    project = make_project()

    tasks = [
        make_task("30", "Tarefa sem épico e sem estimativa"),
    ]

    result = build_scrum_structure(
        project=project,
        tasks=tasks,
        backlog={"id": "100"},
        sprints=[],
        epics=[],
        scrum_tasks={
            "30": {
                "entityId": "100",
                "epicId": "0",
                "storyPoints": "",
            }
        },
    )

    task = result["backlog"]["tasks"][0]

    assert task["epic_id"] is None
    assert task["story_points"] is None


def test_builder_preserves_sprint_duration_in_days():
    result = build_scrum_structure(
        project=make_project(),
        tasks=[],
        backlog={"id": "100"},
        sprints=[],
        epics=[],
        scrum_tasks={},
    )

    assert result["sprint_duration_seconds"] == 1209600
    assert result["sprint_duration_days"] == 14.0
