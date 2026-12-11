import type { ReactNode } from "react";
import type { Entry } from "@/content/types";
import { WorkCaseVisual } from "./WorkCaseVisual";
import type { CaseVisualId } from "./work-samples";

/** Case study slug to sample visual. Add a row here when a new case gets a visual. */
export const caseVisualIds: Record<string, CaseVisualId> = {
  "construction-hr-portal": "construction",
  "training-business-ecosystem": "training",
  "health-creator-content-engine": "creator",
  "supplement-email-program": "supplement",
  "solo-newsletter-rhythm": "newsletter",
};

/** The visual for a case study entry, or null when the entry has none (or isn't a case). */
export function caseVisual(entry: Entry): ReactNode {
  if (entry.kind !== "case") return null;
  const id = caseVisualIds[entry.slug];
  return id ? <WorkCaseVisual caseId={id} stats={entry.stats} /> : null;
}
