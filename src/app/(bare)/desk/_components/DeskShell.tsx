import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

// Ported verbatim from the Lovable site (src/components/desk/DeskShell.tsx).
export default function DeskShell({ children, onSignup }: { children: ReactNode; onSignup?: MouseEventHandler<HTMLButtonElement> }) {
  return <div className="desk-page">
    <header className="desk-nav">
      <div className="desk-wide desk-nav-row"><Link href="/" aria-label="TBG home"><img src="/images/tbg-logo.png" alt="The Baldo Garza logo" className="desk-logo" /></Link>
        {onSignup && <button type="button" className="desk-btn-base desk-button desk-nav-button" onClick={onSignup}>GET THE PLAYBOOK</button>}
      </div>
    </header>
    <main id="main">{children}</main>
    <footer className="desk-footer">
      <div className="desk-wide desk-footer-row">
        <Link href="/" aria-label="TBG home"><img src="/images/tbg-logo.png" alt="The Baldo Garza logo" className="desk-logo" /></Link>
        <div><p>© 2026 TBG. This playbook is free educational material. Results vary by business.</p><Link href="/privacy">Privacy</Link></div>
      </div>
    </footer>
  </div>;
}
