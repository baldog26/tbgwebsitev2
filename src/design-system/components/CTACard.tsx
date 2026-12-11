import Image from "next/image";
import { applyHref, site } from "@/content/site";
import { Arrow, ButtonLink, Container, cx, Section } from "../primitives";

/**
 * CTA cards matched to search intent.
 * - leak-review: the primary conversion. Full-width accent band (end of commercial pages).
 * - leak-review-inline: compact card inside content (mid-page, guides).
 * - newsletter: top-of-funnel for informational readers.
 * - desk: the free playbook, for readers not ready to apply.
 * Every link carries its own src tag so conversions are attributable per page and position.
 */
export function CTABand({ src, heading, text }: { src: string; heading?: string; text?: string }) {
  return (
    <Section tone="accent" spacing="md" labelledBy={`cta-${src}`} className="cta-band">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 text-eyebrow font-medium uppercase tracking-[0.22em]">Free {site.cta.offerName}</p>
          <h2 id={`cta-${src}`} className="text-[1.875rem] leading-[1.15] md:text-[2.5rem]">{heading ?? "See where work waits on your team."}</h2>
          <p className="mt-4 text-lg">{text ?? "We walk through how work really moves through your business, where it stalls, and what to build first. You keep the leak summary and the plan, whether or not we work together."}</p>
        </div>
        <div className="shrink-0">
          <ButtonLink href={applyHref(src)} size="lg">{site.cta.label} <Arrow /></ButtonLink>
          <p className="mt-3 max-w-xs text-sm">{site.cta.note}</p>
        </div>
      </Container>
    </Section>
  );
}

export function CTAInline({ variant, src, className }: { variant: "leak-review" | "newsletter" | "desk"; src: string; className?: string }) {
  const content = {
    "leak-review": {
      kicker: site.cta.offerName,
      title: "Want us to find the leaks with you?",
      text: "A free call about how your business actually runs: where work waits on you, what it costs, and what to build first.",
      href: applyHref(src),
      label: site.cta.label,
    },
    newsletter: {
      kicker: "Ops & Om newsletter",
      title: "One system, every week.",
      text: "Weekly notes on operations, automation and AI for founder-led companies, with a prompt you can run that week.",
      href: `/newsletter?src=${src}`,
      label: "Get Ops & Om free",
    },
    desk: {
      kicker: "Free playbook",
      title: "5 AI-powered systems that take the work off your desk.",
      text: "Find where work waits on you, what it costs you in a year, and what to fix first. Without hiring anyone.",
      href: `/desk?src=${src}`,
      label: "Get the free playbook",
    },
  }[variant];
  return (
    <aside className={cx("not-prose my-10 flex flex-col gap-5 rounded-md border border-line bg-surface p-6 md:flex-row md:items-center md:gap-8 md:p-8", className)}>
      {variant === "desk" && <Image src="/images/off-your-desk-cover.png" alt="Off Your Desk playbook cover" width={96} height={136} className="hidden shrink-0 rounded-sm md:block" />}
      <div className="flex-1">
        <p className="mb-2 text-eyebrow font-medium uppercase tracking-[0.22em] text-accent">{content.kicker}</p>
        <p className="font-display text-2xl leading-snug">{content.title}</p>
        <p className="mt-2 text-muted">{content.text}</p>
      </div>
      <ButtonLink href={content.href} variant={variant === "leak-review" ? "primary" : "secondary"} className="shrink-0">{content.label} <Arrow /></ButtonLink>
    </aside>
  );
}
