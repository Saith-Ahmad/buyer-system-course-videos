import { PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { Accent } from "@/lib/db/schema";
import { posterSrc } from "@/lib/media";
import { listModulesWithVideos } from "@/lib/queries";
import { cn, formatDuration, formatTotal } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Lessons",
  description: "Browse all Vision Control video lessons — from account setup to running your homebuyer business daily.",
};

export default async function LearnPage() {
  const modules = await listModulesWithVideos({ maxVideos: 5 });
  const totalLessons = modules.reduce((n, m) => n + m.videoCount, 0);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 pb-16">
      <p className="eyebrow text-gold">Student Lessons</p>
      <h1 className="mt-3 text-4xl font-extrabold">All modules</h1>
      <p className="mt-2 text-muted">
        {modules.length} modules · {totalLessons} lessons. Pick up wherever you are.
      </p>

      {modules.length === 0 ? (
        <div className="card mt-8 p-10 text-center text-muted">No modules yet.</div>
      ) : (
        <div className="mt-8 space-y-8">
          {modules.map((m, i) => (
            <ModuleSection key={m.id} mod={m} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

type ModuleWithVideos = Awaited<ReturnType<typeof listModulesWithVideos>>[number];

function ModuleSection({ mod, index }: { mod: ModuleWithVideos; index: number }) {
  return (
    <section className={cn(`accent-${mod.accent as Accent}`)}>
      <Link
        href={`/learn/${mod.slug}`}
        className="group relative flex flex-col rounded-xl border border-a-line bg-a-bg p-5 pl-7 transition hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]"
      >
        <span className="absolute inset-y-2 left-0 w-1 rounded-full bg-a" />
        <span className="eyebrow text-a">Module {index + 1} · {mod.eyebrow || "Module"}</span>
        <h2 className="mt-1 text-xl font-extrabold leading-snug">{mod.title}</h2>
        {mod.description && <p className="mt-2 max-w-2xl text-sm text-muted">{mod.description}</p>}
        <p className="mt-3 text-xs font-medium text-muted">
          <PlayCircle className="mb-0.5 inline size-4 text-a" />{" "}
          {mod.videoCount} {mod.videoCount === 1 ? "lesson" : "lessons"}
          {mod.totalSec > 0 && ` · ${formatTotal(mod.totalSec)}`}
        </p>
      </Link>

      {mod.videos.length > 0 && (
        <ol className="mt-3 grid gap-2">
          {mod.videos.map((v, vi) => (
            <li key={v.id}>
              <Link
                href={`/learn/${mod.slug}/${v.slug}`}
                className="card group flex items-center gap-4 p-2.5 pr-5 transition hover:border-a-line"
              >
                <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg bg-surface-2 sm:w-36">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={posterSrc(v, 320)} alt="" className="size-full object-cover" loading="lazy" />
                  <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    {formatDuration(v.durationSec)}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="eyebrow text-a">Lesson {vi + 1}</p>
                  <h3 className="mt-0.5 truncate font-display font-bold">{v.title}</h3>
                  {v.description && <p className="mt-0.5 line-clamp-1 text-sm text-muted">{v.description}</p>}
                </div>
                <PlayCircle className="hidden size-6 shrink-0 text-muted transition group-hover:text-a sm:block" />
              </Link>
            </li>
          ))}
          {mod.videoCount > mod.videos.length && (
            <li>
              <Link
                href={`/learn/${mod.slug}`}
                className="card flex items-center justify-center gap-2 p-3 text-sm font-medium text-muted transition hover:text-fg"
              >
                +{mod.videoCount - mod.videos.length} more {mod.videoCount - mod.videos.length === 1 ? "lesson" : "lessons"}
              </Link>
            </li>
          )}
        </ol>
      )}
    </section>
  );
}
