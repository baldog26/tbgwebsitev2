import Image from "next/image";
import Link from "next/link";
import { entries } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { EntryCard } from "@/design-system/components/Cards";
import { AboutProofVisual } from "@/design-system/components/visuals/AboutProofVisual";
import { CTABand } from "@/design-system/components/CTACard";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { ids, JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("about");
const p = staticPages.about;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ ...webPageLd(p.path, p.title, p.description, "ProfilePage"), mainEntity: { "@id": ids.PERSON_ID } }} />
      <Section tone="dark" spacing="hero">
        <Container className="grid gap-12 md:grid-cols-[1fr_20rem] md:items-center">
          <div>
            <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
            <Eyebrow>About the founder</Eyebrow>
            <Heading level={1} size="display">Baldo Garza</Heading>
            <Text size="lg" className="mt-6">Founder of TBG. Automation &amp; Operations Systems. AI-powered systems that multiply what your business can do. Based in Austin, Texas.</Text>
          </div>
          <Image src="/images/baldo-garza.jpg" alt="Baldo Garza" width={640} height={640} priority className="w-full max-w-xs rounded-2xl" />
        </Container>
      </Section>

      <Section tone="light" spacing="lg">
        <Container size="reading">
          <article className="prose-tbg">
            <h2 id="one-person">Every business depends on one person somewhere.</h2>
            <p>Usually it&apos;s the founder. The welcome email waits on them. So does the content, and the answer to a question that&apos;s already been asked ten times this week. My team and I find those spots and build the systems that carry them: operations, automation and AI your team actually uses. The goal is a business that keeps moving when the founder steps away.</p>

            <h2 id="story">How I got here</h2>
            <p>I played tennis at St. Mary&apos;s University in San Antonio, and later earned a master&apos;s from the University of Phoenix.</p>
            <p>In 2004 I started selling Cutco, and I stayed about 13 years. I went from sales representative to sales manager, district manager, regional events director and fair and show events director. I was also one of four people who started Cutco&apos;s Costco program: 10 to 14 day presentations inside Costco stores, and the company&apos;s first move into retail.</p>
            <p>I&apos;m an introvert, so I never sold on charm. I sold with a system. Every person got the same five questions before I ever mentioned buying.</p>
            <p>My first automation came out of that job. Instead of typing up paper order forms, I took a photo of each one so it got scanned and filled in for me.</p>
            <p>In 2016 I started working with a clinic and education business while still selling Cutco part-time. That was the start of TBG, as a one-person shop. I went all in, and in 2023 TBG became a company. Along the way I built things like a clinic intake where booking, paperwork and signed waivers went straight into the practitioner&apos;s notes, so nobody retyped them.</p>
            <p>Systems are just how my brain works. I&apos;ve loved tech since I was a kid, taking computers apart and putting them back together. And I kept seeing the same thing: great experts and operators, and their clients, stuck waiting on manual work. Building the systems that free them to serve more people is how I help.</p>

            <h2 id="today">Today</h2>
            <p>TBG runs on the same systems we sell. In one week our own system shipped a podcast episode, 6 shorts, an email to 20,900-plus subscribers, 35 prospecting emails and 3 client newsletters. I write about it every week in <Link href="/newsletter">Ops &amp; Om</Link>.</p>
            <p>We work with teams across the US, mostly remote, from Austin. When a build needs it, I&apos;ll spend 2 to 3 days on site with your team to collect access, set things up and train people. More on that on the <Link href="/austin">Austin page</Link>.</p>
            <p>I speak Spanish fluently, I&apos;m a dad, and off the clock I climb, travel with my family and follow fútbol closely.</p>
          </article>
        </Container>
      </Section>

      <Section tone="dark-alt" spacing="lg" labelledBy="about-work">
        <Container>
          <Heading level={2} id="about-work" className="mb-10">What that looks like</Heading>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {entries("case").map((e) => (
              <li key={e.slug} className="flex flex-col">
                <AboutProofVisual slug={e.slug} className="mb-4" />
                <div className="flex-1"><EntryCard entry={e} /></div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CTABand src="about-end" />
    </>
  );
}
