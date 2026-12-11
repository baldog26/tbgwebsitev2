"use client";

import { useState } from "react";
import { Bot, CalendarDays, Check, FileText, GitBranch, Mail, Play, Table2, UserRound, Zap } from "lucide-react";
import { cx } from "../../primitives";
import type { SystemKind } from "./system-examples";
import { workspaceGraphs } from "./system-workspaces";

const icons = { trigger: Zap, table: Table2, ai: Bot, branch: GitBranch, mail: Mail, person: UserRound, calendar: CalendarDays, file: FileText };

/** "How it runs": a sample workflow canvas with clickable nodes, an inspector and a sample run. */
export function SystemWorkflowCanvas({ kind }: { kind: SystemKind }) {
  const graph = workspaceGraphs[kind];
  const [selectedId, setSelectedId] = useState(graph.nodes.find((n) => n.tag === "AI" || n.tag === "Person")?.id ?? "");
  const [pane, setPane] = useState<"Parameters" | "Output">("Parameters");
  const [ran, setRan] = useState(false);
  const selected = graph.nodes.find((n) => n.id === selectedId) ?? graph.nodes[0];

  return (
    <div className="tbg-sys" data-workspace-kind={kind}>
      <div className="tbg-sys-toolbar">
        <GitBranch className="shrink-0 text-primary" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted">Elm Studio / Workflows</p>
          <p className="tbg-sys-title mt-1">{graph.title}</p>
        </div>
        <span className="text-xs text-muted">Sample data.</span>
      </div>
      <div className="tbg-sys-toolbar justify-between bg-bg">
        <span className="flex items-center gap-2 text-muted" aria-live="polite"><span className="size-1.5 rounded-full bg-primary" aria-hidden />{ran ? "Sample execution complete" : "Saved / Ready to run"}</span>
        <button type="button" className="tbg-sys-btn" onClick={() => { setRan(true); setPane("Output"); }}><Play aria-hidden />Run sample</button>
      </div>
      <div className="tbg-sys-editor">
        <div className="tbg-sys-canvas" tabIndex={0} role="region" aria-label={`${graph.title} workflow canvas, scroll sideways to see every step`}>
          <svg className="tbg-sys-graph" viewBox="0 0 790 440" role="group" aria-label="Connected workflow nodes">
            {graph.edges.map(([from, to]) => {
              const start = graph.nodes.find((n) => n.id === from);
              const end = graph.nodes.find((n) => n.id === to);
              if (!start || !end) return null;
              const sx = start.x + 112, sy = start.y + 53, ex = end.x, ey = end.y + 53;
              const mid = (sx + ex) / 2;
              return (
                <g key={`${from}-${to}`} className={ran ? "tbg-sys-edge-run" : "text-muted"} aria-hidden>
                  <path d={`M${sx} ${sy} C${mid} ${sy} ${mid} ${ey} ${ex} ${ey}`} stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <circle cx={sx} cy={sy} r="3" fill="currentColor" /><circle cx={ex} cy={ey} r="3" fill="currentColor" />
                </g>
              );
            })}
            {graph.nodes.map((node) => {
              const Icon = icons[node.icon];
              return (
                <foreignObject key={node.id} x={node.x} y={node.y} width="115" height="110">
                  <button
                    type="button"
                    className="tbg-sys-node"
                    aria-label={`Inspect ${node.label}`}
                    aria-pressed={selected?.id === node.id}
                    onClick={() => { setSelectedId(node.id); setPane("Parameters"); }}
                  >
                    <span className="tbg-sys-node-icon" aria-hidden><Icon /></span>
                    <span className="font-medium">{node.label}</span>
                    <span className="text-[10px] text-muted">{node.tool}</span>
                    <span className="tbg-sys-role">{node.tag}</span>
                  </button>
                </foreignObject>
              );
            })}
          </svg>
        </div>
        {selected && (
          <aside className="tbg-sys-inspector" aria-label="Selected node details" aria-live="polite">
            <div className="mb-3 flex items-center justify-between gap-3"><p className="tbg-sys-title">{selected.label}</p><span className="tbg-sys-role">{selected.tag}</span></div>
            <div className="mb-4 flex gap-1 border-b border-line" role="group" aria-label="Node details view">
              {(["Parameters", "Output"] as const).map((tab) => (
                <button key={tab} type="button" aria-pressed={pane === tab} onClick={() => setPane(tab)} className={cx("h-8 px-3 text-xs", pane === tab ? "border-b border-primary text-accent" : "text-muted hover:text-fg")}>{tab}</button>
              ))}
            </div>
            <div className="tbg-sys-inspector-grid">
              <div>
                <p className="mb-2 text-muted">{pane === "Parameters" ? "Action" : "Sample output / 1 item"}</p>
                <div className="tbg-sys-field">{pane === "Parameters" ? selected.detail : selected.output}</div>
              </div>
              <div>
                <p className="mb-2 text-muted">{pane === "Parameters" ? "Workspace" : "Execution status"}</p>
                <div className="tbg-sys-field">{pane === "Parameters" ? "Elm Studio / Sample workspace" : <span className="flex items-center gap-2"><Check className="size-3 text-primary" aria-hidden />{ran ? "Completed successfully" : "Preview only / Not sent"}</span>}</div>
              </div>
            </div>
          </aside>
        )}
      </div>
      <div className="flex justify-between border-t border-line px-4 py-2 text-[10px] text-muted"><span>{graph.nodes.length} nodes / {graph.edges.length} connections<span className="md:hidden"> / swipe the canvas</span></span><span>Sample environment</span></div>
    </div>
  );
}
