import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applySearchFromHref, calendlyUrl, emptyAnswers, launchParams, NOT_FIT_WORKSHOP_TAG, offerTier, OPTIONS, routeApplication, validateApplication, type Answers } from "@/lib/leakReview/application";

const fit: Answers = {
  ...emptyAnswers,
  name: "Test Owner",
  email: "owner@example.com",
  business: "Test Business",
  role: "Owner or co-owner",
  source: "LinkedIn",
  signoff: "Just me",
  businessType: "Agency",
  revenue: "$1M to $2.5M",
  team: "5 to 15",
  leaks: ["Content"],
  hours: "5 to 10",
  tools: ["Slack"],
  tried: ["Nothing yet"],
  alternatives: ["Keep doing it myself"],
  consequence: "I would keep doing reports myself.",
  importance: 8,
  start: "Within 30 days",
  budget: "Yes",
};

const decide = (patch: Partial<Answers>) => routeApplication({ ...fit, ...patch });

describe("apply options", () => {
  it("splits the top revenue and team brackets and drops public prices from budget", () => {
    expect(OPTIONS.revenue).toEqual(["Under $500k", "$500k to $1M", "$1M to $2.5M", "$2.5M to $5M", "$5M to $10M", "Over $10M"]);
    expect(OPTIONS.team).toEqual(["Just me", "2 to 4", "5 to 15", "16 to 30", "31 to 75", "75+"]);
    expect(OPTIONS.budget).toEqual(["Yes", "Yes, if the plan makes sense", "Not yet"]);
    expect(OPTIONS.budget.join(" ")).not.toMatch(/\$/);
    expect(NOT_FIT_WORKSHOP_TAG).toBe("ai-workshop");
  });
});

describe("routing", () => {
  it("sends under $500k, solo, and just exploring plus not yet to not-a-fit", () => {
    expect(decide({ revenue: "Under $500k" })).toEqual({ status: "not_fit", reason: "Revenue under $500k", early: true });
    expect(decide({ team: "Just me" })).toEqual({ status: "not_fit", reason: "Solo team", early: true });
    expect(decide({ start: "Just exploring", budget: "Not yet" })).toEqual({ status: "not_fit", reason: "Just exploring and not yet ready to invest", early: false });
  });
  it("keeps coaching and teams of 2 to 4 on manual review, after not-a-fit", () => {
    expect(decide({ businessType: "Coaching" })).toEqual({ status: "review", reason: "Coaching", early: false });
    expect(decide({ team: "2 to 4" })).toEqual({ status: "review", reason: "Team of 2 to 4", early: false });
    expect(decide({ businessType: "Coaching", team: "2 to 4" }).reason).toBe("Coaching");
    expect(decide({ businessType: "Coaching", start: "Just exploring", budget: "Not yet" }).status).toBe("not_fit");
    expect(decide({ team: "2 to 4", start: "Just exploring", budget: "Not yet" }).status).toBe("not_fit");
  });
  it("books everyone else, including not yet when they are not just exploring", () => {
    expect(decide({}).status).toBe("fit");
    expect(decide({ budget: "Not yet", start: "Within 30 days" }).status).toBe("fit");
    expect(decide({ budget: "Yes, if the plan makes sense", revenue: "Over $10M", team: "75+" }).status).toBe("fit");
    expect(decide({ start: "Just exploring", budget: "Yes" }).status).toBe("fit");
  });
  it("rejects the retired brackets", () => {
    expect(() => validateApplication({ ...fit, revenue: "Over $5M" })).toThrow();
    expect(() => validateApplication({ ...fit, team: "31+" })).toThrow();
    expect(() => validateApplication({ ...fit, budget: "$15,000+" })).toThrow();
  });
});

describe("apply launch links", () => {
  it("asks how you heard about us", () => {
    const text = readFileSync(new URL("../src/design-system/components/apply/ApplyFlow.tsx", import.meta.url), "utf8");
    expect(text).toContain("How did you hear about us?");
    expect(text).not.toContain("How did you hear about me?");
  });
  it("keeps src, mc, utm, and prefill from an apply href", () => {
    const search = applySearchFromHref("/apply?src=how-it-works-hero&mc=42&utm_source=bee&name=Ada&email=ada@example.com");
    expect(search?.startsWith("?")).toBe(true);
    expect(launchParams(search ?? "")).toEqual({ src: "how-it-works-hero", mc: "42", utm: { utm_source: "bee" }, name: "Ada", email: "ada@example.com" });
  });
  it("leaves other pages and other sites alone", () => {
    expect(applySearchFromHref("/how-it-works")).toBeNull();
    expect(applySearchFromHref("https://example.com/apply?src=x")).toBeNull();
    expect(launchParams("")).toMatchObject({ src: "direct", mc: "" });
    expect(launchParams("?mc=nope")).toMatchObject({ mc: "" });
  });
});

describe("hidden tier", () => {
  it("lets revenue set the tier and lets a higher team signal raise it", () => {
    expect(offerTier({ revenue: "$500k to $1M", team: "5 to 15" })).toBe("T1");
    expect(offerTier({ revenue: "$500k to $1M", team: "16 to 30" })).toBe("T3");
    expect(offerTier({ revenue: "$1M to $2.5M", team: "5 to 15" })).toBe("T2");
    expect(offerTier({ revenue: "$1M to $2.5M", team: "16 to 30" })).toBe("T3");
    expect(offerTier({ revenue: "$2.5M to $5M", team: "5 to 15" })).toBe("T3");
    expect(offerTier({ revenue: "$2.5M to $5M", team: "16 to 30" })).toBe("T3");
    expect(offerTier({ revenue: "$5M to $10M", team: "5 to 15" })).toBe("T4");
    expect(offerTier({ revenue: "Over $10M", team: "16 to 30" })).toBe("T4");
    expect(offerTier({ revenue: "$500k to $1M", team: "31 to 75" })).toBe("T4");
    expect(offerTier({ revenue: "$1M to $2.5M", team: "75+" })).toBe("T4");
    expect(offerTier({ revenue: "Under $500k", team: "Just me" })).toBeNull();
  });
  it("passes the tier to Calendly as a3 and never the dollar band", () => {
    const url = new URL(calendlyUrl({ ...fit, revenue: "$2.5M to $5M", team: "16 to 30" }, { utm_source: "meta" }, "notes", "LinkedIn"));
    expect(url.searchParams.get("a3")).toBe("T3");
    expect(url.searchParams.get("a1")).toBe("notes");
    expect(url.searchParams.get("a2")).toBe("LinkedIn");
    expect(url.searchParams.get("utm_source")).toBe("meta");
    expect(url.search).not.toMatch(/\$|T1:|staff/);
  });
});
