import type { WorkflowInput } from "./types";

const updated = "2026-12-23";

/**
 * The Workflow Library. Append one record to add a page.
 * The mapper builds the detail page, SEO fields, hub card, sitemap entry and llms.txt line.
 * Pull facts from docs/content-brief.md. Do not invent clients, numbers or tools.
 */
export const workflows: WorkflowInput[] = [
  {
    slug: "lead-follow-up",
    title: "Lead Follow-Up Workflow for Teams",
    description:
      "Lead follow-up workflow for service teams: log every inquiry, reply in minutes in your voice and hand the talk to a person. Copy the prompt and apply.",
    h1: "A lead follow-up workflow that replies before the lead goes cold",
    eyebrow: "Sales workflow",
    intro:
      "A lead fills out your form at 9:40 p.m. Nobody replies until the next afternoon. This workflow logs the inquiry, sends a first reply in your voice and hands the conversation to a person.",
    name: "Lead follow-up",
    summary:
      "Log every inquiry, reply in minutes in your voice and hand the conversation to a person before the lead goes quiet.",
    keywords: {
      primary: "lead follow-up workflow",
      secondary: ["lead follow up automation", "lead response time", "crm follow up workflow"],
    },
    updated,
    published: updated,
    problem:
      "Follow-up depends on someone remembering. The inquiry lands in a shared inbox, everyone assumes someone else answered, and two days pass. A quiet lead never complains. It just leaves the pipeline, and you notice when the month comes in light.",
    problemPoints: [
      { lead: "Before the first reply.", text: "The form comes in after hours or during a busy day, and the reply waits." },
      { lead: "After the call.", text: "The recap with next steps never went out, and interest cooled." },
      { lead: "After a proposal.", text: "The proposal is sent, then silence. One follow-up feels pushy, so nobody sends any." },
    ],
    howItRuns: [
      { title: "Capture the inquiry", text: "A website form, inbox or call log creates a CRM contact with the source and the message attached." },
      { title: "Draft the first reply", text: "AI writes a first reply in your voice from the form details. While you build trust, a person can approve drafts before they send." },
      { title: "Send and hand off", text: "The reply goes out with a booking link. The conversation lands with a person, with the lead's details already there." },
      { title: "Remind the owner", text: "If a lead sits at any stage past the set number of days, the owner gets a task with a date on it." },
    ],
    tools: [
      "HubSpot, Salesforce or HighLevel for the CRM record",
      "Your website form or shared inbox as the trigger",
      "n8n, Make or Zapier to connect the pieces",
      "Claude or ChatGPT to draft the first reply, with a person reviewing",
    ],
    prompt: {
      label: "Find where your leads go quiet",
      text: "I own a __________ business and I want to find out where my leads go quiet. Below are my inquiries from the last 30 days, with initials only. For each lead, tell me: when they first reached out, when we first replied, every touch after that, and the last stage they reached (before first reply, after the call, after a proposal, or closed). Then give me: a count of quiet leads at each stage, our average time to first reply, the one stage I should fix first, and why. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
    },
    steps: [
      { title: "Pull the last 30 days of inquiries", text: "Export them from your CRM, form tool or inbox. Include the ones that went nowhere." },
      { title: "Strip the list to initials", text: "Keep initials, dates and what happened. No full names or contact details go into an AI tool." },
      { title: "Run the prompt", text: "Paste the list with the prompt above and get each lead's timeline back." },
      { title: "Fix the stage that leaks most", text: "If most leads die before the first reply, build the instant reply first. If they die after proposals, start with the reminder." },
    ],
    numberToCheck: {
      value: "First reply",
      label: "time to first reply on your last 30 days of inquiries",
      text: "Look at the timestamps, not your memory. In the sample workflow on the lead follow-up guide, the first reply went out in about 1 minute. Check your own average. If it is measured in hours or days, that is the first leak to close.",
    },
    proof: [
      {
        href: "/guides/lead-follow-up-automation",
        label: "lead follow-up automation guide",
        text: "The full method, including cadence and what stays human, is in the",
      },
      {
        href: "/quiet-leads",
        label: "Quiet Leads guide",
        text: "To count last month's quiet leads with more examples, use the",
      },
      {
        href: "/services/crm-lead-follow-up-automation",
        label: "CRM and lead follow-up automation",
        text: "If you want this built in your CRM, that work sits under",
      },
    ],
    faqs: [
      {
        q: "What is a lead follow-up workflow?",
        a: "It is the path from a new inquiry to a person owning the conversation. The system logs the lead, sends a first reply in your voice and reminds the owner of the next step. Calls, pricing and anything unusual stay with your team.",
      },
      {
        q: "How fast should a service business reply to a new lead?",
        a: "As fast as you can do it well. Check the time to first reply on your last 30 days of inquiries. If leads wait until the next day, they have time to book with someone else.",
      },
      {
        q: "Will an automated first reply sound robotic?",
        a: "Only if it is written like a template. Write the message the way you talk on a call, and let AI personalize a line from what the lead wrote. Complaints and odd questions go to a person.",
      },
      {
        q: "Do I need a new CRM for this workflow?",
        a: "Usually no. Build it in the CRM your team already uses. Switching tools rarely fixes follow-up if nobody owns the next step.",
      },
    ],
    related: {
      services: ["crm-lead-follow-up-automation", "ai-agents", "ai-automation"],
      cases: ["supplement-email-program"],
      guides: ["lead-follow-up-automation", "founder-led-sales"],
      integrations: ["hubspot"],
      workflows: ["founder-led-sales", "client-onboarding", "wellness-front-desk"],
    },
  },
  {
    slug: "client-onboarding",
    title: "Client Onboarding Workflow After Sign",
    description:
      "Client onboarding workflow from signed contract to kickoff. Same welcome, intake and project setup every time. Copy the prompt and apply for a Leak Review.",
    h1: "Client onboarding workflow so new clients never wait on you",
    eyebrow: "Delivery workflow",
    intro:
      "A client signs on Tuesday. By Friday they have a receipt and nothing else, because the welcome was waiting on you. This workflow starts from one trigger and runs the first 30 days from one checklist.",
    name: "Client onboarding",
    summary:
      "Start onboarding from one trigger so every new client gets the same welcome, intake, project setup and kickoff.",
    keywords: {
      primary: "client onboarding workflow",
      secondary: ["how to automate client onboarding", "client onboarding checklist", "customer onboarding automation"],
    },
    updated,
    published: updated,
    problem:
      "Every client starts differently when onboarding lives in one person's head. The welcome waits. Intake sits in email. The delivery team asks what was sold. Kickoff slips because nobody owned the calendar.",
    problemPoints: [
      { lead: "The welcome waits.", text: "Payment lands, and the first real message still depends on the founder remembering." },
      { lead: "Intake is scattered.", text: "Answers arrive in email, a form and a call, and someone retypes them into the project tool." },
      { lead: "Handoffs drop details.", text: "Sales promised something delivery never saw, and the client has to repeat it." },
    ],
    howItRuns: [
      { title: "Pick one trigger", text: "A signed proposal or a paid invoice starts everything. Nobody decides when onboarding begins." },
      { title: "Send the welcome and intake", text: "The client gets the welcome in your voice and one intake form. Required fields are checked before anyone is pinged." },
      { title: "Create the project", text: "A template builds the tasks and owners. Missing items, like logo files, go to the account lead as the only exception." },
      { title: "Book kickoff and check in", text: "Kickoff goes on the calendar. Day 7 and day 30 check-ins are scheduled so the start does not fade." },
    ],
    tools: [
      "Your CRM or billing tool as the trigger (HubSpot, Stripe or QuickBooks)",
      "ClickUp, Asana or monday.com for the project template",
      "Google Workspace or Microsoft 365 for the welcome and files",
      "n8n, Make or Zapier to connect the trigger to the rest",
    ],
    prompt: {
      label: "Find your onboarding gaps",
      text: "I own a __________ business and I want to automate client onboarding. Below is what happened with my last few new clients, from payment to day 30, with initials instead of names. For each step, tell me: who did it, how long the client waited, whether it follows the same steps every time, and whether it could run from a trigger, a template or a form. Then give me: a 30-day onboarding checklist in order, the steps to automate first, and the steps a person should keep. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
    },
    numberToCheck: {
      value: "Day 1",
      label: "whether every new client got a welcome on the day they paid",
      text: "Pull your last five new clients. Count how many heard from you on the day they paid, and how many waited until someone had time. If the welcome is late, the rest of onboarding is usually late too.",
    },
    proof: [
      {
        href: "/guides/automate-client-onboarding",
        label: "how to automate client onboarding",
        text: "The step-by-step guide, including the self-score, is",
      },
      {
        href: "/work/training-business-ecosystem",
        label: "course and membership launch case study",
        text: "An expert-led training business needed SOPs so the team could onboard members without the founder. That build is in the",
      },
      {
        href: "/services/business-process-automation",
        label: "business process automation",
        text: "If you want the first 30 days built in your tools, start with",
      },
    ],
    faqs: [
      {
        q: "What is a client onboarding workflow?",
        a: "It is the path from payment or signature to a ready-to-run project. The welcome, intake, project setup and kickoff run from a trigger. A person handles the conversations and the exceptions.",
      },
      {
        q: "What should trigger client onboarding?",
        a: "One event that means the client is real. A signed proposal or a paid invoice both work. One trigger means nobody has to remember to start.",
      },
      {
        q: "What should stay human in client onboarding?",
        a: "The kickoff conversation, scope questions and anything unusual. The system's job is to make those moments happen on time, with the notes already in front of the person.",
      },
      {
        q: "How do I know if onboarding is ready to automate?",
        a: "Write down the last two or three onboardings. If the steps change every time, map them first. If they repeat and still wait on one person, they are ready for a trigger and a checklist.",
      },
    ],
    related: {
      services: ["business-process-automation", "crm-lead-follow-up-automation"],
      cases: ["training-business-ecosystem"],
      guides: ["automate-client-onboarding", "automate-employee-onboarding"],
      integrations: ["clickup"],
      workflows: ["lead-follow-up", "employee-onboarding", "clickup-workspace", "wellness-front-desk"],
    },
  },
  {
    slug: "monday-briefing",
    title: "Monday Briefing Workflow for Owners",
    description:
      "Monday briefing workflow for owners: pull last week's numbers from your tools, flag what needs a person and send one page before the team starts. Apply today.",
    h1: "Monday briefing workflow: the weekly report, ready before your team is",
    eyebrow: "Reporting workflow",
    intro:
      "Someone rebuilds the weekly report from four tools, and it arrives late. This workflow pulls the numbers, writes a short briefing and flags the items a person needs to act on.",
    name: "Monday briefing",
    summary:
      "Pull last week's numbers from your tools and send one briefing with the items that need a person, before the team starts.",
    keywords: {
      primary: "monday briefing workflow",
      secondary: ["weekly operations report", "kpi dashboard for small business", "weekly scorecard"],
    },
    updated,
    published: updated,
    problem:
      "If you build the Monday numbers by hand, you are the report. Leads sit in the CRM, projects sit in another tool, invoices sit in a third. The briefing is late, and the meeting spends its time assembling facts instead of deciding.",
    howItRuns: [
      { title: "Pull the numbers", text: "On a set morning, the workflow reads the CRM, the project tool and invoices. Nobody exports a spreadsheet." },
      { title: "Write the briefing", text: "AI turns the numbers into a short plain-English summary: new leads, calls booked, projects on track, invoices overdue." },
      { title: "Flag what needs a person", text: "Missing kickoffs, overdue invoices and stalled deals go to the owner of that work, with the record attached." },
      { title: "Deliver it", text: "The briefing lands by email or Slack before the team starts, with actions assigned." },
    ],
    tools: [
      "HubSpot or the CRM you already use",
      "ClickUp, Asana or monday.com for project status",
      "QuickBooks or your invoicing tool",
      "Slack or email for delivery",
      "n8n for the weekly pull, which is how TBG runs its own automations",
    ],
    prompt: {
      label: "Draft your Monday briefing",
      text: "I own a __________ business with __ people and I want a Monday briefing my team can read instead of build. Below are last week's numbers from my CRM, project tool and invoices, with no client names. For each number, tell me: whether it moved from the week before, whether it needs a person to act, and who should own that action. Then give me: a one-page briefing in plain English, a list of items to act on, and the three numbers I should keep checking every Monday. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
    },
    steps: [
      { title: "List the tools you open every Monday", text: "Write down each tool and the number you copy from it. That list is the briefing." },
      { title: "Pick three numbers", text: "Start with leads in, work on track and money overdue. Add more only after those three arrive on time." },
      { title: "Run last week through the prompt", text: "Paste the numbers with no client names. Edit the draft until it sounds like you." },
      { title: "Send it at the same hour", text: "A briefing that arrives at a random time still depends on you. Pick the hour and keep it." },
    ],
    numberToCheck: {
      value: "Monday AM",
      label: "whether last week's briefing was ready before the team started",
      text: "Ask one question: was last Monday's picture of the business ready before anyone asked for it? If you or a manager still assemble it after the day starts, the report still waits on a person.",
    },
    proof: [
      {
        href: "/services/ai-agents",
        label: "AI agents for small business",
        text: "The Monday briefing on the homepage is one of the five core systems. The agent side of that work is described under",
      },
      {
        href: "/guides/ai-automation-small-business",
        label: "AI automation for small business",
        text: "Weekly reports are one of the places AI earns its place. The starter guide is",
      },
      {
        href: "/work/solo-newsletter-rhythm",
        label: "solo newsletter case study",
        text: "A fixed weekly rhythm is the same idea as a Tuesday newsletter that ships even when input is late. See the",
      },
    ],
    faqs: [
      {
        q: "What belongs in a Monday briefing?",
        a: "The few numbers that tell you where the business stands, plus the items that need a person. New leads, work on track and overdue invoices are a solid start. The rest can wait until those three arrive on time.",
      },
      {
        q: "Do I need a dashboard tool for this?",
        a: "No. Start by pulling the numbers you already have into one page. A dashboard helps later. A late spreadsheet is the leak.",
      },
      {
        q: "Who should own the briefing?",
        a: "One person reviews it before it goes out, at least at first. If that person is out, it routes to a backup instead of sending unchecked.",
      },
      {
        q: "Can AI write the briefing on its own?",
        a: "AI can draft the summary from the numbers. A person should still check anything that assigns blame, talks about money or names a client.",
      },
    ],
    related: {
      services: ["ai-agents", "fractional-operations", "ai-automation"],
      cases: ["solo-newsletter-rhythm"],
      guides: ["ai-automation-small-business", "founder-dependent-business"],
      integrations: ["n8n", "clickup"],
      workflows: ["map-what-waits", "first-ai-workflow", "clickup-workspace"],
    },
  },
  {
    slug: "content-system",
    title: "Content System Workflow From Recording",
    description:
      "Content system workflow: one recording becomes show notes, a blog draft, a newsletter and clips, with a person approving before anything goes out. Apply now.",
    h1: "Content system workflow: one recording, a week of drafts",
    eyebrow: "Content workflow",
    intro:
      "Good recordings sit unpublished while your team copies them into every format. This workflow takes one recording, drafts the pieces and routes them to a person for approval.",
    name: "Content system",
    summary:
      "Turn one recording into show notes, a blog draft, a newsletter and clips, with a person approving before anything publishes.",
    keywords: {
      primary: "content system workflow",
      secondary: ["content repurposing workflow", "podcast content pipeline", "ai content workflow"],
    },
    updated,
    published: updated,
    problem:
      "Content waits on the person who recorded it. The episode is done, and then someone still has to write show notes, a blog post, a newsletter and clips. Clinic hours, job sites or client work cap how much gets made.",
    howItRuns: [
      { title: "Drop in the recording", text: "One upload is the trigger. The file lands in the folder the workflow already watches." },
      { title: "Pull the transcript", text: "The recording becomes a transcript and a short list of key moments." },
      { title: "Draft the pieces", text: "AI drafts show notes, a blog post and a newsletter in your voice. Clips are cut from the key moments." },
      { title: "A person approves", text: "Drafts go to the content lead. Nothing publishes until that person says yes. The calendar updates after approval." },
    ],
    tools: [
      "The recording tool you already use",
      "Claude or ChatGPT for drafts, with a person reviewing",
      "Beehiiv or your newsletter tool",
      "n8n to move files and drafts on schedule",
    ],
    prompt: {
      label: "Turn one recording into drafts",
      text: "I own a __________ business and I want to turn one recording into a week of drafts. Below is the transcript of one episode or talk, with no client or patient names. For each section, tell me: the one idea worth keeping, a quote I could use, and whether it belongs in show notes, a blog post, a newsletter or a short clip. Then give me: show notes, a blog outline, a newsletter draft in a plain spoken voice, and 3 clip ideas with timestamps. If anything in the transcript is unclear, ask me before you answer.\n\n[paste here]",
    },
    numberToCheck: {
      value: "1 recording",
      label: "how many published pieces came from your last recording",
      text: "Take the last recording your team finished. Count how many pieces actually went out: episode, clips, blog, newsletter. If the recording is sitting unused, the leak is after the record button, not before it.",
    },
    proof: [
      {
        href: "/work/health-creator-content-engine",
        label: "content engine case study",
        text: "A health and wellness creator now records, and a lean team on SOPs handles the rest: 10 to 15 short videos per episode, two blog posts and two newsletters. I hold an ownership stake in this business. Read the",
      },
      {
        href: "/services/ai-automation",
        label: "AI automation services",
        text: "Repurposing is part of the AI automation work described on",
      },
      {
        href: "/guides/ai-automation-small-business",
        label: "AI automation for small business",
        text: "Where drafting and repurposing fit, and where they do not yet, is in",
      },
    ],
    faqs: [
      {
        q: "What is a content system workflow?",
        a: "It is the path from one recording to the drafts your team would otherwise write by hand. AI drafts. A person approves. The recording is the only step that still needs the expert in the room.",
      },
      {
        q: "How many pieces should one recording produce?",
        a: "Enough to fill the week without inventing new topics. In the content engine case study, one episode feeds 10 to 15 short videos, plus blog posts and newsletters. Your number depends on the channels you actually run.",
      },
      {
        q: "Should AI publish without a person?",
        a: "No. Drafts go to a content lead. Anything with health, legal or client risk stays in full review.",
      },
      {
        q: "Do I need a podcast to use this?",
        a: "No. A recorded training, a client workshop or a weekly talk works the same way. The trigger is the recording, not the format.",
      },
    ],
    related: {
      services: ["ai-automation", "email-marketing"],
      cases: ["health-creator-content-engine"],
      guides: ["ai-automation-small-business"],
      integrations: ["n8n"],
      workflows: ["weekly-newsletter", "email-program", "first-ai-workflow"],
    },
  },
  {
    slug: "hr-people-portal",
    title: "HR Portal Workflow for People Admin",
    description:
      "HR portal workflow for people admin: time off, timesheets and onboarding forms in one queue, with approvals routed to the right lead. Apply for a Leak Review.",
    h1: "HR portal workflow so people admin stops living in spreadsheets",
    eyebrow: "People workflow",
    intro:
      "Time off, timesheets and onboarding paperwork scatter across messages and spreadsheets. This workflow puts them in one queue, with approvals routed to the right team lead.",
    name: "HR and people portal",
    summary:
      "Put time off, timesheets and onboarding forms in one queue, with approvals routed to the right team lead.",
    keywords: {
      primary: "hr portal workflow",
      secondary: ["hr automation for small business", "pto and timesheet workflow", "people operations portal"],
    },
    updated,
    published: updated,
    problem:
      "At a certain size you are too big for spreadsheets and too small for a full HR suite. Time off, timesheets and signed documents still run through one admin and the owner. When either of them is busy, everything else waits.",
    howItRuns: [
      { title: "The team member submits", text: "Time off, a timesheet or an onboarding form goes into one portal, not a text thread." },
      { title: "Route the request", text: "Time off goes to the team lead with the calendar attached. Timesheets are checked against the job or site rules you set." },
      { title: "A person approves", text: "The lead approves or sends it back. Balances and the calendar update after that decision." },
      { title: "Fail loudly", text: "If a request sits or a timesheet is missing, HR hears about it the same day. Silent gaps turn into payroll problems." },
    ],
    tools: [
      "The HR portal or forms tool in the client's own account",
      "Google Workspace or Microsoft 365 for identity and calendar",
      "Gusto or your payroll tool for the handoff after approval",
      "n8n or custom code when two tools do not connect",
    ],
    steps: [
      { title: "List every people request from last month", text: "Time off, timesheets, new-hire forms, signed documents. Note who touched each one." },
      { title: "Mark what waited on one person", text: "If the HR admin or the owner had to chase it, that step belongs in the portal." },
      { title: "Write the approval rule", text: "Who approves time off, who checks timesheets, who accepts or rejects a form." },
      { title: "Keep ID images out of storage", text: "Check identity documents during onboarding. Do not keep the images in the portal." },
    ],
    numberToCheck: {
      value: "~10 hrs",
      label: "a week back for a one-person HR team in the construction case study",
      text: "Count the hours your HR admin and owner spent last week on time off, timesheets and onboarding paperwork. A 22-person construction company got about 10 hours a week back with a portal, roughly 500 hours a year, with no new hire. Your number will differ. The count is the point.",
    },
    proof: [
      {
        href: "/work/construction-hr-portal",
        label: "HR portal case study",
        text: "Version 1 shipped within 30 days and went live May 20, 2026. The full build is in the",
      },
      {
        href: "/services/hr-onboarding-automation",
        label: "employee onboarding automation",
        text: "The service page for this kind of people system is",
      },
      {
        href: "/industries/construction-contractors",
        label: "automation for construction companies",
        text: "Crew-based teams can also read",
      },
    ],
    faqs: [
      {
        q: "What belongs in an HR portal for a small team?",
        a: "The requests that currently wait on one admin: time off, timesheets, onboarding forms and signed documents. Start there. Training trackers can come after the queue is trusted.",
      },
      {
        q: "Do we need to replace payroll software?",
        a: "No. The portal collects and routes the request. Payroll stays in the tool you already use, and the approved record is what gets handed over.",
      },
      {
        q: "Who approves time off in this workflow?",
        a: "The team lead, with the calendar in front of them. HR sees the queue. The owner stops being the default approver for every request.",
      },
      {
        q: "What happens if a request sits?",
        a: "The workflow should fail loudly. If a form or timesheet is stuck, HR hears about it the same day instead of finding it at payroll.",
      },
    ],
    related: {
      services: ["hr-onboarding-automation", "business-process-automation", "fractional-operations"],
      cases: ["construction-hr-portal"],
      guides: ["automate-employee-onboarding", "seasonal-hiring-onboarding"],
      industries: ["construction-contractors"],
      workflows: ["employee-onboarding", "clickup-workspace", "map-what-waits"],
    },
  },
  {
    slug: "employee-onboarding",
    title: "Employee Onboarding Workflow for HR",
    description:
      "Employee onboarding workflow for a one-person HR team: one link, forms in one place, and a checklist that also covers seasonal hires. Apply today.",
    h1: "Employee onboarding workflow when HR is one person",
    eyebrow: "Hiring workflow",
    intro:
      "A new hire accepts, and the forms still live in email, a shared drive and someone's memory. This workflow sends one link, collects every form in one place and flags anything stuck before day one.",
    name: "Employee onboarding",
    summary:
      "Send one link after the offer, collect forms and signatures in one place, and flag anything stuck before day one.",
    keywords: {
      primary: "employee onboarding workflow",
      secondary: ["how to automate employee onboarding", "seasonal hiring onboarding", "new hire checklist"],
    },
    updated,
    published: updated,
    problem:
      "New-hire paperwork lands on whoever handles HR, often an admin or the owner. Seasonal hiring makes it worse: several people at once, the same forms, a few days to finish. Steps get skipped, and nobody notices until payroll or an audit.",
    howItRuns: [
      { title: "Start from the accepted offer", text: "One event sends the welcome and a single link. The admin gets a checklist with due dates." },
      { title: "Collect forms in one place", text: "Official forms and a compliant e-signature process. Each submission is approved or sent back with a note." },
      { title: "Handle returning seasonal workers", text: "Keep who you would hire again. When they say yes, redo only what has expired." },
      { title: "Set close-out on day one", text: "For seasonal roles, create the last-day tasks when they start: equipment, accounts, final pay, and whether they would come back." },
    ],
    tools: [
      "The HR portal or forms tool in your own account",
      "A compliant e-signature process for handbook and tax forms",
      "Gusto or your payroll tool",
      "Google Workspace or Microsoft 365 for accounts",
    ],
    prompt: {
      label: "Plan your onboarding system",
      text: "I own a __________ business with __ employees in __________ (state) and I want to automate employee onboarding. Below is every step we take today from offer accepted to day 30, with who does it. For each step, tell me: whether it's a form, a signature, an account setup or a check-in, whether it's the same for every hire, and whether it involves a compliance rule I should confirm with an advisor. Then give me: a checklist in order, the steps to automate first, and a list of questions for my HR or legal advisor. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
    },
    numberToCheck: {
      value: "Day one",
      label: "whether the last new hire's forms were done before they started",
      text: "Look at the last person you hired. Were the required forms in before day one, or did someone chase them during the first week? For seasonal hiring, multiply the hours by how many people you bring on each year.",
    },
    proof: [
      {
        href: "/guides/automate-employee-onboarding",
        label: "how to automate employee onboarding",
        text: "The full order of operations, including the self-score, is in",
      },
      {
        href: "/guides/seasonal-hiring-onboarding",
        label: "seasonal hiring and onboarding guide",
        text: "The same pattern, squeezed into a shorter window, is in the",
      },
      {
        href: "/work/construction-hr-portal",
        label: "HR portal case study",
        text: "Onboarding forms shipped in the same portal as PTO and timesheets. See the",
      },
    ],
    faqs: [
      {
        q: "What is an employee onboarding workflow?",
        a: "It is the path from accepted offer to day 30. Forms, signatures, accounts and check-ins run from one trigger. A person still does the first-day welcome and any compliance judgment.",
      },
      {
        q: "Can seasonal hiring use the same workflow?",
        a: "Yes. Seasonal workers need almost everything a permanent hire needs, with less time. Build the checklist before the season, and keep a list of who is coming back.",
      },
      {
        q: "Should AI decide compliance questions?",
        a: "No. AI can organize your list and spot gaps. I-9 rules, e-signature rules and state pay rules go to your HR or legal advisor.",
      },
      {
        q: "Where should ID images live?",
        a: "They should not sit in email or shared drives. Check identity documents during onboarding, and do not keep the images in the portal.",
      },
    ],
    related: {
      services: ["hr-onboarding-automation", "business-process-automation"],
      cases: ["construction-hr-portal"],
      guides: ["automate-employee-onboarding", "seasonal-hiring-onboarding"],
      industries: ["construction-contractors", "home-services"],
      workflows: ["hr-people-portal", "client-onboarding", "map-what-waits"],
    },
  },
  {
    slug: "weekly-newsletter",
    title: "Weekly Newsletter Workflow That Ships",
    description:
      "Weekly newsletter workflow: a fixed send day, a wide input window and a template that ships even when the founder's notes land late. Apply for a Leak Review.",
    h1: "Weekly newsletter workflow that ships even when input is late",
    eyebrow: "Newsletter workflow",
    intro:
      "The founder wants a weekly newsletter and does not want to run the back end. Input often lands late. This workflow keeps a fixed send day and a build window that can shrink without skipping the issue.",
    name: "Weekly newsletter",
    summary:
      "Keep a fixed send day and a template so the newsletter ships even when the founder's input lands late.",
    keywords: {
      primary: "weekly newsletter workflow",
      secondary: ["beehiiv newsletter setup", "newsletter process for founders", "done for you newsletter"],
    },
    updated,
    published: updated,
    problem:
      "A weekly newsletter dies when the send day moves. Input is late, the draft waits, and the issue slips to next week. Subscribers learn that the cadence is optional.",
    howItRuns: [
      { title: "Fix the send day", text: "Pick one day and keep it. In the solo newsletter case, the issue goes out every Tuesday." },
      { title: "Open a wide input window", text: "Input can land Sunday night or Monday morning. Late input shortens the build. It does not cancel the send." },
      { title: "Build from the template", text: "The template, capture form, segments and signup funnel are set up once. Each week is the issue itself." },
      { title: "Send on the day", text: "The issue ships even when input is late. The founder feeds it. Someone else runs the back end." },
    ],
    tools: [
      "Beehiiv, or the newsletter tool you already use",
      "A capture form on the site",
      "A written template for subject, body and links",
    ],
    steps: [
      { title: "Pick the send day", text: "Write it down. Tell subscribers. Do not move it for a busy week." },
      { title: "Write the input rule", text: "What the founder must send, and the latest hour it can arrive." },
      { title: "Build the template once", text: "Subject line pattern, sections, footer and signup path. Reuse it every week." },
      { title: "Ship the first four issues", text: "Count how many went out on the day. That streak is the system." },
    ],
    numberToCheck: {
      value: "Send day",
      label: "how many of the last four issues went out on the promised day",
      text: "Look at the last four issues. How many shipped on the day you promised? A solo founder newsletter on Beehiiv has gone out every Tuesday since March 2025, with 4,450 subscribers and a 55% average open rate. Your list size will differ. The streak is the check.",
    },
    proof: [
      {
        href: "/work/solo-newsletter-rhythm",
        label: "solo newsletter case study",
        text: "Input Sunday night or Monday morning, built Monday, sent every Tuesday. The full rhythm is in the",
      },
      {
        href: "/services/email-marketing",
        label: "email marketing",
        text: "If you want the newsletter and the rest of email built for you, that work sits under",
      },
      {
        href: "/newsletter",
        label: "Ops and Om newsletter",
        text: "TBG's own weekly notes live at the",
      },
    ],
    faqs: [
      {
        q: "What makes a weekly newsletter workflow hold?",
        a: "A send day that does not move, a template built once, and a clear input window. Late input can shorten the build. It should not skip the issue.",
      },
      {
        q: "Does the founder have to write the whole issue?",
        a: "No. The founder's job is the input. The template, build and send can sit with a person or a small team, as in the solo newsletter case study.",
      },
      {
        q: "Which tool should we use?",
        a: "The one you will actually send from. The case study used Beehiiv. The workflow matters more than the logo on the tool.",
      },
      {
        q: "What if input is late every week?",
        a: "Widen the window or shrink the issue. Do not move the send day. A shorter issue on time beats a perfect issue next week.",
      },
    ],
    related: {
      services: ["email-marketing", "ai-automation"],
      cases: ["solo-newsletter-rhythm"],
      guides: ["ai-automation-small-business"],
      integrations: ["n8n"],
      workflows: ["content-system", "email-program", "monday-briefing"],
    },
  },
  {
    slug: "email-program",
    title: "Email Program Workflow After Purchase",
    description:
      "Email program workflow after purchase: welcome, cart, post-purchase and restock flows, plus a claims review before copy goes out. Apply for a Leak Review.",
    h1: "Email program workflow that follows up after someone buys",
    eyebrow: "Email workflow",
    intro:
      "A brand with no email setup still has people who bought, people who left a cart and people waiting on a restock. This workflow sends the right follow-up from those events, with a person reviewing claims before copy goes out.",
    name: "Email program",
    summary:
      "Trigger welcome, cart, post-purchase and restock emails from real events, with a person reviewing claims before send.",
    keywords: {
      primary: "email program workflow",
      secondary: ["klaviyo flows", "post purchase email workflow", "shopify email automation"],
    },
    updated,
    published: updated,
    problem:
      "Without flows, every follow-up is a manual send. Welcome emails wait. Carts go quiet. Restock interest dies. The list grows and nobody is talking to it on a schedule.",
    howItRuns: [
      { title: "Trigger from the store event", text: "A signup, a purchase, an abandoned cart or a restock starts the matching flow." },
      { title: "Segment the list", text: "Product interest, purchase history and behavior decide which message a person gets." },
      { title: "Review the copy", text: "A person checks claims, required disclaimers and ad rules before anything sends. Structure and function wording stays inside the rules." },
      { title: "Send the weekly campaign", text: "Story-driven campaigns go out on a schedule, next to the flows that run on their own." },
    ],
    tools: [
      "Shopify or the store you already use",
      "Klaviyo for flows and segments",
      "Zapier to connect store events to email",
    ],
    steps: [
      { title: "List the events you already have", text: "Signup, purchase, abandoned cart, restock. If the event exists, it can start a flow." },
      { title: "Write the four core flows", text: "Welcome, abandoned cart, post-purchase, back in stock. One job each." },
      { title: "Add a claims check", text: "Name the person who reviews copy before send, especially if you sell a regulated product." },
      { title: "Pick one weekly campaign day", text: "Flows handle the events. The campaign is the story you send on purpose." },
    ],
    numberToCheck: {
      value: "Open rate",
      label: "open rate on the last four campaigns, next to flow revenue",
      text: "Check two numbers: open rate on recent campaigns, and whether flows are sending without anyone pressing a button. A bootstrapped supplement brand reached $20K+ a month in email sales with no ad spend, 55K subscribers, a 55% open rate and a 1.75% click-through rate. We were paid partly in equity. Your list will differ. The check is whether email is running or waiting on you.",
    },
    proof: [
      {
        href: "/work/supplement-email-program",
        label: "email marketing case study",
        text: "We were paid partly in equity. The supplement brand build, including QA on every piece of copy, is in the",
      },
      {
        href: "/services/email-marketing",
        label: "email marketing",
        text: "Flows, segments and weekly campaigns are described under",
      },
      {
        href: "/integrations/klaviyo",
        label: "Klaviyo",
        text: "If the list already lives in Klaviyo, start with",
      },
    ],
    faqs: [
      {
        q: "What flows should an email program start with?",
        a: "Welcome, abandoned cart, post-purchase and back in stock. Those four cover the events a store already has. Segments and weekly campaigns come next.",
      },
      {
        q: "Is this the same as lead follow-up?",
        a: "The logic is similar: a trigger, a message in your voice, a person on anything unusual. The audience is people who already bought or joined the list, not new sales inquiries.",
      },
      {
        q: "Who reviews product claims?",
        a: "A person, before send. For supplements that includes structure and function wording, the FDA disclaimer and ad rules. AI can draft. It should not be the last check.",
      },
      {
        q: "Do we need ads for email to work?",
        a: "No. The supplement brand case study reached $20K+ a month in email sales with no ad spend. The list and the flows did the work.",
      },
    ],
    related: {
      services: ["email-marketing", "crm-lead-follow-up-automation"],
      cases: ["supplement-email-program"],
      guides: ["lead-follow-up-automation"],
      integrations: ["klaviyo", "zapier"],
      workflows: ["weekly-newsletter", "lead-follow-up", "content-system"],
    },
  },
  {
    slug: "map-what-waits",
    title: "Map What Waits on You This Week",
    description:
      "Map what waits on you: a two-week task log, a build list and the first system to document or automate. Copy the prompt and apply for a Leak Review today.",
    h1: "Map what waits on you before you automate anything",
    eyebrow: "Owner workflow",
    intro:
      "If the business stops when you stop, start with a log, not a tool. Write down every task that waited on you for two weeks, then turn that log into a build list.",
    name: "Map what waits on you",
    summary:
      "Keep a two-week log of work that waited on you, then turn it into a build list of systems to document, automate or hand off.",
    keywords: {
      primary: "map what waits on you",
      secondary: ["founder dependent business", "two week task log", "founder bottleneck"],
    },
    updated,
    published: updated,
    problem:
      "A founder-dependent business is one where the work waits on one person. Quotes sit until you price them. New clients wait for your welcome. The team checks with you before anything important goes out. Hiring often moves the dependency around. Now five people wait on you instead of one.",
    howItRuns: [
      { title: "Log for two weeks", text: "Every time work waits on you, write the task, how long it took and who could have owned it." },
      { title: "Group the log", text: "Sales follow-up, onboarding, reporting, approvals. The groups become the build list." },
      { title: "Pick the costliest three", text: "Start with the tasks that took the most of your week and follow the same steps each time." },
      { title: "Choose the first move", text: "Document it, automate it, add AI with a person reviewing, or hand it off. One move, then the next." },
    ],
    tools: [
      "A notes app or spreadsheet for the two-week log",
      "Claude or ChatGPT to sort the log, with no client names",
      "The tools the work already lives in, once you pick the first build",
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
      cases: ["construction-hr-portal"],
      guides: ["founder-dependent-business", "ai-automation-small-business"],
      workflows: ["first-ai-workflow", "lead-follow-up", "founder-led-sales"],
    },
  },
  {
    slug: "first-ai-workflow",
    title: "Pick Your First AI Workflow This Week",
    description:
      "Pick your first AI workflow: score weekly tasks by volume, sameness, cost of a mistake and who can review. Copy the prompt and apply for a Leak Review.",
    h1: "Pick your first AI workflow from work your team already repeats",
    eyebrow: "AI starter workflow",
    intro:
      "Start with one workflow that happens often and has a person checking the output. Score the tasks your team already repeats, then build the top pick beside the old way for a week.",
    name: "First AI workflow",
    summary:
      "Score the tasks your team repeats, pick one with a person reviewing, and run it beside the old way for a week.",
    keywords: {
      primary: "first ai workflow",
      secondary: ["ai automation for small business", "where to start with ai", "ai workflow automation"],
    },
    updated,
    published: updated,
    problem:
      "Owners try AI on a messy process, get a messy draft and decide AI is not ready. The miss is usually the process. If nobody can write down the steps, AI will invent its own. Judgment calls, uncleared client data and undocumented work should wait.",
    howItRuns: [
      { title: "List the weekly repeats", text: "Drafting, summarizing, repurposing, inbox triage, weekly reports. Note how often and how long." },
      { title: "Score each task", text: "Volume, how similar it is each time, the cost of a mistake, and who could review the output." },
      { title: "Write the process down", text: "Trigger, steps, decisions and what a good result looks like. Add a few real examples with names removed." },
      { title: "Run it beside the old way", text: "AI drafts. A person compares. Measure one number. Loosen review only after the drafts need few edits." },
    ],
    tools: [
      "Claude or ChatGPT for drafts and scoring",
      "The system of record the task already lives in",
      "n8n, Make or Zapier once the steps are stable",
    ],
    prompt: {
      label: "Find your first AI workflow",
      text: "I own a __________ business with __ people and I want to find my first AI workflow. Below is a list of tasks my team does every week, with roughly how often and how long each takes. For each task, tell me: the volume, how similar it is each time, the cost of a mistake, and who could review the output. Then give me: a score from 0 to 8 for each task using those four factors, and the top two to start with and why. If anything in my list is unclear, ask me before you answer.\n\n[paste here, with no client or patient names]",
    },
    numberToCheck: {
      value: "Hours",
      label: "spent last week on the task you scored highest",
      text: "Pick the top task from the score. Count the hours it took last week, including the person who reviewed it. If it is more than two hours and the steps rarely change, it is a fair first build. Check the same hours again after two weeks of running the new way.",
    },
    proof: [
      {
        href: "/guides/ai-automation-small-business",
        label: "AI automation for small business",
        text: "Where AI earns its place, and where it does not yet, is in",
      },
      {
        href: "/services/ai-automation",
        label: "AI automation services",
        text: "If you want the first workflow built in your tools, that work is",
      },
      {
        href: "/work/health-creator-content-engine",
        label: "content engine case study",
        text: "I hold an ownership stake in this business. A content workflow with a person still approving is in the",
      },
    ],
    faqs: [
      {
        q: "Where should a small business start with AI?",
        a: "One workflow that happens often, looks similar each time, and has a person checking the output. Drafting first replies, summarizing calls and weekly reports are common first picks.",
      },
      {
        q: "What should wait?",
        a: "Undocumented processes, pricing, upset clients, and client or patient data you have not cleared. AI can prepare notes. A person decides.",
      },
      {
        q: "What is the difference between an automation and an AI agent?",
        a: "An automation follows fixed steps. An agent drafts or decides inside those steps. Most small businesses need the automation first, with AI inside it.",
      },
      {
        q: "How do we roll it out without breaking the week?",
        a: "Run it beside the old way. Name who reviews. Measure one number. Keep full review on anything with legal or client risk.",
      },
    ],
    related: {
      services: ["ai-automation", "ai-agents", "business-process-automation"],
      cases: ["health-creator-content-engine"],
      guides: ["ai-automation-small-business", "founder-dependent-business"],
      integrations: ["n8n"],
      workflows: ["map-what-waits", "lead-follow-up", "content-system"],
    },
  },
  {
    slug: "founder-led-sales",
    title: "Founder-Led Sales Workflow: Step Back",
    description:
      "Founder-led sales workflow: keep the calls that need you, put first replies and proposal follow-up on a system, and get a Monday pipeline brief. Apply today.",
    h1: "Founder-led sales workflow: keep the calls, hand off the rest",
    eyebrow: "Founder sales workflow",
    intro:
      "Every new lead waits for you. You reply between jobs and write proposals at night. This workflow keeps the sales moments that need you and puts replies, templates and follow-up on a system.",
    name: "Founder-led sales",
    summary:
      "Keep the sales moments that need you. Put first replies, proposal templates and follow-up on a system, with a Monday pipeline brief.",
    keywords: {
      primary: "founder-led sales workflow",
      secondary: ["founder led sales process", "how to get out of sales as a founder", "sales process for small business"],
    },
    updated,
    published: updated,
    problem:
      "Founder-led sales works early because you know the work and can quote it on the spot. It breaks when the leads outnumber your free hours. Replies slip to the evening. Proposals get written at 11 p.m. Follow-up happens if you remember.",
    howItRuns: [
      { title: "List the last three deals", text: "Every step from inquiry to signed deal, with who did it and how long it took." },
      { title: "Mark what still needs you", text: "Usually the first call on large deals and anything off your normal pricing." },
      { title: "Reply in minutes", text: "A first reply goes out in your voice with a booking link. You approve the wording once." },
      { title: "Template the proposal", text: "Scope and terms come from a template filled with call notes. You review and send." },
      { title: "Schedule follow-up", text: "If a proposal sits, follow-up goes out on a set cadence and stops when they reply." },
      { title: "Write the handoff rule", text: "Which deals still come to you, by size or type. Everything else goes to whoever owns sales." },
    ],
    tools: [
      "Your CRM for the pipeline",
      "A proposal template in the tool you already send from",
      "Calendar booking for the calls you still take",
      "Claude or ChatGPT to draft replies and proposals, with you reviewing",
    ],
    prompt: {
      label: "Find what to hand off",
      text: "I own a __________ business and I want to take founder-led sales off my plate. Below is every step from first inquiry to signed deal for my last three deals, with who did each step and how long it took. For each step, tell me: whether it follows the same pattern every deal, whether it needs my judgment, and what it would take to hand it to a person or a system. Then give me: the steps to hand off first, a draft rule for which deals still come to me, and the questions I should answer before I finalize that rule. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
    },
    numberToCheck: {
      value: "5 leads",
      label: "how long your last five leads waited for a first reply",
      text: "Look at the timestamps on your last five leads. If they waited more than a day, deals are cooling before you ever talk to them. That wait is the first thing this workflow takes off your plate.",
    },
    proof: [
      {
        href: "/guides/founder-led-sales",
        label: "founder-led sales guide",
        text: "The full step-by-step, including the self-check, is in the",
      },
      {
        href: "/guides/lead-follow-up-automation",
        label: "lead follow-up automation guide",
        text: "Reply and follow-up in more depth are in the",
      },
      {
        href: "/services/crm-lead-follow-up-automation",
        label: "CRM and lead follow-up automation",
        text: "If you want this built, that work is",
      },
    ],
    faqs: [
      {
        q: "What in sales still needs the founder?",
        a: "The calls where your judgment is the product, and anything off your normal pricing. First replies, CRM updates, proposal drafts and scheduled follow-up usually do not.",
      },
      {
        q: "Will handing off sales lose deals?",
        a: "Deals are more often lost to slow replies than to a founder stepping back from admin. Keep the calls that need you. Put the waiting on a system.",
      },
      {
        q: "What is a Monday pipeline brief?",
        a: "One page: new leads, proposals out, deals that stalled and who owns each one. It replaces the founder reconstructing the pipeline from memory.",
      },
      {
        q: "When should a deal still come to me?",
        a: "Write the rule down, by size or type. If the rule lives in your head, every deal still comes to you.",
      },
    ],
    related: {
      services: ["crm-lead-follow-up-automation", "ai-agents", "fractional-operations"],
      cases: ["supplement-email-program"],
      guides: ["founder-led-sales", "lead-follow-up-automation", "founder-dependent-business"],
      integrations: ["hubspot"],
      workflows: ["lead-follow-up", "monday-briefing", "map-what-waits"],
    },
  },
  {
    slug: "wellness-front-desk",
    title: "Wellness Front Desk Workflow, Step by Step",
    description:
      "Wellness front desk workflow: inquiry replies, booking, intake, reminders, no-show follow-up and rebooking, inside the scheduling tool you already use. Apply.",
    h1: "Wellness front desk workflow from first inquiry to rebooking",
    eyebrow: "Front desk workflow",
    intro:
      "The front desk answers the phone, books the session, chases intake and calls yesterday's no-shows, often before the first client walks in. This workflow puts the routine messages on the scheduling tool and leaves clinical questions with staff.",
    name: "Wellness front desk",
    summary:
      "Automate inquiry replies, booking, intake, reminders, no-shows and rebooking at a wellness studio, spa or clinic front desk.",
    keywords: {
      primary: "wellness front desk workflow",
      secondary: ["wellness studio automation", "spa automation", "front desk automation"],
    },
    updated,
    published: updated,
    problem:
      "Most front desk time goes to messages. Confirmations, reminders, intake nudges, no-show calls, rebooking texts. Each one takes a minute or two, so nobody counts them. Those hours come out of time with the people in the room.",
    howItRuns: [
      { title: "Reply to the inquiry", text: "A new inquiry gets a fast reply and a booking link, even during a busy hour." },
      { title: "Let clients book", text: "Booking happens in the scheduling tool, without back-and-forth." },
      { title: "Collect intake before arrival", text: "The intake form goes out with the confirmation. Staff see what is missing before the client walks in." },
      { title: "Remind, then follow up", text: "Reminders go out on schedule. No-shows get a same-day message. Regulars who go quiet get flagged." },
    ],
    tools: [
      "Mindbody, SimplePractice or the scheduling tool you already use",
      "Your website form or inbox as the inquiry trigger",
      "n8n, Make or Zapier if the scheduler does not send every message on its own",
    ],
    prompt: {
      label: "Map your front desk",
      text: "I own a __________ (wellness studio, spa or clinic) and I want to automate the routine work at my front desk. Below is every type of message my front desk sent by hand last week, with how many of each. There are no client names in it. For each message type, tell me: whether it follows the same pattern every time, which step of the client path it belongs to, and whether a scheduling tool can usually send it on its own. Then give me: the message types to automate first, a draft of each message in a warm, plain tone, and which messages should always come from a person. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
    },
    numberToCheck: {
      value: "1 week",
      label: "of front desk messages sent by hand, grouped by type",
      text: "For one week, tally every message the front desk sends by hand, grouped by type. Most studios have never counted. The biggest pile is the first workflow.",
    },
    proof: [
      {
        href: "/guides/wellness-studio-automation",
        label: "wellness studio automation guide",
        text: "The client path, the self-score and the privacy notes are in the",
      },
      {
        href: "/industries/health-wellness-practices",
        label: "automation for health and wellness practices",
        text: "Intake, reminders and rebooking for clinics and practices are covered on",
      },
      {
        href: "/work/health-creator-content-engine",
        label: "content engine case study",
        text: "I hold an ownership stake in this business. No patient details belong in AI tools. For content that supports a practice's education and reach, see the",
      },
    ],
    faqs: [
      {
        q: "What front desk work can a wellness studio automate?",
        a: "Inquiry replies, booking, intake nudges, reminders, no-show follow-up and rebooking flags. Anything clinical stays with staff, in the clinical system.",
      },
      {
        q: "Can we put client details into ChatGPT?",
        a: "No. Count messages by type. Leave client names and clinical details out of AI tools. Your compliance team signs off before anything goes live.",
      },
      {
        q: "Do we need new studio software?",
        a: "Usually no. Start with the scheduling tool you already use. Connect it only if it cannot send the routine messages on its own.",
      },
      {
        q: "What should always come from a person?",
        a: "Clinical questions, billing disputes, an upset client, and anything the template cannot answer cleanly.",
      },
    ],
    related: {
      services: ["crm-lead-follow-up-automation", "business-process-automation", "ai-automation"],
      cases: ["health-creator-content-engine"],
      guides: ["wellness-studio-automation", "lead-follow-up-automation"],
      industries: ["health-wellness-practices"],
      workflows: ["lead-follow-up", "client-onboarding", "first-ai-workflow"],
    },
  },
  {
    slug: "clickup-workspace",
    title: "ClickUp Workspace Workflow for Teams",
    description:
      "ClickUp workspace workflow for small teams: one status set, owners and due dates, templates for repeat work, then automations. Copy the prompt and apply.",
    h1: "ClickUp workspace workflow: fix the board before you automate it",
    eyebrow: "Workspace workflow",
    intro:
      "The team has ClickUp, and people still ask in Slack where things stand. This workflow fixes structure, owners and statuses first, then adds templates and automations.",
    name: "ClickUp workspace",
    summary:
      "Fix ClickUp structure, owners and statuses first, then add templates for repeat work and automations last.",
    keywords: {
      primary: "clickup workspace workflow",
      secondary: ["clickup best practices", "clickup setup", "clickup audit"],
    },
    updated,
    published: updated,
    problem:
      "ClickUp can do almost anything, so teams add a little of everything. A space per department, a status for every opinion, custom fields for a report someone wanted once. Six months later nobody trusts the board, and the real status lives in someone's head.",
    howItRuns: [
      { title: "Map the stages", text: "Write the stages a typical project goes through from sale to done." },
      { title: "Set one status language", text: "Each status means the same thing on every list. Delete the rest." },
      { title: "Require owner and due date", text: "Plus the two or three fields your reports truly need." },
      { title: "Template the repeat work", text: "Client onboarding or a monthly report: one template each, with subtasks and owners already set." },
      { title: "Automate last", text: "Once the structure holds, automate assignments and reminders. Train the team and write down how the workspace is set up." },
    ],
    tools: [
      "ClickUp as the system of record",
      "Slack for the questions that should have been a task comment",
      "n8n, Make or Zapier to connect HubSpot or other tools after the board is trusted",
    ],
    prompt: {
      label: "Plan your ClickUp structure",
      text: "I own a __________ business with __ people and I want to set up or clean up our ClickUp workspace. Below are the stages a typical project goes through from sale to done, the lists and statuses we use today, and the custom fields we have. For each stage, tell me: which list it belongs in, which status names to use, and which fields should be required at that stage. Then give me: a proposed space, folder and list structure, a status set for each list, the fields to delete, and the first automations to add. If anything in my list is unclear, ask me before you answer.\n\n[paste here]",
    },
    numberToCheck: {
      value: "80%",
      label: "of open tasks with an owner and a due date",
      text: "Open your main lists. What share of open tasks have both an owner and a due date? If it is under 80%, the board is not ready for more automations. Fix owners and dates first.",
    },
    proof: [
      {
        href: "/guides/clickup-best-practices",
        label: "ClickUp best practices guide",
        text: "The 10-minute audit and the fixes we make first are in the",
      },
      {
        href: "/integrations/clickup",
        label: "ClickUp consultant",
        text: "If you want the workspace cleaned up with you, that work is",
      },
      {
        href: "/guides/automate-client-onboarding",
        label: "how to automate client onboarding",
        text: "A project template in action is in",
      },
    ],
    faqs: [
      {
        q: "What should we fix first in a messy ClickUp workspace?",
        a: "Owners, due dates and a status set that means the same thing on every list. Automations on a messy board just move confusion faster.",
      },
      {
        q: "When should we add ClickUp automations?",
        a: "After the structure holds. Assignments and reminders come last, once people trust the board.",
      },
      {
        q: "Do we need a space per department?",
        a: "Usually no. Start from the stages of the work, not the org chart. Extra spaces are how the real status ends up in Slack.",
      },
      {
        q: "Who owns the workspace after cleanup?",
        a: "One person. Every automation should have an owner and a short note on why it exists.",
      },
    ],
    related: {
      services: ["business-process-automation", "fractional-operations"],
      cases: ["training-business-ecosystem"],
      guides: ["clickup-best-practices", "automate-client-onboarding"],
      integrations: ["clickup", "n8n"],
      workflows: ["client-onboarding", "monday-briefing", "hr-people-portal"],
    },
  },
];
