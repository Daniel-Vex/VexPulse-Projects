import requests

from bitrix_client import BITRIX_WEBHOOK_BASE_URL
from urllib.parse import urlencode

BATCH_SIZE = 50

def _call_scrum_method(method: str, payload: dict) -> dict:
    response = requests.post(
        f"{BITRIX_WEBHOOK_BASE_URL}/{method}.json",
        json=payload,
        timeout=60,
    )
    response.raise_for_status()

    data = response.json()

    if data.get("error"):
        raise RuntimeError(
            f"Erro Bitrix em {method}: "
            f"{data.get('error')} — {data.get('error_description')}"
        )

    return data

def _chunked(items: list[str], size: int) -> list[list[str]]:
    """
    Divide uma lista em blocos de tamanho máximo definido.
    """
    return [
        items[index:index + size]
        for index in range(0, len(items), size)
    ]


def _call_batch(
    commands: dict[str, str],
    *,
    halt_on_error: bool = False,
) -> tuple[dict, dict]:
    """
    Executa comandos utilizando o método batch do Bitrix24.

    Retorna:
        (
            resultados_bem_sucedidos,
            erros_individuais,
        )
    """
    if not commands:
        return {}, {}

    response = requests.post(
        f"{BITRIX_WEBHOOK_BASE_URL}/batch.json",
        json={
            "halt": 1 if halt_on_error else 0,
            "cmd": commands,
        },
        timeout=60,
    )
    response.raise_for_status()

    data = response.json()

    if data.get("error"):
        raise RuntimeError(
            "Erro Bitrix em batch: "
            f"{data.get('error')} — "
            f"{data.get('error_description')}"
        )

    batch_result = data.get("result", {})

    successful_results = batch_result.get(
        "result",
        {},
    )

    individual_errors = batch_result.get(
        "result_error",
        {},
    )

    return successful_results, individual_errors

def get_scrum_sprints(group_id: str) -> list:
    data = _call_scrum_method(
        "tasks.api.scrum.sprint.list",
        {
            "filter": {
                "GROUP_ID": int(group_id),
            },
        },
    )

    return data.get("result", [])


def get_scrum_backlog(group_id: str) -> dict | None:
    data = _call_scrum_method(
        "tasks.api.scrum.backlog.get",
        {
            "id": int(group_id),
        },
    )

    return data.get("result")


def get_scrum_epics(group_id: str) -> list:
    data = _call_scrum_method(
        "tasks.api.scrum.epic.list",
        {
            "filter": {
                "GROUP_ID": int(group_id),
            },
        },
    )

    return data.get("result", [])

def get_scrum_task_data(
    task_id: str,
) -> dict | None:
    """
    Busca os dados Scrum de uma tarefa individual.

    Mantida para debug, testes ou consultas isoladas.
    """
    data = _call_scrum_method(
        "tasks.api.scrum.task.get",
        {
            "id": int(task_id),
        },
    )

    return data.get("result")


def get_scrum_tasks_data(
    tasks: list[dict],
) -> dict[str, dict | None]:
    """
    Busca os dados Scrum de várias tarefas utilizando batch.

    Mantém o contrato:

        {
            "123": {...},
            "124": None,
        }
    """
    task_ids = list(
        dict.fromkeys(
            str(task["ID"])
            for task in tasks
            if task.get("ID") is not None
        )
    )

    scrum_tasks: dict[str, dict | None] = {
        task_id: None
        for task_id in task_ids
    }

    for task_id_batch in _chunked(
        task_ids,
        BATCH_SIZE,
    ):
        commands = {
            f"task_{task_id}": (
                "tasks.api.scrum.task.get?"
                + urlencode(
                    {
                        "id": int(task_id),
                    }
                )
            )
            for task_id in task_id_batch
        }

        results, errors = _call_batch(
            commands,
            halt_on_error=False,
        )

        for task_id in task_id_batch:
            command_key = f"task_{task_id}"

            if command_key in errors:
                scrum_tasks[task_id] = None
                continue

            task_result = results.get(command_key)

            scrum_tasks[task_id] = (
                task_result
                if isinstance(task_result, dict)
                else None
            )

    return scrum_tasks