import type { WorkflowInput } from "../types";

const workflow: WorkflowInput = {
  source: "curated",
  category: "sales-outbound",
  tags: ["meetings", "reminders", "no-shows", "calendly"],
  sourceCredit: {
    name: "Calendly Help: Automations overview",
    url: "https://calendly.com/help/automations-overview",
  },
  slug: "meeting-no-show-reminders",
  title: "Meeting No-Show Reminder Workflow",
  description:
    "Meeting no-show reminder workflow: send reminders, ask invitees to reconfirm, thank them after the call and email a reschedule link if they miss it. Apply.",
  h1: "Meeting no-show reminder workflow from booking to reschedule",
  eyebrow: "Sales workflow",
  intro:
    "A call is booked, then the hour arrives and the invitee is gone. This curated workflow sends reminders before the meeting, asks the invitee to reconfirm, follows up after the call and emails a reschedule note when a no-show is marked.",
  name: "Meeting no-show reminders",
  summary:
    "Remind invitees before the call, ask them to tap that they are attending, follow up after the meeting and send a reschedule email when a no-show is marked.",
  keywords: {
    primary: "meeting no-show reminder workflow",
    secondary: ["meeting reminder workflow", "calendly no show", "reconfirm meeting attendance"],
  },
  updated: "2026-12-30",
  published: "2026-12-30",
  problem:
    "Booked calls still no-show because nobody confirmed. The owner holds the slot, the invitee forgets, and the reschedule email waits until someone notices the empty Zoom room. The pipeline looks full on Monday and thin by Friday.",
  problemPoints: [
    {
      lead: "No reminder before the call.",
      text: "The booking confirmation went out days ago. Nothing landed the morning of the meeting.",
    },
    {
      lead: "No reconfirm.",
      text: "The invitee never tapped that they were coming, so you find out at the start time.",
    },
    {
      lead: "No path after a miss.",
      text: "A no-show is marked, and the reschedule email still waits on a person.",
    },
  ],
  howItRuns: [
    {
      title: "Start when a new event is booked",
      text: "Calendly Help lists new event is booked as a trigger. That is the moment to log the meeting and set the later reminders.",
    },
    {
      title: "Remind before the event starts",
      text: "Before the event starts, send a reminder by Gmail or SMS. Zoom can be the room if the call happens there.",
    },
    {
      title: "Ask the invitee to reconfirm",
      text: "Calendly Help on reconfirming meetings describes a message where the invitee taps Yes, I'm attending. Confirmed meetings show that status to the host.",
    },
    {
      title: "Follow up when the event ends",
      text: "When the event ends, send a thank-you and the next step. HubSpot or HighLevel can log the outcome on the contact.",
    },
    {
      title: "Handle cancel and no-show",
      text: "Calendly triggers also include event is canceled and no-show marked. When a no-show is marked, send a reschedule email. Invitees marked as no-shows get the no-show path, not the thank-you.",
    },
  ],
  tools: [
    "Calendly for the booking and the Automations that fire on each trigger",
    "Gmail for reminder, reconfirm, thank-you and reschedule email",
    "SMS if you also send the reminder or reconfirm by text",
    "Zoom if the meeting itself happens there",
    "HubSpot or HighLevel to log whether the invitee attended, canceled or no-showed",
  ],
  stack: [
    "Calendly",
    "Gmail",
    "SMS",
    "Zoom",
    "HubSpot",
    "HighLevel",
  ],
  steps: [
    {
      title: "List last month's booked calls",
      text: "Mark attended, canceled and no-show. Use initials, not invitee names.",
    },
    {
      title: "Write the reminder and the reconfirm",
      text: "Keep both short. The reconfirm should make Yes, I'm attending the obvious tap.",
    },
    {
      title: "Write the thank-you and the reschedule note",
      text: "The thank-you names the next step. The reschedule note goes only when a no-show is marked.",
    },
    {
      title: "Log the outcome",
      text: "Put attended, canceled or no-show on the contact in HubSpot or HighLevel so follow-up does not start from memory.",
    },
  ],
  numberToCheck: {
    value: "No-shows",
    label: "booked calls last month where the invitee never joined",
    text: "Count last month's booked calls. How many no-showed, and how many of those got a reschedule email without you writing it? If misses still wait on you, the reminder path is not closed.",
  },
  proof: [
    {
      href: "/guides/lead-follow-up-automation",
      label: "lead follow-up automation guide",
      text: "Reminders and the handoff after a booked call sit next to the cadence in the",
    },
    {
      href: "/services/crm-lead-follow-up-automation",
      label: "CRM and lead follow-up automation",
      text: "If you want reminders and no-show follow-up built with the CRM, that work sits under",
    },
    {
      href: "/services/ai-automation",
      label: "AI automation services",
      text: "If you want the reminder path built in the tools you already use, that work sits under",
    },
  ],
  faqs: [
    {
      q: "What is a meeting no-show reminder workflow?",
      a: "It sends reminders before a booked call, asks the invitee to reconfirm, follows up after the meeting ends and emails a reschedule note when a no-show is marked. A person still runs the call.",
    },
    {
      q: "Is this a TBG client build?",
      a: "No. This entry is curated from Calendly Help on Automations. The source is credited on the page. TBG builds are marked Built by TBG.",
    },
    {
      q: "How does meeting reconfirmation work?",
      a: "Calendly Help describes a reconfirm message where the invitee taps Yes, I'm attending in the email, or uses the confirmation link in a text. The host can see which meetings are confirmed.",
    },
    {
      q: "Which Calendly triggers does this workflow use?",
      a: "The credited Automations overview lists new event is booked, before event starts, event ends, event is canceled and no-show marked. Those are the moments this reminder path uses.",
    },
    {
      q: "Should a no-show still get the thank-you email?",
      a: "No. Calendly Help says invitees marked as no-shows get no-show Automations, and they do not get other post-meeting Automations such as thank-you emails.",
    },
  ],
  related: {
    services: ["crm-lead-follow-up-automation", "ai-automation"],
    cases: [],
    guides: ["lead-follow-up-automation", "founder-led-sales"],
    integrations: ["hubspot"],
    workflows: ["lead-follow-up", "meeting-prep-brief", "google-review-requests", "sop-from-a-recording"],
  },
};

export default workflow;
