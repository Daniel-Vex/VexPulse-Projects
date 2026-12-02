import { useEffect, useState } from "react";
import { formatDate } from "./model";

const PROJECT_ID = 316;
const READ_TIMEOUT_MS = 15_000;

type ReadMethod = "user.current" | "socialnetwork.api.workgroup.list" | "tasks.task.list";

interface BitrixResult {
  error(): unknown;
  data(): unknown;
  more(): boolean;
  next(callback: (result: BitrixResult) => void): false | XMLHttpRequest;
}

export interface BitrixSdk {
  init(callback: () => void): void;
  callMethod(method: ReadMethod, params: Record<string, unknown>, callback: (result: BitrixResult) => void): void;
}

declare global {
  interface Window {
    BX24?: BitrixSdk;
  }
}

interface PilotUser {
  id: string;
  name: string;
}

interface PilotTask {
  id: string;
  title: string;
  responsible: string;
  status: string;
  deadline: string;
}

type ReadResult<T> = { value: T } | { error: string };

interface PilotSnapshot {
  user: PilotUser;
  project: ReadResult<{ name: string } | null>;
  tasks: ReadResult<PilotTask[]>;
  readAt: Date;
}

const TASK_STATUS: Partial<Record<string, string>> = {
  "1": "Nova",
  "2": "Pendente",
  "3": "Em andamento",
  "4": "Aguardando controle",
  "5": "Concluída",
  "6": "Adiada",
  "7": "Recusada",
};

function asObject(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function textValue(value: unknown): string {
  return typeof value === "string" || typeof value === "number" ? String(value) : "";
}

function readPage(
  begin: (callback: (result: BitrixResult) => void) => unknown,
  signal: AbortSignal,
): Promise<BitrixResult> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const onAbort = () => finish(() => reject(signal.reason));
    const timer = window.setTimeout(() => {
      finish(() => reject(new Error("O Bitrix24 demorou para responder.")));
    }, READ_TIMEOUT_MS);
    function finish(settle: () => void) {
      window.clearTimeout(timer);
      signal.removeEventListener("abort", onAbort);
      settle();
    }
    signal.addEventListener("abort", onAbort, { once: true });
    try {
      const started = begin((result) => finish(() => {
        const error = result.error();
        if (!error) {
          resolve(result);
          return;
        }
        const code = textValue(asObject(asObject(error).ex).error || error);
        const safeCode = /^[a-z0-9_]+$/i.test(code) ? ` (${code})` : "";
        reject(new Error(`O Bitrix24 recusou a consulta${safeCode}.`));
      }));
      if (started === false) {
        finish(() => reject(new Error("O Bitrix24 não abriu a próxima página.")));
      }
    } catch (error) {
      finish(() => reject(error));
    }
  });
}

function readMethod(sdk: BitrixSdk, signal: AbortSignal, method: ReadMethod, params: Record<string, unknown>) {
  return readPage((callback) => sdk.callMethod(method, params, callback), signal);
}

function readRows(result: BitrixResult, key: "workgroups" | "tasks"): unknown[] {
  const rows = asObject(result.data())[key];
  if (!Array.isArray(rows)) throw new Error("O Bitrix24 retornou um formato inesperado.");
  return rows;
}

async function readProject(sdk: BitrixSdk, signal: AbortSignal) {
  const result = await readMethod(sdk, signal, "socialnetwork.api.workgroup.list", {
    filter: { ID: PROJECT_ID, PROJECT: "Y" },
    select: ["ID", "NAME"],
  });
  const project = readRows(result, "workgroups").map(asObject).find((item) => {
    return textValue(item.id ?? item.ID) === String(PROJECT_ID);
  });
  return project ? { name: textValue(project.name ?? project.NAME) || `Projeto ${PROJECT_ID}` } : null;
}

async function readTasks(sdk: BitrixSdk, signal: AbortSignal): Promise<PilotTask[]> {
  let result = await readMethod(sdk, signal, "tasks.task.list", {
    filter: { GROUP_ID: PROJECT_ID },
    order: { ID: "asc" },
    select: ["ID", "GROUP_ID", "TITLE", "RESPONSIBLE_ID", "STATUS", "DEADLINE"],
  });
  const tasks = new Map<string, PilotTask>();
  for (;;) {
    const previousCount = tasks.size;
    for (const value of readRows(result, "tasks")) {
      const row = asObject(value);
      const id = textValue(row.id);
      if (!/^\d+$/.test(id) || textValue(row.groupId) !== String(PROJECT_ID)) {
        throw new Error("O Bitrix24 retornou uma tarefa fora do recorte esperado.");
      }
      tasks.set(id, {
        id,
        title: textValue(row.title),
        responsible: textValue(asObject(row.responsible).name) || textValue(row.responsibleId),
        status: textValue(row.status),
        deadline: textValue(row.deadline).slice(0, 10),
      });
    }
    if (!result.more()) return [...tasks.values()];
    if (tasks.size === previousCount) throw new Error("O Bitrix24 devolveu uma página repetida.");
    result = await readPage((callback) => result.next(callback), signal);
  }
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Não foi possível consultar o Bitrix24.";
}

async function outcome<T>(operation: Promise<T>): Promise<ReadResult<T>> {
  try {
    return { value: await operation };
  } catch (error) {
    return { error: errorMessage(error) };
  }
}

async function readSnapshot(sdk: BitrixSdk, signal: AbortSignal): Promise<PilotSnapshot> {
  const identity = await readMethod(sdk, signal, "user.current", {});
  const profile = asObject(identity.data());
  const id = textValue(profile.ID);
  if (!id) throw new Error("O Bitrix24 não identificou a conta desta sessão.");
  const name = [profile.NAME, profile.LAST_NAME].map(textValue).filter(Boolean).join(" ");
  const [project, tasks] = await Promise.all([
    outcome(readProject(sdk, signal)),
    outcome(readTasks(sdk, signal)),
  ]);
  return { user: { id, name }, project, tasks, readAt: new Date() };
}

export function BitrixPilot({ sdk }: { sdk: BitrixSdk | null }) {
  const [revision, setRevision] = useState(0);
  const [snapshot, setSnapshot] = useState<PilotSnapshot | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sdk) return;
    const controller = new AbortController();
    readSnapshot(sdk, controller.signal).then(
      (result) => { if (!controller.signal.aborted) setSnapshot(result); },
      (failure: unknown) => { if (!controller.signal.aborted) setError(errorMessage(failure)); },
    );
    return () => controller.abort();
  }, [sdk, revision]);

  function refresh() {
    setSnapshot(null);
    setError("");
    setRevision((previous) => previous + 1);
  }

  const tasks = snapshot && "value" in snapshot.tasks ? snapshot.tasks.value : null;
  const project = snapshot && "value" in snapshot.project ? snapshot.project.value : null;
  const projectState = snapshot && "error" in snapshot.project
    ? snapshot.project.error
    : project?.name ?? "O projeto não apareceu para esta conta.";
  const taskState = snapshot && "error" in snapshot.tasks
    ? snapshot.tasks.error
    : tasks?.length === 0
      ? "A consulta retornou zero tarefas para esta conta."
      : "";
  return (
    <section className="panel full-panel bitrix-pilot" aria-labelledby="bitrix-pilot-title">
      <div className="panel-heading">
        <div>
          <h2 id="bitrix-pilot-title">Projeto #{PROJECT_ID} · Somente leitura</h2>
          {snapshot && <p>{snapshot.user.name || "Conta do Bitrix24"} · ID {snapshot.user.id} · {snapshot.readAt.toLocaleString("pt-BR")}</p>}
        </div>
        <button type="button" className="button" onClick={refresh} disabled={!sdk || (!snapshot && !error)}>
          Atualizar consulta
        </button>
      </div>
      <div className="bitrix-pilot-summary" aria-live="polite">
        {!sdk && <p>Abra o aplicativo dentro do Bitrix24 para iniciar a consulta.</p>}
        {sdk && !snapshot && <p>{error || "Consultando os dados disponíveis para esta conta…"}</p>}
        {snapshot && <>
          <p><strong>Projeto:</strong> {projectState}</p>
          <p><strong>Tarefas visíveis:</strong> {tasks?.length ?? "Consulta indisponível"}</p>
          {taskState && <p>{taskState}</p>}
        </>}
      </div>
      {tasks && tasks.length > 0 && (
        <div className="table-scroll">
          <table className="data-table">
            <thead><tr><th>ID</th><th>Tarefa</th><th>Responsável</th><th>Situação</th><th>Prazo</th></tr></thead>
            <tbody>{tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.responsible || "—"}</td>
                <td>{TASK_STATUS[task.status] ?? (task.status || "—")}</td>
                <td>{task.deadline ? formatDate(task.deadline) : "—"}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}
