"use client";

import { useState } from "react";
import { BarChart3, BookOpen, CalendarDays, Check, ChevronDown, Mail, Settings2, ShoppingBag, UserRound, Users, Video } from "lucide-react";
import { workspaces, type CaseVisualId } from "./work-samples";
import "./visuals.css";
import "./work-sample-app.css";

function Status({ value }: { value: string }) {
  const chip = ["Pending", "Review", "Draft", "Invited", "Editing"].includes(value) ? "warm" : value === "Scheduled" ? "cool" : "green";
  return <span className="ws-chip" data-chip={chip}>{["Approved", "Signed", "Verified", "Complete"].includes(value) && <Check size={10} aria-hidden />}{value}</span>;
}

function SampleChart({ kind }: { kind: "email" | "readers" }) {
  return (
    <div>
      <svg className="ws-chart" viewBox="0 0 460 180" role="img" aria-label={kind === "email" ? "Fictional sample report: delivered emails and opened emails across four weeks." : "Fictional sample report: reader activity across four issues."}>
        {[25, 65, 105, 145].map((y, i) => <g key={y}><line x1="35" x2="450" y1={y} y2={y} className="ws-grid" /><text x="0" y={y + 3}>{kind === "email" ? [600, 400, 200, 0][i] : [160, 120, 80, 40][i]}</text></g>)}
        {kind === "email"
          ? [[85, 78, 112], [185, 65, 105], [285, 49, 99], [385, 27, 100]].map(([x, top, opened]) => (
            <g key={x}><rect x={x} y={top} width="17" height={145 - top!} rx="2" className="ws-chart-main" /><rect x={x! + 21} y={opened} width="17" height={145 - opened!} rx="2" className="ws-chart-alt" /></g>
          ))
          : <><path d="M50 100 L175 73 L300 86 L430 54 L430 145 L50 145 Z" className="ws-area" /><path d="M50 100 L175 73 L300 86 L430 54" className="ws-line" />{[[50, 100], [175, 73], [300, 86], [430, 54]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" className="ws-chart-alt" />)}</>}
        {["May 20", "May 27", "Jun 03", "Jun 10"].map((label, i) => <text key={label} x={65 + i * 100} y="171">{label}</text>)}
      </svg>
      <div className="ws-legend">
        <span><i className={kind === "email" ? "ws-dot" : "ws-dot ws-dot-alt"} />{kind === "email" ? "Delivered" : "Unique opens"}</span>
        {kind === "email" && <span><i className="ws-dot ws-dot-alt" />Opened</span>}
        <span>Sample data only</span>
      </div>
    </div>
  );
}

function AppOverview({ caseId }: { caseId: CaseVisualId }) {
  if (caseId === "construction") return (
    <div className="ws-split">
      <section className="ws-panel" aria-label="New-starter checklist">
        <div className="ws-panel-heading"><p className="ws-h">New-starter checklist</p><small>2 sample employees</small></div>
        {[["Quinn Ash", "Safety orientation + policy acknowledgment", "3 of 4 complete", 75], ["Riley Moss", "Forms + site access + equipment handoff", "2 of 4 complete", 50]].map(([name, description, progress, width]) => (
          <div className="ws-row" key={String(name)}>
            <div className="grow"><strong>{name}</strong><small>{description}</small><div className="ws-progress"><span style={{ width: `${width}%` }} /></div></div>
            <span className="text-[9px] text-muted">{progress}</span>
          </div>
        ))}
      </section>
      <section className="ws-panel" aria-label="Available time off">
        <p className="ws-h">Available time off</p>
        {[["Avery Lane", "24 hours"], ["Morgan Reed", "32 hours"], ["Taylor Finch", "16 hours"]].map(([name, amount]) => <div className="ws-row" key={name}><strong>{name}</strong><span className="ws-chip" data-chip="cool">{amount}</span></div>)}
      </section>
    </div>
  );
  if (caseId === "training") return (
    <div className="ws-split">
      <section className="ws-panel" aria-label="Learning path">
        <div className="ws-panel-heading"><p className="ws-h">Lead with clarity</p><Status value="Active" /></div>
        <p className="mb-3 text-[10px] text-muted">Learning path / Foundations</p>
        {[["01", "Find the real decision", "Video + practice", "Complete"], ["02", "Build a feedback rhythm", "Worksheet + discussion", "Complete"], ["03", "Run a focused team session", "Live lab + reflection", "Scheduled"]].map(([n, title, detail, status]) => (
          <div className="ws-row" key={n}><BookOpen className="ws-icon-sales size-4 shrink-0" aria-hidden /><div className="grow"><strong>{title}</strong><small>{detail}</small></div><Status value={status!} /></div>
        ))}
      </section>
      <section className="ws-panel" aria-label="Community and live learning">
        <p className="ws-h">Community &amp; live learning</p>
        <div className="ws-row"><div><strong>Decision practice lab</strong><small>Jun 18 / 10:00 / Virtual classroom</small></div><Video size={17} className="ws-icon-primary shrink-0" aria-hidden /></div>
        <div className="ws-row"><div><strong>Resource library</strong><small>Session replays, templates and field guides</small></div><BookOpen size={17} className="ws-icon-sales shrink-0" aria-hidden /></div>
        <div className="ws-row"><div><strong>Peer discussion</strong><small>4 questions awaiting a facilitator</small></div><Users size={17} className="ws-icon-ops shrink-0" aria-hidden /></div>
      </section>
    </div>
  );
  if (caseId === "creator") return (
    <section className="ws-panel mb-5" aria-label="Publishing calendar">
      <div className="ws-panel-heading"><p className="ws-h">Publishing calendar</p><small>Jun 09 to 13 / Sample week</small></div>
      <div className="ws-calendar">
        {[["MON 09", "Podcast", "A quieter morning", "Published"], ["TUE 10", "Article", "Small habits", "Published"], ["WED 11", "Email", "Your weekly pause", "Scheduled"], ["THU 12", "Short video", "A moment to reset", "Review"], ["FRI 13", "Social post", "Weekend reading", "Scheduled"]].map(([day, format, title, status]) => (
          <div className="ws-day" key={day}><small>{day}</small><div className="ws-calendar-item"><span>{format}</span>{title}<span>{status}</span></div></div>
        ))}
      </div>
    </section>
  );
  if (caseId === "supplement") return (
    <div className="ws-split">
      <section className="ws-panel" aria-label="Campaign delivery and engagement"><div className="ws-panel-heading"><p className="ws-h">Campaign delivery &amp; engagement</p><small>Last 4 sample weeks</small></div><SampleChart kind="email" /></section>
      <section className="ws-panel" aria-label="Lifecycle flow activity">
        <p className="ws-h">Lifecycle flow activity</p>
        {[["Welcome series", "42 sample profiles entered", "Live"], ["Cart reminder", "16 sample checkouts entered", "Live"], ["After your order", "18 sample orders entered", "Live"]].map(([title, detail, status]) => <div className="ws-row" key={title}><div><strong>{title}</strong><small>{detail}</small></div><Status value={status!} /></div>)}
      </section>
    </div>
  );
  return (
    <div className="ws-split">
      <section className="ws-panel" aria-label="Latest issue performance"><div className="ws-panel-heading"><p className="ws-h">Latest issue performance</p><small>Last 4 sample issues</small></div><SampleChart kind="readers" /></section>
      <section className="ws-panel" aria-label="Next issue preview">
        <p className="ws-h">Next issue preview</p>
        <div className="ws-issue">
          <small>FIELD NOTES WEEKLY / JUN 17</small>
          <p className="ws-issue-title">Make room for good work.</p>
          <p className="ws-issue-body">A small reset for a crowded week. Start with one useful question, then leave space for the answer.</p>
          <ul><li>The opening note</li><li>One idea to try this week</li><li>From the reading desk</li></ul>
        </div>
      </section>
    </div>
  );
}

/** Interactive sample app for a case study. Fictional names and numbers throughout. */
export function WorkSampleApp({ caseId }: { caseId: CaseVisualId }) {
  const [activeTable, setActiveTable] = useState(0);
  const [status, setStatus] = useState("All");
  const workspace = workspaces[caseId];
  const table = workspace.tables[activeTable] ?? workspace.tables[0]!;
  const statuses = [...new Set(table.rows.map((row) => row[row.length - 1]!))];
  const rows = status === "All" ? table.rows : table.rows.filter((row) => row[row.length - 1] === status);
  const BrandIcon = caseId === "construction" ? Users : caseId === "training" ? BookOpen : caseId === "supplement" ? ShoppingBag : Mail;

  return (
    <div className="tbg-wsa" role="group" aria-label={`${workspace.product}. Sample data.`}>
      <div className="ws-shell">
        <aside className="ws-sidebar">
          <div className="ws-brand"><BrandIcon aria-hidden /><div>{workspace.brand}<small>{workspace.product}</small></div></div>
          <nav className="ws-nav" aria-label={`${workspace.product} views`}>
            {workspace.tables.map((view, index) => (
              <button key={view.label} type="button" aria-pressed={index === activeTable} onClick={() => { setActiveTable(index); setStatus("All"); }}>
                <view.icon aria-hidden />{view.label}
              </button>
            ))}
          </nav>
          <div className="ws-sidebar-note"><Settings2 size={14} className="mb-2" aria-hidden />Example workspace<br />Sample data only</div>
        </aside>
        <div>
          <div className="ws-header">
            <div><strong>{workspace.product} / {table.label}</strong><small>Internal team workspace</small></div>
            <div className="ws-header-right"><span className="ws-chip" data-chip="cool">Sample data.</span><span className="ws-avatar" aria-hidden><UserRound size={14} /></span></div>
          </div>
          <div className="ws-content">
            <div className="ws-titlebar">
              <div><p className="ws-title">{workspace.title}</p><p className="ws-subtitle">{workspace.subtitle}</p></div>
              <span className="ws-period"><CalendarDays size={12} aria-hidden />June / sample period<ChevronDown size={11} aria-hidden /></span>
            </div>
            <div className="ws-kpis">{workspace.kpis.map(([label, value, note]) => <div className="ws-kpi" key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div>
            <AppOverview caseId={caseId} />
            <section aria-label={`${table.label} records`}>
              <div className="ws-table-toolbar">
                <p className="ws-h">{table.label}</p>
                <label className="ws-filter"><BarChart3 size={12} aria-hidden />Status
                  <select aria-label={`${workspace.product} status filter`} value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="All">All statuses</option>
                    {statuses.map((v) => <option key={v}>{v}</option>)}
                  </select>
                </label>
              </div>
              <div className="ws-table-scroll" tabIndex={0} role="region" aria-label={`${table.label} sample table`}>
                <table>
                  <thead><tr>{table.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
                  <tbody>{rows.map((row) => <tr key={row.join("|")}>{row.map((cell, i) => <td key={`${i}-${cell}`}>{i === row.length - 1 ? <Status value={cell} /> : cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
              <div className="ws-table-footer"><span>{rows.length} sample records</span><span>Fictional workspace</span></div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
