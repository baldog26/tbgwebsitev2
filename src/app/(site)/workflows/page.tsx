import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { CTAInline } from "@/design-system/components/CTACard";
import { Container, Section } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";
import { HubTemplate } from "@/templates/HubTemplate";

export const metadata = staticMetadata("workflows");
const p = staticPages.workflows;

export default function WorkflowsHub() {
  return (
    <HubTemplate
      path={p.path} name={p.name} title={p.title} description={p.description} h1={p.h1}
      eyebrow="The Workflow Library"
      intro="Each workflow is one job a service business repeats: the problem, how it runs, the tools, a prompt you can copy, one number to check, and a link to the guide or case study behind it."
      gridHeading="All workflows"
      items={entries("workflow")}
      ctaSrc="workflows-hub"
      faqs={[
        { q: "What is The Workflow Library?", a: "A set of practical workflows for service-business owners. Each one covers a job that still waits on a person: lead follow-up, onboarding, reporting, content, HR and a few others pulled from the systems, guides and case studies already on this site." },
        { q: "How is a workflow different from a guide?", a: "A guide walks through the thinking and the order of work. A workflow is the shorter run-sheet: the problem, the steps, the tools, a prompt or checklist, and one number you can check this week." },
        { q: "Can I run these without hiring anyone?", a: "Yes. Start with the prompt or the steps on the page. If the same leak keeps coming back, apply for a Leak Review and we will look at where work waits on your team." },
        { q: "Will you add more workflows?", a: "Yes. New entries are added to the library as structured records, so each one gets a page, a hub card and a sitemap listing without a new layout." },
      ]}
    >
      <Section tone="light" spacing="md">
        <Container size="reading">
          <CTAInline variant="leak-review" src="workflows-hub" />
          <CTAInline variant="desk" src="workflows-hub" />
        </Container>
      </Section>
    </HubTemplate>
  );
}
