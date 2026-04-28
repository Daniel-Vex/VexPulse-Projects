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
    response = requests.get(
        f"{BITRIX_WEBHOOK_BASE_URL}/sonet_group.get.json",
        params={
            "FILTER[ACTIVE]": "Y",
            "FILTER[CLOSED]": "N",
        },
        timeout=15,
    )
    response.raise_for_status()
    projects = response.json().get("result", [])
    return normalize_projects(projects)


def normalize_projects(projects):
    normalized = []
    for project in projects:
        active = project.get("ACTIVE") or project.get("active")
        closed = project.get("CLOSED") or project.get("closed")
        name   = project.get("NAME")  or project.get("name") or ""

        if active and active != "Y":
            continue
        if closed and closed != "N":
            continue
        if not STRATEGIC_PROJECT_PATTERN.match(name):
            continue

        normalized.append({
            "ID":            str(project.get("ID") or project.get("id")),
            "NAME":          name,
            "DATE_CREATE":   project.get("DATE_CREATE")   or project.get("dateCreate"),
            "DATE_ACTIVITY": project.get("DATE_ACTIVITY") or project.get("dateActivity"),
            "KEYWORDS":      project.get("KEYWORDS")      or project.get("keywords"),
        })

    return normalized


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
