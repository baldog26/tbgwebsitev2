import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { allEntries, entries, entryPath, getEntry, workflowLibrary } from "@/content/registry";
import { findTool, toolLogos } from "@/design-system/components/visuals/tools";
import { WORKFLOW_SECTION_IDS } from "@/content/workflowEntry";
import { staticPageList } from "@/content/pages";
import { KINDS } from "@/content/types";
import { allRoutes } from "@/lib/seo/routes";

const routes = allRoutes();
const indexable = routes.filter((r) => r.index);
const paths = new Set(routes.map((r) => r.path));
const hubPaths = ["/services", "/industries", "/integrations", "/work", "/guides", "/workflows"];

describe("page inventory", () => {
  it("has the planned 41 indexable pages, counting legal pages and lead magnets", () => {
    expect(indexable.length).toBeGreaterThanOrEqual(41);
  });
  it("has the planned entries per template", () => {
    expect(entries("service")).toHaveLength(7);
    expect(entries("industry")).toHaveLength(5);
    expect(entries("integration")).toHaveLength(5);
    expect(entries("case")).toHaveLength(5);
    expect(entries("guide")).toHaveLength(11);
    expect(entries("workflow").length).toBeGreaterThanOrEqual(13);
    expect(entries("location")).toHaveLength(1);
  });
  it("has no duplicate paths", () => {
    expect(new Set(routes.map((r) => r.path)).size).toBe(routes.length);
  });
});

describe("titles, descriptions and headings", () => {
  it.each(routes.map((r) => [r.path, r] as const))("%s has a title of 10 to 62 characters", (_p, r) => {
    expect(r.title.length).toBeGreaterThanOrEqual(10);
    expect(r.title.length).toBeLessThanOrEqual(62);
  });
  it.each(indexable.map((r) => [r.path, r] as const))("%s has a description of 110 to 160 characters", (_p, r) => {
    expect(r.description.length).toBeGreaterThanOrEqual(110);
    expect(r.description.length).toBeLessThanOrEqual(160);
  });
  it("titles are unique", () => {
    const titles = routes.map((r) => r.title.toLowerCase());
    expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
  });
  it("descriptions are unique", () => {
    const d = routes.map((r) => r.description.toLowerCase());
    expect(d.filter((t, i) => d.indexOf(t) !== i)).toEqual([]);
  });
  it("H1s are unique across indexable pages", () => {
    const h = indexable.map((r) => r.h1.toLowerCase());
    expect(h.filter((t, i) => h.indexOf(t) !== i)).toEqual([]);
  });
  it("entry section ids are unique within a page", () => {
    for (const e of allEntries()) {
      const ids = e.sections.map((s) => s.id);
      expect(new Set(ids).size, e.slug).toBe(ids.length);
    }
  });
  it("every template page targets a primary keyword that appears in its title, H1 or description", () => {
    for (const e of allEntries()) {
      const words = e.keywords.primary.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
      const hay = `${e.title} ${e.h1} ${e.description}`.toLowerCase();
      const hits = words.filter((w) => hay.includes(w.replace(/s$/, "")));
      expect(hits.length, `${e.slug}: ${e.keywords.primary}`).toBeGreaterThanOrEqual(Math.min(2, words.length));
    }
  });
});

describe("internal linking", () => {
  it("every related slug resolves", () => {
    const kindOf = { services: "service", industries: "industry", integrations: "integration", cases: "case", guides: "guide", workflows: "workflow" } as const;
    for (const e of allEntries()) {
      for (const [key, kind] of Object.entries(kindOf)) {
        for (const slug of e.related[key as keyof typeof kindOf]) {
          expect(getEntry(kind, slug), `${e.slug} -> ${kind}/${slug}`).toBeDefined();
        }
      }
    }
  });

  const contentLinks = (text: string) => [...text.matchAll(/\]\((\/[^)\s#?]*)/g)].map((m) => m[1]!);
  it("every markdown link in content points to a real page", () => {
    for (const e of allEntries()) {
      const json = JSON.stringify(e.sections) + JSON.stringify(e.faqs);
      for (const href of contentLinks(json)) {
        expect(paths.has(href) || hubPaths.includes(href) || href === "/", `${entryPath(e)} links to missing ${href}`).toBe(true);
      }
    }
  });

  it("every indexable template page has at least 3 inbound links (hub, related, content or nav)", () => {
    const inbound = new Map<string, number>();
    const add = (p: string) => inbound.set(p, (inbound.get(p) ?? 0) + 1);
    for (const e of allEntries()) {
      add(entryPath(e)); // hub card (or footer for location)
      for (const [kind, key] of [["service", "services"], ["industry", "industries"], ["integration", "integrations"], ["case", "cases"], ["guide", "guides"], ["workflow", "workflows"]] as const) {
        for (const slug of e.related[key]) add(entryPath({ kind, slug }));
      }
      for (const href of contentLinks(JSON.stringify(e.sections))) add(href);
    }
    for (const e of allEntries()) {
      expect(inbound.get(entryPath(e)) ?? 0, `${entryPath(e)} is under-linked`).toBeGreaterThanOrEqual(KINDS.includes(e.kind) && e.kind === "location" ? 1 : 3);
    }
  });

  it("each template page links out to at least 2 services and 1 case", () => {
    for (const e of allEntries().filter((x) => x.kind !== "service")) {
      expect(e.related.services.length, e.slug).toBeGreaterThanOrEqual(2);
      if (e.kind !== "workflow") expect(e.related.cases.length + (e.kind === "case" ? 1 : 0), e.slug).toBeGreaterThanOrEqual(1);
    }
  });
});

describe("voice and brand rules (tbg-voice + humanizer)", () => {
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = path.join(dir, f);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(ts|tsx)$/.test(f)) files.push(p);
    }
  };
  walk(path.resolve(__dirname, "../src/content"));
  walk(path.resolve(__dirname, "../src/app"));
  walk(path.resolve(__dirname, "../src/templates"));
  walk(path.resolve(__dirname, "../src/design-system"));
  const corpus = files.map((f) => ({ f, text: readFileSync(f, "utf8") }));

  it("uses no em dashes", () => {
    for (const { f, text } of corpus) expect(text.includes("—"), f).toBe(false);
  });
  const kill = ["delve", "tapestry", "testament", "embark", "unlock", "unleash", "elevate", "empower", "supercharge", "game-changer", "seamless", "robust", "leverage", "utilize", "dive into", "deep dive", "fast-paced", "it's important to note", "it's worth noting", "moreover", "furthermore", "additionally", "in conclusion", "ultimately", "boasts", "vibrant", "comprehensive", "crucial", "pivotal", "foster", "harness", "streamline", "cutting-edge", "state-of-the-art", "best-in-class", "look no further", "rest assured", "feel free to", "don't hesitate"];
  it("uses no kill-list words in content", () => {
    const content = corpus.filter(({ f }) => f.includes(`${path.sep}content${path.sep}`));
    for (const { f, text } of content) {
      for (const w of kill) expect(text.toLowerCase().includes(w), `${path.basename(f)}: "${w}"`).toBe(false);
    }
  });
  it("never uses retired CTA wording", () => {
    for (const { f, text } of corpus) {
      expect(/map call|book (a|your) free (map )?call|free audit/i.test(text), f).toBe(false);
      expect(text.includes("Fractional Head of AI"), f).toBe(false);
      expect(text.includes("stan.store"), f).toBe(false);
    }
  });
  it("publishes no prices in content (application budget options excepted)", () => {
    for (const e of allEntries()) {
      const json = JSON.stringify([e.sections, e.faqs, e.description, e.intro]);
      // Results are written with K/M suffixes ($20K+/mo, $55K+); a bare dollar amount would be a price.
      const amounts = [...json.matchAll(/\$[\d,]+(?:\.\d+)?([KkMm])?/g)];
      expect(amounts.filter((m) => !m[1]).map((m) => m[0]), e.slug).toEqual([]);
    }
  });
  it("never ties the health creator to a $1M figure", () => {
    const hc = getEntry("case", "health-creator-content-engine")!;
    expect(JSON.stringify(hc).includes("$1M")).toBe(false);
  });
  it("static pages and entries never share a title", () => {
    const s = new Set(staticPageList.map((p) => p.title));
    for (const e of allEntries()) expect(s.has(e.title), e.slug).toBe(false);
  });
});

describe("workflow library", () => {
  it("maps every structured record to a workflow entry with the required sections", () => {
    expect(workflowLibrary.length).toBe(entries("workflow").length);
    for (const w of workflowLibrary) {
      const entry = getEntry("workflow", w.slug);
      expect(entry, w.slug).toBeDefined();
      expect(entry!.title).toBe(w.title);
      expect(entry!.description).toBe(w.description);
      expect(entry!.sections.map((s) => s.id)).toEqual([...WORKFLOW_SECTION_IDS]);
      expect(Boolean(w.prompt || w.steps), w.slug).toBe(true);
      expect(w.source === "tbg" || w.source === "curated", w.slug).toBe(true);
      expect(w.tags.length, w.slug).toBeGreaterThanOrEqual(1);
      expect(w.stack.length, w.slug).toBeGreaterThanOrEqual(1);
      for (const name of w.stack) expect(findTool(name), `${w.slug} stack ${name}`).toBeDefined();
      const copy = JSON.stringify({ tools: w.tools, howItRuns: w.howItRuns, intro: w.intro, steps: w.steps, problem: w.problem });
      const named = (label: string) => new RegExp(`(?:^|[^A-Za-z])${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:$|[^A-Za-z])`).test(copy);
      for (const tool of toolLogos) {
        const labels = [tool.name, ...(tool.aliases ?? [])];
        if (!labels.some(named)) continue;
        const coveredByLonger = toolLogos.some((other) => other.name !== tool.name && other.name.startsWith(`${tool.name} `) && [other.name, ...(other.aliases ?? [])].some(named));
        if (coveredByLonger) continue;
        expect(w.stack.some((name) => labels.includes(name) || name === tool.name), `${w.slug} names ${tool.name} but stack omits it`).toBe(true);
      }
      if (w.source === "tbg") expect(w.proof.length, w.slug).toBeGreaterThanOrEqual(1);
      if (w.source === "curated") expect(w.sourceCredit?.url, w.slug).toMatch(/^https:\/\//);
      for (const p of w.proof) {
        expect(paths.has(p.href) || hubPaths.includes(p.href) || p.href === "/", `${w.slug} proof ${p.href}`).toBe(true);
      }
    }
  });
  it("includes the workflows hub and every workflow in the route list", () => {
    expect(paths.has("/workflows")).toBe(true);
    for (const e of entries("workflow")) expect(paths.has(entryPath(e)), e.slug).toBe(true);
  });
  it("keeps one data file per workflow, named after the slug", () => {
    const dir = path.resolve(__dirname, "../src/content/workflows");
    const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts");
    expect(files.sort()).toEqual(workflowLibrary.map((w) => `${w.slug}.ts`).sort());
  });
  it("keeps sponsor and Workflow of the Week copy on workflows and newsletter only", () => {
    const allowed = [
      `${path.sep}workflows${path.sep}`,
      `${path.sep}WorkflowLibrary.tsx`,
      `${path.sep}WorkflowSponsorSlot.tsx`,
      `${path.sep}WorkflowNewsletter.tsx`,
      `${path.sep}newsletter${path.sep}page.tsx`,
      `${path.sep}EntryTemplate.tsx`,
    ];
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const f of readdirSync(dir)) {
        const p = path.join(dir, f);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(ts|tsx)$/.test(f)) files.push(p);
      }
    };
    walk(path.resolve(__dirname, "../src"));
    for (const f of files) {
      const text = readFileSync(f, "utf8");
      if (!/WorkflowSponsorSlot|Workflow of the Week|WorkflowNewsletter/.test(text)) continue;
      expect(allowed.some((a) => f.includes(a)), f).toBe(true);
    }
  });
});
