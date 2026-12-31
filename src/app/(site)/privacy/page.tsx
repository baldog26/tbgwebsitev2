import { staticPages } from "@/content/pages";
import { Breadcrumbs } from "@/design-system/components/Breadcrumbs";
import { Container, Heading, Section } from "@/design-system/primitives";
import { staticMetadata } from "@/lib/seo/routes";

export const metadata = staticMetadata("privacy");

// Ported from the live site's Privacy page (Oct 23, 2026). Changed: hosting moved to Vercel and the
// Lovable site analytics line was removed. DRAFT: Baldo to confirm before cutover.
export default function PrivacyPage() {
  return (
    <Section tone="light" spacing="hero">
      <Container size="reading">
        <Breadcrumbs items={[{ name: "Privacy", path: staticPages.privacy.path }]} />
        <Heading level={1}>Privacy</Heading>
        <p className="mt-3 text-sm text-muted">Last updated: December 31, 2026</p>
        <article className="prose-tbg mt-10">
          <h2>Who we are</h2>
          <p>This site is run by TBG (Baldomero Garza), a business systems practice. Questions about your information go to <a href="mailto:baldo@thebaldogarza.com">baldo@thebaldogarza.com</a>.</p>
          <h2>What this page covers</h2>
          <p>This website, the Ops &amp; Om Leak Review application, sign-ups for Ops &amp; Om (our weekly newsletter) and our free guides, and booking the Ops &amp; Om Leak Review. The Ops &amp; Om Leak Review is a free call about how your business actually runs, where work waits on you, and what to build first. We also still hold submissions from the earlier Business Leak Finder, which is no longer offered.</p>
          <h2>What we collect</h2>
          <ul>
            <li><em>The earlier Business Leak Finder:</em> your answers, the plan it wrote for you, your first name, your email, your website if you added it, and the link you came from. We also kept the time you submitted and the wording of the sign-up line you saw, and your hourly rate if you picked one on your results page.</li>
            <li><em>Your internet address:</em> we keep a scrambled version of it, only to stop the same device from running the earlier Business Leak Finder over and over. It&apos;s cleared after 30 days.</li>
            <li><em>Ops &amp; Om and our free guides:</em> your email address, and your first name if you give it.</li>
            <li><em>Leak Review application:</em> the answers you give, plus your name, email and business details, so I can review your fit and prepare for the call. It only subscribes you to Ops &amp; Om if you check the box.</li>
            <li><em>The Leak Review:</em> booking happens through Calendly. We see what you enter when you book.</li>
          </ul>
          <p>We don&apos;t ask for health information. Please don&apos;t type patient or client details into any answer. If some shows up anyway, we don&apos;t use it.</p>
          <h2>How we use it</h2>
          <p>To review your application, prepare for your call, send what you asked for and reply when you write back or book a call. When you sign up for a guide or the newsletter, we add your email to Ops &amp; Om through Beehiiv. You can unsubscribe anytime. We don&apos;t sell your information.</p>
          <h2>Site analytics</h2>
          <p>We use Google Analytics to measure visits, the pages people read and where they came from, and Microsoft Clarity for session analytics, which records clicks, scrolls and page interactions. We also use PostHog to see how people move through the site, which pages lead to a sign-up or an application, and recordings of visits with what you type in forms hidden. When you apply or sign up, we connect that visit to the email you gave us, so we know which pages helped. All of this helps us improve the site.</p>
          <h2>Who helps us run this</h2>
          <ul>
            <li><em>Vercel</em> hosts this website.</li>
            <li><em>Lovable Cloud</em> stores Leak Review applications and earlier Business Leak Finder results.</li>
            <li><em>Anthropic</em> wrote the personal part of earlier Business Leak Finder plans. Anthropic says it doesn&apos;t use inputs and outputs from its commercial API to train its models by default.</li>
            <li><em>Beehiiv</em> handles Ops &amp; Om sign-ups, welcome emails, newsletter delivery and the newsletter archive.</li>
            <li><em>Google Analytics</em> measures site traffic.</li>
            <li><em>Microsoft Clarity</em> records session interactions for site analytics.</li>
            <li><em>PostHog</em> runs product analytics and session recordings for the site.</li>
            <li><em>Cloudflare</em> runs a quick bot check on our forms.</li>
            <li><em>Calendly</em> handles Leak Review booking.</li>
            <li><em>ManyChat</em> is used only if you message us on Instagram.</li>
          </ul>
          <h2>How long we keep it</h2>
          <p>Applications and earlier Leak Finder answers: 12 months, then deleted. The scrambled internet address: 30 days. Ops &amp; Om: until you unsubscribe.</p>
          <h2>Your choices</h2>
          <p>Every email has an unsubscribe link. To see or delete your information, email baldo@thebaldogarza.com.</p>
          <h2>Browser storage</h2>
          <p>While you fill out the Leak Review application, your progress is saved in your browser tab so a refresh doesn&apos;t lose it. The booking calendar, the newsletter sign-up and the bot check are run by Calendly, Beehiiv and Cloudflare, which may set their own cookies.</p>
          <h2>Who it&apos;s for</h2>
          <p>This site is for business owners and their teams. It isn&apos;t meant for anyone under 18.</p>
          <h2>Changes</h2>
          <p>If this page changes, the date at the top changes too.</p>
        </article>
      </Container>
    </Section>
  );
}
