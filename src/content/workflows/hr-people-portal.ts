import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "finance-admin",
  tags: ["hr", "pto", "timesheets", "admin"],
  slug: "hr-people-portal",
  title: "HR Portal Workflow for People Admin",
  description: "HR portal workflow for people admin: time off, timesheets and onboarding forms in one queue, with approvals routed to the right lead. Apply for a Leak Review.",
  h1: "HR portal workflow so people admin stops living in spreadsheets",
  eyebrow: "People workflow",
  intro: "Time off, timesheets and onboarding paperwork scatter across messages and spreadsheets. This workflow puts them in one queue, with approvals routed to the right team lead.",
  name: "HR and people portal",
  summary: "Put time off, timesheets and onboarding forms in one queue, with approvals routed to the right team lead.",
  keywords: {
    primary: "hr portal workflow",
    secondary: ["hr automation for small business", "pto and timesheet workflow", "people operations portal"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "At a certain size you are too big for spreadsheets and too small for a full HR suite. Time off, timesheets and signed documents still run through one admin and the owner. When either of them is busy, everything else waits.",
  howItRuns: [
    {
      title: "The team member submits",
      text: "Time off, a timesheet or an onboarding form goes into one portal, not a text thread.",
    },
    {
      title: "Route the request",
      text: "Time off goes to the team lead with the calendar attached. Timesheets are checked against the job or site rules you set.",
    },
    {
      title: "A person approves",
      text: "The lead approves or sends it back. Balances and the calendar update after that decision.",
    },
    {
      title: "Fail loudly",
      text: "If a request sits or a timesheet is missing, HR hears about it the same day. Silent gaps turn into payroll problems.",
    },
  ],
  tools: [
    "The HR portal or forms tool in the client's own account",
    "Google Workspace or Microsoft 365 for identity and calendar",
    "Gusto or your payroll tool for the handoff after approval",
    "Slack for the same-day alert when a request sits",
    "n8n or custom code when two tools do not connect",
  ],
  stack: [
    "Google",
    "Microsoft",
    "Gusto",
    "Slack",
    "n8n",
  ],
  steps: [
    {
      title: "List every people request from last month",
      text: "Time off, timesheets, new-hire forms, signed documents. Note who touched each one.",
    },
    {
      title: "Mark what waited on one person",
      text: "If the HR admin or the owner had to chase it, that step belongs in the portal.",
    },
    {
      title: "Write the approval rule",
      text: "Who approves time off, who checks timesheets, who accepts or rejects a form.",
    },
    {
      title: "Keep ID images out of storage",
      text: "Check identity documents during onboarding. Do not keep the images in the portal.",
    },
  ],
  numberToCheck: {
    value: "~10 hrs",
    label: "a week back for a one-person HR team in the construction case study",
    text: "Count the hours your HR admin and owner spent last week on time off, timesheets and onboarding paperwork. A 22-person construction company got about 10 hours a week back with a portal, roughly 500 hours a year, with no new hire. Your number will differ. The count is the point.",
  },
  proof: [
    {
      href: "/work/construction-hr-portal",
      label: "HR portal case study",
      text: "Version 1 shipped within 30 days and went live May 20, 2026. The full build is in the",
    },
    {
      href: "/services/hr-onboarding-automation",
      label: "employee onboarding automation",
      text: "The service page for this kind of people system is",
    },
    {
      href: "/industries/construction-contractors",
      label: "automation for construction companies",
      text: "Crew-based teams can also read",
    },
  ],
  faqs: [
    {
      q: "What belongs in an HR portal for a small team?",
      a: "The requests that currently wait on one admin: time off, timesheets, onboarding forms and signed documents. Start there. Training trackers can come after the queue is trusted.",
    },
    {
      q: "Do we need to replace payroll software?",
      a: "No. The portal collects and routes the request. Payroll stays in the tool you already use, and the approved record is what gets handed over.",
    },
    {
      q: "Who approves time off in this workflow?",
      a: "The team lead, with the calendar in front of them. HR sees the queue. The owner stops being the default approver for every request.",
    },
    {
      q: "What happens if a request sits?",
      a: "The workflow should fail loudly. If a form or timesheet is stuck, HR hears about it the same day instead of finding it at payroll.",
    },
  ],
  related: {
    services: ["hr-onboarding-automation", "business-process-automation", "fractional-operations"],
    cases: [
    "construction-hr-portal",
  ],
    guides: [
    "automate-employee-onboarding",
    "seasonal-hiring-onboarding",
    "how-to-write-an-sop",
  ],
    integrations: ["n8n"],
    industries: ["construction-contractors"],
    workflows: ["employee-onboarding", "clickup-workspace", "invoice-reminders"],
  },
};

export default workflow;
