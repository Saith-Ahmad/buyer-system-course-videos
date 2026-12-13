import Link from "next/link";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-display text-[15px] font-extrabold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-ink text-ink-fg">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5l8 14 8-14" />
          <path d="M9 5h6" />
        </svg>
      </span>
      <span>
        {site.shortName}
        <span className="font-semibold text-muted"> Control System</span>
      </span>
    </Link>
  );
}
