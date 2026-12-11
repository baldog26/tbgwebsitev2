import type { Faq } from "@/content/types";
import { faqLd, JsonLd } from "@/lib/seo/jsonld";
import { Container, Eyebrow, Heading, Section, type Tone } from "../primitives";

/** Visible FAQ (native details/summary, no JS) with matching FAQPage schema. */
export function FAQ({ faqs, heading = "Common questions", tone = "light", id = "faq", schema = true }: { faqs: Faq[]; heading?: string; tone?: Tone; id?: string; schema?: boolean }) {
  if (!faqs.length) return null;
  const ld = faqLd(faqs);
  return (
    <Section tone={tone} spacing="lg" id={id} labelledBy={`${id}-heading`}>
      <Container size="reading">
        <Eyebrow>FAQ</Eyebrow>
        <Heading level={2} id={`${id}-heading`} className="mb-10">{heading}</Heading>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-lg font-medium leading-snug tracking-normal">{f.q}</h3>
                <span aria-hidden className="mt-1 text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-[65ch] leading-relaxed text-fg/85">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
      {schema && ld && <JsonLd data={ld} />}
    </Section>
  );
}
