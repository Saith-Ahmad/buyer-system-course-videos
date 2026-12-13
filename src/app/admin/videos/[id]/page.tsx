import { notFound } from "next/navigation";
import { VideoEditForm } from "@/components/admin/video-edit-form";
import { getVideoById, listModulesWithStats } from "@/lib/queries";
import { posterSrc } from "@/lib/media";

export default async function EditVideoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [video, modules] = await Promise.all([
    /^[0-9a-f-]{36}$/i.test(id) ? getVideoById(id) : undefined,
    listModulesWithStats({ includeDrafts: true }),
  ]);
  if (!video) notFound();

  return (
    <div className="grid max-w-4xl gap-6 md:grid-cols-[1fr_280px]">
      <div>
        <h2 className="text-xl font-extrabold">Edit lesson</h2>
        <div className="card mt-4 p-6">
          <VideoEditForm video={video} modules={modules.map((m) => ({ id: m.id, title: m.title }))} />
        </div>
      </div>
      <div className="md:pt-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={posterSrc(video, 640)} alt="" className="w-full rounded-xl border border-line" />
        <p className="mt-2 break-all text-xs text-muted">{video.publicId}</p>
        <p className="mt-1 text-xs text-muted">To replace the video file, delete this lesson and upload again.</p>
      </div>
    </div>
  );
}
