import { absoluteUrl, site } from "@/content/site";
import type { Entry, Faq } from "@/content/types";

const ORG_ID = `${site.url}/#organization`;
const PERSON_ID = `${site.url}/#baldo`;
const WEBSITE_ID = `${site.url}/#website`;

type Thing = Record<string, unknown>;

/** Renders one JSON-LD script. "<" is escaped so content can never close the tag. */
export function JsonLd({ data }: { data: Thing | Thing[] }) {
  const graph = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}

export function organizationLd(): Thing {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.legalName,
    alternateName: site.name,
    url: `${site.url}/`,
    logo: absoluteUrl("/images/tbg-logo.png"),
    image: absoluteUrl("/images/tbg-logo.png"),
    description: site.description,
    slogan: site.tagline,
    foundingDate: site.founded,
    founder: { "@id": PERSON_ID },
    address: { "@type": "PostalAddress", addressLocality: site.location.city, addressRegion: site.location.region, addressCountry: site.location.country },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "City", name: "Austin", containedInPlace: { "@type": "State", name: "Texas" } },
      { "@type": "City", name: "Bulverde", containedInPlace: { "@type": "State", name: "Texas" } },
    ],
    knowsLanguage: site.founder.knowsLanguage,
    sameAs: site.sameAs,
    knowsAbout: ["Business process automation", "AI automation", "AI agents", "Operations consulting", "CRM automation", "Employee onboarding automation", "n8n", "Zapier", "ClickUp", "HubSpot"],
  };
}

export function personLd(): Thing {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.founder.name,
    alternateName: site.founder.alternateName,
    jobTitle: site.founder.jobTitle,
    image: absoluteUrl(site.founder.image),
    url: absoluteUrl("/about"),
    worksFor: { "@id": ORG_ID },
    alumniOf: { "@type": "CollegeOrUniversity", name: site.founder.alumniOf },
    knowsLanguage: site.founder.knowsLanguage,
    homeLocation: { "@type": "City", name: "Austin", containedInPlace: { "@type": "State", name: "Texas" } },
    sameAs: site.sameAs,
  };
}

export function websiteLd(): Thing {
  return { "@type": "WebSite", "@id": WEBSITE_ID, url: `${site.url}/`, name: site.brand, publisher: { "@id": ORG_ID }, inLanguage: "en-US" };
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
  };
}

export function faqLd(faqs: Faq[]): Thing | null {
  if (!faqs.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function webPageLd(path: string, name: string, description: string, type = "WebPage"): Thing {
  return {
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-US",
  };
}

/** Structured data for a template entry. Services get Service, guides and cases get Article. */
export function entryLd(e: Entry, path: string): Thing[] {
  const url = absoluteUrl(path);
  const out: Thing[] = [];
  if (e.kind === "service" || e.kind === "integration" || e.kind === "industry" || e.kind === "location") {
    out.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: e.name,
      serviceType: e.keywords.primary,
      description: e.description,
      url,
      provider: { "@id": ORG_ID },
      areaServed: e.kind === "location"
        ? [
            { "@type": "City", name: "Austin", containedInPlace: { "@type": "State", name: "Texas" } },
            { "@type": "City", name: "Bulverde", containedInPlace: { "@type": "State", name: "Texas" } },
          ]
        : [{ "@type": "Country", name: "United States" }, { "@type": "City", name: "Austin" }],
      ...(e.kind === "industry" ? { audience: { "@type": "BusinessAudience", name: e.name } } : {}),
      potentialAction: { "@type": "ReserveAction", name: site.cta.label, target: absoluteUrl("/apply") },
    });
  }
  if (e.kind === "guide" || e.kind === "case" || e.kind === "workflow") {
    out.push({
      "@type": "Article",
      "@id": `${url}#article`,
      headline: e.h1,
      description: e.description,
      url,
      mainEntityOfPage: url,
      image: absoluteUrl(path === "/" ? "/og/home" : `/og${path}`),
      author: { "@id": PERSON_ID },
      publisher: { "@id": ORG_ID },
      datePublished: e.published ?? e.updated,
      dateModified: e.updated,
      inLanguage: "en-US",
      articleSection: e.kind === "case" ? "Case study" : e.kind === "workflow" ? "Workflow" : "Guide",
      keywords: [e.keywords.primary, ...e.keywords.secondary].join(", "),
    });
  }
  return out;
}

export function itemListLd(items: { name: string; path: string }[]): Thing {
  return {
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
  };
}

export const ids = { ORG_ID, PERSON_ID, WEBSITE_ID };
