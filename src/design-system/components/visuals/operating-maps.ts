/** Example operating maps, ported from lib/home-operating-maps.ts on the Lovable site. Sample maps, not client work. */
export type OperatingMap = {
  id: string;
  industry: string;
  shortLabel: string;
  summary: string;
  stack: string;
  image: string;
};

export const DEFAULT_OPERATING_MAP = "health";

export const operatingMaps: readonly OperatingMap[] = [
  {
    id: "health", industry: "Health and wellness practice", shortLabel: "Health and wellness", image: "/images/maps/health.svg",
    summary: "Intake from every channel, scheduling, reminders, billing and follow-up, mapped end to end.",
    stack: "Jane App, Stripe, Twilio, Google Workspace and Slack",
  },
  {
    id: "construction", industry: "Construction and contractors", shortLabel: "Construction", image: "/images/maps/construction.svg",
    summary: "Field reports to signed change orders, with approvals, scheduling and closeout across field, office and finance.",
    stack: "Procore, CompanyCam, DocuSign and QuickBooks",
  },
  {
    id: "home-services", industry: "Home services and trades", shortLabel: "Home services", image: "/images/maps/home-services.svg",
    summary: "Every lead source routed into one booking flow, then quotes, dispatch, payment and aftercare.",
    stack: "Housecall Pro, CallRail, Twilio, Stripe and QuickBooks",
  },
  {
    id: "education", industry: "Training and expert-led education", shortLabel: "Education", image: "/images/maps/education.svg",
    summary: "Applications, enrollment, onboarding, weekly member engagement and failed payments in one map.",
    stack: "Circle, Stripe, Kit, Zoom and Airtable",
  },
  {
    id: "agencies", industry: "Marketing and creative agencies", shortLabel: "Agencies", image: "/images/maps/agencies.svg",
    summary: "Monthly reporting for every client, account lead approvals and a scope guard on retainer hours.",
    stack: "HubSpot, ClickUp, Google Analytics, Meta Ads and Harvest",
  },
];
