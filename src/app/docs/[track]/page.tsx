import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPageView } from "@/components/docs/doc-page";
import { getTrack, tracks } from "@/content/docs/registry";

type Props = { params: Promise<{ track: string }> };

export function generateStaticParams() {
  return tracks.filter((t) => t.status === "live").map((t) => ({ track: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const track = getTrack((await params).track);
  if (!track) return {};
  return { title: `${track.title} Guide`, description: track.pages[0]?.description };
}

export default async function TrackStartPage({ params }: Props) {
  const track = getTrack((await params).track);
  if (!track || !track.pages[0]) notFound();
  return <DocPageView track={track} index={0} />;
}
