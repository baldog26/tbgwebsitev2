import type { ReactNode } from "react";
import type { Block, Section as ContentSection } from "@/content/types";
import { CTAInline } from "./CTACard";
import { StatRow } from "./Cards";
import { CopyButton } from "./CopyButton";

/**
 * Inline markdown subset for content strings: **bold** and [text](/path).
 * Content is authored in this repo, but we still only allow relative or https links.
 */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={k++}>{m[1]}</strong>);
    else parts.push(<a key={k++} href={m[3]} {...(m[3]!.startsWith("http") ? { rel: "noopener" } : {})}>{m[2]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p><Rich text={block.text} /></p>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "list": {
      const L = block.ordered ? "ol" : "ul";
      return <L>{block.items.map((i) => <li key={i}><Rich text={i} /></li>)}</L>;
    }
    case "leads":
      return (
        <div className="space-y-4">
          {block.items.map((i) => <p key={i.lead}><strong>{i.lead}</strong> <Rich text={i.text} /></p>)}
        </div>
      );
    case "steps":
      return (
        <ol className="!list-none !pl-0 space-y-5">
          {block.items.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4 tbg-card p-5">
              <span aria-hidden className="font-display text-xl text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-display text-xl !text-fg">{s.title}</p>
                <p className="mt-1.5"><Rich text={s.text} /></p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "stats":
      return <div className="not-prose py-2"><StatRow items={block.items} /></div>;
    case "callout":
      return (
        <div className="tbg-card border-primary/40 p-5">
          {block.title && <p className="font-display text-lg !text-fg">{block.title}</p>}
          <p className={block.title ? "mt-1.5" : ""}><Rich text={block.text} /></p>
        </div>
      );
    case "prompt":
      return (
        <figure className="not-prose">
          <div className="flex items-center justify-between gap-4 rounded-t-md border border-b-0 border-line bg-surface px-4 py-2.5">
            <figcaption className="text-xs uppercase tracking-[0.16em] text-muted">{block.label ?? "Prompt to paste into Claude or ChatGPT"}</figcaption>
            <CopyButton text={block.text} />
          </div>
          <pre className="!mt-0 !rounded-t-none border border-line bg-surface p-5 text-sm leading-relaxed whitespace-pre-wrap text-fg/85"><code>{block.text}</code></pre>
        </figure>
      );
    case "table":
      return (
        <div className="max-w-full overflow-x-auto">
          {/* On phones each row stacks into a card; data-label carries the column name (see .tbg-table in tokens.css). */}
          <table className="tbg-table">
            <thead><tr>{block.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{block.rows.map((r) => <tr key={r.join("|")}>{r.map((c, i) => i === 0 ? <th key={i} scope="row" data-label={block.head[0]}><Rich text={c} /></th> : <td key={i} data-label={block.head[i]}><Rich text={c} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    case "cta":
      return <CTAInline variant={block.variant} src={block.src} />;
  }
}

/** One content section: H2 + blocks. Heading ids feed the table of contents. */
export function ContentSectionView({ section }: { section: ContentSection }) {
  return (
    <section aria-labelledby={section.id}>
      <h2 id={section.id}>{section.heading}</h2>
      {section.blocks.map((b, i) => <BlockView key={i} block={b} />)}
    </section>
  );
}

export function TableOfContents({ sections }: { sections: ContentSection[] }) {
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">On this page</p>
      <ol className="space-y-2 border-l border-line">
        {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="-ml-px block border-l border-transparent pl-4 text-muted hover:border-accent hover:text-fg">{s.heading}</a></li>)}
      </ol>
    </nav>
  );
}
