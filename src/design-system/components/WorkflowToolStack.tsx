import Link from "next/link";
import { findTool } from "./visuals/tools";

/** Logo row for the tools a workflow actually uses. Missing logos fall back to initials. */
export function WorkflowToolStack({ names }: { names: string[] }) {
  if (!names.length) return null;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {names.map((name) => {
        const tool = findTool(name);
        const href = tool?.href;
        const inner = (
          <>
            <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${tool?.file === "openai.svg" ? "bg-ink-900" : "bg-sand-100"}`}>
              {tool?.file ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/images/tools/${tool.file}`} alt="" width={28} height={28} className="size-7 object-contain" />
              ) : (
                <span className="text-xs font-medium text-ink-900">{name.slice(0, 2).toUpperCase()}</span>
              )}
            </span>
            <span className="text-sm leading-snug">{name}</span>
          </>
        );
        const className = "tbg-card flex min-h-16 items-center gap-3 p-3";
        return (
          <li key={name}>
            {href?.startsWith("/") ? (
              <Link href={href} className={className}>{inner}</Link>
            ) : href ? (
              <a href={href} rel="noopener" className={className}>{inner}</a>
            ) : (
              <div className={className}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
