import { applyHref, site } from "@/content/site";
import { Arrow, ButtonLink, Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("deskThanks");

const steps = [
  ["Grab a pen", "Each chapter ends with a quick check and a line for your hours."],
  ["Fill in the tally", "The last page adds up your hours. Your biggest number is your top leak."],
  ["Ask one question", "If those hours came back, what would you do with them?"],
] as const;

export default function DeskThanksPage() {
  return (
    <>
      <Section tone="dark" spacing="lg">
        <Container size="reading" className="text-center">
          <Heading level={1}>Your playbook is on its way.</Heading>
          <Text size="lg" className="mx-auto mt-6">Check your inbox for Off Your Desk. If it&apos;s not there in a few minutes, look in Promotions or spam.</Text>
          <p className="mt-10 text-sm text-muted">Watch this short walkthrough before you open the playbook.</p>
          <video className="mt-4 w-full rounded-md border border-line" src="/media/off-your-desk-vsl.mp4" poster="/media/off-your-desk-vsl-poster.jpg" controls playsInline preload="metadata" />
        </Container>
      </Section>
      <Section tone="dark-alt" spacing="md">
        <Container>
          <Heading level={2} size="h3" className="mb-8 text-center">Before you open it</Heading>
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map(([t, d], i) => <li key={t} className="rounded-md border border-line bg-surface p-5"><p className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</p><p className="mt-1 font-display text-lg">{t}</p><p className="mt-1 text-sm text-muted">{d}</p></li>)}
          </ol>
        </Container>
      </Section>
      <Section tone="accent" spacing="md">
        <Container size="reading" className="text-center">
          <Eyebrow align="center">Free Leak Review</Eyebrow>
          <Heading level={2}>Want us to look at your leaks with you?</Heading>
          <p className="mx-auto mt-4 max-w-2xl text-lg">The Ops &amp; Om Leak Review is a free call about how your business actually runs. The first half is your leaks, ranked by what they cost you. The second half is what we&apos;d build first. You keep the leak summary and next steps, whether or not we work together.</p>
          <div className="mt-8"><ButtonLink href={applyHref("desk-ty")} size="lg">{site.cta.label} <Arrow /></ButtonLink></div>
          <p className="mt-3 text-sm">{site.cta.note}</p>
        </Container>
      </Section>
    </>
  );
}
