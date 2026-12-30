import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "ops-automation",
  tags: ["sop", "recording", "documentation", "ops"],
  slug: "sop-from-a-recording",
  title: "SOP Workflow From a Screen Recording",
  description:
    "SOP workflow from a screen recording: talk through the task, draft the SOP from the transcript, have the doer review it, then file it on the recurring task.",
  h1: "Turn a task that lives in your head into an SOP from a recording",
  eyebrow: "Operations workflow",
  intro:
    "Someone asks you how to send a quote. You explain it. Two weeks later a different person asks the same question. This workflow records you doing the task once, drafts the SOP from the transcript and files it where the work starts.",
  name: "SOP from a recording",
  summary:
    "Record a screen share while you talk through a task, draft the SOP from the transcript, have the person who does the work review it, then file it on the recurring task.",
  keywords: {
    primary: "sop from a recording",
    secondary: ["how to write an sop", "sop template", "screen recording sop", "sop for small business"],
  },
  updated: "2026-12-30",
  published: "2026-12-30",
  problem:
    "The task lives in your head, so every new person waits on you. Writing it down feels like an hour, and explaining it takes two minutes, so you explain it again. The business keeps running through you, and the steps stay unwritten.",
  problemPoints: [
    {
      lead: "The same question, again.",
      text: "A teammate asks how to do a task you have already explained, and the answer still sits with you.",
    },
    {
      lead: "A blank doc.",
      text: "You sit down to write the SOP and stall, because the steps are easier to do than to list.",
    },
    {
      lead: "A file nobody opens.",
      text: "The SOP that does get written lives in a folder, while the recurring task starts somewhere else.",
    },
  ],
  howItRuns: [
    {
      title: "Record the task once",
      text: "Share your screen on Zoom and talk through the task the next time it comes up for real. Say why you take each step, and say the call out loud when you make one.",
    },
    {
      title: "Pull the transcript",
      text: "Transcribe the recording. Leave out client names and personal details before the text goes into an AI tool.",
    },
    {
      title: "Draft the SOP",
      text: "Paste the transcript into Claude or ChatGPT with the prompt below. Ask for a draft in the site SOP template: trigger, owner, steps, decisions, and what done looks like.",
    },
    {
      title: "Have the doer review it",
      text: "Give the draft to the person who will do the task. Sit with them the first time, without helping. Every question they ask is a missing line. Add it.",
    },
    {
      title: "File it where the work starts",
      text: "Put the SOP in Google Docs or Notion, store it in Google Drive if that is where the team looks, and link it from the recurring task in ClickUp or Asana.",
    },
  ],
  tools: [
    "Zoom to record the screen share while you talk through the task",
    "Google Docs or Notion for the SOP itself",
    "Google Drive if that is where the team already stores files",
    "Claude or ChatGPT to draft the SOP from the transcript, with a person reviewing",
    "ClickUp or Asana to link the SOP from the recurring task",
  ],
  stack: [
    "Zoom",
    "Google Docs",
    "Notion",
    "Google Drive",
    "Claude",
    "ChatGPT",
    "ClickUp",
    "Asana",
  ],
  prompt: {
    label: "Turn a recording into an SOP",
    text: "I own a __________ business and I want to turn one task into an SOP someone on my team can follow without asking me. The task is __________ and the person who will do it is our __________ (role). Below is a transcript of me doing it once and talking through it. For each step, tell me: 1. the action, starting with a verb, 2. any decision I made and the rule behind it, 3. anything I skipped over that a new person wouldn't know. Then give me: the SOP in this order: trigger, owner, numbered steps, decisions, done looks like; the steps that could be automated later; and the questions I should answer before I hand it over. If anything in my transcript is unclear, ask me before you answer.\n\n[paste here]",
  },
  steps: [
    {
      title: "Pick the task that interrupts you most",
      text: "Use a tally from this week. The best first SOP is a task that comes up often and follows the same steps every time.",
    },
    {
      title: "Record yourself doing it once",
      text: "Share your screen and talk through it. Ten minutes of recording beats an hour of staring at a blank doc.",
    },
    {
      title: "Run the prompt on the transcript",
      text: "Paste the transcript with the prompt above. Cut anything that is there only because you were thinking out loud.",
    },
    {
      title: "Hand it to the person who does the task",
      text: "Watch them follow it once. Add every missing line, then link the SOP from the recurring task.",
    },
  ],
  numberToCheck: {
    value: "Tally",
    label: "times this week someone asked how to do a task you have already explained",
    text: "For one week, make a tally mark every time someone asks you how to do something you've explained before. Multiply by the minutes each answer took. That is the time your first few SOPs can win back, and it usually points at which one to write first.",
  },
  proof: [
    {
      href: "/guides/how-to-write-an-sop",
      label: "how to write an SOP",
      text: "The SOP template, the recording step and the prompt this workflow uses are in",
    },
    {
      href: "/services/fractional-operations",
      label: "fractional operations",
      text: "If you want SOP libraries kept current with the team, that work sits under",
    },
    {
      href: "/services/business-process-automation",
      label: "business process automation",
      text: "Once the steps are written down, the repeatable parts can be built under",
    },
  ],
  faqs: [
    {
      q: "How do I turn a screen recording into an SOP?",
      a: "Record yourself doing the task once while you talk through it. Transcribe the recording, draft the SOP from the transcript in the template, then have the person who does the task review it. File the finished SOP where the work starts.",
    },
    {
      q: "Is a screen recording enough to write an SOP?",
      a: "Yes, if you talk through the task while you do it. Say why you take each step and say the decision out loud. A silent click-through leaves the judgment calls out of the draft.",
    },
    {
      q: "Can AI write the SOP from the transcript?",
      a: "AI can write a first draft from a recording or transcript of you doing the task. The person who does the task should still read it, try it and fix what's missing. AI does not know the judgment calls you never said out loud.",
    },
    {
      q: "Where should the finished SOP live?",
      a: "Put it where the work starts. Link it from the recurring task in ClickUp or Asana, and keep the doc in Google Docs or Notion so nobody has to hunt for a folder.",
    },
    {
      q: "What should the SOP include?",
      a: "A trigger, one owner, numbered steps that start with a verb, the decisions along the way, and what done looks like. If a step still needs you, say so and name when.",
    },
  ],
  related: {
    services: ["fractional-operations", "business-process-automation"],
    cases: ["training-business-ecosystem"],
    guides: ["how-to-write-an-sop", "founder-dependent-business", "clickup-best-practices"],
    integrations: ["clickup"],
    workflows: ["clickup-workspace", "map-what-waits", "google-review-requests", "meeting-no-show-reminders"],
  },
};

export default workflow;
