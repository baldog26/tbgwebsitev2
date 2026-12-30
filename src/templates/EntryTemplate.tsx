import Link from "next/link";
import type { ReactNode } from "react";
import { kindHub, relatedEntries, entryPath } from "@/content/registry";
import { applyHref, site } from "@/content/site";
import type { Entry, Kind } from "@/content/types";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { LovableExpertBadge } from "@/design-system/components/LovableExpertBadge";
import { ContentSectionView, TableOfContents } from "@/design-system/components/Blocks";
import { EntryGrid, StatRow } from "@/design-system/components/Cards";
import { CTABand, CTAInline } from "@/design-system/components/CTACard";
import { WorkflowNewsletter } from "@/design-system/components/WorkflowNewsletter";
import { WorkflowSponsorSlot } from "@/design-system/components/WorkflowSponsorSlot";
import { WorkflowToolStack } from "@/design-system/components/WorkflowToolStack";
import { FAQ } from "@/design-system/components/FAQ";
import { caseVisual } from "@/design-system/components/visuals/case-visuals";
import { Arrow, ButtonLink, Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { entryLd, JsonLd, webPageLd } from "@/lib/seo/jsonld";

/** How each template behaves. Layout differences live here, not in copies of the page. */
const config: Record<Kind, { toc: boolean; midCta: "leak-review" | "newsletter" | "desk"; secondary: { href: string; label: string }; relatedOrder: Array<keyof ReturnType<typeof relatedEntries>> }> = {
  service: { toc: false, midCta: "leak-review", secondary: { href: "/work", label: "See case studies" }, relatedOrder: ["cases", "industries", "integrations", "services", "guides"] },
  industry: { toc: false, midCta: "leak-review", secondary: { href: "/how-it-works", label: "How it works" }, relatedOrder: ["services", "cases", "integrations", "industries", "guides"] },
  integration: { toc: false, midCta: "leak-review", secondary: { href: "/integrations", label: "All integrations" }, relatedOrder: ["services", "cases", "integrations", "industries", "guides"] },
  case: { toc: false, midCta: "leak-review", secondary: { href: "/work", label: "More case studies" }, relatedOrder: ["services", "industries", "cases", "integrations", "guides"] },
  guide: { toc: true, midCta: "desk", secondary: { href: "/newsletter", label: "Get Ops & Om free" }, relatedOrder: ["services", "guides", "cases", "industries", "integrations"] },
  workflow: { toc: true, midCta: "leak-review", secondary: { href: "/workflows", label: "All workflows" }, relatedOrder: ["cases", "guides", "workflows", "services", "industries"] },
  location: { toc: false, midCta: "leak-review", secondary: { href: "/how-it-works", label: "How it works" }, relatedOrder: ["services", "cases", "industries", "integrations", "guides"] },
};

const relatedTitles = {
  services: "Related services",
  industries: "Industries we build for",
  integrations: "Tools we build in",
  cases: "Case studies",
  guides: "Guides",
  workflows: "Related workflows",
} as const;

const relatedKind = { services: "service", industries: "industry", integrations: "integration", cases: "case", guides: "guide", workflows: "workflow" } as const satisfies Record<keyof typeof relatedTitles, Kind>;

/**
 * `visual` is an optional slot shown between the hero and the content, for case studies only.
 * When it isn't passed, case pages fall back to the slug registry in visuals/case-visuals.
 */
export function EntryTemplate({ entry, visual }: { entry: Entry; visual?: ReactNode }) {
  const path = entryPath(entry);
  const hub = kindHub[entry.kind];
  const cfg = config[entry.kind];
  const src = `${entry.kind}-${entry.slug}`;
  const related = relatedEntries(entry);
  const crumbs = entry.kind === "location" ? [{ name: entry.name, path }] : [{ name: hub.name, path: hub.path }, { name: entry.name, path }];
  // Mid-page CTA goes after the second section on commercial pages and after the first third on guides.
  const midIndex = entry.kind === "guide" || entry.kind === "workflow" ? Math.max(1, Math.floor(entry.sections.length / 3)) : Math.min(2, entry.sections.length - 1);
  const isArticle = entry.kind === "guide" || entry.kind === "case" || entry.kind === "workflow";
  const caseVisualNode = entry.kind === "case" ? (visual ?? caseVisual(entry)) : null;

  return (
    <>
      <JsonLd data={[webPageLd(path, entry.title, entry.description), ...entryLd(entry, path)]} />

      <Section tone="dark" spacing="hero">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="max-w-4xl">
            <Eyebrow>{entry.eyebrow}</Eyebrow>
            <Heading level={1} size="display">{entry.h1}</Heading>
            <Text size="lg" className="mt-6">{entry.intro}</Text>
            {entry.client && <p className="mt-5 text-sm uppercase tracking-[0.16em] text-muted">{entry.client}</p>}
            {entry.kind === "workflow" && entry.source === "tbg" && (
              <p className="mt-5"><span className="rounded-full border border-line px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-accent">Built by TBG</span></p>
            )}
            {entry.kind === "workflow" && entry.source === "curated" && entry.sourceCredit && (
              <p className="mt-5 text-sm text-muted">
                Curated workflow. Source: <a href={entry.sourceCredit.url} rel="noopener" className="underline underline-offset-4 hover:text-fg">{entry.sourceCredit.name}</a>
              </p>
            )}
            {isArticle && entry.source !== "curated" && (
              <p className="mt-5 text-sm text-muted">
                By <Link href="/about" className="underline underline-offset-4 hover:text-fg">{site.founder.name}</Link>
                {" · "}Updated <time dateTime={entry.updated}>{new Date(`${entry.updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
              </p>
            )}
            {entry.kind === "workflow" && entry.source === "curated" && (
              <p className="mt-5 text-sm text-muted">
                Updated <time dateTime={entry.updated}>{new Date(`${entry.updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
              </p>
            )}
            {entry.slug === "construction-hr-portal" && (
              <div className="mt-8">
                <p className="mb-2 text-sm text-muted">Built on Lovable</p>
                <LovableExpertBadge variant="e" className="h-auto w-40" />
              </div>
            )}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {entry.kind === "guide"
                ? <ButtonLink href="#content" size="lg">Read the guide <Arrow /></ButtonLink>
                : <ButtonLink href={applyHref(`${src}-hero`)} size="lg">{site.cta.label} <Arrow /></ButtonLink>}
              <ButtonLink href={cfg.secondary.href} variant="secondary" size="lg">{cfg.secondary.label}</ButtonLink>
            </div>
            {entry.kind !== "guide" && <p className="mt-3 text-sm text-muted">{site.cta.note}</p>}
          </div>
          {entry.stats.length > 0 && <StatRow items={entry.stats} className="mt-14 border-t border-line pt-10" />}
        </Container>
      </Section>

      {caseVisualNode && (
        <Section as="div" tone="dark-alt" spacing="md">
          <Container>{caseVisualNode}</Container>
        </Section>
      )}

      <Section tone="light" spacing="lg" id="content">
        <Container className={cfg.toc ? "grid gap-12 lg:grid-cols-[14rem_minmax(0,1fr)]" : ""}>
          {cfg.toc && (
            <aside className="hidden lg:block">
              <div className="sticky top-28"><TableOfContents sections={entry.sections} /></div>
            </aside>
          )}
          <article className={`prose-tbg ${cfg.toc ? "max-w-(--container-reading)" : "mx-auto max-w-(--container-reading)"}`}>
            {entry.sections.map((s, i) => (
              <div key={s.id}>
                <ContentSectionView section={s} />
                {i === midIndex - 1 && <CTAInline variant={cfg.midCta} src={`${src}-mid`} />}
              </div>
            ))}
            {entry.disclosure && <p className="!mt-10 border-t border-line pt-5 text-sm !text-muted">{entry.disclosure}</p>}
            {(entry.kind === "guide" || entry.kind === "workflow") && <CTAInline variant="leak-review" src={`${src}-end`} />}
            {entry.kind === "workflow" && (
              <div className="mt-10 grid gap-6">
                <WorkflowNewsletter src={`${src}-nl`} />
                <WorkflowSponsorSlot placement="detail" workflowTitle={entry.name} />
              </div>
            )}
          </article>
        </Container>
      </Section>

      {(() => {
        const lowerTones = ["dark", "dark-alt", "tint", "light"] as const;
        const renderedRelated = cfg.relatedOrder
          .map((key) => ({ key, items: related[key].slice(0, entry.kind === "workflow" ? 3 : undefined) }))
          .filter((section) => section.items.length > 0);
        const showTools = entry.kind === "workflow" && entry.stack.length > 0;
        let toneIndex = 0;
        const nextTone = () => lowerTones[toneIndex++ % lowerTones.length];
        const toolsTone = showTools ? nextTone() : undefined;
        const relatedTones = entry.kind === "workflow" ? renderedRelated.map(() => nextTone()) : [];
        const faqTone = entry.kind === "workflow" && entry.faqs.length ? nextTone() : "light";
        return (
          <>
            {showTools && toolsTone && (
              <Section tone={toolsTone} spacing="md" labelledBy="workflow-tools" className="border-t border-line">
                <Container>
                  <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <Heading level={2} size="h3" id="workflow-tools">Tools we build in</Heading>
                    <Link href="/integrations" className="inline-flex min-h-10 items-center text-sm text-accent hover:underline">View all integrations</Link>
                  </div>
                  <WorkflowToolStack names={entry.stack} />
                </Container>
              </Section>
            )}

            {renderedRelated.map((section, index) => (
              <Section key={section.key} tone={entry.kind === "workflow" ? relatedTones[index] : "dark-alt"} spacing="md" labelledBy={`related-${section.key}`} className={entry.kind === "workflow" ? "border-t border-line" : undefined}>
                <Container>
                  <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                    <Heading level={2} size="h3" id={`related-${section.key}`}>{relatedTitles[section.key]}</Heading>
                    <Link href={kindHub[relatedKind[section.key]].path} className="inline-flex min-h-10 items-center text-sm text-accent hover:underline">View all {relatedTitles[section.key].toLowerCase().replace(/^related /, "")}</Link>
                  </div>
                  <EntryGrid items={section.items} />
                </Container>
              </Section>
            ))}

            <FAQ
              faqs={entry.faqs}
              heading={entry.kind === "guide" || entry.kind === "workflow" ? "Common questions" : `${entry.name}: common questions`}
              tone={faqTone}
              className={entry.kind === "workflow" ? "border-t border-line" : undefined}
            />
          </>
        );
      })()}

      <CTABand src={`${src}-end`} heading={entry.cta?.heading} text={entry.cta?.text} />
    </>
  );
}
