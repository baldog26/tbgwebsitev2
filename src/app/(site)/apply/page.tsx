import { staticPages } from "@/content/pages";
import { OpenApplyButton } from "@/design-system/components/apply/ApplyModal";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("apply");
const p = staticPages.apply;

export default function ApplyPage() {
  return (
    <Section tone="dark" spacing="hero">
      <JsonLd data={webPageLd(p.path, p.title, p.description, "ContactPage")} />
      <Container>
        <div className="mx-auto max-w-xl py-10 text-center">
          <Eyebrow align="center">Ops &amp; Om Leak Review</Eyebrow>
          <Heading level={1}>{p.h1}</Heading>
          <Text muted className="mx-auto mt-6">A free discovery call about how your business runs, where work waits on you, and what to build first.</Text>
          <div className="mt-8"><OpenApplyButton>Open the application</OpenApplyButton></div>
        </div>
      </Container>
    </Section>
  );
}
