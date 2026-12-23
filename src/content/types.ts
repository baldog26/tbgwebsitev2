import { z } from "zod";

/** Content blocks render inside sections. Keep this list small: each block is a design-system component. */
export const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("p"), text: z.string().min(1) }),
  z.object({ type: z.literal("h3"), text: z.string().min(1) }),
  z.object({ type: z.literal("list"), items: z.array(z.string()).min(1), ordered: z.boolean().optional() }),
  z.object({ type: z.literal("leads"), items: z.array(z.object({ lead: z.string(), text: z.string() })).min(1) }),
  z.object({ type: z.literal("steps"), items: z.array(z.object({ title: z.string(), text: z.string() })).min(2) }),
  z.object({ type: z.literal("stats"), items: z.array(z.object({ value: z.string(), label: z.string() })).min(1) }),
  z.object({ type: z.literal("callout"), title: z.string().optional(), text: z.string() }),
  z.object({ type: z.literal("prompt"), label: z.string().optional(), text: z.string() }),
  z.object({ type: z.literal("table"), head: z.array(z.string()), rows: z.array(z.array(z.string())) }),
  z.object({ type: z.literal("cta"), variant: z.enum(["leak-review", "newsletter", "desk"]), src: z.string() }),
]);
export type Block = z.infer<typeof blockSchema>;

export const sectionSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  heading: z.string().min(1),
  blocks: z.array(blockSchema).min(1),
});
export type Section = z.infer<typeof sectionSchema>;

export const faqSchema = z.object({ q: z.string().min(5), a: z.string().min(20) });
export type Faq = z.infer<typeof faqSchema>;

export const KINDS = ["service", "industry", "integration", "case", "guide", "workflow", "location"] as const;
export type Kind = (typeof KINDS)[number];

export const relatedSchema = z.object({
  services: z.array(z.string()).default([]),
  industries: z.array(z.string()).default([]),
  integrations: z.array(z.string()).default([]),
  cases: z.array(z.string()).default([]),
  guides: z.array(z.string()).default([]),
  workflows: z.array(z.string()).default([]),
});
export type Related = z.infer<typeof relatedSchema>;

/**
 * One entry = one indexable page rendered by a template.
 * SEO fields are required so no page can ship without a unique title, description and H1.
 */
export const entrySchema = z.object({
  kind: z.enum(KINDS),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  /** <title>, without the brand suffix. Max 60 with suffix is checked in tests. */
  title: z.string().min(10),
  description: z.string().min(70).max(160),
  h1: z.string().min(10),
  eyebrow: z.string(),
  intro: z.string().min(40),
  /** Short label used in cards, nav and breadcrumbs. */
  name: z.string().min(2),
  summary: z.string().min(20),
  keywords: z.object({ primary: z.string(), secondary: z.array(z.string()).default([]) }),
  intent: z.enum(["commercial", "informational", "transactional", "local"]),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  published: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  /** Hero proof points under the intro. */
  stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  sections: z.array(sectionSchema).min(2),
  faqs: z.array(faqSchema).default([]),
  related: relatedSchema.default({ services: [], industries: [], integrations: [], cases: [], guides: [], workflows: [] }),
  /** Case studies: the client label and any disclosure. */
  client: z.string().optional(),
  disclosure: z.string().optional(),
  /** Tool logo for integration pages, path under /public. */
  logo: z.string().optional(),
  /** Optional overrides for the closing CTA card. */
  cta: z.object({ heading: z.string(), text: z.string() }).optional(),
});
export type Entry = z.infer<typeof entrySchema>;
export type EntryInput = z.input<typeof entrySchema>;

const dated = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const stepItem = z.object({ title: z.string().min(1), text: z.string().min(1) });

/**
 * One workflow = one library page. Weekly automation appends a record here.
 * The mapper turns it into an Entry so the hub card, detail page, SEO, sitemap
 * and llms.txt line all come from that one object.
 */
export const workflowSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  /** Meta title without the brand suffix. Keep at 44 characters so the full title stays within 62. */
  title: z.string().min(10).max(44),
  description: z.string().min(120).max(158),
  h1: z.string().min(10),
  eyebrow: z.string().min(2),
  intro: z.string().min(40),
  name: z.string().min(2),
  summary: z.string().min(20),
  keywords: z.object({ primary: z.string(), secondary: z.array(z.string()).default([]) }),
  updated: dated,
  published: dated.optional(),
  problem: z.string().min(40),
  problemPoints: z.array(z.object({ lead: z.string(), text: z.string() })).optional(),
  howItRuns: z.array(stepItem).min(2),
  tools: z.array(z.string().min(2)).min(1),
  prompt: z.object({ label: z.string().min(1), text: z.string().min(40) }).optional(),
  steps: z.array(stepItem).min(2).optional(),
  numberToCheck: z.object({
    value: z.string().min(1),
    label: z.string().min(1),
    text: z.string().min(20),
  }),
  proof: z.array(z.object({
    href: z.string().regex(/^\//),
    label: z.string().min(2),
    text: z.string().min(20),
  })).min(1),
  faqs: z.array(faqSchema).min(4).max(6),
  related: relatedSchema.default({ services: [], industries: [], integrations: [], cases: [], guides: [], workflows: [] }),
  cta: z.object({ heading: z.string(), text: z.string() }).optional(),
}).refine((w) => Boolean(w.prompt || w.steps), { message: "Each workflow needs a copyable prompt or actionable steps" });
export type Workflow = z.infer<typeof workflowSchema>;
export type WorkflowInput = z.input<typeof workflowSchema>;
