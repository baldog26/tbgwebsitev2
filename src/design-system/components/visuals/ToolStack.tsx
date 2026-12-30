"use client";

import { useState } from "react";
import { cx } from "../../primitives";
import { isToolHighlighted, toolIndustryFilters, toolLogos, type ToolLogo } from "./tools";

function ToolTile({ tool, highlighted }: { tool: ToolLogo; highlighted: boolean }) {
  return (
    <li
      title={tool.name}
      data-highlighted={highlighted}
      className={cx(
        "flex h-14 min-w-0 items-center justify-center rounded-sm px-1.5 transition-opacity duration-200 sm:h-16",
        highlighted ? "opacity-100" : "opacity-25",
      )}
    >
      <span className={cx("flex h-9 w-full items-center justify-center", tool.lightSurface && "rounded-sm bg-sand-200 px-1.5")}>
        {tool.file ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/tools/${tool.file}`}
              alt={tool.name}
              width={tool.wordmark ? 88 : 32}
              height={32}
              loading="lazy"
              decoding="async"
              className={tool.wordmark ? "h-6 w-full max-w-24 object-contain" : "size-7 object-contain sm:size-8"}
            />
          </>
        ) : (
          <span className="text-xs font-medium">{tool.name}</span>
        )}
      </span>
    </li>
  );
}

/**
 * Dense logo grid of the tools we build in, with an industry filter that dims what doesn't apply.
 * Ported from HomeTools on the Lovable site; tighter grid and more tools. Use on a dark band.
 */
export function ToolStack({ className }: { className?: string }) {
  const [industry, setIndustry] = useState("all");
  // With a filter on, the tools that fit move to the front; the rest stay, dimmed.
  const lit = toolLogos.filter((t) => isToolHighlighted(t.name, industry));
  const ordered = industry === "all" ? toolLogos : [...lit, ...toolLogos.filter((t) => !lit.includes(t))];
  const active = lit.length;
  return (
    <div className={className}>
      <div className="-mx-6 mb-5 flex gap-1.5 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Show tools by industry">
        {toolIndustryFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={industry === filter.id}
            onClick={() => setIndustry(filter.id)}
            className={cx(
              "min-h-9 shrink-0 rounded-sm border px-3 py-1.5 text-left text-xs transition-colors",
              industry === filter.id ? "border-primary bg-primary/10 text-accent" : "border-line text-muted hover:border-fg/40 hover:text-fg",
            )}
          >
            {filter.name}
          </button>
        ))}
      </div>
      <ul aria-label="Tools and apps we build in" className="grid grid-cols-4 gap-1 sm:grid-cols-6 sm:gap-2 lg:grid-cols-10">
        {ordered.map((tool) => <ToolTile key={tool.name} tool={tool} highlighted={isToolHighlighted(tool.name, industry)} />)}
      </ul>
      <p className="mt-5 text-sm text-muted" aria-live="polite">
        {industry === "all" ? `${toolLogos.length} of the tools we build in.` : `${active} of these fit ${toolIndustryFilters.find((f) => f.id === industry)?.name.toLowerCase()}.`} Plus thousands more through APIs, custom code and webhooks.
      </p>
    </div>
  );
}
