import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "curated",
  category: "finance-admin",
  tags: ["invoices", "reminders", "cash flow", "admin"],
  sourceCredit: {
    name: "Zapier template: overdue invoice reminders from Xero via Gmail",
    url: "https://zapier.com/templates/details/aecfb9d0c90296b720e2a03a0e8dbab00989aee4feb1c59b9e864e3275d87422",
  },
  slug: "invoice-reminders",
  title: "Invoice Reminder Workflow for Overdue Bills",
  description:
    "Invoice reminder workflow: find overdue invoices, skip contacts you exclude and send a timed reminder from email. Copy the steps and apply for a Leak Review.",
  h1: "Invoice reminder workflow so overdue bills do not wait on you",
  eyebrow: "Finance workflow",
  intro:
    "An invoice goes past due, and nobody sends the reminder because the week filled up. This curated workflow finds overdue invoices, skips contacts you exclude and sends the reminder on a delay.",
  name: "Invoice reminders",
  summary:
    "Find overdue invoices, skip contacts you exclude and send a timed reminder from email without chasing each one by hand.",
  keywords: {
    primary: "invoice reminder workflow",
    secondary: ["overdue invoice reminder", "invoice follow up automation", "accounts receivable reminder"],
  },
  updated: "2026-12-30",
  published: "2026-12-30",
  problem:
    "Late invoices sit because someone has to notice them. The owner means to send a reminder on Friday, then a job runs long. Cash waits, and the awkward email still lands on one person.",
  howItRuns: [
    { title: "Watch for overdue invoices", text: "The public Zapier template starts from overdue invoices in Xero. The same pattern works from the invoicing tool you already use." },
    { title: "Filter the contacts", text: "Skip the contacts you exclude, so a disputed bill or a key account does not get a generic chase." },
    { title: "Wait, then send", text: "A delay keeps the reminder from going out the same hour the invoice tips overdue. Then the email goes from Gmail." },
    { title: "A person handles exceptions", text: "Anything unusual, like a payment plan or an angry reply, comes back to a person." },
  ],
  tools: [
    "Xero on the credited Zapier template, or QuickBooks if that is the invoicing tool you use",
    "Gmail, or the mailbox your reminders already go from",
    "Zapier to filter, delay and send",
  ],
  stack: [
    "Xero",
    "QuickBooks",
    "Gmail",
    "Zapier",
  ],
  steps: [
    { title: "Export last month's overdue invoices", text: "List invoice date, due date, paid date and whether a reminder went out. Use initials, not client names." },
    { title: "Mark who should never get the generic note", text: "Write the exclusion rule before you automate. Disputes and payment plans stay with a person." },
    { title: "Write one reminder in your voice", text: "Short, plain, with the invoice reference and how to pay. A person reviews the first few sends." },
    { title: "Turn on the delay", text: "Pick the day the reminder should go. Then check that excluded contacts stayed quiet." },
  ],
  numberToCheck: {
    value: "Overdue",
    label: "invoices from last month that never got a reminder",
    text: "Count last month's overdue invoices. How many got a reminder without you writing it? If the answer is none, follow-up still waits on a person.",
  },
  proof: [
    {
      href: "/services/business-process-automation",
      label: "business process automation",
      text: "If you want invoice follow-up built in the tools you already use, that work sits under",
    },
    {
      href: "/workflows/monday-briefing",
      label: "Monday briefing workflow",
      text: "Overdue invoices are one of the flags in the",
    },
  ],
  faqs: [
    {
      q: "What is an invoice reminder workflow?",
      a: "It is the path from an overdue invoice to a reminder email, without someone scanning the aging report. Filters keep excluded contacts out. A person still handles disputes and payment plans.",
    },
    {
      q: "Is this a TBG client build?",
      a: "No. This entry is curated from a public Zapier template. The source is credited on the page. TBG builds are marked Built by TBG.",
    },
    {
      q: "Do I need Xero to use this pattern?",
      a: "No. The credited template uses Xero and Gmail. The useful part is the trigger, the filter, the delay and the send. Map those to the invoicing tool and mailbox you already use.",
    },
    {
      q: "Should every overdue invoice get the same email?",
      a: "No. Exclude contacts you name up front. Anything unusual comes back to a person instead of a second template.",
    },
  ],
  related: {
    services: ["business-process-automation", "fractional-operations"],
    cases: [],
    guides: [
    "founder-dependent-business",
    "fractional-coo-vs-operations-manager",
  ],
    integrations: ["zapier"],
    workflows: ["monday-briefing", "hr-people-portal"],
  },
};

export default workflow;
