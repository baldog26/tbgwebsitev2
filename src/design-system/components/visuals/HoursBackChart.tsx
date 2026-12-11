/** Reported weekly hours back for the construction HR portal case. Approximate estimates, not a before-and-after measurement. */
export function HoursBackChart() {
  return (
    <svg viewBox="0 0 440 178" role="img" aria-label="Weekly hours back: HR admin about 8; owner 2 to 3. Approximate reported estimates, not a before-and-after measurement." className="block w-full">
      <g className="text-line" stroke="currentColor" strokeWidth="1">{[130, 230, 330, 430].map((x) => <line key={x} x1={x} x2={x} y1="22" y2="135" strokeDasharray="2 5" />)}</g>
      <g className="fill-current text-[13px] text-muted"><text x="0" y="53">HR admin</text><text x="0" y="109">Owner</text><text x="130" y="163">0</text><text x="226" y="163">4</text><text x="326" y="163">8</text><text x="440" y="163" textAnchor="end">12 hrs</text></g>
      <rect x="130" y="32" width="200" height="30" rx="3" className="fill-primary" />
      <rect x="130" y="88" width="50" height="30" rx="3" style={{ fill: "var(--map-sales)" }} />
      <rect x="180" y="88" width="25" height="30" rx="3" style={{ fill: "var(--map-sales)", opacity: 0.4 }} />
      <g className="fill-fg text-[13px]"><text x="342" y="53">About 8</text><text x="218" y="109">2 to 3</text></g>
    </svg>
  );
}
