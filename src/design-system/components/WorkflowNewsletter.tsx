import { OptinForm } from "./forms/OptinForm";

/** Newsletter signup for Workflow of the Week. Used only on /workflows pages. */
export function WorkflowNewsletter({ src }: { src: string }) {
  return (
    <aside className="tbg-card p-6 md:p-8">
      <p className="text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">Ops &amp; Om newsletter</p>
      <p className="mt-3 font-display text-2xl leading-snug">Get the Workflow of the Week.</p>
      <p className="mt-2 max-w-[60ch] text-muted">One workflow from this library, with the prompt, in the Ops &amp; Om newsletter. Free. Unsubscribe anytime.</p>
      <div className="mt-6 max-w-md">
        <OptinForm
          list="newsletter"
          src={src}
          submitLabel="Send me the workflow"
          consent="We'll send Ops & Om, including the Workflow of the Week. Unsubscribe anytime."
          theme="light"
        />
      </div>
    </aside>
  );
}
