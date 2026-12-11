/**
 * Industries for the homepage showcase, ported from the Lovable site (lib/home-industries.ts).
 * Each one has a blueprint mini map in /images/industries/<id>.svg (sample graphic, not client data).
 * `slug` links to the matching /industries page where one exists.
 */
export type Industry = {
  id: string;
  name: string;
  slug?: string;
  tags?: readonly string[];
  sentences: readonly string[];
};

export const DEFAULT_INDUSTRY_ID = "health";

export const industries: readonly Industry[] = [
  {
    id: "health", name: "Health and wellness", slug: "health-wellness-practices",
    sentences: [
      "The front desk juggles inquiries, intake paperwork, reminders and no-shows by hand.",
      "We take that admin off the desk inside the tools your practice already uses, so your staff can focus on the people in front of them.",
    ],
  },
  {
    id: "home-services", name: "Home services and trades", slug: "home-services", tags: ["Plumbing", "Electrical", "HVAC", "Roofing"],
    sentences: [
      "Calls come in while the crew is on a roof. Quotes go out late, follow-ups slip, and the schedule lives on a whiteboard.",
      "We connect intake, quote follow-up and job handoffs so work gets booked without one person answering every call.",
    ],
  },
  {
    id: "construction", name: "Construction and contractors", slug: "construction-contractors",
    sentences: [
      "Timesheets come from five job sites, change orders arrive by text, and subs need paperwork before they start.",
      "We connect the field to the office so hours, approvals and documents land where they belong.",
    ],
  },
  {
    id: "professional", name: "Professional services", tags: ["Legal", "Accounting", "Consulting"],
    sentences: [
      "Every new client means the same intake, engagement letter and document chase. Billable people lose hours to admin nobody bills for.",
      "We automate intake, reminders and status updates so your team spends its time on the work clients pay for.",
    ],
  },
  {
    id: "agencies", name: "Marketing and creative agencies", slug: "marketing-agencies",
    sentences: [
      "Briefs are scattered across Slack and email, reports are pasted together at month end, and scope creep goes untracked.",
      "We put intake, approvals and reporting on rails so account leads can run more clients without more coordinators.",
    ],
  },
  {
    id: "education", name: "Training and expert-led education", slug: "training-education", tags: ["Courses", "Cohorts", "Memberships"],
    sentences: [
      "Your expertise sells. Delivering it at scale means enrollments by hand, one-at-a-time onboarding emails and a community nobody has time to run.",
      "We build launch, enrollment and member systems so the program runs on a calendar, not on you.",
    ],
  },
  {
    id: "commerce", name: "E-commerce and consumer brands",
    sentences: [
      "The store runs on Shopify, but customer questions, wholesale requests and email campaigns all lean on two people.",
      "We connect the store, the inbox and your email platform so support, reorders and campaigns keep moving when you are busy.",
    ],
  },
  {
    id: "property", name: "Real estate and property management",
    sentences: [
      "Leads arrive from five sites, maintenance requests come by text, and owners ask for updates.",
      "We route every inquiry and request to the right person and send owners a report without anyone building it.",
    ],
  },
  {
    id: "recruiting", name: "Recruiting and staffing",
    sentences: [
      "Candidates go cold while recruiters copy notes between the ATS, email and spreadsheets, and client updates become a Friday scramble.",
      "We automate candidate follow-up, interview scheduling and client reporting so recruiters spend their day recruiting.",
    ],
  },
  {
    id: "finance", name: "Financial services and insurance",
    sentences: [
      "Every client file needs the same documents, signatures and reminders, and renewals sneak up on you.",
      "We automate document collection, follow-ups and renewal reminders, and give advisors a clean weekly view of their pipeline.",
    ],
  },
  {
    id: "logistics", name: "Logistics and field operations",
    sentences: [
      "Dispatch, proof of delivery and customer updates live in phone calls and spreadsheets.",
      "We connect dispatch, drivers and customers so status updates go out on their own and exceptions reach a person fast.",
    ],
  },
];

export const industryImage = (id: string) => `/images/industries/${id}.svg`;

export function defaultIndustryIndex() {
  const index = industries.findIndex((industry) => industry.id === DEFAULT_INDUSTRY_ID);
  return index < 0 ? 0 : index;
}
