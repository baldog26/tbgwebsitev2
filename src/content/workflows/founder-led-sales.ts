import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "sales-outbound",
  tags: ["sales", "founder", "proposals", "pipeline"],
  slug: "founder-led-sales",
  title: "Founder-Led Sales Workflow: Step Back",
  description: "Founder-led sales workflow: keep the calls that need you, put first replies and proposal follow-up on a system, and get a Monday pipeline brief. Apply today.",
  h1: "Founder-led sales workflow: keep the calls, hand off the rest",
  eyebrow: "Founder sales workflow",
  intro: "Every new lead waits for you. You reply between jobs and write proposals at night. This workflow keeps the sales moments that need you and puts replies, templates and follow-up on a system.",
  name: "Founder-led sales",
  summary: "Keep the sales moments that need you. Put first replies, proposal templates and follow-up on a system, with a Monday pipeline brief.",
  keywords: {
    primary: "founder-led sales workflow",
    secondary: ["founder led sales process", "how to get out of sales as a founder", "sales process for small business"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "Founder-led sales works early because you know the work and can quote it on the spot. It breaks when the leads outnumber your free hours. Replies slip to the evening. Proposals get written at 11 p.m. Follow-up happens if you remember.",
  howItRuns: [
    {
      title: "List the last three deals",
      text: "Every step from inquiry to signed deal, with who did it and how long it took.",
    },
    {
      title: "Mark what still needs you",
      text: "Usually the first call on large deals and anything off your normal pricing.",
    },
    {
      title: "Reply in minutes",
      text: "A first reply goes out in your voice with a booking link. You approve the wording once.",
    },
    {
      title: "Template the proposal",
      text: "Scope and terms come from a template filled with call notes. You review and send.",
    },
    {
      title: "Schedule follow-up",
      text: "If a proposal sits, follow-up goes out on a set cadence and stops when they reply.",
    },
    {
      title: "Write the handoff rule",
      text: "Which deals still come to you, by size or type. Everything else goes to whoever owns sales.",
    },
  ],
  tools: [
    "HubSpot or the CRM that holds the pipeline",
    "Gmail for replies and proposal send",
    "PandaDoc or the proposal template you already send from",
    "Calendly for the calls you still take",
    "Claude or ChatGPT to draft replies and proposals, with you reviewing",
  ],
  stack: [
    "HubSpot",
    "Gmail",
    "PandaDoc",
    "Calendly",
    "Claude",
    "ChatGPT",
  ],
  prompt: {
    label: "Find what to hand off",
    text: "I own a __________ business and I want to take founder-led sales off my plate. Below is every step from first inquiry to signed deal for my last three deals, with who did each step and how long it took. For each step, tell me: whether it follows the same pattern every deal, whether it needs my judgment, and what it would take to hand it to a person or a system. Then give me: the steps to hand off first, a draft rule for which deals still come to me, and the questions I should answer before I finalize that rule. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
  },
  numberToCheck: {
    value: "5 leads",
    label: "how long your last five leads waited for a first reply",
    text: "Look at the timestamps on your last five leads. If they waited more than a day, deals are cooling before you ever talk to them. That wait is the first thing this workflow takes off your plate.",
  },
  proof: [
    {
      href: "/guides/founder-led-sales",
      label: "founder-led sales guide",
      text: "The full step-by-step, including the self-check, is in the",
    },
    {
      href: "/guides/lead-follow-up-automation",
      label: "lead follow-up automation guide",
      text: "Reply and follow-up in more depth are in the",
    },
    {
      href: "/services/crm-lead-follow-up-automation",
      label: "CRM and lead follow-up automation",
      text: "If you want this built, that work is",
    },
  ],
  faqs: [
    {
      q: "What in sales still needs the founder?",
      a: "The calls where your judgment is the product, and anything off your normal pricing. First replies, CRM updates, proposal drafts and scheduled follow-up usually do not.",
    },
    {
      q: "Will handing off sales lose deals?",
      a: "Deals are more often lost to slow replies than to a founder stepping back from admin. Keep the calls that need you. Put the waiting on a system.",
    },
    {
      q: "What is a Monday pipeline brief?",
      a: "One page: new leads, proposals out, deals that stalled and who owns each one. It replaces the founder reconstructing the pipeline from memory.",
    },
    {
      q: "When should a deal still come to me?",
      a: "Write the rule down, by size or type. If the rule lives in your head, every deal still comes to you.",
    },
  ],
  related: {
    services: ["crm-lead-follow-up-automation", "ai-agents", "fractional-operations"],
    cases: [
    "supplement-email-program",
  ],
    guides: [
    "founder-led-sales",
    "lead-follow-up-automation",
    "founder-dependent-business",
  ],
    integrations: [
    "hubspot",
  ],
    workflows: ["lead-follow-up", "monday-briefing", "meeting-prep-brief"],
  },
};

export default workflow;
