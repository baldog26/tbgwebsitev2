import type { Metadata } from "next";
import { Footer } from "@/design-system/components/Footer";
import { Header } from "@/design-system/components/Header";
import { ButtonLink, Container, Heading, Section, Text } from "@/design-system/primitives";

export const metadata: Metadata = { title: "Page not found | Baldo Garza", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <Section tone="dark" spacing="hero">
          <Container size="reading">
            <Heading level={1}>That page isn&apos;t here.</Heading>
            <Text size="lg" className="mt-6">It may have moved in the rebuild. These are the places most people are looking for.</Text>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/services">Services</ButtonLink>
              <ButtonLink href="/work" variant="secondary">Case studies</ButtonLink>
              <ButtonLink href="/guides" variant="secondary">Guides</ButtonLink>
              <ButtonLink href="/workflows" variant="secondary">Workflows</ButtonLink>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
