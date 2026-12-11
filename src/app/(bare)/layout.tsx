/**
 * Landing pages that keep the original Lovable design exactly (Desk, Desk thanks, Links).
 * No site header or footer: each page brings its own shell, as on the old site.
 */
export default function BareLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
