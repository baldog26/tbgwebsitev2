"use client";

import { applySearchFromHref } from "@/lib/leakReview/application";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Button } from "../../primitives";
import { ApplyFlow } from "./ApplyFlow";

const OPEN_EVENT = "tbg-open-apply";

/** Reopens the application on /apply after it has been closed. */
export function OpenApplyButton({ children }: { children: string }) {
  return <Button size="lg" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>{children}</Button>;
}

function focusable(dialog: HTMLElement) {
  return [...dialog.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex='-1'])")];
}

function ApplyDialog({ search, onClose }: { search: string; onClose: () => void }) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  useEffect(() => {
    const root = document.getElementById("site-content");
    const dialog = dialogRef.current;
    root?.setAttribute("inert", "");
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const nodes = dialog ? focusable(dialog) : [];
    (nodes[0] ?? dialog)?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); onCloseRef.current(); return; }
      if (event.key !== "Tab" || !dialog) return;
      const items = focusable(dialog);
      if (!items.length) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root?.removeAttribute("inert");
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="flex max-h-[100dvh] w-full flex-col overflow-hidden bg-bg outline-none sm:max-h-[min(92dvh,960px)] sm:max-w-3xl sm:rounded-2xl sm:border sm:border-line sm:shadow-card"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 md:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Ops &amp; Om Leak Review</p>
            <h2 id={titleId} className="mt-1 font-display text-2xl leading-tight">Apply for a Leak Review</h2>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-xl leading-none hover:border-fg/50">×</button>
        </div>
        <div data-apply-scroll className="min-h-0 flex-1 overflow-y-auto px-5 py-6 md:px-8">
          <ApplyFlow search={search} />
        </div>
      </div>
    </div>
  );
}

/** Opens the Leak Review application over the current page, and on /apply itself. */
export function ApplyModal() {
  const pathname = usePathname();
  const params = useSearchParams();
  const [picked, setPicked] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const routeSearch = pathname === "/apply" ? `?${params.toString()}` : null;
  const open = picked !== null || (routeSearch !== null && !dismissed);
  const search = picked ?? routeSearch ?? "";

  const close = useCallback(() => {
    if (pathname === "/apply") setDismissed(true);
    setPicked(null);
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      const search = applySearchFromHref(href, window.location.origin);
      if (search === null) return;
      event.preventDefault();
      event.stopPropagation();
      document.querySelectorAll("details[open]").forEach((node) => node.removeAttribute("open"));
      setDismissed(false);
      setPicked(search);
    };
    const reopen = () => setDismissed(false);
    document.addEventListener("click", onClick, true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  if (!open) return null;
  return <ApplyDialog key={search} search={search} onClose={close} />;
}
