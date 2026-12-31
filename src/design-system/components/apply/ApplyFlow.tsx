"use client";
// Ported from the Lovable site (src/pages/Apply.tsx, components/leakReview/Questions.tsx, FitCalendar.tsx).
// Behavior is unchanged: 10 steps, early exits, Turnstile, apply-submit edge function, Calendly for fits.
import { useCallback, useEffect, useRef, useState } from "react";
import posthog from "posthog-js";
import { APPLICATION_STORE_KEY, calendlyUrl, earlyDecision, emptyAnswers, OPTIONS, stepError, validateApplication, type Answers, type ResultCard, type Route } from "@/lib/leakReview/application";
import { invokeFunction } from "@/lib/leakReview/supabase";
import { Button, cx } from "../../primitives";
import { BotCheck } from "../forms/BotCheck";

type Outcome = { id: string; route: Route; reason: string; early: boolean; result: ResultCard | null; booking_notes: string; source_notes: string };
type State = { step: number; answers: Answers; src: string; mc: string; utm: Record<string, string>; submissionKey: string; accessToken: string; outcome: Outcome | null; subscribed: boolean };

const serverState: State = { step: 0, answers: { ...emptyAnswers }, src: "direct", mc: "", utm: {}, submissionKey: "", accessToken: "", outcome: null, subscribed: false };

function initialState(): State {
  try {
    const raw = sessionStorage.getItem(APPLICATION_STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (Number.isInteger(s.step) && s.step >= 0 && s.step <= 10 && s.answers && typeof s.answers.name === "string" && Array.isArray(s.answers.leaks) && typeof s.accessToken === "string" && s.utm) return { ...s, mc: s.mc ?? "" };
    }
  } catch { /* storage may be unavailable */ }
  const p = new URLSearchParams(window.location.search);
  const rawMc = p.get("mc") || "";
  const utm: Record<string, string> = {};
  p.forEach((value, key) => { if (/^utm_[a-z_]+$/.test(key)) utm[key] = value.slice(0, 200); });
  return { step: 0, answers: { ...emptyAnswers, name: (p.get("name") || "").slice(0, 100), email: (p.get("email") || "").slice(0, 254) }, src: (p.get("src") || "direct").slice(0, 100), mc: /^\d{1,30}$/.test(rawMc) ? rawMc : "", utm, submissionKey: crypto.randomUUID(), accessToken: crypto.randomUUID(), outcome: null, subscribed: false };
}

const prompts = ["About you", "What kind of business is it?", "What's your annual revenue?", "How many people are on your team, including contractors?", "Where does work wait on you most?", "About how many hours a week do you personally spend on those?", "What does your team use today?", "What have you already tried?", "If this isn't fixed in the next 90 days, what will you have to do instead?", "Last step"];
const inputClass = "w-full min-h-14 rounded-xl border border-line bg-transparent px-4 focus:border-primary focus:outline-none";

function Questions({ step, answers: a, setAnswers }: { step: number; answers: Answers; setAnswers: (patch: Partial<Answers>) => void }) {
  const choose = (key: keyof typeof OPTIONS, max?: number) => {
    const val = a[key as keyof Answers];
    return (
      <div className="space-y-3" role="group">
        {OPTIONS[key].map((option) => {
          const selected = Array.isArray(val) ? val.includes(option) : val === option;
          const disabled = Array.isArray(val) && Boolean(max) && val.length >= Number(max) && !selected;
          return (
            <button type="button" key={option} disabled={disabled} aria-pressed={selected}
              className={cx("flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border px-5 py-4 text-left text-base transition-colors disabled:opacity-40 md:text-lg", selected ? "border-primary bg-primary/10" : "border-line hover:border-fg/50")}
              onClick={() => setAnswers({ [key]: Array.isArray(val) ? (selected ? val.filter((v) => v !== option) : [...val, option]) : option } as Partial<Answers>)}>
              {option}{selected && <span aria-hidden>✓</span>}
            </button>
          );
        })}
      </div>
    );
  };
  const field = (key: "name" | "email" | "business" | "website" | "referrer", label: string, max: number, optional = false) => (
    <label className="mb-5 block"><span className="mb-2 block">{label}</span>
      <input type={key === "email" ? "email" : "text"} autoComplete={key === "referrer" ? "off" : key === "name" ? "name" : key === "email" ? "email" : key === "business" ? "organization" : "url"} inputMode={key === "website" ? "url" : undefined} required={!optional} maxLength={max} value={a[key]} onChange={(e) => setAnswers({ [key]: e.target.value })} className={inputClass} />
    </label>
  );
  const written = (key: "happened" | "consequence", label: string, max: number, required: boolean) => (
    <label className="mt-8 block"><span className="mb-3 block">{label}</span>
      <textarea aria-describedby={`${key}-helper`} required={required} maxLength={max} rows={4} placeholder={key === "consequence" ? "Keep doing it myself and keep skipping vacations" : undefined} value={a[key]} onChange={(e) => setAnswers({ [key]: e.target.value })} className="w-full rounded-xl border border-line bg-transparent p-4 focus:border-primary focus:outline-none" />
      <span id={`${key}-helper`} className="mt-2 block text-sm text-muted">No patient or client names, please.</span>
      <span className="block text-right text-sm text-muted">{a[key].length}/{max}</span>
    </label>
  );
  return (
    <>
      <h2 className="mb-8 text-[1.875rem] leading-tight md:text-[2.5rem]">{prompts[step - 1]}</h2>
      {step === 1 && <>{field("name", "Your name", 100)}{field("email", "Email", 254)}{field("business", "Business name", 200)}{field("website", "Website (optional)", 500, true)}<p className="mb-3">Your role</p>{choose("role")}<p className="mb-3 mt-8">How did you hear about me?</p>{choose("source")}{a.source === "Referral" && <div className="mt-6">{field("referrer", "Who referred you? (optional)", 120, true)}</div>}</>}
      {step === 2 && choose("businessType")}
      {step === 3 && choose("revenue")}
      {step === 4 && choose("team")}
      {step === 5 && <><p className="mb-5 text-muted">Pick up to 3.</p>{choose("leaks", 3)}</>}
      {step === 6 && choose("hours")}
      {step === 7 && <><p className="mb-5 text-muted">Pick all that apply.</p>{choose("tools")}</>}
      {step === 8 && <><p className="mb-5 text-muted">Pick all that apply.</p>{choose("tried")}{written("happened", "What happened?", 300, false)}</>}
      {step === 9 && <><p className="mb-5 text-muted">Pick up to 2.</p>{choose("alternatives", 2)}{written("consequence", "In your own words, what would that look like for you?", 400, true)}
        <fieldset className="mt-8"><legend className="mb-4">How much does fixing this matter right now?</legend>
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">{Array.from({ length: 10 }, (_, i) => i + 1).map((value) => <button key={value} type="button" aria-pressed={a.importance === value} onClick={() => setAnswers({ importance: value })} className={cx("h-12 rounded-xl border", a.importance === value ? "border-primary bg-primary-fill text-on-primary" : "border-line")}>{value}</button>)}</div>
          <div className="mt-3 flex justify-between text-sm text-muted"><span>1 Not much</span><span>10 A lot</span></div>
        </fieldset></>}
      {step === 10 && <><p className="mb-4 text-lg">When could you start?</p>{choose("start")}<p className="mb-5 mt-10 text-lg">Most owners come in with one problem and find out it&apos;s connected to three or four others. If we found that here, what would you be ready to invest to fix it properly?</p>{choose("budget")}<p className="mb-5 mt-10 text-lg">Who else needs to say yes?</p>{choose("signoff")}</>}
    </>
  );
}

function PaidAdsProof() {
  return (
    <aside aria-labelledby="paid-ads-proof-heading" className="mx-auto mt-10 max-w-lg tbg-card p-5 text-left md:p-6">
      <h2 id="paid-ads-proof-heading" className="text-base font-medium leading-snug md:text-lg">What this looks like: paid ads for one online store</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">One planning call a month, about an hour of my time.</p>
      <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">Claude builds the campaign from the transcript, logs what worked and what didn&apos;t, and checks it every Monday and Thursday against a floor of $3 back for every $1 in ads. A tired ad gets swapped within 24 hours.</p>
      <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">The store averages ~$30K/mo with ads running on $2K to $3K in spend.</p>
    </aside>
  );
}

function FitCalendar({ answers, utm, bookingNotes, sourceNotes }: { answers: Answers; utm: Record<string, string>; bookingNotes: string; sourceNotes: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cancelled = false;
    const mount = () => {
      const calendly = (window as typeof window & { Calendly?: { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void } }).Calendly;
      if (!cancelled && calendly && box.current && !box.current.querySelector("iframe")) calendly.initInlineWidget({ url: calendlyUrl(answers, utm, bookingNotes, sourceNotes), parentElement: box.current });
    };
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js"; script.async = true; script.onload = mount;
    document.body.appendChild(script); mount();
    // Calendly posts a message when someone books, so the Leak Review booking shows up in PostHog.
    const onMessage = (e: MessageEvent) => {
      let host = "";
      try { host = new URL(e.origin).hostname; } catch { return; }
      if (!/(^|\.)calendly\.com$/.test(host)) return;
      if ((e.data as { event?: string } | null)?.event === "calendly.event_scheduled") posthog.capture("leak_review_booked", { ...utm });
    };
    window.addEventListener("message", onMessage);
    return () => { cancelled = true; script.remove(); window.removeEventListener("message", onMessage); };
  }, [answers, utm, bookingNotes, sourceNotes]);
  return <div ref={box} className="mt-8 h-[800px] w-full min-w-0" aria-label="Leak Review booking calendar" />;
}

export function ApplyFlow() {
  const [state, setState] = useState<State>(serverState);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [checked, setChecked] = useState(false);
  const [botReset, setBotReset] = useState(0);
  const [token, setToken] = useState("");
  const onToken = useCallback((value: string) => setToken(value), []);
  const heading = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- restore saved progress after hydration
  useEffect(() => { setState(initialState()); setReady(true); }, []);
  const pendingEarly = state.step >= 3 && state.step <= 4 && Boolean(earlyDecision(state.answers));
  const needsBot = !state.outcome && (pendingEarly || state.step === 10);
  useEffect(() => { if (!ready) return; try { sessionStorage.setItem(APPLICATION_STORE_KEY, JSON.stringify(state)); } catch { /* keep component state */ } }, [state, ready]);
  useEffect(() => { if (!ready) return; heading.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); }, [state.step, state.outcome, ready]);

  const update = (patch: Partial<Answers>) => { setError(""); setState((s) => ({ ...s, answers: { ...s.answers, ...patch } })); };
  const submit = async () => {
    try { validateApplication(state.answers); } catch (e) { setError(e instanceof Error ? e.message : "Please check your answers."); return; }
    if (!token) { setError("Please complete the spam check and try again."); return; }
    setBusy(true); setError("");
    const { data, error: err } = await invokeFunction<Outcome>("apply-submit", { action: "submit", answers: state.answers, src: state.src, mc: state.mc || undefined, utm: state.utm, turnstile_token: token, submission_key: state.submissionKey, access_token: state.accessToken });
    setBusy(false);
    if (!data?.id) { setError(err ?? "We couldn't save your application. Please try again."); setBotReset((v) => v + 1); return; }
    // Link this visit to the applicant (email is the only stable id on a site with no login), then record the result.
    const email = state.answers.email.trim().toLowerCase();
    if (email) posthog.identify(email, { email, name: state.answers.name.trim(), business: state.answers.business.trim() });
    posthog.capture("apply_submitted", { src: state.src, route: data.route, early_exit: pendingEarly, step: state.step, ...state.utm });
    setState((s) => ({ ...s, outcome: data }));
  };
  const next = () => {
    const issue = stepError(state.answers, state.step);
    if (issue) { setError(issue); return; }
    if (pendingEarly || state.step === 10) { void submit(); return; }
    posthog.capture(state.step === 0 ? "apply_started" : "apply_step_completed", { step: state.step, src: state.src });
    setError(""); setState((s) => ({ ...s, step: s.step + 1 }));
  };
  const subscribe = async () => {
    if (!checked || !state.outcome || busy) return;
    setBusy(true); setError("");
    const { data, error: err } = await invokeFunction<{ subscribed: boolean }>("apply-submit", { action: "subscribe", id: state.outcome.id, access_token: state.accessToken, newsletter_opt_in: true });
    setBusy(false);
    if (!data?.subscribed) setError(err ?? "Newsletter signup failed. Please try again.");
    else { posthog.capture("apply_newsletter_subscribed", { src: state.src }); setState((s) => ({ ...s, subscribed: true })); }
  };
  const firstName = state.answers.name.trim().split(/\s+/)[0];
  const o = state.outcome;

  return (
    <div className={cx(o?.route === "fit" ? "max-w-3xl" : "max-w-xl", "mx-auto outline-none")} tabIndex={-1} ref={heading}>
      {!o && state.step === 0 && (
        <div className="py-6 text-center">
          <p className="mx-auto mb-10 max-w-lg text-lg text-muted">Answer like you would on a call with me. The more specific you are, the more useful our time together will be.</p>
          <Button size="lg" onClick={() => setState((s) => ({ ...s, step: 1 }))} disabled={!ready}>Start</Button>
          <PaidAdsProof />
        </div>
      )}
      {!o && state.step > 0 && (
        <>
          <div className="mb-8">
            <p className="mb-3 text-sm text-muted">{state.step} of 10</p>
            <progress aria-label="Application progress" max={10} value={state.step} className="h-1 w-full [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-primary" />
          </div>
          {state.step > 1 && <Button variant="ghost" className="mb-5" disabled={busy} onClick={() => { setError(""); setState((s) => ({ ...s, step: s.step - 1 })); }}>← Back</Button>}
          <form onSubmit={(e) => { e.preventDefault(); next(); }}>
            <input type="hidden" name="mc" value={state.mc} />
            <fieldset disabled={busy}><Questions step={state.step} answers={state.answers} setAnswers={update} /></fieldset>
            {needsBot && <BotCheck onToken={onToken} resetKey={botReset} />}
            {error && <p role="alert" className="mt-5 text-primary">{error}</p>}
            <Button type="submit" size="lg" className="mt-8 w-full" disabled={busy}>{busy ? "Saving your answers" : state.step === 10 ? "See my result" : "Continue"}</Button>
          </form>
        </>
      )}
      {o && (
        <>
          {o.result && !o.early && (
            <article className="mb-10 tbg-card p-6 md:p-8">
              <p className="mb-3 text-sm text-muted">Your top leak</p>
              <p className="mb-5 font-display text-3xl md:text-4xl">{o.result.topLeak}</p>
              <p className="text-lg leading-relaxed">{o.result.line}</p>
              <p className="mt-5 text-sm text-muted">Your numbers, from your answers.</p>
            </article>
          )}
          <h2 className="mb-6 text-[2.25rem] leading-tight md:text-[3rem]">{o.route === "fit" ? "You're a fit. Pick a time for your Leak Review." : o.route === "review" ? `Thanks, ${firstName}. I'll take it from here.` : `Thanks for taking the time, ${firstName}.`}</h2>
          <p className="text-lg text-muted">{o.route === "fit" ? "It's a free first conversation about how your business runs, where work waits on you, and what to build first." : o.route === "review" ? "I read every application myself. I'll look at your answers and email you about next steps." : "From your answers, a Leak Review isn't the right next step yet. The Build is made for established service businesses with a team behind them."}</p>
          {o.route === "fit" ? <FitCalendar answers={state.answers} utm={state.utm} bookingNotes={o.booking_notes} sourceNotes={o.source_notes} /> : (
            <div className="mt-10 border-t border-line pt-8">
              {state.subscribed ? <p role="status">You&apos;re in. Watch your inbox.</p> : (
                <>
                  <label className="flex items-start gap-3"><input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[var(--tone-primary)]" /><span>Send me Ops &amp; Om, my weekly newsletter on systems, AI and running a business that doesn&apos;t run on you.</span></label>
                  <Button className="mt-5" disabled={!checked || busy} onClick={subscribe}>Subscribe</Button>
                </>
              )}
              {error && <p role="alert" className="mt-4 text-primary">{error}</p>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
