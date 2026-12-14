import { ArrowLeft, BookOpen, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { moduleDocs } from "@/content/docs/registry";
import { getModuleBySlug } from "@/lib/queries";
import { posterSrc } from "@/lib/media";
import { cn, formatDuration, formatTotal } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ moduleSlug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const mod = await getModuleBySlug((await params).moduleSlug);
  if (!mod) return { title: "Module" };
  return {
    title: mod.title,
    description: mod.description || `${mod.title} — video lessons in the Vision Control usage guide.`,
  };
}

export default async function ModulePage({ params }: Props) {
  const { moduleSlug } = await params;
  const mod = await getModuleBySlug(moduleSlug);
  if (!mod) notFound();

  const total = mod.videos.reduce((n, v) => n + v.durationSec, 0);

  return (
    <div className={cn(`accent-${mod.accent}`, "mx-auto max-w-5xl px-5 pt-10")}>
      <Link href="/learn" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> All modules
      </Link>

      <header className="relative mt-5 overflow-hidden rounded-2xl border border-a-line bg-a-bg p-7 pl-8">
        <span className="absolute inset-y-3 left-0 w-1.5 rounded-full bg-a" />
        <p className="eyebrow text-a">{mod.eyebrow || "Module"}</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">{mod.title}</h1>
        {mod.description && <p className="mt-3 max-w-2xl text-muted">{mod.description}</p>}
        <p className="mt-4 text-sm font-medium text-muted">
          {mod.videos.length} {mod.videos.length === 1 ? "lesson" : "lessons"}
          {total > 0 && ` · ${formatTotal(total)}`}
        </p>
        {moduleDocs[mod.slug] && (
          <Link href={moduleDocs[mod.slug]} className="btn-ghost mt-5">
            <BookOpen className="size-4" /> Read the written guide
          </Link>
        )}
      </header>

      {mod.videos.length === 0 ? (
        <div className="card mt-6 p-10 text-center text-muted">Lessons for this module are on the way.</div>
      ) : (
        <ol className="mt-6 grid gap-3">
          {mod.videos.map((v, i) => (
            <li key={v.id}>
              <Link
                href={`/learn/${mod.slug}/${v.slug}`}
                className="card group flex flex-col gap-3 p-3 transition hover:border-a-line sm:flex-row sm:items-center sm:gap-4 sm:pr-5"
              >
                <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-surface-2 sm:w-52">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={posterSrc(v, 480)} alt="" className="size-full object-cover" loading="lazy" />
                  <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                    {formatDuration(v.durationSec)}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="eyebrow text-a">Lesson {i + 1}</p>
                  <h2 className="mt-0.5 truncate font-display text-lg font-bold">{v.title}</h2>
                  {v.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{v.description}</p>}
                </div>
                <PlayCircle className="hidden size-7 shrink-0 text-muted transition group-hover:text-a sm:block" />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
