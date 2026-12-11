// Ported verbatim from the Lovable site (src/pages/DeskThanks.tsx).
import { staticMetadata } from "@/lib/seo/routes";
import DeskShell from "../_components/DeskShell";
import DeskSteps from "../_components/DeskSteps";
import { DeskProof } from "../_components/DeskProof";

export const metadata = staticMetadata("deskThanks");

const steps = [
  ["GRAB A PEN", "Each chapter ends with a quick check and a line for your hours."],
  ["FILL IN THE TALLY", "The last page adds up your hours. Your biggest number is your top leak."],
  ["ASK ONE QUESTION", "If those hours came back, what would you do with them?"],
] as const;

export default function DeskThanks() {
  return <DeskShell>
    <section className="desk-hero desk-glow desk-thanks-hero">
      <div className="desk-reading"><h1>YOUR PLAYBOOK IS <span>ON ITS WAY</span>.</h1><p className="desk-hero-sub">Check your inbox for Off Your Desk. If it&apos;s not there in a few minutes, look in Promotions or spam.</p></div>
      <div className="desk-vsl">
        <p className="desk-vsl-line">Watch this short walkthrough before you open the playbook.</p>
        <div className="desk-vsl-frame">
          <video className="desk-vsl-player" src="/media/off-your-desk-vsl.mp4" poster="/media/off-your-desk-vsl-poster.jpg" controls playsInline preload="metadata" />
        </div>
      </div>
    </section>
    <section className="desk-before desk-dark-body"><h2>BEFORE YOU OPEN IT</h2><DeskSteps items={steps} /></section>
    <DeskProof />
    <section className="desk-final-section"><div className="desk-wide desk-final desk-glow">
      <div className="desk-reading"><p className="desk-kicker">FREE LEAK REVIEW</p><h2>WANT US TO LOOK AT <span>YOUR LEAKS</span> WITH YOU?</h2>
        <p>The Ops &amp; Om Leak Review is a free call about how your business actually runs. The first half is your leaks, ranked by what they cost you. The second half is what we&apos;d build first. You keep the leak summary and next steps, whether or not we work together.</p>
        <a className="desk-btn-base desk-button" href="/apply?src=desk-ty">APPLY FOR A LEAK REVIEW →</a>
        <p className="desk-small">A short application. If it&apos;s a fit, you&apos;ll pick a call time right after.</p>
      </div>
    </div></section>
  </DeskShell>;
}
