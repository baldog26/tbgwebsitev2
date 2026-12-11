import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "@/design-system/primitives";

/** Landing pages keep focus: logo home link, no main nav, slim footer. */
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header data-tone="dark" className="border-b border-line">
        <Container className="flex h-16 items-center">
          <Link href="/" className="flex items-center gap-3" aria-label={`${site.brand}, home`}>
            <Image src="/images/tbg-logo.png" alt="" width={36} height={36} />
            <span className="font-display text-lg">Baldo Garza</span>
          </Link>
        </Container>
      </header>
      <main id="main">{children}</main>
      <footer data-tone="dark-alt" className="border-t border-line py-8 text-sm text-muted">
        <Container className="flex flex-wrap justify-between gap-4">
          <p>© {new Date().getFullYear()} {site.legalName}. {site.tagline}.</p>
          <p className="flex gap-5"><Link href="/" className="hover:text-fg">Main site</Link><Link href="/privacy" className="hover:text-fg">Privacy</Link><Link href="/terms" className="hover:text-fg">Terms</Link></p>
        </Container>
      </footer>
    </>
  );
}
