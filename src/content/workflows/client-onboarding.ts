import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "ops-automation",
  tags: ["onboarding", "clients", "kickoff", "handoff"],
  slug: "client-onboarding",
  title: "Client Onboarding Workflow After Sign",
  description: "Client onboarding workflow from signed contract to kickoff. Same welcome, intake and project setup every time. Copy the prompt and apply for a Leak Review.",
  h1: "Client onboarding workflow so new clients never wait on you",
  eyebrow: "Delivery workflow",
  intro: "A client signs on Tuesday. By Friday they have a receipt and nothing else, because the welcome was waiting on you. This workflow starts from one trigger and runs the first 30 days from one checklist.",
  name: "Client onboarding",
  summary: "Start onboarding from one trigger so every new client gets the same welcome, intake, project setup and kickoff.",
  keywords: {
    primary: "client onboarding workflow",
    secondary: ["how to automate client onboarding", "client onboarding checklist", "customer onboarding automation"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "Every client starts differently when onboarding lives in one person's head. The welcome waits. Intake sits in email. The delivery team asks what was sold. Kickoff slips because nobody owned the calendar.",
  problemPoints: [
    {
      lead: "The welcome waits.",
      text: "Payment lands, and the first real message still depends on the founder remembering.",
    },
    {
      lead: "Intake is scattered.",
      text: "Answers arrive in email, a form and a call, and someone retypes them into the project tool.",
    },
    {
      lead: "Handoffs drop details.",
      text: "Sales promised something delivery never saw, and the client has to repeat it.",
    },
  ],
  howItRuns: [
    {
      title: "Pick one trigger",
      text: "A signed proposal or a paid invoice starts everything. Nobody decides when onboarding begins.",
    },
    {
      title: "Send the welcome and intake",
      text: "The client gets the welcome in your voice and one intake form. Required fields are checked before anyone is pinged.",
    },
    {
      title: "Create the project",
      text: "A template builds the tasks and owners. Missing items, like logo files, go to the account lead as the only exception.",
    },
    {
      title: "Book kickoff and check in",
      text: "Kickoff goes on the calendar. Day 7 and day 30 check-ins are scheduled so the start does not fade.",
    },
  ],
  tools: [
    "HubSpot, Stripe or QuickBooks as the signed or paid trigger",
    "ClickUp, Asana or monday.com for the project template",
    "Google Workspace or Microsoft 365 for the welcome and files",
    "Gmail for the welcome email",
    "Calendly for kickoff booking",
    "DocuSign or PandaDoc when the contract is the trigger",
    "n8n, Make or Zapier to connect the trigger to the rest",
  ],
  stack: [
    "HubSpot",
    "Stripe",
    "QuickBooks",
    "ClickUp",
    "Asana",
    "monday.com",
    "Google",
    "Microsoft",
    "Gmail",
    "Calendly",
    "DocuSign",
    "PandaDoc",
    "n8n",
    "Make",
    "Zapier",
  ],
  prompt: {
    label: "Find your onboarding gaps",
    text: "I own a __________ business and I want to automate client onboarding. Below is what happened with my last few new clients, from payment to day 30, with initials instead of names. For each step, tell me: who did it, how long the client waited, whether it follows the same steps every time, and whether it could run from a trigger, a template or a form. Then give me: a 30-day onboarding checklist in order, the steps to automate first, and the steps a person should keep. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
  },
  numberToCheck: {
    value: "Day 1",
    label: "whether every new client got a welcome on the day they paid",
    text: "Pull your last five new clients. Count how many heard from you on the day they paid, and how many waited until someone had time. If the welcome is late, the rest of onboarding is usually late too.",
  },
  proof: [
    {
      href: "/guides/automate-client-onboarding",
      label: "how to automate client onboarding",
      text: "The step-by-step guide, including the self-score, is",
    },
    {
      href: "/work/training-business-ecosystem",
      label: "course and membership launch case study",
      text: "An expert-led training business needed SOPs so the team could onboard members without the founder. That build is in the",
    },
    {
      href: "/services/business-process-automation",
      label: "business process automation",
      text: "If you want the first 30 days built in your tools, start with",
    },
  ],
  faqs: [
    {
      q: "What is a client onboarding workflow?",
      a: "It is the path from payment or signature to a ready-to-run project. The welcome, intake, project setup and kickoff run from a trigger. A person handles the conversations and the exceptions.",
    },
    {
      q: "What should trigger client onboarding?",
      a: "One event that means the client is real. A signed proposal or a paid invoice both work. One trigger means nobody has to remember to start.",
    },
    {
      q: "What should stay human in client onboarding?",
      a: "The kickoff conversation, scope questions and anything unusual. The system's job is to make those moments happen on time, with the notes already in front of the person.",
    },
    {
      q: "How do I know if onboarding is ready to automate?",
      a: "Write down the last two or three onboardings. If the steps change every time, map them first. If they repeat and still wait on one person, they are ready for a trigger and a checklist.",
    },
  ],
  related: {
    services: ["business-process-automation", "crm-lead-follow-up-automation"],
    cases: [
    "training-business-ecosystem",
  ],
    guides: [
    "automate-client-onboarding",
    "automate-employee-onboarding",
    "how-to-write-an-sop",
  ],
    integrations: [
    "clickup",
    "hubspot",
    "zapier",
  ],
    workflows: ["lead-follow-up", "employee-onboarding", "clickup-workspace", "wellness-front-desk"],
  },
};

export default workflow;
