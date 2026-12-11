import { getEntry } from "@/content/registry";
import { entryMetadata } from "@/lib/seo/routes";
import { EntryTemplate } from "@/templates/EntryTemplate";

const entry = getEntry("location", "austin")!;

export const metadata = entryMetadata(entry);

export default function AustinPage() {
  return <EntryTemplate entry={entry} />;
}
