"use client";
// Ported from the Lovable site (src/pages/Desk.tsx). Same copy, markup and classes.
// The shadcn Dialog became a native <dialog>; the server function became POST /api/optin (list "desk").
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Check, X } from "lucide-react";
import { BotCheck } from "@/design-system/components/forms/BotCheck";
import DeskShell from "./DeskShell";
import DeskSteps from "./DeskSteps";

const steps = [
  ["FIND YOUR LEAKS", "A quick check for lead follow-up, onboarding, delivery tracking, reporting and content."],
  ["PUT A NUMBER ON IT", "A one-page tally that turns your hours a week into hours a year."],
  ["FIX THE FIRST ONE", "One step per system you can start this week, with the tools you already pay for."],
] as const;
const checks = [
  "You run a service business with a team of about 5 to 30.",
  "The work still waits on you: replies, onboarding, updates, approvals.",
  "You already pay for good tools, and they don't talk to each other.",
];
const smallLine = "Free · No credit card · Straight to your inbox";

export default function Desk({ src }: { src: string }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const signupTrigger = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const tokenRef = useRef("");
  const tokenWaiters = useRef<((value: string) => void)[]>([]);
  const onToken = useCallback((value: string) => {
    tokenRef.current = value; setToken(value);
    if (value) { const waiters = tokenWaiters.current; tokenWaiters.current = []; waiters.forEach((resolve) => resolve(value)); }
  }, []);
  const resetWidget = () => { tokenRef.current = ""; setToken(""); setResetKey((key) => key + 1); };
  const nextToken = () => new Promise<string>((resolve) => {
    const timer = window.setTimeout(() => resolve(""), 30000);
    tokenWaiters.current.push((value) => { clearTimeout(timer); resolve(value); });
  });
  const openSignup = (event: MouseEvent<HTMLButtonElement>) => { signupTrigger.current = event.currentTarget; setOpen(true); };
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const onClose = () => { setOpen(false); resetWidget(); signupTrigger.current?.focus(); };

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (sending || !tokenRef.current) return;
    setSending(true); setError("");
    const send = async (turnstile_token: string) => {
      const res = await fetch("/api/optin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ list: "desk", first_name: firstName, email, src, turnstile_token }) });
      return (await res.json().catch(() => ({ success: false }))) as { success: boolean };
    };
    let ok = false;
    try {
      let result = await send(tokenRef.current);
      if (!result.success) {
        // One automatic retry with a fresh token; only after a failed (not enrolled) first call.
        resetWidget();
        const fresh = await nextToken();
        if (fresh) result = await send(fresh);
      }
      ok = result.success;
    } catch { ok = false; }
    if (!ok) { setError("Something went wrong. Please try again."); resetWidget(); setSending(false); return; }
    router.push(`/desk/thanks?src=${encodeURIComponent(src)}`);
  }

  return <DeskShell onSignup={openSignup}>
    <section className="desk-hero desk-glow">
      <div className="desk-reading">
        <h1><span>FREE PLAYBOOK:</span><br />5 AI-POWERED SYSTEMS THAT TAKE THE WORK OFF YOUR DESK</h1>
        <p className="desk-hero-sub">Find where work waits on you, what it costs you in a year, and what to fix first. Without hiring anyone.</p>
        <button type="button" className="desk-btn-base desk-button" onClick={openSignup}>GET THE FREE PLAYBOOK →</button>
        <p className="desk-small">{smallLine}</p>
        <div className="desk-trust"><img src="/images/ops-and-om-logo.png" width={48} height={48} alt="Ops & Om" /><p>From the team behind Ops &amp; Om, the weekly newsletter on operations, automation and AI.</p></div>
      </div>
    </section>
    <section className="desk-dark-body">
      <div className="desk-reading desk-book-box">
        <img src="/images/off-your-desk-cover.png" alt="Off Your Desk playbook cover" width={768} height={1086} className="desk-booklet" />
        <div><h2>SHORT READ. REAL FIXES.</h2>
          <p>Five short chapters, one per system. Each shows what the leak looks like, what it looks like when it runs on its own, a quick yes-or-no check, and one thing you can start this week.</p>
          <p>If you&apos;ve hired people and the work still waits on you, this shows you where, and what to fix first.</p>
        </div>
      </div>
      <DeskSteps items={steps} />
    </section>
    <section className="desk-light desk-section">
      <div className="desk-reading desk-section-intro"><p className="desk-kicker">INSIDE THE PLAYBOOK</p><h2>WHAT YOU&apos;LL WALK AWAY WITH</h2><p>No theory you can&apos;t use. Just the systems we build for service businesses, laid out so you can start on your own.</p></div>
      <ul className="desk-wide desk-benefits">
        <li>How <strong>every lead gets a reply that sounds like you</strong>, without anyone having to remember to follow up.</li>
        <li>The <strong>onboarding checklist</strong> that shows where new clients wait on you.</li>
        <li>How to <strong>know where every project stands</strong> without asking anyone.</li>
        <li>How to get <strong>reports that build themselves</strong>, with a short summary on top.</li>
        <li>How to <strong>record once</strong> and get the newsletter, blog post and clips drafted in your voice.</li>
        <li><strong>Copy-and-paste prompts</strong> for ChatGPT or Claude to plan your first fix.</li>
      </ul>
    </section>
    <section className="desk-light desk-section desk-hairline">
      <div className="desk-reading"><h2 className="desk-bar">WHO THIS IS FOR</h2><p className="desk-label">THIS PLAYBOOK IS FOR YOU IF...</p>
        <ul className="desk-checks">{checks.map((text) => <li key={text}><Check aria-hidden="true" /><p>{text}</p></li>)}</ul>
      </div>
    </section>
    <section className="desk-light desk-section desk-about">
      <div className="desk-reading"><h2 className="desk-bar">ABOUT <span>BALDO</span></h2>
        <div className="desk-founder"><img src="/images/desk-baldo-headshot.jpg" alt="Baldo Garza" width={768} height={768} loading="lazy" /><div><strong>Baldo Garza</strong><p>Founder, TBG · Automation &amp; Operations Systems</p></div></div>
        <div className="desk-bio">
          <p>I&apos;m Baldo Garza. I run <strong>TBG</strong>, where we build AI-powered systems for growing service businesses: lead follow-up, client onboarding, reporting, content and HR.</p>
          <p>Every business depends on one person somewhere. Usually it&apos;s the founder. I find those spots and build the systems that carry them, inside the tools the team already uses.</p>
          <p>One example: a 22-person construction company now runs its HR on a portal we built, and got back about <strong>10 hours a week</strong>.</p>
          <p>We run TBG on the same systems we sell. This playbook is the <strong>short version of how they work</strong>.</p>
          <p>Off the clock, I climb, played tennis in college, travel with my family and follow fútbol closely.</p>
        </div>
      </div>
    </section>
    <section className="desk-final-section"><div className="desk-wide desk-final desk-glow">
      <div className="desk-reading"><p className="desk-kicker">FREE PLAYBOOK</p><h2>READY TO TAKE IT <span>OFF YOUR DESK</span>?</h2><p>Enter your name and email and the playbook goes straight to your inbox.</p>
        <button type="button" className="desk-btn-base desk-button" onClick={openSignup}>GET THE FREE PLAYBOOK →</button><p className="desk-small">{smallLine}</p>
      </div>
    </div></section>
    <dialog ref={dialog} className="desk-modal" aria-labelledby="desk-modal-title" aria-describedby="desk-consent" onClose={onClose} onClick={(e) => { if (e.target === dialog.current) setOpen(false); }}>
      <h2 id="desk-modal-title" className="desk-modal-title">Get the free playbook</h2>
      <button type="button" className="desk-close" aria-label="Close" onClick={() => setOpen(false)}><X width={16} height={16} aria-hidden="true" /></button>
      <form id="desk-form" onSubmit={submit} className="desk-form" style={{ marginTop: 16 }}>
        <div><label htmlFor="desk-first-name">First name</label><input id="desk-first-name" name="first_name" autoComplete="given-name" required maxLength={80} value={firstName} onChange={(event) => setFirstName(event.target.value)} /></div>
        <div><label htmlFor="desk-email">Email</label><input id="desk-email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} /></div>
        {open && <BotCheck onToken={onToken} resetKey={resetKey} />}
        <button type="submit" className="desk-btn-base desk-button" disabled={sending || !token}>{sending ? "Sending..." : !token ? "Verifying..." : "SEND ME THE PLAYBOOK →"}</button>
        {error && <p role="alert" className="desk-error">{error}</p>}
        <p id="desk-consent">You&apos;ll also get Ops &amp; Om, our weekly newsletter. Unsubscribe anytime.</p>
      </form>
    </dialog>
  </DeskShell>;
}
