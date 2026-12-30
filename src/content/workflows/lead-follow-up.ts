import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "sales-outbound",
  tags: ["leads", "crm", "follow-up", "sales"],
  slug: "lead-follow-up",
  title: "Lead Follow-Up Workflow for Teams",
  description: "Lead follow-up workflow for service teams: log every inquiry, reply in minutes in your voice and hand the talk to a person. Copy the prompt and apply.",
  h1: "A lead follow-up workflow that replies before the lead goes cold",
  eyebrow: "Sales workflow",
  intro: "A lead fills out your form at 9:40 p.m. Nobody replies until the next afternoon. This workflow logs the inquiry, sends a first reply in your voice and hands the conversation to a person.",
  name: "Lead follow-up",
  summary: "Log every inquiry, reply in minutes in your voice and hand the conversation to a person before the lead goes quiet.",
  keywords: {
    primary: "lead follow-up workflow",
    secondary: ["lead follow up automation", "lead response time", "crm follow up workflow"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "Follow-up depends on someone remembering. The inquiry lands in a shared inbox, everyone assumes someone else answered, and two days pass. A quiet lead never complains. It just leaves the pipeline, and you notice when the month comes in light.",
  problemPoints: [
    {
      lead: "Before the first reply.",
      text: "The form comes in after hours or during a busy day, and the reply waits.",
    },
    {
      lead: "After the call.",
      text: "The recap with next steps never went out, and interest cooled.",
    },
    {
      lead: "After a proposal.",
      text: "The proposal is sent, then silence. One follow-up feels pushy, so nobody sends any.",
    },
  ],
  howItRuns: [
    {
      title: "Capture the inquiry",
      text: "A website form, inbox or call log creates a CRM contact with the source and the message attached.",
    },
    {
      title: "Draft the first reply",
      text: "AI writes a first reply in your voice from the form details. While you build trust, a person can approve drafts before they send.",
    },
    {
      title: "Send and hand off",
      text: "The reply goes out with a booking link. The conversation lands with a person, with the lead's details already there.",
    },
    {
      title: "Remind the owner",
      text: "If a lead sits at any stage past the set number of days, the owner gets a task with a date on it.",
    },
  ],
  tools: [
    "Website form or shared inbox as the trigger",
    "Gmail or the shared inbox the inquiry lands in",
    "HubSpot, Salesforce or HighLevel for the CRM record",
    "n8n, Make or Zapier to connect the pieces",
    "Claude or ChatGPT to draft the first reply, with a person reviewing",
    "Calendly or the booking link in the first reply",
  ],
  stack: [
    "Gmail",
    "HubSpot",
    "Salesforce",
    "HighLevel",
    "n8n",
    "Make",
    "Zapier",
    "Claude",
    "ChatGPT",
    "Calendly",
  ],
  prompt: {
    label: "Find where your leads go quiet",
    text: "I own a __________ business and I want to find out where my leads go quiet. Below are my inquiries from the last 30 days, with initials only. For each lead, tell me: when they first reached out, when we first replied, every touch after that, and the last stage they reached (before first reply, after the call, after a proposal, or closed). Then give me: a count of quiet leads at each stage, our average time to first reply, the one stage I should fix first, and why. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
  },
  steps: [
    {
      title: "Pull the last 30 days of inquiries",
      text: "Export them from your CRM, form tool or inbox. Include the ones that went nowhere.",
    },
    {
      title: "Strip the list to initials",
      text: "Keep initials, dates and what happened. No full names or contact details go into an AI tool.",
    },
    {
      title: "Run the prompt",
      text: "Paste the list with the prompt above and get each lead's timeline back.",
    },
    {
      title: "Fix the stage that leaks most",
      text: "If most leads die before the first reply, build the instant reply first. If they die after proposals, start with the reminder.",
    },
  ],
  numberToCheck: {
    value: "First reply",
    label: "time to first reply on your last 30 days of inquiries",
    text: "Look at the timestamps, not your memory. In the sample workflow on the lead follow-up guide, the first reply went out in about 1 minute. Check your own average. If it is measured in hours or days, that is the first leak to close.",
  },
  proof: [
    {
      href: "/guides/lead-follow-up-automation",
      label: "lead follow-up automation guide",
      text: "The full method, including cadence and what stays human, is in the",
    },
    {
      href: "/quiet-leads",
      label: "Quiet Leads guide",
      text: "To count last month's quiet leads with more examples, use the",
    },
    {
      href: "/services/crm-lead-follow-up-automation",
      label: "CRM and lead follow-up automation",
      text: "If you want this built in your CRM, that work sits under",
    },
  ],
  faqs: [
    {
      q: "What is a lead follow-up workflow?",
      a: "It is the path from a new inquiry to a person owning the conversation. The system logs the lead, sends a first reply in your voice and reminds the owner of the next step. Calls, pricing and anything unusual stay with your team.",
    },
    {
      q: "How fast should a service business reply to a new lead?",
      a: "As fast as you can do it well. Check the time to first reply on your last 30 days of inquiries. If leads wait until the next day, they have time to book with someone else.",
    },
    {
      q: "Will an automated first reply sound robotic?",
      a: "Only if it is written like a template. Write the message the way you talk on a call, and let AI personalize a line from what the lead wrote. Complaints and odd questions go to a person.",
    },
    {
      q: "Do I need a new CRM for this workflow?",
      a: "Usually no. Build it in the CRM your team already uses. Switching tools rarely fixes follow-up if nobody owns the next step.",
    },
  ],
  related: {
    services: ["crm-lead-follow-up-automation", "ai-agents", "ai-automation"],
    cases: [
    "supplement-email-program",
  ],
    guides: [
    "lead-follow-up-automation",
    "founder-led-sales",
    "ai-automation-small-business",
  ],
    integrations: [
    "hubspot",
    "n8n",
    "zapier",
  ],
    workflows: ["founder-led-sales", "client-onboarding", "wellness-front-desk", "meeting-prep-brief"],
  },
};

export default workflow;
