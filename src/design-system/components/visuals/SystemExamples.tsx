"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Check, Mail, UserRound } from "lucide-react";
import { cx } from "../../primitives";
import { DarkFrame } from "./DarkFrame";
import { systemExamples } from "./system-examples";
import { SystemVisuals } from "./SystemVisuals";
import "./system-workspaces.css";

/**
 * Tabbed system examples for the homepage ("Operations rebuilt as software"), ported from HomeWorkflow.
 * Every panel's text is in the HTML; only the active panel mounts its interactive sample workspace.
 * The first example's heading keeps the id `sample-heading` from the earlier homepage.
 */
export function SystemExamples() {
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver((items) => {
      if (items.some((i) => i.isIntersecting)) { setEntered(true); observer.disconnect(); }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const select = (index: number, focus = false) => {
    setActive(index);
    const tab = tabs.current[index];
    if (!tab) return;
    if (focus) tab.focus({ preventScroll: true });
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const n = systemExamples.length;
    const next = event.key === "ArrowRight" ? (index + 1) % n : event.key === "ArrowLeft" ? (index - 1 + n) % n : event.key === "Home" ? 0 : event.key === "End" ? n - 1 : null;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  };

  return (
    <div ref={root} className="tbg-vis">
      <div role="tablist" aria-label="Workflow examples" className="-mx-6 flex gap-1 overflow-x-auto border-b border-line px-6 sm:mx-0 sm:px-0">
        {systemExamples.map((example, index) => (
          <button
            key={example.kind}
            ref={(el) => { tabs.current[index] = el; }}
            type="button"
            role="tab"
            id={`workflow-tab-${index}`}
            aria-controls={`workflow-panel-${index}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(e) => onKey(e, index)}
            className={cx(
              "min-h-12 shrink-0 border-b-2 px-4 py-3 text-sm transition-colors hover:bg-primary/5 hover:text-accent",
              active === index ? "border-primary bg-primary/5 text-accent" : "border-transparent text-muted",
            )}
          >
            {example.name}
          </button>
        ))}
      </div>
      <p id="system-sample-disclosure" className="mb-8 mt-5 text-xs text-muted">Example with sample data. Not a real client.</p>
      {systemExamples.map((example, index) => {
        const isActive = active === index;
        return (
          <div
            key={example.kind}
            role="tabpanel"
            id={`workflow-panel-${index}`}
            aria-labelledby={`workflow-tab-${index}`}
            aria-describedby="system-sample-disclosure"
            hidden={!isActive}
            tabIndex={0}
            className="focus-visible:outline-2"
          >
            <div className="mb-7">
              <h3 id={index === 0 ? "sample-heading" : `system-${example.kind}-heading`} className="mb-3 text-[1.375rem] leading-snug md:text-[1.625rem]">{example.title}</h3>
              <p className="max-w-3xl text-sm leading-relaxed text-muted md:text-base">{example.problem}</p>
            </div>
            {isActive && <DarkFrame><SystemVisuals kind={example.kind} /></DarkFrame>}
            <div className="mt-7 grid items-start gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
              <div className="min-w-0">
                <p className="mt-6 rounded-xl border border-line bg-surface/60 p-4 text-sm leading-relaxed text-muted">{example.benefit}</p>
                <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
                  {example.stats.map(([label, value]) => <div key={label}><dt className="mb-2 text-xs text-muted">{label}</dt><dd className="text-base font-medium">{value}</dd></div>)}
                </dl>
                <p className="mt-6"><Link href={example.service.href} className="inline-flex min-h-10 items-center gap-2 text-sm text-accent underline-offset-4 hover:underline">{example.service.label} <ArrowRight aria-hidden className="size-4" /></Link></p>
              </div>
              <div className="min-w-0">
                <p className="mb-3 text-sm font-medium">Here&apos;s what happens</p>
                <ol className={entered && isActive ? "tbg-sys-timeline-entered" : undefined}>
                  {example.events.map((event, i) => {
                    const Icon = event.tag === "AI" ? Mail : event.tag === "Person" ? UserRound : Check;
                    return (
                      <li key={`${event.time}-${i}`} className="tbg-sys-row grid grid-cols-[20px_1fr_auto] gap-x-3 gap-y-2 border-b border-line py-4 last:border-0">
                        <time className="col-start-2 text-xs tabular-nums text-muted">{event.time}</time>
                        <Icon aria-hidden className="col-start-1 row-start-2 mt-1 size-4 text-muted" />
                        <p className="col-span-2 col-start-2 text-sm leading-relaxed">{event.text}</p>
                        <span className="col-start-3 row-start-1 text-xs text-accent">{event.tag}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
