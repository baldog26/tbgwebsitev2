/** Facts about TBG used across metadata, schema and copy. Source: tbg-brain facts.md and the live site. */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebaldogarza.com").replace(/\/$/, ""),
  name: "TBG",
  legalName: "The Baldo Garza",
  brand: "The Baldo Garza",
  titleSuffix: " | The Baldo Garza",
  tagline: "Automation & Operations Systems",
  description:
    "AI-powered systems that multiply what your business can do. Operations, automation and AI agents for growing service businesses, built inside the tools your team already uses.",
  founded: "2016",
  founder: {
    name: "Baldo Garza",
    alternateName: "Baldomero Garza",
    jobTitle: "Founder, TBG",
    image: "/images/baldo-garza.jpg",
    alumniOf: "St. Mary's University",
    knowsLanguage: ["English", "Spanish"],
  },
  location: {
    city: "Austin",
    region: "TX",
    regionName: "Texas",
    country: "US",
  },
  areaServed: ["United States", "Austin, TX", "Bulverde, TX"],
  twitter: "@thebaldogarza",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thebaldogarza/" },
    { label: "YouTube", href: "https://www.youtube.com/@thebaldogarza" },
    { label: "Instagram", href: "https://instagram.com/thebaldogarza" },
    { label: "X", href: "https://x.com/thebaldogarza" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100093480696106" },
  ],
  sameAs: [
    "https://www.linkedin.com/in/thebaldogarza/",
    "https://www.youtube.com/@thebaldogarza",
    "https://instagram.com/thebaldogarza",
    "https://x.com/thebaldogarza",
    "https://www.facebook.com/profile.php?id=100093480696106",
    "https://newsletter.thebaldogarza.com",
  ],
  podcastUrl: "https://www.youtube.com/playlist?list=PLX-Ha4NTlfsNVzJwmRHkNvugQsuBJ4Y-S",
  newsletterUrl: "https://newsletter.thebaldogarza.com",
  googleSiteVerification: "Kcmc3VlFDCOmjZ4pUUplju87cpZniMpCgACGiA9u698",
  /** Public CTA wording is fixed by Baldo (Nov 9). */
  cta: {
    label: "Apply for a Leak Review",
    note: "A short application. If it's a fit, you'll pick a call time right after.",
    offerName: "Ops & Om Leak Review",
  },
} as const;

/** The only Leak Review link format: /apply?src=<tag> (decision Dec 7). */
export function applyHref(src: string) {
  const tag = src.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  return `/apply?src=${tag}`;
}

export function absoluteUrl(path: string) {
  return path === "/" ? `${site.url}/` : `${site.url}${path}`;
}
