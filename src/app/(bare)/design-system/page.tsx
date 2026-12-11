import type { Metadata } from "next";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { EntryCard, FeatureCard, StatRow } from "@/design-system/components/Cards";
import { CTABand, CTAInline } from "@/design-system/components/CTACard";
import { FAQ } from "@/design-system/components/FAQ";
import { Badge, Button, Container, Eyebrow, Grid, Heading, Section, Text, type Tone } from "@/design-system/primitives";
import { entries } from "@/content/registry";
import tokens from "../../../../design/tokens.json";

/**
 * Living style sheet: every token and component, in every tone, rendered from the real code.
 * Import it into Figma with html.to.design; load design/tokens.json with Tokens Studio for the variables.
 * Not indexed and not in the sitemap.
 */
export const metadata: Metadata = {
  title: "Design system | TBG",
  robots: { index: false, follow: false },
};

type Token = { value: string };
const core = tokens.core.color as Record<string, Record<string, Token>>;
const resolve = (v: string) => {
  const m = v.match(/^\{color\.(\w+)\.(\d+)\}$/);
  return (m && core[m[1]!]?.[m[2]!]?.value) ?? v;
};
const tones: { id: Tone; label: string; use: string }[] = [
  { id: "dark", label: "Dark", use: "Default page ground, hero, header" },
  { id: "dark-alt", label: "Dark alt", use: "Alternate dark band, footer" },
  { id: "light", label: "Light", use: "Reading sections, FAQ" },
  { id: "tint", label: "Tint", use: "Warm band between light and dark" },
  { id: "accent", label: "Accent", use: "The Leak Review CTA band only" },
];
const semantic = ["bg", "surface", "fg", "muted", "line", "primary", "primary-fill", "on-primary", "accent"] as const;
const swatchClass: Record<(typeof semantic)[number], string> = {
  bg: "bg-bg", surface: "bg-surface", fg: "bg-fg", muted: "bg-muted", line: "bg-line",
  primary: "bg-primary", "primary-fill": "bg-primary-fill", "on-primary": "bg-on-primary", accent: "bg-accent",
};

function Block({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="mt-14 first:mt-0">
      <h2 className="text-2xl">{title}</h2>
      {note && <p className="mt-2 max-w-[65ch] text-sm text-muted">{note}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

export default function DesignSystemPage() {
  const [service] = entries("service");
  const [kase] = entries("case");
  const [guide] = entries("guide");
  return (
    <main id="main">
      <Section tone="dark" spacing="md">
        <Container>
          <Eyebrow>TBG design system</Eyebrow>
          <Heading level={1} size="h1">Tokens and components</Heading>
          <Text muted className="mt-5">
            Everything here renders from the site&apos;s own code, so it always matches production. Colors come from
            src/design-system/tokens.css; design/tokens.json is the same set for Figma.
          </Text>
        </Container>
      </Section>

      <Section tone="light" spacing="md">
        <Container>
          <Block title="Core palette" note="Raw colors. Components never use these directly; they read the tone tokens below.">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {Object.entries(core).flatMap(([family, steps]) =>
                Object.entries(steps).map(([step, t]) => (
                  <div key={`${family}-${step}`}>
                    <div className="h-16 rounded-md border border-line" style={{ background: t.value }} />
                    <p className="mt-2 text-sm font-medium">{family}-{step}</p>
                    <p className="text-xs text-muted">{t.value}</p>
                  </div>
                )),
              )}
            </div>
          </Block>
        </Container>
      </Section>

      {tones.map((tone) => {
        const set = (tokens as unknown as Record<string, Record<string, Token>>)[`tone/${tone.id}`];
        return (
          <Section key={tone.id} tone={tone.id} spacing="md">
            <Container>
              <Block title={`Tone: ${tone.label}`} note={`data-tone="${tone.id}". ${tone.use}.`}>
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-9">
                  {semantic.map((name) => (
                    <div key={name}>
                      <div className={`h-14 rounded-md border border-line ${swatchClass[name]}`} />
                      <p className="mt-2 text-sm font-medium">{name}</p>
                      <p className="text-xs text-muted">{resolve(set?.[name]?.value ?? "")}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button>Primary</Button>
                  <Button size="lg">Primary large</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost link</Button>
                  <Button disabled>Disabled</Button>
                  <Badge>Badge</Badge>
                </div>
              </Block>
            </Container>
          </Section>
        );
      })}

      <Section tone="light" spacing="md">
        <Container>
          <Block title="Type" note="Fraunces for display, Inter for text. Mobile size, then desktop size.">
            <div className="space-y-6">
              <Heading level={2} size="display">Display 2.5rem / 4.25rem</Heading>
              <Heading level={2} size="h1">Heading 1 2.25rem / 3.5rem</Heading>
              <Heading level={2} size="h2">Heading 2 1.875rem / 2.75rem</Heading>
              <Heading level={3} size="h3">Heading 3 1.25rem / 1.5rem</Heading>
              <Heading level={4} size="h4">Heading 4 1.125rem</Heading>
              <Heading level={3} size="h3" accent>Accent heading</Heading>
              <Text size="lg">Text large. Give your team more reach, or add the department you haven&apos;t hired yet.</Text>
              <Text>Text body. Each system runs inside the tools your team already uses, with a person checking anything that carries risk.</Text>
              <Text size="sm" muted>Text small, muted. Example with sample data.</Text>
              <Eyebrow>Eyebrow label</Eyebrow>
            </div>
          </Block>
          <Block title="Breadcrumbs">
            <Breadcrumbs items={[{ name: "Services", path: "/services" }, { name: "AI automation", path: "/services/ai-automation" }]} />
          </Block>
          <Block title="Inline CTA cards" note="Placed inside content. Leak Review for commercial pages, newsletter and Desk for readers not ready to apply.">
            <div className="grid max-w-3xl gap-6">
              <CTAInline variant="leak-review" src="design-system" />
              <CTAInline variant="newsletter" src="design-system" />
              <CTAInline variant="desk" src="design-system" />
            </div>
          </Block>
        </Container>
      </Section>

      <Section tone="dark" spacing="md">
        <Container>
          <Block title="Cards" note="Entry cards render any page in the content registry: services, cases, guides and more.">
            <Grid cols={3}>
              {[service, kase, guide].filter((e) => e !== undefined).map((e) => <EntryCard key={`${e.kind}-${e.slug}`} entry={e} />)}
            </Grid>
            <div className="mt-6">
              <Grid cols={3}>
                <FeatureCard title="Feature card" index={1}>Numbered when sequence matters, like the five steps of an engagement.</FeatureCard>
                <FeatureCard title="Feature card">Without a number for unordered points.</FeatureCard>
              </Grid>
            </div>
          </Block>
          <Block title="Stat row">
            <StatRow items={[{ value: "~10 hrs/wk", label: "back for a 22-person construction company" }, { value: "1 week", label: "of TBG's own output on its own systems" }]} />
          </Block>
        </Container>
      </Section>

      <FAQ
        heading="FAQ accordion"
        schema={false}
        id="faq-sample"
        faqs={[
          { q: "Does this work without JavaScript?", a: "Yes. It uses native details and summary elements." },
          { q: "Where do the answers come from?", a: "Each page's FAQ lives in its content entry and also feeds FAQPage structured data." },
        ]}
      />

      <CTABand src="design-system" />
    </main>
  );
}
