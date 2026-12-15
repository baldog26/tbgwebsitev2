import type { EntryInput } from "./types";

export const integrations: EntryInput[] = [
  {
    kind: "integration",
    slug: "n8n",
    title: "n8n Consultant and Automation Agency",
    description:
      "n8n consultant and agency for service teams: workflows, AI agents and integrations built in your n8n, documented and handed over. Apply for a Leak Review.",
    h1: "An n8n agency that builds workflows your team can own",
    eyebrow: "n8n",
    name: "n8n",
    summary: "n8n workflows, AI agents and integrations built in your own instance, documented and handed over to your team.",
    intro:
      "TBG's own automations run on n8n. We build n8n workflows and AI agents for service businesses inside your instance, document every one, and hand them over so your team owns them.",
    keywords: {
      primary: "n8n consultant",
      secondary: ["n8n agency", "n8n expert", "n8n workflow automation"],
    },
    intent: "commercial",
    updated: "2026-12-11",
    logo: "/images/tools/n8n.svg",
    sections: [
      {
        id: "where-teams-get-stuck",
        heading: "Where teams get stuck with n8n",
        blocks: [
          {
            type: "p",
            text: "n8n is flexible enough to do almost anything, which is exactly why it stalls. Someone on the team builds a few workflows on a Saturday. They work for a month. Then a credential expires, and nobody knows which workflow was sending the invoices.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Hosting and upkeep.",
                text: "Self-hosting gives you control until an update breaks a node and nobody's watching the logs.",
              },
              {
                lead: "Silent failures.",
                text: "A workflow errors out overnight. You find out when a client asks why they never got the email.",
              },
              {
                lead: "Logic only one person can read.",
                text: "Expressions and Code nodes that make sense to whoever wrote them, and to nobody else.",
              },
              {
                lead: "AI steps without guardrails.",
                text: "An AI node drafts replies with no rule for when a person should step in.",
              },
            ],
          },
          {
            type: "p",
            text: "If one person leaving would break your automations, that's the leak.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build in n8n",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Lead routing and follow-up.",
                text: "Form or inbox to CRM, assigned to an owner and followed up in your voice. More on [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation).",
              },
              {
                lead: "AI agents with handoffs.",
                text: "Agents that handle routine steps and send anything unusual to the right person. See [AI agent development services](/services/ai-agents).",
              },
              {
                lead: "Content pipelines.",
                text: "One recording turned into show notes and newsletter drafts, with clip tasks created for your editor.",
              },
              {
                lead: "Monday briefings.",
                text: "KPIs pulled from your tools into a weekly scorecard delivered to Slack or email.",
              },
              {
                lead: "Tool sync.",
                text: "ClickUp, HubSpot, QuickBooks and Google Workspace kept in step without anyone retyping data.",
              },
            ],
          },
          {
            type: "p",
            text: "We run TBG on the same systems we sell. In one week, our own system shipped a podcast episode, 6 shorts, an email to 20,900+ subscribers, 35 prospecting emails and 3 client newsletters.",
          },
        ],
      },
      {
        id: "how-we-work",
        heading: "How we work in your n8n",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Inside your account.",
                text: "We build in your n8n instance, cloud or self-hosted, with your credentials. The workflows are yours from the first day.",
              },
              {
                lead: "Errors reach a person.",
                text: "Failed runs alert someone by name. It's the same idea as the PTO alerts in our [construction HR portal case study](/work/construction-hr-portal), which fail loudly instead of silently.",
              },
              {
                lead: "Documented.",
                text: "Each workflow gets a plain-language note on what triggers it and who owns it.",
              },
              {
                lead: "Handed over.",
                text: "You get the living map from the Map step plus a walkthrough for whoever maintains it next.",
              },
            ],
          },
          {
            type: "p",
            text: "We name workflows by what they do and keep credentials in n8n's own credential manager, so a new maintainer can find their way around on day one.",
          },
        ],
      },
      {
        id: "n8n-vs-zapier",
        heading: "When n8n is the right choice",
        blocks: [
          {
            type: "p",
            text: "n8n fits when you have branching logic, AI steps or custom code, or data you'd rather keep on your own server through self-hosting. It's what we chose for TBG's own automations. A quick test: if you can draw the workflow as a straight line, Zapier is probably enough. If the drawing has branches or a step where AI decides something, n8n earns its setup time.",
          },
          {
            type: "p",
            text: "[Zapier](/integrations/zapier) fits when workflows are simple and your team wants to edit them without help. We built a [supplement brand's email program](/work/supplement-email-program) on Shopify, Klaviyo and Zapier, and Zapier was the right call there.",
          },
          {
            type: "p",
            text: "If what you already run works, we build on it. The Leak Review is where we decide, based on your workflows and who will maintain them. For the bigger picture, see [business process automation](/services/business-process-automation).",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How an n8n engagement runs",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply and walk us through what runs today, in n8n or anywhere else, in about 60 minutes. You keep the leak summary, ranked bottlenecks and prioritized plan.",
              },
              {
                title: "Map",
                text: "Map every trigger, step, tool and owner. The map becomes the build spec.",
              },
              {
                title: "Build",
                text: "Build the workflows and agents you approve in your instance. You see a working preview first.",
              },
              {
                title: "Launch",
                text: "Turn them on in your account, train the team, and document each one.",
              },
              {
                title: "Run",
                text: "Keep them current with optional ongoing support that adds a new system each month.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is n8n better than Zapier?",
        a: "Neither wins across the board. n8n handles branching logic, AI steps and self-hosting well, while Zapier is quicker for simple workflows your team wants to edit themselves. TBG's own automations run on n8n, and a supplement brand email program we built ran on Zapier.",
      },
      {
        q: "Can you take over n8n workflows someone else built?",
        a: "Yes. We start by mapping what each workflow does and who depends on it, then fix or rebuild what needs it. Everything we touch ends up documented in your account.",
      },
      {
        q: "Do you host n8n for us?",
        a: "Your workflows run in your own n8n account, cloud or self-hosted, so you own them. We help you decide which setup fits during the Map step.",
      },
      {
        q: "Can n8n run AI agents?",
        a: "Yes. n8n has AI nodes that connect to models like Claude and OpenAI. We build agents there that handle routine steps and route anything unusual to a person on your team.",
      },
      {
        q: "How long does an n8n project take?",
        a: "Scope is set after the Leak Review and the Map step, so it varies. You see a working preview before anything goes live, and nothing launches until you approve it.",
      },
    ],
    related: {
      services: ["ai-agents", "business-process-automation", "ai-automation"],
      cases: ["construction-hr-portal"],
      industries: ["marketing-agencies", "construction-contractors"],
      integrations: ["zapier"],
      guides: ["ai-automation-small-business"],
    },
  },
  {
    kind: "integration",
    slug: "zapier",
    title: "Zapier Consultant to Build and Fix Your Zaps",
    description:
      "Zapier consultant and expert for service businesses: new Zaps built, broken ones fixed, everything documented in your account. Apply for a Leak Review.",
    h1: "Zapier expert help for Zaps that work and stay working",
    eyebrow: "Zapier",
    name: "Zapier",
    summary: "Zaps built, repaired and documented in your own Zapier account, connected to the tools your team already uses.",
    intro:
      "A Zapier account tends to grow into a pile of Zaps nobody fully understands. We build new Zaps, fix the ones that break, and document all of it in your account so your team can keep it running.",
    keywords: {
      primary: "zapier consultant",
      secondary: ["zapier expert", "zapier automation", "fix zapier zaps"],
    },
    intent: "commercial",
    updated: "2026-12-11",
    logo: "/images/tools/zapier.svg",
    sections: [
      {
        id: "where-teams-get-stuck",
        heading: "Where teams get stuck with Zapier",
        blocks: [
          {
            type: "p",
            text: "Somebody built a Zap two years ago. It still runs. Nobody knows exactly what it does, and nobody wants to turn it off to find out.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Zap sprawl.",
                text: "Dozens of Zaps, half of them named 'My Zap', some doing the same job twice.",
              },
              {
                lead: "Quiet breakage.",
                text: "A field changes in one app and the Zap stops passing data. You notice a week later.",
              },
              {
                lead: "Task usage creeping up.",
                text: "A filter sits in the wrong place, or a Zap fires on every update instead of the one that matters.",
              },
              {
                lead: "Logic outgrowing the tool.",
                text: "Paths inside paths, with Code steps nobody on the team can read.",
              },
            ],
          },
          {
            type: "p",
            text: "Open your Zap list and count the ones you couldn't explain to a new hire. That number is your starting point.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build in Zapier",
        blocks: [
          {
            type: "p",
            text: "Most of what we build in Zapier is short on purpose: one trigger, a filter, a couple of actions. Short Zaps break less and are easier to hand over.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Ecommerce email.",
                text: "Shopify to Klaviyo flows, with segments by product interest and purchase history.",
              },
              {
                lead: "Lead follow-up.",
                text: "Form to CRM to a follow-up email in your voice, with a task for a person when a lead needs one. More on [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation).",
              },
              {
                lead: "Client onboarding.",
                text: "A signed contract triggers the intake form and kickoff scheduling. Walk through it in [how to automate client onboarding](/guides/automate-client-onboarding).",
              },
              {
                lead: "Finance alerts.",
                text: "Overdue invoices from QuickBooks or Stripe posted to Slack with a follow-up drafted.",
              },
              {
                lead: "Internal handoffs.",
                text: "A closed deal creates the project and notifies the owner.",
              },
            ],
          },
          {
            type: "p",
            text: "Proof: for a bootstrapped supplement brand with no email infrastructure, we built welcome, abandoned cart, post-purchase and back-in-stock flows plus weekly campaigns on Shopify, Klaviyo and Zapier. Paid partly in equity.",
          },
          {
            type: "stats",
            items: [
              { value: "$20K+", label: "a month in email sales, no ad spend" },
              { value: "55K", label: "email subscribers" },
              { value: "55%", label: "open rate" },
              { value: "1.75%", label: "click-through rate" },
            ],
          },
          {
            type: "p",
            text: "Read the full [supplement email program case study](/work/supplement-email-program).",
          },
        ],
      },
      {
        id: "how-we-work",
        heading: "How we work in your Zapier account",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Inside your account.",
                text: "We build in your Zapier workspace with your app connections. You own every Zap.",
              },
              {
                lead: "Clean up first.",
                text: "Before adding anything, we list what's running and what's broken.",
              },
              {
                lead: "Named and documented.",
                text: "Every Zap gets a clear name and a documented owner.",
              },
              {
                lead: "Handed over.",
                text: "You get the living map and a walkthrough, so your team can edit Zaps without calling us.",
              },
            ],
          },
          {
            type: "p",
            text: "Cleanup often removes more than it adds. Two Zaps doing the same job become one, and a Zap firing on every update gets a filter so it only runs when it should. The same method runs through all of our [business process automation](/services/business-process-automation) work.",
          },
        ],
      },
      {
        id: "zapier-vs-n8n",
        heading: "When Zapier is the right choice",
        blocks: [
          {
            type: "p",
            text: "Zapier fits when workflows are linear and the apps you rely on have well-built Zapier connectors. Non-technical teams can read and edit Zaps, which matters after handover.",
          },
          {
            type: "p",
            text: "When workflows need heavy branching, custom code or self-hosting, we usually build in [n8n](/integrations/n8n), which is what TBG's own automations run on. Running both is fine: Zapier for simple app-to-app jobs, n8n for the heavier logic.",
          },
          {
            type: "p",
            text: "One more question to ask is who maintains it after we leave. If that's an office manager, Zapier's editor is easier to hand over.",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How a Zapier engagement runs",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply and spend about 60 minutes walking us through your Zaps and where they break. You keep the leak summary, ranked bottlenecks and prioritized plan.",
              },
              {
                title: "Map",
                text: "Map every Zap, trigger, app and owner. The map becomes the build spec.",
              },
              {
                title: "Build",
                text: "Build or repair the Zaps you approve in your account. You see a working preview first.",
              },
              {
                title: "Launch",
                text: "Turn them on, train the team, and document each one.",
              },
              {
                title: "Run",
                text: "Keep them current with optional ongoing support that adds a new system each month.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can you fix our existing Zaps?",
        a: "Yes. We start by listing every Zap, what triggers it and whether it still works, then repair or retire what needs it. You end up with fewer Zaps, each named and documented.",
      },
      {
        q: "Should we move from Zapier to n8n?",
        a: "Only if you're hitting Zapier's limits, like complex branching or AI steps that need more control. If your Zaps are simple and your team edits them, staying on Zapier is often the right call. We'll tell you which during the Leak Review.",
      },
      {
        q: "Do you work inside our Zapier account?",
        a: "Yes. Every Zap lives in your workspace with your app connections, so you own it. We document each one and walk your team through it at handover.",
      },
      {
        q: "Which apps do you connect with Zapier?",
        a: "Whatever your team already uses, for example Shopify, Klaviyo, HubSpot, QuickBooks, Stripe, Google Workspace and Slack. Our supplement brand email program ran on Shopify, Klaviyo and Zapier.",
      },
      {
        q: "Can Zapier use AI?",
        a: "Yes. Zapier has AI steps and connects to tools like Claude and OpenAI, which works well for drafting a reply or sorting an inbound message. Anything unusual should still go to a person, and we build that handoff into the Zap.",
      },
    ],
    related: {
      services: ["business-process-automation", "crm-lead-follow-up-automation", "ai-automation"],
      cases: ["supplement-email-program"],
      industries: ["home-services", "training-education"],
      integrations: ["klaviyo", "n8n", "hubspot"],
      guides: ["lead-follow-up-automation"],
    },
  },
  {
    kind: "integration",
    slug: "clickup",
    title: "ClickUp Consultant and Automation Setup",
    description:
      "ClickUp consultant for service teams: workspaces, templates, automations and dashboards built around how work moves, in your account. Apply for a Leak Review.",
    h1: "ClickUp consulting for teams that need more than tidy spaces",
    eyebrow: "ClickUp",
    name: "ClickUp",
    summary: "ClickUp workspaces, templates, automations and dashboards built around how your team actually works.",
    intro:
      "ClickUp is the system of record TBG runs on, and Baldo is a ClickUp Verified Power User. We set up your workspace around how work moves through your team, then build the automations and dashboards that keep it moving without you checking every task.",
    keywords: {
      primary: "clickup consultant",
      secondary: ["clickup expert", "clickup automation", "clickup setup"],
    },
    intent: "commercial",
    updated: "2026-12-15",
    logo: "/images/tools/clickup.svg",
    sections: [
      {
        id: "where-teams-get-stuck",
        heading: "Where teams get stuck with ClickUp",
        blocks: [
          {
            type: "p",
            text: "ClickUp can do almost anything. That's the problem. A workspace built without a plan turns into a maze of custom fields nobody fills in and statuses that mean different things on different lists.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Structure that mirrors the org chart.",
                text: "Spaces and folders follow departments instead of how work moves from sale to delivery.",
              },
              {
                lead: "Automations nobody trusts.",
                text: "A few native automations fire at the wrong time, so the team stops relying on them.",
              },
              {
                lead: "Dashboards that look fine.",
                text: "Statuses don't get updated, so a project two weeks late shows as on track.",
              },
              {
                lead: "Cut off from everything else.",
                text: "Sales lives in HubSpot, chat lives in Slack, and someone copies between them by hand.",
              },
            ],
          },
          {
            type: "p",
            text: "Ask three people on your team where a project stands. If you get three answers, the workspace is leaking, and the person who pays for it is whoever has to chase the real status.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build in ClickUp",
        blocks: [
          {
            type: "p",
            text: "We build the structure and the automations that make it run.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Project templates.",
                text: "One template per service with tasks and owners built in, so a new project takes one click and skips the setup someone used to do by hand.",
              },
              {
                lead: "Handoffs.",
                text: "A closed deal in [HubSpot](/integrations/hubspot) creates the project in ClickUp and notifies the owner in Slack.",
              },
              {
                lead: "Client onboarding.",
                text: "Intake and kickoff tasks triggered on signature. Walk through it in [how to automate client onboarding](/guides/automate-client-onboarding).",
              },
              {
                lead: "Dashboards and briefings.",
                text: "Status dashboards your team trusts, and a Monday briefing pulled from them.",
              },
              {
                lead: "SOP library.",
                text: "SOPs in ClickUp Docs, linked to the tasks they describe.",
              },
            ],
          },
          {
            type: "p",
            text: "Native ClickUp automations handle the simple rules. Anything that crosses tools runs on [n8n](/integrations/n8n), Make or Zapier in your accounts. The full method is in [business process automation](/services/business-process-automation).",
          },
        ],
      },
      {
        id: "how-we-work",
        heading: "How we work in your workspace",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Map before we build.",
                text: "We map every step, handoff and owner first. The map becomes the build spec and lives in your workspace.",
              },
              {
                lead: "Inside your account.",
                text: "Everything is built in your ClickUp workspace with your permissions. Statuses get defined in writing, so 'In review' means the same thing on every list.",
              },
              {
                lead: "Documented and handed over.",
                text: "Each automation and template is documented, and your team is trained before launch.",
              },
              {
                lead: "We run on it ourselves.",
                text: "ClickUp is TBG's own system of record, so the patterns we build for you are ones we use every week.",
              },
            ],
          },
          {
            type: "p",
            text: "If you'd like a team to keep the workspace current after launch, that's what [fractional operations](/services/fractional-operations) support covers.",
          },
        ],
      },
      {
        id: "clickup-vs-alternatives",
        heading: "When ClickUp is the right choice",
        blocks: [
          {
            type: "p",
            text: "ClickUp fits teams that want projects, docs, tasks and dashboards in one place and are willing to agree on how work moves. If your team already runs well in Asana or monday.com, we build there instead. Moving tools costs time, so we only recommend it when the current one is the bottleneck.",
          },
          {
            type: "p",
            text: "For sales pipelines, a CRM like HubSpot or Salesforce is often the better home. We sync the closed deal into ClickUp so delivery starts on its own.",
          },
          {
            type: "p",
            text: "Before switching anyone to ClickUp, we check whether the gap is the tool or the missing agreement about how work moves. A new tool can't fix the second one.",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How a ClickUp engagement runs",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply and spend about 60 minutes walking us through how work moves through your workspace today. You keep the leak summary, ranked bottlenecks and prioritized plan.",
              },
              {
                title: "Map",
                text: "Map every step, handoff, status and owner. The map becomes the build spec.",
              },
              {
                title: "Build",
                text: "Build the structure, templates and automations you approve. You see a working preview first.",
              },
              {
                title: "Launch",
                text: "Switch the team over, train them, and document everything in your workspace.",
              },
              {
                title: "Run",
                text: "Keep it current with optional ongoing support that adds a new system each month.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What does a ClickUp consultant do for a small team?",
        a: "A ClickUp consultant maps how work moves through your team, rebuilds the workspace around it, adds the automations and dashboards, and trains people to use it. We do that for teams of 5 to 30, remotely or on site in Austin, and it all stays in your account.",
      },
      {
        q: "Do you build ClickUp automations or just set up spaces?",
        a: "Both. We set up the structure around how work moves, then build native ClickUp automations and dashboards on top of it, plus connections to HubSpot or Slack through n8n, Make or Zapier.",
      },
      {
        q: "Can you clean up a messy ClickUp workspace?",
        a: "Yes. We map how work actually moves, then restructure statuses and custom fields to match it. Old work gets archived so nothing is lost.",
      },
      {
        q: "Should we use ClickUp or Asana?",
        a: "If one is already working for your team, keep it; both are on the list of tools we build inside. ClickUp suits teams that want docs and tasks in one place. The tool matters less than agreeing on how work moves.",
      },
      {
        q: "Can ClickUp connect to HubSpot?",
        a: "Yes, through Zapier, Make or n8n in your own accounts. A common setup is a closed HubSpot deal creating the ClickUp project, so delivery starts without anyone retyping client details.",
      },
      {
        q: "Do you train our team on ClickUp?",
        a: "Yes. Training is part of launch, and every automation and template is documented in your workspace so new hires can learn it without you.",
      },
    ],
    related: {
      services: ["business-process-automation", "fractional-operations", "ai-automation"],
      cases: ["training-business-ecosystem", "solo-newsletter-rhythm"],
      industries: ["marketing-agencies", "construction-contractors"],
      integrations: ["hubspot", "n8n"],
      guides: ["automate-client-onboarding", "clickup-best-practices"],
    },
  },
  {
    kind: "integration",
    slug: "hubspot",
    title: "HubSpot Automation for Sales Follow-Up",
    description:
      "HubSpot automation for service businesses: lead routing, follow-up in your voice and clean deal handoffs, built in your own portal. Apply for a Leak Review.",
    h1: "HubSpot workflows that follow up so your team doesn't have to",
    eyebrow: "HubSpot",
    name: "HubSpot",
    summary: "HubSpot workflows for lead routing, follow-up, deal handoffs and pipeline hygiene, built in your own portal.",
    intro:
      "Leads go cold in HubSpot when follow-up depends on someone remembering. We build HubSpot workflows that route each lead and follow up in your voice, inside your portal and documented.",
    keywords: {
      primary: "hubspot automation",
      secondary: ["hubspot workflows", "hubspot consultant", "hubspot lead follow up automation"],
    },
    intent: "commercial",
    updated: "2026-12-11",
    logo: "/images/tools/hubspot.svg",
    sections: [
      {
        id: "where-teams-get-stuck",
        heading: "Where teams get stuck with HubSpot",
        blocks: [
          {
            type: "p",
            text: "A lead fills out your form at 9 p.m. HubSpot captures it perfectly. Then it sits unassigned until someone checks in the morning, and the email that finally goes out is the generic one from setup day.",
          },
          {
            type: "leads",
            items: [
              {
                lead: "Unassigned leads.",
                text: "Contacts come in with no owner and no next step.",
              },
              {
                lead: "Generic sequences.",
                text: "Follow-up emails written once, years ago, that sound nothing like you.",
              },
              {
                lead: "A pipeline nobody updates.",
                text: "Deals sit in stages for months, so the forecast is a guess.",
              },
              {
                lead: "Handoff gaps.",
                text: "A deal closes and delivery finds out from a Slack message, if at all.",
              },
            ],
          },
          {
            type: "p",
            text: "Check how long your last ten inbound leads waited for a first reply. That's the leak.",
          },
        ],
      },
      {
        id: "what-we-build",
        heading: "What we build with HubSpot automation",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Lead routing.",
                text: "Every new lead assigned by your rules within minutes, with a task for the owner. The rules come from you: territory, service line, deal size, or whatever your team already uses to decide who calls back.",
              },
              {
                lead: "Follow-up in your voice.",
                text: "Emails and tasks written from how you actually talk to clients. AI drafts routine replies, and a person approves anything unusual.",
              },
              {
                lead: "Proposal and contract send.",
                text: "A deal stage change sends the proposal or contract and reminds the owner while it's unsigned.",
              },
              {
                lead: "Pipeline hygiene.",
                text: "Stale deal alerts and required fields that keep the pipeline honest.",
              },
              {
                lead: "Meeting prep briefs.",
                text: "A one-page brief on each prospect before the call, pulled from HubSpot.",
              },
              {
                lead: "Delivery handoff.",
                text: "A closed deal creates the project in [ClickUp](/integrations/clickup) and notifies the team.",
              },
            ],
          },
          {
            type: "p",
            text: "More on the approach in [CRM and lead follow-up automation](/services/crm-lead-follow-up-automation) and the [lead follow-up automation guide](/guides/lead-follow-up-automation).",
          },
        ],
      },
      {
        id: "how-we-work",
        heading: "How we work in your HubSpot portal",
        blocks: [
          {
            type: "leads",
            items: [
              {
                lead: "Inside your portal.",
                text: "Workflows are built in your HubSpot account with your permissions. You own them.",
              },
              {
                lead: "Your voice first.",
                text: "We start from your real emails so follow-up sounds like you wrote it.",
              },
              {
                lead: "Documented.",
                text: "Each workflow gets a plain-language note on what triggers it and who owns it.",
              },
              {
                lead: "Handed over.",
                text: "Your team is trained at launch, and the living map stays in your accounts.",
              },
            ],
          },
          {
            type: "p",
            text: "We keep the number of workflows small. One clear workflow per pipeline stage is easier to trust than twenty overlapping ones.",
          },
          {
            type: "p",
            text: "Some workflow features depend on your HubSpot subscription. We check what your portal includes during the Map step and design around it.",
          },
        ],
      },
      {
        id: "hubspot-vs-alternatives",
        heading: "When HubSpot is the right choice",
        blocks: [
          {
            type: "p",
            text: "HubSpot fits when sales and marketing want one shared record of every contact and deal, and you want automation close to the pipeline. If you already run on Salesforce or HighLevel, we build there instead. If HubSpot is set up but nobody trusts the data, we start with pipeline hygiene before adding any follow-up.",
          },
          {
            type: "p",
            text: "When follow-up needs to reach tools HubSpot doesn't connect to well, or run AI steps with more control, we pair it with [n8n](/integrations/n8n). For AI that answers and routes on its own, see [AI agent development services](/services/ai-agents).",
          },
          {
            type: "callout",
            title: "What we can show you",
            text: "We don't have a HubSpot-specific case study yet. The closest proof is follow-up that runs without anyone pressing send: for a growing company, an AI chatbot and email flows now handle 80% of routine inquiries, cutting support costs 30%. Email across the brands we write for sees 50%+ open rates.",
          },
        ],
      },
      {
        id: "how-an-engagement-runs",
        heading: "How a HubSpot engagement runs",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Leak Review",
                text: "Apply and spend about 60 minutes walking us through how a lead moves from form fill to closed deal. You keep the leak summary, ranked bottlenecks and prioritized plan.",
              },
              {
                title: "Map",
                text: "Map every stage, handoff, email and owner. The map becomes the build spec.",
              },
              {
                title: "Build",
                text: "Build the workflows you approve in your portal. You see a working preview first.",
              },
              {
                title: "Launch",
                text: "Turn them on, train the team, and document each one.",
              },
              {
                title: "Run",
                text: "Keep them current with optional ongoing support that adds a new system each month.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can HubSpot workflows send follow-up in our voice?",
        a: "Yes. We write the follow-up from your real emails so it sounds like you, and AI can draft routine replies for a person to approve. Workflows send on your rules, and anything unusual goes to the deal owner.",
      },
      {
        q: "What HubSpot automation should we set up first?",
        a: "Lead routing and the first follow-up. Speed matters most at the start of a conversation, and it's the simplest workflow to get right.",
      },
      {
        q: "Do we need a specific HubSpot plan for workflows?",
        a: "Some workflow features depend on your HubSpot subscription. We check what your portal includes during the Map step and design around it, or tell you plainly what would need to change.",
      },
      {
        q: "Can HubSpot create projects in ClickUp when a deal closes?",
        a: "Yes. We connect the two through Zapier, Make or n8n in your own accounts, so a closed deal creates the project and notifies the owner without anyone retyping client details.",
      },
      {
        q: "Have you built HubSpot automation before?",
        a: "HubSpot is one of the CRMs we build inside, and we don't have a HubSpot-specific case study published yet. The Leak Review is free, so you can see how we'd approach your portal before deciding anything.",
      },
    ],
    related: {
      services: ["crm-lead-follow-up-automation", "ai-agents", "ai-automation"],
      cases: ["supplement-email-program"],
      industries: ["marketing-agencies", "home-services"],
      integrations: ["clickup", "zapier"],
      guides: ["lead-follow-up-automation"],
    },
  },
  {
    kind: "integration",
    slug: "klaviyo",
    name: "Klaviyo",
    logo: "/images/tools/klaviyo.svg",
    eyebrow: "Klaviyo expert",
    title: "Klaviyo Expert for Flows and Campaigns",
    description: "Klaviyo expert for Shopify brands: welcome, cart and post-purchase flows, 15+ segments and weekly campaigns in your account. Apply for a Leak Review.",
    h1: "Klaviyo flows, segments and campaigns that keep selling",
    intro: "We set up and fix Klaviyo accounts for product brands: the flows that sell while you sleep, segments that send the right email to the right buyer, and weekly campaigns that go out on time.",
    summary: "Flows, segments and weekly campaigns in Klaviyo, connected to Shopify and documented in your account.",
    keywords: { primary: "klaviyo expert", secondary: ["klaviyo flows", "klaviyo agency", "klaviyo consultant", "shopify email marketing agency"] },
    intent: "commercial",
    updated: "2026-12-11",
    stats: [
      { value: "$20K+/mo", label: "email sales from a Klaviyo program, no ad spend" },
      { value: "15+", label: "segments by interest, purchase and behavior" },
      { value: "55%", label: "open rate on a 55K list" },
    ],
    sections: [
      {
        id: "where-klaviyo-stalls",
        heading: "Where Klaviyo accounts get stuck",
        blocks: [
          { type: "p", text: "Most Klaviyo accounts we open have the default flows switched on and nothing else. The welcome series is one email. Abandoned cart sends the same message to a first-time visitor and a five-time buyer. Campaigns go out when someone remembers." },
          { type: "p", text: "Klaviyo can do far more than that, but only if someone builds it and keeps it tuned." },
        ],
      },
      {
        id: "flows-we-build",
        heading: "Klaviyo flows we build",
        blocks: [
          {
            type: "leads",
            items: [
              { lead: "Welcome series.", text: "A short run that tells your story, answers the first questions and makes the first offer." },
              { lead: "Abandoned cart and browse.", text: "Split by whether the person has bought before, so regulars aren't treated like strangers." },
              { lead: "Post-purchase.", text: "How to use the product, when to reorder, and a review ask at the right time." },
              { lead: "Back in stock.", text: "Turns waitlists into orders the day inventory comes back." },
              { lead: "Win-back and sunset.", text: "Brings lapsed buyers back, then quietly removes people who never open, which protects deliverability." },
            ],
          },
        ],
      },
      {
        id: "segments-and-campaigns",
        heading: "Segments and weekly campaigns",
        blocks: [
          { type: "p", text: "We build segments by product interest, purchase history and behavior, then run weekly story-driven campaigns to them. One supplement brand runs 15+ segments this way and makes $20K+ a month from email with no ad spend. [Read the case study](/work/supplement-email-program)." },
          { type: "p", text: "Every send in a regulated category gets a claims check: structure/function wording, the FDA disclaimer where it applies, and the ad platform's rules." },
        ],
      },
      {
        id: "connected-stack",
        heading: "Connected to Shopify and the rest of your stack",
        blocks: [
          { type: "p", text: "Klaviyo works best with clean data. We connect it to Shopify, your forms and reviews, and use [Zapier](/integrations/zapier), Make or [n8n](/integrations/n8n) when a tool has no native integration. An AI support assistant can sit alongside it to answer routine customer questions." },
          { type: "p", text: "For the full program, including newsletters and copy, see our [email marketing agency](/services/email-marketing) page." },
        ],
      },
      {
        id: "how-we-work",
        heading: "How we work in your Klaviyo account",
        blocks: [
          { type: "steps", items: [
            { title: "Look at what's running.", text: "We review your flows, segments, forms and recent campaigns during the Leak Review and map what's missing." },
            { title: "Build in your account.", text: "Flows, segments, templates and forms go into your Klaviyo, documented so your team can follow them." },
            { title: "Keep it going.", text: "Optional monthly support writes and schedules campaigns and tunes flows as your products change." },
          ] },
        ],
      },
    ],
    faqs: [
      { q: "Can you fix an existing Klaviyo account?", a: "Yes. Most work starts with an account that has a few default flows on. We review what's there, keep what works, and rebuild the rest with proper segments." },
      { q: "Which Klaviyo flows matter most?", a: "For most stores: welcome, abandoned cart, browse abandonment, post-purchase and win-back. Those catch buyers at the moments they're most likely to act." },
      { q: "Do you write the campaigns too?", a: "Yes. We write weekly campaigns in your brand voice, with a person reviewing every send and a claims check for supplement and wellness brands." },
      { q: "Do you only work with Shopify stores?", a: "Shopify is the most common, but Klaviyo connects to other platforms too. We check what your store supports during the Leak Review." },
      { q: "Do you work in Beehiiv or Mailchimp instead?", a: "Yes. We use Beehiiv for newsletters and work in Mailchimp, HighLevel or HubSpot when that's where your list lives." },
    ],
    related: {
      services: ["email-marketing", "crm-lead-follow-up-automation", "ai-automation"],
      industries: ["health-wellness-practices", "training-education"],
      integrations: ["zapier", "hubspot"],
      cases: ["supplement-email-program", "solo-newsletter-rhythm"],
      guides: ["lead-follow-up-automation"],
    },
  },
];
