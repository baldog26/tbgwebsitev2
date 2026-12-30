/**
 * Metadata for pages that are not template entries. Templates read from the registry;
 * these read from here. Tests check every title and description is unique across both.
 */
export type StaticPage = {
  path: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  ogTitle?: string;
  index: boolean;
  updated: string;
  absoluteTitle?: boolean;
  priority?: number;
};

const updated = "2026-12-11";

export const staticPages = {
  home: {
    path: "/",
    name: "Home",
    title: "AI Automation & Operations Systems | The Baldo Garza",
    absoluteTitle: true,
    description: "AI automation and operations systems for growing service businesses. Lead follow-up, onboarding, reporting and HR built in your tools. Apply for a Leak Review.",
    h1: "AI-powered systems that multiply what your business can do.",
    ogTitle: "AI-powered systems that multiply what your business can do.",
    index: true,
    updated,
    priority: 1,
  },
  about: {
    path: "/about",
    name: "About",
    title: "About Baldo Garza, Founder of TBG",
    description: "Baldo Garza builds AI automation and operations systems for founder-led companies. From Cutco's Costco program to TBG, based in Austin since 2016.",
    h1: "Baldo Garza",
    ogTitle: "About Baldo Garza",
    index: true,
    updated,
    priority: 0.7,
  },
  howItWorks: {
    path: "/how-it-works",
    name: "How it works",
    title: "How It Works: Leak Review to Live Systems",
    description: "How we work: a free Leak Review, a living map of your operation, then systems built in your tools, launched remotely or on site and supported monthly.",
    h1: "How we go from where work waits on you to systems that run",
    index: true,
    updated,
    priority: 0.8,
  },
  apply: {
    path: "/apply",
    name: "Apply for a Leak Review",
    title: "Apply for a Leak Review",
    description: "Apply for a free Ops & Om Leak Review: a call about how your business runs, where work waits on you and what to build first. If it's a fit, pick a time.",
    h1: "Apply for a Leak Review",
    index: true,
    updated,
    priority: 0.9,
  },
  services: {
    path: "/services",
    name: "Services",
    title: "Automation and AI Services for Service Teams",
    description: "AI automation, business process automation, AI agents, CRM follow-up, HR onboarding and fractional operations for service businesses of 5 to 30 people.",
    h1: "Systems that take the work off your desk",
    index: true,
    updated,
    priority: 0.9,
  },
  industries: {
    path: "/industries",
    name: "Industries",
    title: "Industries We Build Automation Systems For",
    description: "Automation and AI systems for health and wellness practices, construction, home services, agencies and training businesses. Same leaks, different names.",
    h1: "Every industry calls it something different. The leaks look the same.",
    index: true,
    updated,
    priority: 0.7,
  },
  integrations: {
    path: "/integrations",
    name: "Integrations",
    title: "Integrations: n8n, Zapier, ClickUp, HubSpot",
    description: "We build automation inside the tools you already use: n8n, Make, Zapier, ClickUp, HubSpot and more, connected with APIs, custom code and webhooks.",
    h1: "We work in the tools you already use",
    index: true,
    updated,
    priority: 0.6,
  },
  work: {
    path: "/work",
    name: "Work",
    title: "Case Studies: Systems for Founder-Led Teams",
    description: "Case studies of operations, automation and AI systems that took founder-led companies from founder-dependent to system-run, with the numbers behind each.",
    h1: "Systems that outlive the founder",
    index: true,
    updated,
    priority: 0.8,
  },
  guides: {
    path: "/guides",
    name: "Guides",
    title: "Guides to Business Automation and AI",
    description: "Practical guides for owners: automating client and employee onboarding, lead follow-up, AI for small business and moving from founder-led to system-run.",
    h1: "Guides for owners whose business still runs through them",
    index: true,
    updated,
    priority: 0.7,
  },
  workflows: {
    path: "/workflows",
    name: "Workflows",
    title: "Workflow Library for Service Teams",
    description: "The Workflow Library for service-business owners: lead follow-up, onboarding, reporting, content and HR, each with a prompt you can run this week.",
    h1: "The Workflow Library for owners who still sit in the middle of the work",
    index: true,
    updated: "2026-12-23",
    priority: 0.7,
  },
  newsletter: {
    path: "/newsletter",
    name: "Newsletter",
    title: "Ops & Om Newsletter",
    description: "Ops & Om: weekly insights on operations, automation and AI adoption for founder-led companies, with a prompt you can run that week. Free, unsubscribe anytime.",
    h1: "Ideas worth stealing, every week",
    index: true,
    updated,
    priority: 0.6,
  },
  faq: {
    path: "/faq",
    name: "FAQ",
    title: "FAQ: Leak Reviews, Pricing and How We Work",
    description: "Answers about the free Leak Review, how projects are scoped, timelines, tools, data, on-site implementation and working with TBG on systems and AI.",
    h1: "Frequently asked questions",
    index: true,
    updated,
    priority: 0.5,
  },
  desk: {
    path: "/desk",
    name: "Off Your Desk playbook",
    title: "Off Your Desk: 5 AI-Powered Systems Playbook",
    description: "A free playbook on the 5 systems that take routine work off the owner's desk, with a quick check and a leak tally for your business.",
    h1: "Free playbook: 5 AI-powered systems that take the work off your desk",
    index: true,
    updated,
    priority: 0.6,
  },
  deskThanks: {
    path: "/desk/thanks",
    name: "Your playbook is on its way",
    title: "Your Playbook Is On Its Way",
    description: "Your Off Your Desk playbook is on its way. Watch the short walkthrough, then fill in the tally to find your top leak.",
    h1: "Your playbook is on its way.",
    index: false,
    updated,
  },
  quietLeads: {
    path: "/quiet-leads",
    name: "Quiet Leads guide",
    title: "The Quiet Leads Guide",
    description: "Find out how many leads went quiet in your business last month, and where in your process it happens. A free guide with a prompt for Claude or ChatGPT.",
    h1: "The Quiet Leads Guide",
    index: true,
    updated,
    priority: 0.5,
  },
  quietLeadsGuide: {
    path: "/quiet-leads/guide",
    name: "Quiet Leads guide",
    title: "The Quiet Leads Guide: Steps and Prompt",
    description: "The steps and prompt to count last month's quiet leads and find the stage where they stop moving.",
    h1: "The Quiet Leads Guide",
    index: false,
    updated,
  },
  links: {
    path: "/links",
    name: "Links",
    title: "Links",
    description: "Baldo Garza's links: apply for a Leak Review, the Ops & Om newsletter and podcast, case studies and social profiles.",
    h1: "Baldo Garza",
    index: false,
    updated,
  },
  privacy: {
    path: "/privacy",
    name: "Privacy",
    title: "Privacy Policy",
    description: "Privacy information for thebaldogarza.com, operated by TBG (Baldomero Garza): what we collect, how we use it and the services that help us run the site.",
    h1: "Privacy",
    index: true,
    updated,
    priority: 0.2,
  },
  terms: {
    path: "/terms",
    name: "Terms",
    title: "Terms of Use",
    description: "Terms of use for thebaldogarza.com and the Leak Review application, operated by TBG (Baldomero Garza) and governed by the laws of Texas.",
    h1: "Terms of Use",
    index: true,
    updated,
    priority: 0.2,
  },
} satisfies Record<string, StaticPage>;

export type StaticPageKey = keyof typeof staticPages;
export const staticPageList: StaticPage[] = Object.values(staticPages);
