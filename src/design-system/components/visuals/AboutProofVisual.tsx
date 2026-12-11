import type { ReactNode } from "react";
import { DarkFrame } from "./DarkFrame";

/*
 * Line-art visuals for the /about proof cards, ported from AboutProofVisual on the Lovable site.
 * One shared frame, 1.5px strokes, one accent per visual, no logos, photos or real names.
 */
const S = { stroke: "var(--tone-fg)", strokeOpacity: 0.55, strokeWidth: 1.5, fill: "none" } as const;
const A = { stroke: "var(--tone-primary)", strokeWidth: 1.5, fill: "none" } as const;
const T = { fill: "var(--tone-muted)", fontSize: 11, fontFamily: "inherit" } as const;

function Node({ x, y, w, h = 36, label, accent = false }: { x: number; y: number; w: number; h?: number; label: string; accent?: boolean }) {
  const wrap = label.includes(" ") && w < 76;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} {...(accent ? A : S)} fill="var(--tone-bg)" />
      <text x={x} y={wrap ? y - 2 : y + 4} textAnchor="middle" {...T} fontSize={w < 76 ? 10 : 11} fill={accent ? "var(--tone-accent)" : T.fill}>
        {wrap ? label.split(" ").map((part, i) => <tspan key={part} x={x} dy={i ? 12 : 0}>{part}</tspan>) : label}
      </text>
    </g>
  );
}

function Recording() {
  const outs = ["Podcast", "YouTube", "Shorts", "Email", "Social"];
  return (
    <>
      {outs.map((label, i) => {
        const y = 22 + i * 30;
        return <g key={label}><path d={`M128 82 C175 82 175 ${y} 222 ${y}`} {...S} /><Node x={262} y={y} w={76} h={24} label={label} /></g>;
      })}
      <circle cx={78} cy={82} r={38} {...A} />
      <circle cx={78} cy={82} r={5} fill="var(--tone-primary)" />
      <text x={78} y={140} textAnchor="middle" {...T}>1 recording</text>
    </>
  );
}

function Flow({ steps }: { steps: string[] }) {
  const gap = 300 / steps.length;
  return (
    <>
      <line x1={10 + gap / 2} y1={78} x2={310 - gap / 2} y2={78} {...S} />
      {steps.map((label, i) => <Node key={label} x={10 + gap / 2 + i * gap} y={78} w={gap - 10} label={label} accent={i === steps.length - 1} />)}
    </>
  );
}

function Path() {
  const steps = ["1:1 work", "Live training", "Evergreen course", "Membership"];
  return (
    <>
      <path d="M40 120 L120 94.7 L200 69.4 L280 44.1" {...S} strokeDasharray="4 4" />
      {steps.map((label, i) => {
        const x = 40 + i * 80, y = 120 - i * 25.3, last = i === 3;
        return (
          <g key={label}>
            <circle cx={x} cy={y} r={7} {...(last ? A : S)} fill={last ? "var(--tone-primary)" : "var(--tone-bg)"} />
            <text x={x} y={y + 24} textAnchor="middle" {...T} fill={last ? "var(--tone-accent)" : T.fill}>{label}</text>
          </g>
        );
      })}
    </>
  );
}

function HrPortal() {
  const nav = ["Time off", "Timesheets", "Onboarding", "Documents"];
  return (
    <>
      <rect x={6} y={6} width={308} height={140} rx={6} {...S} />
      <line x1={88} y1={6} x2={88} y2={146} {...S} />
      {nav.map((label, i) => <text key={label} x={18} y={34 + i * 24} {...T} fill={i === 0 ? "var(--tone-fg)" : T.fill}>{label}</text>)}
      <rect x={100} y={22} width={202} height={50} rx={6} {...S} />
      <text x={112} y={42} {...T} fill="var(--tone-fg)">Morgan Reed (sample)</text>
      <text x={112} y={60} {...T}>Vacation, Jun 16 to 17</text>
      <rect x={238} y={46} width={56} height={18} rx={9} {...A} />
      <text x={266} y={59} textAnchor="middle" {...T} fontSize={10} fill="var(--tone-accent)">Approved</text>
      <rect x={100} y={82} width={202} height={50} rx={6} {...S} />
      <text x={112} y={102} {...T} fill="var(--tone-fg)">Avery Lane (sample)</text>
      <text x={112} y={120} {...T}>Handbook</text>
      <rect x={244} y={106} width={50} height={18} rx={9} {...S} />
      <text x={269} y={119} textAnchor="middle" {...T} fontSize={10}>Signed</text>
    </>
  );
}

function Inbox() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const y = 14 + i * 34, opened = i !== 2;
        return (
          <g key={i}>
            <rect x={20} y={y} width={280} height={26} rx={6} {...S} />
            <circle cx={38} cy={y + 13} r={4} {...S} fill={opened ? "none" : "var(--tone-fg)"} />
            <rect x={52} y={y + 8} width={opened ? 120 : 140} height={4} rx={2} fill="var(--tone-fg)" opacity={opened ? 0.35 : 0.7} />
            <rect x={52} y={y + 16} width={170} height={3} rx={1.5} fill="var(--tone-fg)" opacity={0.2} />
            {opened
              ? <path d={`M272 ${y + 13} l5 5 l9 -10`} {...A} strokeLinecap="round" strokeLinejoin="round" />
              : <text x={286} y={y + 17} textAnchor="end" {...T} fontSize={10}>Unread</text>}
          </g>
        );
      })}
    </>
  );
}

/** Keyed by case study slug, so each /about proof card gets the matching illustration. */
const visuals: Record<string, { label: string; caption: string; art: ReactNode }> = {
  "health-creator-content-engine": { label: "Illustration: one recording fanning out to five channels: Podcast, YouTube, Shorts, Email and Social.", caption: "Illustration", art: <Recording /> },
  "supplement-email-program": { label: "Illustration: an email flow from Signup to Welcome series to Weekly campaign to Order.", caption: "Illustration", art: <Flow steps={["Signup", "Welcome series", "Weekly campaign", "Order"]} /> },
  "construction-hr-portal": { label: "Example with sample data: an HR portal with Time off, Timesheets, Onboarding and Documents, showing an approved time-off request and a signed document.", caption: "Example with sample data", art: <HrPortal /> },
  "training-business-ecosystem": { label: "Illustration: a path from 1:1 work to Live training to Evergreen course to Membership.", caption: "Illustration", art: <Path /> },
  "solo-newsletter-rhythm": { label: "Illustration: an inbox with four emails, three opened and one unread.", caption: "Illustration", art: <Inbox /> },
};

export function AboutProofVisual({ slug, className }: { slug: string; className?: string }) {
  const v = visuals[slug];
  if (!v) return null;
  return (
    <DarkFrame className={className}>
      <div className="relative aspect-video">
        <svg role="img" aria-label={v.label} viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">{v.art}</svg>
        <p aria-hidden className="absolute bottom-0 left-0 text-xs text-muted">{v.caption}</p>
      </div>
    </DarkFrame>
  );
}
