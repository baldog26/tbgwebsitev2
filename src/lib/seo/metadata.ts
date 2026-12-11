import type { Metadata } from "next";
import { absoluteUrl, site } from "@/content/site";

export type SeoInput = {
  path: string;
  title: string;
  description: string;
  /** Short headline drawn on the OG image. Defaults to title. */
  ogTitle?: string;
  type?: "website" | "article" | "profile";
  index?: boolean;
  published?: string;
  updated?: string;
  /** Use the title as-is (home page) instead of appending the brand suffix. */
  absoluteTitle?: boolean;
};

/** OG image route for a page path. One generated image per page, so every share preview is unique. */
export function ogImagePath(path: string) {
  return path === "/" ? "/og/home" : `/og${path}`;
}

export function fullTitle(input: Pick<SeoInput, "title" | "absoluteTitle">) {
  return input.absoluteTitle ? input.title : `${input.title}${site.titleSuffix}`;
}

/** Every route builds its metadata here: canonical, robots, Open Graph and Twitter stay consistent. */
export function buildMetadata(input: SeoInput): Metadata {
  const url = absoluteUrl(input.path);
  const title = fullTitle(input);
  const image = { url: ogImagePath(input.path), width: 1200, height: 630, alt: input.ogTitle ?? input.title };
  const index = input.index ?? true;
  return {
    title: { absolute: title },
    description: input.description,
    alternates: { canonical: url },
    robots: index
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: true },
    openGraph: {
      type: input.type ?? "website",
      url,
      siteName: site.brand,
      title,
      description: input.description,
      locale: "en_US",
      images: [image],
      ...(input.type === "article" && input.published ? { publishedTime: input.published, modifiedTime: input.updated ?? input.published } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: site.twitter,
      creator: site.twitter,
      title,
      description: input.description,
      images: [image],
    },
  };
}
