import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "tbg",
  category: "ops-automation",
  tags: ["founder", "task log", "systems", "bottleneck"],
  slug: "map-what-waits",
  title: "Map What Waits on You This Week",
  description: "Map what waits on you: a two-week task log, a build list and the first system to document or automate. Copy the prompt and apply for a Leak Review today.",
  h1: "Map what waits on you before you automate anything",
  eyebrow: "Owner workflow",
  intro: "If the business stops when you stop, start with a log, not a tool. Write down every task that waited on you for two weeks, then turn that log into a build list.",
  name: "Map what waits on you",
  summary: "Keep a two-week log of work that waited on you, then turn it into a build list of systems to document, automate or hand off.",
  keywords: {
    primary: "map what waits on you",
    secondary: ["founder dependent business", "two week task log", "founder bottleneck"],
  },
  updated: "2026-12-23",
  published: "2026-12-23",
  problem: "A founder-dependent business is one where the work waits on one person. Quotes sit until you price them. New clients wait for your welcome. The team checks with you before anything important goes out. Hiring often moves the dependency around. Now five people wait on you instead of one.",
  howItRuns: [
    {
      title: "Log for two weeks",
      text: "Every time work waits on you, write the task, how long it took and who could have owned it.",
    },
    {
      title: "Group the log",
      text: "Sales follow-up, onboarding, reporting, approvals. The groups become the build list.",
    },
    {
      title: "Pick the costliest three",
      text: "Start with the tasks that took the most of your week and follow the same steps each time.",
    },
    {
      title: "Choose the first move",
      text: "Document it, automate it, add AI with a person reviewing, or hand it off. One move, then the next.",
    },
  ],
  tools: [
    "Google Sheets, Notion or a notes app for the two-week log",
    "Claude or ChatGPT to sort the log, with no client names",
    "The tools the work already lives in, once you pick the first build",
  ],
  stack: [
    "Google Sheets",
    "Notion",
    "Claude",
    "ChatGPT",
  ],
  prompt: {
    label: "Two-week task log to build list",
    text: "I own a __________ business with __ people. For two weeks I wrote down every task that waited on me. I want to turn this log into a build list of systems that take me out of the loop. For each task, tell me: how often it happened, roughly how long it took me, whether it follows the same steps every time, and who on my team could own it with a written process. Then give me: the tasks grouped into 4 to 6 categories, the 3 that cost me the most time, and for each of those a first step (document it, automate it, add AI with a person reviewing, or hand it off). If anything in my list is unclear, ask me before you answer.\n\n[paste your task log here]",
  },
  numberToCheck: {
    value: "2 weeks",
    label: "of tasks that waited on you, counted before you buy a tool",
    text: "Name the three people whose two-week vacation would hurt most. What each of them does by hand is your build list. If one of those names is yours, start there. Then count the hours those tasks took in the last two weeks.",
  },
  proof: [
    {
      href: "/guides/founder-dependent-business",
      label: "founder dependent business guide",
      text: "The full path from founder-dependent to system-run is in the",
    },
    {
      href: "/desk",
      label: "Off Your Desk playbook",
      text: "The five core systems and a leak tally are in the free",
    },
    {
      href: "/how-it-works",
      label: "how it works",
      text: "If you want the map done with you, the Leak Review and living map are described on",
    },
  ],
  faqs: [
    {
      q: "Why map before automating?",
      a: "If nobody can write down the steps, a tool will invent its own. Two weeks of notes show what actually waits on you, which is rarely the thing you would have guessed.",
    },
    {
      q: "What if I already have a team?",
      a: "Hiring often moves the wait from you to a manager. Log what still comes back to you: handoffs, reporting, onboarding and approvals.",
    },
    {
      q: "How long should the log run?",
      a: "Two weeks is enough to catch the weekly repeats without turning the log into a second job. Include the small tasks. They add up.",
    },
    {
      q: "What do I do with the top item?",
      a: "If it is sales follow-up, use the lead follow-up workflow. If it is new clients waiting, use client onboarding. Document first if the steps still change every time.",
    },
  ],
  related: {
    services: ["fractional-operations", "business-process-automation", "ai-automation"],
    cases: [
    "construction-hr-portal",
    "training-business-ecosystem",
  ],
    guides: [
    "founder-dependent-business",
    "ai-automation-small-business",
    "how-to-write-an-sop",
  ],
    workflows: ["first-ai-workflow", "lead-follow-up", "founder-led-sales"],
  },
};

export default workflow;
