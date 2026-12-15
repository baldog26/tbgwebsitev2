import type { EntryInput } from "./types";

const updated = "2026-12-11";

const processSection = (id: string, onSite = true): EntryInput["sections"][number] => ({
  id,
  heading: "How an engagement runs",
  blocks: [
    {
      type: "steps",
      items: [
        { title: "Leak Review", text: "A free call, about an hour on Zoom or in person in Austin. We walk through how work moves through your team and where it stalls. You leave with a leak summary, ranked bottlenecks and a plan, yours to keep." },
        { title: "Map", text: "We map every step, handoff, tool and owner. You get the living map before we build anything, and it becomes the spec." },
        { title: "Build", text: "We build the automations, agents and systems you approve, inside the tools you already use. You see a working preview before anything in the business changes." },
        { title: "Launch", text: onSite ? "We put the systems live in your accounts and train your team. Remote by default, or 2 to 3 days on site to collect access, set things up and train people in the room." : "We put the systems live in your accounts, train your team and hand everything over documented." },
        { title: "Run", text: "Optional monthly support. We keep the systems current as your tools change and can add a new system each month." },
      ],
    },
  ],
});

export const services: EntryInput[] = [
  {
    kind: "service",
    slug: "ai-automation",
    name: "AI automation",
    eyebrow: "AI automation services",
    title: "AI Automation Services for Small Businesses",
    description: "AI automation services for growing service businesses: lead follow-up, onboarding, reporting and content, built in your tools. Apply for a free Leak Review.",
    h1: "AI automation that takes the routine work off your team",
    intro: "We build AI automation for service businesses with 5 to 30 people. AI handles the routine steps, anything unusual goes to the right person, and everything runs inside the tools your team already uses.",
    summary: "AI handles the repeatable steps in sales, onboarding, reporting and content, with a person reviewing what matters.",
    keywords: { primary: "ai automation services", secondary: ["ai automation agency", "ai automation consultant", "ai consultant for small business", "ai automation for small business"] },
    intent: "commercial",
    updated,
    stats: [
      { value: "~10 hrs/wk", label: "back for a 22-person construction company" },
      { value: "$20K+/mo", label: "email sales for a supplement brand, no ad spend" },
      { value: "1 week", label: "of TBG's own output: a podcast, 6 shorts, 3 client newsletters" },
    ],
    sections: [
      {
        id: "where-ai-earns-its-place",
        heading: "Where AI earns its place in a service business",
        blocks: [
          { type: "p", text: "Your best person spends Monday morning copying numbers into a report. Your inbox has three leads from Friday that nobody answered. The welcome email for a new client is still sitting in drafts because it waits on you." },
          { type: "p", text: "That's the work AI automation is good at. It follows the same steps every time, it needs a first draft more than a final decision, and it piles up when one person is busy. We take that work and give it to a system, with a person checking anything that carries risk." },
          {
            type: "leads",
            items: [
              { lead: "Drafting in your voice.", text: "First replies to new leads, follow-ups after a call, welcome emails, proposals from a template." },
              { lead: "Summarizing.", text: "Call notes into CRM fields, a week of project updates into one Monday briefing, a recording into show notes." },
              { lead: "Sorting and routing.", text: "Inbound requests tagged and sent to the right person, so the owner stops being the switchboard." },
              { lead: "Repurposing.", text: "One recording turned into a newsletter, blog posts and short clips, ready for review." },
              { lead: "Answering the questions you've already answered.", text: "A support assistant trained on your own docs and SOPs, handing off to a person when it isn't sure." },
            ],
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build",
        blocks: [
          { type: "p", text: "Every build is custom, because every business leaks in a different place. These are the systems we build most often. Each one runs in the tools you already pay for, and each one has a named owner on your team." },
          {
            type: "table",
            head: ["Department", "What the AI automation does"],
            rows: [
              ["Sales", "Routes new leads, drafts the first reply in your voice, books the call and preps a brief before it. See [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation)."],
              ["Client success", "Runs onboarding from signed contract to kickoff, then sends check-ins and renewal reminders."],
              ["Operations", "Builds status dashboards from your project tool and sends the Monday briefing nobody has to write."],
              ["Content", "Turns one recording into show notes, a blog post, a newsletter and clips, ready for review."],
              ["HR", "Handles PTO, timesheets and new-hire paperwork through a portal. See [employee onboarding automation](/services/hr-onboarding-automation)."],
              ["Finance", "Chases overdue invoices politely and sends a weekly revenue snapshot."],
            ],
          },
          { type: "p", text: "When a job needs judgment across several steps, like triaging an inbox or answering client questions, we build an agent instead of a fixed workflow. The difference is explained on our [AI agent development](/services/ai-agents) page." },
        ],
      },
      {
        id: "how-we-keep-ai-safe",
        heading: "How we keep AI useful and safe",
        blocks: [
          { type: "p", text: "Most AI projects stall for one reason: the process underneath was never written down. Tools layered on a messy process just make the mess faster. So we map the work first, then decide where AI goes." },
          {
            type: "list",
            items: [
              "**A person reviews anything that leaves the building** until the drafts are consistently right. Then we loosen it, step by step.",
              "**Client and patient details stay out of AI tools** unless you've cleared it. We design around that from day one.",
              "**Everything lives in your accounts.** Your workspace, your API keys, your documentation. If we stopped tomorrow, it keeps running.",
              "**Failures are loud.** When a step breaks, the right person gets told. Nothing fails quietly in a corner.",
            ],
          },
        ],
      },
      {
        id: "proof",
        heading: "What changes when the work stops waiting on one person",
        blocks: [
          { type: "p", text: "A 22-person construction company ran time off, timesheets and new-hire paperwork through one HR admin and the owner. We built them a portal. They got about 10 hours a week back, roughly 500 hours a year, with no new hire. [Read the HR portal case study](/work/construction-hr-portal)." },
          { type: "p", text: "A health and wellness creator's content all depended on him. We built a pipeline that turns each recording into two blog posts, two newsletters and 10 to 15 short videos. He shows up to record. [See the content engine](/work/health-creator-content-engine)." },
          { type: "callout", title: "We run TBG on the same systems we sell.", text: "In one week our own system shipped a podcast episode, 6 shorts, an email to 20,900-plus subscribers, 35 prospecting emails and 3 client newsletters." },
        ],
      },
      processSection("how-it-runs"),
      {
        id: "where-to-start",
        heading: "Not sure where AI fits yet?",
        blocks: [
          { type: "p", text: "Pick one task your team does the same way every week. Write down how long it takes and who reviews it. If it's more than two hours a week and the steps rarely change, it's a good first build. Our guide on [AI automation for small business](/guides/ai-automation-small-business) walks through how to choose." },
          { type: "prompt", text: "I own a __________ business and I want to find the first task to hand to AI.\nBelow is a list of the tasks my team does every week.\nFor each task, tell me:\n1. How often it happens and roughly how long it takes\n2. Whether the steps are the same every time\n3. What goes wrong if a draft is wrong\n4. Who should review it\nThen give me:\n- The one task you'd automate first, and why\n- The one task you'd keep fully human\nIf anything in my list is unclear, ask me before you answer.\n[paste here]" },
        ],
      },
    ],
    faqs: [
      { q: "What is an AI automation agency?", a: "An AI automation agency builds systems where AI handles repeatable steps in your business, like drafting replies, summarizing calls or sorting requests. We're a small team that does this for service businesses with 5 to 30 people, inside the tools they already use." },
      { q: "How much does AI automation cost for a small business?", a: "It depends on what we build, so we don't publish prices. Every project starts with a free Leak Review. If we work together, you get one fixed fee scoped from that conversation, or ongoing monthly support if you'd rather have a fractional team." },
      { q: "Will AI automation replace my staff?", a: "That isn't how we build it. The goal is to take routine steps off the people you have, so they can do the work only they can do. One client got about 10 hours a week back for their HR admin and owner without hiring or cutting anyone." },
      { q: "Do I need to buy new software?", a: "Usually not. We build inside the tools you already pay for, like Google Workspace, Microsoft 365, ClickUp, HubSpot or your CRM, and connect them with tools like n8n, Make or Zapier where needed." },
      { q: "How long does an AI automation project take?", a: "A first system is usually live within weeks once the process is mapped. The construction company's HR portal had version 1 delivered within 30 days. Bigger builds go one system at a time." },
      { q: "Is my data safe with AI tools?", a: "We keep client and patient details out of AI tools unless you've cleared it, and we build in your accounts with your permissions. A person reviews anything that goes to a client until the system has earned trust." },
    ],
    related: {
      services: ["ai-agents", "business-process-automation", "crm-lead-follow-up-automation"],
      industries: ["health-wellness-practices", "marketing-agencies", "construction-contractors"],
      integrations: ["n8n", "zapier"],
      cases: ["construction-hr-portal", "health-creator-content-engine", "supplement-email-program"],
      guides: ["ai-automation-small-business", "founder-dependent-business", "wellness-studio-automation"],
    },
  },

  {
    kind: "service",
    slug: "business-process-automation",
    name: "Business process automation",
    eyebrow: "Business process automation",
    title: "Business Process Automation Services",
    description: "Business process automation for service teams of 5 to 30. We map the work, then automate handoffs, onboarding and reporting. Apply for a free Leak Review.",
    h1: "Business process automation for teams where work waits on one person",
    intro: "We map how work actually moves through your business, then automate the handoffs, reminders, onboarding and reporting that follow the same steps every time. Built in your tools, documented, and yours.",
    summary: "Map the work, then automate the handoffs, onboarding, reporting and reminders that follow the same steps every time.",
    keywords: { primary: "business process automation services", secondary: ["business automation", "workflow automation services", "automation consultant", "business automation consultant", "business automation services"] },
    intent: "commercial",
    updated,
    stats: [
      { value: "~500 hrs/yr", label: "back for one HR admin and an owner" },
      { value: "30 days", label: "to version 1 of a custom HR portal" },
      { value: "80%", label: "of routine inquiries handled by chatbot and email flows" },
    ],
    sections: [
      {
        id: "the-cost-of-manual-work",
        heading: "The work nobody calls a problem",
        blocks: [
          { type: "p", text: "Every Friday someone pulls the numbers into a spreadsheet. Every new client gets the same five emails, typed fresh. Every approval routes through the owner because nobody wrote the rule down." },
          { type: "p", text: "Nobody calls it a problem because it always gets done eventually. That's what makes it expensive. Do the math on your own office: if one person spends 6 hours a week on reminders, follow-ups and that Friday report, that's about 300 hours a year on work that follows the same steps every time." },
          { type: "p", text: "Business process automation takes those steps and runs them on their own. The people stay on the parts that need judgment." },
        ],
      },
      {
        id: "map-before-you-automate",
        heading: "Why we map before we automate",
        blocks: [
          { type: "p", text: "Automating a messy process gives you a faster mess. So before we build anything, we map the full operation: every step, handoff, tool and owner. You get that living map as a deliverable, and it becomes the spec we build from." },
          {
            type: "leads",
            items: [
              { lead: "Handoffs.", text: "Work rarely waits on one person now. It waits between people. The map shows where a task sits in an inbox before it moves." },
              { lead: "Approvals.", text: "We list every decision that routes through one person by habit, not by policy. Most can become a rule." },
              { lead: "Reporting.", text: "If someone compiles numbers by hand, a person is doing a system's job. The fix is a report that builds itself." },
              { lead: "Onboarding.", text: "Could a new hire run your busiest process from documentation alone? If not, that's a dependency wearing a team's clothes." },
            ],
          },
        ],
      },
      {
        id: "what-we-automate",
        heading: "What we automate",
        blocks: [
          {
            type: "table",
            head: ["Area", "Typical automations"],
            rows: [
              ["Sales", "Lead routing, follow-up in your voice, proposal and contract send, pipeline hygiene, call booking, meeting prep briefs"],
              ["Client success", "Client onboarding, kickoff, health check-ins, renewal reminders"],
              ["Operations", "Project templates, handoffs, SOP libraries, status dashboards, tool sync"],
              ["Finance", "Invoice follow-up, overdue alerts, weekly revenue snapshots"],
              ["HR", "Hiring pipelines, employee onboarding, PTO, timesheets, compliance portals, training trackers"],
              ["Leadership", "Monday briefings, KPI dashboards, weekly scorecards"],
            ],
          },
          { type: "p", text: "Where a step needs a draft or a summary, we add AI to the workflow. See [AI automation services](/services/ai-automation) for how that works. For client onboarding specifically, our guide on [how to automate client onboarding](/guides/automate-client-onboarding) lays out the full sequence." },
        ],
      },
      {
        id: "tools",
        heading: "Built in the tools you already use",
        blocks: [
          { type: "p", text: "No new software you have to buy. We work in ClickUp, Asana, monday.com, HubSpot, Salesforce, Google Workspace, Microsoft 365, Slack, QuickBooks and the industry tools you already run, like ServiceTitan, Procore or SimplePractice." },
          { type: "p", text: "We connect them with [n8n](/integrations/n8n), Make or [Zapier](/integrations/zapier), plus APIs, custom code and webhooks where those fall short. Our own back office runs on n8n." },
        ],
      },
      processSection("how-it-runs"),
      {
        id: "ownership",
        heading: "You own everything we build",
        blocks: [
          { type: "p", text: "Everything lives in your accounts and is documented, so it's yours. Anyone on your team can follow the SOPs. If it can't survive a key person leaving, including us, it isn't finished." },
          { type: "p", text: "You can work with us on a fixed fee project scoped after your Leak Review, or keep us on as a [fractional operations team](/services/fractional-operations) that adds a new system each month." },
        ],
      },
    ],
    faqs: [
      { q: "What is business process automation?", a: "Business process automation means having software run the steps of a process that happen the same way every time, like sending onboarding emails, moving data between tools or building a weekly report. People stay on the steps that need judgment." },
      { q: "What should a small business automate first?", a: "Start with the task that costs the most hours or blocks the most people, as long as its steps rarely change. For most service businesses that's lead follow-up, client onboarding or weekly reporting." },
      { q: "What's the difference between an automation consultant and an automation agency?", a: "A consultant usually advises and maps; an agency usually builds. We do both: we map the operation first, then build the automations you approve, then hand them over documented." },
      { q: "Do you work with Zapier, Make or n8n?", a: "Yes, all three. We pick based on what you already use, how complex the workflow is and what it will cost to run. TBG's own automations run on n8n." },
      { q: "How do we start?", a: "Apply for a free Leak Review. It's a short application, and if it's a fit you'll pick a call time right after. On the call we walk through where work waits on you and what to build first." },
    ],
    related: {
      services: ["ai-automation", "crm-lead-follow-up-automation", "fractional-operations"],
      industries: ["marketing-agencies", "construction-contractors", "home-services"],
      integrations: ["n8n", "zapier", "clickup"],
      cases: ["construction-hr-portal", "training-business-ecosystem"],
      guides: ["automate-client-onboarding", "founder-dependent-business", "clickup-best-practices"],
    },
  },

  {
    kind: "service",
    slug: "fractional-operations",
    name: "Fractional operations",
    eyebrow: "Fractional COO and operations",
    title: "Fractional COO and Operations Support",
    description: "Looking for a fractional COO? Get a fractional operations team that builds and runs your systems each month, without the hire. Apply for a Leak Review.",
    h1: "A fractional operations team, without the hire",
    intro: "If you're looking for a fractional COO because operations still run through you, this is our version: a small team that maps your operation, builds the systems, and keeps them running every month.",
    summary: "Ongoing monthly support that builds and maintains your operating systems, like a fractional operations team without the hire.",
    keywords: { primary: "fractional coo", secondary: ["fractional operations", "operations consultant", "fractional operations manager", "operations consulting for small business"] },
    intent: "commercial",
    updated,
    stats: [
      { value: "1 new system", label: "added each month on ongoing support" },
      { value: "20%", label: "team growth in 6 months at a training business" },
      { value: "Since 2016", label: "building systems for founder-led companies" },
    ],
    sections: [
      {
        id: "when-owners-search-for-a-fractional-coo",
        heading: "Why owners start looking for a fractional COO",
        blocks: [
          { type: "p", text: "You hired good people, and the work still waits on you. Onboarding stalls until you send the welcome. The weekly numbers only exist when you build them. Your team asks the same questions because the answers live in your head." },
          { type: "p", text: "A full-time COO is a big hire for a team of 5 to 30. A fractional COO helps, but many spend their time in meetings and leave you with a plan your team still has to build." },
          { type: "p", text: "We come at it from the other side. We build the operating systems first, so the plan runs on its own, and then we keep them current." },
        ],
      },
      {
        id: "what-you-get",
        heading: "What a fractional operations team does",
        blocks: [
          {
            type: "leads",
            items: [
              { lead: "Maps the operation.", text: "Every step, handoff, tool and owner, written down as a living map your team can use." },
              { lead: "Builds the systems.", text: "Onboarding, reporting, handoffs, SOP libraries and dashboards, inside the tools you already use." },
              { lead: "Keeps them current.", text: "Tools change, people change, and processes drift. We update the systems so they keep matching how you work." },
              { lead: "Adds one new system each month.", text: "Ranked by what costs you the most hours, so the business gets lighter every month." },
              { lead: "Gives you a Monday view.", text: "A briefing and scorecard that build themselves, so you see where things stand without asking anyone." },
            ],
          },
        ],
      },
      {
        id: "fractional-coo-vs-operations-team",
        heading: "Fractional COO, operations manager or systems team?",
        blocks: [
          {
            type: "table",
            head: ["Option", "Best when", "Watch out for"],
            rows: [
              ["Full-time COO", "You need someone to manage leaders and own strategy every day", "Cost and time to hire; they still need systems to run"],
              ["Fractional COO", "You need senior operating judgment a few days a month", "Advice without build capacity can leave your team doing the work"],
              ["Operations manager", "The processes exist and need a person to run them", "If the processes live in your head, they become the new bottleneck"],
              ["TBG fractional team", "Work waits on one person and the fix is systems: automation, AI and documentation", "We build and run systems; we don't manage your people for you"],
            ],
          },
          { type: "p", text: "We're honest about the last row. If you need someone to lead your managers, hire a COO. If you need the work to stop waiting on you, that's what we build." },
        ],
      },
      {
        id: "proof",
        heading: "What it looks like in practice",
        blocks: [
          { type: "p", text: "An expert-led training business was buried in custom 1:1 work. We turned the founder's framework into a live training, an evergreen course and a membership, with the funnels and SOPs to run them. First-year revenue passed $55K, with $30K from the first cohort, and the team grew 20% in six months. [Read the case study](/work/training-business-ecosystem)." },
          { type: "p", text: "A solo founder wanted a weekly newsletter without running the back end. We set a rhythm that ships every Tuesday, even when her input lands late. It's held a 55% average open rate since March 2025. [See how it runs](/work/solo-newsletter-rhythm)." },
        ],
      },
      processSection("how-it-runs"),
      {
        id: "two-ways",
        heading: "Two ways to work with us",
        blocks: [
          { type: "leads", items: [
            { lead: "Fixed fee project.", text: "We build the systems you approve, inside the tools you already use. One fixed fee, scoped after your Leak Review." },
            { lead: "Fractional team.", text: "Ongoing monthly support. We keep your systems current as your tools change and add a new system each month." },
          ] },
          { type: "p", text: "Both start with a free Leak Review. Many clients start with a project like [business process automation](/services/business-process-automation) and move to monthly support once the first systems are live." },
        ],
      },
    ],
    faqs: [
      { q: "What does a fractional COO do?", a: "A fractional COO is a part-time operations executive who helps run the business a few days a month. They usually set priorities, fix processes and manage leaders. Our fractional team focuses on building and running the systems underneath those processes." },
      { q: "Is a fractional operations team cheaper than hiring a COO?", a: "It's usually a fraction of a full-time executive, because you pay for the systems work you need each month instead of a salary. We don't publish prices; scope comes out of the free Leak Review." },
      { q: "What's the difference between a fractional COO and an operations consultant?", a: "An operations consultant typically diagnoses and recommends. A fractional COO typically leads operations part-time. We sit closer to an operations team: we map, build and maintain the systems, and you keep ownership of them." },
      { q: "Do you manage my team?", a: "No. We build and run the systems your team works in, train your people on them and keep them current. Leading your managers stays with you or a COO." },
      { q: "Can we start with one project before monthly support?", a: "Yes. Most clients start with one fixed fee project, see it working, and then decide whether ongoing support makes sense." },
    ],
    related: {
      services: ["business-process-automation", "ai-automation", "hr-onboarding-automation"],
      industries: ["marketing-agencies", "training-education"],
      integrations: ["clickup", "hubspot"],
      cases: ["training-business-ecosystem", "solo-newsletter-rhythm"],
      guides: ["founder-dependent-business", "fractional-coo-vs-operations-manager"],
    },
  },

  {
    kind: "service",
    slug: "ai-agents",
    name: "AI agents",
    eyebrow: "AI agent development",
    title: "AI Agent Development for Small Businesses",
    description: "AI agent development for small businesses: inbox triage, support answers, meeting prep and reporting agents, with a person in charge. Apply for a Leak Review.",
    h1: "AI agents that work inside your business, with a person in charge",
    intro: "An AI agent handles a job that takes judgment across several steps, like triaging an inbox or answering client questions from your own docs. We build agents for service businesses, give each one a single job and a human owner, and run them in your accounts.",
    summary: "Agents with one job each, like inbox triage, support answers or meeting prep, each with a human owner and clear limits.",
    keywords: { primary: "ai agent development services", secondary: ["ai agents for small business", "ai workflow automation", "ai agent agency", "custom ai agents"] },
    intent: "commercial",
    updated,
    stats: [
      { value: "80%", label: "of routine inquiries handled by an AI chatbot and email flows" },
      { value: "30%", label: "lower support costs at the same company" },
      { value: "~20", label: "AI agents running TBG's own back office" },
    ],
    sections: [
      {
        id: "agents-vs-automations",
        heading: "AI agents vs. automations: which one do you need?",
        blocks: [
          { type: "p", text: "An automation follows a fixed path. When a form comes in, create the contact, send the email, book the call. Same steps, every time." },
          { type: "p", text: "An agent decides which steps to take. It reads an email, works out what the person wants, checks your docs, drafts an answer and decides whether a human should see it first. That flexibility is useful, and it's also why agents need tighter limits." },
          {
            type: "table",
            head: ["", "Automation", "AI agent"],
            rows: [
              ["Best for", "Steps that never change", "Jobs that need reading, sorting or drafting"],
              ["Example", "New client signs, onboarding emails go out", "Inbox triage: sort, draft replies, flag what's urgent"],
              ["Risk", "Low", "Medium, so it needs a human owner and review"],
              ["Cost to run", "Usually low", "Depends on volume and model"],
            ],
          },
          { type: "p", text: "Most businesses need a few of each. We'll tell you which on the Leak Review. If you only need fixed workflows, see [business process automation](/services/business-process-automation)." },
        ],
      },
      {
        id: "agents-we-build",
        heading: "Agents we build for service businesses",
        blocks: [
          {
            type: "leads",
            items: [
              { lead: "Inbox triage agent.", text: "Reads the shared inbox a few times a day, sorts by urgency, drafts replies in your voice and flags anything that needs you." },
              { lead: "Support answer agent.", text: "Answers repeated client or customer questions from your SOPs and docs, and hands off to a person when it isn't sure." },
              { lead: "Lead response agent.", text: "Qualifies a new inquiry, drafts the first reply and books the call. Pairs with [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation)." },
              { lead: "Meeting prep agent.", text: "Before each sales or client call, pulls the history from your CRM and project tool into a one-page brief." },
              { lead: "Reporting agent.", text: "Reads your project tool and numbers every Monday and writes the briefing, so nobody compiles it by hand." },
              { lead: "Content agent.", text: "Turns a recording into show notes, a newsletter draft and clip ideas for your editor to review." },
            ],
          },
        ],
      },
      {
        id: "how-we-build-agents",
        heading: "How we build agents you can trust",
        blocks: [
          {
            type: "steps",
            items: [
              { title: "Give each agent one job.", text: "An agent with one job keeps its context and is easy to check. A different job gets a different agent." },
              { title: "Give each agent a human owner.", text: "Someone on your team reviews its work and is the person it escalates to." },
              { title: "Start with drafts.", text: "The agent drafts, a person approves. We loosen review only after the drafts are consistently right." },
              { title: "Keep sensitive details out.", text: "Client and patient details stay out of AI tools unless you've cleared it in writing." },
              { title: "Log everything.", text: "Every action is recorded in your accounts, so you can see what it did and why." },
            ],
          },
          { type: "p", text: "We run our own agency this way. Our back office runs on about 20 AI agents, organized on the same org chart we use for people, each with one job and one owner." },
        ],
      },
      {
        id: "proof",
        heading: "Results from agents and AI assistants",
        blocks: [
          { type: "p", text: "For a growing company, an AI chatbot and email flows now handle 80% of routine inquiries and cut support costs 30%. For a bootstrapped supplement brand, an AI support chatbot sits alongside an email program that brings in $20K+ a month with no ad spend. [Read the supplement case study](/work/supplement-email-program)." },
        ],
      },
      processSection("how-it-runs"),
    ],
    faqs: [
      { q: "What is an AI agent for a small business?", a: "It's software that uses an AI model to do a job with several steps, like reading emails, deciding what each one needs and drafting a reply. Unlike a fixed automation, it chooses its next step, so it needs clear limits and a human owner." },
      { q: "Which AI models do you build agents on?", a: "We work with Claude and OpenAI models, and pick based on the job, cost and where your data needs to live. The agent runs in your accounts with your keys." },
      { q: "Can an AI agent answer customers on its own?", a: "It can, once it has earned it. We start with drafts a person approves, then let it answer routine questions on its own while anything unusual goes to a human." },
      { q: "How is this different from ChatGPT?", a: "ChatGPT is a tool your team opens. An agent is wired into your inbox, CRM and project tool, runs on a schedule or trigger, follows your rules and logs what it does." },
      { q: "What does it cost to run an AI agent?", a: "Running costs depend on volume and the model used, and are usually small next to the hours saved. Build cost is scoped after the free Leak Review; we don't publish prices." },
    ],
    related: {
      services: ["ai-automation", "crm-lead-follow-up-automation", "business-process-automation"],
      industries: ["marketing-agencies", "health-wellness-practices"],
      integrations: ["n8n", "hubspot"],
      cases: ["supplement-email-program", "health-creator-content-engine"],
      guides: ["ai-automation-small-business", "lead-follow-up-automation"],
    },
  },

  {
    kind: "service",
    slug: "crm-lead-follow-up-automation",
    name: "CRM and lead follow-up",
    eyebrow: "CRM and lead follow-up automation",
    title: "CRM Automation and Lead Follow-Up",
    description: "CRM automation that answers new leads in minutes in your voice, logs every contact and books the call, in HubSpot or your CRM. Apply for a Leak Review.",
    h1: "CRM and lead follow-up automation that replies in minutes, in your voice",
    intro: "New inquiries wait because follow-up depends on someone remembering. We build lead follow-up that logs every contact, sends the first reply in your voice within minutes, and hands ready-to-buy prospects to your sales lead.",
    summary: "Every lead logged, answered in minutes in your voice and handed to the right person, so nothing goes quiet.",
    keywords: { primary: "crm automation", secondary: ["lead follow up automation", "automate lead follow up", "sales automation for small business", "hubspot lead follow up"] },
    intent: "commercial",
    updated,
    stats: [
      { value: "~1 min", label: "to first reply in our sample workflow" },
      { value: "0 min", label: "of manual admin per new lead" },
      { value: "40%", label: "more sales calls booked for a digital products startup" },
    ],
    sections: [
      {
        id: "why-leads-go-quiet",
        heading: "Why leads go quiet",
        blocks: [
          { type: "p", text: "Someone fills out your form on a Monday morning asking for a quote. Your sales lead is on a job site. The office manager thinks sales has it. By Wednesday the lead has hired someone who answered first." },
          { type: "p", text: "Nobody owns the next step. The follow-up belongs to whoever remembers, so it happens late or not at all. Most businesses can't say how many leads went quiet last month, and you can't fix a number you've never looked at." },
          { type: "callout", title: "Count yours first", text: "Our free [Quiet Leads guide](/quiet-leads) shows you how to count last month's quiet leads with Claude or ChatGPT and find the stage where they stop moving." },
        ],
      },
      {
        id: "sample-workflow",
        heading: "What lead follow-up automation looks like",
        blocks: [
          { type: "p", text: "Here's a sample workflow with made-up data, the same pattern we build for clients. A website inquiry comes in at 9:14 AM asking for a quote on 3 properties." },
          {
            type: "steps",
            items: [
              { title: "9:14 AM: Inquiry received.", text: "The form submission hits a webhook. Automated." },
              { title: "9:14 AM: Logged in the CRM.", text: "Contact created, source tagged as website, notes tagged commercial and 3 properties. Automated." },
              { title: "9:15 AM: First reply sent in your voice.", text: "An AI draft built from your past replies, with a link to book a call. AI, with review rules you set." },
              { title: "9:15 AM: Flagged to your sales lead.", text: "High-value inquiry, 3 properties, sent to the team inbox. A person takes it from here." },
              { title: "11:40 AM: Call booked.", text: "The lead picks Wednesday at 2 PM. Pipeline updated. Automated." },
            ],
          },
          { type: "p", text: "Your sales lead talks to ready-to-buy prospects, not a list of unanswered inquiries." },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build into your CRM",
        blocks: [
          {
            type: "list",
            items: [
              "**Lead capture and routing** from your website, ads, phone and social DMs into one pipeline, assigned to one owner.",
              "**First reply in your voice** within minutes, with your booking link.",
              "**Follow-up cadence** that stops the moment someone replies or books.",
              "**Meeting prep briefs** before each call, pulled from the CRM history.",
              "**Proposal and contract send** from a template, with reminders when they sit unsigned.",
              "**Pipeline hygiene**: stale deals flagged weekly so nothing rots in a stage.",
            ],
          },
          { type: "p", text: "We build in [HubSpot](/integrations/hubspot), Salesforce, HighLevel, Pipedrive or the CRM you already have. When a reply needs judgment, a [lead response agent](/services/ai-agents) can draft it for a person to approve." },
        ],
      },
      {
        id: "keep-it-human",
        heading: "What stays human",
        blocks: [
          { type: "p", text: "The sales conversation. Pricing exceptions. Anything a lead says that doesn't fit the pattern. Automation gets the lead to a person faster; it doesn't replace the person." },
          { type: "p", text: "For the full method, including how to set a follow-up cadence, read our guide to [lead follow-up automation](/guides/lead-follow-up-automation)." },
        ],
      },
      processSection("how-it-runs", false),
    ],
    faqs: [
      { q: "What is CRM automation?", a: "CRM automation runs the repeatable parts of your sales process inside your CRM: logging new leads, assigning an owner, sending follow-ups, creating tasks and updating deal stages. Your team spends their time talking to prospects instead of updating records." },
      { q: "How fast should you follow up with a new lead?", a: "As fast as you can, ideally within minutes while they're still looking. Automation makes that possible even when your team is busy, by sending a first reply and booking link right away." },
      { q: "Will automated follow-up sound robotic?", a: "Not if it's built from how you actually write. We draft replies from your past emails and keep a person reviewing until the drafts consistently sound like you." },
      { q: "Which CRM do you work with?", a: "HubSpot, Salesforce, HighLevel, Pipedrive and others. If you track leads in a spreadsheet today, we can start there and move you to a CRM when it makes sense." },
      { q: "Can you automate follow-up for leads from Instagram or phone calls?", a: "Yes. We route leads from forms, ads, social DMs and call notes into one pipeline so every lead gets an owner and a next step." },
    ],
    related: {
      services: ["ai-agents", "ai-automation", "business-process-automation"],
      industries: ["home-services", "health-wellness-practices", "marketing-agencies"],
      integrations: ["hubspot", "zapier"],
      cases: ["supplement-email-program"],
      guides: ["lead-follow-up-automation", "automate-client-onboarding", "founder-led-sales", "wellness-studio-automation"],
    },
  },

  {
    kind: "service",
    slug: "hr-onboarding-automation",
    name: "HR and onboarding automation",
    eyebrow: "Employee onboarding automation",
    title: "Employee Onboarding and HR Automation",
    description: "Employee onboarding automation for teams too big for spreadsheets: PTO, timesheets, forms and e-signatures in one portal you own. Apply for a Leak Review.",
    h1: "Employee onboarding and HR automation for teams too big for spreadsheets",
    intro: "Time off, timesheets, onboarding forms and signed documents shouldn't all run through one HR admin and the owner. We build HR portals and onboarding systems for growing teams, researched against the rules first and handed over to your account.",
    summary: "PTO, timesheets, onboarding forms and e-signatures in one portal, built to the rules and owned by you.",
    keywords: { primary: "employee onboarding automation", secondary: ["how to automate employee onboarding", "hr portal for small business", "hr automation", "pto tracking for small business"] },
    intent: "commercial",
    updated,
    stats: [
      { value: "~10 hrs/wk", label: "back across the HR admin and owner" },
      { value: "30 days", label: "to version 1" },
      { value: "22", label: "employees using the portal today" },
    ],
    sections: [
      {
        id: "first-week",
        heading: "Your new hire's first week runs on whoever remembers",
        blocks: [
          { type: "p", text: "The offer is signed. Then someone has to send the I-9, the handbook, the direct deposit form and the safety orientation, chase the signatures, set up accounts and tell the crew lead. In most growing companies, that someone is a one-person HR team and the owner as backup." },
          {
            type: "leads",
            items: [
              { lead: "Nobody owns the checklist.", text: "It lives in a document, or in one person's head, and steps get skipped when they're out." },
              { lead: "The forms live where the new hire isn't.", text: "Paper on a clipboard, PDFs in an email thread, signatures chased by text." },
              { lead: "The owner is the fallback.", text: "Every approval for time off or timesheets lands on the person with the least time." },
            ],
          },
          { type: "p", text: "You're too big for spreadsheets and too small for an enterprise HR suite. That gap is where we build." },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build",
        blocks: [
          {
            type: "list",
            items: [
              "**Onboarding forms and e-signatures** that new hires complete on their phone, stored in one document library.",
              "**An admin area** where HR can view, approve or reject each completed form.",
              "**PTO requests and balances**, with accrual rules built to your policy and state law.",
              "**Timesheets with job-site checks** for teams in the field.",
              "**Training trackers and compliance portals** so certifications don't lapse quietly.",
              "**Alerts that fail loudly**, so a broken step reaches a person instead of failing silently.",
            ],
          },
          { type: "p", text: "It can live in your Google Workspace or Microsoft 365 and connect to payroll tools like Gusto, ADP or Rippling where they offer access." },
        ],
      },
      {
        id: "construction-case",
        heading: "Case study: an HR portal for a 22-person construction company",
        blocks: [
          { type: "p", text: "Time off, timesheets with job-site checks, onboarding forms and signed documents all ran through the HR admin by hand, and the owner spent hours a week checking job-site locations on approvals." },
          { type: "p", text: "We did the research first: I-9 rules, compliant e-signatures under ESIGN and UETA, and Texas PTO accrual under the Payday Law. ID images are never stored. Then we built the portal. Version 1 was delivered within 30 days, went live May 20, 2026 for 18 employees, and 22 people use it today." },
          { type: "stats", items: [{ value: "~8 hrs/wk", label: "back for the HR admin" }, { value: "2 to 3 hrs/wk", label: "back for the owner" }, { value: "~500 hrs/yr", label: "with no new hire" }] },
          { type: "p", text: "[Read the full HR portal case study](/work/construction-hr-portal) or the step-by-step guide on [how to automate employee onboarding](/guides/automate-employee-onboarding)." },
        ],
      },
      {
        id: "rules-first",
        heading: "Rules first, then software",
        blocks: [
          { type: "p", text: "Two decisions matter more than the tech. First, official forms stay official: we don't redesign an I-9. Second, sensitive documents are handled as little as possible, so ID images aren't stored." },
          { type: "p", text: "We research the rules that apply to your state and industry and build to them. Your HR advisor or attorney signs off on policy; we make the system follow it every time." },
        ],
      },
      processSection("how-it-runs"),
    ],
    faqs: [
      { q: "How do you automate employee onboarding?", a: "Write the checklist first, then move each step into a system: forms and e-signatures the new hire completes on their phone, accounts created from a trigger, reminders to the right person, and a dashboard showing who's complete. Keep the welcome and anything needing judgment human." },
      { q: "Do I need an HR platform like ADP or Rippling?", a: "Not always. For teams of about 10 to 50, a custom portal in your own Google Workspace or Microsoft 365 can cover PTO, timesheets and onboarding without per-seat fees, and connect to the payroll tool you already use." },
      { q: "Is an automated I-9 and e-signature process legal?", a: "Electronic signatures are recognized under ESIGN and UETA, and I-9s have specific rules for electronic completion and storage. We research those rules and build to them; your HR advisor confirms the policy." },
      { q: "How long does an HR portal take to build?", a: "For the 22-person construction company, version 1 was delivered within 30 days. Timing depends on how many processes are included and how clear your current policies are." },
      { q: "Who owns the HR system when you're done?", a: "You do. It's built in your accounts, documented and handed over, so it keeps running whether or not we stay on." },
    ],
    related: {
      services: ["business-process-automation", "fractional-operations", "ai-automation"],
      industries: ["construction-contractors", "home-services", "health-wellness-practices"],
      integrations: ["clickup"],
      cases: ["construction-hr-portal"],
      guides: ["automate-employee-onboarding", "founder-dependent-business"],
    },
  },
  {
    kind: "service",
    slug: "email-marketing",
    name: "Email marketing",
    eyebrow: "Email marketing agency",
    title: "Email Marketing Agency and Automation",
    description: "Email marketing agency for brands and service businesses: Klaviyo and Beehiiv flows, segments and weekly campaigns that get opened. Apply for a Leak Review.",
    h1: "Email marketing that people open, read and buy from",
    intro: "We build email programs that run every week without you writing every send: welcome and post-purchase flows, segments, newsletters and campaigns in your voice, in Klaviyo, Beehiiv or the platform you already use.",
    summary: "Flows, segments, newsletters and weekly campaigns in Klaviyo or Beehiiv, written in your voice and sent on a schedule that holds.",
    keywords: { primary: "email marketing agency", secondary: ["email marketing automation", "email marketing services", "klaviyo expert", "klaviyo flows", "shopify email marketing agency", "newsletter agency"] },
    intent: "commercial",
    updated,
    stats: [
      { value: "$20K+/mo", label: "email sales for a supplement brand, no ad spend" },
      { value: "55%", label: "open rate on that brand's list of 55K" },
      { value: "50%+", label: "open rates across the brands we write for" },
    ],
    sections: [
      {
        id: "why-email-stalls",
        heading: "Why most email programs stall",
        blocks: [
          { type: "p", text: "The welcome email went out once, two years ago, and nobody has touched it since. Campaigns go out when someone finds time, which means every few weeks, which means the list goes cold. The newsletter waits on the founder's draft." },
          { type: "p", text: "Email still sells. A bootstrapped supplement brand we built for makes $20K+ a month from email with no ad spend. The difference is that its program runs on a rhythm and a set of flows, so it never waits on one person's free afternoon." },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build",
        blocks: [
          {
            type: "leads",
            items: [
              { lead: "Flows that run on their own.", text: "Welcome, abandoned cart, post-purchase, back-in-stock, win-back and lead nurture, built once and tuned over time." },
              { lead: "Segments that mean something.", text: "By product interest, purchase history and behavior, so a customer who bought twice doesn't get the first-timer email." },
              { lead: "Weekly campaigns in your voice.", text: "Story-driven sends drafted from your recordings, notes or past emails, reviewed by a person and scheduled ahead." },
              { lead: "Newsletters with a fixed rhythm.", text: "Input lands, the issue gets built and it ships on the same day every week, even when the input is late." },
              { lead: "Capture and signup funnels.", text: "Forms, lead magnets and landing pages that feed the right segment from day one." },
              { lead: "Reporting you can read in a minute.", text: "Revenue per send, opens, clicks and list growth in one weekly snapshot." },
            ],
          },
          { type: "p", text: "Where a reply needs judgment, like a support question, we add an AI assistant that drafts the answer and hands off to a person. See [AI automation services](/services/ai-automation)." },
        ],
      },
      {
        id: "platforms",
        heading: "Klaviyo, Beehiiv and the platform you already have",
        blocks: [
          { type: "p", text: "For e-commerce and product brands we build in [Klaviyo](/integrations/klaviyo), connected to Shopify. For newsletters and creator-led businesses we build in Beehiiv. We also work in HighLevel, HubSpot, Mailchimp and Kajabi when that's where your list lives." },
          { type: "p", text: "Everything stays in your account: your flows, your templates, your segments. If we stopped tomorrow, the program keeps sending." },
        ],
      },
      {
        id: "proof",
        heading: "Results from programs we built",
        blocks: [
          { type: "stats", items: [{ value: "$20K+/mo", label: "in email sales, no ad spend" }, { value: "55K", label: "subscribers" }, { value: "1.75%", label: "click-through rate" }, { value: "15+", label: "behavioral segments" }] },
          { type: "p", text: "That supplement brand runs on Shopify, Klaviyo and Zapier, with QA plus label and claims review on every send. [Read the email marketing case study](/work/supplement-email-program)." },
          { type: "p", text: "A solo founder's Beehiiv newsletter ships every Tuesday and averages a 55% open rate across 4,450 subscribers. [See how the newsletter rhythm works](/work/solo-newsletter-rhythm). And our own system sends to 20,900-plus Ops & Om subscribers every week." },
        ],
      },
      {
        id: "health-and-claims",
        heading: "Built for regulated categories",
        blocks: [
          { type: "p", text: "Supplement, wellness and clinic brands need more than good copy. Every piece we write gets a claims check: structure/function wording, the FDA disclaimer where it applies, and the ad platform's rules. We use \"supports\" language and leave treatment promises out." },
        ],
      },
      processSection("how-it-runs", false),
    ],
    faqs: [
      { q: "What does an email marketing agency do?", a: "It plans, builds and runs your email program: the automated flows, segments, campaigns and newsletters, plus the reporting. We build ours inside your own Klaviyo or Beehiiv account so you keep everything." },
      { q: "Do you work in Klaviyo?", a: "Yes, Klaviyo is our main platform for product and e-commerce brands, connected to Shopify. We build flows, segments, campaigns and sign-up forms, and fix existing accounts." },
      { q: "Which email flows should I set up first?", a: "Start with welcome, abandoned cart and post-purchase for a store, or welcome and a lead nurture sequence for a service business. Those catch the moments when people are paying the most attention." },
      { q: "Can you write the emails in my voice?", a: "Yes. We draft from your past emails, recordings and notes, keep a person reviewing every send, and adjust until it sounds like you." },
      { q: "How much does email marketing cost?", a: "We don't publish prices. Scope comes from the free Leak Review, as a fixed fee build or ongoing monthly support that keeps campaigns going out every week." },
    ],
    related: {
      services: ["crm-lead-follow-up-automation", "ai-automation", "business-process-automation"],
      industries: ["health-wellness-practices", "training-education"],
      integrations: ["klaviyo", "zapier"],
      cases: ["supplement-email-program", "solo-newsletter-rhythm", "health-creator-content-engine"],
      guides: ["lead-follow-up-automation"],
    },
  },
];
