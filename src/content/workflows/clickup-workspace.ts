import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "ops-automation",
  tags: ["clickup", "workspace", "tasks", "statuses"],
  slug: "clickup-workspace",
  title: "ClickUp Workspace Workflow for Teams",
  description: "ClickUp workspace workflow for small teams: one status set, owners and due dates, templates for repeat work, then automations. Copy the prompt and apply.",
  h1: "ClickUp workspace workflow: fix the board before you automate it",
  eyebrow: "Workspace workflow",
  intro: "The team has ClickUp, and people still ask in Slack where things stand. This workflow fixes structure, owners and statuses first, then adds templates and automations.",
  name: "ClickUp workspace",
  summary: "Fix ClickUp structure, owners and statuses first, then add templates for repeat work and automations last.",
  keywords: {
    primary: "clickup workspace workflow",
    secondary: ["clickup best practices", "clickup setup", "clickup audit"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "ClickUp can do almost anything, so teams add a little of everything. A space per department, a status for every opinion, custom fields for a report someone wanted once. Six months later nobody trusts the board, and the real status lives in someone's head.",
  howItRuns: [
    {
      title: "Map the stages",
      text: "Write the stages a typical project goes through from sale to done.",
    },
    {
      title: "Set one status language",
      text: "Each status means the same thing on every list. Delete the rest.",
    },
    {
      title: "Require owner and due date",
      text: "Plus the two or three fields your reports truly need.",
    },
    {
      title: "Template the repeat work",
      text: "Client onboarding or a monthly report: one template each, with subtasks and owners already set.",
    },
    {
      title: "Automate last",
      text: "Once the structure holds, automate assignments and reminders. Train the team and write down how the workspace is set up.",
    },
  ],
  tools: [
    "ClickUp as the system of record",
    "Slack for the questions that should have been a task comment",
    "HubSpot when a sale needs to create the project",
    "n8n, Make or Zapier to connect HubSpot or other tools after the board is trusted",
  ],
  stack: [
    "ClickUp",
    "Slack",
    "HubSpot",
    "n8n",
    "Make",
    "Zapier",
  ],
  prompt: {
    label: "Plan your ClickUp structure",
    text: "I own a __________ business with __ people and I want to set up or clean up our ClickUp workspace. Below are the stages a typical project goes through from sale to done, the lists and statuses we use today, and the custom fields we have. For each stage, tell me: which list it belongs in, which status names to use, and which fields should be required at that stage. Then give me: a proposed space, folder and list structure, a status set for each list, the fields to delete, and the first automations to add. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
  },
  numberToCheck: {
    value: "80%",
    label: "of open tasks with an owner and a due date",
    text: "Open your main lists. What share of open tasks have both an owner and a due date? If it is under 80%, the board is not ready for more automations. Fix owners and dates first.",
  },
  proof: [
    {
      href: "/guides/clickup-best-practices",
      label: "ClickUp best practices guide",
      text: "The 10-minute audit and the fixes we make first are in the",
    },
    {
      href: "/integrations/clickup",
      label: "ClickUp consultant",
      text: "If you want the workspace cleaned up with you, that work is",
    },
    {
      href: "/guides/automate-client-onboarding",
      label: "how to automate client onboarding",
      text: "A project template in action is in",
    },
  ],
  faqs: [
    {
      q: "What should we fix first in a messy ClickUp workspace?",
      a: "Owners, due dates and a status set that means the same thing on every list. Automations on a messy board just move confusion faster.",
    },
    {
      q: "When should we add ClickUp automations?",
      a: "After the structure holds. Assignments and reminders come last, once people trust the board.",
    },
    {
      q: "Do we need a space per department?",
      a: "Usually no. Start from the stages of the work, not the org chart. Extra spaces are how the real status ends up in Slack.",
    },
    {
      q: "Who owns the workspace after cleanup?",
      a: "One person. Every automation should have an owner and a short note on why it exists.",
    },
  ],
  related: {
    services: ["business-process-automation", "fractional-operations"],
    cases: [
    "training-business-ecosystem",
  ],
    guides: [
    "clickup-best-practices",
    "automate-client-onboarding",
    "how-to-write-an-sop",
  ],
    integrations: [
    "clickup",
    "n8n",
    "hubspot",
  ],
    workflows: ["client-onboarding", "monday-briefing", "hr-people-portal"],
  },
};

export default workflow;
