import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { ToolStack } from "@/design-system/components/visuals/ToolStack";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";
import { HubTemplate } from "@/templates/HubTemplate";

export const metadata = staticMetadata("integrations");
const p = staticPages.integrations;

export default function IntegrationsHub() {
  return (
    <HubTemplate
      path={p.path} name={p.name} title={p.title} description={p.description} h1={p.h1}
      eyebrow="Integrations"
      intro="No new software you have to buy. We build inside the tools your team already uses, and connect them with n8n, Make, Zapier, APIs, custom code and webhooks."
      gridHeading="Platforms we build in most"
      items={entries("integration")}
      ctaSrc="integrations-hub"
      faqs={[
        { q: "Which automation platform do you recommend?", a: "It depends on what you already run and how complex the workflow is. TBG's own automations run on n8n; Make and Zapier are often the fastest options for simple connections; your CRM or project tool's built-in automations are sometimes all you need." },
        { q: "Can you fix automations someone else built?", a: "Yes. We start by mapping what exists, document it, then fix or rebuild what's fragile. Everything ends up documented in your accounts." },
        { q: "What if a tool has no integration?", a: "We use its API, webhooks or custom code. If a tool has no access at all, we'll tell you on the Leak Review and suggest a workaround." },
      ]}
    >
      <Section tone="dark" spacing="lg" labelledBy="stack">
        <Container>
          <Eyebrow>Your stack</Eyebrow>
          <Heading level={2} id="stack" className="mb-4">Plus the tools you already pay for</Heading>
          <Text muted className="mb-8">A sample of the platforms we work in. Filter by industry to see what teams like yours usually run.</Text>
          <ToolStack />
        </Container>
      </Section>
    </HubTemplate>
  );
}
