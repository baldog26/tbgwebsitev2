import type { EntryInput, Section, Workflow } from "./types";

/** Fixed section ids so every workflow page has the same shape for readers, tests and weekly adds. */
export const WORKFLOW_SECTION_IDS = ["problem", "how-it-runs", "tools", "run-this-week", "one-number", "proof"] as const;

/** Turn one structured workflow record into a template Entry. */
export function workflowToEntry(w: Workflow): EntryInput {
  const runBlocks: Section["blocks"] = [];
  if (w.prompt) {
    runBlocks.push({
      type: "p",
      text: "Paste this into Claude or ChatGPT. Use initials or roles instead of client, employee or patient names.",
    });
    runBlocks.push({ type: "prompt", label: w.prompt.label, text: w.prompt.text });
  }
  if (w.steps) {
    if (w.prompt) runBlocks.push({ type: "h3", text: "Then run these steps" });
    runBlocks.push({ type: "steps", items: w.steps });
  }

  const problemBlocks: Section["blocks"] = [{ type: "p", text: w.problem }];
  if (w.problemPoints?.length) problemBlocks.push({ type: "leads", items: w.problemPoints });

  return {
    kind: "workflow",
    slug: w.slug,
    title: w.title,
    description: w.description,
    h1: w.h1,
    eyebrow: w.eyebrow,
    intro: w.intro,
    name: w.name,
    summary: w.summary,
    keywords: w.keywords,
    intent: "informational",
    updated: w.updated,
    published: w.published ?? w.updated,
    stats: [{ value: w.numberToCheck.value, label: w.numberToCheck.label }],
    sections: [
      { id: "problem", heading: "What problem does this workflow solve?", blocks: problemBlocks },
      { id: "how-it-runs", heading: "How the workflow runs", blocks: [{ type: "steps", items: w.howItRuns }] },
      {
        id: "tools",
        heading: "Tools this workflow uses",
        blocks: [
          { type: "p", text: "Use the tools your team already has. The names below are the ones this workflow usually sits in." },
          { type: "list", items: w.tools },
        ],
      },
      {
        id: "run-this-week",
        heading: w.prompt ? "Copy this prompt and run it this week" : "Steps you can run this week",
        blocks: runBlocks,
      },
      {
        id: "one-number",
        heading: "One number to check",
        blocks: [
          { type: "callout", title: w.numberToCheck.value, text: w.numberToCheck.text },
          { type: "stats", items: [{ value: w.numberToCheck.value, label: w.numberToCheck.label }] },
        ],
      },
      {
        id: "proof",
        heading: w.source === "curated" ? "Source and related pages" : "Where this shows up on the site",
        blocks: [
          ...(w.sourceCredit
            ? [{ type: "p" as const, text: `Curated from [${w.sourceCredit.name}](${w.sourceCredit.url}). This is not a TBG client build.` }]
            : []),
          ...w.proof.map((p) => ({ type: "p" as const, text: `${p.text} [${p.label}](${p.href}).` })),
        ],
      },
    ],
    faqs: w.faqs,
    related: w.related,
    source: w.source,
    category: w.category,
    tags: w.tags,
    sourceCredit: w.sourceCredit,
    stack: w.stack,
    cta: w.cta ?? {
      heading: "Want this workflow built in your tools?",
      text: "Apply for a free Leak Review. We walk through how work moves through your team, where it stalls, and what to build first.",
    },
  };
}
