/** Homepage "Operations rebuilt as software" examples, ported from home-system-examples.ts. Sample data, not a real client. */
export type SystemKind = "leads" | "onboarding" | "briefing" | "content" | "people";
export type SystemEvent = { time: string; text: string; tag: "Automated" | "AI" | "Person" };
export type SystemExample = {
  kind: SystemKind;
  name: string;
  title: string;
  problem: string;
  benefit: string;
  events: SystemEvent[];
  stats: Array<[string, string]>;
  /** Service page that explains this kind of system. */
  service: { href: string; label: string };
};

export const systemExamples: SystemExample[] = [
  {
    kind: "leads", name: "Lead follow-up", title: "A new lead on a Monday morning",
    problem: "New inquiries wait because follow-up depends on someone remembering.",
    benefit: "Your sales lead talks to ready-to-buy prospects, not a list of unanswered inquiries.",
    events: [
      { time: "9:14 AM", text: "Website inquiry received: Sample lead 01, requesting a quote for 3 properties.", tag: "Automated" },
      { time: "9:14 AM", text: "Logged in the CRM. Source: website. Tagged: commercial, 3 properties.", tag: "Automated" },
      { time: "9:15 AM", text: "First reply sent in your voice with a link to book a call.", tag: "AI" },
      { time: "9:15 AM", text: "Flagged to your sales lead: high-value inquiry, 3 properties.", tag: "Person" },
      { time: "11:40 AM", text: "Sample lead 01 booked Wednesday at 2 PM. Pipeline updated.", tag: "Automated" },
    ],
    stats: [["First reply", "1 minute"], ["Manual admin", "0 minutes"], ["Next step", "Call booked"]],
    service: { href: "/services/crm-lead-follow-up-automation", label: "How CRM and lead follow-up automation works" },
  },
  {
    kind: "onboarding", name: "Client onboarding", title: "A new client signs on a Tuesday",
    problem: "Every client starts differently when onboarding lives in one person's head.",
    benefit: "Your ops manager gets a ready-to-run project and only the exceptions that need a person.",
    events: [
      { time: "2:05 PM", text: "Deal marked won: Sample account 02. Contract and intake form sent.", tag: "Automated" },
      { time: "4:30 PM", text: "Contract signed and intake submitted. Required information checked.", tag: "Automated" },
      { time: "4:31 PM", text: "Project created with 12 tasks and owners assigned. Welcome email sent in your voice.", tag: "AI" },
      { time: "4:32 PM", text: "Logo files missing. Only that exception goes to your account lead.", tag: "Person" },
      { time: "Wed 9 AM", text: "Missing files received. Kickoff booked for Thursday at 10 AM.", tag: "Automated" },
    ],
    stats: [["Kickoff booked", "Next morning"], ["Manual setup", "0 minutes"], ["Tasks assigned", "12"]],
    service: { href: "/services/business-process-automation", label: "How business process automation works" },
  },
  {
    kind: "briefing", name: "The Monday briefing", title: "The Monday report, ready before your team is",
    problem: "Someone rebuilds the weekly report from four tools, and it arrives late.",
    benefit: "Your team sees where the business stands and who needs to act without chasing updates.",
    events: [
      { time: "6:00 AM", text: "Numbers pulled from the CRM, project tool and invoices.", tag: "Automated" },
      { time: "6:02 AM", text: "Plain English summary: 14 new leads, 6 calls booked, 11 of 13 projects on track.", tag: "AI" },
      { time: "6:02 AM", text: "Flagged: Sample invoice 04 is 15 days overdue.", tag: "AI" },
      { time: "6:03 AM", text: "Missing kickoff for Sample account 03 sent to your sales lead.", tag: "Person" },
      { time: "7:00 AM", text: "Briefing delivered to your team by email and Slack, with actions assigned.", tag: "Automated" },
    ],
    stats: [["Report ready", "7:00 AM"], ["Manual assembly", "0 minutes"], ["Items to act on", "2"]],
    service: { href: "/services/ai-agents", label: "How AI agents work for your team" },
  },
  {
    kind: "content", name: "Content system", title: "One recording, a week of content",
    problem: "Good recordings sit unpublished while your team copies them into every format.",
    benefit: "Your content lead reviews the drafts while the system handles the repurposing and handoffs.",
    events: [
      { time: "10:00 AM", text: "Sample episode 01 uploaded: a conversation about better project handoffs.", tag: "Automated" },
      { time: "10:02 AM", text: "Transcript and key moments extracted from the recording.", tag: "AI" },
      { time: "10:08 AM", text: "Blog, newsletter and show notes drafted in your voice.", tag: "AI" },
      { time: "10:12 AM", text: "3 short clips prepared with captions. Drafts routed to your content lead.", tag: "Automated" },
      { time: "11:00 AM", text: "Your content lead approves the drafts. Publishing calendar updated.", tag: "Person" },
    ],
    stats: [["Recording in", "1 episode"], ["Drafts out", "6 pieces"], ["Final approval", "Content lead"]],
    service: { href: "/services/ai-automation", label: "How AI automation works" },
  },
  {
    kind: "people", name: "HR and people portal", title: "People admin, without the paper chase",
    problem: "Time off, timesheets and onboarding paperwork scatter across messages and spreadsheets.",
    benefit: "Your HR admin works from one queue, with approvals routed to the right team lead.",
    events: [
      { time: "8:00 AM", text: "Sample team member 07 submits time off in the people portal.", tag: "Automated" },
      { time: "8:01 AM", text: "Request routed to their team lead, with the team calendar attached.", tag: "Automated" },
      { time: "8:15 AM", text: "Team lead approves. Calendar and time-off balance updated.", tag: "Person" },
      { time: "8:30 AM", text: "Timesheets checked against sample job sites. Missing entry flagged to HR.", tag: "Automated" },
      { time: "9:00 AM", text: "New-hire forms and training tasks collected in one onboarding checklist.", tag: "Automated" },
    ],
    stats: [["Admin queue", "One portal"], ["Manual routing", "0 minutes"], ["Approval", "Team lead"]],
    service: { href: "/services/hr-onboarding-automation", label: "How HR and onboarding automation works" },
  },
];
