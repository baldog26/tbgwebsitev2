import Image from "next/image";
import { site } from "@/content/site";
import { cx } from "../primitives";
import { LovableExpertBadge } from "./LovableExpertBadge";

const sizes = {
  /** Home strip: Lovable mark is 104px wide, about 50px tall. Other marks match that height. */
  home: {
    lovable: "h-auto w-[104px]",
    mark: "h-[50px] w-auto",
    caption: "21 Claude certifications",
  },
  /** Footer: Lovable mark is 120px wide, about 58px tall. */
  footer: {
    lovable: "h-auto w-[120px]",
    mark: "h-[58px] w-auto",
    caption: "21 Anthropic Claude certifications · incl. Claude Code",
  },
} as const;

/** Lovable, ClickUp and Claude credentials. Dark sections only: transparent marks, no cards. */
export function CredentialsRow({ size = "footer", className }: { size?: keyof typeof sizes; className?: string }) {
  const s = sizes[size];
  const linkedIn = site.socials.find((social) => social.label === "LinkedIn")?.href;
  return (
    <div className={cx("flex flex-wrap items-center gap-x-5 gap-y-3", className)}>
      <LovableExpertBadge variant="e" className={s.lovable} />
      <a href="https://clickup.com/community/verified-welcome" target="_blank" rel="noopener" className="inline-flex shrink-0">
        <Image src="/images/badges/clickup-verified-power-user.png" alt="ClickUp Verified Power User" width={805} height={756} className={s.mark} />
      </a>
      {linkedIn && (
        <a href={linkedIn} target="_blank" rel="noopener" className="inline-flex max-w-full items-center gap-2.5 leading-snug hover:text-fg">
          <Image src="/images/badges/claude-symbol.svg" alt="Anthropic Claude certified" width={100} height={100} unoptimized className={cx(s.mark, "shrink-0")} />
          <span>{s.caption}</span>
        </a>
      )}
    </div>
  );
}
