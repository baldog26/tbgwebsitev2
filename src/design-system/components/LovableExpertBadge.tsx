import Image from "next/image";

/** Official Lovable Expert 2026 marks, self-hosted from the partner portal. */
const badges = {
  a: { src: "/images/badges/lovable-expert-2026-a.svg", width: 363, height: 176 },
  c: { src: "/images/badges/lovable-expert-2026-c.svg", width: 363, height: 176 },
  e: { src: "/images/badges/lovable-expert-2026-e.svg", width: 363, height: 176 },
  f: { src: "/images/badges/lovable-expert-2026-f.svg", width: 354, height: 128 },
} as const;

/**
 * Partner badge linking to the Lovable experts directory.
 * `className` sets the rendered size (the file aspect ratio is preserved).
 */
export function LovableExpertBadge({ variant, className }: { variant: keyof typeof badges; className?: string }) {
  const badge = badges[variant];
  return (
    <a href="https://lovable.dev/partners/experts" target="_blank" rel="noopener" className="inline-flex">
      <Image src={badge.src} alt="Lovable Expert 2026" width={badge.width} height={badge.height} unoptimized className={className} />
    </a>
  );
}
