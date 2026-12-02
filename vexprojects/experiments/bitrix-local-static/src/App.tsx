import { useEffect, useMemo, useState, type FormEvent } from "react";
import { BitrixPilot, type BitrixSdk } from "./BitrixPilot";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronRight,
  CircleDollarSign,
  CircleHelp,
  ClipboardList,
  FolderKanban,
  Gauge,
  LayoutDashboard,
  Layers3,
  Plus,
  Search,
  ShieldAlert,
  Target,
  Trash2,
  UserRound,
  Wallet,
  X,
} from "lucide-react";
import {
  demoWorkspace,
  formatDate,
  loadWorkspace,
  measureProgress,
  measureState,
  money,
  riskLevel,
  shortMoney,
  STORAGE_KEY,
  type Project,
  type ProjectRisk,
  type ProjectState,
  type RiskRating,
  type RiskState,
  type SuccessMeasure,
  type WorkspaceData,
} from "./model";

type ViewKey = "overview" | "portfolios" | "programs" | "projects" | "budgets" | "risks" | "measures" | "bitrix";
type ModalState =
  | { kind: "project"; item?: Project }
  | { kind: "risk"; item?: ProjectRisk }
  | { kind: "measure"; item?: SuccessMeasure }
  | null;

type ProjectDraft = Omit<Project, "id">;
type RiskDraft = Omit<ProjectRisk, "id">;
type MeasureDraft = Omit<SuccessMeasure, "id">;

const navigation = [
  { key: "overview", label: "Visão geral", icon: LayoutDashboard },
  { key: "bitrix", label: "Projeto no Bitrix24", icon: ClipboardList },
  { key: "portfolios", label: "Portfólios", icon: BriefcaseBusiness },
  { key: "programs", label: "Programas", icon: Layers3 },
  { key: "projects", label: "Projetos", icon: FolderKanban },
  { key: "budgets", label: "Orçamentos", icon: Wallet },
  { key: "risks", label: "Riscos", icon: ShieldAlert },
  { key: "measures", label: "Indicadores", icon: Target },
] as const;

const pageCopy: Record<ViewKey, { title: string; description: string }> = {
  overview: { title: "Visão do portfólio", description: "Acompanhe investimento, riscos e resultados esperados." },
  bitrix: { title: "Projeto no Bitrix24", description: "Consulte o projeto piloto e as tarefas disponíveis para a sua conta." },
  portfolios: { title: "Portfólios", description: "Veja como os projetos se conectam às prioridades estratégicas." },
  programs: { title: "Programas", description: "Acompanhe grupos de projetos que compartilham benefícios." },
  projects: { title: "Projetos", description: "Consulte responsáveis, prazos, situação e progresso." },
  budgets: { title: "Orçamentos", description: "Compare o valor aprovado, os custos realizados e a previsão final." },
  risks: { title: "Riscos", description: "Registre incertezas, impactos e respostas planejadas." },
  measures: { title: "Indicadores de sucesso", description: "Acompanhe metas e benefícios esperados dos projetos." },
};

function newId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function App() {
  const [workspace, setWorkspace] = useState<WorkspaceData>(loadWorkspace);
  const [view, setView] = useState<ViewKey>("overview");
  const [modal, setModal] = useState<ModalState>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");
  const [bitrixUser, setBitrixUser] = useState<string | null>(null);
  const [bitrixReady, setBitrixReady] = useState(false);
  const [bitrixSdk, setBitrixSdk] = useState<BitrixSdk | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
    } catch {
      setToast("O navegador não conseguiu salvar os dados desta demonstração.");
    }
  }, [workspace]);

  useEffect(() => {
    const sdk = window.BX24;
    if (!sdk) return;
    let active = true;
    const timeout = window.setTimeout(() => {
      if (active) setBitrixReady(true);
    }, 3000);
    try {
      sdk.init(() => {
        if (!active) return;
        setBitrixSdk(sdk);
        setBitrixReady(true);
        sdk.callMethod("user.current", {}, (result) => {
          if (!active || result.error()) return;
          const user = result.data() as { NAME?: string; LAST_NAME?: string; name?: string } | null;
          const name = [user?.NAME, user?.LAST_NAME].filter(Boolean).join(" ") || user?.name;
          if (name) setBitrixUser(name);
        });
      });
    } catch {
      setBitrixReady(true);
    }
    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const projectById = useMemo(() => new Map(workspace.projects.map((project) => [project.id, project])), [workspace.projects]);
  const selectedProject = selectedProjectId ? projectById.get(selectedProjectId) ?? null : null;
  const activeProjects = workspace.projects.filter((project) => project.state !== "Concluído");
  const approvedTotal = workspace.projects.reduce((sum, project) => sum + project.approvedBudget, 0);
  const forecastTotal = workspace.projects.reduce((sum, project) => sum + project.forecastBudget, 0);
  const highRisks = workspace.risks.filter((risk) => risk.state !== "Encerrado" && riskLevel(risk) === "Alto");

  const query = search.trim().toLocaleLowerCase("pt-BR");
  const visibleProjects = workspace.projects.filter((project) => {
    if (!query) return true;
    const program = workspace.programs.find((item) => item.id === project.programId)?.name ?? "";
    return [project.name, project.owner, project.sponsor, program].some((value) => value.toLocaleLowerCase("pt-BR").includes(query));
  });

  function notify(message: string) {
    setToast(message);
  }

  function saveProject(draft: ProjectDraft, existingId?: string) {
    const id = existingId ?? newId();
    setWorkspace((current) => {
      const exists = current.projects.some((project) => project.id === id);
      const projects = exists
        ? current.projects.map((project) => (project.id === id ? { ...draft, id } : project))
        : [{ ...draft, id }, ...current.projects];
      return { ...current, projects };
    });
    setModal(null);
    notify(existingId ? "Projeto atualizado." : "Projeto criado.");
  }

  function saveRisk(draft: RiskDraft, existingId?: string) {
    const id = existingId ?? newId();
    setWorkspace((current) => {
      const exists = current.risks.some((risk) => risk.id === id);
      const risks = exists
        ? current.risks.map((risk) => (risk.id === id ? { ...draft, id } : risk))
        : [{ ...draft, id }, ...current.risks];
      return { ...current, risks };
    });
    setModal(null);
    notify(existingId ? "Risco atualizado." : "Risco registrado.");
  }

  function saveMeasure(draft: MeasureDraft, existingId?: string) {
    const id = existingId ?? newId();
    setWorkspace((current) => {
      const exists = current.measures.some((measure) => measure.id === id);
      const measures = exists
        ? current.measures.map((measure) => (measure.id === id ? { ...draft, id } : measure))
        : [{ ...draft, id }, ...current.measures];
      return { ...current, measures };
    });
    setModal(null);
    notify(existingId ? "Indicador atualizado." : "Indicador registrado.");
  }

  function deleteRisk(id: string) {
    setWorkspace((current) => ({ ...current, risks: current.risks.filter((risk) => risk.id !== id) }));
    notify("Risco removido da demonstração.");
  }

  function deleteMeasure(id: string) {
    setWorkspace((current) => ({ ...current, measures: current.measures.filter((measure) => measure.id !== id) }));
    notify("Indicador removido da demonstração.");
  }

  function resetDemo() {
    if (!window.confirm("Restaurar os dados de demonstração? As alterações salvas neste navegador serão substituídas.")) return;
    setWorkspace(structuredClone(demoWorkspace));
    setSelectedProjectId(null);
    notify("Dados de demonstração restaurados.");
  }

  function openCreateForView() {
    if (view === "risks") setModal({ kind: "risk" });
    else if (view === "measures") setModal({ kind: "measure" });
    else setModal({ kind: "project" });
  }

  const selectedView = pageCopy[view];
  const selectedInitial = (bitrixUser || "V").trim().charAt(0).toLocaleUpperCase("pt-BR");

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">V</span>
          <span className="brand-name">VexProjects</span>
        </div>
        <div className="workspace-label">ESCRITÓRIO DE PROJETOS</div>
        <nav aria-label="Navegação principal" className="main-nav">
          {navigation.map(({ key, label, icon: Icon }) => (
            <button
              type="button"
              key={key}
              className={`nav-item ${view === key ? "is-active" : ""}`}
              onClick={() => setView(key)}
              aria-current={view === key ? "page" : undefined}
            >
              <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-rule" />
          <div className="sidebar-footnote">MVP de gestão<br />VEXNET</div>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <span className="bitrix-wordmark">Bitrix<span>24</span></span>
            <span className="topbar-divider" />
            <span className="topbar-app-name">VexProjects</span>
          </div>
          <div className="topbar-right">
            {view !== "bitrix" && <label className="search-box">
              <Search size={17} aria-hidden="true" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar projetos" aria-label="Buscar projetos" />
              {search && <button type="button" className="search-clear" onClick={() => setSearch("")} aria-label="Limpar busca"><X size={14} /></button>}
            </label>}
            <div className={`connection-status ${bitrixUser ? "is-connected" : ""}`}>
              <span className="connection-dot" />
              <span>{bitrixUser ? "Conectado ao Bitrix24" : bitrixReady ? "Demonstração local" : "Verificando acesso"}</span>
            </div>
            <div className="user-avatar" aria-label={bitrixUser ? `Usuário ${bitrixUser}` : "Demonstração"} title={bitrixUser ?? "Demonstração"}>{selectedInitial}</div>
          </div>
        </header>

        <main className="page-content">
          <div className="page-heading">
            <div>
              <h1>{selectedView.title}</h1>
              <p>{selectedView.description}</p>
            </div>
            <div className="heading-actions">
              {(view === "overview" || view === "projects" || view === "budgets") && (
                <button className="button button-primary" type="button" onClick={() => setModal({ kind: "project" })}>
                  <Plus size={17} /> Novo projeto
                </button>
              )}
              {view === "risks" && <button className="button button-primary" type="button" onClick={() => setModal({ kind: "risk" })}><Plus size={17} /> Registrar risco</button>}
              {view === "measures" && <button className="button button-primary" type="button" onClick={() => setModal({ kind: "measure" })}><Plus size={17} /> Novo indicador</button>}
            </div>
          </div>

          {view !== "bitrix" && <div className="demo-banner" role="note">
            <span className="demo-banner-icon"><CircleHelp size={16} /></span>
            <span><strong>Dados de demonstração.</strong> As alterações ficam salvas apenas neste navegador. Não use informações reais.</span>
            <button type="button" className="text-button demo-reset" onClick={resetDemo}>Restaurar exemplos</button>
          </div>}

          {view === "bitrix" && <BitrixPilot sdk={bitrixSdk} />}

          {view === "overview" && (
            <OverviewPage
              workspace={workspace}
              visibleProjects={visibleProjects}
              activeCount={activeProjects.length}
              approvedTotal={approvedTotal}
              forecastTotal={forecastTotal}
              highRisks={highRisks}
              onSelectProject={setSelectedProjectId}
              onOpenRisk={(risk) => setModal({ kind: "risk", item: risk })}
              onOpenMeasure={(measure) => setModal({ kind: "measure", item: measure })}
            />
          )}
          {view === "portfolios" && <PortfoliosPage workspace={workspace} onOpenProject={setSelectedProjectId} />}
          {view === "programs" && <ProgramsPage workspace={workspace} onOpenProject={setSelectedProjectId} />}
          {view === "projects" && <ProjectsPage workspace={workspace} projects={visibleProjects} onOpenProject={setSelectedProjectId} onEditProject={(project) => setModal({ kind: "project", item: project })} />}
          {view === "budgets" && <BudgetsPage workspace={workspace} projects={visibleProjects} onEditProject={(project) => setModal({ kind: "project", item: project })} />}
          {view === "risks" && <RisksPage workspace={workspace} projects={visibleProjects} onEdit={(risk) => setModal({ kind: "risk", item: risk })} onDelete={deleteRisk} />}
          {view === "measures" && <MeasuresPage workspace={workspace} projects={visibleProjects} onEdit={(measure) => setModal({ kind: "measure", item: measure })} onDelete={deleteMeasure} />}

          <footer className="page-footer">VexProjects · MVP de validação · {bitrixUser ? `Conectado como ${bitrixUser}` : "Modo de demonstração"}</footer>
        </main>
      </div>

      {selectedProject && (
        <ProjectDrawer
          project={selectedProject}
          workspace={workspace}
          onClose={() => setSelectedProjectId(null)}
          onEdit={() => setModal({ kind: "project", item: selectedProject })}
          onAddRisk={() => setModal({ kind: "risk", item: { id: "", projectId: selectedProject.id, title: "", probability: "Média", impact: "Média", response: "", owner: selectedProject.owner, state: "Aberto" } })}
          onAddMeasure={() => setModal({ kind: "measure", item: { id: "", projectId: selectedProject.id, name: "", baseline: 0, target: 0, current: 0, unit: "%", direction: "Maior é melhor", owner: selectedProject.owner, reviewDate: selectedProject.endDate } })}
          onEditRisk={(risk) => setModal({ kind: "risk", item: risk })}
          onEditMeasure={(measure) => setModal({ kind: "measure", item: measure })}
        />
      )}

      {modal?.kind === "project" && <ProjectModal item={modal.item} workspace={workspace} onClose={() => setModal(null)} onSave={saveProject} />}
      {modal?.kind === "risk" && <RiskModal item={modal.item} workspace={workspace} onClose={() => setModal(null)} onSave={saveRisk} />}
      {modal?.kind === "measure" && <MeasureModal item={modal.item} workspace={workspace} onClose={() => setModal(null)} onSave={saveMeasure} />}
      {toast && <div className="toast-message" role="status"><Check size={16} />{toast}</div>}
    </div>
  );
}

function OverviewPage({
  workspace,
  visibleProjects,
  activeCount,
  approvedTotal,
  forecastTotal,
  highRisks,
  onSelectProject,
  onOpenRisk,
  onOpenMeasure,
}: {
  workspace: WorkspaceData;
  visibleProjects: Project[];
  activeCount: number;
  approvedTotal: number;
  forecastTotal: number;
  highRisks: ProjectRisk[];
  onSelectProject: (id: string) => void;
  onOpenRisk: (risk: ProjectRisk) => void;
  onOpenMeasure: (measure: SuccessMeasure) => void;
}) {
  const activeMeasures = workspace.measures.slice(0, 3);
  return (
    <>
      <section className="summary-grid" aria-label="Resumo do portfólio">
        <SummaryValue label="Projetos ativos" value={String(activeCount)} icon={<FolderKanban size={18} />} detail={`${workspace.programs.length} programas`} />
        <SummaryValue label="Orçamento aprovado" value={shortMoney(approvedTotal)} icon={<CircleDollarSign size={18} />} detail="Valor de referência" />
        <SummaryValue label="Previsão atual" value={shortMoney(forecastTotal)} icon={forecastTotal > approvedTotal ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />} detail={budgetVariance(approvedTotal, forecastTotal)} />
        <SummaryValue label="Riscos altos" value={String(highRisks.length)} icon={<ShieldAlert size={18} />} detail="Em aberto ou em resposta" tone={highRisks.length > 0 ? "warning" : "normal"} />
      </section>

      <div className="overview-grid">
        <section className="panel project-panel">
          <PanelHeading title="Projetos do portfólio" subtitle="Situação, orçamento e progresso" trailing={<span className="panel-count">{visibleProjects.length} projetos</span>} />
          <ProjectTable workspace={workspace} projects={visibleProjects} onOpenProject={onSelectProject} compact />
        </section>
        <aside className="panel monitor-panel">
          <PanelHeading title="Acompanhar" subtitle="Pontos para revisão" />
          <div className="monitor-section">
            <div className="monitor-section-heading"><h3>Riscos em aberto</h3><span className="count-pill">{workspace.risks.filter((risk) => risk.state !== "Encerrado").length}</span></div>
            <div className="monitor-list">
              {workspace.risks.filter((risk) => risk.state !== "Encerrado").slice(0, 3).map((risk) => (
                <button type="button" className="monitor-item" key={risk.id} onClick={() => onOpenRisk(risk)}>
                  <RiskDot level={riskLevel(risk)} />
                  <span className="monitor-item-copy"><strong>{risk.title}</strong><small>{workspace.projects.find((project) => project.id === risk.projectId)?.name ?? "Projeto"}</small></span>
                  <ChevronRight size={15} className="monitor-chevron" />
                </button>
              ))}
              {workspace.risks.length === 0 && <EmptyMessage text="Nenhum risco registrado." />}
            </div>
          </div>
          <div className="monitor-section monitor-section-last">
            <div className="monitor-section-heading"><h3>Indicadores de sucesso</h3><span className="count-pill">{workspace.measures.length}</span></div>
            <div className="monitor-list">
              {activeMeasures.map((measure) => (
                <button type="button" className="monitor-item" key={measure.id} onClick={() => onOpenMeasure(measure)}>
                  <MeasureDot state={measureState(measure)} />
                  <span className="monitor-item-copy"><strong>{measure.name}</strong><small>{measure.current}{measure.unit} atual · meta {measure.target}{measure.unit}</small></span>
                  <ChevronRight size={15} className="monitor-chevron" />
                </button>
              ))}
              {workspace.measures.length === 0 && <EmptyMessage text="Nenhum indicador registrado." />}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

function SummaryValue({ label, value, icon, detail, tone = "normal" }: { label: string; value: string; icon: React.ReactNode; detail: string; tone?: "normal" | "warning" }) {
  return (
    <article className={`summary-value ${tone === "warning" ? "summary-warning" : ""}`}>
      <div className="summary-label-row"><span className="summary-icon">{icon}</span><span className="summary-label">{label}</span></div>
      <strong className="summary-number">{value}</strong>
      <span className="summary-detail">{detail}</span>
    </article>
  );
}

function PanelHeading({ title, subtitle, trailing }: { title: string; subtitle?: string; trailing?: React.ReactNode }) {
  return <div className="panel-heading"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>{trailing}</div>;
}

function ProjectTable({ workspace, projects, onOpenProject, compact = false }: { workspace: WorkspaceData; projects: Project[]; onOpenProject: (id: string) => void; compact?: boolean }) {
  return (
    <div className={`table-scroll ${compact ? "table-compact" : ""}`}>
      <table className="data-table project-table">
        <thead><tr><th>Projeto</th><th>Responsável</th><th>Prazo</th><th>Orçamento</th><th>Saúde</th><th>Progresso</th></tr></thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td><button type="button" className="project-link" onClick={() => onOpenProject(project.id)}>{project.name}<small>{workspace.programs.find((program) => program.id === project.programId)?.name ?? "Sem programa"}</small></button></td>
              <td>{project.owner}</td>
              <td className="nowrap">{formatDate(project.endDate)}</td>
              <td className="nowrap">{money(project.approvedBudget)}</td>
              <td><ProjectStateBadge state={project.state} /></td>
              <td><ProgressValue value={project.progress} /></td>
            </tr>
          ))}
          {projects.length === 0 && <tr><td colSpan={6}><EmptyMessage text="Nenhum projeto corresponde à busca." /></td></tr>}
        </tbody>
      </table>
    </div>
  );
}

function ProjectsPage({ workspace, projects, onOpenProject, onEditProject }: { workspace: WorkspaceData; projects: Project[]; onOpenProject: (id: string) => void; onEditProject: (project: Project) => void }) {
  return (
    <section className="panel full-panel">
      <PanelHeading title="Projetos" subtitle="Selecione um projeto para revisar seus dados." trailing={<span className="panel-count">{projects.length} registros</span>} />
      <ProjectTable workspace={workspace} projects={projects} onOpenProject={onOpenProject} />
      {projects.length > 0 && <div className="panel-bottom-note"><ClipboardList size={15} /> Selecione o nome para abrir o resumo. <button className="text-button" type="button" onClick={() => onEditProject(projects[0])}>Editar o primeiro projeto</button></div>}
    </section>
  );
}

function PortfoliosPage({ workspace, onOpenProject }: { workspace: WorkspaceData; onOpenProject: (id: string) => void }) {
  const totalApproved = workspace.projects.reduce((sum, project) => sum + project.approvedBudget, 0);
  const totalForecast = workspace.projects.reduce((sum, project) => sum + project.forecastBudget, 0);
  return (
    <div className="portfolio-layout">
      <section className="panel portfolio-summary">
        <div className="portfolio-mark"><BriefcaseBusiness size={22} /></div>
        <div className="portfolio-details">
          <div className="portfolio-title-line"><div><h2>{workspace.portfolio.name}</h2><span className="status-pill status-active">Em acompanhamento</span></div></div>
          <p>{workspace.portfolio.objective}</p>
          <div className="portfolio-meta"><span><UserRound size={15} /> Patrocinador: {workspace.portfolio.sponsor}</span><span><FolderKanban size={15} /> {workspace.projects.length} projetos</span><span><Layers3 size={15} /> {workspace.programs.length} programas</span></div>
        </div>
      </section>
      <section className="portfolio-stat-row">
        <SummaryValue label="Orçamento aprovado" value={shortMoney(totalApproved)} icon={<Wallet size={18} />} detail="Soma dos projetos" />
        <SummaryValue label="Previsão atual" value={shortMoney(totalForecast)} icon={<Gauge size={18} />} detail={budgetVariance(totalApproved, totalForecast)} />
        <SummaryValue label="Indicadores acompanhados" value={String(workspace.measures.length)} icon={<Target size={18} />} detail="Metas de sucesso" />
      </section>
      <section className="panel full-panel">
        <PanelHeading title="Projetos incluídos" subtitle="A composição atual do portfólio de demonstração." />
        <ProjectTable workspace={workspace} projects={workspace.projects} onOpenProject={onOpenProject} />
      </section>
    </div>
  );
}

function ProgramsPage({ workspace, onOpenProject }: { workspace: WorkspaceData; onOpenProject: (id: string) => void }) {
  return (
    <div className="program-list">
      {workspace.programs.map((program) => {
        const projects = workspace.projects.filter((project) => project.programId === program.id);
        const budget = projects.reduce((sum, project) => sum + project.approvedBudget, 0);
        return (
          <section className="panel program-panel" key={program.id}>
            <div className="program-header"><span className="program-icon"><Layers3 size={19} /></span><div><h2>{program.name}</h2><p>{program.objective}</p></div><span className="panel-count">{projects.length} projetos</span></div>
            <div className="program-meta"><span><UserRound size={15} /> Responsável: {program.owner}</span><span><Wallet size={15} /> Orçamento aprovado: {money(budget)}</span></div>
            <div className="program-projects">
              {projects.map((project) => <button type="button" className="program-project-row" key={project.id} onClick={() => onOpenProject(project.id)}><span>{project.name}</span><ProjectStateBadge state={project.state} /><ChevronRight size={16} /></button>)}
              {projects.length === 0 && <EmptyMessage text="Este programa ainda não tem projetos." />}
            </div>
          </section>
        );
      })}
      {workspace.programs.length === 0 && <section className="panel empty-panel"><EmptyMessage text="Nenhum programa cadastrado." /></section>}
    </div>
  );
}

function BudgetsPage({ workspace, projects, onEditProject }: { workspace: WorkspaceData; projects: Project[]; onEditProject: (project: Project) => void }) {
  const approved = projects.reduce((sum, project) => sum + project.approvedBudget, 0);
  const actual = projects.reduce((sum, project) => sum + project.actualCost, 0);
  const forecast = projects.reduce((sum, project) => sum + project.forecastBudget, 0);
  return (
    <>
      <section className="budget-summary-grid">
        <SummaryValue label="Aprovado" value={money(approved)} icon={<Wallet size={18} />} detail="Baseline financeira" />
        <SummaryValue label="Realizado" value={money(actual)} icon={<CircleDollarSign size={18} />} detail={`${approved ? Math.round((actual / approved) * 100) : 0}% do aprovado`} />
        <SummaryValue label="Previsão final" value={money(forecast)} icon={forecast > approved ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />} detail={budgetVariance(approved, forecast)} tone={forecast > approved ? "warning" : "normal"} />
      </section>
      <section className="panel full-panel">
        <PanelHeading title="Orçamento por projeto" subtitle="Ajuste o realizado e a previsão ao editar o projeto." />
        <div className="table-scroll">
          <table className="data-table budget-table">
            <thead><tr><th>Projeto</th><th>Aprovado</th><th>Realizado</th><th>Previsão final</th><th>Variação prevista</th><th></th></tr></thead>
            <tbody>{projects.map((project) => {
              const variance = project.forecastBudget - project.approvedBudget;
              return <tr key={project.id}><td><strong>{project.name}</strong><small className="table-subline">{workspace.programs.find((program) => program.id === project.programId)?.name ?? "Sem programa"}</small></td><td>{money(project.approvedBudget)}</td><td>{money(project.actualCost)}</td><td>{money(project.forecastBudget)}</td><td><span className={`variance ${variance > 0 ? "variance-over" : "variance-under"}`}>{variance > 0 ? "+" : ""}{money(variance)}</span></td><td><button className="button button-small" type="button" onClick={() => onEditProject(project)}>Editar</button></td></tr>;
            })}{projects.length === 0 && <tr><td colSpan={6}><EmptyMessage text="Nenhum orçamento encontrado." /></td></tr>}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function RisksPage({ workspace, projects, onEdit, onDelete }: { workspace: WorkspaceData; projects: Project[]; onEdit: (risk: ProjectRisk) => void; onDelete: (id: string) => void }) {
  const projectIds = new Set(projects.map((project) => project.id));
  const risks = workspace.risks.filter((risk) => projectIds.has(risk.projectId));
  return (
    <section className="panel full-panel">
      <PanelHeading title="Registro de riscos" subtitle="Probabilidade, impacto e resposta planejada." trailing={<span className="panel-count">{risks.filter((risk) => risk.state !== "Encerrado").length} em aberto</span>} />
      <div className="table-scroll"><table className="data-table risks-table"><thead><tr><th>Risco</th><th>Projeto</th><th>Probabilidade</th><th>Impacto</th><th>Nível</th><th>Responsável</th><th>Situação</th><th></th></tr></thead><tbody>
        {risks.map((risk) => <tr key={risk.id}><td><button type="button" className="project-link" onClick={() => onEdit(risk)}>{risk.title}<small>{risk.response}</small></button></td><td>{projectName(workspace, risk.projectId)}</td><td>{risk.probability}</td><td>{risk.impact}</td><td><RiskBadge level={riskLevel(risk)} /></td><td>{risk.owner}</td><td><span className={`status-pill ${risk.state === "Encerrado" ? "status-done" : risk.state === "Em resposta" ? "status-warning" : "status-neutral"}`}>{risk.state}</span></td><td><RowActions onEdit={() => onEdit(risk)} onDelete={() => onDelete(risk.id)} /></td></tr>)}
        {risks.length === 0 && <tr><td colSpan={8}><EmptyMessage text="Nenhum risco registrado. Use “Registrar risco” para começar." /></td></tr>}
      </tbody></table></div>
    </section>
  );
}

function MeasuresPage({ workspace, projects, onEdit, onDelete }: { workspace: WorkspaceData; projects: Project[]; onEdit: (measure: SuccessMeasure) => void; onDelete: (id: string) => void }) {
  const projectIds = new Set(projects.map((project) => project.id));
  const measures = workspace.measures.filter((measure) => projectIds.has(measure.projectId));
  return (
    <section className="panel full-panel">
      <PanelHeading title="Indicadores de sucesso" subtitle="Compare a linha de base, a meta e o valor observado." trailing={<span className="panel-count">{measures.length} indicadores</span>} />
      <div className="table-scroll"><table className="data-table measures-table"><thead><tr><th>Indicador</th><th>Projeto</th><th>Linha de base</th><th>Meta</th><th>Atual</th><th>Progresso</th><th>Responsável</th><th></th></tr></thead><tbody>
        {measures.map((measure) => <tr key={measure.id}><td><button type="button" className="project-link" onClick={() => onEdit(measure)}>{measure.name}<small>Revisão: {formatDate(measure.reviewDate)}</small></button></td><td>{projectName(workspace, measure.projectId)}</td><td>{measure.baseline}{measure.unit}</td><td>{measure.target}{measure.unit}</td><td><strong>{measure.current}{measure.unit}</strong></td><td><MeasureProgress measure={measure} /></td><td>{measure.owner}</td><td><RowActions onEdit={() => onEdit(measure)} onDelete={() => onDelete(measure.id)} /></td></tr>)}
        {measures.length === 0 && <tr><td colSpan={8}><EmptyMessage text="Nenhum indicador registrado. Use “Novo indicador” para começar." /></td></tr>}
      </tbody></table></div>
    </section>
  );
}

function ProjectDrawer({
  project,
  workspace,
  onClose,
  onEdit,
  onAddRisk,
  onAddMeasure,
  onEditRisk,
  onEditMeasure,
}: {
  project: Project;
  workspace: WorkspaceData;
  onClose: () => void;
  onEdit: () => void;
  onAddRisk: () => void;
  onAddMeasure: () => void;
  onEditRisk: (risk: ProjectRisk) => void;
  onEditMeasure: (measure: SuccessMeasure) => void;
}) {
  const risks = workspace.risks.filter((risk) => risk.projectId === project.id);
  const measures = workspace.measures.filter((measure) => measure.projectId === project.id);
  return (
    <div className="drawer-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="project-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div className="drawer-top"><span className="drawer-label">Resumo do projeto</span><button className="icon-button" type="button" onClick={onClose} aria-label="Fechar resumo"><X size={19} /></button></div>
        <h2 id="drawer-title">{project.name}</h2>
        <div className="drawer-status-row"><ProjectStateBadge state={project.state} /><span className="drawer-program">{workspace.programs.find((program) => program.id === project.programId)?.name}</span></div>
        <div className="drawer-actions"><button className="button button-primary" type="button" onClick={onEdit}>Editar projeto</button><button className="button" type="button" onClick={onClose}>Fechar</button></div>
        <div className="drawer-section"><h3>Resultado esperado</h3><p>{project.expectedBenefit || "Nenhum benefício esperado registrado."}</p></div>
        <div className="drawer-metrics"><div><span>Responsável</span><strong>{project.owner}</strong></div><div><span>Prazo final</span><strong>{formatDate(project.endDate)}</strong></div><div><span>Orçamento aprovado</span><strong>{money(project.approvedBudget)}</strong></div><div><span>Previsão final</span><strong>{money(project.forecastBudget)}</strong></div></div>
        <div className="drawer-section drawer-section-lined"><div className="section-title-row"><h3>Riscos</h3><button className="text-button" type="button" onClick={onAddRisk}>Adicionar</button></div>
          {risks.length ? risks.map((risk) => <button type="button" className="drawer-list-item" key={risk.id} onClick={() => onEditRisk(risk)}><RiskDot level={riskLevel(risk)} /><span>{risk.title}<small>{risk.probability} probabilidade · {risk.impact} impacto</small></span><ChevronRight size={15} /></button>) : <EmptyMessage text="Nenhum risco vinculado." />}
        </div>
        <div className="drawer-section drawer-section-lined"><div className="section-title-row"><h3>Indicadores</h3><button className="text-button" type="button" onClick={onAddMeasure}>Adicionar</button></div>
          {measures.length ? measures.map((measure) => <button type="button" className="drawer-list-item" key={measure.id} onClick={() => onEditMeasure(measure)}><MeasureDot state={measureState(measure)} /><span>{measure.name}<small>{measure.current}{measure.unit} atual · meta {measure.target}{measure.unit}</small></span><ChevronRight size={15} /></button>) : <EmptyMessage text="Nenhum indicador vinculado." />}
        </div>
      </aside>
    </div>
  );
}

function ProjectModal({ item, workspace, onClose, onSave }: { item?: Project; workspace: WorkspaceData; onClose: () => void; onSave: (draft: ProjectDraft, id?: string) => void }) {
  const [name, setName] = useState(item?.name ?? "");
  const [programId, setProgramId] = useState(item?.programId ?? workspace.programs[0]?.id ?? "");
  const [owner, setOwner] = useState(item?.owner ?? "");
  const [sponsor, setSponsor] = useState(item?.sponsor ?? "");
  const [startDate, setStartDate] = useState(item?.startDate ?? "");
  const [endDate, setEndDate] = useState(item?.endDate ?? "");
  const [state, setState] = useState<ProjectState>(item?.state ?? "Em andamento");
  const [progress, setProgress] = useState(String(item?.progress ?? 0));
  const [approvedBudget, setApprovedBudget] = useState(String(item?.approvedBudget ?? 0));
  const [forecastBudget, setForecastBudget] = useState(String(item?.forecastBudget ?? 0));
  const [actualCost, setActualCost] = useState(String(item?.actualCost ?? 0));
  const [expectedBenefit, setExpectedBenefit] = useState(item?.expectedBenefit ?? "");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const approved = Number(approvedBudget);
    const forecast = Number(forecastBudget);
    const actual = Number(actualCost);
    const completion = Number(progress);
    if (!name.trim() || !owner.trim() || !programId) return setError("Informe o nome, o responsável e o programa.");
    if ([approved, forecast, actual, completion].some((value) => !Number.isFinite(value) || value < 0)) return setError("Use valores iguais ou maiores que zero.");
    if (completion > 100) return setError("O progresso deve ficar entre 0 e 100%.");
    onSave({ name: name.trim(), programId, owner: owner.trim(), sponsor: sponsor.trim(), startDate, endDate, state, progress: completion, approvedBudget: approved, forecastBudget: forecast, actualCost: actual, expectedBenefit: expectedBenefit.trim() }, item?.id);
  }

  return <ModalShell title={item ? "Editar projeto" : "Novo projeto"} onClose={onClose}>
    <form className="form-grid" onSubmit={submit}>
      <Field label="Nome do projeto" className="span-2"><input required autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex.: Evolução do portal do cliente" /></Field>
      <Field label="Programa"><select value={programId} onChange={(event) => setProgramId(event.target.value)}>{workspace.programs.map((program) => <option key={program.id} value={program.id}>{program.name}</option>)}</select></Field>
      <Field label="Responsável"><input required value={owner} onChange={(event) => setOwner(event.target.value)} placeholder="Nome do responsável" /></Field>
      <Field label="Patrocinador"><input value={sponsor} onChange={(event) => setSponsor(event.target.value)} placeholder="Área ou patrocinador" /></Field>
      <Field label="Situação"><select value={state} onChange={(event) => setState(event.target.value as ProjectState)}><option>Em andamento</option><option>Atenção</option><option>Pausado</option><option>Concluído</option></select></Field>
      <Field label="Data de início"><input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} /></Field>
      <Field label="Prazo final"><input type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} /></Field>
      <Field label="Progresso (%)"><input type="number" min="0" max="100" step="1" value={progress} onChange={(event) => setProgress(event.target.value)} /></Field>
      <Field label="Orçamento aprovado (R$)"><input type="number" min="0" step="1000" value={approvedBudget} onChange={(event) => setApprovedBudget(event.target.value)} /></Field>
      <Field label="Previsão final (R$)"><input type="number" min="0" step="1000" value={forecastBudget} onChange={(event) => setForecastBudget(event.target.value)} /></Field>
      <Field label="Custo realizado (R$)"><input type="number" min="0" step="1000" value={actualCost} onChange={(event) => setActualCost(event.target.value)} /></Field>
      <Field label="Benefício esperado" className="span-2"><textarea rows={3} value={expectedBenefit} onChange={(event) => setExpectedBenefit(event.target.value)} placeholder="Que resultado a organização espera obter?" /></Field>
      {error && <p className="form-error span-2" role="alert">{error}</p>}
      <div className="form-actions span-2"><button type="button" className="button" onClick={onClose}>Cancelar</button><button type="submit" className="button button-primary">{item ? "Salvar alterações" : "Criar projeto"}</button></div>
    </form>
  </ModalShell>;
}

function RiskModal({ item, workspace, onClose, onSave }: { item?: ProjectRisk; workspace: WorkspaceData; onClose: () => void; onSave: (draft: RiskDraft, id?: string) => void }) {
  const [projectId, setProjectId] = useState(item?.projectId ?? workspace.projects[0]?.id ?? "");
  const [title, setTitle] = useState(item?.title ?? "");
  const [probability, setProbability] = useState<RiskRating>(item?.probability ?? "Média");
  const [impact, setImpact] = useState<RiskRating>(item?.impact ?? "Média");
  const [owner, setOwner] = useState(item?.owner ?? "");
  const [response, setResponse] = useState(item?.response ?? "");
  const [state, setState] = useState<RiskState>(item?.state ?? "Aberto");
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!projectId || !title.trim() || !owner.trim()) return setError("Informe o projeto, o risco e o responsável.");
    onSave({ projectId, title: title.trim(), probability, impact, owner: owner.trim(), response: response.trim(), state }, item?.id || undefined);
  }
  return <ModalShell title={item?.id ? "Editar risco" : "Registrar risco"} onClose={onClose}>
    <form className="form-grid" onSubmit={submit}>
      <Field label="Projeto"><select value={projectId} onChange={(event) => setProjectId(event.target.value)}>{workspace.projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></Field>
      <Field label="Situação"><select value={state} onChange={(event) => setState(event.target.value as RiskState)}><option>Aberto</option><option>Em resposta</option><option>Encerrado</option></select></Field>
      <Field label="Descrição do risco" className="span-2"><input required autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Que evento incerto pode afetar o projeto?" /></Field>
      <Field label="Probabilidade"><select value={probability} onChange={(event) => setProbability(event.target.value as RiskRating)}><option>Baixa</option><option>Média</option><option>Alta</option></select></Field>
      <Field label="Impacto"><select value={impact} onChange={(event) => setImpact(event.target.value as RiskRating)}><option>Baixa</option><option>Média</option><option>Alta</option></select></Field>
      <Field label="Responsável pela resposta"><input required value={owner} onChange={(event) => setOwner(event.target.value)} placeholder="Nome do responsável" /></Field>
      <Field label="Resposta planejada"><textarea rows={2} value={response} onChange={(event) => setResponse(event.target.value)} placeholder="Ação para reduzir probabilidade ou impacto" /></Field>
      {error && <p className="form-error span-2" role="alert">{error}</p>}
      <div className="form-actions span-2"><button type="button" className="button" onClick={onClose}>Cancelar</button><button type="submit" className="button button-primary">Salvar risco</button></div>
    </form>
  </ModalShell>;
}

function MeasureModal({ item, workspace, onClose, onSave }: { item?: SuccessMeasure; workspace: WorkspaceData; onClose: () => void; onSave: (draft: MeasureDraft, id?: string) => void }) {
  const [projectId, setProjectId] = useState(item?.projectId ?? workspace.projects[0]?.id ?? "");
  const [name, setName] = useState(item?.name ?? "");
  const [baseline, setBaseline] = useState(String(item?.baseline ?? 0));
  const [target, setTarget] = useState(String(item?.target ?? 0));
  const [current, setCurrent] = useState(String(item?.current ?? 0));
  const [unit, setUnit] = useState(item?.unit ?? "%");
  const [direction, setDirection] = useState<SuccessMeasure["direction"]>(item?.direction ?? "Maior é melhor");
  const [owner, setOwner] = useState(item?.owner ?? "");
  const [reviewDate, setReviewDate] = useState(item?.reviewDate ?? "");
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = [Number(baseline), Number(target), Number(current)];
    if (!projectId || !name.trim() || !owner.trim()) return setError("Informe o projeto, o indicador e o responsável.");
    if (values.some((value) => !Number.isFinite(value))) return setError("Informe valores numéricos válidos.");
    onSave({ projectId, name: name.trim(), baseline: values[0], target: values[1], current: values[2], unit: unit.trim() || "%", direction, owner: owner.trim(), reviewDate }, item?.id || undefined);
  }
  return <ModalShell title={item?.id ? "Editar indicador" : "Novo indicador"} onClose={onClose}>
    <form className="form-grid" onSubmit={submit}>
      <Field label="Projeto"><select value={projectId} onChange={(event) => setProjectId(event.target.value)}>{workspace.projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></Field>
      <Field label="Responsável"><input required value={owner} onChange={(event) => setOwner(event.target.value)} placeholder="Dono do resultado" /></Field>
      <Field label="Indicador de sucesso" className="span-2"><input required autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Ex.: Solicitações resolvidas no portal" /></Field>
      <Field label="Linha de base"><input type="number" step="any" value={baseline} onChange={(event) => setBaseline(event.target.value)} /></Field>
      <Field label="Meta"><input type="number" step="any" value={target} onChange={(event) => setTarget(event.target.value)} /></Field>
      <Field label="Valor atual"><input type="number" step="any" value={current} onChange={(event) => setCurrent(event.target.value)} /></Field>
      <Field label="Unidade"><input value={unit} onChange={(event) => setUnit(event.target.value)} placeholder="%, horas, R$..." /></Field>
      <Field label="Direção desejada"><select value={direction} onChange={(event) => setDirection(event.target.value as SuccessMeasure["direction"])}><option>Maior é melhor</option><option>Menor é melhor</option></select></Field>
      <Field label="Próxima revisão"><input type="date" value={reviewDate} onChange={(event) => setReviewDate(event.target.value)} /></Field>
      {error && <p className="form-error span-2" role="alert">{error}</p>}
      <div className="form-actions span-2"><button type="button" className="button" onClick={onClose}>Cancelar</button><button type="submit" className="button button-primary">Salvar indicador</button></div>
    </form>
  </ModalShell>;
}

function ModalShell({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) { if (event.key === "Escape") onClose(); }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  return <div className="modal-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="modal-shell" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><div><h2 id="modal-title">{title}</h2><p>Dados de demonstração neste navegador</p></div><button className="icon-button" type="button" onClick={onClose} aria-label="Fechar formulário"><X size={19} /></button></div>{children}</section></div>;
}

function Field({ label, className = "", children }: { label: string; className?: string; children: React.ReactNode }) {
  return <label className={`field ${className}`}><span>{label}</span>{children}</label>;
}

function ProgressValue({ value }: { value: number }) {
  return <span className="progress-cell"><span className="progress-label">{Math.round(value)}%</span><span className="progress-track"><span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></span></span>;
}

function MeasureProgress({ measure }: { measure: SuccessMeasure }) {
  const progress = measureProgress(measure);
  const state = measureState(measure);
  return <div className="measure-progress"><ProgressValue value={progress} /><span className={`status-pill ${state === "Atingida" ? "status-done" : state === "Atenção" ? "status-warning" : "status-active"}`}>{state}</span></div>;
}

function ProjectStateBadge({ state }: { state: ProjectState }) {
  const variant = state === "Concluído" ? "status-done" : state === "Atenção" ? "status-warning" : state === "Pausado" ? "status-neutral" : "status-active";
  return <span className={`status-pill ${variant}`}><span className="status-dot" />{state}</span>;
}

function RiskBadge({ level }: { level: "Alto" | "Médio" | "Baixo" }) {
  return <span className={`status-pill ${level === "Alto" ? "status-danger" : level === "Médio" ? "status-warning" : "status-done"}`}><span className="status-dot" />{level}</span>;
}

function RiskDot({ level }: { level: "Alto" | "Médio" | "Baixo" }) {
  return <span className={`risk-dot risk-${level.toLocaleLowerCase("pt-BR")}`} aria-hidden="true" />;
}

function MeasureDot({ state }: { state: "Atingida" | "No caminho" | "Atenção" }) {
  return <span className={`measure-dot measure-${state.toLocaleLowerCase("pt-BR").replaceAll(" ", "-")}`} aria-hidden="true" />;
}

function RowActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return <span className="row-actions"><button type="button" className="button button-small" onClick={onEdit}>Editar</button><button type="button" className="icon-button subtle-danger" onClick={() => { if (window.confirm("Remover este registro da demonstração?")) onDelete(); }} aria-label="Remover registro"><Trash2 size={15} /></button></span>;
}

function EmptyMessage({ text }: { text: string }) {
  return <div className="empty-message">{text}</div>;
}

function projectName(workspace: WorkspaceData, id: string): string {
  return workspace.projects.find((project) => project.id === id)?.name ?? "Projeto removido";
}

function budgetVariance(approved: number, forecast: number): string {
  if (approved === 0) return "Sem orçamento aprovado";
  const delta = forecast - approved;
  const percent = Math.round((delta / approved) * 100);
  if (delta === 0) return "Igual ao aprovado";
  return `${delta > 0 ? "+" : ""}${percent}% em relação ao aprovado`;
}

export default App;
