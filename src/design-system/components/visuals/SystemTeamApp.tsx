"use client";

import { useState, type ReactNode } from "react";
import { CalendarDays, Check, ClipboardList, FileText, LayoutDashboard, Mail, Plus, UsersRound, type LucideIcon } from "lucide-react";
import { cx } from "../../primitives";
import type { SystemKind } from "./system-examples";

/** "What the team sees": small sample apps for each homepage system example. Every name and number is fictional. */

function AppShell({ kind, title, views, active, select, children }: { kind: SystemKind; title: string; views: string[]; active: string; select: (view: string) => void; children: ReactNode }) {
  const navIcons: LucideIcon[] = [LayoutDashboard, ClipboardList, CalendarDays];
  return (
    <div className="tbg-sys" data-workspace-kind={kind}>
      <div className="tbg-sys-toolbar">
        <div className="flex flex-1 items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded bg-primary/10" aria-hidden><LayoutDashboard className="text-primary" /></span>
          <span className="font-medium">Elm Studio <span className="font-normal text-muted">/ {title}</span></span>
        </div>
        <span className="text-muted">Sample data.</span>
      </div>
      <div className="tbg-sys-app">
        <nav className="tbg-sys-sidebar" aria-label={`${title} navigation`}>
          <p className="tbg-sys-sidebar-brand mb-5 px-2 text-[10px] uppercase text-muted">Team workspace</p>
          {views.map((view, index) => {
            const Icon = navIcons[index] ?? FileText;
            return (
              <button key={view} type="button" aria-pressed={active === view} onClick={() => select(view)} className={cx("tbg-sys-nav", view === active ? "bg-primary/10 text-accent" : "text-muted hover:bg-fg/5 hover:text-fg")}>
                <Icon aria-hidden />{view}
              </button>
            );
          })}
          <p className="tbg-sys-sidebar-brand mt-20 px-2 text-[10px] text-muted">Jules Reed<br />Workspace member</p>
        </nav>
        <div className="tbg-sys-content">{children}</div>
      </div>
    </div>
  );
}

function Status({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return <span className={cx("tbg-sys-status", active && "tbg-sys-status-active")}>{children}</span>;
}

function Kpis({ items }: { items: Array<[string, string, string]> }) {
  return (
    <dl className="tbg-sys-kpis">
      {items.map(([label, value, note]) => (
        <div className="tbg-sys-kpi" key={label}>
          <dt className="text-[10px] text-muted">{label}</dt>
          <dd className="tbg-sys-kpi-value">{value}</dd>
          <dd className="mt-1 text-[10px] text-muted">{note}</dd>
        </div>
      ))}
    </dl>
  );
}

function Heading({ kicker, children }: { kicker: string; children: ReactNode }) {
  return <div><p className="mb-1 text-[10px] uppercase text-muted">{kicker}</p><p className="tbg-sys-title text-base">{children}</p></div>;
}

function WeeklyReport() {
  const [view, setView] = useState("Overview");
  const [week, setWeek] = useState("This week");
  const [filter, setFilter] = useState("All teams");
  const thisWeek = week === "This week";
  const points = thisWeek ? [[50, 95], [270, 68], [490, 78], [710, 49], [930, 21]] : [[50, 101], [270, 82], [490, 78], [710, 59], [930, 49]];
  const rows = [
    { name: "Cedar launch", owner: "Mira Bell", team: "Delivery", status: "On track", next: "Final review" },
    { name: "Elm refresh", owner: "Rowan Blake", team: "Sales", status: "Needs attention", next: "Book kickoff" },
    { name: "Pine rollout", owner: "Jules Reed", team: "Delivery", status: "On track", next: "Send handoff" },
  ].filter((row) => filter === "All teams" || row.team === filter);
  return (
    <AppShell kind="briefing" title="Operator report" views={["Overview", "Action queue", "Sources"]} active={view} select={setView}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <Heading kicker="Monday / 7:00 AM">{view === "Overview" ? "Your week, in view" : view}</Heading>
        <label className="flex items-center gap-2 rounded border border-line px-2 py-1 text-[10px]">
          <CalendarDays className="size-3" aria-hidden />
          <select aria-label="Report week" className="bg-surface text-fg focus:outline-none" value={week} onChange={(e) => setWeek(e.target.value)}><option>This week</option><option>Last week</option></select>
        </label>
      </div>
      {view === "Overview" && (
        <>
          <Kpis items={thisWeek ? [["New inquiries", "14", "3 more than last week"], ["Calls booked", "6", "Sales pipeline"], ["On track", "11 / 13", "2 need attention"]] : [["New inquiries", "11", "Previous week"], ["Calls booked", "4", "Sales pipeline"], ["On track", "10 / 13", "3 needed attention"]]} />
          <div className="tbg-sys-chart">
            <div className="flex justify-between gap-2 text-[10px]"><p className="font-medium">Inquiry trend</p><span className="text-muted">Last 5 weeks</span></div>
            <svg viewBox="0 0 1000 120" role="img" aria-label={thisWeek ? "Sample inquiries over five weeks: 6, 9, 8, 11, 14" : "Sample inquiries over five weeks: 5, 7, 8, 10, 11"}>
              <g stroke="currentColor" className="text-line"><path d="M50 20H950M50 55H950M50 90H950" strokeDasharray="3 4" /></g>
              <path d={points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary" />
              <g fill="currentColor" className="text-primary">{points.map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" />)}</g>
              <g className="text-muted" fill="currentColor" fontSize="9"><text x="50" y="115">Week 1</text><text x="895" y="115">Week 5</text></g>
            </svg>
          </div>
          <div className="mt-4">
            <div className="mb-2 flex justify-between text-[10px]"><span className="text-muted">Delivery status</span><span>{thisWeek ? "11 on track / 2 need attention" : "10 on track / 3 need attention"}</span></div>
            <div className="grid h-2 grid-cols-13 gap-1" role="img" aria-label={thisWeek ? "Sample delivery status: 11 on track, 2 need attention" : "Sample delivery status: 10 on track, 3 need attention"}>
              {Array.from({ length: 13 }, (_, i) => <span key={i} className={i < (thisWeek ? 11 : 10) ? "bg-muted/60" : "bg-primary"} />)}
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-2">
            <p className="font-medium">Project health</p>
            <select aria-label="Report team" value={filter} onChange={(e) => setFilter(e.target.value)} className="tbg-sys-select"><option>All teams</option><option>Sales</option><option>Delivery</option></select>
          </div>
          <div className="tbg-sys-table-scroll">
            <table className="tbg-sys-table">
              <thead><tr><th>Project</th><th>Owner</th><th>Status</th><th>Next step</th></tr></thead>
              <tbody>{rows.map((r) => <tr key={r.name}><td>{r.name}</td><td>{r.owner}</td><td><Status active={r.status === "Needs attention"}>{r.status}</Status></td><td>{r.next}</td></tr>)}</tbody>
            </table>
          </div>
        </>
      )}
      {view === "Action queue" && (
        <>
          <p className="mb-5 mt-3 text-muted">Two items need an owner.</p>
          {[["Book the Elm refresh kickoff", "Rowan Blake / Sales"], ["Follow up on sample invoice 04", "Mira Bell / Finance"]].map(([task, owner]) => (
            <div key={task} className="flex gap-3 border-b border-line py-4"><ClipboardList className="size-4 shrink-0 text-primary" aria-hidden /><div><p className="font-medium">{task}</p><p className="mt-2 text-muted">{owner}</p></div></div>
          ))}
        </>
      )}
      {view === "Sources" && (
        <>
          <p className="mb-5 mt-3 text-muted">Last refresh / Monday 6:02 AM</p>
          {["Sales pipeline", "Project tracker", "Invoice register"].map((source) => (
            <div key={source} className="flex justify-between border-b border-line py-4"><span>{source}</span><Status><Check className="mr-1 size-3" aria-hidden />Connected</Status></div>
          ))}
        </>
      )}
      <p className="mt-4 flex items-center gap-2 text-[10px] text-muted"><Check className="size-3" aria-hidden />Sample report / Refreshed Monday at 6:02 AM</p>
    </AppShell>
  );
}

type TimeOffRequest = { name: string; dates: string; days: string; status: string };

function PeoplePortal() {
  const [view, setView] = useState("Overview");
  const [requests, setRequests] = useState<TimeOffRequest[]>([
    { name: "Mira Bell", dates: "Dec 3 to Dec 4", days: "2", status: "Pending" },
    { name: "Rowan Blake", dates: "Dec 8", days: "1", status: "Approved" },
    { name: "Jules Reed", dates: "Dec 10", days: "1", status: "Approved" },
  ]);
  const [form, setForm] = useState(false);
  const [date, setDate] = useState("2026-12-14");
  const [notice, setNotice] = useState("");
  return (
    <AppShell kind="people" title="People portal" views={["Overview", "Time off", "Training"]} active={view} select={setView}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Heading kicker="People / Team admin">{view === "Overview" ? "Good morning, Jules" : view}</Heading>
        {view !== "Training" && <button type="button" className="tbg-sys-btn tbg-sys-btn-sm" aria-expanded={form} onClick={() => setForm(!form)}><Plus aria-hidden />Request time off</button>}
      </div>
      {view !== "Training" && (
        <>
          <Kpis items={[["Available leave", "8 days", "Jules Reed"], ["Pending requests", String(requests.filter((r) => r.status === "Pending").length), "Team approval queue"], ["Training due", "1", "This week"]]} />
          {form && (
            <form className="mb-4 border border-line bg-bg p-3" onSubmit={(e) => { e.preventDefault(); setRequests([...requests, { name: "Jules Reed", dates: date, days: "1", status: "Pending" }]); setForm(false); setNotice("Sample time-off request added."); }}>
              <label className="mb-2 block text-xs" htmlFor="sample-leave-date">Leave date</label>
              <input id="sample-leave-date" type="date" value={date} required onChange={(e) => setDate(e.target.value)} className="tbg-sys-input mb-3" />
              <div className="flex gap-2">
                <button type="submit" className="tbg-sys-btn tbg-sys-btn-primary">Submit sample request</button>
                <button type="button" className="tbg-sys-btn tbg-sys-btn-ghost" onClick={() => setForm(false)}>Cancel</button>
              </div>
            </form>
          )}
          <p className="mt-5 font-medium">Time-off requests</p>
          <div className="tbg-sys-table-scroll">
            <table className="tbg-sys-table">
              <thead><tr><th>Team member</th><th>Dates</th><th>Days</th><th>Status</th></tr></thead>
              <tbody>
                {requests.map((r, i) => (
                  <tr key={`${r.name}-${i}`}>
                    <td>{r.name}</td><td>{r.dates}</td><td>{r.days}</td>
                    <td>
                      {r.status === "Pending"
                        ? <button type="button" className="rounded p-1 text-[10px] text-accent hover:bg-primary/10" aria-label={`Approve request for ${r.name} on ${r.dates}`} onClick={() => { setRequests(requests.map((item, idx) => idx === i ? { ...item, status: "Approved" } : item)); setNotice(`Sample request for ${r.name} approved.`); }}>Approve</button>
                        : <Status>Approved</Status>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-5 rounded border border-line p-3">
            <div className="flex items-center justify-between gap-2"><p className="font-medium">New teammate checklist</p><Status active>3 of 4 complete</Status></div>
            <p className="mt-2 text-muted">Mira Bell / Team orientation</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded bg-[var(--vis-muted)]"><div className="h-full w-3/4 bg-primary" /></div>
            <p className="mt-2 text-[10px] text-muted">Next: review the project handoff guide</p>
          </div>
        </>
      )}
      {view === "Training" && (
        <>
          <p className="mt-3 text-muted">Team learning queue</p>
          <div className="tbg-sys-table-scroll">
            <table className="tbg-sys-table">
              <thead><tr><th>Training</th><th>Assigned to</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>Project handoff guide</td><td>Mira Bell</td><td><Status active>Due this week</Status></td></tr>
                <tr><td>Workspace orientation</td><td>Jules Reed</td><td><Status>Complete</Status></td></tr>
              </tbody>
            </table>
          </div>
        </>
      )}
      <p className="mt-4 text-[10px] text-accent" role="status">{notice}</p>
    </AppShell>
  );
}

function DeliveryWorkspace({ kind }: { kind: "leads" | "onboarding" | "content" }) {
  const [view, setView] = useState("Overview");
  const [query, setQuery] = useState("");
  const [approved, setApproved] = useState(false);
  const config = kind === "leads"
    ? { title: "Sales inbox", heading: "Follow-up queue", columns: ["Contact", "Company", "Stage", "Next step"], rows: [["Mira Bell", "Elm Studio", "Call booked", "Wed / 2 PM"], ["Rowan Blake", "Cedar Workshop", "Replied", "Confirm scope"], ["Jules Reed", "Pine Collective", "New", "Review inquiry"]] }
    : kind === "onboarding"
      ? { title: "Client delivery", heading: "Ready for kickoff", columns: ["Project", "Owner", "Status", "Next step"], rows: [["Elm Studio", "Rowan Blake", "Missing files", "Collect brand files"], ["Cedar Workshop", "Mira Bell", "Ready", "Thu / 10 AM"], ["Pine Collective", "Jules Reed", "In progress", "Review intake"]] }
      : { title: "Content desk", heading: "Publishing queue", columns: ["Piece", "Owner", "Status", "Publish date"], rows: [["Project handoffs / Article", "Jules Reed", approved ? "Approved" : "In review", "Tuesday"], ["The weekly checklist / Email", "Mira Bell", "Draft ready", "Thursday"], ["A cleaner handoff / Clip", "Rowan Blake", "Captioned", "Friday"]] };
  const rows = config.rows.filter((row) => row.join(" ").toLowerCase().includes(query.toLowerCase()));
  const kpis: Array<[string, string, string]> = kind === "leads"
    ? [["New inquiries", "3", "Website source"], ["Replied", "2", "Today"], ["Calls booked", "1", "This week"]]
    : kind === "onboarding"
      ? [["Active starts", "3", "Client projects"], ["Tasks ready", "12", "Assigned owners"], ["Needs attention", "1", "Missing files"]]
      : [["Recording", "1", "Episode 01"], ["Drafts ready", "6", "This week"], ["In review", approved ? "0" : "1", "Content lead"]];
  const activity: Array<[string, string, LucideIcon]> = [["9:15 AM", "Workspace updated", Check], ["9:14 AM", "New item received", Mail], ["9:12 AM", "Owner assigned", UsersRound]];
  return (
    <AppShell kind={kind} title={config.title} views={["Overview", "Activity"]} active={view} select={setView}>
      <div className="flex justify-between gap-2">
        <Heading kicker={`Team / ${config.title}`}>{view === "Overview" ? config.heading : "Recent activity"}</Heading>
        <UsersRound className="size-5 shrink-0 text-muted" aria-hidden />
      </div>
      {view === "Overview" ? (
        <>
          <Kpis items={kpis} />
          <input aria-label={`Search ${config.title}`} placeholder="Search this workspace" value={query} onChange={(e) => setQuery(e.target.value)} className="tbg-sys-input" />
          <div className="tbg-sys-table-scroll">
            <table className="tbg-sys-table">
              <thead><tr>{config.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
              <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{i === 2 ? <Status active={cell === "Missing files" || cell === "In review"}>{cell}</Status> : cell}</td>)}</tr>)}</tbody>
            </table>
            {rows.length === 0 && <p className="py-4 text-muted">No matching sample records.</p>}
          </div>
          <div className="mt-5 rounded-lg border border-primary/40 bg-bg p-4">
            <p className="mb-2 text-[10px] text-accent">{kind === "content" ? "CONTENT LEAD / PERSON" : "TEAM HANDOFF / PERSON"}</p>
            <p>{kind === "leads" ? "Mira's reply is in. Review the scope before Wednesday's call." : kind === "onboarding" ? "Elm Studio is missing brand files. Everything else is ready for kickoff." : approved ? "Article approved. Added to Tuesday's publishing queue." : "The article draft is ready for Jules to review."}</p>
            {kind === "content" && <button type="button" className="tbg-sys-btn mt-3" disabled={approved} onClick={() => setApproved(true)}><Check aria-hidden />{approved ? "Approved" : "Approve sample draft"}</button>}
          </div>
        </>
      ) : (
        <div className="mt-5">
          {activity.map(([time, label, Icon]) => (
            <div key={time} className="flex items-center gap-3 border-b border-line py-4"><Icon className="size-4 text-primary" aria-hidden /><div><p>{label}</p><p className="mt-1 text-[10px] text-muted">{time} / Sample activity</p></div></div>
          ))}
        </div>
      )}
    </AppShell>
  );
}

export function SystemTeamApp({ kind }: { kind: SystemKind }) {
  if (kind === "briefing") return <WeeklyReport />;
  if (kind === "people") return <PeoplePortal />;
  return <DeliveryWorkspace kind={kind} />;
}
