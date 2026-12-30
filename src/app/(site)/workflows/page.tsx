import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { WorkflowLibrary } from "@/design-system/components/WorkflowLibrary";
import { WorkflowNewsletter } from "@/design-system/components/WorkflowNewsletter";
import { WorkflowSponsorSlot } from "@/design-system/components/WorkflowSponsorSlot";
import { Container, Section } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";
import { HubTemplate } from "@/templates/HubTemplate";

export const metadata = staticMetadata("workflows");
const p = staticPages.workflows;

export default function WorkflowsHub() {
  const items = entries("workflow");
  return (
    <HubTemplate
      path={p.path} name={p.name} title={p.title} description={p.description} h1={p.h1}
      eyebrow="The Workflow Library"
      intro="TBG builds and curated business workflows for service owners. Filter by category, search by title or tag, or show only the workflows TBG built."
      gridHeading="All workflows"
      items={items}
      grid={<WorkflowLibrary items={items} />}
      ctaSrc="workflows-hub"
      faqTone="dark-alt"
      faqClassName="border-t border-line"
      faqs={[
        { q: "What is The Workflow Library?", a: "A directory of practical workflows for service-business owners. Some are built by TBG. Others are curated from public sources and credited on the page." },
        { q: "How is a workflow different from a guide?", a: "A guide walks through the thinking and the order of work. A workflow is the shorter run-sheet: the problem, the steps, the tools, a prompt or checklist, and one number you can check this week." },
        { q: "What does Built by TBG mean?", a: "It means the workflow comes from a system, guide or case study TBG has already published. Curated entries credit the outside source and are not TBG client builds." },
        { q: "Will you add more workflows?", a: "Yes. Each new workflow is one data file. The hub card, detail page and sitemap entry come from that file." },
      ]}
    >
      <Section tone="light" spacing="md">
        <Container className="grid gap-6 lg:grid-cols-2">
          <WorkflowNewsletter src="workflows-hub" />
          <WorkflowSponsorSlot placement="hub" />
        </Container>
      </Section>
    </HubTemplate>
  );
}
