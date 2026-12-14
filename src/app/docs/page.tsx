import { ArrowRight, BookOpen, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { tracks } from "@/content/docs/registry";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Docs",
  description: "Written step-by-step guides for every stage of the homebuyer system — read alongside the video lessons or on their own.",
};

export default function DocsHome() {
  return (
    <div className="mx-auto max-w-[1120px] px-6 pt-14">
      <p className="eyebrow text-gold">Student Guides</p>
      <h1 className="mt-3 text-4xl font-extrabold">Docs</h1>
      <p className="mt-2 max-w-2xl text-lg text-muted">
        Written, step-by-step guides for each system. Read them next to the video lessons, or on their own.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {tracks.map((t) => {
          const live = t.status === "live";
          const body = (
            <>
              <span className="absolute inset-y-3 left-0 w-1.5 rounded-full bg-a" />
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-surface text-a">
                  <BookOpen className="size-5" />
                </span>
                {live ? (
                  <span className="text-xs font-semibold text-a">{t.pages.length} pages</span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-muted">
                    <Clock className="size-3" /> Coming soon
                  </span>
                )}
              </div>
              <h2 className="mt-4 text-xl font-extrabold">{t.title}</h2>
              <p className="mt-1.5 text-sm text-muted">{t.description}</p>
              {live && (
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                  Open guide <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </span>
              )}
            </>
          );
          const cls = cn(
            `accent-${t.accent}`,
            "group relative flex flex-col rounded-2xl border border-a-line bg-a-bg p-6 pl-7",
            live ? "transition hover:-translate-y-0.5" : "opacity-70",
          );
          return live ? (
            <Link key={t.slug} href={`/docs/${t.slug}`} className={cls}>
              {body}
            </Link>
          ) : (
            <div key={t.slug} className={cls} aria-disabled>
              {body}
            </div>
          );
        })}
      </div>
    </div>
  );
}
