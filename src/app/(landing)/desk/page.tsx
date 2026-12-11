import Image from "next/image";
import { staticPages } from "@/content/pages";
import { OptinForm } from "@/design-system/components/forms/OptinForm";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { cleanSource } from "@/lib/forms/optin";
import { JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("desk");
const p = staticPages.desk;

const steps = [
  ["Find your leaks", "A quick check for lead follow-up, onboarding, delivery tracking, reporting and content."],
  ["Put a number on it", "A one-page tally that turns your hours a week into hours a year."],
  ["Fix the first one", "One step per system you can start this week, with the tools you already pay for."],
] as const;
const benefits = [
  "How **every lead gets a reply that sounds like you**, without anyone having to remember to follow up.",
  "The **onboarding checklist** that shows where new clients wait on you.",
  "How to **know where every project stands** without asking anyone.",
  "How to get **reports that build themselves**, with a short summary on top.",
  "How to **record once** and get the newsletter, blog post and clips drafted in your voice.",
  "**Copy-and-paste prompts** for ChatGPT or Claude to plan your first fix.",
];
const checks = ["You run a service business with a team of about 5 to 30.", "The work still waits on you: replies, onboarding, updates, approvals.", "You already pay for good tools, and they don't talk to each other."];
const bold = (s: string) => s.split(/\*\*/).map((part, i) => (i % 2 ? <strong key={i} className="text-fg">{part}</strong> : part));

/** Ported from the Lovable Desk page (opt-in modal replaced by an on-page form, same Beehiiv body and automation). */
export default async function DeskPage({ searchParams }: { searchParams: Promise<{ src?: string }> }) {
  const src = cleanSource((await searchParams).src);
  const form = (id: string) => (
    <div id={id} className="rounded-md border border-line bg-surface p-6 md:p-8">
      <p className="mb-5 font-display text-2xl">Get the free playbook</p>
      <OptinForm list="desk" src={src} next={`/desk/thanks?src=${src}`} submitLabel="Send me the playbook" consent="You'll also get Ops & Om, our weekly newsletter. Unsubscribe anytime." />
      <p className="mt-4 text-xs text-muted">Free · No credit card · Straight to your inbox</p>
    </div>
  );
  return (
    <>
      <JsonLd data={webPageLd(p.path, p.title, p.description)} />
      <Section tone="dark" spacing="lg" className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--color-clay-500)_16%,transparent),transparent_65%)]" />
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div>
            <Eyebrow>Free playbook</Eyebrow>
            <Heading level={1} size="display">5 AI-powered systems that take the work off your desk</Heading>
            <Text size="lg" className="mt-6">Find where work waits on you, what it costs you in a year, and what to fix first. Without hiring anyone.</Text>
            <div className="mt-8 flex items-center gap-4">
              <Image src="/images/ops-and-om-logo.png" alt="Ops & Om" width={96} height={54} className="h-12 w-auto" />
              <p className="text-sm text-muted">From the team behind Ops &amp; Om, the weekly newsletter on operations, automation and AI.</p>
            </div>
          </div>
          {form("get-playbook")}
        </Container>
      </Section>

      <Section tone="dark-alt" spacing="lg" labelledBy="short-read">
        <Container className="grid gap-12 md:grid-cols-[14rem_1fr] md:items-center">
          <Image src="/images/off-your-desk-cover.png" alt="Off Your Desk playbook cover" width={384} height={543} className="w-48 rounded-sm shadow-card md:w-56" />
          <div>
            <Heading level={2} id="short-read">Short read. Real fixes.</Heading>
            <Text className="mt-4">Five short chapters, one per system. Each shows what the leak looks like, what it looks like when it runs on its own, a quick yes-or-no check, and one thing you can start this week.</Text>
            <Text className="mt-4">If you&apos;ve hired people and the work still waits on you, this shows you where, and what to fix first.</Text>
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {steps.map(([t, d], i) => <li key={t} className="rounded-md border border-line bg-surface p-5"><p className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</p><p className="mt-1 font-display text-lg">{t}</p><p className="mt-1 text-sm text-muted">{d}</p></li>)}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="light" spacing="lg" labelledBy="inside">
        <Container size="reading">
          <Eyebrow>Inside the playbook</Eyebrow>
          <Heading level={2} id="inside">What you&apos;ll walk away with</Heading>
          <Text muted className="mt-4">No theory you can&apos;t use. Just the systems we build for service businesses, laid out so you can start on your own.</Text>
          <ul className="mt-8 space-y-3 text-lg text-fg/85">{benefits.map((b) => <li key={b} className="border-l-2 border-primary pl-4">{bold(b)}</li>)}</ul>
          <Heading level={2} size="h3" className="mt-14">This playbook is for you if...</Heading>
          <ul className="mt-5 space-y-3">{checks.map((c) => <li key={c} className="flex gap-3 text-lg"><span aria-hidden className="text-accent">✓</span>{c}</li>)}</ul>
        </Container>
      </Section>

      <Section tone="tint" spacing="lg" labelledBy="about-baldo">
        <Container size="reading" className="grid gap-8 md:grid-cols-[8rem_1fr]">
          <Image src="/images/baldo-garza.jpg" alt="Baldo Garza" width={256} height={256} className="h-32 w-32 rounded-full object-cover" />
          <div>
            <Heading level={2} size="h3" id="about-baldo">About Baldo</Heading>
            <p className="mt-1 text-sm text-muted">Founder, TBG · Automation &amp; Operations Systems</p>
            <div className="mt-4 space-y-3 text-fg/85">
              <p>I&apos;m Baldo Garza. I run <strong>TBG</strong>, where we build AI-powered systems for growing service businesses: lead follow-up, client onboarding, reporting, content and HR.</p>
              <p>One example: a 22-person construction company now runs its HR on a portal we built, and got back about <strong>10 hours a week</strong>.</p>
              <p>We run TBG on the same systems we sell. This playbook is the <strong>short version of how they work</strong>.</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dark" spacing="lg">
        <Container size="reading">
          <Heading level={2} className="mb-8 text-center">Ready to take it off your desk?</Heading>
          {form("get-playbook-end")}
        </Container>
      </Section>
    </>
  );
}
