import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "finance-admin",
  tags: ["hr", "hiring", "onboarding", "seasonal"],
  slug: "employee-onboarding",
  title: "Employee Onboarding Workflow for HR",
  description: "Employee onboarding workflow for a one-person HR team: one link, forms in one place, and a checklist that also covers seasonal hires. Apply today.",
  h1: "Employee onboarding workflow when HR is one person",
  eyebrow: "Hiring workflow",
  intro: "A new hire accepts, and the forms still live in email, a shared drive and someone's memory. This workflow sends one link, collects every form in one place and flags anything stuck before day one.",
  name: "Employee onboarding",
  summary: "Send one link after the offer, collect forms and signatures in one place, and flag anything stuck before day one.",
  keywords: {
    primary: "employee onboarding workflow",
    secondary: ["how to automate employee onboarding", "seasonal hiring onboarding", "new hire checklist"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "New-hire paperwork lands on whoever handles HR, often an admin or the owner. Seasonal hiring makes it worse: several people at once, the same forms, a few days to finish. Steps get skipped, and nobody notices until payroll or an audit.",
  howItRuns: [
    {
      title: "Start from the accepted offer",
      text: "One event sends the welcome and a single link. The admin gets a checklist with due dates.",
    },
    {
      title: "Collect forms in one place",
      text: "Official forms and a compliant e-signature process. Each submission is approved or sent back with a note.",
    },
    {
      title: "Handle returning seasonal workers",
      text: "Keep who you would hire again. When they say yes, redo only what has expired.",
    },
    {
      title: "Set close-out on day one",
      text: "For seasonal roles, create the last-day tasks when they start: equipment, accounts, final pay, and whether they would come back.",
    },
  ],
  tools: [
    "The HR portal or forms tool in your own account",
    "DocuSign or another compliant e-signature process for handbook and tax forms",
    "Gusto or your payroll tool",
    "Google Workspace or Microsoft 365 for accounts",
    "n8n when the accepted offer needs to start the checklist",
  ],
  stack: [
    "DocuSign",
    "Gusto",
    "Google",
    "Microsoft",
    "n8n",
  ],
  prompt: {
    label: "Plan your onboarding system",
    text: "I own a __________ business with __ employees in __________ (state) and I want to automate employee onboarding. Below is every step we take today from offer accepted to day 30, with who does it. For each step, tell me: whether it's a form, a signature, an account setup or a check-in, whether it's the same for every hire, and whether it involves a compliance rule I should confirm with an advisor. Then give me: a checklist in order, the steps to automate first, and a list of questions for my HR or legal advisor. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
  },
  numberToCheck: {
    value: "Day one",
    label: "whether the last new hire's forms were done before they started",
    text: "Look at the last person you hired. Were the required forms in before day one, or did someone chase them during the first week? For seasonal hiring, multiply the hours by how many people you bring on each year.",
  },
  proof: [
    {
      href: "/guides/automate-employee-onboarding",
      label: "how to automate employee onboarding",
      text: "The full order of operations, including the self-score, is in",
    },
    {
      href: "/guides/seasonal-hiring-onboarding",
      label: "seasonal hiring and onboarding guide",
      text: "The same pattern, squeezed into a shorter window, is in the",
    },
    {
      href: "/work/construction-hr-portal",
      label: "HR portal case study",
      text: "Onboarding forms shipped in the same portal as PTO and timesheets. See the",
    },
  ],
  faqs: [
    {
      q: "What is an employee onboarding workflow?",
      a: "It is the path from accepted offer to day 30. Forms, signatures, accounts and check-ins run from one trigger. A person still does the first-day welcome and any compliance judgment.",
    },
    {
      q: "Can seasonal hiring use the same workflow?",
      a: "Yes. Seasonal workers need almost everything a permanent hire needs, with less time. Build the checklist before the season, and keep a list of who is coming back.",
    },
    {
      q: "Should AI decide compliance questions?",
      a: "No. AI can organize your list and spot gaps. I-9 rules, e-signature rules and state pay rules go to your HR or legal advisor.",
    },
    {
      q: "Where should ID images live?",
      a: "They should not sit in email or shared drives. Check identity documents during onboarding, and do not keep the images in the portal.",
    },
  ],
  related: {
    services: ["hr-onboarding-automation", "business-process-automation"],
    cases: [
    "construction-hr-portal",
  ],
    guides: [
    "automate-employee-onboarding",
    "seasonal-hiring-onboarding",
    "how-to-write-an-sop",
  ],
    integrations: ["n8n"],
    industries: ["construction-contractors", "home-services"],
    workflows: ["hr-people-portal", "client-onboarding", "map-what-waits"],
  },
};

export default workflow;
