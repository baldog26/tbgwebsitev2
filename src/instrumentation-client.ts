import posthog from "posthog-js";

// PostHog (TBG org, project "thebaldogarza.com"). Events go through the /relay rewrite in next.config.ts
// so ad blockers don't drop them. Set the variables for Production only in Vercel, so previews don't send data.
const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const uiHost = process.env.NEXT_PUBLIC_POSTHOG_UI_HOST;

if (token && uiHost) {
  posthog.init(token, {
    api_host: "/relay",
    ui_host: uiHost,
    defaults: "2026-08-30",
    capture_exceptions: true,
    // Same-origin calls (/api/optin) carry the visitor's PostHog ids, so server-side events join the same person.
    tracing_headers: [window.location.hostname],
  });
} else if (process.env.NODE_ENV === "development") {
  const missing = token ? "NEXT_PUBLIC_POSTHOG_UI_HOST" : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
  console.error(`${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`);
}
