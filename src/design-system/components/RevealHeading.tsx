import { cx } from "../primitives";

/**
 * Heading whose words rise in one after another (CSS only, so the text is in the HTML and readable
 * with no JS). "*words*" render in the accent color. Under reduced motion it simply appears.
 */
export function RevealHeading({ text, level = 1, className, id }: { text: string; level?: 1 | 2; className?: string; id?: string }) {
  const Tag = `h${level}` as "h1" | "h2";
  let i = 0;
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <Tag id={id} className={cx("tbg-reveal", className)}>
      {parts.map((part, pi) => {
        const accent = part.startsWith("*") && part.endsWith("*");
        const words = (accent ? part.slice(1, -1) : part).split(/(\s+)/);
        const spans = words.map((w, wi) =>
          /^\s+$/.test(w) || !w ? w : <span key={`${pi}-${wi}`} className="tbg-reveal-word" style={{ ["--i" as string]: i++ }}>{w}</span>,
        );
        return accent ? <em key={pi} className="accent-word">{spans}</em> : <span key={pi}>{spans}</span>;
      })}
    </Tag>
  );
}
