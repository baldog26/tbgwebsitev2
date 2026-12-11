import Image from "next/image";
import Link from "next/link";
import { staticPages } from "@/content/pages";
import { absoluteUrl, applyHref, site } from "@/content/site";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { FeatureCard } from "@/design-system/components/Cards";
import { CTABand, CTAInline } from "@/design-system/components/CTACard";
import { FAQ } from "@/design-system/components/FAQ";
import { Arrow, ButtonLink, Container, Eyebrow, Grid, Heading, Section, Text } from "@/design-system/primitives";
import { JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("howItWorks");
const p = staticPages.howItWorks;

const steps = [
  { id: "leak-review", title: "Leak Review", text: "You apply, and if it's a fit you pick a time. On a free call, about an hour on Zoom or in person in Austin, we walk through how work really moves through your team, where it stalls and what to build first. You leave with a leak summary, ranked bottlenecks and a prioritized plan, yours to keep whether or not we work together." },
  { id: "map", title: "Map", text: "If we work together, we map the full operation: every step, handoff, tool and owner. You get that living map as a deliverable before we build anything. It becomes the spec we build from, and you approve it first." },
  { id: "build", title: "Build", text: "We build the automations, AI agents and systems you approved, inside the tools you already use. You see a working preview before anything in the business changes. Research comes first when rules apply, like I-9s, e-signatures or PTO accrual." },
  { id: "launch", title: "Launch", text: "We put the systems live in your accounts, train your team and hand everything over documented, so it's yours. Launch is remote by default. When it helps, we come on site." },
  { id: "run", title: "Run", text: "Optional ongoing support, like a fractional operations team without the hire. We keep your systems current as your tools change and can add a new system each month." },
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd data={{
        ...webPageLd(p.path, p.title, p.description),
        mainEntity: { "@type": "HowTo", name: p.h1, step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text, url: absoluteUrl(`/how-it-works#${s.id}`) })) },
      }} />
      <Section tone="dark" spacing="hero">
        <Container>
          <Breadcrumbs items={[{ name: "How it works", path: p.path }]} />
          <div className="max-w-4xl">
            <Eyebrow>How we work</Eyebrow>
            <Heading level={1} size="display">{p.h1}</Heading>
            <Text size="lg" className="mt-6">Five steps, in this order. Skipping ahead is the most common reason automation projects stall, so we map before we build and preview before we launch.</Text>
            <div className="mt-9"><ButtonLink href={applyHref("how-it-works-hero")} size="lg">{site.cta.label} <Arrow /></ButtonLink></div>
            <p className="mt-3 text-sm text-muted">{site.cta.note}</p>
          </div>
        </Container>
      </Section>

      <Section tone="light" spacing="lg">
        <Container size="reading">
          <ol className="space-y-6">
            {steps.map((s, i) => (
              <li key={s.id} id={s.id} className="scroll-mt-28 rounded-md border border-line bg-surface p-7">
                <p className="mb-2 font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="text-[1.75rem] leading-tight">{s.title}</h2>
                <p className="mt-3 leading-relaxed text-fg/85">{s.text}</p>
              </li>
            ))}
          </ol>
          <CTAInline variant="leak-review" src="how-it-works-mid" />
        </Container>
      </Section>

      <Section tone="dark-alt" spacing="lg" labelledBy="on-site">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>On-site implementation</Eyebrow>
            <Heading level={2} id="on-site">Remote by default. In the room when it matters.</Heading>
            <Text className="mt-5">We&apos;re based in Austin and work with teams across the US. Most of the work happens remotely. For launches where it helps, we travel and spend 2 to 3 days on site with the people who&apos;ll use the system.</Text>
            <ul className="mt-6 space-y-3 text-fg/85">
              <li><strong className="text-fg">Day 1: access.</strong> Collect logins, permissions and the accounts the system needs, with the people who own them.</li>
              <li><strong className="text-fg">Day 2: set up.</strong> Put the systems live in your accounts and test them against real work.</li>
              <li><strong className="text-fg">Day 3: training.</strong> Train each person on the part they own, and leave the documentation behind.</li>
            </ul>
            <p className="mt-6"><Link href="/austin" className="inline-flex items-center gap-2 text-accent hover:underline">Working with us in Austin <Arrow /></Link></p>
          </div>
          <Image src="/images/maps/construction.svg" alt="Example operating map for a construction company, sample" width={800} height={520} className="w-full rounded-md border border-line bg-ink-900 p-4" />
        </Container>
      </Section>

      <Section tone="light" spacing="lg" labelledBy="ways">
        <Container>
          <Eyebrow>Two ways to work with us</Eyebrow>
          <Heading level={2} id="ways" className="mb-10">Project or fractional team</Heading>
          <Grid cols={2}>
            <FeatureCard title="Fixed fee project">We build the systems you approve, inside the tools you already use. One fixed fee, scoped after your Leak Review. Everything lives in your accounts and is documented.</FeatureCard>
            <FeatureCard title="Fractional team">Ongoing monthly support. We keep your systems current as your tools change and add a new system each month. See <Link href="/services/fractional-operations" className="text-accent underline underline-offset-4">fractional operations</Link>.</FeatureCard>
          </Grid>
        </Container>
      </Section>

      <FAQ tone="dark" faqs={[
        { q: "What happens on the Leak Review?", a: "We walk through how work moves through your team: where it waits on you, what it costs in hours and what to build first. You keep the leak summary, ranked bottlenecks and plan whether or not we work together." },
        { q: "Why do you map before you build?", a: "Automating a messy process makes the mess faster. The map shows every step, handoff, tool and owner, and becomes the spec you approve before we build anything." },
        { q: "How long until the first system is live?", a: "Usually weeks, not months, once the map is approved. One client's HR portal had version 1 delivered within 30 days." },
        { q: "Do you come on site?", a: "When it helps. We're based in Austin and travel for implementation: typically 2 to 3 days on site to collect access, set systems up and train the team." },
        { q: "What if we stop working together?", a: "Everything lives in your accounts and is documented, so it keeps running. Nothing depends on us staying." },
      ]} />
      <CTABand src="how-it-works-end" />
    </>
  );
}
