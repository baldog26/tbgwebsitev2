import type { ReactNode } from "react";
import { cx } from "../../primitives";
import "./visuals.css";

/** Dark rounded frame for product visuals. Sets the dark tone so everything inside reads dark on any band. */
export function DarkFrame({ children, className }: { children: ReactNode; className?: string }) {
  return <div data-tone="dark" className={cx("tbg-vis tbg-dark-frame min-w-0", className)}>{children}</div>;
}
