import Link from "next/link";
import { staticPages } from "@/content/pages";
import type { Faq } from "@/content/types";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { CTABand } from "@/design-system/components/CTACard";
import { FAQ } from "@/design-system/components/FAQ";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { faqLd, JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("faq");
const p = staticPages.faq;

const groups: { id: string; heading: string; faqs: Faq[] }[] = [
  { id: "leak-review", heading: "The Leak Review", faqs: [
    { q: "What is the Ops & Om Leak Review?", a: "A free call, about an hour on Zoom or in person in Austin, where we walk through how your business actually runs, where work waits on you, and what to build first. You keep the leak summary, ranked bottlenecks and plan whether or not we work together." },
    { q: "Why is there an application?", a: "So the call is useful. Your answers tell us where work leaks before we talk, and they tell you quickly whether a Leak Review is the right next step. If it's a fit, you pick a time right after." },
    { q: "Who is the Leak Review for?", a: "Owners and operations leads of established service businesses with a team of about 5 to 30 people, where work still waits on one person." },
    { q: "What do I need to prepare?", a: "Nothing formal. It helps to know which tasks wait on you most and roughly how many hours a week they take." },
  ] },
  { id: "pricing", heading: "Pricing and scope", faqs: [
    { q: "How much does it cost?", a: "We don't publish prices because every build is different. After the Leak Review you get either one fixed fee for a project or a monthly fee for ongoing support." },
    { q: "What's the difference between a project and the fractional team?", a: "A fixed fee project builds the systems you approve and hands them over. The fractional team is ongoing monthly support that keeps systems current and adds a new system each month." },
    { q: "How long does a project take?", a: "The first system is usually live within weeks once the map is approved. One client's HR portal had version 1 delivered within 30 days." },
  ] },
  { id: "tools-data", heading: "Tools and data", faqs: [
    { q: "Do I need new software?", a: "Usually not. We build inside the tools you already use and connect them with n8n, Make, Zapier, APIs, custom code and webhooks." },
    { q: "Who owns what you build?", a: "You do. Everything lives in your accounts and is documented, so it keeps running whether or not we stay on." },
    { q: "How do you handle sensitive data and AI?", a: "We keep client and patient details out of AI tools unless you've cleared it, build with your permissions, and keep a person reviewing anything that goes to a client until the system has earned trust." },
  ] },
  { id: "working-together", heading: "Working together", faqs: [
    { q: "Do you work remotely?", a: "Mostly. We're based in Austin, Texas and work with teams across the US. For implementation we can spend 2 to 3 days on site to collect access, set systems up and train your team." },
    { q: "Do you work in Spanish?", a: "Baldo speaks Spanish fluently, so conversations with Spanish-speaking owners and team members are welcome." },
    { q: "Do you manage our team?", a: "No. We build and run the systems your team works in and train them. Leading your people stays with you." },
  ] },
];

export default function FaqPage() {
  const all = groups.flatMap((g) => g.faqs);
  return (
    <>
      <JsonLd data={[webPageLd(p.path, p.title, p.description), faqLd(all)!]} />
      <Section tone="dark" spacing="hero">
        <Container size="reading">
          <Breadcrumbs items={[{ name: "FAQ", path: p.path }]} />
          <Eyebrow>FAQ</Eyebrow>
          <Heading level={1}>{p.h1}</Heading>
          <Text size="lg" className="mt-6">About the free Leak Review, how projects are scoped, tools, data and working together. Service-specific questions are answered on each <Link href="/services" className="text-accent underline underline-offset-4">service page</Link>.</Text>
          <nav aria-label="FAQ topics" className="mt-8 flex flex-wrap gap-3 text-sm">
            {groups.map((g) => <a key={g.id} href={`#${g.id}`} className="rounded-full border border-line px-4 py-1.5 hover:border-accent">{g.heading}</a>)}
          </nav>
        </Container>
      </Section>
      {groups.map((g, i) => <FAQ key={g.id} id={g.id} heading={g.heading} faqs={g.faqs} tone={i % 2 ? "dark-alt" : "light"} schema={false} />)}
      <CTABand src="faq-end" />
    </>
  );
}
