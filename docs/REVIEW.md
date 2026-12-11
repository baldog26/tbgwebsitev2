# DRAFT copy and decisions for Baldo to review before cutover

All new page copy is a **DRAFT**. It was written from the live site, the tbg-brain facts and the content brief, following tbg-voice and the humanizer rules. No client, number or testimonial was invented. Every figure comes from the live /work page or the brain.

## Pages with new copy (please read)

- [ ] Services (6): `/services/ai-automation`, `/services/business-process-automation`, `/services/fractional-operations`, `/services/ai-agents`, `/services/crm-lead-follow-up-automation`, `/services/hr-onboarding-automation`
- [ ] Industries (5): health and wellness, construction, home services, marketing agencies, training and education
- [ ] Integrations (4): n8n, Zapier, ClickUp, HubSpot
- [ ] Case studies (5): each case from /work now has its own URL, expanded from the live copy
- [ ] Guides (5): the existing founder guide moved to `/guides/founder-dependent-business` (301 from the old URL), plus 4 new guides
- [ ] `/austin` (new): Austin base, in-person Leak Reviews, 2 to 3 day on-site implementation
- [ ] `/how-it-works` (new), `/faq` (new), and hubs for services, industries, integrations, work and guides

## Facts to confirm

1. **Austin and on-site implementation** (your answer on Dec 10): the site says you're based in Austin, work mostly remotely across the US, and travel for 2 to 3 days on site. Is a public "Austin, TX" (no street address) OK?
2. **Spanish:** the FAQ and Austin page say Spanish-speaking owners and teams are welcome, since you speak Spanish fluently. Do you want to offer Spanish training?
3. **"About 14 AI agents run TBG's back office"** comes from Ops & Om #27 ("about 14 Grok bots"). Still accurate?
4. **Leak Review length:** the live homepage says "free 60-minute" call. The new copy says "about an hour on Zoom or in person in Austin."
5. **Tools:** Pipedrive is named on the CRM page (its logo is in the Lovable asset library). The industry pages leave out Jane App, Buildertrend, Housecall Pro, Kajabi and Teachable because they weren't in the approved tool list. Add any you actually build in.
6. **HubSpot and home services/agencies** have no dedicated case study. Those pages say so and point to the closest proof.
7. **Privacy page:** updated for the move to Vercel, and the "Lovable site analytics" line was removed. Please re-read it before cutover.

## Wording changes from the live site

- The homepage "Book your free Map Call" (Calendly) button became "Apply for a Leak Review" (wording rule from Nov 9).
- The Quiet Leads guide now ends with a Leak Review card. The live version hid the Leak Review there; remove it if that was deliberate.
- The Desk sign-up modal is now an on-page form, with the same Beehiiv fields and automation.

## Before DNS cutover

- [ ] Set the Vercel env vars: Supabase URL and anon key, plus `BEEHIIV_API_KEY` and `TURNSTILE_SECRET_KEY` copied from the Lovable project secrets.
- [ ] Add the Vercel preview hostname to the Turnstile widget's allowed hostnames (Cloudflare dashboard). The bot check only passes on listed hostnames, so applications on preview URLs fail without it.
- [ ] Submit one test application and one Desk opt-in on the preview.
- [ ] Decide on GA4: there is no GA4 tag on the live site today. Set `NEXT_PUBLIC_GA_ID` to add one.
- [ ] After cutover: submit the sitemap in Search Console and request indexing for `/`, `/services` and each service page.
