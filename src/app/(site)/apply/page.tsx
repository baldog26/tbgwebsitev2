import { staticPages } from "@/content/pages";
import { ApplyFlow } from "@/design-system/components/apply/ApplyFlow";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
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
        <div className="mx-auto max-w-xl text-center">
          <div className="flex justify-center"><Breadcrumbs items={[{ name: "Apply for a Leak Review", path: p.path }]} /></div>
          <Eyebrow align="center">Ops &amp; Om Leak Review</Eyebrow>
          <Heading level={1}>{p.h1}</Heading>
          <Text muted className="mx-auto mt-6">The Ops &amp; Om Leak Review is a free discovery call where we walk through how your business actually runs, where work waits on you, and what to build first. A short application. If it&apos;s a fit, you&apos;ll pick a call time right after.</Text>
        </div>
        <div className="mt-10"><ApplyFlow /></div>
      </Container>
    </Section>
  );
}
