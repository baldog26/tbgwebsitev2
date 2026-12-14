// Shared, pure application rules. Must stay in sync with supabase/functions/apply-submit/domain.ts.
// Server validation (the apply-submit edge function) is authoritative for the route that is stored.
export const OPTIONS = {
  role: ["Owner or co-owner", "Operations lead", "Other"],
  source: ["Referral", "LinkedIn", "X", "Instagram", "Ops & Om newsletter or podcast", "Google", "An event", "Other"],
  signoff: ["Just me", "Me and a partner or co-owner", "A board or leadership team"],
  businessType: ["Agency", "Consulting or professional services firm", "Clinic or practice", "Construction or trades", "Product or e-commerce brand", "Software or tech company", "Other service business", "Coaching"],
  revenue: ["Under $500k", "$500k to $1M", "$1M to $2.5M", "$2.5M to $5M", "$5M to $10M", "Over $10M"],
  team: ["Just me", "2 to 4", "5 to 15", "16 to 30", "31 to 75", "75+"],
  leaks: ["Lead follow-up", "Client onboarding", "Chasing the team for updates", "Reports and spreadsheets", "Content", "Hiring and HR paperwork", "Approvals", "Scheduling", "Answering the same questions", "Invoices and payments", "Something else"],
  hours: ["Under 3", "3 to 5", "5 to 10", "10 to 20", "20+"],
  tools: ["ClickUp", "Asana", "Monday", "HubSpot", "GoHighLevel", "Google Workspace or Sheets", "Microsoft 365 or Excel", "Slack", "Other"],
  tried: ["Hired someone", "Bought new software", "Built it ourselves", "Hired a freelancer or agency", "Nothing yet"],
  alternatives: ["Hire someone to handle it", "Train the team again and hope it sticks", "Keep doing it myself", "Bring in a freelancer or agency", "Let things slip and live with it", "Something else"],
  start: ["Within 30 days", "1 to 3 months", "Just exploring"],
  budget: ["Yes", "Yes, if the plan makes sense", "Not yet"],
} as const;
export type Answers = {
  name: string; email: string; business: string; website: string; role: string; source: string; referrer: string; signoff: string;
  businessType: string; revenue: string; team: string; leaks: string[]; hours: string;
  tools: string[]; tried: string[]; happened: string; alternatives: string[];
  consequence: string; importance: number | null; start: string; budget: string;
};
export const emptyAnswers: Answers = {
  name: "", email: "", business: "", website: "", role: "", source: "", referrer: "", signoff: "", businessType: "", revenue: "", team: "",
  leaks: [], hours: "", tools: [], tried: [], happened: "", alternatives: [], consequence: "",
  importance: null, start: "", budget: "",
};
export type Route = "fit" | "review" | "not_fit";
export type Decision = { status: Route; reason: string; early: boolean };
export type ResultCard = { topLeak: string; line: string };
export const CALENDLY_URL = "https://calendly.com/baldo-thebaldogarza/ops-om-map-call";
export const APPLICATION_STORE_KEY = "leak-review-application-v3";
/** Beehiiv tag the edge function adds when a not-a-fit applicant subscribes. Never shown on the site. */
export const NOT_FIT_WORKSHOP_TAG = "ai-workshop";
export type Tier = "T1" | "T2" | "T3" | "T4";
const has = (values: readonly string[], value: unknown) => typeof value === "string" && values.includes(value);
const text = (value: unknown, max: number, required = true) => typeof value === "string" && value.length <= max && (!required || value.trim().length > 0);
const multi = (value: unknown, options: readonly string[], max: number) => Array.isArray(value) && value.length > 0 && value.length <= max && new Set(value).size === value.length && value.every((v) => has(options, v));
export function validWebsite(value: string) {
  if (!value) return true;
  try { const u = new URL(value.includes("://") ? value : `https://${value}`); return ["http:", "https:"].includes(u.protocol) && u.hostname.includes(".") && !u.username && !u.password; } catch { return false; }
}
export function stepError(a: Answers, step: number): string | null {
  if (step === 1 && (!text(a.name, 100) || !text(a.business, 200) || !text(a.email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email) || !text(a.website, 500, false) || !validWebsite(a.website) || !has(OPTIONS.role, a.role) || !has(OPTIONS.source, a.source) || !text(a.referrer, 120, false))) return "Please complete your details and check your email and website.";
  if (step === 2 && !has(OPTIONS.businessType, a.businessType)) return "Please choose your business type.";
  if (step === 3 && !has(OPTIONS.revenue, a.revenue)) return "Please choose your annual revenue.";
  if (step === 4 && !has(OPTIONS.team, a.team)) return "Please choose your team size.";
  if (step === 5 && !multi(a.leaks, OPTIONS.leaks, 3)) return "Please pick 1 to 3 areas.";
  if (step === 6 && !has(OPTIONS.hours, a.hours)) return "Please choose your weekly hours.";
  if (step === 7 && !multi(a.tools, OPTIONS.tools, OPTIONS.tools.length)) return "Please pick the tools your team uses.";
  if (step === 8 && (!multi(a.tried, OPTIONS.tried, OPTIONS.tried.length) || !text(a.happened, 300, false))) return "Please choose what you have tried and keep your text within 300 characters.";
  if (step === 9 && (!multi(a.alternatives, OPTIONS.alternatives, 2) || !text(a.consequence, 400) || !Number.isInteger(a.importance) || Number(a.importance) < 1 || Number(a.importance) > 10)) return "Please pick 1 to 2 options, add your answer and choose a number from 1 to 10.";
  if (step === 10 && (!has(OPTIONS.start, a.start) || !has(OPTIONS.budget, a.budget) || !has(OPTIONS.signoff, a.signoff))) return "Please choose your timing and investment.";
  return null;
}
export function earlyDecision(a: Answers): Decision | null {
  if (a.revenue === "Under $500k") return { status: "not_fit", reason: "Revenue under $500k", early: true };
  if (a.team === "Just me") return { status: "not_fit", reason: "Solo team", early: true };
  return null;
}
export function routeApplication(a: Answers): Decision {
  const early = earlyDecision(a);
  if (early) return early;
  if (a.start === "Just exploring" && a.budget === "Not yet") return { status: "not_fit", reason: "Just exploring and not yet ready to invest", early: false };
  if (a.businessType === "Coaching") return { status: "review", reason: "Coaching", early: false };
  if (a.team === "2 to 4") return { status: "review", reason: "Team of 2 to 4", early: false };
  return { status: "fit", reason: "Established business, team and readiness match", early: false };
}
const REVENUE_TIER: Record<string, number> = { "$500k to $1M": 1, "$1M to $2.5M": 2, "$2.5M to $5M": 3, "$5M to $10M": 4, "Over $10M": 4 };
/** Team size points at one tier. 5 to 15 is T1, 16 to 30 is T3, 31 to 75 and 75+ are T4. */
function teamTier(team: string): number | null {
  if (team === "5 to 15") return 1;
  if (team === "16 to 30") return 3;
  if (team === "31 to 75" || team === "75+") return 4;
  return null;
}
/** Revenue sets the tier. A team signal only raises it. A smaller team never lowers it. Hidden from the applicant. */
export function offerTier(a: Pick<Answers, "revenue" | "team">): Tier | null {
  const tier = Math.max(REVENUE_TIER[a.revenue] ?? 0, teamTier(a.team) ?? 0);
  if (tier < 1 || tier > 4) return null;
  return `T${tier}` as Tier;
}
export function validateApplication(raw: unknown): Answers {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Please check your answers.");
  const record = raw as Record<string, unknown>;
  const keys = Object.keys(emptyAnswers);
  if (Object.keys(record).some((k) => !keys.includes(k))) throw new Error("Unexpected application field.");
  for (const key of keys) {
    const v = record[key];
    if (v === undefined) continue;
    if (["leaks", "tools", "tried", "alternatives"].includes(key)) {
      const options = OPTIONS[key as "leaks" | "tools" | "tried" | "alternatives"];
      const max = key === "leaks" ? 3 : key === "alternatives" ? 2 : options.length;
      if (!Array.isArray(v) || v.length > max || new Set(v).size !== v.length || v.some((x) => !has(options, x))) throw new Error("Please check your selections.");
    } else if (key === "importance") {
      if (v !== null && (!Number.isInteger(v) || Number(v) < 1 || Number(v) > 10)) throw new Error("Please choose a number from 1 to 10.");
    } else {
      const max = key === "referrer" ? 120 : key === "happened" ? 300 : key === "consequence" ? 400 : key === "email" ? 254 : key === "business" ? 200 : key === "website" ? 500 : 100;
      if (!text(v, max, false)) throw new Error("Please check your text answers.");
      if (key in OPTIONS && v !== "" && !has(OPTIONS[key as keyof typeof OPTIONS], v)) throw new Error("Please check your selections.");
    }
  }
  const a = { ...emptyAnswers, ...record } as Answers;
  for (const key of keys) if (typeof a[key as keyof Answers] === "string") (a as unknown as Record<string, unknown>)[key] = String(a[key as keyof Answers]).trim();
  a.email = a.email.toLowerCase();
  const early = earlyDecision(a);
  const last = early?.reason === "Revenue under $500k" ? 3 : early?.reason === "Solo team" ? 4 : 10;
  for (let step = 1; step <= last; step++) { const error = stepError(a, step); if (error) throw new Error(error); }
  if (last < 10) return { ...emptyAnswers, name: a.name, email: a.email, business: a.business, website: a.website, role: a.role, source: a.source, referrer: a.source === "Referral" ? a.referrer : "", businessType: a.businessType, revenue: last >= 3 ? a.revenue : "", team: last >= 4 ? a.team : "" };
  if (a.source !== "Referral") a.referrer = "";
  return a;
}
/** Query values the application reads from /apply or from a CTA href. */
export function launchParams(search: string) {
  const p = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const utm: Record<string, string> = {};
  p.forEach((value, key) => { if (/^utm_[a-z_]+$/.test(key)) utm[key] = value.slice(0, 200); });
  const rawMc = p.get("mc") || "";
  return {
    src: (p.get("src") || "direct").slice(0, 100),
    mc: /^\d{1,30}$/.test(rawMc) ? rawMc : "",
    utm,
    name: (p.get("name") || "").slice(0, 100),
    email: (p.get("email") || "").slice(0, 254),
  };
}
/** Search string for an in-site /apply link, or null when the href should navigate normally. */
export function applySearchFromHref(href: string, base = "https://thebaldogarza.com"): string | null {
  try {
    const url = new URL(href, base);
    if (url.origin !== new URL(base).origin || url.pathname !== "/apply") return null;
    return url.search;
  } catch {
    return null;
  }
}
export function calendlyUrl(a: Answers, utm: Record<string, string>, bookingNotes: string, sourceNotes: string): string {
  const u = new URL(CALENDLY_URL);
  u.searchParams.set("name", a.name); u.searchParams.set("email", a.email); u.searchParams.set("a1", bookingNotes); u.searchParams.set("a2", sourceNotes);
  const tier = offerTier(a);
  if (tier) u.searchParams.set("a3", tier);
  for (const [key, value] of Object.entries(utm)) if (/^utm_[a-z_]+$/.test(key)) u.searchParams.set(key, value);
  // URLSearchParams writes spaces as "+", which Calendly's widget re-encodes as %2B. Literal plus signs are already %2B.
  return u.toString().replace(/\+/g, "%20");
}
