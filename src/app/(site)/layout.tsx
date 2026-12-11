import { Footer } from "@/design-system/components/Footer";
import { Header } from "@/design-system/components/Header";

/** Marketing pages: full header and footer. Landing pages (Desk, Links) use their own layout group. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
