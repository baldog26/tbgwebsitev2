import { cleanSource } from "@/lib/forms/optin";
import { staticMetadata } from "@/lib/seo/routes";
import { JsonLd, webPageLd } from "@/lib/seo/jsonld";
import { staticPages } from "@/content/pages";
import Desk from "./_components/Desk";

export const metadata = staticMetadata("desk");
const p = staticPages.desk;

export default async function DeskPage({ searchParams }: { searchParams: Promise<{ src?: string }> }) {
  const src = cleanSource((await searchParams).src);
  return <><JsonLd data={webPageLd(p.path, p.title, p.description)} /><Desk src={src} /></>;
}
