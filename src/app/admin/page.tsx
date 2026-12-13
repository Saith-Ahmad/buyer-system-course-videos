import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { deleteModule, deleteVideo, togglePublished } from "@/app/actions/admin";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { ModuleForm } from "@/components/admin/module-form";
import { countComments, listAllVideos, listModulesWithStats } from "@/lib/queries";
import { cn, formatDuration, formatTotal } from "@/lib/utils";

export default async function AdminPage() {
  const [modules, videos, commentCount] = await Promise.all([
    listModulesWithStats({ includeDrafts: true }),
    listAllVideos(),
    countComments(),
  ]);
  const storage = videos.reduce((n, v) => n + v.bytes, 0);
  const runtime = videos.reduce((n, v) => n + v.durationSec, 0);

  return (
    <div className="grid gap-10">
      <section className="grid gap-3 sm:grid-cols-4">
        <Stat label="Modules" value={modules.length} />
        <Stat label="Lessons" value={`${videos.length} · ${formatTotal(runtime)}`} />
        <Stat label="Comments" value={commentCount} />
        <Stat label="Storage used" value={`${(storage / 1024 ** 3).toFixed(2)} GB`} />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="text-xl font-extrabold">Modules</h2>
          <div className="card mt-4 divide-y divide-line">
            {modules.length === 0 && <p className="p-5 text-sm text-muted">No modules yet. Add the first one.</p>}
            {modules.map((m) => (
              <div key={m.id} className={cn(`accent-${m.accent}`, "flex items-center gap-3 p-4")}>
                <span className="h-9 w-1.5 rounded-full bg-a" />
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold">
                    <span className="text-muted">{m.position}.</span> {m.title}
                  </p>
                  <p className="text-xs text-muted">
                    {m.eyebrow && `${m.eyebrow} · `}
                    {m.videoCount} lessons
                  </p>
                </div>
                <Link href={`/admin/modules/${m.id}`} className="rounded p-2 text-muted hover:text-fg" aria-label="Edit">
                  <Pencil className="size-4" />
                </Link>
                <form action={deleteModule}>
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmButton
                    message={`Delete "${m.title}" and its ${m.videoCount} lessons? Videos are removed from Cloudinary too.`}
                    className="rounded p-2 text-muted hover:text-[var(--red-fg)]"
                  >
                    <Trash2 className="size-4" />
                  </ConfirmButton>
                </form>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xl font-extrabold">New module</h2>
          <div className="card mt-4 p-5">
            <ModuleForm nextPosition={modules.length} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-extrabold">Lessons</h2>
        <div className="card mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="p-4 font-semibold">Lesson</th>
                <th className="p-4 font-semibold">Module</th>
                <th className="p-4 font-semibold">Length</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {videos.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-5 text-muted">
                    No lessons yet. <Link href="/admin/upload" className="font-semibold text-fg underline">Upload one</Link>.
                  </td>
                </tr>
              )}
              {videos.map((v) => (
                <tr key={v.id}>
                  <td className="p-4 font-semibold">
                    <Link href={`/learn/${v.module.slug}/${v.slug}`} className="hover:underline">
                      <span className="text-muted">{v.position}.</span> {v.title}
                    </Link>
                  </td>
                  <td className="p-4">
                    <span className={cn(`accent-${v.module.accent}`, "pill")}>{v.module.title}</span>
                  </td>
                  <td className="p-4 text-muted">{formatDuration(v.durationSec)}</td>
                  <td className="p-4">
                    <form action={togglePublished}>
                      <input type="hidden" name="id" value={v.id} />
                      <input type="hidden" name="published" value={String(!v.published)} />
                      <button
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                          v.published ? "accent-green bg-a-bg text-a" : "accent-slate bg-a-bg text-a",
                        )}
                      >
                        {v.published ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                        {v.published ? "Published" : "Draft"}
                      </button>
                    </form>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-1">
                      <Link href={`/admin/videos/${v.id}`} className="rounded p-2 text-muted hover:text-fg" aria-label="Edit">
                        <Pencil className="size-4" />
                      </Link>
                      <form action={deleteVideo}>
                        <input type="hidden" name="id" value={v.id} />
                        <ConfirmButton
                          message={`Delete "${v.title}"? The video file is removed from Cloudinary too.`}
                          className="rounded p-2 text-muted hover:text-[var(--red-fg)]"
                        >
                          <Trash2 className="size-4" />
                        </ConfirmButton>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="card p-5">
      <p className="eyebrow text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl font-extrabold">{value}</p>
    </div>
  );
}
