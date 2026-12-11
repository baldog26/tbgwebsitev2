import { DarkFrame } from "./DarkFrame";
import { HoursBackChart } from "./HoursBackChart";
import { WorkSampleApp } from "./WorkSampleApp";
import type { CaseVisualId } from "./work-samples";

const captions: Record<CaseVisualId, string> = {
  construction: "People operations",
  training: "Training ecosystem",
  creator: "Recording to distribution",
  supplement: "Lifecycle email",
  newsletter: "Weekly production",
};

/**
 * Case study visual: a sample app replica plus one small chart of the sourced result.
 * Ported from WorkCaseVisual on the Lovable site. The app is fictional; the result figures come from the case entry.
 */
export function WorkCaseVisual({ caseId, stats = [] }: { caseId: CaseVisualId; stats?: { value: string; label: string }[] }) {
  return (
    <DarkFrame>
      <figure>
        <figcaption className="mb-5 flex flex-wrap justify-between gap-2 text-xs text-muted">
          <span>Representative system visual. Sample data, not a client screenshot.</span>
          <span className="text-accent">{captions[caseId]}</span>
        </figcaption>
        <WorkSampleApp caseId={caseId} />
        {caseId === "construction" && (
          <div className="mt-7 border-t border-line pt-5">
            <p className="mb-3 text-xs uppercase tracking-[0.14em] text-muted">Reported weekly hours back</p>
            <div className="max-w-xl"><HoursBackChart /></div>
            <p className="mt-3 text-sm text-muted">About 10 hours a week across HR and the owner.</p>
          </div>
        )}
        {caseId === "training" && (
          <div className="mt-7 grid items-end gap-5 border-t border-line pt-5 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 text-xs text-muted">Revenue from the first live cohort within first-year revenue</p>
              <svg viewBox="0 0 500 46" className="w-full" role="img" aria-label="$30K from the first live cohort; $55K-plus first-year revenue. The cohort revenue is included in the annual figure, not added to it.">
                <rect width="500" height="32" rx="3" className="fill-primary/20" />
                <rect width="273" height="32" rx="3" style={{ fill: "var(--map-sales)" }} />
                <text x="12" y="21" className="fill-ink-900 text-[13px]">$30K first cohort</text>
              </svg>
            </div>
            <p className="font-display text-4xl text-accent">$55K+<span className="mt-2 block font-sans text-xs text-muted">first-year revenue</span></p>
          </div>
        )}
        {caseId === "creator" && stats.length > 0 && (
          <dl className="mt-7 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
            {stats.slice(0, 3).map((s) => (
              <div key={s.label}><dt className="sr-only">{s.label}</dt><dd className="font-display text-3xl" style={{ color: "var(--map-sales)" }}>{s.value}</dd><dd className="mt-1 text-xs text-muted">{s.label}</dd></div>
            ))}
          </dl>
        )}
        {(caseId === "supplement" || caseId === "newsletter") && (
          <div className="mt-7 grid items-center gap-6 border-t border-line pt-5 sm:grid-cols-[auto_1fr]">
            <p className="font-display text-4xl text-accent">{caseId === "supplement" ? "$20K+/mo" : "55%"}<span className="mt-2 block font-sans text-xs text-muted">{caseId === "supplement" ? "email sales, no ad spend" : "average open rate"}</span></p>
            <svg viewBox="0 0 400 46" className="w-full" role="img" aria-label={caseId === "supplement" ? "55% email open rate, 1.75% click-through rate" : "55% average email open rate"}>
              <rect width="400" height="24" rx="3" style={{ fill: "var(--vis-muted)" }} />
              <rect width="220" height="24" rx="3" style={{ fill: "var(--map-sales)" }} />
              <text x="0" y="44" className="fill-muted text-[12px]">{caseId === "supplement" ? "55% open rate · 1.75% click-through" : "55% average open rate"}</text>
            </svg>
          </div>
        )}
      </figure>
    </DarkFrame>
  );
}
