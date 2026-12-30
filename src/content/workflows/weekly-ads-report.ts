import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "curated",
  category: "ads",
  tags: ["ads", "reporting", "google ads", "weekly"],
  sourceCredit: {
    name: "Google Ads Help: schedule report emails",
    url: "https://support.google.com/google-ads/answer/6201327?hl=en",
  },
  slug: "weekly-ads-report",
  title: "Weekly Ads Report Workflow by Email",
  description:
    "Weekly ads report workflow: save a campaign report, schedule it to email each week and read the numbers without opening the ads account midweek. Apply today.",
  h1: "Weekly ads report workflow that lands in email on a set day",
  eyebrow: "Ads workflow",
  intro:
    "Someone opens the ads account midweek, copies a few numbers and still cannot say what changed. This curated workflow saves one report and emails it on a schedule.",
  name: "Weekly ads report",
  summary:
    "Save one campaign report, schedule it to email each week and read the numbers without opening the ads account midweek.",
  keywords: {
    primary: "weekly ads report workflow",
    secondary: ["google ads scheduled report", "weekly ad performance email", "ads reporting workflow"],
  },
  updated: "2026-12-30",
  published: "2026-12-30",
  problem:
    "Ad numbers live inside the ads account. The owner checks when something feels off, not on a rhythm. By the time a weak campaign is obvious, the week is already spent.",
  howItRuns: [
    { title: "Build one report", text: "Google Ads Help describes Report editor: pick a table, add a dimension such as campaigns, and add the metrics you actually read." },
    { title: "Save it", text: "Save the report so the same columns come back next week. A new layout every Monday is how the habit dies." },
    { title: "Schedule the email", text: "Google Ads can email a saved report to account users on a daily or weekly schedule, as CSV or XML." },
    { title: "A person reads it", text: "The email is the briefing. Pausing a campaign or changing spend stays with a person." },
  ],
  tools: [
    "Google Ads Report editor, if that is where the campaigns run",
    "Meta Ads if the spend also lives there",
    "Gmail for the scheduled report",
    "Google Sheets if you need to combine the export with other numbers",
  ],
  stack: [
    "Google Ads",
    "Meta",
    "Gmail",
    "Google Sheets",
  ],
  steps: [
    { title: "Choose the columns you will actually read", text: "Campaign, plus the few metrics you use to decide. Leave the rest off the first version." },
    { title: "Set the date range to last week", text: "A weekly report should cover a finished week, not a moving partial day." },
    { title: "Schedule the email", text: "Pick the day and the people who already have access to the account." },
    { title: "Read it at the same hour", text: "If the report arrives and nobody opens it, the workflow is not done." },
  ],
  numberToCheck: {
    value: "Report day",
    label: "whether last week's ads numbers arrived without anyone opening the ads account",
    text: "Ask one question: did last week's campaign numbers show up on a set day, or did someone have to go looking? If they had to go looking, the report still waits on a person.",
  },
  proof: [
    {
      href: "/workflows/monday-briefing",
      label: "Monday briefing workflow",
      text: "A weekly ads email can feed the same rhythm as the",
    },
    {
      href: "/services/ai-automation",
      label: "AI automation services",
      text: "If you want reporting pulled into one Monday note, that work sits under",
    },
  ],
  faqs: [
    {
      q: "What is a weekly ads report workflow?",
      a: "It saves one campaign report and emails it on a schedule. The owner reads a finished week instead of opening the ads account whenever something feels off.",
    },
    {
      q: "Is this a TBG client build?",
      a: "No. This entry is curated from Google Ads Help on creating and scheduling reports. The source is credited on the page.",
    },
    {
      q: "Does Google Ads email the report by itself?",
      a: "Yes. Google Ads Help says a saved report can be emailed to account users on a daily or weekly schedule, as CSV or XML.",
    },
    {
      q: "Should the report change spend on its own?",
      a: "No. The email is the briefing. A person decides whether to pause a campaign or change budget.",
    },
  ],
  related: {
    services: ["ai-automation", "fractional-operations"],
    cases: [],
    guides: [
    "ai-automation-small-business",
  ],
    workflows: ["monday-briefing", "content-system"],
  },
};

export default workflow;
