import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { submitOptin } from "@/lib/forms/optin";

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ success: false, error: "Something went wrong. Please try again." }, { status: 400 }); }
  const result = await submitOptin(body, {
    apiKey: process.env.BEEHIIV_API_KEY,
    publication: process.env.BEEHIIV_PUBLICATION_ID,
    turnstileSecret: process.env.TURNSTILE_SECRET_KEY,
    siteUrl: site.url,
  });
  return NextResponse.json(result, { status: result.success ? 200 : 400, headers: { "Cache-Control": "no-store" } });
}
