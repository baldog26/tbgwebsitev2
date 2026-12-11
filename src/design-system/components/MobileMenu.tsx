"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Wraps the server-rendered <details> menu: closes it when a link is tapped, when the
 * route changes, on Escape, or on a tap outside. Without JS it still opens and closes.
 */
export function MobileMenu({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => { if (ref.current) ref.current.open = false; }, [pathname]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = () => { el.open = false; };
    const onClick = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("a")) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onOutside = (e: MouseEvent) => { if (el.open && !el.contains(e.target as Node)) close(); };
    el.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onOutside);
    return () => { el.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); document.removeEventListener("click", onOutside); };
  }, []);
  return <details ref={ref} className={className}>{children}</details>;
}
