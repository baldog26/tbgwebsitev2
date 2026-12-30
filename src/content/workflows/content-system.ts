import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "podcast-video",
  tags: ["content", "podcast", "recording", "repurposing"],
  slug: "content-system",
  title: "Content System Workflow From Recording",
  description: "Content system workflow: one recording becomes show notes, a blog draft, a newsletter and clips, with a person approving before anything goes out. Apply now.",
  h1: "Content system workflow: one recording, a week of drafts",
  eyebrow: "Content workflow",
  intro: "Good recordings sit unpublished while your team copies them into every format. This workflow takes one recording, drafts the pieces and routes them to a person for approval.",
  name: "Content system",
  summary: "Turn one recording into show notes, a blog draft, a newsletter and clips, with a person approving before anything publishes.",
  keywords: {
    primary: "content system workflow",
    secondary: ["content repurposing workflow", "podcast content pipeline", "ai content workflow"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "Content waits on the person who recorded it. The episode is done, and then someone still has to write show notes, a blog post, a newsletter and clips. Clinic hours, job sites or client work cap how much gets made.",
  howItRuns: [
    {
      title: "Drop in the recording",
      text: "One upload is the trigger. The file lands in the folder the workflow already watches.",
    },
    {
      title: "Pull the transcript",
      text: "The recording becomes a transcript and a short list of key moments.",
    },
    {
      title: "Draft the pieces",
      text: "AI drafts show notes, a blog post and a newsletter in your voice. Clips are cut from the key moments.",
    },
    {
      title: "A person approves",
      text: "Drafts go to the content lead. Nothing publishes until that person says yes. The calendar updates after approval.",
    },
  ],
  tools: [
    "Riverside or the recording tool you already use",
    "YouTube or the channel the episode publishes to",
    "Google Drive for the recording and drafts",
    "Claude or ChatGPT for drafts, with a person reviewing",
    "Beehiiv or your newsletter tool",
    "Canva for clip covers when the team already uses it",
    "n8n to move files and drafts on schedule",
  ],
  stack: [
    "Riverside",
    "YouTube",
    "Google Drive",
    "Claude",
    "ChatGPT",
    "Beehiiv",
    "Canva",
    "n8n",
  ],
  prompt: {
    label: "Turn one recording into drafts",
    text: "I own a __________ business and I want to turn one recording into a week of drafts. Below is the transcript of one episode or talk, with no client or patient names. For each section, tell me: the one idea worth keeping, a quote I could use, and whether it belongs in show notes, a blog post, a newsletter or a short clip. Then give me: show notes, a blog outline, a newsletter draft in a plain spoken voice, and 3 clip ideas with timestamps. If anything in the transcript is unclear, ask me before you answer.\n\n[paste here]",
  },
  numberToCheck: {
    value: "1 recording",
    label: "how many published pieces came from your last recording",
    text: "Take the last recording your team finished. Count how many pieces actually went out: episode, clips, blog, newsletter. If the recording is sitting unused, the leak is after the record button, not before it.",
  },
  proof: [
    {
      href: "/work/health-creator-content-engine",
      label: "content engine case study",
      text: "A health and wellness creator now records, and a lean team on SOPs handles the rest: 10 to 15 short videos per episode, two blog posts and two newsletters. I hold an ownership stake in this business. Read the",
    },
    {
      href: "/services/ai-automation",
      label: "AI automation services",
      text: "Repurposing is part of the AI automation work described on",
    },
    {
      href: "/guides/ai-automation-small-business",
      label: "AI automation for small business",
      text: "Where drafting and repurposing fit, and where they do not yet, is in",
    },
  ],
  faqs: [
    {
      q: "What is a content system workflow?",
      a: "It is the path from one recording to the drafts your team would otherwise write by hand. AI drafts. A person approves. The recording is the only step that still needs the expert in the room.",
    },
    {
      q: "How many pieces should one recording produce?",
      a: "Enough to fill the week without inventing new topics. In the content engine case study, one episode feeds 10 to 15 short videos, plus blog posts and newsletters. Your number depends on the channels you actually run.",
    },
    {
      q: "Should AI publish without a person?",
      a: "No. Drafts go to a content lead. Anything with health, legal or client risk stays in full review.",
    },
    {
      q: "Do I need a podcast to use this?",
      a: "No. A recorded training, a client workshop or a weekly talk works the same way. The trigger is the recording, not the format.",
    },
  ],
  related: {
    services: ["ai-automation", "email-marketing"],
    cases: [
    "health-creator-content-engine",
    "solo-newsletter-rhythm",
  ],
    guides: [
    "ai-automation-small-business",
    "how-to-write-an-sop",
  ],
    integrations: [
    "n8n",
  ],
    workflows: ["weekly-newsletter", "email-program", "weekly-ads-report"],
  },
};

export default workflow;
