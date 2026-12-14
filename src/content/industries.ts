import type { EntryInput } from "./types";

export const industries: EntryInput[] = [
  {
    kind: "industry",
    slug: "health-wellness-practices",
    title: "Automation for Health and Wellness Practices",
    description:
      "Automation for health and wellness practices: intake reminders, no-show follow-up and rebooking built inside your scheduling tools. Apply for a Leak Review.",
    h1: "Practice automation that gives your front desk its day back",
    eyebrow: "Health and wellness practices",
    name: "Health and wellness practices",
    summary:
      "Intake, reminder, no-show and rebooking systems for clinics and wellness practices, built inside the scheduling and email tools you already use.",
    intro:
      "If your front desk spends the morning chasing intake forms and the afternoon calling no-shows, work is leaking. We build automations and AI steps that handle the routine part inside the systems you already run, so your staff can stay with the people in the room.",
    keywords: {
      primary: "automation for health and wellness practices",
      secondary: ["medical practice automation", "wellness clinic automation", "practice front desk automation"],
    },
    intent: "commercial",
    updated: "2026-12-11",
    sections: [
      {
        id: "where-work-leaks",
        heading: "Where work leaks in a practice",
        blocks: [
          {
            type: "p",
            text: "It's 7:52 on a Monday. The phone is already ringing, two new clients haven't finished their intake forms, and someone has to call yesterday's no-shows before the first appointment walks in. The person doing all of that is usually the same person checking people in.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Intake that arrives half done.",
                text: "Forms come back missing a page, or not at all, and staff chase them by text and phone the morning of the visit.",
              },
              {
                lead: "No-shows nobody follows up on.",
                text: "A missed appointment should trigger a reschedule message the same day. In most practices it waits until someone has a free minute, which never comes.",
              },
              {
                lead: "Reminders that depend on memory.",
                text: "Confirmations go out when the front desk remembers, so the schedule has gaps you discover at 9 a.m.",
              },
              {
                lead: "Clients who drift away.",
                text: "Someone finishes a package and nobody sends the note asking when they'd like to come back.",
              },
            ],
          },
          {
            type: "p",
            text: "Count the minutes your front desk spends on those four jobs in a single day. Multiply by five. That's the number we start with.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build for clinics and wellness practices",
        blocks: [
          {
            type: "p",
            text: "We build by department, starting with whatever costs you the most hours. For most practices that's the front desk and the follow-up.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Client success.",
                text: "Intake reminders that keep going until the form is done, a welcome sequence before the first visit, and check-ins after it.",
              },
              {
                lead: "Sales.",
                text: "New inquiries routed to the right person within minutes, follow-up written in your voice, and call booking that lands straight on the calendar.",
              },
              {
                lead: "Operations.",
                text: "Daily schedule summaries, handoff checklists between the front desk and practitioners, and an SOP library new staff can learn from.",
              },
              {
                lead: "Finance.",
                text: "Invoice follow-up and overdue alerts so open balances don't sit for months.",
              },
              {
                lead: "Content.",
                text: "If you teach or publish, show notes, blog posts and newsletters made from one recording.",
              },
            ],
          },
          {
            type: "p",
            text: "AI handles the routine steps. Anything unusual, like a billing dispute or a clinical question, goes straight to the right person on your team. See how this works in [AI automation services](/services/ai-automation) and [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation).",
          },
        ],
      },
      {
        id: "tools-and-privacy",
        heading: "Your tools, your permissions",
        blocks: [
          {
            type: "p",
            text: "We build inside what you already use: Mindbody or SimplePractice for scheduling, Calendly for consults, Google Workspace or Microsoft 365, and email tools like Klaviyo or Beehiiv. Your team doesn't learn a new platform. Where two tools don't talk to each other, we connect them with [n8n](/integrations/n8n) or [Zapier](/integrations/zapier) inside your own accounts.",
          },
          {
            type: "callout",
            title: "Patient details",
            text: "We keep patient details out of AI tools and work inside your existing systems' permissions; your compliance team signs off before anything goes live. Our examples and test runs use no patient or client names.",
          },
          {
            type: "p",
            text: "Everything lives in your accounts and is documented, so you own it whether or not we keep working together.",
          },
        ],
      },
      {
        id: "content-proof",
        heading: "Proof from a health and wellness creator",
        blocks: [
          {
            type: "p",
            text: "Our clearest health and wellness proof is on the content side. A holistic health practitioner had a problem plenty of clinicians will recognize: every piece of content depended on him, and clinic hours capped how far he could reach.",
          },
          {
            type: "p",
            text: "We built a weekly podcast in two formats (a 30-minute long episode and a 3-minute quick tip), a clip system that produces 10 to 15 short videos per episode, and a pipeline that turns every recording into two blog posts and two newsletters. SOPs and a lean team handle editing, distribution and promotion. He just shows up to record.",
          },
          {
            type: "stats",
            items: [
              { value: "1M+", label: "followers across TikTok, Instagram, Facebook, YouTube and LinkedIn" },
              { value: "30K+", label: "podcast downloads a month" },
              { value: "25K", label: "email subscribers" },
              { value: "$5K+", label: "sponsorship packages" },
            ],
          },
          {
            type: "p",
            text: "This case covers content, which supports a practice's education and reach. The front desk systems above use the same method: map every step first, then build inside the tools you already have. Full story in the [health creator content engine case study](/work/health-creator-content-engine). I hold an ownership stake in this business.",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How an engagement runs for a practice",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply, then spend about 60 minutes with us on a free discovery call, walking through how a client moves from first inquiry to rebooking and where that stalls.",
              },
              {
                title: "System Map",
                text: "Map every step, handoff, tool and owner from intake to follow-up. The living map becomes the build spec. The System Map is a paid step, and the full fee comes off the Build if you start within 30 days.",
              },
              {
                title: "Build",
                text: "Build the automations and AI steps you approve inside your scheduling, email and calendar tools. You see a working preview first.",
              },
              {
                title: "Launch",
                text: "Go live in your accounts, train the front desk, and document every system.",
              },
              {
                title: "Optional Partner",
                text: "Keep it current with optional ongoing support, or take it from there with your own team.",
              },
            ],
          },
          {
            type: "p",
            text: "Work runs as a fixed fee project scoped after the Leak Review, or as a [fractional operations team](/services/fractional-operations) that keeps systems current and adds a new one each month.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can you automate patient intake for a wellness practice?",
        a: "Yes. We build intake reminders and follow-up inside the scheduling and form tools you already use, so forms get finished before the visit. Patient details stay inside your existing systems' permissions and out of AI tools, and your compliance team signs off before launch.",
      },
      {
        q: "How do you handle HIPAA and patient privacy?",
        a: "We keep patient details out of AI tools and work inside your existing systems' permissions; your compliance team signs off. We don't make compliance claims on your behalf, so the review and the final call stay with your team.",
      },
      {
        q: "Do you work with Mindbody and SimplePractice?",
        a: "Both are on the list of tools we build inside, along with Calendly, Google Workspace, Microsoft 365 and common email platforms. If two of your tools don't talk to each other, we connect them through their APIs or an automation platform in your own account.",
      },
      {
        q: "Will automation make our practice feel less personal?",
        a: "Routine messages go out on time and in your voice, and anything unusual goes to a person on your team. The point is more time for the people in front of you, because reminders and follow-ups stop depending on someone's memory.",
      },
      {
        q: "What does the Leak Review cover for a practice?",
        a: "It's a free discovery call, about 60 minutes on Zoom or in person in Austin, where we walk through how clients move from first inquiry to rebooking and where that stalls.",
      },
    ],
    related: {
      services: ["ai-automation", "crm-lead-follow-up-automation", "fractional-operations"],
      cases: ["health-creator-content-engine"],
      integrations: ["n8n", "zapier"],
      guides: ["automate-client-onboarding"],
    },
    cta: {
      heading: "Find the leaks at your front desk",
      text: "Apply for a Leak Review. We'll walk through intake and follow-up with you and show you what to build first.",
    },
  },
  {
    kind: "industry",
    slug: "construction-contractors",
    title: "Automation for Construction Companies",
    description:
      "Automation for construction companies: timesheets with job-site checks, change orders, subcontractor paperwork and HR in your tools. Apply for a Leak Review.",
    h1: "AI for construction companies, starting with the paperwork",
    eyebrow: "Construction and trades",
    name: "Construction contractors",
    summary:
      "Timesheet, change order, subcontractor paperwork and HR systems for construction companies with about 5 to 30 people, built inside your tools.",
    intro:
      "Your crews finish the work. The office drowns in what comes after: timesheets, change orders, subcontractor paperwork and new-hire forms. We build systems that move that paper for you inside the tools you already use, and we've done it for a 22-person construction company.",
    keywords: {
      primary: "automation for construction companies",
      secondary: ["ai for construction companies", "construction automation", "contractor HR automation"],
    },
    intent: "commercial",
    updated: "2026-12-11",
    stats: [
      { value: "~10 hrs", label: "back each week for a 22-person contractor" },
      { value: "~500 hrs", label: "a year, with no new hire" },
      { value: "30 days", label: "to version 1 of their HR portal" },
      { value: "22", label: "employees using it today" },
    ],
    sections: [
      {
        id: "where-work-leaks",
        heading: "Where work leaks in a construction company",
        blocks: [
          {
            type: "p",
            text: "Friday afternoon. The HR admin is matching paper timesheets against job-site schedules, the owner is approving PTO from a text thread, and a change order from Tuesday still isn't signed. Payroll closes Monday.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Timesheets from the field.",
                text: "Hours come in on paper, in texts or in a spreadsheet someone forgot to share, and nobody can confirm who was actually on which site.",
              },
              {
                lead: "Change orders.",
                text: "Scope changes get agreed on site and written up days later, if at all. That's margin walking out the gate.",
              },
              {
                lead: "Subcontractor paperwork.",
                text: "Insurance certificates, W-9s and signed agreements live in inboxes. When one expires, nobody knows until it matters.",
              },
              {
                lead: "HR that outgrew spreadsheets.",
                text: "Onboarding forms, signed documents and time off all run through one or two people by hand.",
              },
            ],
          },
          {
            type: "p",
            text: "A lot of contractors with 5 to 30 people sit in the same gap: too big for spreadsheets, too small for ADP. That's where we work.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build for contractors",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "HR.",
                text: "Timesheets with job-site checks, PTO requests and approvals, onboarding forms, signed documents and training trackers. More on [employee onboarding automation](/services/hr-onboarding-automation).",
              },
              {
                lead: "Operations.",
                text: "Project templates, handoffs from estimating to the field, change order forms that route for signature, and status dashboards.",
              },
              {
                lead: "Finance.",
                text: "Invoice follow-up, overdue alerts and a weekly revenue snapshot the owner reads on Monday.",
              },
              {
                lead: "Sales.",
                text: "Lead routing and follow-up in your voice, so bids don't go cold while you're on a job.",
              },
              {
                lead: "Leadership.",
                text: "A Monday briefing with open change orders and expiring subcontractor documents.",
              },
            ],
          },
          {
            type: "p",
            text: "We build inside your existing tools, including Procore, QuickBooks, Gusto, and Google Workspace or Microsoft 365. Where two don't connect, we bridge them in your own account with [n8n](/integrations/n8n) or custom code. The approach is the same one behind our [business process automation](/services/business-process-automation) work.",
          },
        ],
      },
      {
        id: "construction-hr-portal-proof",
        heading: "Proof: an HR portal for a 22-person construction company",
        blocks: [
          {
            type: "p",
            text: "A 22-person construction company ran time off, timesheets, onboarding forms and signed documents through the HR admin and the owner by hand. Too big for spreadsheets, too small for ADP.",
          },
          {
            type: "p",
            text: "We researched before building: I-9 rules, compliant e-signatures under ESIGN and UETA, and Texas PTO accrual under the Payday Law. ID images are never stored. Then we built PTO, timesheets with job-site checks, onboarding forms, a document library and an admin area to view, approve or reject each form. PTO alerts fail loudly instead of silently.",
          },
          {
            type: "p",
            text: "Version 1 was delivered within 30 days. It went live May 20, 2026 for 18 employees, and 22 people use it today. It's handed over to the client's own account.",
          },
          {
            type: "stats",
            items: [
              { value: "~10 hrs a week", label: "back: about 8 for the HR admin, 2 to 3 for the owner" },
              { value: "~500 hrs a year", label: "returned with no new hire" },
            ],
          },
          {
            type: "p",
            text: "Read the full [construction HR portal case study](/work/construction-hr-portal).",
          },
        ],
      },
      {
        id: "on-site-implementation",
        heading: "On site in Austin, or wherever your crews are",
        blocks: [
          {
            type: "p",
            text: "We're based in Austin, Texas, and work with companies across the country, mostly remote. When a rollout needs people in the room, we travel: 2 to 3 days on site with your stakeholders to collect logins and access, set the systems up and train the team.",
          },
          {
            type: "p",
            text: "Training happens with the people who'll use the system. The first Friday on new timesheets shouldn't be the first time a foreman sees them.",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How an engagement runs for a contractor",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply, then spend about 60 minutes with us on a free discovery call, on Zoom or in person in Austin, walking through how hours, paperwork and approvals move from the job site to the office.",
              },
              {
                title: "System Map",
                text: "Map every step, handoff, form and owner. The living map is a deliverable and becomes the build spec. The System Map is a paid step, and the full fee comes off the Build if you start within 30 days.",
              },
              {
                title: "Build",
                text: "Build the systems you approve inside your tools. You see a working preview before anything goes live.",
              },
              {
                title: "Launch",
                text: "Go live in your accounts, train the office and the crews, and document everything.",
              },
              {
                title: "Optional Partner",
                text: "Add optional ongoing support that keeps systems current and adds a new one each month.",
              },
            ],
          },
          {
            type: "p",
            text: "Choose a fixed fee project scoped after the Leak Review, or [fractional operations](/services/fractional-operations) support for ongoing work without another hire.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What should a construction company automate first?",
        a: "Start where the hours pile up. For the 22-person contractor we worked with, that was timesheets, PTO and onboarding paperwork, and automating them gave back about 10 hours a week with no new hire.",
      },
      {
        q: "Do you work with Procore?",
        a: "Procore is one of the tools we build inside. We connect it to your accounting and HR tools through APIs, webhooks or an automation platform in your own account, and we document every connection.",
      },
      {
        q: "Is it safe to automate employee documents?",
        a: "We design around what shouldn't be stored. In our construction HR portal, ID images are never stored and e-signatures follow ESIGN and UETA rules. Routine steps run on their own, and anything unusual goes to a person for review.",
      },
      {
        q: "Can you come on site to set it up?",
        a: "Yes. We're based in Austin and travel for implementation: 2 to 3 days on site with your stakeholders to collect access, set up the systems and train the team. Most of the remaining work happens remotely.",
      },
      {
        q: "How long does a construction automation project take?",
        a: "Scope is set after the Leak Review, so timelines vary. For reference, version 1 of the construction HR portal was delivered within 30 days and went live for 18 employees.",
      },
    ],
    related: {
      services: ["hr-onboarding-automation", "business-process-automation", "fractional-operations"],
      cases: ["construction-hr-portal"],
      integrations: ["n8n", "zapier"],
      guides: ["automate-employee-onboarding"],
    },
    cta: {
      heading: "Get the office out of the paper",
      text: "Apply for a Leak Review. We'll trace how hours and paperwork move from the job site to payroll and show you what to fix first.",
    },
  },
  {
    kind: "industry",
    slug: "home-services",
    title: "Automation for Home Services Businesses",
    description:
      "Automation for home services businesses: dispatch updates, quote follow-up and review requests built inside ServiceTitan or Jobber. Apply for a Leak Review.",
    h1: "Home services automation for the quotes and reviews that slip",
    eyebrow: "Home services",
    name: "Home services",
    summary:
      "Dispatch updates, quote follow-up, review requests and booking systems for HVAC, plumbing, electrical and other home services teams.",
    intro:
      "A quote nobody follows up on is a job you paid to win and then handed to a competitor. We build quote follow-up and review requests that run on their own inside ServiceTitan, Jobber or whatever you already use, so the office stops chasing and techs stay on jobs.",
    keywords: {
      primary: "automation for home services businesses",
      secondary: ["home services automation", "field service automation", "hvac business automation"],
    },
    intent: "commercial",
    updated: "2026-12-11",
    sections: [
      {
        id: "where-work-leaks",
        heading: "Where work leaks in a home services business",
        blocks: [
          {
            type: "p",
            text: "It's 4:30. A tech just finished a job the customer loved, and nobody will ask for a review. Two quotes from last week are sitting unanswered. The dispatcher is texting customers one at a time that their tech is running late.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Dispatch updates by hand.",
                text: "Every late arrival or schedule change means a call or text from the office.",
              },
              {
                lead: "Quotes that go quiet.",
                text: "Estimates go out and nobody follows up, so the customer books whoever called back first.",
              },
              {
                lead: "Reviews never asked for.",
                text: "The best moment to ask is right after the job. By the time someone remembers, it's gone.",
              },
              {
                lead: "Missed calls and web leads.",
                text: "After-hours inquiries wait until morning, and some customers don't wait at all.",
              },
              {
                lead: "Maintenance plans that lapse.",
                text: "Renewals depend on someone's calendar, so recurring revenue leaks out quietly.",
              },
            ],
          },
          {
            type: "p",
            text: "Pull last month's quotes and count how many never got a second touch. That's the first leak to close.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build for home services teams",
        blocks: [
          {
            type: "p",
            text: "We don't have a home services client case to show you yet. Here's what we'd build, and below it, where the same pattern is already running.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Sales.",
                text: "Lead routing the moment a call or form comes in, quote follow-up in your voice, and call booking. More on [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation).",
              },
              {
                lead: "Operations.",
                text: "Late-arrival texts triggered from the schedule, job handoffs and status dashboards for the office.",
              },
              {
                lead: "Client success.",
                text: "A review request after each completed job, plus check-ins and renewal reminders for maintenance plans.",
              },
              {
                lead: "Finance.",
                text: "Invoice follow-up and overdue alerts so receivables don't age out.",
              },
              {
                lead: "HR.",
                text: "Timesheets and onboarding for new techs.",
              },
            ],
          },
          {
            type: "p",
            text: "AI drafts the routine messages and answers the routine questions. Anything unusual, like an upset customer or a warranty dispute, goes to a person. See how [AI agents for small business](/services/ai-agents) handle that split.",
          },
          {
            type: "p",
            text: "A useful test: if a step happens after every job and follows the same rule each time, it can run without the office. Review requests and quote check-ins pass. Pricing a complicated repair doesn't, so that stays with your team.",
          },
        ],
      },
      {
        id: "tools-you-already-use",
        heading: "Built inside ServiceTitan, Jobber and your other tools",
        blocks: [
          {
            type: "p",
            text: "ServiceTitan and Jobber are on the list of field service tools we build inside. Around them we work with QuickBooks, Google Workspace, Calendly and HighLevel, and we connect anything that doesn't talk natively through [Zapier](/integrations/zapier) or [n8n](/integrations/n8n), in your own accounts.",
          },
          {
            type: "p",
            text: "On a different field service platform? We check its API during the System Map before promising anything.",
          },
        ],
      },
      {
        id: "proof-same-pattern",
        heading: "Where the same pattern is already working",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Field timesheets.",
                text: "A 22-person construction company runs timesheets with job-site checks, PTO and onboarding through one portal. About 10 hours a week came back, with no new hire. Read the [construction HR portal case study](/work/construction-hr-portal).",
              },
              {
                lead: "Routine inquiries.",
                text: "For a growing company, an AI chatbot and email flows now handle 80% of routine inquiries, cutting support costs 30%.",
              },
              {
                lead: "Follow-up nobody has to send.",
                text: "A supplement brand's welcome, abandoned cart, post-purchase and back-in-stock flows run without anyone pressing send. Quote follow-up works the same way. See the [email program case study](/work/supplement-email-program).",
              },
            ],
          },
          {
            type: "p",
            text: "Different industries, same shape: a routine step that used to wait on a person now runs on a rule, and the exceptions still reach someone who can decide.",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How an engagement runs for a home services company",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply, then spend about 60 minutes with us on a free discovery call, walking through how a job moves from first call to paid invoice and where that stalls.",
              },
              {
                title: "System Map",
                text: "Map every step, handoff, tool and owner, from dispatch to review request. The map becomes the build spec. The System Map is a paid step, and the full fee comes off the Build if you start within 30 days.",
              },
              {
                title: "Build",
                text: "Build the follow-up and alerts you approve inside your field service and accounting tools. You see a working preview first.",
              },
              {
                title: "Launch",
                text: "Go live in your accounts, train the office and techs, and document every system.",
              },
              {
                title: "Optional Partner",
                text: "Keep it current with optional ongoing support that adds a new system each month.",
              },
            ],
          },
          {
            type: "p",
            text: "You can start with a fixed fee project scoped after the Leak Review, or bring us on as a fractional operations team. For a broader view of where to begin, read [lead follow-up automation](/guides/lead-follow-up-automation).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What should a home services business automate first?",
        a: "Start with quote follow-up and review requests. They happen when everyone's busy with the next job, and they run on simple rules that are safe to automate.",
      },
      {
        q: "Do you work with ServiceTitan and Jobber?",
        a: "Yes, both are on the list of tools we build inside. We connect them to your accounting and messaging tools through their APIs or an automation platform in your own account, and we document every connection.",
      },
      {
        q: "Have you worked with home services companies before?",
        a: "We don't have a published home services case yet. The closest proof is a 22-person construction company running field timesheets with job-site checks, plus follow-up systems that run without anyone pressing send. The Leak Review is free, so you can judge the fit before committing to anything.",
      },
      {
        q: "Will automated texts annoy my customers?",
        a: "We only automate messages a customer would want, like arrival updates and a single review request after the job. Everything goes out in your voice, and replies come back to a person on your team.",
      },
      {
        q: "Can AI answer after-hours web leads?",
        a: "AI can reply to routine web and text inquiries and offer a booking time. Anything unusual or urgent gets routed to a person. We set those rules with you during the System Map.",
      },
    ],
    related: {
      services: ["crm-lead-follow-up-automation", "ai-agents", "business-process-automation"],
      cases: ["construction-hr-portal", "supplement-email-program"],
      integrations: ["zapier", "n8n"],
      guides: ["lead-follow-up-automation"],
    },
    cta: {
      heading: "Close the quote gap",
      text: "Apply for a Leak Review. We'll look at where jobs and reviews slip after the work is done and show you what to build first.",
    },
  },
  {
    kind: "industry",
    slug: "marketing-agencies",
    title: "Agency Operations Automation and AI Systems",
    description:
      "Agency operations automation for client onboarding, status updates, reporting and scope tracking, built in ClickUp and HubSpot. Apply for a Leak Review.",
    h1: "Automate agency operations so delivery stops waiting on you",
    eyebrow: "Marketing agencies",
    name: "Marketing agencies",
    summary:
      "Client onboarding, status update, reporting and scope tracking systems for marketing agencies with about 5 to 30 people.",
    intro:
      "In a lot of agencies the owner is still the router: every new client and every scope change goes through them. We build the onboarding and reporting systems that let delivery run without you in every thread, inside ClickUp, HubSpot, Slack and the tools you already have.",
    keywords: {
      primary: "agency operations automation",
      secondary: ["marketing agency automation", "agency client onboarding automation", "agency reporting automation"],
    },
    intent: "commercial",
    updated: "2026-12-11",
    sections: [
      {
        id: "where-work-leaks",
        heading: "Where work leaks in an agency",
        blocks: [
          {
            type: "p",
            text: "Monday, 9:15. A client wants to know where their campaign is. The account manager checks ClickUp, then Slack, then asks you. Meanwhile a client who signed Friday still hasn't gotten a kickoff email, and monthly reports are due Wednesday.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Client onboarding.",
                text: "Signed contract to kickoff takes a week of emails, forms and access requests someone sends by hand.",
              },
              {
                lead: "Status updates.",
                text: "Clients ask where things stand because nobody told them first. Each answer costs an account manager twenty minutes of digging.",
              },
              {
                lead: "Reporting.",
                text: "Monthly reports get rebuilt from scratch every time: export, paste, format, write the summary.",
              },
              {
                lead: "Scope creep.",
                text: "Extra requests get done because nobody's tracking them against the contract, and the margin disappears without anyone deciding to give it away.",
              },
              {
                lead: "The founder as router.",
                text: "Approvals and escalations land on you, so delivery waits whenever you're busy selling.",
              },
            ],
          },
          {
            type: "p",
            text: "Add up the hours your account managers spent last week answering 'where are we on this?' That's usually the first leak worth closing.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build for agencies",
        blocks: [
          {
            type: "p",
            text: "We don't have a published agency client case yet, but TBG runs agency-style delivery on its own systems every week. Here's what we build for agencies:",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Client success.",
                text: "Client onboarding from signed contract to kickoff, triggered once: intake form, access checklist, kickoff scheduling and welcome emails. Then health check-ins and renewal reminders. Walk through it in [how to automate client onboarding](/guides/automate-client-onboarding).",
              },
              {
                lead: "Operations.",
                text: "Project templates, handoffs between strategy and delivery, SOP libraries, and status dashboards clients can read without asking.",
              },
              {
                lead: "Leadership.",
                text: "Weekly scorecards and a Monday briefing with every account's status, so you're no longer the one collecting it.",
              },
              {
                lead: "Marketing and content.",
                text: "Campaign builds, newsletters and short-form clip pipelines your team runs for clients.",
              },
              {
                lead: "Sales.",
                text: "Lead routing, proposal and contract send, and follow-up in your voice. More on [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation).",
              },
            ],
          },
          {
            type: "p",
            text: "Scope tracking sits in the middle: every request logged against what the client bought and flagged before the work starts. The system flags it; a person decides.",
          },
        ],
      },
      {
        id: "tools-agencies-use",
        heading: "Built in ClickUp, HubSpot and Slack",
        blocks: [
          {
            type: "p",
            text: "We build inside the tools agencies already run on: [ClickUp](/integrations/clickup), Asana or monday.com for delivery, [HubSpot](/integrations/hubspot) for the pipeline, Slack for conversation, and Google Workspace for files. Connections between them run on n8n or Zapier in your own accounts, documented so your team can maintain them.",
          },
          {
            type: "p",
            text: "If you'd rather see the full method first, [business process automation](/services/business-process-automation) covers how we map and build. Already deep in one tool? Good. We'd rather fix the workspace you have than move your team to a new one mid-quarter.",
          },
        ],
      },
      {
        id: "proof-from-our-own-delivery",
        heading: "Proof from our own agency-style delivery",
        blocks: [
          {
            type: "p",
            text: "We run TBG on the same systems we sell. In one week, TBG's own system shipped a podcast episode, 6 shorts, an email to 20,900+ subscribers, 35 prospecting emails and 3 client newsletters.",
          },
          {
            type: "p",
            text: "The client newsletter pattern is in the [solo newsletter case study](/work/solo-newsletter-rhythm): input Sunday night or Monday morning, built Monday, sent every Tuesday, even when input is late. It has reached 4,450 subscribers with a 55% average open rate, running since March 2025. An agency needs the same rhythm for client deliverables: fixed send days, and a process that ships even when the client's input runs late.",
          },
          {
            type: "p",
            text: "For onboarding at scale, the [training business ecosystem case study](/work/training-business-ecosystem) shows SOPs and systems that let a team onboard members without technical hurdles.",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How an engagement runs for an agency",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply, then spend about 60 minutes with us on a free discovery call, walking through how a client moves from signed contract to monthly report and where that stalls.",
              },
              {
                title: "System Map",
                text: "Map every step, handoff, tool and owner across sales and delivery. The living map becomes the build spec. The System Map is a paid step, and the full fee comes off the Build if you start within 30 days.",
              },
              {
                title: "Build",
                text: "Build the onboarding, status and reporting systems you approve inside your workspace. You see a working preview first.",
              },
              {
                title: "Launch",
                text: "Go live in your accounts, train account managers, and document every system.",
              },
              {
                title: "Optional Partner",
                text: "Keep it current with optional ongoing support that adds a new system each month.",
              },
            ],
          },
          {
            type: "p",
            text: "Pick a fixed fee project scoped after the Leak Review, or a [fractional operations](/services/fractional-operations) arrangement that works like an operations team without the hire.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What agency operations should we automate first?",
        a: "Client onboarding is usually the fastest win, because it's the same steps every time and it sets the tone for the whole account. Status updates and monthly reporting tend to come next.",
      },
      {
        q: "Do you build ClickUp automations for agencies?",
        a: "Yes. We build project templates, automations and dashboards inside your ClickUp workspace and connect it to HubSpot and Slack. Everything is documented and stays in your account.",
      },
      {
        q: "Have you worked with marketing agencies?",
        a: "We don't have a published agency client case yet. TBG runs agency-style delivery on its own systems, including 3 client newsletters in a single week, and the Leak Review is free, so you can judge the fit for yourself.",
      },
      {
        q: "Can automation help with agency scope creep?",
        a: "Yes. Each client request can be logged against what the client bought and flagged before work starts, so the account manager has the conversation early. The system flags it, and a person decides.",
      },
      {
        q: "Will clients know they're getting automated status updates?",
        a: "Updates go out in your voice with real status pulled from your project tool, and any reply goes to a person. The point is that clients stop having to ask where things stand.",
      },
    ],
    related: {
      services: ["business-process-automation", "crm-lead-follow-up-automation", "fractional-operations"],
      cases: ["solo-newsletter-rhythm", "training-business-ecosystem"],
      integrations: ["clickup", "hubspot"],
      guides: ["automate-client-onboarding"],
    },
    cta: {
      heading: "Take yourself out of the middle",
      text: "Apply for a Leak Review. We'll trace how a client moves from contract to report and show you which system to build first.",
    },
  },
  {
    kind: "industry",
    slug: "training-education",
    title: "Coach and Training Business Automation",
    description:
      "Automation for coaches and expert-led training businesses: launches, member onboarding, cohorts and content that run without you. Apply for a Leak Review.",
    h1: "Coaching and training business automation that runs launches without you",
    eyebrow: "Coaches and training businesses",
    name: "Training and education",
    summary:
      "Launch, member onboarding, cohort and content systems for coaches and expert-led training businesses.",
    intro:
      "If every launch means rebuilding the funnel by hand and onboarding members one email at a time, your business is capped by your calendar. We build launch and onboarding systems that run without you, and we've done it for an expert-led training business that made $55K+ in its first year.",
    keywords: {
      primary: "automation for coaches and expert-led training businesses",
      secondary: ["coaching business automation", "course launch automation", "membership onboarding automation"],
    },
    intent: "commercial",
    updated: "2026-12-11",
    stats: [
      { value: "$55K+", label: "first-year revenue" },
      { value: "$30K", label: "from the first live cohort" },
      { value: "20%", label: "team growth in 6 months" },
      { value: "2", label: "cohorts a year" },
    ],
    sections: [
      {
        id: "where-work-leaks",
        heading: "Where work leaks in a training business",
        blocks: [
          {
            type: "p",
            text: "Launch week. You're writing emails at midnight, the landing page still shows last cohort's dates, and members keep messaging to ask how to log in. You're the expert, and you're also the only person who knows how the launch fits together.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Launches rebuilt from scratch.",
                text: "Every cohort means new pages, new emails and a checklist that lives in your head.",
              },
              {
                lead: "Member onboarding.",
                text: "New members wait for login details and the right access tier while someone on your team works through it by hand.",
              },
              {
                lead: "Content that depends on you.",
                text: "Lessons and emails need you on camera or at the keyboard, every single week.",
              },
              {
                lead: "Cohort logistics.",
                text: "Reminders, replays, attendance and certificates run on memory.",
              },
              {
                lead: "Custom 1:1 work.",
                text: "Fully custom coaching burns out the founder long before it scales.",
              },
            ],
          },
          {
            type: "p",
            text: "Count the hours you spent on your last launch that weren't teaching. That's the leak.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build for coaches and training businesses",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Marketing.",
                text: "Launch campaigns with landing pages and email funnels you reuse each cohort, plus newsletters and short-form clip pipelines.",
              },
              {
                lead: "Client success.",
                text: "Member onboarding by access tier, kickoff sequences, check-ins and renewal reminders. See [how to automate client onboarding](/guides/automate-client-onboarding).",
              },
              {
                lead: "Content.",
                text: "Show notes, blog posts and newsletters made from one recording, on a publishing calendar.",
              },
              {
                lead: "Operations.",
                text: "Cohort templates, SOPs your team follows, and dashboards that show enrollment and progress.",
              },
              {
                lead: "Sales.",
                text: "Call booking, follow-up in your voice and enrollment reminders. See [AI automation services](/services/ai-automation).",
              },
            ],
          },
          {
            type: "p",
            text: "AI handles routine steps like answering login questions and drafting reminder emails. Anything unusual, like a refund request or a corporate contract, goes to a person. Start with whatever your team does by hand during launch week; that list is usually the build order.",
          },
        ],
      },
      {
        id: "tools-you-already-use",
        heading: "Built inside your course, community and email tools",
        blocks: [
          {
            type: "p",
            text: "We build inside the tools training businesses already use: Circle for community and membership, Stripe and Shopify for payments, Klaviyo or Beehiiv for email, and Calendly for calls. Connections run on [n8n](/integrations/n8n) or [Zapier](/integrations/zapier) in your own accounts.",
          },
          {
            type: "p",
            text: "Payments, access and email have to agree with each other. When someone buys the corporate tier, the right community access and welcome sequence should follow without a person touching it.",
          },
          {
            type: "p",
            text: "If your course platform isn't on that list, we check its API during the System Map before promising anything.",
          },
        ],
      },
      {
        id: "training-business-proof",
        heading: "Proof: a training business that grew past 1:1",
        blocks: [
          {
            type: "p",
            text: "An expert-led coaching organization was drowning in fully custom 1:1 work, and the founder was burning out. We turned their framework into a 3-day live virtual training, then an evergreen course relaunched twice a year, plus a paid membership with tiered access for corporate and individual clients.",
          },
          {
            type: "p",
            text: "Landing pages, email funnels and SOPs meant the team could onboard members without technical hurdles. The first live cohort brought in $30K, first-year revenue passed $55K, and the team grew 20% in 6 months. Full story in the [training business ecosystem case study](/work/training-business-ecosystem).",
          },
          {
            type: "p",
            text: "For the content side, the [health creator content engine case study](/work/health-creator-content-engine) shows a weekly recording turning into 10 to 15 short videos per episode, with blog posts and newsletters made from the same session.",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How an engagement runs for a training business",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply, then spend about 60 minutes with us on a free discovery call, walking through how a student moves from first email to finished cohort and where that stalls.",
              },
              {
                title: "System Map",
                text: "Map every step, handoff, tool and owner across your launch and delivery. The living map becomes the build spec. The System Map is a paid step, and the full fee comes off the Build if you start within 30 days.",
              },
              {
                title: "Build",
                text: "Build the launch, onboarding and content systems you approve inside your tools. You see a working preview first.",
              },
              {
                title: "Launch",
                text: "Go live in your accounts, train the team, and document every system so the next cohort runs from the SOPs.",
              },
              {
                title: "Optional Partner",
                text: "Keep it current with optional ongoing support that adds a new system each month.",
              },
            ],
          },
          {
            type: "p",
            text: "Start with a fixed fee project scoped after the Leak Review, or a fractional team for ongoing work. If the bigger problem is that everything still runs through you, start with [the founder-dependent business guide](/guides/founder-dependent-business).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What can a coaching business automate?",
        a: "Launch emails, landing page updates, member onboarding by access tier, cohort reminders and content repurposing all run on repeatable rules. The teaching and the coaching stay with you.",
      },
      {
        q: "Can you help turn 1:1 coaching into a course or membership?",
        a: "Yes. For one expert-led training business we turned their framework into a 3-day live virtual training, then an evergreen course and a tiered membership. It brought in $55K+ in the first year, $30K of it from the first live cohort.",
      },
      {
        q: "Do you work with Circle?",
        a: "Circle is one of the tools we build inside, along with Stripe, Shopify, Klaviyo, Beehiiv and Calendly. If your course platform isn't on that list, we check its API during the System Map before promising anything.",
      },
      {
        q: "How do you onboard members without a technical team?",
        a: "We build onboarding that triggers on purchase, with access by tier and welcome emails, plus SOPs for anything a person still handles. That's how the training business we worked with onboarded members without technical hurdles.",
      },
      {
        q: "Do I still have to show up on camera?",
        a: "For live teaching, yes. The systems take the rest off your plate: editing, clipping, publishing and the emails around each launch.",
      },
    ],
    related: {
      services: ["ai-automation", "business-process-automation", "crm-lead-follow-up-automation"],
      cases: ["training-business-ecosystem", "health-creator-content-engine"],
      integrations: ["n8n", "zapier"],
      guides: ["founder-dependent-business"],
    },
    cta: {
      heading: "Make the next launch the easy one",
      text: "Apply for a Leak Review. We'll walk through your last launch with you and show you which system to build before the next cohort.",
    },
  },
];
