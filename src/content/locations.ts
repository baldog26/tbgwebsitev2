import type { EntryInput } from "./types";

/**
 * Location pages. No street address, phone number or prices.
 * The construction case is Texas-relevant (Payday Law research) but the client is not claimed to be in Austin.
 */
export const locations: EntryInput[] = [
  {
    kind: "location",
    slug: "austin",
    title: "AI Automation Consultant in Austin, TX",
    description:
      "AI automation consultant in Austin, Texas for 5 to 30 person service businesses. We build systems in your tools and train your team. Apply for a Leak Review.",
    h1: "AI automation and operations consultant in Austin",
    eyebrow: "Austin, Texas",
    intro:
      "TBG is based in Austin, Texas. My team and I build AI automation and operations systems for 5 to 30 person service businesses, so work stops waiting on the founder. We can meet in person in Austin or on Zoom.",
    name: "Austin",
    summary:
      "An Austin-based AI automation and operations consultant for growing service businesses. In-person Leak Reviews in Austin, and on-site implementation anywhere in the US.",
    keywords: {
      primary: "ai automation consultant austin",
      secondary: ["business automation austin", "operations consultant austin", "ai consultant austin texas", "ai automation bulverde"],
    },
    intent: "local",
    updated: "2026-12-21",
    stats: [
      { value: "5 to 30", label: "person teams we build for" },
      { value: "2 to 3 days", label: "on site to implement" },
      { value: "~10 hrs", label: "a week back for a 22-person construction company" },
    ],
    sections: [
      {
        id: "based-in-austin",
        heading: "Based in Austin, building for teams across the US",
        blocks: [
          {
            type: "p",
            text: "It's Thursday afternoon. Your team has questions only you can answer, and a proposal is waiting on your sign-off. None of it is hard. All of it waits on you.",
          },
          {
            type: "p",
            text: "That's the problem I work on. I'm an AI-native business architect, and I help founders get their business to run without them. TBG is based in Austin, and most of our work is remote for service businesses across the US.",
          },
          {
            type: "p",
            text: "I started TBG in 2016 as a one-person shop, and it became a company in 2023. We run TBG on the same systems we sell. In one week, our own system shipped a podcast episode with 6 shorts and an email to 20,900+ subscribers. The same week it sent 35 prospecting emails and 3 client newsletters.",
          },
          {
            type: "p",
            text: "If you're in Austin, the first conversation can happen face to face. The Leak Review happens in person in Austin or on Zoom, whichever is easier for you. It runs about 60 minutes.",
          },
        ],
      },
      {
        id: "on-site-implementation-days",
        heading: "On-site implementation days",
        blocks: [
          {
            type: "p",
            text: "Remote works for most of the build. Getting a system live is different. So for clients anywhere in the US, we travel to you for 2 to 3 days on site with the people who will use what we build.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Collect logins and access.",
                text: "We sit with your stakeholders and gather the accounts and permissions the systems need, in one room and in one sitting.",
              },
              {
                title: "Set the systems up.",
                text: "We turn the approved build on inside your own tools and check each step with the people who run it.",
              },
              {
                title: "Train the team.",
                text: "Your team learns the new process on their own work. Everything is documented, so the knowledge stays after we leave.",
              },
            ],
          },
          {
            type: "p",
            text: "Austin clients get the same on-site days without the flight.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build for Austin businesses",
        blocks: [
          {
            type: "p",
            text: "We build inside the tools your team already uses, from ClickUp and HubSpot to QuickBooks and ServiceTitan. AI handles routine steps and anything unusual goes to the right person. Systems live in your own accounts, documented, so you own them.",
          },
          {
            type: "table",
            head: ["Department", "What we build"],
            rows: [
              ["Sales", "Lead routing · follow-up in your voice · proposal and contract send · pipeline hygiene · call booking · meeting prep briefs"],
              ["Marketing", "Campaign builds · content repurposing · newsletters · short-form clip pipelines · attribution"],
              ["Operations", "Project templates · handoffs · SOP libraries · status dashboards · tool sync"],
              ["Finance", "Invoice follow-up · overdue alerts · weekly revenue snapshots"],
              ["HR", "Hiring pipelines · employee onboarding · PTO · timesheets · compliance portals · training trackers"],
              ["Client success", "Client onboarding · kickoff · health check-ins · renewal reminders"],
              ["Content", "Show notes · blog and newsletter from a recording · publishing calendars"],
              ["Leadership", "Monday briefings · KPI dashboards · weekly scorecards"],
            ],
          },
          {
            type: "p",
            text: "Sales follow-up is where many owners feel the leak first, and our [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation) work starts there. Operations handoffs are the core of our [business process automation](/services/business-process-automation) work.",
          },
          {
            type: "p",
            text: "If you want to see where AI fits first, start with our [AI automation services](/services/ai-automation) page.",
          },
        ],
      },
      {
        id: "who-its-for",
        heading: "Who it's for in Austin and Central Texas",
        blocks: [
          {
            type: "p",
            text: "We work with growing, established service businesses of about 5 to 30 people where work still waits on one person, usually the founder. In Austin and Central Texas, including Bulverde and the Hill Country, that often looks like:",
          },
          {
            type: "list",
            items: [
              "Agencies",
              "Professional services firms",
              "Clinics and practices",
              "Construction companies and trades, see [automation for construction companies](/industries/construction-contractors)",
              "Home services businesses, see [automation for home services businesses](/industries/home-services)",
            ],
          },
          {
            type: "p",
            text: "A quick test: count how many requests reached you last week that someone else could have handled with the right system. If it's more than a handful, there's a leak worth fixing.",
          },
        ],
      },
      {
        id: "proof-from-a-texas-build",
        heading: "Proof from a Texas build",
        blocks: [
          {
            type: "p",
            text: "A 22-person construction company was too big for spreadsheets and too small for ADP. We built an HR portal for PTO and timesheets with job-site checks, plus onboarding forms and a document library.",
          },
          {
            type: "p",
            text: "Research came first, and part of it was Texas-specific: how PTO accrual works under the Texas Payday Law. ID images are never stored. Version 1 was delivered within 30 days, and the portal now gives the HR admin and owner about 10 hours a week back. Read the full [HR portal case study](/work/construction-hr-portal).",
          },
          {
            type: "stats",
            items: [
              { value: "~10 hrs", label: "a week back" },
              { value: "~500 hrs", label: "a year" },
              { value: "30 days", label: "to version 1" },
            ],
          },
        ],
      },
      {
        id: "how-it-works",
        heading: "How it works",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Start with a Leak Review.",
                text: "A free call, in person in Austin or on Zoom, where we walk through how work moves through your team, where it stalls and what to build first.",
              },
              {
                title: "Map every step.",
                text: "We map every step and handoff, with the tool and owner for each. The living map is a deliverable and becomes the build spec.",
              },
              {
                title: "Build inside your tools.",
                text: "Automations and AI agents you approve, built inside your tools. You see a working preview first.",
              },
              {
                title: "Launch in your accounts.",
                text: "The systems go live in your accounts and your team gets trained. Everything is documented. This is where the on-site days usually land.",
              },
              {
                title: "Run it with optional support.",
                text: "Ongoing support if you want it, to keep systems current as the business grows.",
              },
            ],
          },
        ],
      },
      {
        id: "two-ways-to-work",
        heading: "Two ways to work together",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Fixed fee project.",
                text: "Scoped after the Leak Review, for a defined build with a clear finish line.",
              },
              {
                lead: "Fractional team.",
                text: "Ongoing monthly support, like a fractional operations team without the hire. We keep your systems current and add a new system each month. More on [fractional operations](/services/fractional-operations).",
              },
            ],
          },
          { type: "cta", variant: "leak-review", src: "location-austin" },
        ],
      },
    ],
    faqs: [
      {
        q: "Do you work with businesses outside Austin?",
        a: "Yes. TBG is based in Austin, Texas, but most of our work is remote for service businesses across the US. When it helps, we travel to you for on-site implementation days.",
      },
      {
        q: "Do you come on site?",
        a: "Yes. The Leak Review can happen in person in Austin or on Zoom. For implementation, we travel to clients anywhere in the US for 2 to 3 days on site with the stakeholders.",
      },
      {
        q: "What happens during on-site implementation days?",
        a: "We spend 2 to 3 days with your stakeholders. We collect logins and access first. Then we set the systems up inside your own tools and train your team on them. Everything is documented so your team owns it after we leave.",
      },
      {
        q: "Do you work with businesses in Bulverde?",
        a: "Yes. We work with businesses in Bulverde and across Central Texas. The Leak Review happens on Zoom or in person in Austin, and implementation days happen on site at your business.",
      },
      {
        q: "Do you work in Spanish?",
        a: "Yes. I speak Spanish fluently, so conversations and team training can happen in Spanish when that works better for your people.",
      },
      {
        q: "How do we start working with an Austin automation consultant?",
        a: "Apply for a Leak Review. It's a short application, and if it's a fit you'll pick a call time right after, in person in Austin or on Zoom.",
      },
    ],
    related: {
      services: ["ai-automation", "business-process-automation", "fractional-operations"],
      industries: ["construction-contractors", "home-services"],
      cases: ["construction-hr-portal"],
      guides: ["founder-dependent-business"],
    },
  },
];
