import { entries, entryPath } from "@/content/registry";
import { staticPages } from "@/content/pages";
import { absoluteUrl, site } from "@/content/site";
import type { Kind } from "@/content/types";

export const dynamic = "force-static";

/** llms.txt for AI search, generated from the content registry so it never drifts from the site. */
export function GET() {
  const section = (title: string, kind: Kind) =>
    `## ${title}\n\n${entries(kind).map((e) => `- [${e.name}](${absoluteUrl(entryPath(e))}): ${e.summary}`).join("\n")}`;
  const body = `# ${site.legalName}

> ${site.tagline}. ${site.description}

TBG builds AI automation and operations systems for established service businesses with about 5 to 30 people (agencies, professional services firms, clinics and practices, construction and trades, home services, expert-led training businesses) where work still waits on one person. Based in Austin, Texas; works with teams across the US, mostly remotely, with 2 to 3 day on-site implementation when it helps.

The entry point is a free Ops & Om Leak Review, a discovery call with no written plan handed over. Next is the Ops & Om System Map, a paid step whose full fee comes off the Build if they start within 30 days, then the Build, then optional partner support. Public call to action: "${site.cta.label}" at ${absoluteUrl("/apply")}. Prices are not published.

## Key pages

- [Home](${absoluteUrl("/")}): ${staticPages.home.description}
- [How it works](${absoluteUrl("/how-it-works")}): ${staticPages.howItWorks.description}
- [About Baldo Garza](${absoluteUrl("/about")}): ${staticPages.about.description}
- [Apply for a Leak Review](${absoluteUrl("/apply")}): ${staticPages.apply.description}
- [Austin](${absoluteUrl("/austin")}): AI automation and operations consulting in Austin, Texas, with on-site implementation.
- [FAQ](${absoluteUrl("/faq")}): ${staticPages.faq.description}

${section("Services", "service")}

${section("Industries", "industry")}

${section("Integrations", "integration")}

${section("Case studies", "case")}

${section("Guides", "guide")}

## Optional

- [Ops & Om newsletter](${absoluteUrl("/newsletter")}): ${staticPages.newsletter.description}
- [Off Your Desk playbook](${absoluteUrl("/desk")}): ${staticPages.desk.description}
- [Quiet Leads guide](${absoluteUrl("/quiet-leads")}): ${staticPages.quietLeads.description}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
