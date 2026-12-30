import Image from "next/image";
import Link from "next/link";
import { applyHref, site } from "@/content/site";
import { ButtonLink, Container } from "../primitives";
import { MobileMenu } from "./MobileMenu";

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Work" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/guides", label: "Guides" },
  { href: "/workflows", label: "Workflows" },
  { href: "/about", label: "About" },
];

/** Server-rendered header. The mobile menu is a <details> element, so it works without JavaScript. */
export function Header({ ctaSrc = "header" }: { ctaSrc?: string }) {
  return (
    <header data-tone="dark" className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/90 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-primary-fill focus:px-4 focus:py-2 focus:text-on-primary">Skip to content</a>
      <Container className="flex h-16 items-center justify-between gap-6 md:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${site.brand}, home`}>
          <Image src="/images/tbg-logo.png" alt="" width={40} height={40} priority className="h-9 w-9 md:h-10 md:w-10" />
          <span className="hidden font-display text-lg font-medium leading-none tracking-[-0.02em] sm:block">{site.brand}</span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}><Link href={item.href} className="text-fg/80 transition-colors hover:text-fg">{item.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <ButtonLink href={applyHref(ctaSrc)} className="hidden sm:inline-flex">{site.cta.label}</ButtonLink>
          <MobileMenu className="group relative lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-line [&::-webkit-details-marker]:hidden" aria-label="Open menu">
              <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-14 w-72 tbg-card p-4 shadow-card">
              <ul className="flex flex-col">
                {mainNav.map((item) => (
                  <li key={item.href}><Link href={item.href} className="block py-3 text-base">{item.label}</Link></li>
                ))}
                <li><Link href="/integrations" className="block py-3 text-base">Integrations</Link></li>
                <li><Link href="/austin" className="block py-3 text-base">Austin</Link></li>
              </ul>
              <ButtonLink href={applyHref(`${ctaSrc}-mobile`)} className="mt-3 w-full">{site.cta.label}</ButtonLink>
            </nav>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}
