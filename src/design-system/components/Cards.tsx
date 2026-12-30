import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { entryPath } from "@/content/registry";
import type { Entry } from "@/content/types";
import { Arrow, cx, Grid } from "../primitives";

/** Card for any registry entry. The whole card is one link with the entry name as its accessible name. */
export function EntryCard({ entry, headingLevel = 3, showStat = true }: { entry: Entry; headingLevel?: 2 | 3; showStat?: boolean }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  const stat = showStat ? entry.stats[0] : undefined;
  return (
    <Link href={entryPath(entry)} className="tbg-card group flex h-full flex-col p-6 md:p-8">
      {entry.logo && <span className="mb-6 grid size-12 place-items-center rounded-xl bg-sand-100"><Image src={entry.logo} alt="" width={32} height={32} className="size-8 object-contain" /></span>}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">{entry.eyebrow}</p>
        {entry.source === "tbg" && <span className="rounded-full border border-line px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-accent">Built by TBG</span>}
        {entry.source === "curated" && <span className="rounded-full border border-line px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">Curated</span>}
      </div>
      <H className="text-[1.375rem] leading-tight">{entry.name}</H>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{entry.summary}</p>
      {stat && <p className="mt-5 border-t border-line pt-4 text-sm"><span className="font-display text-xl font-medium tracking-tight text-fg">{stat.value}</span> <span className="text-muted">{stat.label}</span></p>}
      <span className="mt-5 inline-flex items-center gap-2 text-sm text-accent">Read more <span className="transition-transform group-hover:translate-x-1"><Arrow /></span></span>
    </Link>
  );
}

export function EntryGrid({ items, cols = 3, headingLevel = 3 }: { items: Entry[]; cols?: 2 | 3 | 4; headingLevel?: 2 | 3 }) {
  return <Grid cols={cols}>{items.map((e) => <EntryCard key={`${e.kind}-${e.slug}`} entry={e} headingLevel={headingLevel} />)}</Grid>;
}

export function StatRow({ items, className }: { items: { value: string; label: string }[]; className?: string }) {
  if (!items.length) return null;
  return (
    <dl className={cx("grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-x-8 gap-y-8 border-t border-line pt-8", className)}>
      {items.map((s) => (
        <div key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd className="font-display text-[2rem] font-medium leading-none tracking-[-0.04em] md:text-[2.5rem]">{s.value}</dd>
          <dd className="mt-3 max-w-[28ch] text-sm leading-snug text-muted">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FeatureCard({ title, children, index }: { title: string; children: ReactNode; index?: number }) {
  return (
    <div className="tbg-card h-full p-6 md:p-8">
      {index !== undefined && <p className="mb-6 inline-flex size-8 items-center justify-center rounded-full border border-line text-xs font-medium text-muted">{String(index).padStart(2, "0")}</p>}
      <h3 className="text-xl leading-tight">{title}</h3>
      <div className="mt-3 leading-relaxed text-muted">{children}</div>
    </div>
  );
}
