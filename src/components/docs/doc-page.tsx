import Link from "next/link";
import { type DocTrack, docHref } from "@/content/docs/registry";
import { DocNav } from "./doc-nav";

export function DocPageView({ track, index }: { track: DocTrack; index: number }) {
  const page = track.pages[index];
  const prev = track.pages[index - 1];
  const next = track.pages[index + 1];
  const { Component } = page;

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <DocNav
        trackTitle={`${track.title} Guide`}
        items={track.pages.map((p) => ({ href: docHref(track.slug, p.slug), label: p.navLabel }))}
      />
      <main className="min-w-0 flex-1">
        <article>
          <Component />
        </article>
        <div className="d-wrap doc-pn">
          <div className="mt-9 grid grid-cols-2 gap-3.5 pb-10">
            {prev ? (
              <Link
                href={docHref(track.slug, prev.slug)}
                className="rounded-[14px] border border-line bg-surface px-[18px] py-3.5 font-display font-bold transition hover:border-fg"
              >
                <span className="block font-sans text-xs font-semibold tracking-[0.05em] text-muted uppercase">Previous</span>
                {prev.navLabel}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={docHref(track.slug, next.slug)}
                className="rounded-[14px] border border-line bg-surface px-[18px] py-3.5 text-right font-display font-bold transition hover:border-fg"
              >
                <span className="block font-sans text-xs font-semibold tracking-[0.05em] text-muted uppercase">Next</span>
                {next.navLabel}
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
