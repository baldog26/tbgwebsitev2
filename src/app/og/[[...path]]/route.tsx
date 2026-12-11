import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { allRoutes } from "@/lib/seo/routes";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One 1200x630 share image per page, generated at build time from the page's own H1 and eyebrow. */
export function generateStaticParams() {
  return allRoutes().map((r) => ({ path: r.path === "/" ? ["home"] : r.path.split("/").filter(Boolean) }));
}

const font = (file: string) => readFile(path.join(process.cwd(), "src/app/og/fonts", file));

export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const segments = (await params).path ?? ["home"];
  const pagePath = segments.join("/") === "home" ? "/" : `/${segments.join("/")}`;
  const route = allRoutes().find((r) => r.path === pagePath);
  if (!route) return new Response("Not found", { status: 404 });
  const [display, sans, logo] = await Promise.all([
    font("Geist-Medium.ttf"),
    font("Inter-Medium.ttf"),
    readFile(path.join(process.cwd(), "public/images/tbg-logo.png")),
  ]);
  const title = route.ogTitle.length > 90 ? `${route.ogTitle.slice(0, 87)}...` : route.ogTitle;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "#1a1a1a", backgroundImage: "radial-gradient(ellipse at 80% 0%, rgba(218,74,41,0.28), transparent 60%)", color: "#e6e1d8", fontFamily: "Inter" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={`data:image/png;base64,${logo.toString("base64")}`} width={64} height={64} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontFamily: "Geist", letterSpacing: -0.5 }}>The Baldo Garza</span>
            <span style={{ fontSize: 18, letterSpacing: 4, textTransform: "uppercase", color: "#b8b2a7" }}>Automation &amp; Operations Systems</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", width: 64, height: 3, background: "#da4a29" }} />
          <span style={{ fontSize: 22, letterSpacing: 5, textTransform: "uppercase", color: "#e3603f" }}>{route.eyebrow}</span>
          <span style={{ fontSize: title.length > 60 ? 56 : 66, lineHeight: 1.04, fontFamily: "Geist", letterSpacing: -2.5, maxWidth: 1000 }}>{title}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#b8b2a7" }}>
          <span>thebaldogarza.com{route.path === "/" ? "" : route.path}</span>
          <span style={{ color: "#e6e1d8" }}>Apply for a Leak Review →</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Geist", data: display, weight: 500 }, { name: "Inter", data: sans, weight: 500 }] },
  );
}
