import { PostHog } from "posthog-node";

/** Server-side PostHog for route handlers on Vercel. One client per request; send it with `after(() => client.shutdown())`. */
export function serverPostHog(): PostHog | null {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  if (!token || !host) {
    if (process.env.NODE_ENV !== "production") {
      const missing = token ? "NEXT_PUBLIC_POSTHOG_HOST" : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
      console.warn(`${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`);
    }
    return null;
  }
  return new PostHog(token, { host, flushAt: 1, flushInterval: 0 });
}

/** The browser's PostHog distinct id: the tracing header first, then the posthog-js cookie. */
export function distinctIdFrom(request: Request): string | null {
  const header = request.headers.get("x-posthog-distinct-id");
  if (header) return header.slice(0, 200);
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  if (!token) return null;
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.split(/;\s*/).find((c) => c.startsWith(`ph_${token}_posthog=`));
  if (!match) return null;
  try {
    const value = JSON.parse(decodeURIComponent(match.slice(match.indexOf("=") + 1))) as { distinct_id?: unknown };
    return typeof value.distinct_id === "string" ? value.distinct_id.slice(0, 200) : null;
  } catch { return null; }
}
