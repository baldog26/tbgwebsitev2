import Image from "next/image";
import Link from "next/link";
import { entries, entryPath } from "@/content/registry";
import { applyHref, site } from "@/content/site";
import { LovableExpertBadge } from "./LovableExpertBadge";
import { ButtonLink, Container } from "../primitives";

/** Sitewide footer: links every hub and every service, so no page is more than two clicks from home. */
export function Footer() {
  const linkedIn = site.socials.find((s) => s.label === "LinkedIn")?.href;
  const columns = [
    { title: "Services", links: [{ href: "/services", label: "All services" }, ...entries("service").map((e) => ({ href: entryPath(e), label: e.name }))] },
    { title: "Industries", links: [{ href: "/industries", label: "All industries" }, ...entries("industry").map((e) => ({ href: entryPath(e), label: e.name }))] },
    { title: "Integrations", links: [{ href: "/integrations", label: "All integrations" }, ...entries("integration").map((e) => ({ href: entryPath(e), label: e.name }))] },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About Baldo" },
        { href: "/how-it-works", label: "How it works" },
        { href: "/work", label: "Work and case studies" },
        { href: "/guides", label: "Guides" },
        { href: "/newsletter", label: "Ops & Om newsletter" },
        { href: "/faq", label: "FAQ" },
        { href: "/austin", label: "Austin" },
      ],
    },
  ];
  return (
    <footer data-tone="dark-alt" className="site-footer border-t border-line pb-10 pt-16 md:pt-20">
      <Container>
        <div className="footer-cta flex flex-col gap-8 border-b border-line pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-2xl leading-snug md:text-3xl">See where work waits on your team.</p>
            <p className="mt-3 text-muted">Start with a free {site.cta.offerName}. {site.cta.note}</p>
          </div>
          <ButtonLink href={applyHref("footer")} size="lg">{site.cta.label}</ButtonLink>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">{col.title}</p>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => <li key={l.href}><Link href={l.href} className="text-fg/75 hover:text-fg">{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex flex-col gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <Image src="/images/tbg-logo.png" alt="TBG logo" width={32} height={32} />
              <p>© {new Date().getFullYear()} {site.legalName}. {site.tagline}. Based in Austin, Texas. Working with teams across the US.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <LovableExpertBadge variant="e" className="h-auto w-[120px]" />
              <a href="https://clickup.com/community/verified-welcome" target="_blank" rel="noopener" className="inline-flex shrink-0">
                <Image src="/images/badges/clickup-verified-power-user.png" alt="ClickUp Verified Power User" width={805} height={756} className="h-[58px] w-auto" />
              </a>
              {linkedIn && (
                <a href={linkedIn} target="_blank" rel="noopener" className="leading-snug hover:text-fg">
                  21 Anthropic Claude certifications · incl. Claude Code
                </a>
              )}
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {site.socials.map((s) => <li key={s.label}><a href={s.href} rel="me noopener" className="hover:text-fg">{s.label}</a></li>)}
            <li><Link href="/privacy" className="hover:text-fg">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-fg">Terms</Link></li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
