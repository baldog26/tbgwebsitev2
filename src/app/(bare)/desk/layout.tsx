import { Archivo } from "next/font/google";
import "./_components/desk.css";

// Route-only Archivo, as on the original Desk pages.
const archivo = Archivo({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-archivo", display: "swap" });

export default function DeskLayout({ children }: { children: React.ReactNode }) {
  return <div className={archivo.variable}>{children}</div>;
}
