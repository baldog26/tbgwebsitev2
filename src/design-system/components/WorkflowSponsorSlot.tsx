import { Arrow, ButtonLink } from "../primitives";

const SPONSOR_EMAIL = "baldo@thebaldogarza.com";

function sponsorMailto(workflowTitle?: string) {
  const subject = workflowTitle
    ? `Sponsorship inquiry: ${workflowTitle}`
    : "Workflow Library sponsorship inquiry";
  const body = [
    "Hi Baldo,",
    "",
    "I'd like to inquire about sponsoring the Workflow Library.",
    "",
    "Company:",
    "Website:",
    workflowTitle ? `Workflow or category: ${workflowTitle}` : "Workflow or category:",
    "",
    "Thanks,",
  ].join("\n");
  return `mailto:${SPONSOR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Placeholder sponsor slot. Used only on /workflows pages. */
export function WorkflowSponsorSlot({ placement, workflowTitle }: { placement: "hub" | "detail"; workflowTitle?: string }) {
  return (
    <aside className="tbg-card border-dashed p-6 md:p-8" aria-label="Sponsor slot">
      <p className="text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">Sponsor</p>
      <p className="mt-3 font-display text-2xl leading-snug">A partner slot for the Workflow Library.</p>
      <p className="mt-2 max-w-[60ch] text-muted">
        {placement === "hub"
          ? "This space is reserved for one sponsor whose tools service businesses already use. It appears only on the Workflow Library."
          : "This space is reserved for one sponsor on this workflow page. It does not appear on the rest of the site."}
      </p>
      <div className="mt-6">
        <ButtonLink href={sponsorMailto(workflowTitle)} variant="secondary">
          {placement === "hub" ? "Become a sponsor" : "Sponsor this page"} <Arrow />
        </ButtonLink>
      </div>
    </aside>
  );
}
