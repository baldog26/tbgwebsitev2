import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import { site } from "@/content/site";
import { JsonLd, organizationLd, personLd, websiteLd } from "@/lib/seo/jsonld";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.brand,
  authors: [{ name: site.founder.name, url: `${site.url}/about` }],
  creator: site.founder.name,
  publisher: site.legalName,
  formatDetection: { telephone: false, email: false, address: false },
  verification: { google: site.googleSiteVerification },
  icons: { icon: "/favicon.ico", apple: "/images/tbg-logo.png" },
  other: { "geo.region": "US-TX", "geo.placename": "Austin" },
};

export const viewport: Viewport = { themeColor: "#1a1a1a", colorScheme: "dark light" };

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? "x4laz5i5oa";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        {children}
        <JsonLd data={[organizationLd(), personLd(), websiteLd()]} />
        {CLARITY_ID && (
          <Script id="clarity" strategy="lazyOnload">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}</Script>
        )}
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
