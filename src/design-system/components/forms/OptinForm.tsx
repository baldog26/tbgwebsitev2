"use client";
import { useRouter } from "next/navigation";
import { useCallback, useId, useRef, useState, type FormEvent } from "react";
import posthog from "posthog-js";
import { Button } from "../../primitives";
import { BotCheck } from "./BotCheck";

const fieldClass = "w-full min-h-12 rounded-xl border border-line bg-bg px-4 text-fg placeholder:text-muted focus:border-primary focus:outline-none";

/**
 * Name + email opt-in shared by Desk, Quiet Leads and the newsletter page.
 * Same behavior as the Lovable forms: Turnstile token, one automatic retry with a fresh token, then redirect.
 */
export function OptinForm({ list, src, submitLabel, next, consent, theme = "dark" }: {
  list: "desk" | "quiet-leads" | "newsletter"; src: string; submitLabel: string; next?: string; consent: string; theme?: "dark" | "light";
}) {
  const router = useRouter();
  const id = useId();
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const tokenRef = useRef("");
  const waiters = useRef<((v: string) => void)[]>([]);
  const onToken = useCallback((value: string) => {
    tokenRef.current = value; setToken(value);
    if (value) { const w = waiters.current; waiters.current = []; w.forEach((r) => r(value)); }
  }, []);
  const resetWidget = () => { tokenRef.current = ""; setToken(""); setResetKey((k) => k + 1); };
  const nextToken = () => new Promise<string>((resolve) => {
    const timer = window.setTimeout(() => resolve(""), 30000);
    waiters.current.push((v) => { clearTimeout(timer); resolve(v); });
  });

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (sending || !tokenRef.current) return;
    setSending(true); setError("");
    const send = async (turnstile_token: string) => {
      const res = await fetch("/api/optin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ list, first_name: firstName, email, src, turnstile_token }) });
      return (await res.json().catch(() => ({ success: false }))) as { success: boolean };
    };
    let ok = false;
    try {
      let result = await send(tokenRef.current);
      if (!result.success) { resetWidget(); const fresh = await nextToken(); if (fresh) result = await send(fresh); }
      ok = result.success;
    } catch { ok = false; }
    if (!ok) { setError("Something went wrong. Please try again."); resetWidget(); setSending(false); return; }
    // The server records "optin_submitted"; here we only tie this browser to the subscriber's email.
    const address = email.trim().toLowerCase();
    if (address) posthog.identify(address, { email: address, first_name: firstName.trim() });
    if (next) { router.push(next); return; }
    setDone(true); setSending(false);
  }

  if (done) return <p role="status" className="text-lg">You&apos;re in. Watch your inbox.</p>;
  return (
    <form onSubmit={submit} className="space-y-4" aria-describedby={`${id}-consent`}>
      <div className="space-y-2">
        <label htmlFor={`${id}-name`} className="block text-sm">First name</label>
        <input id={`${id}-name`} name="first_name" autoComplete="given-name" required maxLength={80} value={firstName} onChange={(e) => setFirstName(e.target.value)} className={fieldClass} />
      </div>
      <div className="space-y-2">
        <label htmlFor={`${id}-email`} className="block text-sm">Email</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} />
      </div>
      <BotCheck onToken={onToken} resetKey={resetKey} theme={theme} />
      <Button type="submit" size="lg" className="w-full" disabled={sending || !token}>{sending ? "Sending..." : !token ? "Verifying..." : submitLabel}</Button>
      {error && <p role="alert" className="text-sm text-primary">{error}</p>}
      <p id={`${id}-consent`} className="text-xs text-muted">{consent}</p>
    </form>
  );
}
