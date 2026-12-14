import { ArrowLeft, ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Comments } from "@/components/comments/comments";
import { getModuleBySlug } from "@/lib/queries";
import { posterSrc, videoSrc } from "@/lib/media";
import { cn, formatDuration } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ moduleSlug: string; videoSlug: string }> };

async function load(params: Props["params"]) {
  const { moduleSlug, videoSlug } = await params;
  const mod = await getModuleBySlug(moduleSlug);
  const index = mod?.videos.findIndex((v) => v.slug === videoSlug) ?? -1;
  if (!mod || index < 0) return null;
  return { mod, index, video: mod.videos[index] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await load(params);
  if (!data) return { title: "Lesson" };
  return {
    title: data.video.title,
    description: data.video.description || `${data.video.title} — ${data.mod.title} lesson in the Vision Control usage guide.`,
  };
}

export default async function LessonPage({ params }: Props) {
  const data = await load(params);
  if (!data) notFound();
  const { mod, index, video } = data;
  const prev = mod.videos[index - 1];
  const next = mod.videos[index + 1];
  const path = `/learn/${mod.slug}/${video.slug}`;

  return (
    <div className={cn(`accent-${mod.accent}`, "mx-auto max-w-6xl px-5 pt-8")}>
      <Link href={`/learn/${mod.slug}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> {mod.title}
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <div className="overflow-hidden rounded-2xl border border-line bg-black">
            <video
              key={video.id}
              controls
              playsInline
              preload="metadata"
              poster={posterSrc(video)}
              className="aspect-video w-full"
              controlsList="nodownload"
            >
              <source src={videoSrc(video)} />
            </video>
          </div>

          <p className="eyebrow mt-6 text-a">
            {mod.eyebrow || mod.title} · Lesson {index + 1} of {mod.videos.length}
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">{video.title}</h1>
          {video.description && (
            <div className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-muted">{video.description}</div>
          )}

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <Link href={`/learn/${mod.slug}/${prev.slug}`} className="card p-4 transition hover:border-a-line">
                <p className="eyebrow inline-flex items-center gap-1 text-muted"><ArrowLeft className="size-3" /> Previous</p>
                <p className="mt-1 font-display font-bold">{prev.title}</p>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/learn/${mod.slug}/${next.slug}`} className="card p-4 text-right transition hover:border-a-line">
                <p className="eyebrow inline-flex items-center gap-1 text-muted">Next <ArrowRight className="size-3" /></p>
                <p className="mt-1 font-display font-bold">{next.title}</p>
              </Link>
            )}
          </div>

          <Comments videoId={video.id} path={path} />
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card overflow-hidden">
            <div className="border-b border-line bg-a-bg px-4 py-3">
              <p className="eyebrow text-a">In this module</p>
              <p className="font-display font-bold">{mod.title}</p>
            </div>
            <ol className="max-h-[60vh] overflow-y-auto p-2">
              {mod.videos.map((v, i) => {
                const active = v.id === video.id;
                return (
                  <li key={v.id}>
                    <Link
                      href={`/learn/${mod.slug}/${v.slug}`}
                      className={cn(
                        "flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                        active ? "bg-a-bg font-semibold" : "hover:bg-surface-2",
                      )}
                    >
                      {active ? (
                        <PlayCircle className="mt-0.5 size-4 shrink-0 text-a" />
                      ) : i < index ? (
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-muted" />
                      ) : (
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center text-[11px] font-bold text-muted">{i + 1}</span>
                      )}
                      <span className="flex-1">{v.title}</span>
                      <span className="text-xs text-muted">{formatDuration(v.durationSec)}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
