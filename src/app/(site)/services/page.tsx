import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { FeatureCard } from "@/design-system/components/Cards";
import { Container, Eyebrow, Grid, Heading, Section, Text } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";
import { HubTemplate } from "@/templates/HubTemplate";

export const metadata = staticMetadata("services");
const p = staticPages.services;

export default function ServicesHub() {
  return (
    <HubTemplate
      path={p.path} name={p.name} title={p.title} description={p.description} h1={p.h1}
      eyebrow="Services"
      intro="Every business depends on one person somewhere. We find those spots and build the systems that carry them: operations, automation and AI your team actually uses, inside the tools you already pay for."
      gridHeading="What we build"
      items={entries("service")}
      ctaSrc="services-hub"
      faqs={[
        { q: "Which service should I start with?", a: "Start with wherever work waits on one person the most. For most service businesses that's lead follow-up, client onboarding or weekly reporting. The free Leak Review ranks your bottlenecks so you know what to build first." },
        { q: "Do you only work with certain industries?", a: "We work with established service businesses of about 5 to 30 people: agencies, professional services firms, clinics and practices, construction and trades, home services and expert-led training businesses. The leaks look the same across industries." },
        { q: "Are your services remote?", a: "Mostly. We're based in Austin, Texas and work with teams across the US. For implementation we can spend 2 to 3 days on site with your team to collect access, set systems up and train people." },
        { q: "Do you publish prices?", a: "No. Every build is scoped after the free Leak Review, as either one fixed fee project or ongoing monthly support." },
      ]}
    >
      <Section tone="light" spacing="lg" labelledBy="ways">
        <Container>
          <Eyebrow>Two ways to work with us</Eyebrow>
          <Heading level={2} id="ways" className="mb-4">Pick a project, or keep us on as your fractional team.</Heading>
          <Text muted className="mb-10">Both start with a free Ops &amp; Om Leak Review.</Text>
          <Grid cols={2}>
            <FeatureCard title="Fixed fee project">We build the systems you approve, inside the tools you already use. One fixed fee, scoped after your Leak Review. Everything lives in your accounts and is documented, so it&apos;s yours.</FeatureCard>
            <FeatureCard title="Fractional team">Ongoing monthly support, like a fractional operations team without the hire. We keep your systems current as your tools change and add a new system each month.</FeatureCard>
          </Grid>
        </Container>
      </Section>
    </HubTemplate>
  );
}
