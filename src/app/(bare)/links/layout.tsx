import { Fraunces } from "next/font/google";

// The original /links page sets its name and tagline in Fraunces. Loaded here only, so the rest of the site doesn't pay for it.
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });

export default function LinksLayout({ children }: { children: React.ReactNode }) {
  return <div className={fraunces.variable}>{children}</div>;
}
