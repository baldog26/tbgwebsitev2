import Link from "next/link";
import { staticPages } from "@/content/pages";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { Container, Heading, Section } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("terms");

// Ported unchanged from the live site's Terms of Use (Oct 23, 2026).
const sections = [
  { title: "Site use", body: "These Terms of Use apply to thebaldogarza.com, including the Ops & Om Leak Review application, operated by TBG (Baldomero Garza). The Ops & Om Leak Review is a free call about how your business actually runs, where work waits on you, and what to build first. By using the site, you agree to these terms. Use the site lawfully. Do not interfere with its operation, bypass its safeguards, or submit information you do not have permission to share." },
  { title: "Informational results", body: "The leak summary and plan from an Ops & Om Leak Review are provided for general information only. They are not professional, legal or financial advice. You are responsible for evaluating them and deciding whether to act on them. Consult a qualified professional when needed." },
  { title: "No guarantee of results", body: "We do not guarantee any particular business outcome, savings, revenue or other result from using the site or the Ops & Om Leak Review. Results may vary, and the site may contain errors or be unavailable at times. These terms do not change any separate written terms for a paid service." },
  { title: "Intellectual property", body: "The site's content, branding and materials belong to TBG (Baldomero Garza) or their respective owners. You may view the site and use your leak summary and plan from an Ops & Om Leak Review for your own business. You may not reproduce, sell or distribute the site's materials without permission, except as allowed by law." },
  { title: "Limitation of liability", body: "To the fullest extent permitted by law, TBG (Baldomero Garza) is not liable for indirect, incidental, consequential or special damages, including lost profits or business opportunities, arising from use of the site or reliance on a leak summary or plan from an Ops & Om Leak Review. Nothing in these terms excludes liability or rights that cannot legally be excluded." },
  { title: "Governing law", body: "These terms are governed by the laws of the State of Texas, without regard to conflict-of-law principles." },
];

export default function TermsPage() {
  return (
    <Section tone="light" spacing="hero">
      <Container size="reading">
        <Breadcrumbs items={[{ name: "Terms", path: staticPages.terms.path }]} />
        <Heading level={1}>Terms of Use</Heading>
        <p className="mt-3 text-muted">thebaldogarza.com · TBG (Baldomero Garza)</p>
        <p className="text-sm text-muted">Last updated: December 14, 2026</p>
        <article className="prose-tbg mt-10">
          {sections.map((s) => <section key={s.title}><h2>{s.title}</h2><p>{s.body}</p></section>)}
          <h2>Contact and privacy</h2>
          <p>Questions about these terms can be sent to <a href="mailto:baldo@thebaldogarza.com">baldo@thebaldogarza.com</a>. Read our <Link href="/privacy">Privacy page</Link> for how we handle your information.</p>
        </article>
      </Container>
    </Section>
  );
}
