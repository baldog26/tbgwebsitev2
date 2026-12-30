# thebaldogarza.com

The TBG website: Next.js (App Router), TypeScript, Tailwind v4. Built to rank for AI automation, business process automation and fractional operations searches, and to turn each search intent into a Leak Review application.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in the Supabase, Beehiiv and Turnstile values
npm run dev                  # http://localhost:3000
npm test                     # content, SEO and voice-rule checks
npm run build
```

## How it's organized

| Folder | What lives there |
|---|---|
| `src/design-system/tokens.css` | Color, type, spacing and radius tokens. Sections switch theme with `data-tone` (dark, dark-alt, light, tint, accent). |
| `src/design-system/primitives` | Container, Section, Heading, Text, Eyebrow, ButtonLink, Badge, Grid. |
| `src/design-system/components` | Header, Footer, Breadcrumbs, CTA cards, FAQ, cards, content blocks, logos, forms, the apply flow. |
| `src/templates` | `EntryTemplate` (services, industries, integrations, case studies, guides, Austin) and `HubTemplate`. |
| `src/content` | All page copy as typed data. One entry per page; `types.ts` is the schema. |
| `src/lib/seo` | Metadata builder, JSON-LD, the route list that drives the sitemap, llms.txt and OG images. |
| `src/app` | Routes. `(site)` has the full header and footer; `(landing)` is for Desk and Links. |
| `docs/content-brief.md` | Facts, proof, voice rules and the keyword map. Read before writing copy. |

### Adding a page

1. Add an entry to the right file in `src/content` (for example a new service in `services.ts`).
2. Fill every SEO field: `title` (46 characters max, no brand suffix), `description` (120 to 158), a unique `h1`, `keywords`, `related` slugs and 4 to 6 FAQs.
3. Run `npm test`. It fails on duplicate titles, bad lengths, broken internal links, kill-list words, em dashes or prices.

The route, canonical, breadcrumbs, schema, OG image, sitemap entry, llms.txt line and hub card all come from that one entry.

### Adding a workflow

Add one file under `src/content/workflows/`, then import it in `src/content/workflows/index.ts`. The format is documented in `src/content/workflows/README.md`. Set `source` to `tbg` or `curated`. Curated entries need a `sourceCredit` link. The mapper in `workflowEntry.ts` builds the `/workflows/[slug]` page. The hub card, sitemap, llms.txt line and tests pick it up from the registry. Keep `title` at 44 characters or fewer so the full title with the brand suffix stays within 62.

## Design system and Figma

- Tokens live in `src/design-system/tokens.css`. `npm run tokens` writes `design/tokens.json` for Figma (Tokens Studio).
- `/design-system` shows every token and component in every tone (noindex). Import it with html.to.design.
- `/desk`, `/desk/thanks` and `/links` are verbatim ports of the original landing pages, with no site header or footer. Keep them as is.
- Steps: `design/README.md`.

## SEO built in

- Unique title, description, canonical, Open Graph and Twitter tags per page (`src/lib/seo/metadata.ts`).
- A generated 1200×630 share image per page at `/og/<path>`.
- JSON-LD: ProfessionalService, Person and WebSite sitewide; Service, Article, FAQPage, BreadcrumbList, CollectionPage and ItemList per template.
- `sitemap.xml`, `robots.txt` (AI crawlers allowed) and `llms.txt`, all generated from the content registry.
- 301s for every retired URL (`next.config.ts`), including `/leak-check`, `/leak-review`, `/map`, `/audit` → `/apply`.
- Every CTA carries a `?src=` tag naming the page and position, so applications can be attributed.

## Integrations kept from the Lovable site

- **Leak Review application:** the same `apply-submit` Supabase Edge Function, Turnstile bot check and Calendly booking.
- **Desk, Quiet Leads and newsletter opt-ins:** `/api/optin`, the same Beehiiv publication, custom fields and Desk automation.
- **Newsletter archive:** the `beehiiv-archive` edge function, cached for a day.
- **Analytics:** Microsoft Clarity. GA4 turns on when `NEXT_PUBLIC_GA_ID` is set.

## Deploying (Vercel)

1. Import the repo in Vercel and set the env vars from `.env.example`.
2. Check the preview: submit one test application and one Desk opt-in.
3. Add `thebaldogarza.com` to the Vercel project and point DNS away from Lovable.
4. In Search Console, submit `https://thebaldogarza.com/sitemap.xml` and request indexing for the home page and hubs.
