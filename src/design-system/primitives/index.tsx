import Link from "next/link";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

export type Tone = "dark" | "dark-alt" | "light" | "tint" | "accent";

/** Width-constrained wrapper. "site" for layout, "reading" for long text. */
export function Container({ size = "site", className, children }: { size?: "site" | "reading" | "full"; className?: string; children: ReactNode }) {
  const max = size === "site" ? "max-w-(--container-site)" : size === "reading" ? "max-w-(--container-reading)" : "";
  return <div className={cx("mx-auto w-full px-6", max, className)}>{children}</div>;
}

/** Page band. Tone switches the semantic color variables for everything inside. */
export function Section({
  tone = "dark", spacing = "lg", id, className, children, as: As = "section", labelledBy,
}: { tone?: Tone; spacing?: "sm" | "md" | "lg" | "hero"; id?: string; className?: string; children: ReactNode; as?: ElementType; labelledBy?: string }) {
  const pad = { sm: "py-10 md:py-14", md: "py-16 md:py-24", lg: "py-24 md:py-36", hero: "pt-32 pb-20 md:pt-48 md:pb-28" }[spacing];
  const ambient = spacing === "hero" && (tone === "dark" || tone === "dark-alt");
  return <As id={id} data-tone={tone} aria-labelledby={labelledBy} className={cx(pad, ambient && "tbg-hero", className)}>{children}</As>;
}

const headingSize = {
  display: "text-[2.75rem] leading-[1.02] md:text-[5rem]",
  h1: "text-[2.5rem] leading-[1.05] md:text-[3.75rem]",
  h2: "text-[2rem] leading-[1.08] md:text-[3rem]",
  h3: "text-[1.375rem] leading-[1.25] md:text-[1.625rem]",
  h4: "text-lg leading-snug",
} as const;

/** Turns "*words*" in a heading string into accent-colored words. Other children pass through. */
function withAccents(children: ReactNode): ReactNode {
  if (typeof children !== "string" || !children.includes("*")) return children;
  return children.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? <em key={i} className="accent-word">{part.slice(1, -1)}</em> : part,
  );
}

/** Semantic level and visual size are separate so the outline stays correct. */
export function Heading({
  level, size, id, className, children,
}: { level: 1 | 2 | 3 | 4; size?: keyof typeof headingSize; id?: string; /** @deprecated headings now use *accent words*; kept so old call sites compile. */ accent?: boolean; className?: string; children: ReactNode }) {
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";
  const visual = size ?? (["h1", "h2", "h3", "h4"] as const)[level - 1];
  return <Tag id={id} className={cx(headingSize[visual!], className)}>{withAccents(children)}</Tag>;
}

export function Text({ size = "md", muted, className, children, as: As = "p" }: { size?: "sm" | "md" | "lg"; muted?: boolean; className?: string; children: ReactNode; as?: ElementType }) {
  const s = { sm: "text-sm leading-relaxed", md: "text-base md:text-lg leading-[1.65]", lg: "text-lg md:text-xl leading-[1.6]" }[size];
  return <As className={cx(s, muted ? "text-muted" : "text-fg/90", "max-w-[65ch]", className)}>{children}</As>;
}

/** Small pill label above a section heading: a primary dot and uppercase text. */
export function Eyebrow({ align = "left", className, children }: { align?: "left" | "center"; className?: string; children: ReactNode }) {
  return (
    <p className={cx("mb-6 flex", align === "center" && "justify-center", className)}>
      <span className="tbg-chip inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[0.6875rem] font-medium uppercase leading-none tracking-[0.16em] text-muted">
        <span aria-hidden className="size-1.5 rounded-full bg-primary" />
        {children}
      </span>
    </p>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost";
const buttonClass = (variant: ButtonVariant, size: "md" | "lg") => cx(
  "group/btn inline-flex items-center justify-center gap-2 font-medium transition-[background-color,border-color,filter] duration-200 ease-out focus-visible:outline-2 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5",
  variant !== "ghost" && "rounded-full",
  size === "lg" ? "min-h-14 px-8 text-base" : "min-h-11 px-6 text-sm",
  variant === "primary" && "bg-primary-fill text-on-primary hover:brightness-90",
  variant === "secondary" && "border border-fg/25 text-fg hover:border-fg/60 hover:bg-fg/5",
  variant === "ghost" && "text-accent underline-offset-4 hover:underline px-0 min-h-0",
);

export function ButtonLink({ href, variant = "primary", size = "md", className, children, ...rest }: { href: string; variant?: ButtonVariant; size?: "md" | "lg"; className?: string; children: ReactNode } & Omit<ComponentPropsWithoutRef<"a">, "href">) {
  const external = /^(https?:\/\/|mailto:)/.test(href);
  if (external) return <a href={href} className={cx(buttonClass(variant, size), className)} {...(href.startsWith("http") ? { rel: "noopener" } : {})} {...rest}>{children}</a>;
  return <Link href={href} className={cx(buttonClass(variant, size), className)} {...rest}>{children}</Link>;
}

export function Button({ variant = "primary", size = "md", className, ...rest }: { variant?: ButtonVariant; size?: "md" | "lg" } & ComponentPropsWithoutRef<"button">) {
  return <button className={cx(buttonClass(variant, size), "disabled:opacity-50 disabled:cursor-not-allowed", className)} {...rest} />;
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("inline-flex items-center rounded-full border border-line px-3 py-1 text-[0.6875rem] uppercase tracking-[0.14em] text-muted", className)}>{children}</span>;
}

export function Arrow() {
  return <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Grid({ cols = 3, className, children }: { cols?: 2 | 3 | 4; className?: string; children: ReactNode }) {
  const c = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return <div className={cx("grid gap-5 md:gap-6", c, className)}>{children}</div>;
}
