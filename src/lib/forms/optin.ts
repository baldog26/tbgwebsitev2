import { z } from "zod";

/** Ported from the Lovable site (src/lib/desk/domain.ts and src/lib/quietLeads/domain.ts). */
export const PUBLICATION_ID = "pub_c40bec6f-f577-4745-bf7e-b66dff64d9a5";
export const DESK_AUTOMATION_ID = "aut_c99754fb-4a0b-4180-b0db-728f0de361bd";
export const OPTIN_ERROR = "Something went wrong. Please try again.";

export const LISTS = ["desk", "quiet-leads", "newsletter"] as const;
export type OptinList = (typeof LISTS)[number];

export const optinInput = z.object({
  list: z.enum(LISTS),
  first_name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(254),
  src: z.string().regex(/^[a-zA-Z0-9-]+$/).max(40).default("direct"),
  turnstile_token: z.string().min(1).max(2048),
}).strict();
export type OptinInput = z.infer<typeof optinInput>;

export function cleanSource(value: unknown): string {
  return typeof value === "string" && /^[a-zA-Z0-9-]{1,40}$/.test(value) ? value : "direct";
}

/** Beehiiv subscription body per list. Desk keeps its automation; quiet-leads and newsletter send the welcome. */
export function beehiivBody(input: OptinInput, siteUrl: string) {
  const base = {
    email: input.email,
    reactivate_existing: true,
    double_opt_override: "off",
    utm_source: input.src,
    utm_medium: "opt-in",
  };
  if (input.list === "desk") {
    return {
      ...base,
      send_welcome_email: false,
      utm_campaign: "off-your-desk",
      referring_site: `${siteUrl}/desk`,
      custom_fields: [{ name: "first_name", value: input.first_name }, { name: "desk", value: true }],
      automation_ids: [DESK_AUTOMATION_ID],
    };
  }
  if (input.list === "quiet-leads") {
    return { ...base, send_welcome_email: true, utm_campaign: "quiet-leads", referring_site: `${siteUrl}/quiet-leads`, custom_fields: [{ name: "first_name", value: input.first_name }] };
  }
  return { ...base, send_welcome_email: true, utm_campaign: "website-newsletter", referring_site: `${siteUrl}/newsletter`, custom_fields: [{ name: "first_name", value: input.first_name }] };
}

type Config = { apiKey?: string; publication?: string; turnstileSecret?: string; siteUrl: string };

/** Verifies the bot check, then subscribes. Provider data and credentials never reach the browser. */
export async function submitOptin(raw: unknown, config: Config, fetcher: typeof fetch = fetch): Promise<{ success: boolean; error?: string }> {
  const parsed = optinInput.safeParse(raw);
  const pub = config.publication?.startsWith("pub_") ? config.publication : config.publication ? `pub_${config.publication}` : "";
  if (!parsed.success || !config.apiKey || !config.turnstileSecret || pub !== PUBLICATION_ID) {
    console.error("optin", { status: "invalid_or_unavailable" });
    return { success: false, error: OPTIN_ERROR };
  }
  try {
    const form = new FormData();
    form.set("secret", config.turnstileSecret);
    form.set("response", parsed.data.turnstile_token);
    const checked = await fetcher("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form, signal: AbortSignal.timeout(8000) });
    const check: unknown = checked.ok ? await checked.json() : null;
    if (!check || typeof check !== "object" || !("success" in check) || check.success !== true) {
      console.error("optin", { list: parsed.data.list, status: "bot_check_failed" });
      return { success: false, error: OPTIN_ERROR };
    }
    const res = await fetcher(`https://api.beehiiv.com/v2/publications/${pub}/subscriptions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(beehiivBody(parsed.data, config.siteUrl)),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error("optin", { list: parsed.data.list, status: res.status });
      return { success: false, error: OPTIN_ERROR };
    }
    return { success: true };
  } catch {
    console.error("optin", { status: "failed" });
    return { success: false, error: OPTIN_ERROR };
  }
}
