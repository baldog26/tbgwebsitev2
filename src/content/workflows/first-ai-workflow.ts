import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "ops-automation",
  tags: ["ai", "scoring", "automation", "start"],
  slug: "first-ai-workflow",
  title: "Pick Your First AI Workflow This Week",
  description: "Pick your first AI workflow: score weekly tasks by volume, sameness, cost of a mistake and who can review. Copy the prompt and apply for a Leak Review.",
  h1: "Pick your first AI workflow from work your team already repeats",
  eyebrow: "AI starter workflow",
  intro: "Start with one workflow that happens often and has a person checking the output. Score the tasks your team already repeats, then build the top pick beside the old way for a week.",
  name: "First AI workflow",
  summary: "Score the tasks your team repeats, pick one with a person reviewing, and run it beside the old way for a week.",
  keywords: {
    primary: "first ai workflow",
    secondary: ["ai automation for small business", "where to start with ai", "ai workflow automation"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "Owners try AI on a messy process, get a messy draft and decide AI is not ready. The miss is usually the process. If nobody can write down the steps, AI will invent its own. Judgment calls, uncleared client data and undocumented work should wait.",
  howItRuns: [
    {
      title: "List the weekly repeats",
      text: "Drafting, summarizing, repurposing, inbox triage, weekly reports. Note how often and how long.",
    },
    {
      title: "Score each task",
      text: "Volume, how similar it is each time, the cost of a mistake, and who could review the output.",
    },
    {
      title: "Write the process down",
      text: "Trigger, steps, decisions and what a good result looks like. Add a few real examples with names removed.",
    },
    {
      title: "Run it beside the old way",
      text: "AI drafts. A person compares. Measure one number. Loosen review only after the drafts need few edits.",
    },
  ],
  tools: [
    "Claude or ChatGPT for drafts and scoring",
    "The system of record the task already lives in",
    "Google Sheets for the weekly task list",
    "n8n, Make or Zapier once the steps are stable",
  ],
  stack: [
    "Claude",
    "ChatGPT",
    "Google Sheets",
    "n8n",
    "Make",
    "Zapier",
  ],
  prompt: {
    label: "Find your first AI workflow",
    text: "I own a __________ business with __ people and I want to find my first AI workflow. Below is a list of tasks my team does every week, with roughly how often and how long each takes. For each task, tell me: the volume, how similar it is each time, the cost of a mistake, and who could review the output. Then give me: a score from 0 to 8 for each task using those four factors, and the top two to start with and why. If anything in my list is unclear, ask me before you answer.\n\n[paste here, with no client or patient names]",
  },
  numberToCheck: {
    value: "Hours",
    label: "spent last week on the task you scored highest",
    text: "Pick the top task from the score. Count the hours it took last week, including the person who reviewed it. If it is more than two hours and the steps rarely change, it is a fair first build. Check the same hours again after two weeks of running the new way.",
  },
  proof: [
    {
      href: "/guides/ai-automation-small-business",
      label: "AI automation for small business",
      text: "Where AI earns its place, and where it does not yet, is in",
    },
    {
      href: "/services/ai-automation",
      label: "AI automation services",
      text: "If you want the first workflow built in your tools, that work is",
    },
    {
      href: "/work/health-creator-content-engine",
      label: "content engine case study",
      text: "I hold an ownership stake in this business. A content workflow with a person still approving is in the",
    },
  ],
  faqs: [
    {
      q: "Where should a small business start with AI?",
      a: "One workflow that happens often, looks similar each time, and has a person checking the output. Drafting first replies, summarizing calls and weekly reports are common first picks.",
    },
    {
      q: "What should wait?",
      a: "Undocumented processes, pricing, upset clients, and client or patient data you have not cleared. AI can prepare notes. A person decides.",
    },
    {
      q: "What is the difference between an automation and an AI agent?",
      a: "An automation follows fixed steps. An agent drafts or decides inside those steps. Most small businesses need the automation first, with AI inside it.",
    },
    {
      q: "How do we roll it out without breaking the week?",
      a: "Run it beside the old way. Name who reviews. Measure one number. Keep full review on anything with legal or client risk.",
    },
  ],
  related: {
    services: ["ai-automation", "ai-agents", "business-process-automation"],
    cases: [
    "health-creator-content-engine",
    "supplement-email-program",
  ],
    guides: [
    "ai-automation-small-business",
    "founder-dependent-business",
    "lead-follow-up-automation",
  ],
    integrations: [
    "n8n",
    "zapier",
  ],
    workflows: ["map-what-waits", "lead-follow-up", "content-system"],
  },
};

export default workflow;
