import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  Gauge,
  LayoutDashboard,
  ListChecks,
  LockKeyhole,
  LucideIcon,
  Mail,
  MessageSquareText,
  PieChart,
  RefreshCcw,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

type View = "overview" | "diagnostic" | "inventory" | "actions" | "reports" | "commercial";

type Company = {
  id: string;
  name: string;
  sector: string;
  employees: number;
  units: number;
  compliance: number;
  responseRate: number;
  criticalRisks: number;
  actionsOpen: number;
  tier: string;
  readiness: string;
};

type Dimension = {
  label: string;
  score: number;
  trend: string;
  status: "Crítico" | "Atenção" | "Estável";
  description: string;
};

type Risk = {
  name: string;
  area: string;
  source: string;
  probability: number;
  severity: number;
  level: "Baixo" | "Moderado" | "Alto" | "Crítico";
  owner: string;
};

type ActionItem = {
  id: number;
  title: string;
  owner: string;
  due: string;
  status: "Aberta" | "Em andamento" | "Validando" | "Concluída";
  risk: string;
  evidence: string;
};

const navItems: Array<{ id: View; label: string; icon: LucideIcon }> = [
  { id: "overview", label: "Visão Geral", icon: LayoutDashboard },
  { id: "diagnostic", label: "Diagnóstico", icon: SearchCheck },
  { id: "inventory", label: "Inventário", icon: ShieldCheck },
  { id: "actions", label: "Plano de Ação", icon: ListChecks },
  { id: "reports", label: "Relatórios", icon: FileCheck2 },
  { id: "commercial", label: "Oferta", icon: Target },
];

const companies: Company[] = [
  {
    id: "atlas",
    name: "Atlas Atendimento",
    sector: "Call center",
    employees: 420,
    units: 3,
    compliance: 72,
    responseRate: 84,
    criticalRisks: 4,
    actionsOpen: 11,
    tier: "Gestão",
    readiness: "Risco controlável",
  },
  {
    id: "vitale",
    name: "Vitale Saúde",
    sector: "Saúde",
    employees: 180,
    units: 2,
    compliance: 61,
    responseRate: 68,
    criticalRisks: 6,
    actionsOpen: 16,
    tier: "Executivo",
    readiness: "Requer intervenção",
  },
  {
    id: "brava",
    name: "Brava Varejo",
    sector: "Varejo",
    employees: 95,
    units: 5,
    compliance: 81,
    responseRate: 91,
    criticalRisks: 2,
    actionsOpen: 7,
    tier: "Essencial",
    readiness: "Pronto para revisão",
  },
];

const dimensions: Dimension[] = [
  {
    label: "Carga e ritmo",
    score: 78,
    trend: "+12%",
    status: "Crítico",
    description: "Pressão por metas, pausas insuficientes e jornada com picos recorrentes.",
  },
  {
    label: "Autonomia",
    score: 54,
    trend: "-4%",
    status: "Atenção",
    description: "Baixa margem de decisão em equipes operacionais e suporte.",
  },
  {
    label: "Apoio da liderança",
    score: 47,
    trend: "+3%",
    status: "Atenção",
    description: "Sinais de comunicação irregular e dificuldade de escalonamento.",
  },
  {
    label: "Assédio e conflitos",
    score: 31,
    trend: "-8%",
    status: "Estável",
    description: "Baixa incidência reportada, mas monitoramento precisa preservar anonimato.",
  },
  {
    label: "Reconhecimento",
    score: 69,
    trend: "+9%",
    status: "Atenção",
    description: "Percepção de pouca clareza sobre critérios de avaliação e recompensa.",
  },
  {
    label: "Segurança psicológica",
    score: 73,
    trend: "+15%",
    status: "Crítico",
    description: "Receio de retaliação em relatos sensíveis exige canal confiável.",
  },
];

const risks: Risk[] = [
  {
    name: "Sobrecarga operacional em picos de atendimento",
    area: "Operações",
    source: "Questionário anônimo + absenteísmo",
    probability: 5,
    severity: 4,
    level: "Crítico",
    owner: "SESMT",
  },
  {
    name: "Baixa previsibilidade de pausas",
    area: "Atendimento",
    source: "Entrevistas e escala",
    probability: 4,
    severity: 4,
    level: "Alto",
    owner: "Operações",
  },
  {
    name: "Comunicação de liderança inconsistente",
    area: "Supervisão",
    source: "Survey psicossocial",
    probability: 4,
    severity: 3,
    level: "Alto",
    owner: "RH",
  },
  {
    name: "Relatos sensíveis com baixa confiança no canal",
    area: "Todas",
    source: "Canal confidencial",
    probability: 3,
    severity: 4,
    level: "Alto",
    owner: "Compliance",
  },
  {
    name: "Critérios de reconhecimento pouco transparentes",
    area: "Comercial",
    source: "Pesquisa de clima",
    probability: 3,
    severity: 2,
    level: "Moderado",
    owner: "RH",
  },
];

const initialActions: ActionItem[] = [
  {
    id: 1,
    title: "Revisar escala de pausas em operações críticas",
    owner: "Operações",
    due: "10/05/2026",
    status: "Em andamento",
    risk: "Sobrecarga operacional",
    evidence: "Nova escala + ata de validação",
  },
  {
    id: 2,
    title: "Implantar rotina quinzenal de escuta com supervisores",
    owner: "RH",
    due: "18/05/2026",
    status: "Aberta",
    risk: "Apoio da liderança",
    evidence: "Calendário + lista de presença",
  },
  {
    id: 3,
    title: "Publicar política de confidencialidade do diagnóstico",
    owner: "Compliance",
    due: "25/04/2026",
    status: "Validando",
    risk: "Segurança psicológica",
    evidence: "Política assinada",
  },
  {
    id: 4,
    title: "Treinar liderança em prevenção de risco psicossocial",
    owner: "SST",
    due: "28/05/2026",
    status: "Aberta",
    risk: "Comunicação inconsistente",
    evidence: "Certificados + avaliação",
  },
];

const reportSections = [
  "Contexto da organização",
  "Metodologia de identificação",
  "Critérios de severidade e probabilidade",
  "Inventário de riscos psicossociais",
  "Plano de ação e evidências",
  "Revisão periódica e governança",
];

const statusOrder: ActionItem["status"][] = ["Aberta", "Em andamento", "Validando", "Concluída"];

function App() {
  const [activeView, setActiveView] = useState<View>("overview");
  const [selectedCompanyId, setSelectedCompanyId] = useState(companies[0].id);
  const [actions, setActions] = useState(initialActions);

  const selectedCompany = companies.find((company) => company.id === selectedCompanyId) ?? companies[0];
  const activeNav = navItems.find((item) => item.id === activeView);

  const daysToEnforcement = useMemo(() => {
    const enforcement = new Date("2026-05-26T00:00:00-03:00").getTime();
    const today = new Date().getTime();
    return Math.max(0, Math.ceil((enforcement - today) / (1000 * 60 * 60 * 24)));
  }, []);

  const completedActions = actions.filter((action) => action.status === "Concluída").length;
  const actionProgress = Math.round((completedActions / actions.length) * 100);

  function advanceAction(actionId: number) {
    setActions((current) =>
      current.map((action) => {
        if (action.id !== actionId) return action;
        const nextIndex = (statusOrder.indexOf(action.status) + 1) % statusOrder.length;
        return { ...action, status: statusOrder[nextIndex] };
      }),
    );
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Navegação principal">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <ShieldCheck size={22} />
          </div>
          <div>
            <strong>NR-01 Inteligente</strong>
            <span>GRO psicossocial</span>
          </div>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={item.id === activeView ? "nav-item active" : "nav-item"}
                key={item.id}
                onClick={() => setActiveView(item.id)}
                title={item.label}
                type="button"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-note">
          <CalendarClock size={17} />
          <div>
            <strong>{daysToEnforcement} dias</strong>
            <span>para início das autuações em 26/05/2026</span>
          </div>
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div>
            <span className="eyebrow">{activeNav?.label}</span>
            <h1>Regularização contínua de riscos psicossociais no PGR</h1>
          </div>

          <div className="topbar-actions">
            <label className="company-select">
              <Building2 size={17} />
              <select value={selectedCompanyId} onChange={(event) => setSelectedCompanyId(event.target.value)}>
                {companies.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.name}
                  </option>
                ))}
              </select>
            </label>
            <button className="primary-button" type="button" onClick={() => setActiveView("reports")}>
              <FileCheck2 size={17} />
              Relatório PGR
            </button>
          </div>
        </header>

        <section className="company-strip" aria-label="Resumo da empresa selecionada">
          <Metric label="Empresa" value={selectedCompany.name} helper={`${selectedCompany.sector} · ${selectedCompany.units} unidades`} icon={Building2} />
          <Metric label="Colaboradores" value={selectedCompany.employees.toString()} helper={`Plano ${selectedCompany.tier}`} icon={Users} />
          <Metric label="Aderência" value={`${selectedCompany.compliance}%`} helper={selectedCompany.readiness} icon={Gauge} />
          <Metric label="Ações abertas" value={selectedCompany.actionsOpen.toString()} helper={`${selectedCompany.criticalRisks} riscos críticos`} icon={AlertTriangle} />
        </section>

        {activeView === "overview" && (
          <Overview
            actionProgress={actionProgress}
            company={selectedCompany}
            daysToEnforcement={daysToEnforcement}
            setActiveView={setActiveView}
          />
        )}
        {activeView === "diagnostic" && <Diagnostic company={selectedCompany} />}
        {activeView === "inventory" && <Inventory />}
        {activeView === "actions" && <Actions actions={actions} advanceAction={advanceAction} progress={actionProgress} />}
        {activeView === "reports" && <Reports company={selectedCompany} />}
        {activeView === "commercial" && <Commercial />}
      </main>
    </div>
  );
}

function Metric({
  label,
  value,
  helper,
  icon: Icon,
}: {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
}) {
  return (
    <article className="metric-card">
      <Icon size={19} />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{helper}</small>
      </div>
    </article>
  );
}

function Overview({
  company,
  daysToEnforcement,
  actionProgress,
  setActiveView,
}: {
  company: Company;
  daysToEnforcement: number;
  actionProgress: number;
  setActiveView: (view: View) => void;
}) {
  return (
    <div className="content-grid two-columns">
      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Painel executivo</span>
            <h2>Prontidão regulatória</h2>
          </div>
          <span className="status-pill warning">Em preparação</span>
        </div>

        <div className="readiness-layout">
          <div className="readiness-score" style={{ "--score": company.compliance } as React.CSSProperties}>
            <span>{company.compliance}%</span>
            <small>compliance operacional</small>
          </div>
          <div className="readiness-copy">
            <h3>{company.readiness}</h3>
            <p>
              O foco agora é fechar evidências, validar plano de ação e manter revisão periódica antes de
              26/05/2026, data de início das autuações pela Inspeção do Trabalho.
            </p>
            <div className="inline-actions">
              <button type="button" onClick={() => setActiveView("actions")}>
                <ListChecks size={16} />
                Ver ações
              </button>
              <button type="button" onClick={() => setActiveView("inventory")}>
                <PieChart size={16} />
                Matriz de risco
              </button>
            </div>
          </div>
        </div>

        <div className="timeline">
          <TimelineItem label="Diagnóstico" value="84% respondido" state="done" />
          <TimelineItem label="Inventário" value="5 riscos mapeados" state="done" />
          <TimelineItem label="Plano" value={`${actionProgress}% executado`} state="active" />
          <TimelineItem label="Revisão" value={`${daysToEnforcement} dias restantes`} state="next" />
        </div>
      </section>

      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Risco e custo</span>
            <h2>Sinais que exigem decisão</h2>
          </div>
          <Activity size={22} />
        </div>

        <div className="signal-list">
          <Signal label="Afastamentos relacionados" value="18" helper="+15% no trimestre" tone="danger" />
          <Signal label="Áreas críticas" value="4" helper="Operações lidera" tone="warning" />
          <Signal label="Evidências pendentes" value="9" helper="3 vencem nesta semana" tone="info" />
          <Signal label="Adesão anônima" value={`${company.responseRate}%`} helper="amostra suficiente" tone="success" />
        </div>
      </section>

      <section className="workspace-panel wide">
        <div className="section-header">
          <div>
            <span className="eyebrow">Tendência psicossocial</span>
            <h2>Dimensões priorizadas para intervenção</h2>
          </div>
          <button className="ghost-button" type="button" onClick={() => setActiveView("diagnostic")}>
            Abrir diagnóstico
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="dimension-bars">
          {dimensions.slice(0, 5).map((dimension) => (
            <div className="bar-row" key={dimension.label}>
              <span>{dimension.label}</span>
              <div className="bar-track" aria-hidden="true">
                <div className={dimension.score > 70 ? "bar-fill danger" : dimension.score > 50 ? "bar-fill warning" : "bar-fill"} style={{ width: `${dimension.score}%` }} />
              </div>
              <strong>{dimension.score}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function TimelineItem({ label, value, state }: { label: string; value: string; state: "done" | "active" | "next" }) {
  return (
    <div className={`timeline-item ${state}`}>
      <CheckCircle2 size={18} />
      <strong>{label}</strong>
      <span>{value}</span>
    </div>
  );
}

function Signal({ label, value, helper, tone }: { label: string; value: string; helper: string; tone: string }) {
  return (
    <div className={`signal ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{helper}</small>
    </div>
  );
}

function Diagnostic({ company }: { company: Company }) {
  return (
    <div className="content-grid two-columns">
      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Coleta anônima</span>
            <h2>Diagnóstico psicossocial</h2>
          </div>
          <span className="status-pill success">Amostra válida</span>
        </div>

        <div className="survey-box">
          <div className="survey-link">
            <LockKeyhole size={18} />
            <span>nr01.app/d/{company.id}/anonimo</span>
            <button title="Enviar convite por e-mail" type="button">
              <Mail size={16} />
            </button>
          </div>
          <div className="survey-stats">
            <Metric label="Adesão" value={`${company.responseRate}%`} helper="sem identificar respondente" icon={Users} />
            <Metric label="Dimensões" value="6" helper="riscos psicossociais" icon={BarChart3} />
          </div>
        </div>
      </section>

      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Metodologia</span>
            <h2>Critérios técnicos</h2>
          </div>
          <ClipboardCheck size={22} />
        </div>
        <ul className="method-list">
          <li>Coleta anônima com corte mínimo por área para preservar confidencialidade.</li>
          <li>Classificação por probabilidade, severidade e eficácia das medidas existentes.</li>
          <li>Saída conectada ao inventário de riscos, plano de ação e revisão periódica.</li>
        </ul>
      </section>

      <section className="workspace-panel wide">
        <div className="section-header">
          <div>
            <span className="eyebrow">Mapa de fatores</span>
            <h2>Resultado por dimensão</h2>
          </div>
          <RefreshCcw size={21} />
        </div>
        <div className="dimension-grid">
          {dimensions.map((dimension) => (
            <article className="dimension-card" key={dimension.label}>
              <div>
                <span className={`status-dot ${dimension.status.toLowerCase().replace("í", "i")}`} />
                <strong>{dimension.label}</strong>
              </div>
              <p>{dimension.description}</p>
              <div className="dimension-footer">
                <span>{dimension.status}</span>
                <strong>{dimension.score}</strong>
                <small>{dimension.trend}</small>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Inventory() {
  return (
    <div className="content-grid two-columns">
      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Inventário PGR</span>
            <h2>Matriz probabilidade x severidade</h2>
          </div>
          <AlertTriangle size={22} />
        </div>
        <RiskMatrix />
      </section>

      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Classificação</span>
            <h2>Fila técnica de riscos</h2>
          </div>
          <span className="status-pill danger">4 prioritários</span>
        </div>
        <div className="risk-stack">
          {risks.map((risk) => (
            <article className="risk-item" key={risk.name}>
              <div>
                <span className={`risk-level ${risk.level.toLowerCase().replace("í", "i")}`}>{risk.level}</span>
                <strong>{risk.name}</strong>
              </div>
              <p>{risk.source}</p>
              <footer>
                <span>{risk.area}</span>
                <span>{risk.owner}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function RiskMatrix() {
  const severities = [5, 4, 3, 2, 1];
  const probabilities = [1, 2, 3, 4, 5];

  return (
    <div className="matrix-wrap">
      <div className="matrix-label vertical">Severidade</div>
      <div className="matrix-grid">
        {severities.map((severity) =>
          probabilities.map((probability) => {
            const cellRisks = risks.filter((risk) => risk.probability === probability && risk.severity === severity);
            const score = severity * probability;
            const tone = score >= 20 ? "critical" : score >= 12 ? "high" : score >= 6 ? "medium" : "low";
            return (
              <div className={`matrix-cell ${tone}`} key={`${severity}-${probability}`}>
                <span>{severity}x{probability}</span>
                {cellRisks.length > 0 && <strong>{cellRisks.length}</strong>}
              </div>
            );
          }),
        )}
      </div>
      <div className="matrix-label horizontal">Probabilidade</div>
    </div>
  );
}

function Actions({
  actions,
  advanceAction,
  progress,
}: {
  actions: ActionItem[];
  advanceAction: (actionId: number) => void;
  progress: number;
}) {
  return (
    <div className="content-grid">
      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Execução</span>
            <h2>Plano de ação auditável</h2>
          </div>
          <div className="progress-chip">
            <span>{progress}%</span>
            <small>concluído</small>
          </div>
        </div>

        <div className="action-table" role="table" aria-label="Plano de ação">
          <div className="table-row table-head" role="row">
            <span>Ação</span>
            <span>Responsável</span>
            <span>Prazo</span>
            <span>Status</span>
            <span>Evidência</span>
          </div>
          {actions.map((action) => (
            <div className="table-row" role="row" key={action.id}>
              <span>
                <strong>{action.title}</strong>
                <small>{action.risk}</small>
              </span>
              <span>{action.owner}</span>
              <span>{action.due}</span>
              <span>
                <button className={`status-button ${action.status.toLowerCase().replace(" ", "-").replace("ç", "c")}`} type="button" onClick={() => advanceAction(action.id)}>
                  {action.status}
                </button>
              </span>
              <span>{action.evidence}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Reports({ company }: { company: Company }) {
  return (
    <div className="content-grid two-columns">
      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Documentação</span>
            <h2>Relatório PGR psicossocial</h2>
          </div>
          <button className="primary-button" type="button">
            <FileCheck2 size={17} />
            Gerar PDF
          </button>
        </div>
        <div className="report-preview">
          <div className="report-cover">
            <ShieldCheck size={30} />
            <h3>{company.name}</h3>
            <p>Inventário de riscos psicossociais, plano de ação e evidências de revisão periódica.</p>
          </div>
          <div className="report-sections">
            {reportSections.map((section, index) => (
              <div key={section}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{section}</strong>
                <CheckCircle2 size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Trilha de auditoria</span>
            <h2>Evidências recentes</h2>
          </div>
          <MessageSquareText size={22} />
        </div>
        <div className="audit-log">
          <Audit label="Questionário encerrado" helper="84% de adesão, anonimato preservado" />
          <Audit label="Matriz aprovada" helper="Critérios de severidade e probabilidade revisados" />
          <Audit label="Plano atualizado" helper="4 ações em execução, 1 política validando" />
          <Audit label="Comitê agendado" helper="Revisão executiva em 30/05/2026" />
        </div>
      </section>
    </div>
  );
}

function Audit({ label, helper }: { label: string; helper: string }) {
  return (
    <div className="audit-item">
      <CheckCircle2 size={18} />
      <div>
        <strong>{label}</strong>
        <span>{helper}</span>
      </div>
    </div>
  );
}

function Commercial() {
  const tiers = [
    {
      name: "Essencial",
      price: "R$ 99+",
      description: "PMEs que precisam iniciar a adequação com baixo atrito.",
      features: ["Diagnóstico", "Inventário", "Plano de ação", "Relatório"],
    },
    {
      name: "Gestão",
      price: "R$ 499+",
      description: "Empresas com múltiplas áreas e revisão recorrente.",
      features: ["Dashboards", "Revisão mensal", "Evidências", "Suporte técnico"],
    },
    {
      name: "Executivo",
      price: "R$ 1.500+",
      description: "Governança, benchmark e suporte para liderança.",
      features: ["Analytics", "Benchmark", "Comitê", "Auditoria assistida"],
    },
  ];

  return (
    <div className="content-grid">
      <section className="workspace-panel">
        <div className="section-header">
          <div>
            <span className="eyebrow">Go-to-market</span>
            <h2>Oferta em três camadas</h2>
          </div>
          <Sparkles size={22} />
        </div>
        <div className="tier-grid">
          {tiers.map((tier) => (
            <article className="tier-card" key={tier.name}>
              <header>
                <strong>{tier.name}</strong>
                <span>{tier.price}/mês</span>
              </header>
              <p>{tier.description}</p>
              <ul>
                {tier.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={16} />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;

