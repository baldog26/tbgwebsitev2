import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "ops-automation",
  tags: ["reporting", "briefing", "kpi", "monday"],
  slug: "monday-briefing",
  title: "Monday Briefing Workflow for Owners",
  description: "Monday briefing workflow for owners: pull last week's numbers from your tools, flag what needs a person and send one page before the team starts. Apply today.",
  h1: "Monday briefing workflow: the weekly report, ready before your team is",
  eyebrow: "Reporting workflow",
  intro: "Someone rebuilds the weekly report from four tools, and it arrives late. This workflow pulls the numbers, writes a short briefing and flags the items a person needs to act on.",
  name: "Monday briefing",
  summary: "Pull last week's numbers from your tools and send one briefing with the items that need a person, before the team starts.",
  keywords: {
    primary: "monday briefing workflow",
    secondary: ["weekly operations report", "kpi dashboard for small business", "weekly scorecard"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "If you build the Monday numbers by hand, you are the report. Leads sit in the CRM, projects sit in another tool, invoices sit in a third. The briefing is late, and the meeting spends its time assembling facts instead of deciding.",
  howItRuns: [
    {
      title: "Pull the numbers",
      text: "On a set morning, the workflow reads the CRM, the project tool and invoices. Nobody exports a spreadsheet.",
    },
    {
      title: "Write the briefing",
      text: "AI turns the numbers into a short plain-English summary: new leads, calls booked, projects on track, invoices overdue.",
    },
    {
      title: "Flag what needs a person",
      text: "Missing kickoffs, overdue invoices and stalled deals go to the owner of that work, with the record attached.",
    },
    {
      title: "Deliver it",
      text: "The briefing lands by email or Slack before the team starts, with actions assigned.",
    },
  ],
  tools: [
    "HubSpot or the CRM you already use",
    "ClickUp, Asana or monday.com for project status",
    "QuickBooks or your invoicing tool",
    "Slack or Gmail for delivery",
    "Google Sheets if a number still lives in a spreadsheet",
    "Claude to draft the plain-English summary, with a person reviewing",
    "n8n for the weekly pull",
  ],
  stack: [
    "HubSpot",
    "ClickUp",
    "Asana",
    "monday.com",
    "QuickBooks",
    "Slack",
    "Gmail",
    "Google Sheets",
    "Claude",
    "n8n",
  ],
  prompt: {
    label: "Draft your Monday briefing",
    text: "I own a __________ business with __ people and I want a Monday briefing my team can read instead of build. Below are last week's numbers from my CRM, project tool and invoices, with no client names. For each number, tell me: whether it moved from the week before, whether it needs a person to act, and who should own that action. Then give me: a one-page briefing in plain English, a list of items to act on, and the three numbers I should keep checking every Monday. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
  },
  steps: [
    {
      title: "List the tools you open every Monday",
      text: "Write down each tool and the number you copy from it. That list is the briefing.",
    },
    {
      title: "Pick three numbers",
      text: "Start with leads in, work on track and money overdue. Add more only after those three arrive on time.",
    },
    {
      title: "Run last week through the prompt",
      text: "Paste the numbers with no client names. Edit the draft until it sounds like you.",
    },
    {
      title: "Send it at the same hour",
      text: "A briefing that arrives at a random time still depends on you. Pick the hour and keep it.",
    },
  ],
  numberToCheck: {
    value: "Monday AM",
    label: "whether last week's briefing was ready before the team started",
    text: "Ask one question: was last Monday's picture of the business ready before anyone asked for it? If you or a manager still assemble it after the day starts, the report still waits on a person.",
  },
  proof: [
    {
      href: "/services/ai-agents",
      label: "AI agents for small business",
      text: "The Monday briefing on the homepage is one of the five core systems. The agent side of that work is described under",
    },
    {
      href: "/guides/ai-automation-small-business",
      label: "AI automation for small business",
      text: "Weekly reports are one of the places AI earns its place. The starter guide is",
    },
    {
      href: "/work/solo-newsletter-rhythm",
      label: "solo newsletter case study",
      text: "A fixed weekly rhythm is the same idea as a Tuesday newsletter that ships even when input is late. See the",
    },
  ],
  faqs: [
    {
      q: "What belongs in a Monday briefing?",
      a: "The few numbers that tell you where the business stands, plus the items that need a person. New leads, work on track and overdue invoices are a solid start. The rest can wait until those three arrive on time.",
    },
    {
      q: "Do I need a dashboard tool for this?",
      a: "No. Start by pulling the numbers you already have into one page. A dashboard helps later. A late spreadsheet is the leak.",
    },
    {
      q: "Who should own the briefing?",
      a: "One person reviews it before it goes out, at least at first. If that person is out, it routes to a backup instead of sending unchecked.",
    },
    {
      q: "Can AI write the briefing on its own?",
      a: "AI can draft the summary from the numbers. A person should still check anything that assigns blame, talks about money or names a client.",
    },
  ],
  related: {
    services: ["ai-agents", "fractional-operations", "ai-automation"],
    cases: [
    "solo-newsletter-rhythm",
  ],
    guides: [
    "ai-automation-small-business",
    "founder-dependent-business",
    "fractional-coo-vs-operations-manager",
  ],
    integrations: [
    "n8n",
    "clickup",
    "hubspot",
  ],
    workflows: ["map-what-waits", "invoice-reminders", "weekly-ads-report"],
  },
};

export default workflow;
