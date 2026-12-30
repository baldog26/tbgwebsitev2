# Workflow Library entries

One file per workflow. Adding a page is a data change, not a new layout.

## Add a workflow

1. Copy an existing file in this folder, for example `lead-follow-up.ts`.
2. Name the new file after the slug: `src/content/workflows/your-slug.ts`.
3. Fill every field. Keep `title` at 44 characters or fewer. Keep `description` between 120 and 158 characters.
4. Import the file in `index.ts` and add it to the `workflows` array.
5. Run `npm test`.

The mapper builds `/workflows/your-slug`, the hub card, SEO, sitemap and `llms.txt` line.

## Required fields

- `slug`, `source` (`tbg` or `curated`), `category`, `tags`
- SEO: `title`, `description`, `h1`, `eyebrow`, `intro`, `name`, `summary`, `keywords`
- Body: `problem`, `howItRuns`, `tools`, `stack`, a `prompt` or `steps`, `numberToCheck`
- `stack` uses names from `src/design-system/components/visuals/tools.ts`. Every tool named in the copy must be in `stack`.
- `faqs` (4 to 6), `related` (at least 2 services). Add cases and guides only when a real page on this site matches. The detail page shows up to 3 per section and hides a section with no matches.
- `updated` as `YYYY-MM-DD`

### Source

- `tbg`: a workflow TBG has built or documented on this site. Needs at least one internal `proof` link. The hub and detail page show a **Built by TBG** badge.
- `curated`: an outside business workflow. Needs `sourceCredit: { name, url }` with a public https link. Do not invent results.

### Categories

Use one of: `email-lifecycle`, `ads`, `ops-automation`, `content-social`, `sales-outbound`, `podcast-video`, `finance-admin`.

`tags` are search terms. Use short lowercase words.

## Copy rules

Follow `docs/content-brief.md`. No em dashes, no kill-list words, no prices, no invented clients or metrics. Use only proof numbers already published on this site.
