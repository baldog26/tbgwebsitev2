// Ported verbatim from the Lovable site (src/components/desk/DeskSteps.tsx).
export default function DeskSteps({ items }: { items: readonly (readonly [string, string])[] }) {
  return <ol className="desk-wide desk-steps">
    {items.map(([title, text], index) => <li className="desk-step" key={title}>
      <span className="desk-kicker">{String(index + 1).padStart(2, "0")}</span>
      <h3>{title}</h3><p>{text}</p>
    </li>)}
  </ol>;
}
