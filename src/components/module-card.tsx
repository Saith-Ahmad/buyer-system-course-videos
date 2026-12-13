import { ArrowRight, PlayCircle } from "lucide-react";
import Link from "next/link";
import type { Accent } from "@/lib/db/schema";
import { cn, formatTotal } from "@/lib/utils";

export function ModuleCard({
  href,
  title,
  eyebrow,
  description,
  accent,
  videoCount,
  totalSec,
  index,
}: {
  href: string;
  title: string;
  eyebrow: string;
  description?: string;
  accent: Accent;
  videoCount: number;
  totalSec: number;
  index?: number;
}) {
  return (
    <Link
      href={href}
      className={cn(
        `accent-${accent}`,
        "group relative flex flex-col rounded-xl border border-a-line bg-a-bg p-5 pl-6 transition hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]",
      )}
    >
      <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-a" />
      <span className="eyebrow text-a">
        {index !== undefined && `Module ${index + 1} · `}
        {eyebrow || "Module"}
      </span>
      <h3 className="mt-1 text-lg font-extrabold leading-snug">{title}</h3>
      {description && <p className="mt-2 line-clamp-2 text-sm text-muted">{description}</p>}
      <div className="mt-4 flex items-center justify-between text-xs font-medium text-muted">
        <span className="inline-flex items-center gap-1.5">
          <PlayCircle className="size-4 text-a" />
          {videoCount} {videoCount === 1 ? "lesson" : "lessons"}
          {totalSec > 0 && ` · ${formatTotal(totalSec)}`}
        </span>
        <ArrowRight className="size-4 transition group-hover:translate-x-0.5 group-hover:text-fg" />
      </div>
    </Link>
  );
}
