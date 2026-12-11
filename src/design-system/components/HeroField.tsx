/**
 * Quiet background for a dark hero: an arc of dots that slowly twinkle, two thin light lines at the
 * edges and a low clay glow. Pure SVG and CSS (no JS); motion stops under prefers-reduced-motion.
 */
function dots() {
  // Deterministic scatter along a wide arc, denser near the center, so server and client match.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const out: { x: number; y: number; r: number; d: number }[] = [];
  for (let i = 0; i < 120; i++) {
    const t = rand() * Math.PI;
    const spread = 0.55 + rand() * 0.45;
    const x = 600 + Math.cos(t) * 560 * spread + (rand() - 0.5) * 60;
    const y = 470 - Math.sin(t) * 210 * spread + (rand() - 0.5) * 50;
    out.push({ x, y, r: rand() < 0.15 ? 2.2 : 1.3, d: rand() * 6 });
  }
  return out;
}

const field = dots();

export function HeroField() {
  return (
    <div aria-hidden className="tbg-hero-field pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(ellipse_60%_55%_at_50%_100%,color-mix(in_srgb,var(--color-clay-500)_22%,transparent),transparent_70%)]" />
      <span className="tbg-hero-line left-[8%] hidden md:block" />
      <span className="tbg-hero-line right-[8%] hidden [animation-delay:-3s] md:block" />
      <svg className="absolute inset-x-0 bottom-0 mx-auto h-[44%] w-full max-w-[1400px] md:h-[48%]" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax meet">
        {field.map((p, i) => (
          <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={p.r} className="tbg-hero-dot" style={{ animationDelay: `-${p.d.toFixed(2)}s` }} />
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}
