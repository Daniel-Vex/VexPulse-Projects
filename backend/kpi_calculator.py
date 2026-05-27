"""
KPI calculation engine.

All scoring, metric computation, risk assessment, and status derivation
lives here. Nothing is mutated — every function is pure (inputs → output).

Health score weights
--------------------
  25%  Progress          — quanto trabalho foi efetivamente entregue
  35%  Schedule gap      — estamos no prazo?
  25%  Overdue (aging)   — tarefas vencidas, ponderadas pela gravidade
  15%  Activity          — quando foi a última atualização?

Kill switches (aplicados após o score ponderado):
  - overdue_ratio > 10%           → bloqueia "saudável" (< 75)
  - overdue_ratio > 30% OU critical_count > 2 → força "crítico" (< 55)
  - sem atualização > 14 dias     → bloqueia "saudável"
  - sem atualização > 30 dias     → força "crítico" (projeto zumbi)
"""

from datetime import datetime
from typing import Optional

from processor import parse_date, get_phase_children, build_children_map, get_descendants, get_leaf_tasks

TODAY = datetime.today().replace(hour=0, minute=0, second=0, microsecond=0)

# Bitrix24 STATUS field values
_COMPLETED    = "5"
_ALMOST_DONE  = "4"
_IN_PROGRESS  = "3"
_PENDING      = "2"


# ---------------------------------------------------------------------------
# Task-level predicates
# ---------------------------------------------------------------------------

def is_completed(task: dict) -> bool:
    return task.get("STATUS") == _COMPLETED


def is_in_progress(task: dict) -> bool:
    return task.get("STATUS") in (_IN_PROGRESS, _ALMOST_DONE)


def is_overdue(task: dict) -> bool:
    """True quando o prazo passou e a tarefa não foi concluída."""
    if is_completed(task):
        return False
    deadline = parse_date(task.get("DEADLINE"))
    return deadline is not None and deadline < TODAY


# ---------------------------------------------------------------------------
# Core KPIs
# ---------------------------------------------------------------------------

def calculate_progress(tasks: list) -> float:
    """Completion ratio: completed_tasks / total_tasks  →  [0.0, 1.0]."""
    if not tasks:
        return 0.0
    return sum(1 for t in tasks if is_completed(t)) / len(tasks)


def calculate_expected_progress(tasks: list) -> float:
    """
    Expectativa de avanço baseada nos prazos das tarefas:
    quantas tarefas JÁ deveriam ter sido concluídas até hoje.
    """
    if not tasks:
        return 0.0

    expected_completed = 0
    for t in tasks:
        deadline = parse_date(t.get("DEADLINE"))
        if deadline and deadline <= TODAY:
            expected_completed += 1

    return expected_completed / len(tasks)


def calculate_gap(progress: float, expected_progress: Optional[float]) -> Optional[float]:
    if expected_progress is None:
        return None
    return round(progress - expected_progress, 4)


def calculate_task_summary(tasks: list) -> dict:
    """Retorna contagem de tarefas idêntica ao que aparece no Bitrix24 (com sobreposição)."""
    
    # Contagem pura e direta por propriedade, sem subtrações cruzadas
    completed = sum(1 for t in tasks if is_completed(t))
    in_progress = sum(1 for t in tasks if is_in_progress(t))
    overdue = sum(1 for t in tasks if is_overdue(t))
    
    return {
        "total":       len(tasks),
        "completed":   completed,
        "in_progress": in_progress,  # Vai cravar os seus 15 em andamento!
        "overdue":     overdue,      # Vai cravar os seus 6 atrasados
    }


def calculate_phases(phases: list, all_tasks: list) -> list:
    result = []
    children_map = build_children_map(all_tasks)

    for phase in phases:
        descendants = get_descendants(phase["ID"], children_map)
        leaf_tasks = get_leaf_tasks(descendants)

        if leaf_tasks:
            progress = calculate_progress(leaf_tasks)
            task_count = len(leaf_tasks)
            
            # NOVO: Mapeando os detalhes das tarefas para o frontend
            detailed_tasks = []
            for t in leaf_tasks:
                detailed_tasks.append({
                    "id": t.get("ID"),
                    "title": t.get("TITLE"),
                    "status": t.get("STATUS"), # "5" = Concluída, etc.
                    "deadline": t.get("DEADLINE"),
                    "is_overdue": is_overdue(t) # Reaproveitamos a sua função já existente!
                })
        else:
            progress = 1.0 if is_completed(phase) else 0.0
            task_count = 0
            detailed_tasks = []

        result.append({
            "name":       phase["TITLE"],
            "progress":   round(progress, 4),
            "task_count": task_count,
            "tasks":      detailed_tasks, # <--- A mágica acontece aqui!
        })

    return result


def calculate_activity(last_update: Optional[datetime]) -> dict:
    """Retorna última atualização (ISO) e dias sem atividade."""
    if not last_update:
        return {"last_update": None, "days_without_update": 999}

    days = max(0, (TODAY - last_update).days)
    return {
        "last_update":         last_update.strftime("%Y-%m-%d"),
        "days_without_update": days,
    }


# ---------------------------------------------------------------------------
# Scoring sub-functions (cada uma retorna 0–100)
# ---------------------------------------------------------------------------

def _score_gap(gap: float) -> float:
    """
    Penaliza atraso de cronograma.

    gap = 0    → 100  (no prazo)
    gap = -0.5 →  50  (meio período atrás)
    gap = -1   →   0  (totalmente atrasado)
    Gap positivo (adiantado) é limitado a 100 — não dá bônus.
    """
    return max(0.0, min(100.0, 100.0 + gap * 100.0))


def _score_activity(days_without_update: int) -> float:
    """Converte inatividade em score 0–100 (maior = mais recente)."""
    if days_without_update <= 7:
        return 100.0
    if days_without_update <= 14:
        return 75.0
    if days_without_update <= 30:
        return 50.0
    if days_without_update <= 60:
        return 25.0
    return 0.0


def _score_overdue(tasks: list, total_tasks: int) -> tuple:
    """
    Avalia atraso com aging, normalizado pelo tamanho do projeto.

    Penalidade por tarefa é proporcional a (1 / total_tasks), evitando
    que projetos grandes com poucos atrasos sejam injustamente punidos.

    Retorna: (score 0–100, overdue_count, critical_count)
    """
    penalty = 0.0
    overdue_count = 0
    critical_count = 0

    # Peso de cada tarefa no score total
    task_weight = 1.0 / max(total_tasks, 1)

    for t in tasks:
        deadline_str = t.get("DEADLINE")
        status = str(t.get("STATUS"))

        if not deadline_str or status == _COMPLETED:
            continue

        deadline = parse_date(deadline_str)
        if deadline and deadline < TODAY:
            days_late = (TODAY - deadline).days
            overdue_count += 1

            # Penalidade escalonada, ponderada pela proporção da tarefa
            if days_late <= 2:
                penalty += 10.0 * task_weight   # leve
            elif days_late <= 7:
                penalty += 25.0 * task_weight   # moderado
            else:
                penalty += 50.0 * task_weight   # grave
                critical_count += 1

    score = max(0.0, 100.0 - penalty)
    return score, overdue_count, critical_count


# ---------------------------------------------------------------------------
# Health score
# ---------------------------------------------------------------------------

def calculate_health_score(
    progress: float,
    gap: float,
    tasks: list,
    phases_data: list,
    days_without_update: int,
) -> float:
    """
    Score ponderado (0–100), seguido de kill switches contextuais.

    Pesos: Progress 25% | Gap 35% | Overdue 25% | Activity 15%
    """
    total_tasks = len(tasks)

    progress_s             = progress * 100.0
    gap_s                  = _score_gap(gap)
    overdue_s, overdue_count, critical_count = _score_overdue(tasks, total_tasks)
    activity_s             = _score_activity(days_without_update)

    score = (
        progress_s * 0.25
        + gap_s      * 0.35
        + overdue_s  * 0.25
        + activity_s * 0.15
    )

    # ------------------------------------------------------------------
    # Kill switches — aplicados em ordem crescente de gravidade
    # ------------------------------------------------------------------
    overdue_ratio = overdue_count / total_tasks if total_tasks > 0 else 0.0

    # > 10% das tarefas atrasadas → não pode ser "saudável"
    if overdue_count > 0 and overdue_ratio > 0.10 and score >= 75:
        score = 74.0

    # > 30% atrasadas OU mais de 2 críticas → força "crítico"
    if (overdue_ratio > 0.30 or critical_count > 2) and score >= 55:
        score = 54.0

    # Sem atualização > 14 dias → não pode ser "saudável"
    if days_without_update > 14 and score >= 75:
        score = 74.0

    # Sem atualização > 30 dias → projeto zumbi, força "crítico"
    if days_without_update > 30 and score >= 55:
        score = 54.0

    return round(score, 1)


# ---------------------------------------------------------------------------
# Risk assessment
# ---------------------------------------------------------------------------

def calculate_risk(
    gap: float,
    overdue_count: int,
    health_score: float,
    days_without_update: int,
    progress: float,
    tasks: list,
) -> dict:
    reasons = []
    total_tasks = len(tasks)

    # 1. Inatividade
    if days_without_update > 30:
        reasons.append(f"Projeto inativo há {days_without_update} dias (risco de abandono)")
    elif days_without_update > 14:
        reasons.append(f"Sem atualizações há {days_without_update} dias")

    # 2. Tarefas atrasadas com aging
    if overdue_count > 0:
        critical_count = 0
        for t in tasks:
            deadline_str = t.get("DEADLINE")
            status = str(t.get("STATUS"))
            if deadline_str and status != _COMPLETED:
                deadline = parse_date(deadline_str)
                if deadline and deadline < TODAY:
                    if (TODAY - deadline).days > 7:
                        critical_count += 1

        overdue_ratio = overdue_count / total_tasks if total_tasks > 0 else 0
        ratio_pct = int(overdue_ratio * 100)

        if critical_count > 0:
            reasons.append(
                f"{overdue_count} tarefa(s) em atraso ({ratio_pct}% do total) — "
                f"{critical_count} com atraso crítico (> 7 dias)"
            )
        else:
            reasons.append(f"{overdue_count} tarefa(s) com atraso leve/moderado ({ratio_pct}% do total)")

    # 3. Gap de cronograma — thresholds menos sensíveis
    if gap <= -0.30:
        reasons.append(f"Atraso severo no cronograma (gap: {gap * 100:.0f}%)")
    elif gap <= -0.15:
        reasons.append(f"Atraso moderado no cronograma (gap: {gap * 100:.0f}%)")

    # Nível de risco derivado do health score oficial
    if health_score < 55:
        level = "high"
    elif health_score < 75:
        level = "medium"
    else:
        level = "low"

    if level == "low" and not reasons:
        reasons.append("Projeto no prazo e sem alertas")

    return {"level": level, "reasons": reasons}


# ---------------------------------------------------------------------------
# Status label
# ---------------------------------------------------------------------------

def determine_status(health_score: float) -> str:
    if health_score >= 75:
        return "healthy"
    if health_score >= 55:
        return "attention"
    return "critical"
