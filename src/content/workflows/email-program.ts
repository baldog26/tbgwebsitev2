import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "email-lifecycle",
  tags: ["email", "klaviyo", "lifecycle", "flows"],
  slug: "email-program",
  title: "Email Program Workflow After Purchase",
  description: "Email program workflow after purchase: welcome, cart, post-purchase and restock flows, plus a claims review before copy goes out. Apply for a Leak Review.",
  h1: "Email program workflow that follows up after someone buys",
  eyebrow: "Email workflow",
  intro: "A brand with no email setup still has people who bought, people who left a cart and people waiting on a restock. This workflow sends the right follow-up from those events, with a person reviewing claims before copy goes out.",
  name: "Email program",
  summary: "Trigger welcome, cart, post-purchase and restock emails from real events, with a person reviewing claims before send.",
  keywords: {
    primary: "email program workflow",
    secondary: ["klaviyo flows", "post purchase email workflow", "shopify email automation"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "Without flows, every follow-up is a manual send. Welcome emails wait. Carts go quiet. Restock interest dies. The list grows and nobody is talking to it on a schedule.",
  howItRuns: [
    {
      title: "Trigger from the store event",
      text: "A signup, a purchase, an abandoned cart or a restock starts the matching flow.",
    },
    {
      title: "Segment the list",
      text: "Product interest, purchase history and behavior decide which message a person gets.",
    },
    {
      title: "Review the copy",
      text: "A person checks claims, required disclaimers and ad rules before anything sends. Structure and function wording stays inside the rules.",
    },
    {
      title: "Send the weekly campaign",
      text: "Story-driven campaigns go out on a schedule, next to the flows that run on their own.",
    },
  ],
  tools: [
    "Shopify or the store you already use",
    "Klaviyo for flows and segments",
    "Zapier to connect store events to email",
    "Gmail only if a person still reviews claims from the inbox",
  ],
  stack: [
    "Shopify",
    "Klaviyo",
    "Zapier",
    "Gmail",
  ],
  steps: [
    {
      title: "List the events you already have",
      text: "Signup, purchase, abandoned cart, restock. If the event exists, it can start a flow.",
    },
    {
      title: "Write the four core flows",
      text: "Welcome, abandoned cart, post-purchase, back in stock. One job each.",
    },
    {
      title: "Add a claims check",
      text: "Name the person who reviews copy before send, especially if you sell a regulated product.",
    },
    {
      title: "Pick one weekly campaign day",
      text: "Flows handle the events. The campaign is the story you send on purpose.",
    },
  ],
  numberToCheck: {
    value: "Open rate",
    label: "open rate on the last four campaigns, next to flow revenue",
    text: "Check two numbers: open rate on recent campaigns, and whether flows are sending without anyone pressing a button. A bootstrapped supplement brand reached $20K+ a month in email sales with no ad spend, 55K subscribers, a 55% open rate and a 1.75% click-through rate. We were paid partly in equity. Your list will differ. The check is whether email is running or waiting on you.",
  },
  proof: [
    {
      href: "/work/supplement-email-program",
      label: "email marketing case study",
      text: "We were paid partly in equity. The supplement brand build, including QA on every piece of copy, is in the",
    },
    {
      href: "/services/email-marketing",
      label: "email marketing",
      text: "Flows, segments and weekly campaigns are described under",
    },
    {
      href: "/integrations/klaviyo",
      label: "Klaviyo",
      text: "If the list already lives in Klaviyo, start with",
    },
  ],
  faqs: [
    {
      q: "What flows should an email program start with?",
      a: "Welcome, abandoned cart, post-purchase and back in stock. Those four cover the events a store already has. Segments and weekly campaigns come next.",
    },
    {
      q: "Is this the same as lead follow-up?",
      a: "The logic is similar: a trigger, a message in your voice, a person on anything unusual. The audience is people who already bought or joined the list, not new sales inquiries.",
    },
    {
      q: "Who reviews product claims?",
      a: "A person, before send. For supplements that includes structure and function wording, the FDA disclaimer and ad rules. AI can draft. It should not be the last check.",
    },
    {
      q: "Do we need ads for email to work?",
      a: "No. The supplement brand case study reached $20K+ a month in email sales with no ad spend. The list and the flows did the work.",
    },
  ],
  related: {
    services: ["email-marketing", "crm-lead-follow-up-automation"],
    cases: [
    "supplement-email-program",
  ],
    guides: [
    "lead-follow-up-automation",
  ],
    integrations: [
    "klaviyo",
    "zapier",
  ],
    workflows: ["weekly-newsletter", "lead-follow-up", "content-system"],
  },
};

export default workflow;
