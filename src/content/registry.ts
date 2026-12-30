import { entrySchema, workflowSchema, type Entry, type EntryInput, type Kind, type Workflow, type WorkflowInput } from "./types";
import { services } from "./services";
import { industries } from "./industries";
import { integrations } from "./integrations";
import { cases } from "./cases";
import { guides } from "./guides";
import { locations } from "./locations";
import { workflows as workflowRecords } from "./workflows/index";
import { workflowToEntry } from "./workflowEntry";

/** URL prefix per template. Changing one here changes every link, canonical and sitemap entry. */
export const kindBase: Record<Kind, string> = {
  service: "/services",
  industry: "/industries",
  integration: "/integrations",
  case: "/work",
  guide: "/guides",
  workflow: "/workflows",
  location: "",
};

export const kindHub: Record<Kind, { path: string; name: string }> = {
  service: { path: "/services", name: "Services" },
  industry: { path: "/industries", name: "Industries" },
  integration: { path: "/integrations", name: "Integrations" },
  case: { path: "/work", name: "Work" },
  guide: { path: "/guides", name: "Guides" },
  workflow: { path: "/workflows", name: "Workflows" },
  location: { path: "/", name: "Home" },
};

function parse(kind: Kind, list: EntryInput[]): Entry[] {
  return list.map((raw) => {
    const result = entrySchema.safeParse(raw);
    if (!result.success) throw new Error(`Invalid ${kind} entry "${raw.slug}": ${result.error.message}`);
    if (result.data.kind !== kind) throw new Error(`Entry "${raw.slug}" has kind ${result.data.kind}, expected ${kind}`);
    return result.data;
  });
}

function parseWorkflows(list: WorkflowInput[]): { records: Workflow[]; entries: Entry[] } {
  const records = list.map((raw) => {
    const result = workflowSchema.safeParse(raw);
    if (!result.success) throw new Error(`Invalid workflow "${raw.slug}": ${result.error.message}`);
    return result.data;
  });
  return { records, entries: parse("workflow", records.map(workflowToEntry)) };
}

const parsedWorkflows = parseWorkflows(workflowRecords);

/** Structured workflow records, in library order. Add a file under `workflows/` to add a page. */
export const workflowLibrary = parsedWorkflows.records;

const byKind: Record<Kind, Entry[]> = {
  service: parse("service", services),
  industry: parse("industry", industries),
  integration: parse("integration", integrations),
  case: parse("case", cases),
  guide: parse("guide", guides),
  workflow: parsedWorkflows.entries,
  location: parse("location", locations),
};

export const entries = (kind: Kind) => byKind[kind];
export const allEntries = (): Entry[] => Object.values(byKind).flat();

export function getEntry(kind: Kind, slug: string): Entry | undefined {
  return byKind[kind].find((e) => e.slug === slug);
}

export function entryPath(e: Pick<Entry, "kind" | "slug">) {
  return `${kindBase[e.kind]}/${e.slug}`;
}

/** Resolve related slugs to entries, dropping unknown ones (tests fail on unknown ones). */
export function relatedEntries(e: Entry) {
  const pick = (kind: Kind, slugs: string[]) => slugs.map((s) => getEntry(kind, s)).filter((x): x is Entry => Boolean(x));
  return {
    services: pick("service", e.related.services),
    industries: pick("industry", e.related.industries),
    integrations: pick("integration", e.related.integrations),
    cases: pick("case", e.related.cases),
    guides: pick("guide", e.related.guides),
    workflows: pick("workflow", e.related.workflows),
  };
}
