import Link from "next/link";
import { breadcrumbLd, JsonLd, type Crumb } from "@/lib/seo/jsonld";

/** Visible trail plus BreadcrumbList schema from the same data, so they never disagree. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-2">
                {last ? <span aria-current="page" className="text-fg/90">{c.name}</span> : <Link href={c.path} className="inline-flex min-h-8 items-center hover:text-fg">{c.name}</Link>}
                {!last && <span aria-hidden className="text-line">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(trail)} />
    </>
  );
}
