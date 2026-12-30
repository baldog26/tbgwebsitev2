import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "curated",
  category: "ops-automation",
  tags: ["reviews", "google", "home services", "sms"],
  sourceCredit: {
    name: "Jobber Help Center: Reviews",
    url: "https://help.getjobber.com/en/articles/reviews-marketing-tools/",
  },
  slug: "google-review-requests",
  title: "Google Review Request Workflow",
  description:
    "Google review request workflow for home service teams: after a visit, job close or paid invoice, send a text and email asking for a Google review. Apply.",
  h1: "Google review request workflow after the visit, job or paid invoice",
  eyebrow: "Home services workflow",
  intro:
    "A tech finishes a job the customer liked, and nobody asks for a review because the next stop is already waiting. This curated workflow sends a text and email asking for a Google review after a visit is completed, a job is closed or an invoice is paid.",
  name: "Google review requests",
  summary:
    "After a visit is completed, a job is closed or an invoice is paid, send the client a text and email asking for a Google review, with unhappy replies going to a person.",
  keywords: {
    primary: "google review request workflow",
    secondary: ["google review request", "home services review request", "review request after a job"],
  },
  updated: "2026-12-30",
  published: "2026-12-30",
  problem:
    "The best moment to ask is right after the job. By the time someone in the office remembers, the customer has moved on. Review asks wait on a person, so the profile stays thin while the crew is already on the next call.",
  problemPoints: [
    {
      lead: "The ask never goes out.",
      text: "The visit ends, the truck leaves, and the review request sits on someone's mental list.",
    },
    {
      lead: "The wrong clients get asked.",
      text: "A blanket send hits people you meant to skip, including anyone who already left a review.",
    },
    {
      lead: "An unhappy reply gets a template.",
      text: "A frustrated customer writes back, and an auto-reply makes it worse. That note needs a person.",
    },
  ],
  howItRuns: [
    {
      title: "Connect a verified Google Business Profile",
      text: "The credited Jobber Help Center article says you need a verified Google Business Profile connected to the field service tool before review asks can go out.",
    },
    {
      title: "Pick the trigger",
      text: "The same article describes three triggers: a visit is completed, a job is closed, or an invoice is paid. Choose the moment that matches how your jobs finish.",
    },
    {
      title: "Choose which clients get asked",
      text: "You pick which clients get the ask. Skip anyone you exclude, so a disputed job or a key account does not get a generic request.",
    },
    {
      title: "Send the text and email",
      text: "The client gets a text and email asking for a Google review. Jobber, Housecall Pro or ServiceTitan can be the field service tool. If yours lacks this, Zapier or n8n can send from SMS and Gmail.",
    },
    {
      title: "Send unhappy replies to a person",
      text: "If the client writes back unhappy, a person on your team answers. The review ask stays a request. Complaints stay with a person.",
    },
  ],
  tools: [
    "Jobber, Housecall Pro or ServiceTitan as the field service tool that knows the visit, job or invoice",
    "Google, with a verified Google Business Profile connected before asks go out",
    "SMS for the text asking for a Google review",
    "Gmail, or the mailbox the review email already goes from",
    "Zapier or n8n if the field service tool cannot send the ask on its own",
  ],
  stack: [
    "Jobber",
    "Housecall Pro",
    "ServiceTitan",
    "Google",
    "SMS",
    "Gmail",
    "Zapier",
    "n8n",
  ],
  steps: [
    {
      title: "Confirm the Google Business Profile is verified",
      text: "If it is not verified, finish that first. The review ask needs a live profile to point at.",
    },
    {
      title: "List last month's finished jobs",
      text: "Mark which ones got a review request, and which clients you would skip. Use initials, not client names.",
    },
    {
      title: "Write one ask in your voice",
      text: "Short, plain, with the review link. A person reviews the first few sends.",
    },
    {
      title: "Route unhappy replies to a person",
      text: "Name who answers a complaint. Keep that path off the auto-reply.",
    },
  ],
  numberToCheck: {
    value: "Asks sent",
    label: "finished jobs last month that got a review request without someone remembering",
    text: "Count last month's completed visits or closed jobs. How many got a review request without you writing it? If the answer is none, the ask still waits on a person.",
  },
  proof: [
    {
      href: "/industries/home-services",
      label: "automation for home services businesses",
      text: "Review requests after a finished job are one of the leaks covered in",
    },
    {
      href: "/services/crm-lead-follow-up-automation",
      label: "CRM and lead follow-up automation",
      text: "If you want the ask and the reply path built with the rest of follow-up, that work sits under",
    },
    {
      href: "/services/business-process-automation",
      label: "business process automation",
      text: "If the field service tool needs a connection to SMS and email, that build sits under",
    },
  ],
  faqs: [
    {
      q: "What is a Google review request workflow?",
      a: "It is the path from a finished visit, closed job or paid invoice to a text and email asking the client for a Google review. You choose which clients get asked. Unhappy replies go to a person.",
    },
    {
      q: "Is this a TBG client build?",
      a: "No. This entry is curated from the Jobber Help Center article on Reviews. The source is credited on the page. TBG builds are marked Built by TBG.",
    },
    {
      q: "When should a home service business ask for a Google review?",
      a: "The credited Jobber article describes three triggers: after a visit is completed, a job is closed, or an invoice is paid. Pick the moment that matches how your jobs finish.",
    },
    {
      q: "Do I need a verified Google Business Profile?",
      a: "Yes. The credited article says you need a verified Google Business Profile connected to the field service tool before this review ask can run.",
    },
    {
      q: "What if a client replies unhappy?",
      a: "A person on your team answers. The workflow sends the ask. It does not auto-reply to a complaint.",
    },
    {
      q: "What if our field service tool cannot send the ask?",
      a: "Jobber, Housecall Pro and ServiceTitan are the usual field tools on this page. If yours lacks the ask, Zapier or n8n can send the text and email from SMS and Gmail after the same trigger.",
    },
  ],
  related: {
    services: ["crm-lead-follow-up-automation", "business-process-automation"],
    cases: [],
    guides: ["ai-automation-small-business"],
    industries: ["home-services"],
    integrations: ["zapier", "n8n"],
    workflows: ["sop-from-a-recording", "meeting-no-show-reminders", "client-onboarding"],
  },
};

export default workflow;
