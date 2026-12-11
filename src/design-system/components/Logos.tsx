import Image from "next/image";
import { cx } from "../primitives";

/** Client marks from the live site. Names are alt text; logos are decorative-adjacent proof, not links. */
export const clientLogos = [
  ["msw", "MSW"], ["digital-md", "Digital MD"], ["txb", "TXB"], ["heartline", "Heartline"], ["kg", "Kyle King"],
  ["cube", "Coaching program"], ["kamicare", "kamiCare"], ["encore-method", "The Encore Method"], ["sofe", "SOFE"], ["ja", "J|A"],
  ["school-of-doza", "School of Doza"], ["kim", "Dr. Kim"], ["nurse-doza", "Nurse Doza"], ["avanti", "Avanti Executive"],
  ["str-constructors", "STR Constructors"], ["everlywell", "Everlywell"], ["biohack-lab", "The Biohack Lab"], ["miesha-tate", "Miesha Tate"],
  ["shawn-wells", "Shawn Wells"], ["faith-ashenden", "That Healing Feeling with Faith Ashenden"], ["violet-fog", "The Violet Fog"],
] as const;

export function LogoMarquee() {
  const row = [...clientLogos, ...clientLogos];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul className="marquee flex w-max items-center gap-14 py-2" aria-label="Teams we have built systems for">
        {row.map(([file, name], i) => (
          <li key={`${file}-${i}`} aria-hidden={i >= clientLogos.length} className="shrink-0">
            <Image src={`/images/clients/${file}.png`} alt={i >= clientLogos.length ? "" : name} width={140} height={56} className="h-10 w-auto object-contain opacity-80 md:h-12" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export const toolLogos: Array<[string, string]> = [
  ["clickup.svg", "ClickUp"], ["hubspot.svg", "HubSpot"], ["n8n.svg", "n8n"], ["zapier.svg", "Zapier"], ["make.svg", "Make"], ["slack.svg", "Slack"],
  ["notion.svg", "Notion"], ["asana.svg", "Asana"], ["airtable.svg", "Airtable"], ["google.png", "Google Workspace"], ["microsoft.png", "Microsoft 365"], ["monday.png", "monday.com"],
  ["salesforce.svg", "Salesforce"], ["highlevel.png", "HighLevel"], ["calendly.svg", "Calendly"], ["zoom.svg", "Zoom"], ["shopify.svg", "Shopify"], ["stripe.svg", "Stripe"],
  ["quickbooks.svg", "QuickBooks"], ["klaviyo.svg", "Klaviyo"], ["circle.svg", "Circle"], ["kajabi.png", "Kajabi"], ["servicetitan.png", "ServiceTitan"], ["jobber.png", "Jobber"],
  ["procore.png", "Procore"], ["mindbody.png", "Mindbody"], ["simplepractice.png", "SimplePractice"], ["gusto.png", "Gusto"], ["claude.svg", "Claude"], ["openai.svg", "OpenAI"],
];

export function ToolGrid({ className, limit }: { className?: string; limit?: number }) {
  const items = limit ? toolLogos.slice(0, limit) : toolLogos;
  return (
    <ul className={cx("grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6", className)}>
      {items.map(([file, name]) => (
        <li key={file} className="flex flex-col items-center justify-center gap-2 rounded-md border border-line bg-sand-50 px-3 py-4 text-center">
          <Image src={`/images/tools/${file}`} alt="" width={36} height={36} className="h-8 w-8 object-contain" />
          <span className="text-xs text-ink-900">{name}</span>
        </li>
      ))}
    </ul>
  );
}
