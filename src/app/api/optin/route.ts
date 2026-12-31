import { after, NextResponse } from "next/server";
import { site } from "@/content/site";
import { submitOptin } from "@/lib/forms/optin";
import { distinctIdFrom, serverPostHog } from "@/lib/analytics/server";

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ success: false, error: "Something went wrong. Please try again." }, { status: 400 }); }
  const result = await submitOptin(body, {
    apiKey: process.env.BEEHIIV_API_KEY,
    publication: process.env.BEEHIIV_PUBLICATION_ID,
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY,
    siteUrl: site.url,
  });
  if (result.success) trackOptin(request, body);
  return NextResponse.json(result, { status: result.success ? 200 : 400, headers: { "Cache-Control": "no-store" } });
}

/** One "optin_submitted" event per successful sign-up (Desk, Quiet Leads, newsletter), on the visitor's own PostHog person. */
function trackOptin(request: Request, body: unknown) {
  const ph = serverPostHog();
  const distinctId = distinctIdFrom(request);
  if (!ph || !distinctId) return;
  const b = (body ?? {}) as Record<string, unknown>;
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const email = str(b.email, 254).toLowerCase();
  try {
    ph.capture({
      distinctId,
      event: "optin_submitted",
      properties: {
        list: str(b.list, 40),
        src: str(b.src, 100) || "direct",
        $set: email ? { email, first_name: str(b.first_name, 80) } : undefined,
      },
    });
  } catch { /* analytics never blocks a sign-up */ }
  after(() => ph.shutdown().catch(() => undefined));
}
