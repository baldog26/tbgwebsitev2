import type { EntryInput } from "./types";

export const guides: EntryInput[] = [
  // 1. Founder-dependent business (moves the live guide "Founder-Led Company Systems")
  {
    kind: "guide",
    slug: "founder-dependent-business",
    title: "Founder-Dependent Business: How to Fix It",
    description:
      "A founder dependent business stops when you stop. Map what waits on you, document it, automate the repeatable parts and get the business to run without you.",
    h1: "From founder-dependent business to one that runs on systems",
    eyebrow: "Founder systems guide",
    intro:
      "If your business stops when you stop, you don't have a business yet. You have a job with a brand on it. This guide shows how to go from founder-dependent to system-run, in the order that works.",
    name: "Founder-dependent business",
    summary:
      "How to take a founder-dependent business to one that runs on systems: map what waits on you, document it, automate it, then add AI.",
    keywords: {
      primary: "founder dependent business",
      secondary: [
        "how to transition from founder-led to systems-based operations",
        "business automation for founder-led companies",
        "founder-led company systems",
        "founder dependency",
      ],
    },
    intent: "informational",
    updated: "2026-12-29",
    published: "2026-11-14",
    stats: [
      { value: "~10 hrs/week", label: "back for a one-person HR team, no new hire" },
      { value: "10 to 15", label: "short videos per podcast episode, founder just records" },
      { value: "$20K+/mo", label: "email sales with no ad spend" },
      { value: "$55K+", label: "first-year revenue from a training program" },
    ],
    sections: [
      {
        id: "what-founder-dependent-means",
        heading: "What does founder-dependent mean?",
        blocks: [
          {
            type: "p",
            text: "A founder-dependent business is one where the work waits on one person. Quotes sit until you price them. New clients wait for your welcome. The team checks with you before anything important goes out. Revenue can look healthy while every hour of growth comes out of your calendar.",
          },
          {
            type: "p",
            text: "It's common in service businesses with 5 to 30 people. The founder built the company by doing everything, and the habits stayed after the hires showed up.",
          },
          {
            type: "callout",
            title: "A quick test",
            text: "Name the three people whose two-week vacation would hurt most. What each of them does by hand is your build list. If one of those names is yours, start there.",
          },
        ],
      },
      {
        id: "already-have-a-team",
        heading: "Already have a team? Where systems still pay off",
        blocks: [
          {
            type: "p",
            text: "Hiring often moves the dependency around. Now five people wait on you instead of one. These are the places systems still pay off once there's a team in place.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Handoffs.",
                text: "Work changes hands between sales and delivery, or delivery and billing, and details fall out. A system passes the record along with the job, so nobody retypes it or asks you what was promised.",
              },
              {
                lead: "Reporting.",
                text: "If you build the Monday numbers by hand, you are the report. Pull them from your tools automatically and you read a briefing instead of assembling one.",
              },
              {
                lead: "Onboarding.",
                text: "New clients and new hires get the same first week every time, without someone remembering each step.",
              },
              {
                lead: "Approvals.",
                text: "Routine approvals follow rules you set. Only the exceptions reach you.",
              },
              {
                lead: "AI for the department of one.",
                text: "Plenty of small companies have one person running all of HR or all of marketing. AI and automation give that person the reach of a bigger team. A one-person HR team at a 22-person construction company got about 10 hours a week back, and nobody was hired. The [HR portal case study](/work/construction-hr-portal) shows how.",
              },
            ],
          },
        ],
      },
      {
        id: "why-it-matters-now",
        heading: "Why does founder dependency matter now?",
        blocks: [
          {
            type: "p",
            text: "Growth adds work faster than it adds hours. Every new client brings more emails, more handoffs and more questions. If each one routes through you, your calendar is the ceiling on revenue.",
          },
          {
            type: "p",
            text: "The usual fix is a new tool. But tools layered on a messy process make the mess faster. You get wrong emails sent instantly and half-finished records synced everywhere.",
          },
          {
            type: "p",
            text: "**Order matters.** Map first, document second, automate third, then bring in AI where it earns its place.",
          },
        ],
      },
      {
        id: "how-to-transition-from-founder-led-to-systems-based-operations",
        heading: "How to transition from founder-led to systems-based operations",
        blocks: [
          {
            type: "p",
            text: "Five steps, in this order. Skipping ahead is how most automation projects end up rebuilt.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Map where the business depends on you",
                text: "For two weeks, write down every task that waits on you: approvals, answers, follow-ups, fixes. Group them. Start with the 2 or 3 that cost the most time or money.",
              },
              {
                title: "Document the work before you automate it",
                text: "Write each one as an [SOP](/guides/how-to-write-an-sop), the way you'd explain it to a smart new hire: the trigger, the steps, the decisions and what done looks like. A screen recording with you talking through it is fine. Messy and written down beats perfect and stuck in your head.",
              },
              {
                title: "Automate the repeatable parts",
                text: "Anything that happens the same way every time is a candidate: moving data between tools, sending the standard email, creating a project from a template, reminding people of deadlines. We do this as [business process automation services](/services/business-process-automation), built inside the tools your team already uses.",
              },
              {
                title: "Adopt AI where it earns its place",
                text: "Drafting, summarizing, repurposing and answering routine questions all work well inside a documented process with a person reviewing. Start with one workflow, measure it, then expand. The guide to [AI automation for small business](/guides/ai-automation-small-business) shows how to pick that first workflow.",
              },
              {
                title: "Own the system",
                text: "Keep everything in company-controlled tools and accounts, with docs anyone on the team can follow. Avoid systems only one contractor understands. That's just a new kind of founder dependency.",
              },
            ],
          },
          {
            type: "p",
            text: "If you'd rather have a team keep this current month to month, that's what [fractional operations](/services/fractional-operations) support is for.",
          },
        ],
      },
      {
        id: "turn-your-task-log-into-a-build-list",
        heading: "How do I turn a two-week task log into a build list?",
        blocks: [
          {
            type: "p",
            text: "Once you have two weeks of notes, let AI do the sorting. Paste your log into Claude or ChatGPT with the prompt below. Use roles or initials instead of client and employee names.",
          },
          {
            type: "prompt",
            label: "Two-week task log to build list",
            text: "I own a __________ business with __ people. For two weeks I wrote down every task that waited on me. I want to turn this log into a build list of systems that take me out of the loop. For each task, tell me: how often it happened, roughly how long it took me, whether it follows the same steps every time, and who on my team could own it with a written process. Then give me: the tasks grouped into 4 to 6 categories, the 3 that cost me the most time, and for each of those a first step (document it, automate it, add AI with a person reviewing, or hand it off). If anything in my list is unclear, ask me before you answer.\n\n[paste your task log here]",
          },
          {
            type: "p",
            text: "If the top of the list is sales follow-up, start with [lead follow-up automation](/guides/lead-follow-up-automation). If it's new clients waiting on you, read [how to automate client onboarding](/guides/automate-client-onboarding).",
          },
        ],
      },
      {
        id: "what-this-looks-like-in-practice",
        heading: "What does a system-run business look like in practice?",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "A content engine the founder only records for.",
                text: "A health and wellness creator's content all depended on him and was capped by clinic hours. We built a weekly podcast in two formats, a clip system producing 10 to 15 short videos per episode, and a pipeline that turns every recording into two blog posts and two newsletters. A lean team runs it from SOPs. He just shows up to record. (I hold an ownership stake in this business.) Read the [content engine case study](/work/health-creator-content-engine).",
              },
              {
                lead: "An HR platform for a department of one.",
                text: "A 22-person construction company was too big for spreadsheets and too small for ADP. We built PTO, timesheets with job-site checks, onboarding forms and a document library in their own account. Version 1 was delivered within 30 days. The HR admin and owner got about 10 hours a week back, roughly 500 hours a year, with no new hire.",
              },
              {
                lead: "An email program built from zero.",
                text: "A bootstrapped supplement brand had no email infrastructure. On Shopify and Klaviyo, connected with Zapier, we built welcome, abandoned cart, post-purchase and back-in-stock flows, plus 15+ segments and weekly story-driven campaigns. It brings in $20K+ a month in email sales with no ad spend. (We were paid partly in equity.)",
              },
              {
                lead: "Custom coaching turned into programs.",
                text: "An expert-led training business was buried in fully custom 1:1 work. We turned their framework into a 3-day live virtual training that became an evergreen course. A paid membership with tiered access came next, with SOPs so the team could onboard members on their own. It produced $55K+ in first-year revenue.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a founder-led company?",
        a: "A founder-led company is one where the founder still runs the core of the business day to day, from sales calls to delivery decisions. That's normal early on. It becomes a problem when the business can't move without the founder, which is what people mean by founder-dependent.",
      },
      {
        q: "How do I know if my business is too founder-dependent?",
        a: "Take a week off without checking in. If sales stall or the team can't make routine decisions without you, the business is too dependent on you. A softer test: name the three people whose two-week vacation would hurt most, and see if you're on the list.",
      },
      {
        q: "Should I hire or automate first?",
        a: "Document first. Then automate what's repeatable, and hire for the work that needs judgment. A new hire dropped into an undocumented process learns by interrupting you, and automation on a messy process makes the mess faster.",
      },
      {
        q: "Where should a small business start with AI?",
        a: "Start with one workflow that happens often and has a person reviewing the output, like drafting replies or summarizing calls. Measure the time it saves for a few weeks before adding the next one. AI works best inside a process that's already written down.",
      },
      {
        q: "How do you keep a business from depending on one platform?",
        a: "Treat it like founder dependency. Keep your customer list and records somewhere you can export, write your processes down outside the tool that runs them, and have more than one channel bringing in leads. Then losing an app or an account is a bad week, not a shutdown.",
      },
      {
        q: "How long does the shift from founder-led to system-run take?",
        a: "Mapping takes about two weeks of logging tasks. The first systems can follow soon after; our construction HR portal client had version 1 within 30 days. Most businesses then add one system at a time, starting with the most expensive bottleneck.",
      },
    ],
    related: {
      services: ["business-process-automation", "fractional-operations", "ai-automation"],
      cases: ["construction-hr-portal", "health-creator-content-engine"],
      guides: ["how-to-write-an-sop", "ai-automation-small-business", "automate-client-onboarding", "fractional-coo-vs-operations-manager", "founder-led-sales"],
      integrations: ["clickup"],
    },
  },

  // 2. Automate client onboarding
  {
    kind: "guide",
    slug: "automate-client-onboarding",
    title: "How to Automate Client Onboarding",
    description:
      "How to automate client and customer onboarding for a service business: map the first 30 days, find the leaks and build each step in the tools you use.",
    h1: "Automate client onboarding so new clients never wait on you",
    eyebrow: "Client success guide",
    intro:
      "A client signs on Tuesday. By Friday they've had a receipt and nothing else, because the welcome email was waiting on you. Automating client onboarding means the first 30 days run from one trigger and one checklist, so every client gets the same fast start.",
    name: "Automate client onboarding",
    summary:
      "A step-by-step way to automate client onboarding for service businesses, from the signed contract to the day-30 check-in.",
    keywords: {
      primary: "how to automate client onboarding",
      secondary: [
        "client onboarding automation",
        "automated client onboarding process",
        "client onboarding checklist",
        "onboarding automation for service businesses",
        "customer onboarding automation",
      ],
    },
    intent: "informational",
    updated: "2026-12-21",
    published: "2026-12-11",
    sections: [
      {
        id: "map-the-first-30-days",
        heading: "What happens in a client's first 30 days?",
        blocks: [
          {
            type: "p",
            text: "Before you automate anything, write down what a new client experiences from the day they pay to day 30. Pull your last two or three onboardings. List every message, form, meeting and task, with who did it and how long it waited.",
          },
          {
            type: "p",
            text: "Most service businesses find the same shape: a welcome, intake, access, a kickoff, a handoff to the people doing the work, and check-ins. None of it is hard. It all depends on someone remembering.",
          },
          {
            type: "p",
            text: "**One number to check:** count the days between payment and kickoff for your last five clients. That's your baseline. After you automate, check it again on the next five.",
          },
          {
            type: "p",
            text: "Mark the steps where the client waited on you personally. Those are the first ones to move into a system.",
          },
        ],
      },
      {
        id: "where-onboarding-leaks",
        heading: "Where does client onboarding usually break?",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "The welcome waits on the owner.",
                text: "The contract is signed, but the welcome goes out when you get to it. Sometimes that's two days. The client notices.",
              },
              {
                lead: "Forms live where the client isn't.",
                text: "Intake questions sit in a PDF attached to an email from last week. Clients fill in what they can find, which is usually half.",
              },
              {
                lead: "Kickoff scheduling eats a week.",
                text: "Back-and-forth over times costs days before any work starts.",
              },
              {
                lead: "Access and logins trickle in.",
                text: "You need access to their tools and nobody has a list. Work stalls until the last password shows up.",
              },
              {
                lead: "Nobody owns the checklist.",
                text: "If the checklist lives in someone's head, it changes every time. Steps get skipped the week that person is busy.",
              },
            ],
          },
        ],
      },
      {
        id: "how-to-automate-client-onboarding-step-by-step",
        heading: "How to automate client onboarding, step by step",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Trigger on the signed contract or first payment",
                text: "Pick one event that means the client is real and start everything from it. A signed proposal in your CRM or a paid invoice in Stripe or QuickBooks both work. One trigger means nobody decides when onboarding starts.",
              },
              {
                title: "Send the welcome in your voice",
                text: "Write it once, the way you'd say it on a call. It goes out within minutes of the trigger and says what happens next and who they'll hear from. AI can personalize a line from the sales notes; you approve the template.",
              },
              {
                title: "Collect intake with one form",
                text: "One form, linked in the welcome, that writes answers straight into the client record. Ask only what the team needs in the first two weeks. If it isn't done in three days, a reminder goes out.",
              },
              {
                title: "Create the workspace and request access",
                text: "Create the project from a template in ClickUp or Asana and a shared Google Workspace folder, named the same way every time. If you need access to the client's tools, send a checklist of exactly which logins and how to share them safely.",
              },
              {
                title: "Book the kickoff without email tennis",
                text: "Put a Calendly link in the welcome, set to the right people and the right length. When the client books, the agenda and their intake answers go to everyone on the call.",
              },
              {
                title: "Hand off to the team doing the work",
                text: "When intake is complete, the delivery lead gets a task with everything sales knows attached, plus the kickoff date. Nobody has to ask you what was promised.",
              },
              {
                title: "Check in at day 7 and day 30",
                text: "Day 7 is a short note asking if anything is unclear. Day 30 asks how it's going, and any worried reply goes straight to the account owner.",
              },
            ],
          },
          {
            type: "p",
            text: "We build this as part of our [business process automation services](/services/business-process-automation). If the messy part is everything before the contract, [CRM automation](/services/crm-lead-follow-up-automation) covers lead follow-up and proposals.",
          },
        ],
      },
      {
        id: "client-onboarding-tools",
        heading: "What tools do you need to automate client onboarding?",
        blocks: [
          {
            type: "p",
            text: "Probably the ones you already pay for. We build inside your existing tools instead of adding a new platform.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Your CRM.",
                text: "HubSpot or HighLevel, for example, holds the client record and fires the trigger.",
              },
              {
                lead: "A project tool.",
                text: "ClickUp or Asana runs the template and the checklist. A [ClickUp consultant](/integrations/clickup) can set the template up so every new client gets the same tasks, owners and due dates.",
              },
              {
                lead: "Calendly.",
                text: "Handles the kickoff booking and sends the invite.",
              },
              {
                lead: "Google Workspace.",
                text: "Holds the shared folder and the intake form.",
              },
              {
                lead: "n8n, Make or Zapier.",
                text: "Connects the pieces. Zapier and Make are quick for simple steps. n8n handles longer flows with branches and AI steps, and it's what our own automations run on.",
              },
            ],
          },
        ],
      },
      {
        id: "what-to-keep-human",
        heading: "What should stay human in client onboarding?",
        blocks: [
          {
            type: "p",
            text: "Automation handles reminders and paperwork. A person should still own the moments that build trust.",
          },
          {
            type: "list",
            items: [
              "The kickoff call itself.",
              "Any reply to a client who sounds confused or unhappy.",
              "Scope questions and anything about money.",
              "A short personal note from you in week one, even if the system reminds you to send it.",
            ],
          },
          {
            type: "p",
            text: "The system's job is to make those moments happen on time, with the context already in front of the person. An expert-led training business we worked with needed exactly this: SOPs so the team could onboard members without the founder. The [course and membership launch case study](/work/training-business-ecosystem) has the details. The same thinking applies inside the company too; see [how to automate employee onboarding](/guides/automate-employee-onboarding).",
          },
        ],
      },
      {
        id: "client-onboarding-self-score",
        heading: "Is your client onboarding ready to automate? A quick self-score",
        blocks: [
          { type: "p", text: "Give yourself a point for each yes." },
          {
            type: "list",
            items: [
              "Clients get a welcome within an hour of paying, every time.",
              "Intake answers land in one place without anyone retyping them.",
              "Kickoff gets booked without back-and-forth email.",
              "The delivery team starts with full notes and never asks you what was sold.",
              "Someone, or something, checks in at day 7 and day 30.",
            ],
          },
          {
            type: "p",
            text: "**5:** small tweaks only. **3 or 4:** automate the missing steps first. **0 to 2:** map the first 30 days before you buy or build anything.",
          },
        ],
      },
      {
        id: "find-onboarding-gaps-with-ai",
        heading: "Can AI help me find the gaps in my onboarding?",
        blocks: [
          {
            type: "p",
            text: "Yes. Write out your last few onboardings from memory or your email history, using initials instead of client names, and paste them in with this prompt.",
          },
          {
            type: "prompt",
            label: "Find your onboarding gaps",
            text: "I own a __________ business and I want to automate client onboarding. Below is what happened with my last few new clients, from payment to day 30, with initials instead of names. For each step, tell me: who did it, how long the client waited, whether it follows the same steps every time, and whether it could run from a trigger, a template or a form. Then give me: a 30-day onboarding checklist in order, the steps to automate first, and the steps a person should keep. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is automated client onboarding?",
        a: "Automated client onboarding means the steps after a client signs run from a trigger instead of from memory. The welcome, intake form, project setup and kickoff booking happen on their own, and a person handles the conversations. Every client gets the same start, whoever is busy that week.",
      },
      {
        q: "How long does it take to automate client onboarding?",
        a: "It depends mostly on whether the steps are written down. Mapping the first 30 days comes first and takes a look at a few recent clients. If the steps already live in a checklist, the build is mostly connecting tools you already use.",
      },
      {
        q: "Will automated onboarding feel impersonal to clients?",
        a: "Not if the messages are written in your voice and a person still owns the kickoff call and any tricky replies. Most clients notice speed and clarity more than who pressed send. Automation removes the waiting, which is the part that feels impersonal.",
      },
      {
        q: "What should a client onboarding checklist include?",
        a: "A welcome, an intake form, access to any tools you need, project setup, a kickoff call, a handoff to the delivery team and check-ins at day 7 and day 30. Each item needs an owner and a due date. Put it in your project tool as a template so it's the same every time.",
      },
      {
        q: "Is client onboarding the same as customer onboarding?",
        a: "Yes, for a service business they're the same job. Some teams say client and some say customer. Customer onboarding automation follows the same steps covered here: one trigger after the sale, a welcome in your voice, intake, access, a kickoff and check-ins at day 7 and day 30.",
      },
      {
        q: "What's the difference between client onboarding and employee onboarding?",
        a: "Client onboarding gets a paying customer from signed contract to productive work with your team. Employee onboarding gets a new hire through forms, signatures, accounts and training. The automation pattern is similar: one trigger, one checklist and a person for the judgment calls.",
      },
    ],
    related: {
      services: ["business-process-automation", "crm-lead-follow-up-automation", "fractional-operations"],
      cases: ["training-business-ecosystem"],
      guides: ["automate-employee-onboarding", "founder-dependent-business", "clickup-best-practices"],
      integrations: ["clickup"],
    },
  },

  // 3. Automate employee onboarding
  {
    kind: "guide",
    slug: "automate-employee-onboarding",
    title: "How to Automate Employee Onboarding",
    description:
      "How to automate employee onboarding, step by step, using a real construction HR portal: compliant forms, e-signatures, PTO and about 10 hours a week back.",
    h1: "Automate employee onboarding when HR is one person",
    eyebrow: "HR operations guide",
    intro:
      "A new hire starts Monday. On Friday afternoon your HR person is chasing a signature and texting the foreman about which job site. Here's how to automate employee onboarding step by step, using a 22-person construction company's HR portal as the worked example.",
    name: "Automate employee onboarding",
    summary:
      "How to automate employee onboarding for a small team, with a construction company's HR portal as the worked example.",
    keywords: {
      primary: "how to automate employee onboarding",
      secondary: [
        "employee onboarding automation",
        "HR portal for small business",
        "employee onboarding checklist",
        "automate new hire paperwork",
        "temporary employee onboarding",
      ],
    },
    intent: "informational",
    updated: "2026-12-21",
    published: "2026-12-11",
    sections: [
      {
        id: "why-employee-onboarding-eats-time",
        heading: "Why does employee onboarding take so much time?",
        blocks: [
          {
            type: "p",
            text: "Every new hire brings a stack of forms, signatures and accounts, and most of them have rules attached. In a company of 5 to 30 people, that stack usually lands on one person. Sometimes it's an HR admin. Often it's the owner.",
          },
          {
            type: "p",
            text: "Big HR suites are built for bigger companies. Spreadsheets stop working somewhere around the tenth hire. The gap in between is where most growing service businesses live, doing onboarding by hand.",
          },
          {
            type: "p",
            text: "**One number to check:** how many hours did your last new hire's paperwork take, counting everyone who touched it?",
          },
          {
            type: "p",
            text: "Multiply that by the hires you expect next year. In a crew-based business with steady turnover, the total is often bigger than anyone guessed, and it comes out of the owner's week or the admin's.",
          },
        ],
      },
      {
        id: "construction-hr-portal-example",
        heading: "Worked example: an HR portal for a 22-person construction company",
        blocks: [
          {
            type: "p",
            text: "This company was too big for spreadsheets and too small for ADP. Time off, timesheets with job-site checks, onboarding forms and signed documents all ran through the HR admin and the owner by hand.",
          },
          { type: "h3", text: "Research came before the build" },
          {
            type: "p",
            text: "We started with the rules. I-9 rules for employment eligibility came first, along with compliant e-signatures under ESIGN and UETA. Then Texas PTO accrual under the Payday Law. ID images are never stored, and official forms stay in their official format.",
          },
          {
            type: "callout",
            title: "Who owns compliance",
            text: "Compliance review is the client's responsibility. We research the rules and build to them, and the business confirms its process with its own HR or legal advisor.",
          },
          { type: "h3", text: "What got built" },
          {
            type: "list",
            items: [
              "PTO requests and accrual tracking.",
              "Timesheets with job-site checks.",
              "Onboarding forms with compliant e-signatures.",
              "A document library for signed documents.",
              "An admin onboarding area to view, approve or reject each form.",
            ],
          },
          {
            type: "p",
            text: "PTO alerts fail loudly instead of silently. If something can't process, the admin hears about it right away, before it turns into a payroll surprise.",
          },
          {
            type: "stats",
            items: [
              { value: "30 days", label: "to version 1" },
              { value: "22", label: "employees using it today" },
              { value: "~10 hrs/week", label: "back for the HR admin and owner" },
              { value: "~500 hrs/year", label: "with no new hire" },
            ],
          },
          {
            type: "p",
            text: "It went live May 20, 2026 for 18 employees and now runs in the client's own account. The full [HR portal case study](/work/construction-hr-portal) walks through the build, and our page on [automation for construction companies](/industries/construction-contractors) covers the other systems trades teams ask for.",
          },
        ],
      },
      {
        id: "how-to-automate-employee-onboarding-step-by-step",
        heading: "How to automate employee onboarding, step by step",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "List everything for one new hire",
                text: "From offer accepted to the end of week one, write down every form, document and task. Note who does each one and where the paper lives today.",
              },
              {
                title: "Research the rules before you build",
                text: "Start with federal forms like the I-9 and the e-signature rules, then your state's pay and leave rules. Write down what the system must never do, such as storing ID images.",
              },
              {
                title: "Trigger everything from the accepted offer",
                text: "One event starts the process. The new hire gets a welcome and one link to their forms, and the admin gets a checklist with due dates.",
              },
              {
                title: "Collect forms and signatures in one place",
                text: "Use official forms with a compliant e-signature process. Each submitted form lands in an admin area where someone approves it or rejects it with a note.",
              },
              {
                title: "Set up accounts and payroll",
                text: "Tasks go to whoever creates the email account and adds the hire to payroll in Gusto or QuickBooks. Each task has an owner and a date.",
              },
              {
                title: "Make failures loud",
                text: "If a form is stuck or an alert can't send, the admin gets told the same day. Silent failures in HR show up later as payroll or compliance problems.",
              },
              {
                title: "Check in at day 30",
                text: "An automated reminder sets up a manager check-in, and the new hire gets a short form about what's still unclear.",
              },
            ],
          },
          {
            type: "p",
            text: "If you want this built for you, that's our [employee onboarding automation](/services/hr-onboarding-automation) service. Client onboarding follows the same pattern; see [how to automate client onboarding](/guides/automate-client-onboarding).",
          },
        ],
      },
      {
        id: "what-not-to-automate",
        heading: "What should you not automate in employee onboarding?",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Legal judgment.",
                text: "Whether a document is acceptable, or how a worker should be classified. The system routes these to a person and keeps the record. A person decides.",
              },
              {
                lead: "The first-day welcome.",
                text: "A handshake on site and someone walking them through the first job. Automation can remind you to do it. It shouldn't do it for you.",
              },
            ],
          },
          {
            type: "p",
            text: "Everything around those moments, the reminders and the paperwork and the follow-ups, is fair game.",
          },
          { type: "h3", text: "What to automate after onboarding" },
          {
            type: "p",
            text: "Once new hires flow through cleanly, the same portal can take on the work that repeats every week. In the construction build, PTO requests and timesheets with job-site checks came in the same version as onboarding, because they landed on the same two people. Look at what your HR person does every Friday. That's usually the next build.",
          },
        ],
      },
      {
        id: "employee-onboarding-checklist-score",
        heading: "Employee onboarding checklist: how automated are you?",
        blocks: [
          { type: "p", text: "Score one point for each yes." },
          {
            type: "list",
            items: [
              "New hires get their forms before day one, from one link.",
              "Signatures are collected with a compliant e-signature process.",
              "Every submitted form goes to one place where someone approves or rejects it.",
              "ID images aren't sitting in email or shared drives.",
              "If something fails, a person finds out the same day.",
            ],
          },
          {
            type: "p",
            text: "**4 or 5:** you're in good shape; look at PTO and timesheets next. **2 or 3:** fix forms and approvals first. **0 or 1:** onboarding is running on memory, so start with step one above.",
          },
        ],
      },
      {
        id: "plan-onboarding-with-ai",
        heading: "How can AI help me plan an onboarding system?",
        blocks: [
          {
            type: "p",
            text: "AI is good at organizing your list and spotting gaps. Leave legal questions to your advisor. Paste in your current steps with no employee names.",
          },
          {
            type: "prompt",
            label: "Plan your onboarding system",
            text: "I own a __________ business with __ employees in __________ (state) and I want to automate employee onboarding. Below is every step we take today from offer accepted to day 30, with who does it. For each step, tell me: whether it's a form, a signature, an account setup or a check-in, whether it's the same for every hire, and whether it involves a compliance rule I should confirm with an advisor. Then give me: a checklist in order, the steps to automate first, and a list of questions for my HR or legal advisor. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
          },
          {
            type: "p",
            text: "Most owners who do this find the onboarding steps were never the hard part. The hard part was being the only one who knew them, which is the core of a [founder dependent business](/guides/founder-dependent-business).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can you automate I-9 forms?",
        a: "You can automate collecting and routing the I-9, while the form and its rules stay official. In the construction HR portal we built, ID images are never stored and an admin reviews each form. Compliance review stays with the business, so confirm your process with your own HR or legal advisor.",
      },
      {
        q: "Are electronic signatures valid for onboarding documents?",
        a: "In the U.S., ESIGN and UETA generally allow electronic signatures when the process meets their requirements, such as consent and keeping a record. We build to those rules. The business confirms its process with its own advisor.",
      },
      {
        q: "How long does it take to automate employee onboarding?",
        a: "Version 1 of the construction HR portal was delivered within 30 days, including PTO and timesheets with job-site checks. A smaller scope, like onboarding forms alone, can be quicker. The research on rules happens first and shapes the timeline.",
      },
      {
        q: "Do I need HR software like ADP to automate onboarding?",
        a: "Not always. A 22-person company we worked with was too big for spreadsheets and too small for ADP, so we built an HR portal in their own account. For teams of about 5 to 30 people, a focused portal can cover onboarding, PTO and timesheets.",
      },
      {
        q: "What should an employee onboarding checklist include?",
        a: "Every form and signature from offer accepted to day one, account and payroll setup, a first-day welcome from a person and a day-30 check-in. Each item needs an owner and a due date. Keep the checklist where the admin can see what's done and what's stuck.",
      },
      {
        q: "How do you automate onboarding for temporary or seasonal workers?",
        a: "Use the same system with a shorter clock. One link sends every form before day one, returning workers skip what's still valid, and their end-of-season tasks are created the day they start. Our seasonal hiring guide walks through it step by step.",
      },
    ],
    related: {
      services: ["hr-onboarding-automation", "business-process-automation", "ai-automation"],
      cases: ["construction-hr-portal"],
      guides: ["seasonal-hiring-onboarding", "how-to-write-an-sop", "automate-client-onboarding", "founder-dependent-business"],
      industries: ["construction-contractors"],
    },
  },

  // 4. Lead follow-up automation
  {
    kind: "guide",
    slug: "lead-follow-up-automation",
    title: "Lead Follow-Up Automation: Reply in Minutes",
    description:
      "Lead follow up automation that replies in minutes in your voice and hands every lead to a person. Find where your leads go quiet and fix that stage first.",
    h1: "Lead follow-up automation: reply in minutes without chasing",
    eyebrow: "Sales systems guide",
    intro:
      "A lead fills out your form at 9:40 p.m. Nobody replies until the next afternoon, and by then they've moved on. Lead follow-up automation gets every inquiry a fast first reply in your voice, then hands it to a person for everything that needs one.",
    name: "Lead follow-up automation",
    summary:
      "How to set up lead follow-up automation: find where leads go quiet, reply in minutes and keep a person on every real conversation.",
    keywords: {
      primary: "lead follow up automation",
      secondary: [
        "automated lead follow up",
        "how to follow up with leads",
        "lead response time",
        "crm follow up automation",
      ],
    },
    intent: "informational",
    updated: "2026-12-11",
    published: "2026-12-11",
    sections: [
      {
        id: "why-leads-go-quiet",
        heading: "Why do leads go quiet?",
        blocks: [
          {
            type: "p",
            text: "Usually because nobody owns the next step. The inquiry lands in a shared inbox, everyone assumes someone else answered, and two days pass.",
          },
          {
            type: "p",
            text: "Your team is busy doing the work. Follow-up is the first thing that slips when the week fills up, and the founder is often the only one who knows what to say. That's a system gap, and systems can close it.",
          },
          {
            type: "p",
            text: "The cost is easy to miss because a quiet lead never complains. It just disappears from your pipeline, and you only notice when the month comes in light. Counting them is the first fix, and it takes less than an hour.",
          },
        ],
      },
      {
        id: "where-leads-go-quiet",
        heading: "Where in the sales process do leads go quiet?",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Before the first reply.",
                text: "The form comes in after hours or during a busy day, and the reply waits. Every hour makes it easier for the lead to book with someone else.",
              },
              {
                lead: "After the call.",
                text: "The call went well. The recap with next steps never went out, and the lead's interest cooled.",
              },
              {
                lead: "After a proposal.",
                text: "The proposal is sent, then silence. One follow-up feels pushy, so nobody sends any.",
              },
            ],
          },
          {
            type: "p",
            text: "Each stage needs a different fix. A slow first reply needs speed, while a silent proposal needs an owner and a reminder with a date on it. You don't need to guess which one is yours.",
          },
        ],
      },
      {
        id: "count-your-quiet-leads",
        heading: "How do I count my quiet leads?",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Pull the last 30 days of inquiries",
                text: "Export them from your CRM, form tool or inbox. Include every one, especially the ones that went nowhere.",
              },
              {
                title: "Strip it to initials",
                text: "Keep initials, dates and what happened. No full names or contact details go into an AI tool.",
              },
              {
                title: "Ask Claude or ChatGPT for the timeline",
                text: "Paste the list in with the prompt below and get each lead's timeline back.",
              },
              {
                title: "Find the stage",
                text: "Look at where most quiet leads stopped. That stage is where your first automation goes.",
              },
            ],
          },
          {
            type: "prompt",
            label: "Find where your leads go quiet",
            text: "I own a __________ business and I want to find out where my leads go quiet. Below are my inquiries from the last 30 days, with initials only. For each lead, tell me: when they first reached out, when we first replied, every touch after that, and the last stage they reached (before first reply, after the call, after a proposal, or closed). Then give me: a count of quiet leads at each stage, our average time to first reply, the one stage I should fix first, and why. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
          },
          {
            type: "p",
            text: "The free [Quiet Leads guide](/quiet-leads) walks through this count in more detail, with examples for each stage.",
          },
        ],
      },
      {
        id: "lead-follow-up-workflow-example",
        heading: "What does an automated lead follow-up workflow look like?",
        blocks: [
          {
            type: "callout",
            title: "Example workflow with sample data",
            text: "This is an example built with sample data to show the flow. It is not a client result.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Website inquiry comes in",
                text: "Sample lead J.R. asks about a project through the contact form at 9:40 p.m.",
              },
              {
                title: "Create the contact in the CRM",
                text: "J.R. becomes a contact with the source and the message attached, at stage New.",
              },
              {
                title: "AI drafts the first reply in your voice",
                text: "The draft uses your past replies and the details from the form. While you build trust in it, a person can approve drafts before they send.",
              },
              {
                title: "Send the reply",
                text: "In the sample run, the first reply went out in about 1 minute.",
              },
              {
                title: "Hand off to sales",
                text: "The conversation lands in the team inbox for a person to pick up, with J.R.'s details and the reply already there.",
              },
              {
                title: "Book the call",
                text: "J.R. books through the link in the reply. The invite and a short prep brief go to whoever takes the call.",
              },
            ],
          },
          {
            type: "p",
            text: "A person handles every conversation after that first reply. We build these flows as part of our [CRM automation](/services/crm-lead-follow-up-automation) work, and the reply-drafting step is a small version of what our [AI agents for small business](/services/ai-agents) do.",
          },
        ],
      },
      {
        id: "automate-vs-keep-human",
        heading: "What should you automate in lead follow-up, and what stays human?",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Automate the first reply.",
                text: "Fast, in your voice, with a booking link. It buys you time to respond properly.",
              },
              {
                lead: "Automate the record.",
                text: "Every inquiry becomes a CRM contact with a stage. With [HubSpot automation](/integrations/hubspot), the stage moves on its own when a call is booked or a proposal goes out.",
              },
              {
                lead: "Automate the reminders.",
                text: "If a lead hasn't heard from you in a set number of days at any stage, the owner gets a task.",
              },
              {
                lead: "Keep the call human.",
                text: "Discovery is where trust gets built. A person runs it.",
              },
              {
                lead: "Keep pricing and scope human.",
                text: "AI can draft the proposal from call notes. A person decides what's in it.",
              },
              {
                lead: "Keep anything unusual human.",
                text: "A complaint or an odd question gets flagged and sent to the right person instead of answered by a template.",
              },
            ],
          },
          {
            type: "h3",
            text: "Set it up in the order you'll use it",
          },
          {
            type: "p",
            text: "Start with the stage your count pointed to. If most leads die before the first reply, build the instant reply and the CRM record first. If they die after proposals, start with the reminder that gives every open proposal an owner and a date. Get one stage working for a few weeks before you touch the next, and write down who owns each step so the system doesn't quietly turn back into a founder task.",
          },
        ],
      },
      {
        id: "how-often-to-follow-up",
        heading: "How often should you follow up with a lead?",
        blocks: [
          {
            type: "p",
            text: "There's no magic number. Pick a cadence your team can keep and that fits how your buyers decide. Here's a starting point.",
          },
          {
            type: "list",
            items: [
              "**Same day:** the first reply, in minutes if you can.",
              "**After a call:** a recap the same day with the next step and a date.",
              "**After a proposal:** a check-in two business days later, then another a week later that answers a question they asked.",
              "**After that:** a monthly note with something useful until they say yes or no.",
              "**Always:** stop when they ask you to, and make every message easy to answer.",
            ],
          },
          {
            type: "p",
            text: "Write each follow-up once, in your voice, and let the system send it on schedule. Rewrite the ones that never get replies. Email is where this pays off most; a supplement brand we built for now makes $20K+ a month from email alone, which the [email marketing case study](/work/supplement-email-program) covers. (We were paid partly in equity.) If you're the bottleneck on every one of these, start with the [founder dependent business](/guides/founder-dependent-business) guide.",
          },
          { type: "cta", variant: "newsletter", src: "guide-lead-follow-up-newsletter" },
        ],
      },
    ],
    faqs: [
      {
        q: "What is lead follow-up automation?",
        a: "Lead follow-up automation sends the first reply, logs the lead in your CRM and reminds your team of the next step without anyone remembering to. A person still runs the calls and the decisions. The goal is that no inquiry waits because nobody owned it.",
      },
      {
        q: "How fast should you respond to a new lead?",
        a: "As fast as you can do it well. In our sample workflow the first reply goes out in about 1 minute, and a person picks up the conversation from there. Check your own number by looking at the time to first reply on your last 30 days of inquiries.",
      },
      {
        q: "Will automated follow-up sound robotic?",
        a: "Only if it's written like a template. Write the messages the way you talk on a call, and let AI personalize a line from what the lead wrote. Anything unusual should go to a person instead of getting a canned answer.",
      },
      {
        q: "Which CRM is best for lead follow-up automation?",
        a: "Usually the one your team already uses. We build in HubSpot, Salesforce, HighLevel and others, and connect them with n8n, Make or Zapier when needed. Switching CRMs rarely fixes follow-up if nobody owns the next step.",
      },
      {
        q: "Can AI reply to leads without a person?",
        a: "AI can draft and send a first reply in your voice, and many teams start with a person approving drafts until they trust it. After that first touch, a person should own the conversation. Pricing, scope and anything unusual stay with your team.",
      },
    ],
    related: {
      services: ["crm-lead-follow-up-automation", "ai-agents", "ai-automation"],
      cases: ["supplement-email-program"],
      guides: ["founder-dependent-business", "ai-automation-small-business", "founder-led-sales"],
      integrations: ["hubspot"],
    },
  },

  // 5. AI automation for small business
  {
    kind: "guide",
    slug: "ai-automation-small-business",
    title: "AI Automation for Small Business: Start Here",
    description:
      "AI automation for small business, without the hype: where AI earns its place, where it doesn't yet, and a simple score to pick the first workflow to build.",
    h1: "AI automation for small business: where to start",
    eyebrow: "AI starter guide",
    intro:
      "Start with one workflow that happens often and has a person checking the output. This guide shows where AI earns its place in a small business, where it doesn't yet, and how to score your options so the first build pays off.",
    name: "AI automation for small business",
    summary:
      "Where AI helps a small business, where it doesn't yet, and a simple score for picking the first AI workflow to build.",
    keywords: {
      primary: "ai automation for small business",
      secondary: [
        "where to start with ai in a small business",
        "ai workflow automation",
        "ai agents vs automation",
        "small business ai use cases",
      ],
    },
    intent: "informational",
    updated: "2026-12-11",
    published: "2026-12-11",
    sections: [
      {
        id: "where-ai-helps",
        heading: "Where does AI actually help a small business?",
        blocks: [
          {
            type: "p",
            text: "AI is good at work that involves reading or writing and looks roughly the same each time. In a service business with 5 to 30 people, that's a lot of the week. Look for the tasks someone does with a template open in another tab.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Drafting.",
                text: "First replies to inquiries, proposal drafts from call notes, follow-up emails. A person edits and sends.",
              },
              {
                lead: "Summarizing calls.",
                text: "A recording becomes a summary with decisions and next steps, filed to the client record.",
              },
              {
                lead: "Repurposing content.",
                text: "One recording becomes show notes, a blog post and a newsletter draft, each one reviewed before it goes out.",
              },
              {
                lead: "Answering repeated questions.",
                text: "The same 20 questions answered from your own docs, with anything unusual sent to a person. For one growing company we worked with, an AI chatbot and email flows now handle 80% of routine inquiries.",
              },
              {
                lead: "Triaging the inbox.",
                text: "Sorting messages by type and urgency, and routing each one to the right person.",
              },
              {
                lead: "Weekly reports.",
                text: "Pulling numbers from your tools into a short Monday briefing someone reads instead of builds.",
              },
            ],
          },
        ],
      },
      {
        id: "where-ai-does-not-belong-yet",
        heading: "Where shouldn't a small business use AI yet?",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Undocumented processes.",
                text: "If nobody can write down the steps, AI will invent its own. Document first. The [founder dependent business](/guides/founder-dependent-business) guide shows how to get the steps out of your head.",
              },
              {
                lead: "Judgment calls.",
                text: "Pricing or a client who's upset. AI can prepare the notes. A person decides.",
              },
              {
                lead: "Client or patient data you haven't cleared.",
                text: "Check the tool's data terms and your own obligations before any client or patient details go into an AI tool. In examples and testing, use no patient or client names.",
              },
            ],
          },
        ],
      },
      {
        id: "pick-your-first-ai-workflow",
        heading: "How do I pick my first AI workflow?",
        blocks: [
          {
            type: "p",
            text: "List five to ten tasks that eat time every week. Score each one 0 to 2 on the four rows below. The highest total is your first build.",
          },
          {
            type: "table",
            head: ["Factor", "Score 0", "Score 1", "Score 2"],
            rows: [
              ["Volume", "A few times a month", "A few times a week", "Daily or more"],
              ["Sameness", "Different every time", "Same shape, some variation", "Same steps every time"],
              ["Cost of a mistake", "High: legal risk or a lost client", "Medium: fixable with an apology", "Low: easy to catch and fix"],
              ["Who reviews", "Nobody has time", "Someone checks now and then", "A named person reviews every output"],
            ],
          },
          {
            type: "p",
            text: "**7 or 8:** a strong first workflow. **4 to 6:** possible, but fix the weak row first. **Under 4:** document the process or pick something else.",
          },
          {
            type: "p",
            text: "Here's a common example. Replying to website inquiries usually scores high on volume and sameness, a mistake costs an awkward email, and the owner can review every draft for the first month. That's often a 7.",
          },
        ],
      },
      {
        id: "roll-out-your-first-ai-workflow",
        heading: "How do you roll out an AI workflow without breaking things?",
        blocks: [
          {
            type: "p",
            text: "Slowly, with a person watching. The first version should make your week easier while someone checks everything it produces.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Write the process down first",
                text: "Capture the trigger, the steps, the decisions and what a good result looks like. Add three or four real examples of good output, with names removed.",
              },
              {
                title: "Run it beside the old way",
                text: "For the first week or two, AI drafts and a person compares the draft with what they would have written. Fix the instructions every time the draft misses.",
              },
              {
                title: "Name who reviews and when",
                text: "One person owns the output. If they're out, the workflow pauses or routes to a backup instead of sending unchecked.",
              },
              {
                title: "Measure one number",
                text: "Pick the number the workflow should move, like hours spent drafting or time to first reply, and check it weekly.",
              },
              {
                title: "Loosen review as trust builds",
                text: "Once drafts need few edits, the reviewer can spot-check instead of reading everything. Keep full review on anything with legal or client risk.",
              },
            ],
          },
          {
            type: "p",
            text: "When the first workflow runs quietly for a month, pick the next one from your scored list. Adding one at a time keeps each system documented and owned.",
          },
        ],
      },
      {
        id: "ai-agents-vs-automations",
        heading: "What's the difference between an AI agent and an automation?",
        blocks: [
          {
            type: "p",
            text: "An automation follows fixed steps. When a form comes in, a contact gets created. When a deal closes, the project gets built from a template. Same path every time.",
          },
          {
            type: "p",
            text: "An AI agent decides some of the steps itself. It reads an inquiry, works out what's being asked, looks up the answer in your docs and drafts a reply. When it isn't sure, it sends the question to a person.",
          },
          {
            type: "p",
            text: "Most small businesses need automations first, with AI steps inside them. Agents make sense once the process is written down and you know what a good answer looks like. Our [AI agent development services](/services/ai-agents) start from that point.",
          },
        ],
      },
      {
        id: "tbg-runs-on-the-same-systems",
        heading: "What does AI automation look like in a real small business?",
        blocks: [
          {
            type: "p",
            text: "We run TBG on the same systems we sell. In one week our own system shipped a podcast episode, 6 shorts, an email to 20,900+ subscribers, 35 prospecting emails and 3 client newsletters.",
          },
          {
            type: "stats",
            items: [
              { value: "6", label: "shorts in one week" },
              { value: "20,900+", label: "subscribers emailed" },
              { value: "35", label: "prospecting emails" },
              { value: "3", label: "client newsletters" },
            ],
          },
          {
            type: "p",
            text: "AI drafts and a person reviews. The automations, built on n8n, move and send everything on schedule. A supplement brand we work with runs an AI support chatbot alongside its email flows the same way; the [email marketing case study](/work/supplement-email-program) has the details. (We were paid partly in equity.)",
          },
        ],
      },
      {
        id: "find-your-first-ai-workflow",
        heading: "How can AI help me find my first AI workflow?",
        blocks: [
          {
            type: "p",
            text: "Write down the tasks your team repeats each week, with a rough count and time for each. Leave out client and patient names. Then paste the list in with this prompt.",
          },
          {
            type: "prompt",
            label: "Find your first AI workflow",
            text: "I own a __________ business with __ people and I want to find my first AI workflow. Below is a list of tasks my team does every week, with roughly how often and how long each takes. For each task, tell me: the volume, how similar it is each time, the cost of a mistake, and who could review the output. Then give me: a score from 0 to 8 for each task using those four factors, and the top two to start with and why. If anything in my list is unclear, ask me before you answer.\n\n[paste here, with no client or patient names]",
          },
          {
            type: "p",
            text: "Take the top pick to whoever owns that work and write the steps down together. Then build it. Our [AI automation services](/services/ai-automation) follow the same order, and if the top pick is replying to inquiries, read the guide to [lead follow-up automation](/guides/lead-follow-up-automation).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is AI automation for small business?",
        a: "It's using AI inside your existing workflows to handle routine reading and writing, like drafting replies, summarizing calls or sorting the inbox. Automations move the results between your tools. A person reviews the output and handles anything unusual.",
      },
      {
        q: "What should a small business automate first with AI?",
        a: "Pick a task that happens often, follows the same steps and has a person who can review every output. Drafting first replies to inquiries and summarizing calls are common starting points. Score your options on volume, sameness, cost of a mistake and who reviews.",
      },
      {
        q: "Is it safe to use AI with client data?",
        a: "Only after you've checked the tool's data terms and your own obligations, especially for health or financial information. Until then, test with no client or patient names. Keep systems in your own accounts so you control where the data goes.",
      },
      {
        q: "Do I need an AI agent or an automation?",
        a: "Most small businesses need an automation first: fixed steps that run the same way every time. An AI agent makes sense when the work needs some decisions, like reading an inquiry and choosing a reply, and the process is already documented. Many good systems are automations with one or two AI steps inside.",
      },
      {
        q: "Do I need technical staff to run AI automation?",
        a: "No. The systems should live in your own accounts, documented so your team can follow them. Someone needs to own each workflow and review its output, and that's an operations role, not an engineering one.",
      },
    ],
    related: {
      services: ["ai-automation", "ai-agents", "business-process-automation"],
      cases: ["supplement-email-program"],
      guides: ["founder-dependent-business", "lead-follow-up-automation"],
      integrations: ["n8n"],
    },
  },

  // 6. Fractional COO vs operations manager (from the Dec 14, 2026 search report)
  {
    kind: "guide",
    slug: "fractional-coo-vs-operations-manager",
    title: "Fractional COO vs Operations Manager",
    description:
      "Fractional COO vs operations manager: what each one does, the signs you need one, and when systems should come first. Includes a 5-question self-check.",
    h1: "What a fractional COO does, and when you need an operations manager instead",
    eyebrow: "Operations leadership guide",
    intro:
      "You know someone needs to run operations so it stops being you. The harder question is who. Here's how a fractional COO and an operations manager differ, and how to tell which one your business needs right now.",
    name: "Fractional COO vs operations manager",
    summary:
      "What a fractional COO does, what an operations manager does, and how a 5 to 30 person business can tell which one it needs.",
    keywords: {
      primary: "fractional coo vs operations manager",
      secondary: ["what is a fractional coo", "fractional coo", "operations manager vs coo", "do i need a coo"],
    },
    intent: "informational",
    updated: "2026-12-15",
    published: "2026-12-15",
    sections: [
      {
        id: "why-owners-look-for-a-fractional-coo",
        heading: "Why owners start looking for a fractional COO",
        blocks: [
          {
            type: "p",
            text: "It's Thursday night and you're answering a question a manager should have answered at 10 a.m. A project slipped because two people each thought the other had it. The weekly meeting ran long again, on the same three problems as last week.",
          },
          {
            type: "p",
            text: "Somewhere in there you typed \"fractional COO\" into Google. That's a good instinct. Before you hire anyone, though, it helps to know what you're actually short on: leadership, daily management or systems.",
          },
          {
            type: "p",
            text: "**One number to check:** how many hours did you spend on operations work last week? Count scheduling, chasing status, fixing handoffs and answering \"where is this?\" If it's more than 10, you're the operations department, whatever your title says.",
          },
        ],
      },
      {
        id: "fractional-coo-vs-operations-manager",
        heading: "Fractional COO vs operations manager: the difference",
        blocks: [
          {
            type: "table",
            head: ["Option", "What they do", "Best when", "Watch out for"],
            rows: [
              [
                "Fractional COO",
                "A senior operator for part of the week or month. Sets priorities and holds the team to an operating rhythm.",
                "You have managers but nobody owns the operating plan.",
                "If nothing gets written down or built, the rhythm leaves when they do.",
              ],
              [
                "Operations manager",
                "A full-time hire who runs the day to day: schedules, vendors, handoffs and problems.",
                "The work is daily, changes hour to hour and needs someone present.",
                "Hired into chaos, they become the new bottleneck, doing by hand what a system could do.",
              ],
              [
                "Fractional operations team",
                "A small outside team that maps how work moves, builds the systems and keeps them running.",
                "Most of the operational load repeats every week.",
                "Someone on your team still owns decisions and people.",
              ],
            ],
          },
          {
            type: "p",
            text: "Most businesses with 5 to 30 people end up needing a little of each, and the order matters more than the title.",
          },
        ],
      },
      {
        id: "signs-you-need-each",
        heading: "Signs you need a fractional COO, an operations manager or systems first",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Decisions stall waiting on you.",
                text: "Managers hold work until you set priorities, and problems come back to the meeting week after week. That's a leadership gap, and it's where a fractional COO earns their keep.",
              },
              {
                lead: "The work is physical and daily.",
                text: "Vendors, crews, a site or a front desk. Someone has to be there every day, and the plan changes by the hour. That's an operations manager.",
              },
              {
                lead: "The same steps repeat.",
                text: "Onboarding, follow-ups, status updates, the Friday report. If you could write the steps on one page, they belong in a system before they go to a new hire.",
              },
            ],
          },
          {
            type: "p",
            text: "The repeatable work tends to hide the other two. Clear it out and it gets much easier to see whether you still need to hire, and for which job.",
          },
          {
            type: "p",
            text: "A 22-person construction company we worked with had its HR admin and owner buried in paperwork. Instead of hiring, they got an HR portal that gives back about 10 hours a week, roughly 500 hours a year. The full story is in the [HR portal case study](/work/construction-hr-portal).",
          },
        ],
      },
      {
        id: "order-that-works",
        heading: "The order that works for most small teams",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Write down the operations work",
                text: "For two weeks, list every operations task you and your team do, with how often it happens and how long it takes.",
              },
              {
                title: "Mark what repeats",
                text: "Anything that follows the same steps every time goes on one list. That's your system list.",
              },
              {
                title: "Build the systems before you hire",
                text: "Automate the system list inside the tools you already use. Every automation gets an owner, and failures get flagged to a person the same day.",
              },
              {
                title: "Hire for what's left",
                text: "If what remains is daily, hands-on work, hire an operations manager. If it's priorities and accountability, bring in a fractional COO for part of the week.",
              },
              {
                title: "Review every month",
                text: "Systems drift as the business changes. A short monthly review keeps them current and shows you the next thing to build.",
              },
            ],
          },
          {
            type: "p",
            text: "That's how our [fractional operations](/services/fractional-operations) work runs: build the systems first, then keep them running each month and add a new one at a time. If the real issue is that everything still routes through you, start with the guide to the [founder dependent business](/guides/founder-dependent-business).",
          },
        ],
      },
      {
        id: "self-check",
        heading: "Fractional COO self-check: what does your business need?",
        blocks: [
          { type: "p", text: "Answer yes or no." },
          {
            type: "list",
            ordered: true,
            items: [
              "You spend more than 10 hours a week on operations work.",
              "Your managers wait on you to set priorities.",
              "Most operations tasks follow the same steps every time.",
              "Nobody besides you knows where every project stands.",
              "The work needs someone on site every day.",
            ],
          },
          {
            type: "p",
            text: "**Yes to 3:** build systems first, whatever else you answered. **Yes to 2 and 4:** look at a fractional COO. **Yes to 5:** you'll likely need an operations manager once the systems are in. **Yes to 1 alone:** start with the two-week list above.",
          },
        ],
      },
      {
        id: "sort-it-with-ai",
        heading: "Use AI to sort your operations work",
        blocks: [
          {
            type: "p",
            text: "Paste in your two-week list. Leave out client and employee names.",
          },
          {
            type: "prompt",
            label: "Sort your operations work",
            text: "I own a __________ business with __ people and I want to figure out whether I need a fractional COO, an operations manager or better systems. Below is the operations work my team and I did in the last two weeks, with how often and how long each task took. For each task, tell me: whether it follows the same steps every time, whether it needs a decision from a leader, and whether it needs someone physically present. Then give me: the tasks that could become systems, the tasks that need a leader, the tasks that need a daily manager, and your recommendation with the reason. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a fractional COO?",
        a: "A fractional COO is a senior operations leader who works with your business part time, usually a set number of days or hours a month. They set priorities and hold the team to an operating rhythm. It suits companies that need operations leadership but not a full-time executive.",
      },
      {
        q: "What's the difference between a COO and an operations manager?",
        a: "A COO decides how the business runs: priorities and accountability. An operations manager runs the day to day inside that plan, like schedules and vendors. Small teams often need the second before the first.",
      },
      {
        q: "When should a small business bring in a fractional COO?",
        a: "When decisions stall waiting on the owner and the weekly meeting keeps reopening the same problems. If most of the load is repeatable work, build systems first and see what's left.",
      },
      {
        q: "Is a fractional operations team the same as a fractional COO?",
        a: "They overlap. A fractional COO is one leader. A fractional operations team, like ours, builds the systems and keeps them running each month, so the work comes off the owner's plate without another person to manage.",
      },
    ],
    related: {
      services: ["fractional-operations", "business-process-automation"],
      cases: ["construction-hr-portal"],
      guides: ["founder-dependent-business", "how-to-write-an-sop", "founder-led-sales"],
    },
  },

  // 7. Founder-led sales (from the Dec 14, 2026 search report)
  {
    kind: "guide",
    slug: "founder-led-sales",
    title: "Founder-Led Sales: How to Step Back",
    description:
      "Founder-led sales stalls when every lead waits on you. Keep the calls that need you and put replies and follow-up on a system, step by step.",
    h1: "How to take founder-led sales off your plate without losing deals",
    eyebrow: "Founder sales guide",
    intro:
      "Every new lead waits for you. You reply between jobs, write proposals at night and follow up when you remember. Here's how to keep the parts of founder-led sales that need you and hand off the rest.",
    name: "Founder-led sales",
    summary:
      "How a founder keeps the sales moments that need them and hands off replies, proposals and follow-up to systems and people.",
    keywords: {
      primary: "founder-led sales",
      secondary: ["founder led sales process", "how to get out of sales as a founder", "founder dependent sales", "sales process for small business"],
    },
    intent: "informational",
    updated: "2026-12-15",
    published: "2026-12-15",
    sections: [
      {
        id: "why-founder-led-sales-stalls",
        heading: "Why founder-led sales stalls as you grow",
        blocks: [
          {
            type: "p",
            text: "Founder-led sales works early for a simple reason. You're the best salesperson the company has. You know the work and you can quote it on the spot.",
          },
          {
            type: "p",
            text: "It breaks when the leads outnumber your free hours. Replies slip to the evening. Proposals get written at 11 p.m. The deal you were excited about on Tuesday gets its follow-up the next Monday, if it gets one at all.",
          },
          {
            type: "p",
            text: "**One number to check:** how long did your last five leads wait for a first reply? Look at the timestamps instead of your memory. If the answer is more than a day, deals are cooling before you ever talk to them.",
          },
        ],
      },
      {
        id: "what-needs-the-founder",
        heading: "What in sales actually needs the founder",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "The first conversation on big or unusual deals.",
                text: "Buyers want to meet the person who built the company. Keep this.",
              },
              {
                lead: "Pricing exceptions and custom scopes.",
                text: "These are judgment calls on margin and risk. Keep them too, until you've written your rules down.",
              },
              {
                lead: "Replies, scheduling, proposals and follow-ups.",
                text: "These follow the same steps every deal. They're where your hours go, and they're the part to hand off.",
              },
            ],
          },
          {
            type: "p",
            text: "I came up through sales, about 13 years at Cutco before TBG, and the habit that carries over is simple. Deals are won in the follow-up, and follow-up only happens reliably when it runs on a schedule instead of on someone's memory.",
          },
        ],
      },
      {
        id: "hand-off-founder-led-sales",
        heading: "How to take founder-led sales off your plate, step by step",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "List every step from inquiry to signed deal",
                text: "Use your last three deals. Write down who did each step and how long it took.",
              },
              {
                title: "Mark the steps that truly need you",
                text: "Usually the first call on large deals and anything off your normal pricing. Everything else is a candidate to hand off.",
              },
              {
                title: "Answer every inquiry in minutes, in your voice",
                text: "A first reply goes out right away with a link to book a call. AI drafts it from your past emails, and you approve the wording once.",
              },
              {
                title: "Build proposals from a template",
                text: "Scope and terms come from a template filled in with the call notes. You review and send instead of writing from a blank page.",
              },
              {
                title: "Put follow-up on a schedule",
                text: "If a proposal sits unanswered, a follow-up goes out on day 2, day 5 and day 10, and stops the moment they reply.",
              },
              {
                title: "Write the handoff rule",
                text: "Decide in writing which deals still come to you, by size or type. Everything else goes to whoever owns sales, even if that's a part-time role.",
              },
              {
                title: "Get a Monday pipeline brief",
                text: "One page every Monday: new leads, proposals out, deals that stalled and who owns each one.",
              },
            ],
          },
          {
            type: "p",
            text: "In earlier work, a digital products startup's AI content and follow-up cut marketing labor 70% and booked 40% more sales calls. The reply and follow-up steps are covered in depth in our [lead follow-up automation](/guides/lead-follow-up-automation) guide, and if you want it built, that's our [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation) service.",
          },
        ],
      },
      {
        id: "founder-led-sales-check",
        heading: "Founder-led sales check: how much runs through you?",
        blocks: [
          { type: "p", text: "Score one point for each yes." },
          {
            type: "list",
            items: [
              "Every inquiry gets a reply within an hour, even on your busiest day.",
              "Proposals start from a template.",
              "Follow-ups go out on a schedule without anyone remembering them.",
              "Someone besides you knows every open deal and its next step.",
              "You only step into deals that meet a written rule.",
            ],
          },
          {
            type: "p",
            text: "**4 or 5:** sales can grow without you; tighten the Monday brief. **2 or 3:** fix replies and follow-up first. **0 or 1:** you are the sales process right now, so start with step one above.",
          },
        ],
      },
      {
        id: "find-what-to-hand-off",
        heading: "Use AI to find what to hand off",
        blocks: [
          {
            type: "p",
            text: "Paste in the steps from your last three deals. Leave client names out.",
          },
          {
            type: "prompt",
            label: "Find what to hand off",
            text: "I own a __________ business and I want to take founder-led sales off my plate. Below is every step from first inquiry to signed deal for my last three deals, with who did each step and how long it took. For each step, tell me: whether it follows the same pattern every deal, whether it needs my judgment, and what it would take to hand it to a person or a system. Then give me: the steps to hand off first, a draft rule for which deals still come to me, and the questions I should answer before I finalize that rule. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
          },
          {
            type: "p",
            text: "Sales is usually the last thing a founder lets go of. For the rest of the business, see the guide to the [founder dependent business](/guides/founder-dependent-business).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is founder-led sales?",
        a: "Founder-led sales is when the founder runs most of the sales process: replying to leads, running calls, writing proposals and closing. It works early because the founder knows the work best. It stalls when the leads outnumber the founder's free hours.",
      },
      {
        q: "When should a founder step back from sales?",
        a: "Usually when leads wait more than a day for a first reply, or proposals get written at night because the day is full. Most founders keep the first call on big deals and hand off the steps that repeat.",
      },
      {
        q: "Can AI handle sales follow-up?",
        a: "AI can draft replies and follow-ups in your voice, send them on a schedule and hand any real conversation to a person. It works best on the steps that repeat every deal. Pricing exceptions and judgment calls stay with you.",
      },
      {
        q: "Do I need to hire a salesperson to get out of sales?",
        a: "Not always. Many businesses with 5 to 30 people get most of their sales time back by putting replies and follow-up on a system first. A hire makes more sense once the repeatable steps run without you.",
      },
    ],
    related: {
      services: ["crm-lead-follow-up-automation", "ai-agents"],
      cases: ["training-business-ecosystem"],
      guides: ["lead-follow-up-automation", "founder-dependent-business"],
    },
  },

  // 8. Wellness studio automation (from the Dec 14, 2026 search report)
  {
    kind: "guide",
    slug: "wellness-studio-automation",
    title: "Wellness Studio Automation, Step by Step",
    description:
      "Wellness studio automation for the front desk: inquiry replies, booking, intake, reminders, no-show follow-up and rebooking, inside the tools you already use.",
    h1: "Wellness studio automation from first inquiry to rebooking",
    eyebrow: "Front desk guide",
    intro:
      "Your front desk answers the phone, books the session, chases the intake form and calls yesterday's no-shows, often before the first client walks in. Here's how to automate each step of a wellness studio's client path inside the scheduling tool you already use.",
    name: "Wellness studio automation",
    summary:
      "How a wellness studio, spa or clinic automates inquiry replies, intake, reminders, no-shows and rebooking at the front desk.",
    keywords: {
      primary: "wellness studio automation",
      secondary: ["wellness center automation", "spa automation", "wellness center software", "front desk automation"],
    },
    intent: "informational",
    updated: "2026-12-15",
    published: "2026-12-15",
    sections: [
      {
        id: "where-front-desk-time-goes",
        heading: "Where a wellness studio's front desk time goes",
        blocks: [
          {
            type: "p",
            text: "Most of it goes to messages. Confirmations, reminders, intake nudges, no-show calls, rebooking texts. Each one takes a minute or two, so nobody counts them.",
          },
          {
            type: "p",
            text: "**One number to check:** for one week, tally every message your front desk sends by hand, grouped by type. Most studios have never counted, and the total usually runs to hours. Those hours come out of the time your staff spend with the people in the room.",
          },
        ],
      },
      {
        id: "client-path",
        heading: "The client path, and where each step leaks",
        blocks: [
          {
            type: "table",
            head: ["Step", "Where it leaks", "What to automate"],
            rows: [
              ["First inquiry", "Messages wait until someone is free between check-ins.", "An instant reply with your booking link and answers to the common questions."],
              ["Booking", "Back and forth to find a time.", "Self-booking with the right service and length."],
              ["Intake", "Forms get filled out at the front desk, late.", "Intake sent at booking, with a reminder if it isn't done 48 hours out."],
              ["Reminder", "Calls the day before, when someone remembers.", "Text and email reminders at set times, with a one-tap reschedule."],
              ["No-show", "A call later in the week, maybe.", "A same-day message offering a new time, and a note to staff if it happens twice."],
              ["Rebooking", "Clients drift away after a package ends.", "A rebooking message timed to their usual rhythm, and a flag for regulars who go quiet."],
            ],
          },
          {
            type: "p",
            text: "We build inside what you already use, like Mindbody or SimplePractice for scheduling and Calendly for consults. Where two tools don't talk to each other, we connect them with [n8n](/integrations/n8n), Make or [Zapier](/integrations/zapier) in your own accounts.",
          },
        ],
      },
      {
        id: "automate-the-front-desk",
        heading: "How to automate a wellness studio front desk, step by step",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Write down your client path",
                text: "From first message to rebooking, list every step and who handles it today.",
              },
              {
                title: "Count the hand-sent messages",
                text: "For one week, tally each message type. The biggest number is where you start.",
              },
              {
                title: "Turn on what your scheduler already does",
                text: "Most scheduling tools include reminders and intake forms that were never switched on. Check those before building anything.",
              },
              {
                title: "Connect the gaps between tools",
                text: "No-show follow-up and rebooking often need the scheduler to work with your email or text tool.",
              },
              {
                title: "Send anything unusual to a person",
                text: "Health questions and billing disputes go straight to staff with the context attached.",
              },
              {
                title: "Review the numbers monthly",
                text: "Track no-shows and rebookings each month so you can see what the changes did.",
              },
            ],
          },
        ],
      },
      {
        id: "keep-client-details-safe",
        heading: "Keep client details out of AI tools",
        blocks: [
          {
            type: "p",
            text: "Wellness businesses hold sensitive information. We keep client details out of AI tools and work inside your existing systems' permissions, and your compliance team signs off before anything goes live. Anything clinical stays in your clinical system, with your staff.",
          },
          {
            type: "p",
            text: "Our page on [automation for health and wellness practices](/industries/health-wellness-practices) covers intake, reminders and rebooking for clinics and practices in more depth.",
          },
        ],
      },
      {
        id: "front-desk-check",
        heading: "Front desk check: how automated is your studio?",
        blocks: [
          { type: "p", text: "Score one point for each yes." },
          {
            type: "list",
            items: [
              "New inquiries get a reply within minutes, even during a busy hour.",
              "Clients book themselves without back and forth.",
              "Intake is finished before the client arrives.",
              "No-shows get a message the same day without anyone remembering.",
              "Regulars who go quiet get flagged before they're gone.",
            ],
          },
          {
            type: "p",
            text: "**4 or 5:** your front desk is in good shape; look at rebooking next. **2 or 3:** start with reminders and no-shows. **0 or 1:** count the hand-sent messages this week and start with the biggest pile.",
          },
        ],
      },
      {
        id: "map-your-front-desk-with-ai",
        heading: "Use AI to map your front desk",
        blocks: [
          {
            type: "p",
            text: "Group last week's messages by type with counts only. No client names.",
          },
          {
            type: "prompt",
            label: "Map your front desk",
            text: "I own a __________ (wellness studio, spa or clinic) and I want to automate the routine work at my front desk. Below is every type of message my front desk sent by hand last week, with how many of each. There are no client names in it. For each message type, tell me: whether it follows the same pattern every time, which step of the client path it belongs to, and whether a scheduling tool can usually send it on its own. Then give me: the message types to automate first, a draft of each message in a warm, plain tone, and which messages should always come from a person. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What can a wellness studio automate?",
        a: "Inquiry replies, booking, intake forms, reminders, no-show follow-up and rebooking messages. Anything that follows the same steps for every client is a candidate. Health questions and complaints should go to a person.",
      },
      {
        q: "Can Mindbody or SimplePractice do this on their own?",
        a: "Scheduling tools like these include reminders and forms, and many studios haven't switched everything on. The gaps are usually between tools, like getting a website inquiry into booking or following up after a no-show. That's where a connection with n8n, Make or Zapier helps.",
      },
      {
        q: "How do you handle client privacy in a wellness studio?",
        a: "We keep client details out of AI tools and work inside your existing systems' permissions, and your compliance team signs off. We don't make compliance claims on your behalf, so the review and the final call stay with your team.",
      },
      {
        q: "Will automation make my studio feel less personal?",
        a: "Done well, it does the opposite. Clients get faster answers, and your staff spend the time they get back with the people in the room. Messages are written in your voice, and anything unusual goes to a person.",
      },
    ],
    related: {
      industries: ["health-wellness-practices"],
      services: ["ai-automation", "crm-lead-follow-up-automation"],
      integrations: ["zapier", "n8n"],
      cases: ["health-creator-content-engine"],
      guides: ["automate-client-onboarding"],
    },
  },

  // 9. ClickUp best practices (from the Dec 14, 2026 search report)
  {
    kind: "guide",
    slug: "clickup-best-practices",
    title: "ClickUp Best Practices for Small Teams",
    description:
      "ClickUp best practices from a ClickUp Verified Power User: the fixes we make first in a messy workspace, plus a 10-minute audit you can run today.",
    h1: "ClickUp best practices: what we fix first in a messy workspace",
    eyebrow: "ClickUp guide",
    intro:
      "Your team has ClickUp, and people still ask in Slack where things stand. Here are the ClickUp best practices we apply first when we inherit a messy workspace, plus a 10-minute audit you can run on yours today.",
    name: "ClickUp best practices",
    summary:
      "The ClickUp setup fixes we make first in a messy workspace, and a 10-minute audit for small teams.",
    keywords: {
      primary: "clickup best practices",
      secondary: ["clickup setup", "clickup workspace structure", "clickup audit", "clickup consultant"],
    },
    intent: "informational",
    updated: "2026-12-15",
    published: "2026-12-15",
    sections: [
      {
        id: "why-clickup-gets-messy",
        heading: "Why ClickUp workspaces get messy",
        blocks: [
          {
            type: "p",
            text: "ClickUp can do almost anything, so teams add a little of everything. A space per department, a status for every opinion, custom fields for a report someone wanted once. Six months later nobody trusts the board, and the real status lives in someone's head.",
          },
          {
            type: "p",
            text: "ClickUp is TBG's own system of record, and I'm a ClickUp Verified Power User, so these fixes come from running our own workspace as much as from client work.",
          },
          {
            type: "p",
            text: "**One number to check:** what share of your open tasks have both an owner and a due date? Filter the list and count. If it's under 80%, people are working from memory and ClickUp is only a record of what they remembered.",
          },
        ],
      },
      {
        id: "fixes-we-make-first",
        heading: "The fixes we make first",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Statuses that mean one thing.",
                text: "Each list gets a short set of statuses that match real stages of the work, and the same word means the same thing everywhere.",
              },
              {
                lead: "Structure that follows the work.",
                text: "Spaces and folders follow how work moves from sale to delivery, instead of mirroring the org chart.",
              },
              {
                lead: "Custom fields people fill in.",
                text: "We cut the fields nobody updates and make the few that matter required at the step where someone knows the answer.",
              },
              {
                lead: "Automations people trust.",
                text: "Each automation does one job and has a named owner. When one fails, someone hears about it.",
              },
              {
                lead: "Dashboards that match reality.",
                text: "Dashboards pull from statuses and dates people keep current, so a late project shows up as late.",
              },
            ],
          },
        ],
      },
      {
        id: "clickup-setup-step-by-step",
        heading: "How to set up or clean up a ClickUp workspace, step by step",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Map how work moves",
                text: "Before touching ClickUp, write down the stages a client or project goes through from sale to done.",
              },
              {
                title: "Archive before you rebuild",
                text: "Move old lists to an archive space so nothing is lost and the active workspace gets quiet.",
              },
              {
                title: "Set statuses per list",
                text: "Use the stages from step one. Keep it to the few a person can tell apart at a glance.",
              },
              {
                title: "Decide the required fields",
                text: "Owner and due date on every task, plus the two or three fields your reports truly need.",
              },
              {
                title: "Build templates for repeat work",
                text: "Client onboarding or a monthly report: one template each, with subtasks and owners already set.",
              },
              {
                title: "Add automations last",
                text: "Once the structure holds, automate assignments and reminders. Connect tools like HubSpot or Slack through [n8n](/integrations/n8n), Make or [Zapier](/integrations/zapier).",
              },
              {
                title: "Train the team and write it down",
                text: "A short walkthrough for everyone, and a doc inside the workspace that explains how it's set up and why.",
              },
            ],
          },
          {
            type: "p",
            text: "If you'd rather have it done for you, that's our work as [ClickUp consultants](/integrations/clickup). For a template in action, see [how to automate client onboarding](/guides/automate-client-onboarding).",
          },
        ],
      },
      {
        id: "clickup-audit",
        heading: "10-minute ClickUp audit",
        blocks: [
          { type: "p", text: "Score one point for each yes." },
          {
            type: "list",
            items: [
              "At least 80% of open tasks have an owner and a due date.",
              "Each status means the same thing on every list.",
              "Every custom field is filled in on most of the tasks that use it.",
              "Every automation has an owner and is written down somewhere.",
              "Your main dashboard would show a late project as late today.",
            ],
          },
          {
            type: "p",
            text: "**4 or 5:** your workspace is working; look at templates and integrations next. **2 or 3:** fix statuses and required fields first. **0 or 1:** start with step one above and map the work before you change anything.",
          },
        ],
      },
      {
        id: "plan-clickup-with-ai",
        heading: "Use AI to plan your ClickUp structure",
        blocks: [
          {
            type: "p",
            text: "Describe how a typical project moves. Leave client names out.",
          },
          {
            type: "prompt",
            label: "Plan your ClickUp structure",
            text: "I own a __________ business with __ people and I want to set up or clean up our ClickUp workspace. Below are the stages a typical project goes through from sale to done, the lists and statuses we use today, and the custom fields we have. For each stage, tell me: which list it belongs in, which status names to use, and which fields should be required at that stage. Then give me: a proposed space, folder and list structure, a status set for each list, the fields to delete, and the first automations to add. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What are the ClickUp best practices for a small team?",
        a: "Keep statuses few and consistent, structure the workspace around how work moves, require an owner and due date on every task, and use templates for work that repeats. Add automations once the structure holds, and write down how it's set up so new people can follow it.",
      },
      {
        q: "How should I structure my ClickUp workspace?",
        a: "Structure it around how work moves from sale to delivery. Many service businesses do well with separate spaces for sales and client delivery, with folders by client or project type. Map the stages of your work first and let them decide the shape.",
      },
      {
        q: "Should I clean up ClickUp or start over?",
        a: "Usually clean up. Archive what's old so nothing is lost, then rebuild around how work moves today. Starting from scratch tends to rebuild the same mess if the work itself was never mapped.",
      },
      {
        q: "Do you work as a ClickUp consultant?",
        a: "Yes. ClickUp is TBG's own system of record and I'm a ClickUp Verified Power User. We set up or clean up workspaces, build the templates and automations, and train your team inside your own account.",
      },
    ],
    related: {
      integrations: ["clickup", "zapier"],
      services: ["business-process-automation", "fractional-operations"],
      cases: ["training-business-ecosystem"],
      guides: ["how-to-write-an-sop", "automate-client-onboarding"],
    },
  },

  // 10. Seasonal hiring and temporary worker onboarding
  {
    kind: "guide",
    slug: "seasonal-hiring-onboarding",
    title: "Seasonal Hiring Checklist and Onboarding",
    description:
      "A seasonal hiring checklist for onboarding temporary workers in days: what to collect, how to bring returning crew back faster and how to close out the season.",
    h1: "Seasonal hiring: onboard temporary workers without burying your admin",
    eyebrow: "HR operations guide",
    intro:
      "Your busy season starts in three weeks and you need eight more people. Every one of them brings the same forms, signatures and accounts as a permanent hire, squeezed into a few days. Here's how to run seasonal hiring and temporary worker onboarding from one checklist, so the rush doesn't land on one person's desk.",
    name: "Seasonal hiring and onboarding",
    summary:
      "How to onboard seasonal and temporary workers fast, bring returning workers back without redoing everything, and close out cleanly when the season ends.",
    keywords: {
      primary: "seasonal hiring",
      secondary: [
        "onboarding temporary workers",
        "automate temporary worker onboarding",
        "seasonal employee onboarding",
        "temporary employee onboarding checklist",
        "seasonal hiring checklist",
      ],
    },
    intent: "informational",
    updated: "2026-12-29",
    published: "2026-12-21",
    sections: [
      {
        id: "why-seasonal-hiring-breaks-onboarding",
        heading: "Why seasonal hiring breaks your onboarding",
        blocks: [
          {
            type: "p",
            text: "A seasonal worker needs almost everything a permanent hire needs. Federal forms, tax forms, a signed handbook, payroll setup, maybe a uniform and a truck assignment. The difference is time. You have days, and you have several of them at once.",
          },
          {
            type: "p",
            text: "So the stack lands on whoever handles HR, usually an admin or the owner, right when the rest of the business is busiest. Steps get skipped because nobody had time, and nobody notices until a payroll run or an audit.",
          },
          {
            type: "p",
            text: "**One number to check:** add up the hours your last seasonal hire's paperwork took, counting everyone who touched it, then multiply by how many seasonal people you hire a year. That's the time a checklist and one link can win back.",
          },
          {
            type: "p",
            text: "Then check one more thing. How many of last season's workers came back, and did they fill out everything again from scratch?",
          },
        ],
      },
      {
        id: "what-is-different-about-temporary-workers",
        heading: "What's different about onboarding temporary workers",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Same forms, less time.",
                text: "Temporary workers carry the full stack. The I-9 and tax forms apply to seasonal employees the same way they apply to anyone else you hire directly.",
              },
              {
                lead: "Some of them have done this before.",
                text: "Returning workers are your fastest hires, if the system remembers them. Most small teams make them start over.",
              },
              {
                lead: "The end date is known on day one.",
                text: "Accounts, keys, equipment and final pay all need closing out, and the time to plan that is when they start.",
              },
              {
                lead: "Agency or direct makes a difference.",
                text: "If a staffing agency employs the worker, the agency usually handles their hiring forms and payroll. Your job is site access, safety and training. Check your agreement to see who owns what.",
              },
            ],
          },
          {
            type: "callout",
            title: "Who owns compliance",
            text: "We research the rules and build to them. Compliance review stays with the business, so confirm your process with your own HR or legal advisor, especially your state's rules on final pay.",
          },
        ],
      },
      {
        id: "seasonal-onboarding-step-by-step",
        heading: "How to onboard seasonal workers, step by step",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Build the checklist before the season",
                text: "Write down every form, account and item one seasonal hire needs, from accepted offer to their first full shift. Note who does each one. Do it in the quiet month before the season.",
              },
              {
                title: "Keep a list of who's coming back",
                text: "At the end of each season, mark who you'd hire again and keep their details on file. When they say yes, the system knows what's still valid and what has to be redone.",
              },
              {
                title: "Send one link from the accepted offer",
                text: "One event starts everything. The worker gets a welcome and a single link to their forms, and the admin gets a checklist with due dates for each hire.",
              },
              {
                title: "Collect forms and signatures in one place",
                text: "Use official forms with a compliant e-signature process. Each submitted form lands where one person approves it or sends it back with a note. ID images don't sit in email.",
              },
              {
                title: "Set the close-out on day one",
                text: "When someone starts, create their end-of-season tasks too: return equipment, turn off accounts, process final pay under your state's rule, and ask whether they'd come back.",
              },
              {
                title: "Make failures loud",
                text: "If a form is stuck or a worker hasn't finished by their start date, the admin hears about it that day. During a rush, silent gaps turn into payroll problems.",
              },
            ],
          },
          {
            type: "p",
            text: "This is the same pattern as [how to automate employee onboarding](/guides/automate-employee-onboarding), squeezed into a shorter window. We built it for a 22-person construction company as an HR portal with onboarding forms, compliant e-signatures, PTO and timesheets. It gave the HR admin and owner about 10 hours a week back. The [HR portal case study](/work/construction-hr-portal) walks through the build.",
          },
          {
            type: "p",
            text: "If you want it built for you, that's our [employee onboarding automation](/services/hr-onboarding-automation) service. Crew-based businesses can also see [automation for construction companies](/industries/construction-contractors) and [automation for home services businesses](/industries/home-services).",
          },
        ],
      },
      {
        id: "seasonal-onboarding-score",
        heading: "Seasonal onboarding checklist: how ready are you?",
        blocks: [
          { type: "p", text: "Score one point for each yes." },
          {
            type: "list",
            items: [
              "Your seasonal onboarding checklist exists before the season starts.",
              "New seasonal hires get their forms from one link before day one.",
              "Returning workers don't fill out everything again from scratch.",
              "End-of-season tasks are created on the day each worker starts.",
              "If a form is missing on someone's start date, a person knows that day.",
            ],
          },
          {
            type: "p",
            text: "**4 or 5:** you're ready; look at timesheets and scheduling next. **2 or 3:** build the checklist and the one link first. **0 or 1:** your season runs on memory, so start with step one this month.",
          },
        ],
      },
      {
        id: "plan-seasonal-hiring-with-ai",
        heading: "Use AI to plan your seasonal onboarding",
        blocks: [
          {
            type: "p",
            text: "Paste in what happens today when a seasonal worker starts. Leave out names and personal details.",
          },
          {
            type: "prompt",
            label: "Plan your seasonal onboarding",
            text: "I own a __________ business in __________ (state) and I hire about __ seasonal or temporary workers each year, mostly in __________ (months). I want to get them onboarded faster and close them out cleanly at the end of the season. Below is every step we take today, from offer accepted to their last day, with who does it. For each step, tell me: whether it's a form, a signature, an account, equipment or pay, whether a returning worker needs to redo it, and whether it involves a rule I should confirm with an advisor. Then give me: a checklist for day one, a checklist for the last day, the steps to automate first, and questions for my HR or legal advisor. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
          },
          {
            type: "p",
            text: "If this rush lands on you every year, that's the clearest sign of a [founder dependent business](/guides/founder-dependent-business). The fix is the same: write it down once and let a system carry it.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do seasonal employees need to fill out an I-9?",
        a: "Yes. If you hire them directly, seasonal and temporary employees complete Form I-9 like any other employee. If a staffing agency employs them, the agency usually handles it. Confirm your process with your own HR or legal advisor.",
      },
      {
        q: "Do returning seasonal workers have to redo their paperwork?",
        a: "Not always. For the I-9, a worker rehired within three years of their original form can often be handled with the rehire supplement instead of a new form. Tax and state forms depend on what changed. Keep returning workers' records organized so your advisor can tell you what's still valid.",
      },
      {
        q: "What should a seasonal hiring checklist include?",
        a: "Every form, account and item one hire needs from accepted offer to first full shift, with who handles each: hiring and tax forms, a signed handbook, payroll setup, uniform, equipment and site access. Add a last-day list too: equipment back, accounts off, final pay under your state's rule, and a note on whether you'd hire them again. Mark which items a returning worker can skip.",
      },
      {
        q: "How early should seasonal hiring start?",
        a: "Work back from your first busy day. Have the checklist built and tested with one hire before the rush, so the system has its problems found while you still have time to fix them.",
      },
      {
        q: "Can you automate onboarding for temporary workers?",
        a: "Yes. The form collection, signatures, reminders, account setup and end-of-season tasks can all run from one trigger. A person still welcomes them on site, answers questions and makes any legal judgment calls.",
      },
    ],
    related: {
      services: ["hr-onboarding-automation", "business-process-automation"],
      cases: ["construction-hr-portal"],
      guides: ["automate-employee-onboarding", "founder-dependent-business"],
      industries: ["construction-contractors", "home-services"],
    },
  },

  // 11. How to write an SOP (from the Dec 28 search report)
  {
    kind: "guide",
    slug: "how-to-write-an-sop",
    title: "How to Write an SOP: Template and Steps",
    description:
      "How to write an SOP your team will follow without asking you: a simple SOP template, examples for small businesses and the steps to write one in an afternoon.",
    h1: "How to write an SOP your team can follow without asking you",
    eyebrow: "Operations guide",
    intro:
      "Someone asks you how to send a quote. You explain it. Two weeks later a different person asks the same question, and you explain it again. That answer belongs in an SOP. Here's how to write one in an afternoon, with a template you can copy and examples from real small-business work.",
    name: "How to write an SOP",
    summary:
      "A plain SOP template, examples for small businesses and the steps to turn a task that lives in your head into one your team runs without you.",
    keywords: {
      primary: "how to write an sop",
      secondary: [
        "how to write sops",
        "how to write standard operating procedures",
        "sop template",
        "sop examples",
        "sop for small business",
        "business process documentation",
      ],
    },
    intent: "informational",
    updated: "2026-12-29",
    published: "2026-12-29",
    sections: [
      {
        id: "why-sops-dont-get-written",
        heading: "Why SOPs don't get written",
        blocks: [
          {
            type: "p",
            text: "Every owner knows they should write things down. It never happens, because explaining a task takes two minutes and writing it down feels like an hour. So you explain it, again and again, and the business keeps running through you.",
          },
          {
            type: "p",
            text: "The ones that do get written often sit unused. They're long, they live in a folder nobody opens, and they describe how the task worked a year ago.",
          },
          {
            type: "p",
            text: "**One number to check:** for one week, make a tally mark every time someone asks you how to do something you've explained before. Multiply by the minutes each answer took. That's the time your first few SOPs can win back, and it usually points straight at which one to write first.",
          },
        ],
      },
      {
        id: "what-a-good-sop-includes",
        heading: "What a good SOP includes",
        blocks: [
          {
            type: "leads",
            items: [
              { lead: "A trigger.", text: "What starts the task. \"A customer accepts a quote\" is a trigger. \"Sales stuff\" isn't." },
              { lead: "An owner.", text: "One role that does it. If two people share it, nobody does." },
              { lead: "Numbered steps that start with a verb.", text: "Open, check, send, file. One action per step, written the way you'd say it to a smart new hire." },
              { lead: "The decisions.", text: "The places where you'd normally use judgment. Write the rule you follow, like \"if a customer asks for a discount, the owner decides.\"" },
              { lead: "What done looks like.", text: "The finished state someone can check, so the task doesn't quietly stall at step four." },
            ],
          },
          {
            type: "p",
            text: "Here's a simple SOP template. Copy the left column into a doc or a task template and fill in the right.",
          },
          {
            type: "table",
            head: ["Section", "What to write", "Example: book a job after a quote"],
            rows: [
              ["Trigger", "What starts it", "Customer accepts the quote"],
              ["Owner", "One role", "Office coordinator"],
              ["Steps", "Numbered, one verb each", "1. Mark the quote won. 2. Book the date. 3. Send the confirmation. 4. Order materials."],
              ["Decisions", "The rule you follow", "Jobs over a set size go to the owner before booking"],
              ["Done", "What someone can check", "Job is on the calendar and the customer has a confirmation"],
              ["Where it lives", "The tool the work happens in", "Attached to the job task template"],
            ],
          },
        ],
      },
      {
        id: "how-to-write-an-sop-step-by-step",
        heading: "How to write an SOP, step by step",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Pick the task that interrupts you most",
                text: "Use your tally from the week. The best first SOP is a task that comes up often and follows the same steps every time.",
              },
              {
                title: "Record yourself doing it once",
                text: "Share your screen and talk through it the next time the task comes up for real. Say why you do each step, and say it out loud when you make a call. Ten minutes of recording beats an hour of staring at a blank doc.",
              },
              {
                title: "Turn the recording into steps",
                text: "Paste the transcript into an AI assistant with the prompt below and ask for a draft in the template. Then read it as if you'd never done the task. Cut anything that's there only because you were thinking out loud.",
              },
              {
                title: "Write down the decisions and the done line",
                text: "This is where most SOPs fall short. If a step needs your judgment, write the rule you actually use. If it really does need you, say so, and name when.",
              },
              {
                title: "Hand it over and watch it get used",
                text: "Give it to the person who will do the task and sit with them the first time, without helping. Every question they ask is a missing line. Add it.",
              },
              {
                title: "Put it where the work happens",
                text: "Attach the SOP to the task, the form or the template that kicks off the work, so nobody has to go looking for it. Update it when something goes wrong, while it's fresh.",
              },
            ],
          },
          {
            type: "p",
            text: "If your team already works in ClickUp, a task template with the SOP inside is the easiest home for it. The [ClickUp best practices guide](/guides/clickup-best-practices) shows how to set that up.",
          },
          {
            type: "p",
            text: "We did this for a training business. Member onboarding had to work without the founder, so we wrote step-by-step SOPs that let the team onboard members without technical hurdles or a call to him. The [course and membership launch case study](/work/training-business-ecosystem) covers the full build.",
          },
          {
            type: "callout",
            title: "Write it before you automate it",
            text: "An SOP is also the spec for automation. Once the steps are written down, it's clear which ones a system can do and which ones need a person. Automating a task nobody has written down makes the mess faster.",
          },
        ],
      },
      {
        id: "sop-examples-small-business",
        heading: "SOP examples for a small business",
        blocks: [
          {
            type: "p",
            text: "Start with the tasks that repeat every week and currently need you to answer a question. A few examples, each with the trigger and the done line that make it work:",
          },
          {
            type: "table",
            head: ["Business", "SOP", "Trigger", "Done looks like"],
            rows: [
              ["Clinic or practice", "Confirm tomorrow's appointments", "3 PM every weekday", "Every appointment is confirmed, moved or flagged"],
              ["Trades or home services", "Close out a finished job", "Tech marks the job complete", "Photos saved, invoice sent, review request out"],
              ["Consulting firm", "Kick off a new client", "Contract signed", "Welcome sent, kickoff booked, shared folder set up"],
              ["Any team", "Onboard a new hire", "Offer accepted", "Forms signed, accounts working, first week planned"],
            ],
          },
          {
            type: "p",
            text: "New hire onboarding is usually the biggest one. The guide to [how to automate employee onboarding](/guides/automate-employee-onboarding) starts from exactly this kind of written checklist.",
          },
        ],
      },
      {
        id: "sop-score",
        heading: "SOP check: how much of your business is written down?",
        blocks: [
          { type: "p", text: "Score one point for each yes." },
          {
            type: "list",
            items: [
              "Your three most frequent tasks each have a written SOP.",
              "Each SOP names one owner and what done looks like.",
              "Your SOPs live inside the tool where the work starts.",
              "Someone other than you has followed each SOP without asking a question.",
              "An SOP got updated in the last month because something went wrong.",
            ],
          },
          {
            type: "p",
            text: "**4 or 5:** you're ready to automate the steps that repeat. **2 or 3:** finish the top three before writing more. **0 or 1:** start with the tally this week and record one task.",
          },
        ],
      },
      {
        id: "write-an-sop-with-ai",
        heading: "Use AI to turn a recording into an SOP",
        blocks: [
          {
            type: "p",
            text: "Record yourself doing the task once, then paste the transcript in. Leave out client names and personal details.",
          },
          {
            type: "prompt",
            label: "Turn a recording into an SOP",
            text: "I own a __________ business and I want to turn one task into an SOP someone on my team can follow without asking me. The task is __________ and the person who will do it is our __________ (role). Below is a transcript of me doing it once and talking through it. For each step, tell me: 1. the action, starting with a verb, 2. any decision I made and the rule behind it, 3. anything I skipped over that a new person wouldn't know. Then give me: - the SOP in this order: trigger, owner, numbered steps, decisions, done looks like - the steps that could be automated later - the questions I should answer before I hand it over. If anything in my transcript is unclear, ask me before you answer.\n\n[paste here]",
          },
          {
            type: "p",
            text: "Every SOP you write takes one more task off your plate. Keep going and you end up with a business that doesn't run through you, which is the whole point of fixing a [founder dependent business](/guides/founder-dependent-business).",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is an SOP?",
        a: "An SOP, or standard operating procedure, is a written set of steps for doing a recurring task the same way every time. A useful one names what starts the task, who owns it, the steps, the decisions along the way and what done looks like.",
      },
      {
        q: "What's the best format for an SOP?",
        a: "A numbered checklist works for most small-business tasks, with a short screen recording for anything visual. Keep it inside the tool where the work starts, such as a task template, so people see it at the moment they need it.",
      },
      {
        q: "How long should an SOP be?",
        a: "One page or less for most tasks. If it runs longer, it's usually two tasks stuck together. Split it at the point where a different person takes over or the trigger changes.",
      },
      {
        q: "Can AI write SOPs for me?",
        a: "AI can write a good first draft from a recording or transcript of you doing the task. The person who does the task should still read it, try it and fix what's missing. AI doesn't know the judgment calls you never said out loud.",
      },
    ],
    related: {
      services: ["fractional-operations", "business-process-automation"],
      cases: ["training-business-ecosystem"],
      guides: ["founder-dependent-business", "clickup-best-practices", "automate-employee-onboarding"],
      integrations: ["clickup"],
    },
  },
];
