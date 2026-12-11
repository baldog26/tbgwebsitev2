"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { cx } from "../../primitives";
import { DarkFrame } from "./DarkFrame";
import { DEFAULT_OPERATING_MAP, operatingMaps } from "./operating-maps";
import "./visuals.css";
import "./operating-maps.css";

/** "What your map looks like": tabs of example operating maps with a stack and legend card. Ported from HomeOperatingMaps. */
export function OperatingMaps() {
  const [selected, setSelected] = useState(DEFAULT_OPERATING_MAP);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = Math.max(0, operatingMaps.findIndex((m) => m.id === selected));
  const active = operatingMaps[activeIndex]!;

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const n = operatingMaps.length;
    const next = event.key === "ArrowRight" ? (index + 1) % n : event.key === "ArrowLeft" ? (index - 1 + n) % n : event.key === "Home" ? 0 : event.key === "End" ? n - 1 : null;
    if (next === null) return;
    event.preventDefault();
    setSelected(operatingMaps[next]!.id);
    tabs.current[next]?.focus({ preventScroll: true });
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div className="tbg-vis">
      <div role="tablist" aria-label="Example operating maps" className="-mx-6 mb-6 flex gap-2 overflow-x-auto px-6 pb-2 sm:mx-0 sm:px-0">
        {operatingMaps.map((map, index) => (
          <button
            key={map.id}
            ref={(el) => { tabs.current[index] = el; }}
            type="button"
            role="tab"
            id={`opmap-tab-${map.id}`}
            aria-selected={selected === map.id}
            aria-controls={`opmap-panel-${map.id}`}
            tabIndex={selected === map.id ? 0 : -1}
            onClick={() => setSelected(map.id)}
            onKeyDown={(e) => onKey(e, index)}
            className={cx(
              "min-h-10 shrink-0 rounded-sm border px-4 text-sm transition-colors",
              selected === map.id ? "border-primary bg-primary/10 text-accent" : "border-line text-muted hover:text-fg",
            )}
          >
            {map.shortLabel}
          </button>
        ))}
      </div>
      <div className="tbg-opmap-panels">
        {operatingMaps.map((map, index) => {
          const isActive = selected === map.id;
          return (
            <div
              key={map.id}
              role="tabpanel"
              id={`opmap-panel-${map.id}`}
              aria-labelledby={`opmap-tab-${map.id}`}
              aria-hidden={!isActive}
              inert={!isActive}
              tabIndex={isActive ? 0 : -1}
              className={cx("tbg-opmap-panel grid items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,0.85fr)] lg:gap-8", isActive && "is-active")}
            >
              <DarkFrame>
                <div className="overflow-hidden rounded-sm border border-line bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={map.image} width={1600} height={900} loading={index === 0 ? "eager" : "lazy"} alt={`Example operating map for ${map.industry.toLowerCase()}, sample`} className="block h-auto w-full" />
                </div>
              </DarkFrame>
              <aside className="min-w-0 rounded-sm border border-line bg-surface p-6 md:p-8">
                <p className="mb-3 text-xs font-semibold uppercase text-accent">{String(index + 1).padStart(2, "0")} / Example map</p>
                <h3 className="mb-3 text-2xl leading-snug">{map.industry}</h3>
                <p className="text-sm leading-relaxed text-muted">{map.summary}</p>
                <div className="my-5 border-t border-line" />
                <p className="mb-2 text-[11px] uppercase tracking-wider text-muted">Sample stack</p>
                <p className="text-sm">{map.stack}</p>
                <div className="my-5 border-t border-line" />
                <p className="mb-3 text-[11px] uppercase tracking-wider text-muted">Node legend</p>
                <ul className="space-y-3 text-sm text-muted">
                  <li className="flex items-center gap-3"><span className="tbg-map-key tbg-map-key-person" aria-hidden />Person: approvals and decisions</li>
                  <li className="flex items-center gap-3"><span className="tbg-map-key tbg-map-key-auto" aria-hidden />Automated: connected tools</li>
                  <li className="flex items-center gap-3"><span className="tbg-map-key tbg-map-key-ai" aria-hidden />AI: triage and drafts</li>
                </ul>
                <p className="mt-6 border-t border-line pt-4 text-xs text-muted">Sample map. Every build is custom.</p>
              </aside>
            </div>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{active.industry}, {activeIndex + 1} of {operatingMaps.length}</p>
    </div>
  );
}
