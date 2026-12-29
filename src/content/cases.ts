import type { EntryInput } from "./types";

/**
 * Case studies. Every number comes from the Proof section of docs/content-brief.md.
 * Clients stay anonymous. Disclosures are required where the brief gives one.
 * Never tie the supplement brand to the health creator, never name the practitioner,
 * and never connect the health creator to any $1M figure.
 */
export const cases: EntryInput[] = [
  {
    kind: "case",
    slug: "construction-hr-portal",
    title: "HR Portal Case Study: Construction Company",
    description:
      "HR portal case study: how a 22-person construction company got about 10 hours a week back with PTO, timesheets and onboarding in one place. No new hire.",
    h1: "How a 22-person construction company got 10 hours a week back with an HR portal",
    eyebrow: "Case study · HR portal",
    intro:
      "A 22-person construction company was too big for spreadsheets and too small for ADP. We built an HR portal in their own account, shipped version 1 within 30 days, and gave the HR admin and owner about 10 hours a week back.",
    name: "Construction HR portal",
    summary:
      "An HR portal for a 22-person construction company that covers time off and timesheets with job-site checks, plus onboarding forms and signed documents. About 10 hours a week back.",
    keywords: {
      primary: "hr portal case study",
      secondary: ["construction hr portal", "employee onboarding automation", "hr automation for construction companies"],
    },
    intent: "informational",
    updated: "2026-12-11",
    published: "2026-12-11",
    client: "Construction company · 22 people · HR portal",
    stats: [
      { value: "~10 hrs", label: "a week back for the HR admin and owner" },
      { value: "~500 hrs", label: "a year, with no new hire" },
      { value: "30 days", label: "to version 1" },
      { value: "22", label: "employees using it today" },
    ],
    sections: [
      {
        id: "the-bottleneck",
        heading: "The bottleneck",
        blocks: [
          {
            type: "p",
            text: "At 22 people, this construction company sat in an awkward spot. Too big for spreadsheets. Too small for ADP.",
          },
          {
            type: "p",
            text: "So the HR work ran by hand. Time off requests and timesheets with job-site checks went through two people: the HR admin and the owner. So did onboarding forms and signed documents. When either of them was busy, everything else waited.",
          },
          {
            type: "p",
            text: "That's the quiet cost of a founder-shaped HR process. Nothing breaks. It just eats about 10 hours a week, every week, from the two people who can least afford it.",
          },
        ],
      },
      {
        id: "what-we-built",
        heading: "What we built",
        blocks: [
          {
            type: "p",
            text: "We built one HR portal that holds the whole employee side of the business. It's the same kind of system we set up as part of [employee onboarding automation](/services/hr-onboarding-automation), shaped around how a construction crew actually works.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Time off (PTO).",
                text: "Employees request time off in the portal. Requests land in one place, and balances follow the accrual rules we researched before building.",
              },
              {
                lead: "Timesheets with job-site checks.",
                text: "Hours get logged against a job site, so the admin can see where the work happened before approving.",
              },
              {
                lead: "Onboarding forms.",
                text: "New hires fill out their paperwork in the portal and sign it with compliant e-signatures.",
              },
              {
                lead: "A document library.",
                text: "Signed documents live in one place, attached to the right employee.",
              },
              {
                lead: "An admin onboarding area.",
                text: "The HR admin opens each form, then approves it or sends it back. No more chasing paper to find out what's missing.",
              },
            ],
          },
        ],
      },
      {
        id: "decisions-that-mattered",
        heading: "Decisions that mattered",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Research came first.",
                text: "Before we built anything, we worked through I-9 rules and compliant e-signatures under ESIGN and UETA. We also checked how Texas PTO accrual works under the Payday Law. HR software that gets the rules wrong just moves the risk somewhere harder to see.",
              },
              {
                lead: "Official forms stayed official.",
                text: "Government forms like the I-9 kept their official format. The portal handles the routing and keeps the signed copies.",
              },
              {
                lead: "ID images are never stored.",
                text: "Identity documents get checked during onboarding, and the images are never kept in the portal. Less sensitive data sitting around means less to protect.",
              },
              {
                lead: "PTO alerts fail loudly.",
                text: "If a time off alert can't go out, someone hears about it right away. A silent failure here means a request nobody sees.",
              },
              {
                lead: "The client owns it.",
                text: "We handed the portal over to the client's own account, documented, so the company keeps it whether or not we stay involved.",
              },
            ],
          },
        ],
      },
      {
        id: "the-result",
        heading: "The result",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "~10 hrs", label: "a week back in total" },
              { value: "~8 hrs", label: "a week for the HR admin" },
              { value: "2 to 3 hrs", label: "a week for the owner" },
              { value: "~500 hrs", label: "a year" },
            ],
          },
          {
            type: "p",
            text: "Version 1 shipped within 30 days. It went live on May 20, 2026 for 18 employees. Today 22 people use it. The company got roughly 500 hours a year back without hiring anyone.",
          },
        ],
      },
      {
        id: "what-you-can-take-from-this",
        heading: "What you can take from this",
        blocks: [
          {
            type: "p",
            text: "**Count the hours before you buy software.** If one or two people approve every HR request, that time is real and you can measure it. Write it down task by task for one normal week.",
          },
          {
            type: "p",
            text: "Then check the rules for your state before anything gets automated. Our guide on [how to automate employee onboarding](/guides/automate-employee-onboarding) walks through the order we use.",
          },
          {
            type: "prompt",
            label: "Find your HR hours",
            text: "I own a __________ business with __ employees and I want to see how much HR admin work runs through one or two people. For each task in my list, tell me: who handles it today and roughly how many minutes a week it takes. Then give me: a weekly hours total and the two tasks to move into a system first. If anything in my list is unclear, ask me before you answer. [paste here]",
          },
          { type: "cta", variant: "leak-review", src: "case-construction-hr-portal" },
        ],
      },
      {
        id: "how-it-was-delivered",
        heading: "How it was delivered",
        blocks: [
          {
            type: "p",
            text: "The portal was built in the client's own account and documented there. Version 1 went live within 30 days, and the team has grown into it since, from 18 employees at launch to 22 today.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How long did the HR portal take to build?",
        a: "Version 1 was delivered within 30 days. It went live on May 20, 2026 for 18 employees, and 22 employees use it today.",
      },
      {
        q: "How much time did the HR portal save?",
        a: "About 10 hours a week: roughly 8 for the HR admin and 2 to 3 for the owner. That adds up to roughly 500 hours a year, with no new hire.",
      },
      {
        q: "Does the HR portal store employee ID images?",
        a: "No. ID images are never stored in the portal. Government forms like the I-9 keep their official format while the portal handles routing and signed copies.",
      },
      {
        q: "Who owns the HR portal after it's built?",
        a: "The client does. We handed it over to the company's own account with documentation, so they keep it and can run it without us.",
      },
    ],
    related: {
      services: ["hr-onboarding-automation", "business-process-automation", "fractional-operations"],
      industries: ["construction-contractors"],
      cases: ["training-business-ecosystem"],
      guides: ["automate-employee-onboarding"],
    },
  },
  {
    kind: "case",
    slug: "training-business-ecosystem",
    title: "Course and Membership Launch Case Study",
    description:
      "Course and membership launch case study: a coaching business turned custom 1:1 work into a live cohort and an evergreen course. $55K+ in year one.",
    h1: "Turning custom 1:1 coaching into a course and membership launch",
    eyebrow: "Case study · Course launch",
    intro:
      "An expert-led coaching organization was buried in fully custom 1:1 work and the founder was burning out. We turned their framework into a live training, an evergreen course and a paid membership that brought in $55K+ in the first year.",
    name: "Training business ecosystem",
    summary:
      "A coaching organization turned its framework into a 3-day live training and an evergreen course, with a tiered membership on top. $55K+ first-year revenue.",
    keywords: {
      primary: "course and membership launch case study",
      secondary: ["coaching business automation", "evergreen course launch", "membership launch"],
    },
    intent: "informational",
    updated: "2026-12-11",
    published: "2026-12-11",
    client: "Expert-led training business · coaching organization · course and membership",
    stats: [
      { value: "$55K+", label: "first-year revenue" },
      { value: "$30K", label: "from the first live cohort" },
      { value: "20%", label: "team growth in 6 months" },
      { value: "2", label: "cohorts a year" },
    ],
    sections: [
      {
        id: "the-bottleneck",
        heading: "The bottleneck",
        blocks: [
          {
            type: "p",
            text: "Every client got a fully custom 1:1 engagement. That sounds like great service, and it was. It also meant the founder rebuilt the same framework from scratch for each person.",
          },
          {
            type: "p",
            text: "Custom work only scales with the founder's calendar. More clients meant more hours, and the founder was already burning out. The business had a proven method with no way to sell it except one person at a time.",
          },
        ],
      },
      {
        id: "what-we-built",
        heading: "What we built",
        blocks: [
          {
            type: "p",
            text: "We packaged the framework once. Then we built the pieces that let the team sell and deliver it without the founder in every step.",
          },
          {
            type: "steps",
            items: [
              {
                title: "Package the framework as a live training.",
                text: "We turned the method into a 3-day live virtual training. The first live cohort brought in $30K.",
              },
              {
                title: "Turn it into an evergreen course.",
                text: "The live material became an evergreen course, relaunched twice a year so there are 2 cohorts annually.",
              },
              {
                title: "Add a paid membership.",
                text: "Members get ongoing access, with tiers that separate corporate clients from individual clients.",
              },
              {
                title: "Build the pages and funnels.",
                text: "Landing pages and email funnels carry people from interest to enrollment.",
              },
              {
                title: "Write the SOPs.",
                text: "Step-by-step SOPs let the team onboard members without technical hurdles or a call to the founder.",
              },
            ],
          },
          {
            type: "p",
            text: "Most of this is [business process automation](/services/business-process-automation): the same handoffs, done the same way, every time someone buys.",
          },
        ],
      },
      {
        id: "decisions-that-mattered",
        heading: "Decisions that mattered",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Live first, evergreen second.",
                text: "The framework ran as a live cohort before it became a course. That first cohort tested the material with real buyers and paid $30K while doing it.",
              },
              {
                lead: "Launches on a schedule.",
                text: "The course relaunches twice a year. The team gets two planned cohorts to prepare for, with dates everyone can see coming.",
              },
              {
                lead: "Separate tiers for corporate and individual clients.",
                text: "Corporate buyers and individuals need different access, so the membership gives each group its own tier.",
              },
              {
                lead: "SOPs so the team runs onboarding.",
                text: "Member onboarding had to work without the founder. Clear SOPs made that possible.",
              },
            ],
          },
        ],
      },
      {
        id: "the-result",
        heading: "The result",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "$55K+", label: "first-year revenue" },
              { value: "$30K", label: "from the first live cohort" },
              { value: "20%", label: "team growth in 6 months" },
              { value: "2", label: "cohorts a year" },
            ],
          },
          {
            type: "p",
            text: "The business went from one founder delivering custom work to a team running a repeatable offer. The team grew 20% in six months, and the course now runs two cohorts a year.",
          },
        ],
      },
      {
        id: "what-you-can-take-from-this",
        heading: "What you can take from this",
        blocks: [
          {
            type: "p",
            text: "**Your framework is probably hiding in your client work.** Look at your last five custom engagements. Whatever you explained in all five is the course.",
          },
          {
            type: "p",
            text: "If you're the bottleneck in delivery too, our guide to the [founder dependent business](/guides/founder-dependent-business) covers how to move work off your plate in the right order.",
          },
          {
            type: "prompt",
            label: "Find the framework in your 1:1 work",
            text: "I own a __________ business and I want to turn my 1:1 client work into a group program. For each client engagement I describe, tell me: which steps I repeated and which were truly custom. Then give me: the repeated steps as an ordered framework and a first draft outline for a 3-day live training. If anything in my list is unclear, ask me before you answer. [paste here]",
          },
          { type: "cta", variant: "leak-review", src: "case-training-business" },
        ],
      },
      {
        id: "how-it-was-delivered",
        heading: "How it was delivered",
        blocks: [
          {
            type: "p",
            text: "The build covered the membership along with its landing pages and email funnels. The team onboards members with the SOPs we wrote. Keeping launches on schedule and the systems current is the kind of work a [fractional operations](/services/fractional-operations) team picks up after launch.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How do you turn 1:1 coaching into a course?",
        a: "Start by finding the steps you repeat with every client and package them as a framework. In this case we ran it first as a 3-day live virtual training, then turned it into an evergreen course with a paid membership alongside it.",
      },
      {
        q: "How much revenue did the course and membership bring in?",
        a: "The business made $55K+ in first-year revenue. The first live cohort alone brought in $30K.",
      },
      {
        q: "How often does the course launch?",
        a: "The evergreen course relaunches twice a year, so the business runs 2 cohorts annually. That gives the team a predictable launch calendar.",
      },
      {
        q: "How does the team onboard new members without the founder?",
        a: "We wrote SOPs so the team can onboard members without technical hurdles. Landing pages and email funnels handle the steps before someone joins.",
      },
    ],
    related: {
      services: ["business-process-automation", "fractional-operations", "crm-lead-follow-up-automation"],
      industries: ["training-education"],
      cases: ["health-creator-content-engine", "solo-newsletter-rhythm"],
      guides: ["founder-dependent-business", "how-to-write-an-sop"],
    },
  },
  {
    kind: "case",
    slug: "health-creator-content-engine",
    title: "Content Engine Case Study: Health Creator",
    description:
      "Content engine case study: one weekly recording feeds a podcast and 10 to 15 clips, plus blog posts and newsletters, for a creator with 1M+ followers.",
    h1: "A content engine that runs while the creator just records",
    eyebrow: "Case study · Content engine",
    intro:
      "A holistic health practitioner's content all depended on him, and clinic hours capped how much he could make. We built a content engine where he shows up to record and a lean team on SOPs handles the rest.",
    name: "Health creator content engine",
    summary:
      "A content engine for a health and wellness creator where one weekly recording feeds podcast episodes and short clips, plus blogs and newsletters. 1M+ followers.",
    keywords: {
      primary: "content engine case study",
      secondary: ["podcast content repurposing", "short-form clip pipeline", "content automation for health creators"],
    },
    intent: "informational",
    updated: "2026-12-11",
    published: "2026-12-11",
    client: "Health and wellness creator · holistic health practitioner · content engine",
    disclosure: "I hold an ownership stake in this business.",
    stats: [
      { value: "1M+", label: "followers across 5 platforms" },
      { value: "30K+", label: "downloads a month" },
      { value: "25K", label: "email subscribers" },
      { value: "$5K+", label: "sponsorship packages" },
    ],
    sections: [
      {
        id: "the-bottleneck",
        heading: "The bottleneck",
        blocks: [
          {
            type: "p",
            text: "Every episode and every post needed him. And he was a practitioner first, so content had to fit around clinic hours.",
          },
          {
            type: "p",
            text: "That's a hard ceiling. When the person with the expertise is also the person doing the editing and posting, the content plan is only as big as his free evenings. A full week at the clinic meant a quiet week online.",
          },
          {
            type: "p",
            text: "The knowledge was there. The audience was there. What was missing was a way to turn one hour of his time into a week of content without him touching it again.",
          },
        ],
      },
      {
        id: "what-we-built",
        heading: "What we built",
        blocks: [
          {
            type: "p",
            text: "We built the engine around one habit: he records, and the system takes it from there. Much of it is the repurposing work we describe under [AI automation](/services/ai-automation).",
          },
          {
            type: "leads",
            items: [
              {
                lead: "A dual-format podcast.",
                text: "Each week there's a 30-minute long-form episode and a 3-minute quick tip. Two formats for two kinds of listener.",
              },
              {
                lead: "A clip system.",
                text: "Every episode produces 10 to 15 short videos for social.",
              },
              {
                lead: "A written pipeline.",
                text: "Every recording becomes two blog posts and two newsletters.",
              },
              {
                lead: "SOPs and a lean team.",
                text: "Documented steps let a small team handle everything after the recording, from editing through promotion.",
              },
            ],
          },
          { type: "h3", text: "One week, start to finish" },
          {
            type: "steps",
            items: [
              { title: "Record the week's episode and quick tip.", text: "This is the only step that needs him." },
              { title: "Edit both formats.", text: "The team follows the editing SOP for the long episode and the short tip." },
              { title: "Cut the clips.", text: "The clip system pulls 10 to 15 short videos from the episode." },
              { title: "Write from the recording.", text: "The same session becomes two blog posts and two newsletters." },
            ],
          },
        ],
      },
      {
        id: "decisions-that-mattered",
        heading: "Decisions that mattered",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "One recording feeds everything.",
                text: "Every format starts from the same session. He never has to sit down a second time to write.",
              },
              {
                lead: "Two formats on purpose.",
                text: "A long episode and a short tip each week give listeners a choice of how much time to spend.",
              },
              {
                lead: "SOPs before headcount.",
                text: "The team stays lean because the steps are written down. New help can follow the SOPs without learning everything from him.",
              },
              {
                lead: "His only job is to show up.",
                text: "Recording is the one task that needs the practitioner. Everything else was moved off his plate.",
              },
            ],
          },
        ],
      },
      {
        id: "the-result",
        heading: "The result",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "1M+", label: "followers" },
              { value: "30K+", label: "downloads a month" },
              { value: "25K", label: "email subscribers" },
              { value: "$5K+", label: "sponsorship packages" },
            ],
          },
          { type: "p", text: "The 1M+ followers are spread across these platforms:" },
          { type: "list", items: ["TikTok", "Instagram", "Facebook", "YouTube", "LinkedIn"] },
          {
            type: "p",
            text: "The audience is big enough now to support $5K+ sponsorship packages, and the email list sits at 25K subscribers. He still just shows up to record.",
          },
        ],
      },
      {
        id: "what-you-can-take-from-this",
        heading: "What you can take from this",
        blocks: [
          {
            type: "p",
            text: "**Find the one task only you can do, and protect it.** For most experts it's the thinking and the talking. Editing and posting can live on SOPs.",
          },
          {
            type: "p",
            text: "If you run a practice, keep the engine on education and your own recordings. Use no patient or client names, and frame health content around what supports wellbeing. Our page on [automation for health and wellness practices](/industries/health-wellness-practices) covers how we set that up.",
          },
          {
            type: "prompt",
            label: "Map one recording into a week of content",
            text: "I own a __________ business and I want one weekly recording to feed all my content. For each channel I list, tell me: what format it needs and how many pieces one recording could produce. Then give me: a weekly checklist a team member could follow after I hit stop. If anything in my list is unclear, ask me before you answer. [paste here]",
          },
          { type: "cta", variant: "leak-review", src: "case-health-creator" },
        ],
      },
      {
        id: "how-it-was-delivered",
        heading: "How it was delivered",
        blocks: [
          {
            type: "p",
            text: "The engine runs on SOPs and a lean team. Each weekly recording moves through the same steps, so output holds steady even in a busy week at the clinic.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many short videos come from one podcast episode?",
        a: "Each episode produces 10 to 15 short videos through the clip system. The same recording also becomes two blog posts and two newsletters.",
      },
      {
        q: "What does the creator have to do each week?",
        a: "He shows up to record. SOPs and a lean team handle everything that follows, from editing through promotion.",
      },
      {
        q: "What results did the content engine produce?",
        a: "The creator has 1M+ followers across five social platforms and 30K+ podcast downloads a month. The email list has 25K subscribers, and sponsorship packages sell for $5K+.",
      },
      {
        q: "Do you have a financial interest in this business?",
        a: "Yes. I hold an ownership stake in this business, and I disclose it on this case study so you can weigh the results with that in mind.",
      },
    ],
    related: {
      services: ["ai-automation", "ai-agents", "fractional-operations"],
      industries: ["health-wellness-practices"],
      cases: ["solo-newsletter-rhythm", "training-business-ecosystem"],
      guides: ["founder-dependent-business"],
    },
  },
  {
    kind: "case",
    slug: "supplement-email-program",
    title: "Email Marketing Case Study: Supplement Brand",
    description:
      "Email marketing case study: a bootstrapped supplement brand built on Shopify, Klaviyo and Zapier now makes $20K+ a month from email with no ad spend.",
    h1: "How a bootstrapped supplement brand built $20K+ a month in email sales",
    eyebrow: "Case study · Email marketing",
    intro:
      "A bootstrapped supplement brand had no email infrastructure at all. We built automated flows and segments, weekly campaigns, plus a claims review step, and email now brings in $20K+ a month with no ad spend.",
    name: "Supplement email program",
    summary:
      "An email program for a bootstrapped supplement brand, built on Shopify and Klaviyo with Zapier. $20K+ a month in email sales with no ad spend and a 55% open rate.",
    keywords: {
      primary: "email marketing case study",
      secondary: ["klaviyo case study", "supplement email marketing", "shopify email automation"],
    },
    intent: "informational",
    updated: "2026-12-11",
    published: "2026-12-11",
    client: "Bootstrapped supplement brand · email program",
    disclosure: "Paid partly in equity.",
    stats: [
      { value: "$20K+", label: "a month in email sales, no ad spend" },
      { value: "55K", label: "email subscribers" },
      { value: "55%", label: "open rate" },
      { value: "1.75%", label: "click-through rate" },
    ],
    sections: [
      {
        id: "the-bottleneck",
        heading: "The bottleneck",
        blocks: [
          {
            type: "p",
            text: "The brand was bootstrapped and had no email infrastructure. No flows. No regular send.",
          },
          {
            type: "p",
            text: "For a product people reorder, that's money left on the table every day. Someone buys once and hears nothing. The next purchase depends on them remembering the brand on their own.",
          },
          {
            type: "p",
            text: "And with no ad budget to fall back on, every sale the brand missed by staying quiet was a sale it had no other way to win back.",
          },
        ],
      },
      {
        id: "what-we-built",
        heading: "What we built",
        blocks: [
          {
            type: "p",
            text: "We built the program on Shopify and Klaviyo, with Zapier connecting the pieces. It's the same follow-up logic we use in [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation), pointed at customers who have already bought.",
          },
          {
            type: "table",
            head: ["Flow", "When it runs"],
            rows: [
              ["Welcome", "When someone subscribes"],
              ["Abandoned cart", "When someone leaves items in the cart"],
              ["Post-purchase", "After an order"],
              ["Back-in-stock", "When a product someone wanted is available again"],
            ],
          },
          {
            type: "p",
            text: "Those four flows run every day without anyone pressing send. The rest of the program sits on top of them.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "15+ segments.",
                text: "Subscribers are grouped by product interest or by purchase history and behavior, so each send goes to the people it fits.",
              },
              {
                lead: "Weekly story-driven campaigns.",
                text: "One campaign a week, built around a story.",
              },
              {
                lead: "An AI support chatbot.",
                text: "Customers get a first answer on support questions from an AI chatbot.",
              },
              {
                lead: "QA plus label and claims review.",
                text: "Every piece of copy gets checked before it ships.",
              },
            ],
          },
        ],
      },
      {
        id: "decisions-that-mattered",
        heading: "Decisions that mattered",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Claims review on every piece of copy.",
                text: "Supplement marketing has rules. Each email is checked for structure/function wording and the FDA disclaimer, and it's held to ad rules before it goes out. Copy says what a product supports and stops there.",
              },
              {
                lead: "Segments before volume.",
                text: "Sending more only works when the right people get each message. The 15+ segments came first.",
              },
              {
                lead: "Stories over discounts.",
                text: "Weekly campaigns lead with a story. That keeps the list reading without training it to wait for a sale.",
              },
              {
                lead: "Build where the brand owns it.",
                text: "The store runs on Shopify. Klaviyo and Zapier connect to it in the brand's own accounts, so the brand keeps every piece.",
              },
            ],
          },
        ],
      },
      {
        id: "the-result",
        heading: "The result",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "$20K+", label: "a month in email sales" },
              { value: "55K", label: "email subscribers" },
              { value: "55%", label: "open rate" },
              { value: "1.75%", label: "click-through rate" },
            ],
          },
          {
            type: "p",
            text: "Email now brings in $20K+ a month with no ad spend behind it. The list has grown to 55K subscribers, and they open at 55%.",
          },
          {
            type: "p",
            text: "Hold that against your own list. If you send email today, your open rate is the first number to check, and the flows above are the first place to look if it's low.",
          },
        ],
      },
      {
        id: "what-you-can-take-from-this",
        heading: "What you can take from this",
        blocks: [
          {
            type: "p",
            text: "**Start with the flows.** A welcome flow and an abandoned cart flow work every day whether you send a campaign or not. Check your own store right now: what happens today when someone leaves a full cart?",
          },
          {
            type: "p",
            text: "If the answer is nothing, that's your first build. Campaigns can wait a week. Flows earn while you sleep.",
          },
          {
            type: "p",
            text: "Our guide to [lead follow up automation](/guides/lead-follow-up-automation) uses the same thinking for service businesses.",
          },
          {
            type: "prompt",
            label: "Find the missing flows in your store",
            text: "I own a __________ business and I want to find the gaps in my email follow-up. For each customer moment I list, tell me: whether an automated email should go out and what it should say in one line. Then give me: the two flows to build first and why. If anything in my list is unclear, ask me before you answer. [paste here]",
          },
          { type: "cta", variant: "leak-review", src: "case-supplement-email" },
        ],
      },
      {
        id: "tools-used",
        heading: "Tools used",
        blocks: [
          {
            type: "p",
            text: "Shopify runs the store and Klaviyo runs the flows and campaigns. [Zapier](/integrations/zapier) connects the steps between them. Everything lives in the brand's own accounts.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Which tools did the supplement email program use?",
        a: "The program runs on Shopify and Klaviyo, with Zapier connecting the steps. Everything lives in the brand's own accounts.",
      },
      {
        q: "How much revenue does the email program bring in?",
        a: "Email brings in $20K+ a month with no ad spend. The list has 55K subscribers with a 55% open rate and a 1.75% click-through rate.",
      },
      {
        q: "How do you keep supplement emails compliant?",
        a: "Every piece of copy goes through QA plus label and claims review. That review covers structure/function wording and the FDA disclaimer, and it holds copy to ad rules.",
      },
      {
        q: "How were you paid for this work?",
        a: "This engagement was paid partly in equity. I disclose that here so you can read the results with it in mind.",
      },
    ],
    related: {
      services: ["email-marketing", "crm-lead-follow-up-automation", "business-process-automation", "ai-agents"],
      integrations: ["klaviyo", "zapier"],
      cases: ["solo-newsletter-rhythm"],
      guides: ["lead-follow-up-automation"],
    },
  },
  {
    kind: "case",
    slug: "solo-newsletter-rhythm",
    title: "Beehiiv Newsletter Case Study: Solo Founder",
    description:
      "Newsletter case study: a solo founder sends a weekly Beehiiv newsletter every Tuesday, even when input is late. 4,450 subscribers and a 55% open rate.",
    h1: "A weekly newsletter that ships every Tuesday, even when input is late",
    eyebrow: "Case study · Newsletter",
    intro:
      "A solo founder wanted a weekly newsletter without running the back end, and their input often landed late. We set it up on Beehiiv with a fixed weekly rhythm, and it has gone out every Tuesday since March 2025.",
    name: "Solo newsletter rhythm",
    summary:
      "A weekly Beehiiv newsletter for a solo founder that sends every Tuesday, even when input runs late. 4,450 subscribers and a 55% average open rate.",
    keywords: {
      primary: "newsletter case study",
      secondary: ["beehiiv newsletter setup", "weekly newsletter process", "done for you newsletter"],
    },
    intent: "informational",
    updated: "2026-12-11",
    published: "2026-12-11",
    client: "Solo newsletter founder · weekly newsletter on Beehiiv",
    stats: [
      { value: "4,450", label: "subscribers" },
      { value: "55%", label: "average open rate" },
      { value: "Every Tuesday", label: "send day" },
      { value: "March 2025", label: "running since" },
    ],
    sections: [
      {
        id: "the-bottleneck",
        heading: "The bottleneck",
        blocks: [
          {
            type: "p",
            text: "The founder wanted a weekly newsletter. Running the back end every week to get one out was the part they wanted gone.",
          },
          {
            type: "p",
            text: "And the input often landed late. When one person owns both the ideas and the back end, a busy week means no send. Skip two in a row and readers forget why they subscribed.",
          },
          {
            type: "p",
            text: "Picture it from the founder's side. It's Monday night, the week got away from you, and the newsletter is still a blank page. Most solo newsletters stall right there.",
          },
        ],
      },
      {
        id: "what-we-built",
        heading: "What we built",
        blocks: [
          {
            type: "p",
            text: "We set up the back end once on Beehiiv. Then we built a weekly rhythm the founder only has to feed.",
          },
          {
            type: "leads",
            items: [
              { lead: "A template.", text: "Every issue starts from the same layout, so building it is fast." },
              { lead: "A capture form.", text: "New readers can subscribe from wherever the founder shares a link." },
              { lead: "Segments.", text: "Subscribers are grouped so issues can go to the right readers." },
              { lead: "A signup funnel.", text: "New subscribers get a clear path from the form into the list." },
            ],
          },
          { type: "h3", text: "The weekly rhythm" },
          {
            type: "steps",
            items: [
              { title: "Send input Sunday night or Monday morning.", text: "The founder drops in ideas and links." },
              { title: "Build the issue Monday.", text: "We turn the input into a finished issue in the template." },
              { title: "Send every Tuesday.", text: "The issue goes out Tuesday, even when the input came in late." },
            ],
          },
        ],
      },
      {
        id: "decisions-that-mattered",
        heading: "Decisions that mattered",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Tuesday is fixed.",
                text: "The send day doesn't move. Late input shortens the build window on Monday, and the issue still ships.",
              },
              {
                lead: "The founder feeds it. We run it.",
                text: "The founder's only job is the input. Everything on the Beehiiv side is handled for them.",
              },
              {
                lead: "A wide input window.",
                text: "Input can come Sunday night or Monday morning. That flexibility is what keeps a busy founder sending.",
              },
              {
                lead: "Set up once, reused every week.",
                text: "The template and signup funnel were built at the start. Each week's work is the issue itself.",
              },
            ],
          },
        ],
      },
      {
        id: "the-result",
        heading: "The result",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "4,450", label: "subscribers" },
              { value: "55%", label: "average open rate" },
              { value: "Since March 2025", label: "sending every week" },
            ],
          },
          {
            type: "p",
            text: "The newsletter has gone out every Tuesday since March 2025. It has 4,450 subscribers and averages a 55% open rate.",
          },
        ],
      },
      {
        id: "what-you-can-take-from-this",
        heading: "What you can take from this",
        blocks: [
          {
            type: "p",
            text: "**Pick a send day and protect it.** Consistency is what readers notice first. Look back at your last eight weeks: how many issues actually went out on schedule?",
          },
          {
            type: "p",
            text: "Then separate the two jobs. Your job is the thinking. The template and the send belong to a system, or to someone else.",
          },
          {
            type: "p",
            text: "If the bottleneck is turning your notes into a draft, that's where [AI automation](/services/ai-automation) can help. If it's the weekly handoffs, start with [business process automation](/services/business-process-automation).",
          },
          {
            type: "prompt",
            label: "Build your weekly newsletter rhythm",
            text: "I own a __________ business and I want to send a newsletter every week without running the back end myself. For each step I list, tell me: who should own it and the latest day it can happen. Then give me: a weekly schedule with a fixed send day that still works when my input is late. If anything in my list is unclear, ask me before you answer. [paste here]",
          },
          { type: "cta", variant: "leak-review", src: "case-solo-newsletter" },
        ],
      },
      {
        id: "tools-used",
        heading: "Tools used",
        blocks: [
          {
            type: "p",
            text: "Everything runs on Beehiiv, from the template and capture form to the segments and signup funnel. The founder sends input, and the issue goes out on Tuesday.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How often does the newsletter send?",
        a: "Every Tuesday. The founder sends input Sunday night or Monday morning. The issue is built Monday and goes out Tuesday.",
      },
      {
        q: "What happens when the founder's input is late?",
        a: "The newsletter still sends on Tuesday. The rhythm is built so late input shortens the build window without moving the send day.",
      },
      {
        q: "Which platform does the newsletter run on?",
        a: "It runs on Beehiiv. We set up the template and capture form there, along with segments and the signup funnel.",
      },
      {
        q: "What results has the newsletter had?",
        a: "It has run every week since March 2025, with 4,450 subscribers and a 55% average open rate.",
      },
    ],
    related: {
      services: ["email-marketing", "ai-automation", "business-process-automation"],
      industries: ["training-education"],
      cases: ["health-creator-content-engine", "supplement-email-program"],
      guides: ["ai-automation-small-business"],
    },
  },
];
