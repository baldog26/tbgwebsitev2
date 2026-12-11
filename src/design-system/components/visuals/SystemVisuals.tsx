"use client";

import { useState } from "react";
import { GitBranch, LayoutDashboard } from "lucide-react";
import { cx } from "../../primitives";
import type { SystemKind } from "./system-examples";
import { SystemTeamApp } from "./SystemTeamApp";
import { SystemWorkflowCanvas } from "./SystemWorkflowCanvas";
import "./visuals.css";
import "./system-workspaces.css";

/** Switches one system example between the workflow canvas ("How it runs") and the team app ("What the team sees"). */
export function SystemVisuals({ kind }: { kind: SystemKind }) {
  const [mode, setMode] = useState<"workflow" | "app">(kind === "briefing" || kind === "people" ? "app" : "workflow");
  const option = (value: "workflow" | "app", label: string, Icon: typeof GitBranch) => (
    <button
      type="button"
      aria-pressed={mode === value}
      onClick={() => setMode(value)}
      className={cx("inline-flex min-h-9 items-center gap-2 rounded-sm border px-3 text-xs transition-colors", mode === value ? "border-primary bg-primary/5 text-accent" : "border-line text-muted hover:text-fg")}
    >
      <Icon aria-hidden className="size-4" />{label}
    </button>
  );
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-1" role="group" aria-label="Sample workspace view">
        {option("workflow", "How it runs", GitBranch)}
        {option("app", "What the team sees", LayoutDashboard)}
      </div>
      {mode === "workflow" ? <SystemWorkflowCanvas key={kind} kind={kind} /> : <SystemTeamApp key={kind} kind={kind} />}
    </div>
  );
}
