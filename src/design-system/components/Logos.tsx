import Image from "next/image";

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
