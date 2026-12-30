/** Placeholder sponsor slot. Used only on /workflows pages. */
export function WorkflowSponsorSlot({ placement }: { placement: "hub" | "detail" }) {
  return (
    <aside className="tbg-card border-dashed p-6 md:p-8" aria-label="Sponsor slot">
      <p className="text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">Sponsor</p>
      <p className="mt-3 font-display text-2xl leading-snug">A partner slot for the Workflow Library.</p>
      <p className="mt-2 max-w-[60ch] text-muted">
        {placement === "hub"
          ? "This space is reserved for one sponsor whose tools service businesses already use. It appears only on the Workflow Library."
          : "This space is reserved for one sponsor on workflow pages. It does not appear on the rest of the site."}
      </p>
    </aside>
  );
}
