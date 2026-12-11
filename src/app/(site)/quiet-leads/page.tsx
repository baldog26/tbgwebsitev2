import Image from "next/image";
import { staticPages } from "@/content/pages";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { OptinForm } from "@/design-system/components/forms/OptinForm";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { cleanSource } from "@/lib/forms/optin";
import { JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("quietLeads");
const p = staticPages.quietLeads;

/** Gated guide (decision Dec 9): intro + opt-in here, the guide itself at /quiet-leads/guide (noindex). */
export default async function QuietLeadsPage({ searchParams }: { searchParams: Promise<{ src?: string }> }) {
  const src = cleanSource((await searchParams).src);
  return (
    <Section tone="dark" spacing="hero">
      <JsonLd data={webPageLd(p.path, p.title, p.description)} />
      <Container size="reading">
        <Breadcrumbs items={[{ name: "Guides", path: "/guides" }, { name: "Quiet Leads guide", path: p.path }]} />
        <Eyebrow>Ops &amp; Om · Free guide</Eyebrow>
        <Heading level={1}>{p.h1}</Heading>
        <Text size="lg" className="mt-6">Find out how many leads went quiet in your business last month, and where in your process it happens.</Text>
        <div className="mt-10 space-y-5 text-lg leading-relaxed text-fg/85">
          <p>Someone reached out. Maybe they booked a call, maybe they asked about working with you. Then nothing. No reply, no decision, no next step.</p>
          <p>Most businesses can&apos;t say how many leads went quiet last month. You can&apos;t fix a number you&apos;ve never looked at.</p>
          <p>This guide gets you that number, and shows you the stage where your leads stop moving. All you need is last month&apos;s leads and Claude or ChatGPT.</p>
        </div>
        <div className="mt-12 flex flex-col gap-6 rounded-md border border-line bg-surface p-6 sm:flex-row sm:items-start md:p-8">
          <Image src="/images/ops-and-om-logo.png" alt="Ops & Om" width={112} height={63} className="h-14 w-auto shrink-0 self-start" />
          <div className="min-w-0 flex-1">
            <OptinForm list="quiet-leads" src={src} next="/quiet-leads/guide" submitLabel="Get the guide" consent="You'll also get Ops & Om, my weekly newsletter. Unsubscribe anytime." />
          </div>
        </div>
      </Container>
    </Section>
  );
}
