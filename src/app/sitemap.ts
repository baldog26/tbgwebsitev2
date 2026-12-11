import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/content/site";
import { allRoutes } from "@/lib/seo/routes";

/** Indexable pages only, generated from the same registries that render them. */
export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes()
    .filter((r) => r.index)
    .sort((a, b) => b.priority - a.priority || a.path.localeCompare(b.path))
    .map((r) => ({ url: absoluteUrl(r.path), lastModified: new Date(`${r.updated}T12:00:00Z`), changeFrequency: r.path === "/" ? "weekly" : "monthly", priority: r.priority }));
}
