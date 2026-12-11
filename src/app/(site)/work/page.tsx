import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { LogoMarquee } from "@/design-system/components/Logos";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";
import { HubTemplate } from "@/templates/HubTemplate";

export const metadata = staticMetadata("work");
const p = staticPages.work;

export default function WorkHub() {
  return (
    <HubTemplate
      path={p.path} name={p.name} title={p.title} description={p.description} h1={p.h1}
      eyebrow="The work"
      intro="A few of the AI teams and systems we've built, and what changed for the people running them. Clients stay anonymous; the numbers are theirs."
      gridHeading="Case studies"
      items={entries("case")}
      ctaSrc="work-hub"
    >
      <Section tone="dark" spacing="md" labelledBy="earlier">
        <Container>
          <Eyebrow>Earlier work</Eyebrow>
          <Heading level={2} size="h3" id="earlier" className="mb-6">More results from past builds</Heading>
          <ul className="max-w-3xl space-y-3 text-fg/85">
            <li>A growing company&apos;s AI chatbot and email flows now handle 80% of routine inquiries, cutting support costs 30%.</li>
            <li>A digital products startup&apos;s AI content and follow-up cut marketing labor 70% and booked 40% more sales calls.</li>
            <li>Email across the brands we write for runs at 50%+ open rates.</li>
          </ul>
          <Text muted size="sm" className="mt-12 mb-6">Teams we&apos;ve built systems for, since 2016.</Text>
          <LogoMarquee />
        </Container>
      </Section>
    </HubTemplate>
  );
}
