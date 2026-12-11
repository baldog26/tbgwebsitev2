import Link from "next/link";
import { BlockView } from "@/design-system/components/Blocks";
import { CTAInline } from "@/design-system/components/CTACard";
import { Container, Eyebrow, Heading, Section, Text } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("quietLeadsGuide");

// Ported unchanged from the live /quiet-leads/guide (noindex soft gate, decision Dec 9).
const PROMPT = `I own a __________ business and I want to find out how many of my leads went quiet in the last 30 days, and why.
Below is every lead from that period, with initials instead of names and any notes on what happened next.
For each lead, tell me:
- When they first contacted us
- The last time anyone on our side reached out
- Who owned the follow-up (write "nobody" if no one did)
- Where they stand today: still talking, became a client, said no, or went quiet
Then give me:
- How many leads went quiet in total
- Where each one went quiet: before our first reply, after the call, or after a proposal
- The stage where the most leads went quiet
If anything in my list is unclear, ask me before you answer.
[paste here]`;

export default function QuietLeadsGuidePage() {
  return (
    <Section tone="dark" spacing="hero">
      <Container size="reading">
        <Eyebrow>Ops &amp; Om · Free guide</Eyebrow>
        <Heading level={1}>The Quiet Leads Guide</Heading>
        <Text size="lg" className="mt-6">Find out how many leads went quiet in your business last month, and where in your process it happens.</Text>
        <article className="prose-tbg mt-10">
          <p>Someone reached out. Maybe they booked a call, maybe they asked about working with you. Then nothing. No reply, no decision, no next step.</p>
          <p>Most businesses can&apos;t say how many leads went quiet last month. You can&apos;t fix a number you&apos;ve never looked at.</p>
          <p><strong>Why it happens:</strong> nobody owns the next step. The follow-up belongs to whoever remembers, so it happens late or not at all.</p>
          <h2 id="step-1">Step 1: Pull your last 30 days</h2>
          <p>List everyone who reached out, booked a call or asked about working with you in the last 30 days. Add any notes on what happened next. Swap names for initials before you paste anything into an AI tool.</p>
          <h2 id="step-2">Step 2: Ask for the timeline</h2>
          <p>Paste the list into Claude or ChatGPT. For each person, ask for their first contact, the last time anyone on your side reached out, who owned the follow-up, and where they stand now. Here&apos;s the prompt I&apos;d use. Fill in the blank, paste your list where it says [paste here], and run it.</p>
          <BlockView block={{ type: "prompt", text: PROMPT }} />
          <h2 id="step-3">Step 3: Find the stage where it breaks</h2>
          <p>Look at where things most often went quiet: before your first reply, after the call, or after a proposal. That&apos;s where your leak is.</p>
          <h2 id="what-next">What to do with the count</h2>
          <p>The count is the useful part. Write it down, then run the same check next month and compare.</p>
          <p>Then look at the follow-up owner for every lead that went quiet. Wherever it says nobody, that&apos;s your first fix: give each open lead one next step and one person whose name is on it.</p>
          <p>Want it to run on its own? See <Link href="/services/crm-lead-follow-up-automation">CRM and lead follow-up automation</Link>.</p>
        </article>
        <CTAInline variant="leak-review" src="quiet-leads-guide" />
      </Container>
    </Section>
  );
}
