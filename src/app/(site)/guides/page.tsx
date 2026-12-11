import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { CTAInline } from "@/design-system/components/CTACard";
import { Container, Section } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";
import { HubTemplate } from "@/templates/HubTemplate";

export const metadata = staticMetadata("guides");
const p = staticPages.guides;

export default function GuidesHub() {
  return (
    <HubTemplate
      path={p.path} name={p.name} title={p.title} description={p.description} h1={p.h1}
      eyebrow="Guides"
      intro="Plain, practical guides for owners of growing service businesses. Each one ends with something you can run this week, usually a prompt for Claude or ChatGPT."
      gridHeading="All guides"
      items={entries("guide")}
      ctaSrc="guides-hub"
    >
      <Section tone="light" spacing="md">
        <Container size="reading">
          <CTAInline variant="newsletter" src="guides-hub" />
          <CTAInline variant="desk" src="guides-hub" />
        </Container>
      </Section>
    </HubTemplate>
  );
}
