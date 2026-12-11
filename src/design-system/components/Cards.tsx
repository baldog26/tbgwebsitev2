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
    <Link href={entryPath(entry)} className="group flex h-full flex-col rounded-md border border-line bg-surface p-6 transition-colors hover:border-accent md:p-7">
      {entry.logo && <Image src={entry.logo} alt="" width={40} height={40} className="mb-5 h-10 w-10 object-contain" />}
      <p className="mb-3 text-eyebrow font-medium uppercase tracking-[0.2em] text-accent">{entry.eyebrow}</p>
      <H className="text-[1.375rem] leading-snug">{entry.name}</H>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{entry.summary}</p>
      {stat && <p className="mt-5 border-t border-line pt-4 text-sm"><span className="font-display text-xl text-fg">{stat.value}</span> <span className="text-muted">{stat.label}</span></p>}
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
    <dl className={cx("grid gap-6 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {items.map((s) => (
        <div key={s.label} className="border-l-2 border-primary pl-4">
          <dt className="sr-only">{s.label}</dt>
          <dd className="font-display text-3xl leading-tight md:text-4xl">{s.value}</dd>
          <dd className="mt-1 text-sm leading-snug text-muted">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FeatureCard({ title, children, index }: { title: string; children: ReactNode; index?: number }) {
  return (
    <div className="h-full rounded-md border border-line bg-surface p-6 md:p-7">
      {index !== undefined && <p className="mb-4 font-display text-sm text-accent">{String(index).padStart(2, "0")}</p>}
      <h3 className="text-xl leading-snug">{title}</h3>
      <div className="mt-3 leading-relaxed text-muted">{children}</div>
    </div>
  );
}
