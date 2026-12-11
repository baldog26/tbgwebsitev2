import Image from "next/image";
import Link from "next/link";
import { applyHref, site } from "@/content/site";
import { Arrow, ButtonLink, Container, Section } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("links");

const rows = [
  { label: "Get Ops & Om free", subtitle: "The newsletter on systems, AI and running a business without burning out.", href: `${site.newsletterUrl}/subscribe` },
  { label: "Read this week's 5 for Monday", href: `${site.newsletterUrl}/t/5-for-monday` },
  { label: "Browse past issues", href: `${site.newsletterUrl}/archive` },
  { label: "Free playbook: Off Your Desk", subtitle: "5 AI-powered systems that take the work off your desk.", href: "/desk?src=links" },
  { label: "Ops & Om Podcast", subtitle: "Latest episodes", href: site.podcastUrl },
  { label: "Work & case studies", href: "/work" },
];

/** Bio link page (noindex). Per-channel tags arrive as utm_source and pass through to the apply link via src. */
export default function LinksPage() {
  return (
    <Section tone="dark" spacing="md">
      <Container className="max-w-xl">
        <div className="flex items-center gap-4">
          <Image src="/images/baldo-garza.jpg" alt="Baldo Garza" width={128} height={128} className="h-16 w-16 rounded-full object-cover" />
          <div>
            <h1 className="text-2xl leading-tight">Baldo Garza</h1>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">{site.tagline}</p>
          </div>
        </div>
        <p className="mt-4 font-display text-muted">AI-powered systems that multiply what your business can do. Give your team more reach, or add the department you haven&apos;t hired yet.</p>
        <ButtonLink href={applyHref("links")} size="lg" className="mt-8 w-full">{site.cta.label} <Arrow /></ButtonLink>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <li key={r.label}>
              <Link href={r.href} className="flex items-center justify-between gap-4 py-4 hover:text-accent">
                <span><span className="block font-medium">{r.label}</span>{r.subtitle && <span className="mt-1 block text-sm text-muted">{r.subtitle}</span>}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xs uppercase tracking-[0.18em] text-muted">Follow</p>
        <ul className="mt-3 flex flex-wrap gap-4 text-sm">{site.socials.map((s) => <li key={s.label}><a href={s.href} rel="me noopener" className="text-muted hover:text-fg">{s.label}</a></li>)}</ul>
        <p className="mt-10"><Link href="/" className="text-accent hover:underline">Main site</Link></p>
      </Container>
    </Section>
  );
}
