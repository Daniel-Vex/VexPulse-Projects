"""
KPI calculation engine.

All scoring, metric computation, risk assessment, and status derivation
lives here. Nothing is mutated — every function is pure (inputs → output).
"""

from datetime import datetime
from typing import Optional

from processor import parse_date, get_phase_children, build_children_map, get_descendants, get_leaf_tasks

# Bitrix24 STATUS field values
_COMPLETED    = "5"
_ALMOST_DONE  = "4"
_IN_PROGRESS  = "3"
_PENDING      = "2"
_PAUSED       = "6"

# ---------------------------------------------------------------------------
# Task-level predicates & Helpers
# ---------------------------------------------------------------------------

def get_status(task: dict) -> str:
    """Busca o status prioritário na API (REAL_STATUS > STATUS > status)."""
    val = task.get("REAL_STATUS") or task.get("STATUS") or task.get("status") or ""
    return str(val)

def is_completed(task: dict) -> bool:
    return get_status(task) == _COMPLETED

def is_in_progress(task: dict) -> bool:
    return get_status(task) in (_IN_PROGRESS, _ALMOST_DONE)

def is_paused(task: dict) -> bool:
    return get_status(task) == _PAUSED

def is_overdue(task: dict, today: datetime) -> bool:
    """True quando o prazo passou e a tarefa não foi concluída."""
    if is_completed(task) or is_paused(task):
        return False
    deadline = parse_date(task.get("DEADLINE"))
    return deadline is not None and deadline < today

def is_project_paused(tasks: list) -> bool:
    """
    NOVA REGRA: Projeto está pausado se:
    1. O projeto tem tarefas (não está vazio).
    2. TODAS as tarefas que NÃO foram concluídas estão com status PAUSADO (6).
    """
    if not tasks:
        return False
        
    # Filtra tarefas que NÃO estão concluídas
    pendentes_ou_em_andamento = [t for t in tasks if not is_completed(t)]
    
    # Se não houver tarefas pendentes, o projeto está concluído (não pausado)
    if not pendentes_ou_em_andamento:
        return False
        
    # Verifica se 100% das tarefas que SOBRARAM estão pausadas
    todas_pendentes_estao_pausadas = all(is_paused(t) for t in pendentes_ou_em_andamento)
    
    return todas_pendentes_estao_pausadas

# ---------------------------------------------------------------------------
# Core KPIs
# ---------------------------------------------------------------------------

def calculate_progress(tasks: list) -> float:
    """Completion ratio: completed_tasks / total_tasks  →  [0.0, 1.0]."""
    if not tasks:
        return 0.0
    return sum(1 for t in tasks if is_completed(t)) / len(tasks)

def calculate_expected_progress(tasks: list, today: datetime) -> float:
    """Expectativa de avanço baseada nos prazos das tarefas."""
    if not tasks:
        return 0.0

    expected_completed = 0
    for t in tasks:
        deadline = parse_date(t.get("DEADLINE"))
        if deadline and deadline <= today:
            expected_completed += 1

    return expected_completed / len(tasks)

def calculate_gap(progress: float, expected_progress: Optional[float]) -> Optional[float]:
    if expected_progress is None:
        return None
    return round(progress - expected_progress, 4)

def calculate_task_summary(tasks: list, today: datetime) -> dict:
    """Conta tarefas seguindo a lógica real do Bitrix24."""
    counts = {"total": len(tasks), "completed": 0, "in_progress": 0, "paused": 0, "overdue": 0}
    
    for t in tasks:
        counts["completed"] += 1 if is_completed(t) else 0
        counts["in_progress"] += 1 if is_in_progress(t) else 0
        counts["paused"] += 1 if is_paused(t) else 0
        if is_overdue(t, today):
            counts["overdue"] += 1
            
    return counts

def calculate_phases(phases: list, all_tasks: list, today: datetime) -> list:
    result = []
    children_map = build_children_map(all_tasks)

    for phase in phases:
        descendants = get_descendants(phase["ID"], children_map)
        leaf_tasks = get_leaf_tasks(descendants)

        if leaf_tasks:
            progress = calculate_progress(leaf_tasks)
            task_count = len(leaf_tasks)
            
            detailed_tasks = []
            for t in leaf_tasks:
                detailed_tasks.append({
                    "id": t.get("ID"),
                    "title": t.get("TITLE"),
                    "status": get_status(t), # Usando a função segura que procura o REAL_STATUS
                    "deadline": t.get("DEADLINE"),
                    "is_overdue": is_overdue(t, today)
                })
        else:
            progress = 1.0 if is_completed(phase) else 0.0
            task_count = 0
            detailed_tasks = []

        result.append({
            "name":       phase["TITLE"],
            "progress":   round(progress, 4),
            "task_count": task_count,
            "tasks":      detailed_tasks,
        })

    return result

def calculate_activity(last_update: Optional[datetime], today: datetime) -> dict:
    """Retorna última atualização (ISO) e dias sem atividade."""
    if not last_update:
        return {"last_update": None, "days_without_update": 999}

    days = max(0, (today - last_update).days)
    return {
        "last_update":         last_update.strftime("%Y-%m-%d"),
        "days_without_update": days,
    }

# ---------------------------------------------------------------------------
# Scoring sub-functions (cada uma retorna 0–100)
# ---------------------------------------------------------------------------

def _score_gap(gap: float) -> float:
    return max(0.0, min(100.0, 100.0 + gap * 100.0))

def _score_activity(days_without_update: int) -> float:
    if days_without_update <= 7:
        return 100.0
    if days_without_update <= 14:
        return 75.0
    if days_without_update <= 30:
        return 50.0
    if days_without_update <= 60:
        return 25.0
    return 0.0

def _score_overdue(tasks: list, total_tasks: int, today: datetime) -> tuple:
    penalty = 0.0
    overdue_count = 0
    critical_count = 0

    task_weight = 1.0 / max(total_tasks, 1)

    for t in tasks:
        deadline_str = t.get("DEADLINE")
        status = get_status(t)

        if not deadline_str or status == _COMPLETED or status == _PAUSED:
            continue

        deadline = parse_date(deadline_str)
        if deadline and deadline < today:
            days_late = (today - deadline).days
            overdue_count += 1

            if days_late <= 2:
                penalty += 10.0 * task_weight
            elif days_late <= 7:
                penalty += 25.0 * task_weight
            else:
                penalty += 50.0 * task_weight
                critical_count += 1

    score = max(0.0, 100.0 - penalty)
    return score, overdue_count, critical_count

# ---------------------------------------------------------------------------
# Health score & Risk
# ---------------------------------------------------------------------------

def calculate_health_score(
    progress: float, gap: float, tasks: list, phases_data: list, days_without_update: int, today: datetime
) -> float:
    total_tasks = len(tasks)

    progress_s             = progress * 100.0
    gap_s                  = _score_gap(gap)
    overdue_s, overdue_count, critical_count = _score_overdue(tasks, total_tasks, today)
    activity_s             = _score_activity(days_without_update)

    score = (
        progress_s * 0.25
        + gap_s      * 0.35
        + overdue_s  * 0.25
        + activity_s * 0.15
    )

    overdue_ratio = overdue_count / total_tasks if total_tasks > 0 else 0.0

    if overdue_count > 0 and overdue_ratio > 0.10 and score >= 75:
        score = 74.0
    if (overdue_ratio > 0.30 or critical_count > 2) and score >= 55:
        score = 54.0
    if days_without_update > 14 and score >= 75:
        score = 74.0
    if days_without_update > 30 and score >= 55:
        score = 54.0

    return round(score, 1)

def calculate_risk(
    gap: float,
    overdue_count: int,
    health_score: float,
    days_without_update: int,
    progress: float,
    tasks: list,
    today: datetime
) -> dict:
    reasons = []
    total_tasks = len(tasks)

    if days_without_update > 30:
        reasons.append(
            f"Projeto inativo há {days_without_update} dias "
            "(risco de abandono)"
        )
    elif days_without_update > 14:
        reasons.append(
            f"Sem atualizações há {days_without_update} dias"
        )

    if overdue_count > 0:
        critical_count = 0

        for task in tasks:
            deadline_str = task.get("DEADLINE")
            status = get_status(task)

            if not deadline_str or status in {_COMPLETED, _PAUSED}:
                continue

            deadline = parse_date(deadline_str)

            if deadline and deadline < today:
                days_late = (today - deadline).days

                if days_late > 7:
                    critical_count += 1

        overdue_ratio = (
            overdue_count / total_tasks
            if total_tasks > 0
            else 0
        )
        ratio_pct = int(overdue_ratio * 100)

        if critical_count > 0:
            reasons.append(
                f"{overdue_count} tarefa(s) em atraso "
                f"({ratio_pct}% do total) — "
                f"{critical_count} com atraso crítico (> 7 dias)"
            )
        else:
            reasons.append(
                f"{overdue_count} tarefa(s) com atraso "
                f"leve/moderado ({ratio_pct}% do total)"
            )

    if gap <= -0.30:
        reasons.append(
            f"Atraso severo no cronograma "
            f"(gap: {gap * 100:.0f}%)"
        )
    elif gap <= -0.15:
        reasons.append(
            f"Atraso moderado no cronograma "
            f"(gap: {gap * 100:.0f}%)"
        )

    if health_score < 55:
        level = "high"
    elif health_score < 75:
        level = "medium"
    else:
        level = "low"

    if level == "low" and not reasons:
        reasons.append("Projeto no prazo e sem alertas")

    return {
        "level": level,
        "reasons": reasons,
    }

def determine_status(health_score: float, is_paused: bool = False) -> str:
    """Retorna o estado do projeto. Se estiver pausado, sobrepõe o Health Score."""
    if is_paused:
        return "paused"
    if health_score >= 75:
        return "healthy"
    if health_score >= 55:
        return "attention"
    return "critical"