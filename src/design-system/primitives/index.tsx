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
  const pad = { sm: "py-10 md:py-14", md: "py-14 md:py-20", lg: "py-20 md:py-28", hero: "pt-32 pb-16 md:pt-44 md:pb-24" }[spacing];
  return <As id={id} data-tone={tone} aria-labelledby={labelledBy} className={cx(pad, className)}>{children}</As>;
}

const headingSize = {
  display: "text-[2.5rem] leading-[1.06] md:text-[4.25rem]",
  h1: "text-[2.25rem] leading-[1.1] md:text-[3.5rem]",
  h2: "text-[1.875rem] leading-[1.15] md:text-[2.75rem]",
  h3: "text-[1.25rem] leading-[1.3] md:text-[1.5rem]",
  h4: "text-lg leading-snug",
} as const;

/** Semantic level and visual size are separate so the outline stays correct. */
export function Heading({
  level, size, id, accent, className, children,
}: { level: 1 | 2 | 3 | 4; size?: keyof typeof headingSize; id?: string; accent?: boolean; className?: string; children: ReactNode }) {
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";
  const visual = size ?? (["h1", "h2", "h3", "h4"] as const)[level - 1];
  return <Tag id={id} className={cx(headingSize[visual!], accent && "text-accent", className)}>{children}</Tag>;
}

export function Text({ size = "md", muted, className, children, as: As = "p" }: { size?: "sm" | "md" | "lg"; muted?: boolean; className?: string; children: ReactNode; as?: ElementType }) {
  const s = { sm: "text-sm leading-relaxed", md: "text-base md:text-lg leading-[1.65]", lg: "text-lg md:text-xl leading-[1.6]" }[size];
  return <As className={cx(s, muted ? "text-muted" : "text-fg/90", "max-w-[65ch]", className)}>{children}</As>;
}

/** Small uppercase label with a primary rule above it. */
export function Eyebrow({ align = "left", className, children }: { align?: "left" | "center"; className?: string; children: ReactNode }) {
  return (
    <p className={cx("mb-5 text-eyebrow font-medium uppercase tracking-[0.22em] text-accent", align === "center" && "text-center", className)}>
      <span aria-hidden className={cx("mb-4 block h-px w-10 bg-primary", align === "center" && "mx-auto")} />
      {children}
    </p>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost";
const buttonClass = (variant: ButtonVariant, size: "md" | "lg") => cx(
  "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors duration-150 focus-visible:outline-2",
  size === "lg" ? "min-h-14 px-7 text-base" : "min-h-11 px-5 text-sm",
  variant === "primary" && "bg-primary-fill text-on-primary hover:brightness-90",
  variant === "secondary" && "border border-fg/40 text-fg hover:border-fg",
  variant === "ghost" && "text-accent underline-offset-4 hover:underline px-0 min-h-0",
);

export function ButtonLink({ href, variant = "primary", size = "md", className, children, ...rest }: { href: string; variant?: ButtonVariant; size?: "md" | "lg"; className?: string; children: ReactNode } & Omit<ComponentPropsWithoutRef<"a">, "href">) {
  const external = /^https?:\/\//.test(href);
  if (external) return <a href={href} className={cx(buttonClass(variant, size), className)} rel="noopener" {...rest}>{children}</a>;
  return <Link href={href} className={cx(buttonClass(variant, size), className)} {...rest}>{children}</Link>;
}

export function Button({ variant = "primary", size = "md", className, ...rest }: { variant?: ButtonVariant; size?: "md" | "lg" } & ComponentPropsWithoutRef<"button">) {
  return <button className={cx(buttonClass(variant, size), "disabled:opacity-50 disabled:cursor-not-allowed", className)} {...rest} />;
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx("inline-flex items-center rounded-sm border border-line px-2.5 py-1 text-xs uppercase tracking-[0.14em] text-muted", className)}>{children}</span>;
}

export function Arrow() {
  return <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Grid({ cols = 3, className, children }: { cols?: 2 | 3 | 4; className?: string; children: ReactNode }) {
  const c = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return <div className={cx("grid gap-5 md:gap-6", c, className)}>{children}</div>;
}
