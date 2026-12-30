import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "sales-outbound",
  tags: ["wellness", "front desk", "booking", "reminders"],
  slug: "wellness-front-desk",
  title: "Wellness Front Desk Workflow, Step by Step",
  description: "Wellness front desk workflow: inquiry replies, booking, intake, reminders, no-show follow-up and rebooking, inside the scheduling tool you already use. Apply.",
  h1: "Wellness front desk workflow from first inquiry to rebooking",
  eyebrow: "Front desk workflow",
  intro: "The front desk answers the phone, books the session, chases intake and calls yesterday's no-shows, often before the first client walks in. This workflow puts the routine messages on the scheduling tool and leaves clinical questions with staff.",
  name: "Wellness front desk",
  summary: "Automate inquiry replies, booking, intake, reminders, no-shows and rebooking at a wellness studio, spa or clinic front desk.",
  keywords: {
    primary: "wellness front desk workflow",
    secondary: ["wellness studio automation", "spa automation", "front desk automation"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "Most front desk time goes to messages. Confirmations, reminders, intake nudges, no-show calls, rebooking texts. Each one takes a minute or two, so nobody counts them. Those hours come out of time with the people in the room.",
  howItRuns: [
    {
      title: "Reply to the inquiry",
      text: "A new inquiry gets a fast reply and a booking link, even during a busy hour.",
    },
    {
      title: "Let clients book",
      text: "Booking happens in the scheduling tool, without back-and-forth.",
    },
    {
      title: "Collect intake before arrival",
      text: "The intake form goes out with the confirmation. Staff see what is missing before the client walks in.",
    },
    {
      title: "Remind, then follow up",
      text: "Reminders go out on schedule. No-shows get a same-day message. Regulars who go quiet get flagged.",
    },
  ],
  tools: [
    "Mindbody, SimplePractice or the scheduling tool you already use",
    "Website form, Gmail or the front desk inbox as the inquiry trigger",
    "SMS only if the scheduling tool already sends texts",
    "n8n, Make or Zapier if the scheduler does not send every message on its own",
  ],
  stack: [
    "Mindbody",
    "SimplePractice",
    "Gmail",
    "SMS",
    "n8n",
    "Make",
    "Zapier",
  ],
  prompt: {
    label: "Map your front desk",
    text: "I own a __________ (wellness studio, spa or clinic) and I want to automate the routine work at my front desk. Below is every type of message my front desk sent by hand last week, with how many of each. There are no client names in it. For each message type, tell me: whether it follows the same pattern every time, which step of the client path it belongs to, and whether a scheduling tool can usually send it on its own. Then give me: the message types to automate first, a draft of each message in a warm, plain tone, and which messages should always come from a person. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
  },
  numberToCheck: {
    value: "1 week",
    label: "of front desk messages sent by hand, grouped by type",
    text: "For one week, tally every message the front desk sends by hand, grouped by type. Most studios have never counted. The biggest pile is the first workflow.",
  },
  proof: [
    {
      href: "/guides/wellness-studio-automation",
      label: "wellness studio automation guide",
      text: "The client path, the self-score and the privacy notes are in the",
    },
    {
      href: "/industries/health-wellness-practices",
      label: "automation for health and wellness practices",
      text: "Intake, reminders and rebooking for clinics and practices are covered on",
    },
    {
      href: "/work/health-creator-content-engine",
      label: "content engine case study",
      text: "I hold an ownership stake in this business. No patient details belong in AI tools. For content that supports a practice's education and reach, see the",
    },
  ],
  faqs: [
    {
      q: "What front desk work can a wellness studio automate?",
      a: "Inquiry replies, booking, intake nudges, reminders, no-show follow-up and rebooking flags. Anything clinical stays with staff, in the clinical system.",
    },
    {
      q: "Can we put client details into ChatGPT?",
      a: "No. Count messages by type. Leave client names and clinical details out of AI tools. Your compliance team signs off before anything goes live.",
    },
    {
      q: "Do we need new studio software?",
      a: "Usually no. Start with the scheduling tool you already use. Connect it only if it cannot send the routine messages on its own.",
    },
    {
      q: "What should always come from a person?",
      a: "Clinical questions, billing disputes, an upset client, and anything the template cannot answer cleanly.",
    },
  ],
  related: {
    services: ["crm-lead-follow-up-automation", "business-process-automation", "ai-automation"],
    cases: [
    "health-creator-content-engine",
  ],
    guides: [
    "wellness-studio-automation",
    "lead-follow-up-automation",
  ],
    integrations: ["n8n", "zapier"],
    industries: ["health-wellness-practices"],
    workflows: ["lead-follow-up", "client-onboarding", "first-ai-workflow"],
  },
};

export default workflow;
