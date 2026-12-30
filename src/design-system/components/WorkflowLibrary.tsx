"use client";

import { useMemo, useState } from "react";
import { WORKFLOW_CATEGORIES } from "@/content/types";
import type { Entry } from "@/content/types";
import { EntryCard } from "./Cards";
import { Grid } from "../primitives";

export function WorkflowLibrary({ items }: { items: Entry[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [tbgOnly, setTbgOnly] = useState(false);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) {
      if (!item.category) continue;
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    }
    return map;
  }, [items]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (tbgOnly && item.source !== "tbg") return false;
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      const hay = `${item.name} ${item.title} ${item.summary} ${item.description} ${(item.tags ?? []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query, category, tbgOnly]);

  const categories = WORKFLOW_CATEGORIES.filter((c) => (counts.get(c.id) ?? 0) > 0);

  return (
    <div className="grid min-w-0 gap-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <label className="mb-4 block">
          <span className="mb-2 block text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, description or tag"
            className="w-full min-h-12 rounded-xl border border-line bg-bg px-4 text-fg placeholder:text-muted focus:border-primary focus:outline-none"
          />
        </label>

        <label className="mb-5 flex min-h-11 cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" checked={tbgOnly} onChange={(e) => setTbgOnly(e.target.checked)} className="size-4 accent-[var(--color-primary,#da4a29)]" />
          TBG builds only
        </label>

        <div className="lg:hidden">
          <label className="block">
            <span className="mb-2 block text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full min-h-12 rounded-xl border border-line bg-bg px-4 text-fg focus:border-primary focus:outline-none"
            >
              <option value="all">All workflows ({items.length})</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.label} ({counts.get(c.id)})</option>
              ))}
            </select>
          </label>
          <div className="mt-4 flex max-w-full flex-wrap gap-2">
            <CategoryChip active={category === "all"} onClick={() => setCategory("all")} label={`All ${items.length}`} />
            {categories.map((c) => (
              <CategoryChip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)} label={`${c.label} ${counts.get(c.id)}`} />
            ))}
          </div>
        </div>

        <nav aria-label="Workflow categories" className="hidden lg:block">
          <p className="mb-3 text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">Categories</p>
          <ul className="space-y-1 border-l border-line">
            <li>
              <button type="button" onClick={() => setCategory("all")} className={`-ml-px block w-full border-l py-2 pl-4 text-left text-sm ${category === "all" ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"}`}>
                All workflows <span className="text-muted">{items.length}</span>
              </button>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => setCategory(c.id)} className={`-ml-px block w-full border-l py-2 pl-4 text-left text-sm ${category === c.id ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"}`}>
                  {c.label} <span className="text-muted">{counts.get(c.id)}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="min-w-0">
        <p className="mb-6 text-sm text-muted">{visible.length} workflow{visible.length === 1 ? "" : "s"}</p>
        {visible.length ? (
          <Grid cols={2}>{visible.map((e) => <EntryCard key={e.slug} entry={e} />)}</Grid>
        ) : (
          <p className="text-muted">No workflows match that search. Clear the filters and try again.</p>
        )}
      </div>
    </div>
  );
}

function CategoryChip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full border px-3 py-2 text-sm ${active ? "border-accent text-fg" : "border-line text-muted"}`}
    >
      {label}
    </button>
  );
}
