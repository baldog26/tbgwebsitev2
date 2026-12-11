"use client";
// Ported from the Lovable site (src/pages/Links.tsx). Same layout, copy, links and UTM behavior.
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import "./links.css";

type Item = { label: string; subtitle?: string; href: string };

const AUDIT: Item = { label: site.cta.label, href: "/apply?src=links" };
const NEWSLETTER_LINKS = {
  subscribe: { label: "Get Ops & Om free", subtitle: "The newsletter on systems, AI and running a business without burning out.", href: "https://newsletter.thebaldogarza.com/subscribe" },
  fiveForMonday: { label: "Read this week's 5 for Monday", href: "https://newsletter.thebaldogarza.com/t/5-for-monday" },
  archive: { label: "Browse past issues", href: "https://newsletter.thebaldogarza.com/archive" },
} satisfies Record<string, Item>;
const otherLinks: Item[] = [
  { label: "Ops & Om Podcast", subtitle: "Latest episodes", href: "https://www.youtube.com/playlist?list=PLX-Ha4NTlfsNVzJwmRHkNvugQsuBJ4Y-S" },
  { label: "Work & case studies", href: "/work" },
];

const svg = (children: ReactNode) => <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
const socials: (Item & { icon: ReactNode })[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/thebaldogarza/", icon: svg(<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></>) },
  { label: "YouTube", href: "https://www.youtube.com/@thebaldogarza", icon: svg(<><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></>) },
  { label: "Instagram", href: "https://instagram.com/thebaldogarza", icon: svg(<><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></>) },
  { label: "X", href: "https://twitter.com/thebaldogarza", icon: <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg> },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100093480696106", icon: svg(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />) },
];

const withUtm = (url: string, source: string) => {
  const isInternal = url.startsWith("/");
  const u = new URL(url, "https://placeholder.local");
  u.searchParams.set("utm_source", source || "direct");
  u.searchParams.set("utm_medium", "bio");
  u.searchParams.set("utm_campaign", "links");
  return isInternal ? `${u.pathname}${u.search}${u.hash}` : u.toString();
};
function pickNewestFiveForMonday(posts: unknown): string | null {
  if (!Array.isArray(posts)) return null;
  for (const p of posts) {
    if (!p || typeof p !== "object") continue;
    const { title, url } = p as { title?: unknown; url?: unknown };
    if (typeof title !== "string" || typeof url !== "string") continue;
    if (!title.trim().toLowerCase().startsWith("5 for monday")) continue;
    if (!/^https?:\/\/[^\s/]+/i.test(url)) continue;
    return url;
  }
  return null;
}

const base = "links-secondary flex items-center gap-3 w-full py-3";
const Row = ({ href, className, children }: { href: string; className: string; children: ReactNode }) =>
  href.startsWith("/") ? <Link href={href} className={className}>{children}</Link> : <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
const Body = ({ label, subtitle }: { label: string; subtitle?: string }) => (
  <>
    <span className="min-w-0 flex-1 py-2">
      <span className="flex items-center gap-2 text-base font-medium leading-tight">{label}</span>
      {subtitle && <span className="mt-2 block text-sm leading-relaxed text-muted">{subtitle}</span>}
    </span>
    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
  </>
);

export default function Links() {
  const [source, setSource] = useState("direct");
  const [fiveHref, setFiveHref] = useState(NEWSLETTER_LINKS.fiveForMonday.href);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read the bio channel tag after hydration
    setSource(new URLSearchParams(window.location.search).get("utm_source") || "direct");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;
    let active = true;
    fetch(`${url}/functions/v1/beehiiv-archive`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: "{}" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { posts?: unknown } | null) => { if (!active || !data) return; const found = pickNewestFiveForMonday(data.posts); if (found) setFiveHref(found); })
      .catch(() => {});
    return () => { active = false; };
  }, []);
  const u = (href: string) => withUtm(href, source);
  const links: Item[] = [NEWSLETTER_LINKS.subscribe, { ...NEWSLETTER_LINKS.fiveForMonday, href: fiveHref }, NEWSLETTER_LINKS.archive, ...otherLinks];

  return (
    <div data-tone="dark" className="links-page min-h-screen bg-bg">
      <header className="px-6 pb-8 pt-20">
        <div className="mx-auto max-w-xl">
          <div className="flex items-center gap-4">
            <img src="/images/baldo-garza.jpg" alt="Baldo Garza" width={400} height={400} className="h-14 w-14 shrink-0 rounded-full object-cover md:h-16 md:w-16" />
            <div>
              <h1 className="font-display text-2xl font-light leading-tight tracking-normal">Baldo Garza</h1>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">Automation &amp; Operations Systems</p>
            </div>
          </div>
          <p className="mt-3 font-display text-base text-muted">AI-powered systems that multiply what your business can do. Give your team more reach, or add the department you haven&apos;t hired yet.</p>
        </div>
      </header>
      <main id="main" className="px-6 pb-12">
        <div className="mx-auto flex max-w-xl flex-col gap-5">
          <Row href={u(AUDIT.href)} className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-normal rounded-none bg-primary px-6 py-3 text-sm font-medium tracking-normal text-on-primary transition-colors hover:bg-primary/90 focus-visible:outline-2"><span>{AUDIT.label}</span><ArrowRight className="h-4 w-4" aria-hidden /></Row>
          {links.map((l) => <Row key={l.label} href={u(l.href)} className={`${base} min-h-[62px]`}><Body label={l.label} subtitle={l.subtitle} /></Row>)}
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted">Follow</p>
          <nav aria-label="Social profiles" className="flex items-center gap-3">
            {socials.map((s) => (
              <a key={s.label} href={u(s.href)} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-muted transition-colors hover:text-primary focus-visible:outline-2">{s.icon}</a>
            ))}
          </nav>
          <Row href={u("/")} className={`${base} mt-4 min-h-[52px]`}><Body label="Main site" /></Row>
        </div>
      </main>
    </div>
  );
}
