import type { Faq } from "@/content/types";
import { applyHref, site } from "@/content/site";
import { faqLd, JsonLd } from "@/lib/seo/jsonld";
import { Arrow, ButtonLink, Container, Eyebrow, Heading, Section, type Tone } from "../primitives";

/**
 * FAQ section: heading and a small "still have questions" card on the left, questions on the right.
 * Native details/summary (no JS), with the matching FAQPage schema.
 */
export function FAQ({ faqs, heading = "Common questions", tone = "light", id = "faq", schema = true, className }: { faqs: Faq[]; heading?: string; tone?: Tone; id?: string; schema?: boolean; className?: string }) {
  if (!faqs.length) return null;
  const ld = faqLd(faqs);
  return (
    <Section tone={tone} spacing="lg" id={id} labelledBy={`${id}-heading`} className={className}>
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <Heading level={2} id={`${id}-heading`}>{heading}</Heading>
          <div className="tbg-card mt-10 hidden p-6 lg:block">
            <p className="font-medium">Still have a question?</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">Ask it on the Leak Review. It&apos;s free.</p>
            <ButtonLink href={applyHref(`${id}-side`)} variant="secondary" className="mt-5">{site.cta.label} <Arrow /></ButtonLink>
          </div>
        </div>
        <div className="border-t border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-base font-medium leading-snug tracking-normal md:text-lg">{f.q}</h3>
                <span aria-hidden className="relative grid size-8 shrink-0 place-items-center rounded-full bg-fg text-bg transition-colors group-hover:bg-primary-fill group-hover:text-on-primary">
                  <span className="absolute h-px w-3 bg-current" />
                  <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-[65ch] pb-6 pr-14 leading-relaxed text-fg/80">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
      {schema && ld && <JsonLd data={ld} />}
    </Section>
  );
}
