import { allEntries, entryPath } from "@/content/registry";
import { staticPageList, staticPages, type StaticPage, type StaticPageKey } from "@/content/pages";
import type { Entry } from "@/content/types";
import { buildMetadata, fullTitle } from "./metadata";

/** Metadata for a hand-built page, from the static page registry. */
export function staticMetadata(key: StaticPageKey) {
  const p: StaticPage = staticPages[key];
  return buildMetadata({ path: p.path, title: p.title, description: p.description, ogTitle: p.ogTitle ?? p.h1, index: p.index, absoluteTitle: p.absoluteTitle });
}

/** Metadata for a template entry. */
export function entryMetadata(e: Entry) {
  const article = e.kind === "guide" || e.kind === "case" || e.kind === "workflow";
  return buildMetadata({
    path: entryPath(e),
    title: e.title,
    description: e.description,
    ogTitle: e.h1,
    type: article ? "article" : "website",
    published: e.published ?? e.updated,
    updated: e.updated,
  });
}

export type RouteInfo = { path: string; title: string; h1: string; ogTitle: string; description: string; eyebrow: string; index: boolean; updated: string; priority: number };

/** Every route on the site in one list: drives the sitemap, llms.txt, OG images and tests. */
export function allRoutes(): RouteInfo[] {
  const fromStatic = staticPageList.map((p) => ({
    path: p.path,
    title: fullTitle({ title: p.title, absoluteTitle: p.absoluteTitle }),
    h1: p.h1,
    ogTitle: p.ogTitle ?? p.h1,
    description: p.description,
    eyebrow: p.name,
    index: p.index,
    updated: p.updated,
    priority: p.priority ?? 0.5,
  }));
  const fromEntries = allEntries().map((e) => ({
    path: entryPath(e),
    title: fullTitle({ title: e.title }),
    h1: e.h1,
    ogTitle: e.h1,
    description: e.description,
    eyebrow: e.eyebrow,
    index: true,
    updated: e.updated,
    priority: e.kind === "service" ? 0.9 : e.kind === "location" ? 0.8 : e.kind === "guide" || e.kind === "case" ? 0.7 : 0.7,
  }));
  return [...fromStatic, ...fromEntries];
}
