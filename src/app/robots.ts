import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Search and AI crawlers are welcome. Form handlers and the gated guide stay out. */
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/quiet-leads/guide", "/desk/thanks"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended"], allow: "/", disallow },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
