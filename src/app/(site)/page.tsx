import Image from "next/image";
import Link from "next/link";
import { entries, entryPath } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { applyHref, site } from "@/content/site";
import { EntryGrid, FeatureCard } from "@/design-system/components/Cards";
import { CTABand } from "@/design-system/components/CTACard";
import { FAQ } from "@/design-system/components/FAQ";
import { LogoMarquee } from "@/design-system/components/Logos";
import { IndustryShowcase } from "@/design-system/components/visuals/IndustryShowcase";
import { OperatingMaps } from "@/design-system/components/visuals/OperatingMaps";
import { SystemExamples } from "@/design-system/components/visuals/SystemExamples";
import { ToolStack } from "@/design-system/components/visuals/ToolStack";
import { Arrow, ButtonLink, Container, Eyebrow, Grid, Heading, Section, Text } from "@/design-system/primitives";
import { JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("home");
const p = staticPages.home;

const departments = [
  ["Sales", "Lead routing, follow-up in your voice, proposal and contract send, pipeline hygiene, call booking, meeting prep briefs"],
  ["Marketing", "Campaign builds, content repurposing, newsletters, short-form clip pipelines, attribution"],
  ["Operations", "Project templates, handoffs, SOP libraries, status dashboards, tool sync"],
  ["Finance", "Invoice follow-up, overdue alerts, weekly revenue snapshots"],
  ["HR", "Hiring pipelines, employee onboarding, PTO, timesheets, compliance portals, training trackers"],
  ["Client success", "Client onboarding, kickoff, health check-ins, renewal reminders"],
  ["Content", "Show notes, blog and newsletter from a recording, publishing calendars"],
  ["Leadership", "Monday briefings, KPI dashboards, weekly scorecards"],
] as const;

const process = [
  ["Leak Review", "A free call, about an hour on Zoom or in person in Austin. We walk through how work really moves through your team, where it stalls and what to build first. You leave with a leak summary and a prioritized plan, yours to keep."],
  ["Map", "If we work together, we map every step, handoff, tool and owner. You get the living map before we build anything."],
  ["Build", "We build the automations, AI agents and systems you approve, inside your tools. You see a working preview first."],
  ["Launch", "We put the systems live in your accounts and train your team, remotely or with 2 to 3 days on site."],
  ["Run", "Optional ongoing support, like a fractional operations team without the hire."],
] as const;

export default function HomePage() {
  const cases = entries("case");
  const services = entries("service");
  return (
    <>
      <JsonLd data={webPageLd("/", p.title, p.description)} />

      <Section tone="dark" spacing="hero" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--color-clay-500)_18%,transparent),transparent_65%)]" />
        <Container className="relative">
          <div className="max-w-4xl">
            <Eyebrow>{site.tagline}</Eyebrow>
            <Heading level={1} size="display">AI-powered systems that multiply what your business can do.</Heading>
            <Text size="lg" className="mt-6">Give your team more reach, or add the department you haven&apos;t hired yet. We build AI automation and operations systems for growing service businesses with 5 to 30 people, where work still waits on one person.</Text>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href={applyHref("home-hero")} size="lg">{site.cta.label} <Arrow /></ButtonLink>
              <ButtonLink href="/work" variant="secondary" size="lg">See the work</ButtonLink>
            </div>
            <p className="mt-3 text-sm text-muted">{site.cta.note}</p>
          </div>
        </Container>
      </Section>

      <Section tone="dark-alt" spacing="sm" labelledBy="trusted">
        <Container>
          <h2 id="trusted" className="mb-6 text-center font-sans text-sm uppercase tracking-[0.2em] text-muted">Trusted by teams like these, since 2016</h2>
          <LogoMarquee />
        </Container>
      </Section>

      <Section tone="light" spacing="lg" labelledBy="services-heading">
        <Container>
          <div className="mb-10 max-w-3xl">
            <Eyebrow>What we build</Eyebrow>
            <Heading level={2} id="services-heading" accent>Operations rebuilt as software your team actually uses.</Heading>
            <Text muted className="mt-5">Each one runs inside the tools your team already uses. AI handles the routine steps, and anything unusual goes to the right person.</Text>
          </div>
          <SystemExamples />
          <div className="mt-14 border-t border-line pt-8">
            <p className="mb-4 text-eyebrow font-medium uppercase tracking-[0.2em] text-muted">Services</p>
            <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((e) => (
                <li key={e.slug}>
                  <Link href={entryPath(e)} className="group flex min-h-11 items-center justify-between gap-3 border-b border-line py-2 text-fg hover:text-accent">
                    {e.name} <span className="text-accent transition-transform group-hover:translate-x-1"><Arrow /></span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6"><Link href="/services" className="inline-flex items-center gap-2 text-accent hover:underline">All services <Arrow /></Link></p>
          </div>
        </Container>
      </Section>

      <Section tone="tint" spacing="md" labelledBy="also-build">
        <Container>
          <Eyebrow>By department</Eyebrow>
          <Heading level={2} size="h3" id="also-build" className="mb-8">We also build</Heading>
          <dl className="grid gap-x-12 gap-y-5 md:grid-cols-2">
            {departments.map(([dept, items]) => (
              <div key={dept} className="grid gap-x-4 gap-y-1 sm:grid-cols-[7.5rem_1fr]">
                <dt className="text-sm font-medium text-accent">{dept}</dt>
                <dd className="text-sm leading-relaxed text-muted">{items}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted">And many more.</p>
        </Container>
      </Section>

      <Section tone="dark" spacing="lg" labelledBy="process-heading">
        <Container>
          <div className="mb-12 max-w-3xl">
            <Eyebrow>How we work</Eyebrow>
            <Heading level={2} id="process-heading" accent>From the first conversation to ongoing support</Heading>
          </div>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {process.map(([title, text], i) => (
              <li key={title} className="border-t border-primary/60 pt-5">
                <p className="mb-3 font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="text-xl text-accent">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                {title === "Map" && <p className="mt-3"><a href="#living-map" className="text-sm text-accent hover:underline">See what a map looks like</a></p>}
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href={applyHref("home-process")}>{site.cta.label} <Arrow /></ButtonLink>
            <Link href="/how-it-works" className="inline-flex items-center gap-2 text-accent hover:underline">How it works, step by step <Arrow /></Link>
          </div>
        </Container>
      </Section>

      <Section tone="light" spacing="lg" id="living-map" labelledBy="maps-heading" className="scroll-mt-24">
        <Container>
          <div className="mb-8 max-w-3xl">
            <Eyebrow>Example maps</Eyebrow>
            <Heading level={2} id="maps-heading" accent>What your map looks like.</Heading>
            <Text muted className="mt-5">Whatever you need solved gets a map like this. We walk through it together and you approve it before we build anything. Every build is custom, so yours won&apos;t look exactly like these.</Text>
          </div>
          <OperatingMaps />
        </Container>
      </Section>

      <Section tone="dark" spacing="lg" labelledBy="tools-heading">
        <Container>
          <Eyebrow>Your stack</Eyebrow>
          <Heading level={2} id="tools-heading" accent className="mb-4 max-w-3xl">We work in the tools you already use.</Heading>
          <Text muted className="mb-8">No new software you have to buy. Plus anything else through APIs, custom code and webhooks. See how we build in <Link href="/integrations/klaviyo" className="text-accent underline underline-offset-4">Klaviyo</Link>, <Link href="/integrations/n8n" className="text-accent underline underline-offset-4">n8n</Link>, <Link href="/integrations/zapier" className="text-accent underline underline-offset-4">Zapier</Link>, <Link href="/integrations/clickup" className="text-accent underline underline-offset-4">ClickUp</Link> and <Link href="/integrations/hubspot" className="text-accent underline underline-offset-4">HubSpot</Link>.</Text>
          <ToolStack />
          <p className="mt-6"><Link href="/integrations" className="inline-flex items-center gap-2 text-accent hover:underline">All integrations <Arrow /></Link></p>
        </Container>
      </Section>

      <Section tone="light" spacing="lg" labelledBy="industries-heading">
        <Container>
          <div className="mb-12 max-w-3xl">
            <Eyebrow>Industries</Eyebrow>
            <Heading level={2} id="industries-heading" accent>Industries we serve</Heading>
          </div>
          <IndustryShowcase applyHref={applyHref("home-industries")} />
          <p className="mx-auto mt-12 max-w-[65ch] text-center text-muted md:text-lg">Every industry calls it something different. The leaks look the same.</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Industry pages">
            {entries("industry").map((e) => (
              <li key={e.slug}><Link href={entryPath(e)} className="inline-flex min-h-10 items-center rounded-sm border border-line px-3 text-sm text-muted hover:border-accent hover:text-accent">{e.name}</Link></li>
            ))}
            <li><Link href="/industries" className="inline-flex min-h-10 items-center gap-2 px-3 text-sm text-accent hover:underline">All industries <Arrow /></Link></li>
          </ul>
        </Container>
      </Section>

      <Section tone="dark" spacing="lg" labelledBy="proof-heading">
        <Container>
          <div className="mb-12 max-w-3xl">
            <Eyebrow>Proof</Eyebrow>
            <Heading level={2} id="proof-heading" accent>What changes when the work stops waiting on one person.</Heading>
          </div>
          <EntryGrid items={cases.slice(0, 3)} />
          <div className="mt-10 rounded-md border-l-2 border-primary bg-surface p-6">
            <p className="font-display text-xl">We run TBG on the same systems we sell.</p>
            <p className="mt-2 text-muted">In one week our own system shipped a podcast episode, 6 shorts, an email to 20,900-plus subscribers, 35 prospecting emails and 3 client newsletters.</p>
          </div>
          <p className="mt-8"><Link href="/work" className="inline-flex items-center gap-2 text-accent hover:underline">See all case studies <Arrow /></Link></p>
        </Container>
      </Section>

      <Section tone="dark-alt" spacing="lg" labelledBy="about-heading">
        <Container className="grid gap-10 md:grid-cols-[16rem_1fr] md:items-center">
          <Image src="/images/baldo-garza.jpg" alt="Baldo Garza, founder of TBG" width={400} height={400} className="w-48 rounded-md md:w-64" />
          <div>
            <Eyebrow>About</Eyebrow>
            <Heading level={2} id="about-heading">Baldo Garza</Heading>
            <p className="mt-2 text-muted">Founder, TBG. Automation &amp; Operations Systems. Austin, Texas.</p>
            <Text className="mt-5">Every business depends on one person somewhere. Usually it&apos;s the founder. Baldo and his team find those spots and build the systems that carry them, so the business keeps moving when the founder steps away.</Text>
            <Text className="mt-4">He spent about 13 years at Cutco, where he helped start its Costco program and built his first automation to stop retyping paper order forms. He started TBG in 2016.</Text>
            <p className="mt-6"><Link href="/about" className="inline-flex items-center gap-2 text-accent hover:underline">More about Baldo <Arrow /></Link></p>
          </div>
        </Container>
      </Section>

      <Section tone="tint" spacing="lg" labelledBy="ways-heading">
        <Container>
          <Eyebrow>Two ways to work with us</Eyebrow>
          <Heading level={2} id="ways-heading" className="mb-10">Both start with a free Leak Review.</Heading>
          <Grid cols={2}>
            <FeatureCard title="Fixed fee project">We build the systems you approve, inside the tools you already use. One fixed fee, scoped after your Leak Review. Everything lives in your accounts and is documented, so it&apos;s yours.</FeatureCard>
            <FeatureCard title="Fractional team">Ongoing monthly support, like a <Link href="/services/fractional-operations" className="text-accent underline underline-offset-4">fractional operations team</Link> without the hire. We keep your systems current and add a new system each month.</FeatureCard>
          </Grid>
        </Container>
      </Section>

      <Section tone="dark" spacing="lg" labelledBy="guides-heading">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <Eyebrow>Guides</Eyebrow>
              <Heading level={2} id="guides-heading">Start on your own</Heading>
            </div>
            <Link href="/guides" className="text-accent hover:underline">All guides</Link>
          </div>
          <EntryGrid items={entries("guide").slice(0, 3)} />
        </Container>
      </Section>

      <FAQ
        id="home-faq"
        heading="Questions owners ask first"
        faqs={[
          { q: "Who do you work with?", a: "Established service businesses with about 5 to 30 people where work still waits on one person, usually the founder. Agencies, professional services firms, clinics and practices, construction and trades, home services and expert-led training businesses." },
          { q: "What is the Ops & Om Leak Review?", a: "A free call about how your business actually runs: where work waits on you, what it costs and what to build first. You keep the leak summary and the plan whether or not we work together. It starts with a short application." },
          { q: "Do you work remotely or on site?", a: "Mostly remote, with teams across the US. We're based in Austin, Texas, and for implementation we can spend 2 to 3 days on site with your team to collect access, set systems up and train people." },
          { q: "Do I need to buy new software?", a: "No. We build inside the tools you already use and connect them with n8n, Zapier, APIs, custom code and webhooks where needed." },
          { q: "How much does it cost?", a: "We don't publish prices because every build is different. After the Leak Review you get either one fixed fee for a project or a monthly fee for ongoing support." },
        ]}
      />

      <CTABand src="home-end" />
    </>
  );
}
