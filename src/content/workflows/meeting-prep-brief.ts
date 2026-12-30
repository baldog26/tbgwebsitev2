import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "curated",
  category: "sales-outbound",
  tags: ["meetings", "crm", "sales", "prep brief"],
  sourceCredit: {
    name: "HubSpot demo prep brief workflow",
    url: "https://offers.hubspot.com/ecosystem-mentorship-program-events-agent-builder-workshop",
  },
  slug: "meeting-prep-brief",
  title: "Meeting Prep Brief Workflow for Sales Calls",
  description:
    "Meeting prep brief workflow: when a demo is booked, pull the contact, company and recent activity into a short brief for the owner. Copy the steps and apply.",
  h1: "Meeting prep brief workflow so the owner walks in ready",
  eyebrow: "Sales workflow",
  intro:
    "A demo is booked, and the owner still opens six tabs to remember who the person is. This curated workflow writes a short brief from the CRM when the meeting is confirmed.",
  name: "Meeting prep brief",
  summary:
    "When a demo is booked, pull the contact, company, deal and recent activity into a short brief for the meeting owner.",
  keywords: {
    primary: "meeting prep brief workflow",
    secondary: ["sales meeting prep", "pre call brief", "hubspot meeting prep"],
  },
  updated: "2026-12-30",
  published: "2026-12-30",
  problem:
    "Prep lives in someone's head until five minutes before the call. The CRM already has the contact, the company and the last conversation. Nobody assembled it, so the owner walks in cold or spends the morning rebuilding context.",
  howItRuns: [
    { title: "Trigger on a booked meeting", text: "HubSpot's public demo prep brief starts when a meeting is booked or created. Filter out canceled, internal and incomplete meetings." },
    { title: "Read the related records", text: "The brief uses the meeting, contact, company, open deal and recent emails, calls and notes." },
    { title: "Write a fixed brief", text: "Objective, attendees, company snapshot, contact role, recent activity, open deal, labeled hypotheses, three questions, risks and unknowns." },
    { title: "Hand it to the owner", text: "The brief lands as a task or note for the meeting owner. A person still runs the call." },
  ],
  tools: [
    "HubSpot, or the CRM that already holds the meeting and the deal",
    "Calendly or the calendar the meeting was booked on",
    "Zoom if the call itself happens there",
    "Slack if the brief is delivered to the meeting owner there",
    "Claude or ChatGPT to draft the brief, with a person reviewing until the format holds",
  ],
  stack: [
    "HubSpot",
    "Calendly",
    "Zoom",
    "Slack",
    "Claude",
    "ChatGPT",
  ],
  prompt: {
    label: "Draft a meeting prep brief",
    text: "I own a __________ business and I want a short prep brief before a sales meeting. Below are the CRM notes for one upcoming meeting, with initials instead of names. Separate confirmed facts from guesses. Do not invent budget, authority, timing or priorities. Then give me: meeting objective, attendees and roles, company context, contact context, recent activity, open deal context, three discovery questions, risks or unknowns, and a recommended next step. If anything in my notes is unclear, ask me before you answer.\n\n[paste here]",
  },
  steps: [
    { title: "Pick one meeting type", text: "Start with demos or first calls. Do not brief every internal meeting." },
    { title: "Write the brief format once", text: "Keep it short enough to read in a few minutes. Label anything that is a guess." },
    { title: "Run it on two real meetings", text: "One with rich CRM history, one with almost none. The sparse brief should say what is unknown." },
    { title: "Stop duplicates", text: "A reschedule should update the brief, not create a second task." },
  ],
  numberToCheck: {
    value: "Prep time",
    label: "minutes spent gathering context before your last three sales calls",
    text: "Before your next three sales calls, note how long you spent opening records and old emails. If prep still depends on that scramble, the brief is not reaching the owner.",
  },
  proof: [
    {
      href: "/services/crm-lead-follow-up-automation",
      label: "CRM and lead follow-up automation",
      text: "Meeting prep sits next to lead follow-up in",
    },
    {
      href: "/integrations/hubspot",
      label: "HubSpot automation",
      text: "If the records already live in HubSpot, see",
    },
  ],
  faqs: [
    {
      q: "What is a meeting prep brief workflow?",
      a: "It writes a short brief for the meeting owner when a call is booked. The brief uses CRM records the team already has. A person still runs the conversation.",
    },
    {
      q: "Is this a TBG client build?",
      a: "No. This entry is curated from HubSpot's public demo prep brief guide. The source is credited on the page.",
    },
    {
      q: "What should the brief never invent?",
      a: "Budget, buying authority, timing, product usage or company priorities that are not in the record. Unknowns should be labeled as unknowns.",
    },
    {
      q: "Should every meeting get a brief?",
      a: "Start with confirmed external demos or first calls. Internal meetings and canceled bookings should not create tasks.",
    },
  ],
  related: {
    services: ["crm-lead-follow-up-automation", "ai-agents"],
    cases: [],
    guides: [
    "lead-follow-up-automation",
    "founder-led-sales",
  ],
    integrations: [
    "hubspot",
  ],
    workflows: ["lead-follow-up", "founder-led-sales"],
  },
};

export default workflow;
