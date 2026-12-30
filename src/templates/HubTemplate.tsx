import type { ReactNode } from "react";
import { entryPath } from "@/content/registry";
import type { Entry, Faq } from "@/content/types";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { EntryGrid } from "@/design-system/components/Cards";
import { CTABand } from "@/design-system/components/CTACard";
import { FAQ } from "@/design-system/components/FAQ";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { itemListLd, JsonLd, webPageLd } from "@/lib/seo/jsonld";

/** Hub pages (services, industries, integrations, work, guides, workflows): intro, every child card, FAQ, CTA. */
export function HubTemplate({
  path, name, title, description, eyebrow, h1, intro, items, faqs = [], ctaSrc, children, gridHeading, grid, faqTone, faqClassName,
}: {
  path: string; name: string; title: string; description: string; eyebrow: string; h1: string; intro: string;
  items: Entry[]; faqs?: Faq[]; ctaSrc: string; children?: ReactNode; gridHeading: string; grid?: ReactNode; faqTone?: "dark" | "dark-alt" | "light" | "tint" | "accent"; faqClassName?: string;
}) {
  return (
    <>
      <JsonLd data={[webPageLd(path, title, description, "CollectionPage"), itemListLd(items.map((e) => ({ name: e.name, path: entryPath(e) })))]} />
      <Section tone="dark" spacing="hero">
        <Container>
          <Breadcrumbs items={[{ name, path }]} />
          <div className="max-w-4xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <Heading level={1} size="display">{h1}</Heading>
            <Text size="lg" className="mt-6">{intro}</Text>
          </div>
        </Container>
      </Section>
      <Section tone="dark-alt" spacing="lg" labelledBy="hub-grid">
        <Container>
          <Heading level={2} id="hub-grid" className="mb-10">{gridHeading}</Heading>
          {grid ?? <EntryGrid items={items} />}
        </Container>
      </Section>
      {children}
      <FAQ faqs={faqs} tone={faqTone} className={faqClassName} />
      <CTABand src={ctaSrc} />
    </>
  );
}
