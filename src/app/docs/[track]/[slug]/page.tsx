import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPageView } from "@/components/docs/doc-page";
import { getTrack, tracks } from "@/content/docs/registry";

type Props = { params: Promise<{ track: string; slug: string }> };

export function generateStaticParams() {
  return tracks
    .filter((t) => t.status === "live")
    .flatMap((t) => t.pages.filter((p) => p.slug).map((p) => ({ track: t.slug, slug: p.slug })));
}

async function resolve(params: Props["params"]) {
  const { track: t, slug } = await params;
  const track = getTrack(t);
  const index = track?.pages.findIndex((p) => p.slug === slug) ?? -1;
  return track && index > 0 ? { track, index } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const page = r.track.pages[r.index];
  return { title: page.title, description: page.description };
}

export default async function DocPage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  return <DocPageView track={r.track} index={r.index} />;
}
