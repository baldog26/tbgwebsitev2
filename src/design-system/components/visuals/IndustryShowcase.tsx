"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cx } from "../../primitives";
import { DarkFrame } from "./DarkFrame";
import { defaultIndustryIndex, industries, industryImage, type Industry } from "./industries";
import "./industries.css";

/** Blueprint mini map for one industry. Swapping industries crossfades from the previous map. */
function IndustryGraphic({ id, eager }: { id: string; eager?: boolean }) {
  const [current, setCurrent] = useState(id);
  const [ghost, setGhost] = useState<string | null>(null);
  if (current !== id) {
    setGhost(current);
    setCurrent(id);
  }
  useEffect(() => {
    if (!ghost) return;
    const timer = window.setTimeout(() => setGhost(null), 340);
    return () => window.clearTimeout(timer);
  }, [ghost, current]);

  return (
    <div className="tbg-ind-frame overflow-hidden rounded-sm border border-line bg-surface">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {ghost && <img src={industryImage(ghost)} alt="" aria-hidden width={1120} height={660} decoding="async" className="tbg-ind-ghost block aspect-[56/33] w-full" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={current} src={industryImage(current)} alt="" aria-hidden width={1120} height={660} decoding="async" loading={eager ? "eager" : "lazy"} className="tbg-ind-current block aspect-[56/33] w-full" />
    </div>
  );
}

function IndustryContent({ industry, applyHref }: { industry: Industry; applyHref: string }) {
  return (
    <>
      {industry.tags && (
        <p className="mb-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-accent">
          {industry.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </p>
      )}
      <div className="space-y-4">
        {industry.sentences.map((s) => <p key={s} className="max-w-[65ch] leading-[1.65] text-muted md:text-lg">{s}</p>)}
      </div>
      <p className="mt-7 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        {industry.slug && (
          <Link href={`/industries/${industry.slug}`} className="inline-flex min-h-10 items-center gap-2 text-accent hover:underline underline-offset-4">
            How we work with {industry.name.toLowerCase()} <ArrowRight aria-hidden className="size-4" />
          </Link>
        )}
        <Link href={applyHref} className="inline-flex min-h-10 items-center gap-2 text-accent hover:underline underline-offset-4">
          Find the leaks in yours <ArrowRight aria-hidden className="size-4" />
        </Link>
      </p>
    </>
  );
}

/**
 * "Industries we serve": vertical tabs with an animated mini map on desktop,
 * an accordion under the same map on mobile. Ported from HomeIndustries on the Lovable site.
 */
export function IndustryShowcase({ applyHref }: { applyHref: string }) {
  const [active, setActive] = useState(defaultIndustryIndex);
  const [open, setOpen] = useState<number | null>(defaultIndustryIndex);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const selected = industries[active] ?? industries[0]!;

  const select = (index: number) => {
    setActive(index);
    setOpen(index);
  };

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const n = industries.length;
    const next = event.key === "ArrowDown" ? (index + 1) % n : event.key === "ArrowUp" ? (index - 1 + n) % n : event.key === "Home" ? 0 : event.key === "End" ? n - 1 : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="hidden gap-12 md:grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div role="tablist" aria-label="Industries" aria-orientation="vertical" className="flex flex-col">
          {industries.map((industry, index) => (
            <button
              key={industry.id}
              ref={(el) => { tabs.current[index] = el; }}
              type="button"
              role="tab"
              id={`industry-tab-${industry.id}`}
              aria-controls="industry-panel"
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(e) => onKey(e, index)}
              className={cx(
                "min-h-12 border-l-2 px-4 py-3 text-left text-base transition-colors hover:bg-accent/5 hover:text-accent",
                active === index ? "border-accent bg-accent/5 text-accent" : "border-transparent text-muted",
              )}
            >
              {industry.name}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="industry-panel" aria-labelledby={`industry-tab-${selected.id}`} tabIndex={0} className="min-w-0 focus-visible:outline-2">
          <DarkFrame><IndustryGraphic id={selected.id} eager /></DarkFrame>
          <h3 className="mb-5 mt-6 text-[1.5rem] leading-snug text-accent">{selected.name}</h3>
          <IndustryContent industry={selected} applyHref={applyHref} />
        </div>
      </div>

      <div className="md:hidden">
        <DarkFrame className="mb-6"><IndustryGraphic id={selected.id} /></DarkFrame>
        <ul className="border-b border-line">
          {industries.map((industry, index) => {
            const isOpen = open === index;
            return (
              <li key={industry.id} className="border-t border-line">
                <h3 className="font-sans text-base font-normal tracking-normal">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`industry-acc-${industry.id}`}
                    id={`industry-acc-btn-${industry.id}`}
                    onClick={() => { setOpen(isOpen ? null : index); setActive(index); }}
                    className={cx("flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left font-display text-[1.0625rem]", isOpen ? "text-accent" : "text-fg")}
                  >
                    {industry.name}
                    <ChevronDown aria-hidden className={cx("size-4 shrink-0 transition-transform", isOpen && "rotate-180")} />
                  </button>
                </h3>
                {isOpen && (
                  <div id={`industry-acc-${industry.id}`} role="region" aria-labelledby={`industry-acc-btn-${industry.id}`} className="tbg-ind-panel pb-7 pt-1">
                    <IndustryContent industry={industry} applyHref={applyHref} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
