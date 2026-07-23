"""
Bitrix24 data client.

Produção: configure BITRIX_WEBHOOK_BASE_URL no .env.
Todas as requisições têm timeout de 15s para evitar hang em produção.
"""

import os
import re
import base64
import logging
import requests
from datetime import datetime, timedelta

from dotenv import load_dotenv
load_dotenv()

logger = logging.getLogger(__name__)

STRATEGIC_PROJECT_PATTERN = re.compile(r"^VEXNET-[A-Z0-9]+-.+-[0-9]+$", re.IGNORECASE)
TODAY = datetime.today().replace(hour=0, minute=0, second=0, microsecond=0)

BITRIX_WEBHOOK_BASE_URL = os.getenv("BITRIX_WEBHOOK_BASE_URL")
if not BITRIX_WEBHOOK_BASE_URL:
    raise ValueError("BITRIX_WEBHOOK_BASE_URL não configurado")


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def get_projects():
    projects = []
    start = 0

    while True:
        payload = {
            "filter": {
                "ACTIVE": "Y",
                "CLOSED": "N",
                "!KEYWORDS": "",
                "%NAME": "VEXNET",
                "TYPE": ["scrum", "project"],
            },
            "select": [
                "ID",
                "NAME",
                "TYPE",
                "DESCRIPTION",
                "KEYWORDS",
                "DATE_CREATE",
                "DATE_UPDATE",
                "DATE_ACTIVITY",
                "OWNER_ID",
                "PROJECT_DATE_START",
                "PROJECT_DATE_FINISH",
                "SCRUM_OWNER_ID",
                "SCRUM_MASTER_ID",
                "SCRUM_SPRINT_DURATION",
                "SCRUM_TASK_RESPONSIBLE",
            ],
            "order": {"ID": "DESC"},
            "start": start,
        }

        response = requests.post(
            f"{BITRIX_WEBHOOK_BASE_URL}/socialnetwork.api.workgroup.list.json",
            json=payload,
            timeout=60,
        )
        response.raise_for_status()

        data = response.json()
        batch = data.get("result", {}).get("workgroups", [])

        projects.extend(normalize_project(p) for p in batch)

        next_start = data.get("next")
        if next_start is None:
            break

        start = next_start

    return projects


def normalize_project(project: dict) -> dict:
    project_type = str(
        project.get("type")
        or project.get("TYPE")
        or "project"
    ).lower()

    return {
        "ID": str(project.get("id") or project.get("ID") or ""),
        "NAME": project.get("name") or project.get("NAME") or "",
        "TYPE": project_type,
        "MANAGEMENT_TYPE": "scrum" if project_type == "scrum" else "traditional",

        "DESCRIPTION": (
            project.get("description")
            or project.get("DESCRIPTION")
            or ""
        ),
        "KEYWORDS": (
            project.get("keywords")
            or project.get("KEYWORDS")
            or ""
        ),

        "DATE_CREATE": (
            project.get("dateCreate")
            or project.get("DATE_CREATE")
        ),
        "DATE_UPDATE": (
            project.get("dateUpdate")
            or project.get("DATE_UPDATE")
        ),
        "DATE_ACTIVITY": (
            project.get("dateActivity")
            or project.get("DATE_ACTIVITY")
        ),

        "OWNER_ID": str(
            project.get("ownerId")
            or project.get("OWNER_ID")
            or ""
        ),

        "PROJECT_DATE_START": (
            project.get("projectDateStart")
            or project.get("PROJECT_DATE_START")
        ),
        "PROJECT_DATE_FINISH": (
            project.get("projectDateFinish")
            or project.get("PROJECT_DATE_FINISH")
        ),

        "SCRUM_OWNER_ID": (
            str(project.get("scrumOwnerId"))
            if project.get("scrumOwnerId") is not None
            else None
        ),
        "SCRUM_MASTER_ID": (
            str(project.get("scrumMasterId"))
            if project.get("scrumMasterId") is not None
            else None
        ),
        "SCRUM_SPRINT_DURATION": parse_optional_int(
            project.get("scrumSprintDuration")
            or project.get("SCRUM_SPRINT_DURATION")
        ),
        "SCRUM_TASK_RESPONSIBLE": (
            project.get("scrumTaskResponsible")
            or project.get("SCRUM_TASK_RESPONSIBLE")
        ),
    }


def parse_optional_int(value):
    if value in (None, ""):
        return None

    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def get_tasks():
    """
    Busca todas as tarefas com paginação baseada no campo 'next' do Bitrix24.
    Usa 'next' em vez de checar len(batch) < 50 para evitar off-by-one
    quando uma página retorna exatamente 50 itens.
    """
    tasks = []
    start = 0

    while True:
        response = requests.get(
            f"{BITRIX_WEBHOOK_BASE_URL}/tasks.task.list.json",
            params={
                "select[]": [
                    "ID",
                    "TITLE",
                    "GROUP_ID",
                    "PARENT_ID",
                    "STATUS",
                    "DEADLINE",
                    "CREATED_DATE",
                    "CHANGED_DATE",
                    "ACTIVITY_DATE",
                    "RESPONSIBLE_ID",
                    "GROUP",
                ],
                "start": start,
            },
            timeout=15,
        )
        response.raise_for_status()
        data = response.json()

        batch = data.get("result", {}).get("tasks", [])
        tasks.extend(normalize_task(task) for task in batch)

        # Bitrix retorna "next" enquanto há mais páginas
        if "next" not in data:
            break
        start = data["next"]

    return [t for t in tasks if t["GROUP_ID"] and t["GROUP_ID"] != "0"]


def normalize_task(task):
    parent_id = (
        task.get("parentId")
        or task.get("PARENT_ID")
        or (task.get("parent") or {}).get("id")
    )

    if parent_id in (None, "", "0", 0):
        parent_id = None
    else:
        parent_id = str(parent_id)

    return {
        "ID":           str(task.get("id")          or task.get("ID")           or ""),
        "TITLE":        task.get("title")            or task.get("TITLE")        or "",
        "GROUP_ID":     str(task.get("groupId")      or task.get("GROUP_ID")     or ""),
        "PARENT_ID":    parent_id,
        "STATUS":       str(task.get("status")       or task.get("STATUS")       or ""),
        "DEADLINE":     task.get("deadline")         or task.get("DEADLINE"),
        "DATE_CREATE":  task.get("createdDate")      or task.get("CREATED_DATE") or task.get("DATE_CREATE"),
        # ACTIVITY_DATE: NÃO faz fallback para createdDate — se não há atividade real,
        # retorna None para que o kill switch de staleness funcione corretamente.
        "ACTIVITY_DATE": (
            task.get("activityDate")
            or task.get("changedDate")
            or task.get("ACTIVITY_DATE")
            or task.get("CHANGED_DATE")
        ),
        "RESPONSIBLE_ID": str(task.get("responsibleId") or task.get("RESPONSIBLE_ID") or ""),
    }


# ---------------------------------------------------------------------------
# Bitrix Drive
# ---------------------------------------------------------------------------

def get_file_id_by_name(folder_id, filename):
    """
    Busca o ID de um arquivo pelo nome dentro de uma pasta, com paginação.
    Sem paginação, pastas com > 50 arquivos poderiam gerar duplicatas.
    """
    url   = f"{BITRIX_WEBHOOK_BASE_URL}/disk.folder.getchildren.json"
    start = 0

    while True:
        response = requests.get(url, params={"id": folder_id, "start": start}, timeout=15)
        response.raise_for_status()
        data  = response.json()
        files = data.get("result", [])

        for f in files:
            if f.get("NAME") == filename:
                return f["ID"]

        if "next" not in data:
            break
        start = data["next"]

    return None


def upload_dashboard_json(file_content, folder_id):
    """
    Atualiza a versão do arquivo se já existir; cria se não existir.
    """
    filename    = "dashboard_output.json"
    content_b64 = base64.b64encode(file_content.encode("utf-8")).decode("utf-8")

    file_id = get_file_id_by_name(folder_id, filename)

    if file_id:
        url     = f"{BITRIX_WEBHOOK_BASE_URL}/disk.file.uploadversion.json"
        payload = {
            "id":          file_id,
            "fileContent": [filename, content_b64],
        }
        logger.info("Atualizando versão do arquivo ID: %s", file_id)
    else:
        url     = f"{BITRIX_WEBHOOK_BASE_URL}/disk.folder.uploadfile.json"
        payload = {
            "id":                 folder_id,
            "data":               {"NAME": filename},
            "fileContent":        [filename, content_b64],
            "generateUniqueName": "N",
        }
        logger.info("Criando novo arquivo no Drive")

    response = requests.post(url, json=payload, timeout=15)
    response.raise_for_status()
    return response.json()
