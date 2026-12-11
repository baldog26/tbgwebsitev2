import { staticMetadata } from "@/lib/seo/routes";
import Links from "./Links";

export const metadata = staticMetadata("links");

export default function LinksPage() {
  return <Links />;
}
