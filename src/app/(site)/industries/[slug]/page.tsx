import { notFound } from "next/navigation";
import { entries, getEntry } from "@/content/registry";
import { entryMetadata } from "@/lib/seo/routes";
import { EntryTemplate } from "@/templates/EntryTemplate";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return entries("industry").map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props) {
  const entry = getEntry("industry", (await params).slug);
  return entry ? entryMetadata(entry) : {};
}

export default async function Page({ params }: Props) {
  const entry = getEntry("industry", (await params).slug);
  if (!entry) notFound();
  return <EntryTemplate entry={entry} />;
}
