import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  // PostHog API paths end in "/", so Next must not redirect them. The redirect below keeps that for every other path.
  skipTrailingSlashRedirect: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Old Leak Review paths all go to /apply (decision Dec 7). Query strings (src, utm) pass through.
      { source: "/leak-check", destination: "/apply", permanent: true },
      { source: "/leak-check/r/:id", destination: "/apply?src=leak-finder", permanent: true },
      { source: "/leak-review", destination: "/apply", permanent: true },
      { source: "/leak-finder", destination: "/apply", permanent: true },
      { source: "/leak-finder.html", destination: "/apply", permanent: true },
      { source: "/map", destination: "/apply", permanent: true },
      { source: "/audit", destination: "/apply", permanent: true },
      { source: "/opt", destination: "/desk", permanent: true },
      // The founder guide moved to a slug that matches its topic.
      { source: "/guides/personal-branding-strategy", destination: "/guides/founder-dependent-business", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/contact", destination: "/apply?src=contact", permanent: true },
      { source: "/case-studies", destination: "/work", permanent: true },
      { source: "/blog", destination: "/guides", permanent: true },
      // Trailing slashes still 308 to the clean URL everywhere except the PostHog relay.
      { source: "/:path((?!relay/).+)/", destination: "/:path", permanent: true },
    ];
  },
  // PostHog reverse proxy (US Cloud): assets first, then everything else to ingestion.
  async rewrites() {
    return [
      { source: "/relay/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/relay/array/:path*", destination: "https://us-assets.i.posthog.com/array/:path*" },
      { source: "/relay/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/off-your-desk.pdf", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
};

export default config;
