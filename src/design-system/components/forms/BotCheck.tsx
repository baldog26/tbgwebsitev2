"use client";
import { useEffect, useRef } from "react";

/** Cloudflare Turnstile, ported from the Lovable site. The site key is public; the secret stays server-side. */
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAFfb2YkFE2HIHOp4";

type Turnstile = { render: (el: HTMLElement, opts: Record<string, unknown>) => string; remove: (id: string) => void };
declare global { interface Window { turnstile?: Turnstile } }

export function BotCheck({ onToken, resetKey, theme = "dark" }: { onToken: (token: string) => void; resetKey: number; theme?: "dark" | "light" }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cancelled = false;
    let widget: string | undefined;
    const render = () => {
      if (cancelled || !box.current || !window.turnstile || widget) return;
      widget = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY, appearance: "interaction-only", execution: "render", theme,
        callback: onToken, "error-callback": () => onToken(""), "expired-callback": () => onToken(""), "timeout-callback": () => onToken(""),
      });
    };
    if (!document.querySelector('script[src*="challenges.cloudflare.com/turnstile"]')) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      document.head.appendChild(script);
    }
    render();
    const interval = window.setInterval(render, 200);
    return () => { cancelled = true; clearInterval(interval); if (widget && window.turnstile) window.turnstile.remove(widget); onToken(""); };
  }, [onToken, resetKey, theme]);
  return <div ref={box} className="mt-2 min-h-2" />;
}
