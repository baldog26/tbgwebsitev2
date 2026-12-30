import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "email-lifecycle",
  tags: ["newsletter", "email", "beehiiv", "cadence"],
  slug: "weekly-newsletter",
  title: "Weekly Newsletter Workflow That Ships",
  description: "Weekly newsletter workflow: a fixed send day, a wide input window and a template that ships even when the founder's notes land late. Apply for a Leak Review.",
  h1: "Weekly newsletter workflow that ships even when input is late",
  eyebrow: "Newsletter workflow",
  intro: "The founder wants a weekly newsletter and does not want to run the back end. Input often lands late. This workflow keeps a fixed send day and a build window that can shrink without skipping the issue.",
  name: "Weekly newsletter",
  summary: "Keep a fixed send day and a template so the newsletter ships even when the founder's input lands late.",
  keywords: {
    primary: "weekly newsletter workflow",
    secondary: ["beehiiv newsletter setup", "newsletter process for founders", "done for you newsletter"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "A weekly newsletter dies when the send day moves. Input is late, the draft waits, and the issue slips to next week. Subscribers learn that the cadence is optional.",
  howItRuns: [
    {
      title: "Fix the send day",
      text: "Pick one day and keep it. In the solo newsletter case, the issue goes out every Tuesday.",
    },
    {
      title: "Open a wide input window",
      text: "Input can land Sunday night or Monday morning. Late input shortens the build. It does not cancel the send.",
    },
    {
      title: "Build from the template",
      text: "The template, capture form, segments and signup funnel are set up once. Each week is the issue itself.",
    },
    {
      title: "Send on the day",
      text: "The issue ships even when input is late. The founder feeds it. Someone else runs the back end.",
    },
  ],
  tools: [
    "Beehiiv, or the newsletter tool you already use",
    "A capture form on the site",
    "Gmail or the inbox where the founder's input arrives",
    "Google Docs or a written template for subject, body and links",
  ],
  stack: [
    "Beehiiv",
    "Gmail",
    "Google",
    "Google Docs",
  ],
  steps: [
    {
      title: "Pick the send day",
      text: "Write it down. Tell subscribers. Do not move it for a busy week.",
    },
    {
      title: "Write the input rule",
      text: "What the founder must send, and the latest hour it can arrive.",
    },
    {
      title: "Build the template once",
      text: "Subject line pattern, sections, footer and signup path. Reuse it every week.",
    },
    {
      title: "Ship the first four issues",
      text: "Count how many went out on the day. That streak is the system.",
    },
  ],
  numberToCheck: {
    value: "Send day",
    label: "how many of the last four issues went out on the promised day",
    text: "Look at the last four issues. How many shipped on the day you promised? A solo founder newsletter on Beehiiv has gone out every Tuesday since March 2025, with 4,450 subscribers and a 55% average open rate. Your list size will differ. The streak is the check.",
  },
  proof: [
    {
      href: "/work/solo-newsletter-rhythm",
      label: "solo newsletter case study",
      text: "Input Sunday night or Monday morning, built Monday, sent every Tuesday. The full rhythm is in the",
    },
    {
      href: "/services/email-marketing",
      label: "email marketing",
      text: "If you want the newsletter and the rest of email built for you, that work sits under",
    },
    {
      href: "/newsletter",
      label: "Ops and Om newsletter",
      text: "TBG's own weekly notes live at the",
    },
  ],
  faqs: [
    {
      q: "What makes a weekly newsletter workflow hold?",
      a: "A send day that does not move, a template built once, and a clear input window. Late input can shorten the build. It should not skip the issue.",
    },
    {
      q: "Does the founder have to write the whole issue?",
      a: "No. The founder's job is the input. The template, build and send can sit with a person or a small team, as in the solo newsletter case study.",
    },
    {
      q: "Which tool should we use?",
      a: "The one you will actually send from. The case study used Beehiiv. The workflow matters more than the logo on the tool.",
    },
    {
      q: "What if input is late every week?",
      a: "Widen the window or shrink the issue. Do not move the send day. A shorter issue on time beats a perfect issue next week.",
    },
  ],
  related: {
    services: ["email-marketing", "ai-automation"],
    cases: [
    "solo-newsletter-rhythm",
    "supplement-email-program",
  ],
    guides: [
    "ai-automation-small-business",
  ],
    integrations: [],
    workflows: ["content-system", "email-program", "monday-briefing"],
  },
};

export default workflow;
