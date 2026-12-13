"use client";

import { useActionState } from "react";
import { type FormState, updateVideo } from "@/app/actions/admin";
import type { Video } from "@/lib/db/schema";

export function VideoEditForm({ video, modules }: { video: Video; modules: { id: string; title: string }[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateVideo, { ok: false });

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="id" value={video.id} />
      <div>
        <label className="label" htmlFor="title">Title</label>
        <input id="title" name="title" required defaultValue={video.title} className="input" />
      </div>
      <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
        <div>
          <label className="label" htmlFor="moduleId">Module</label>
          <select id="moduleId" name="moduleId" defaultValue={video.moduleId} className="input">
            {modules.map((m) => (
              <option key={m.id} value={m.id}>{m.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="position">Order</label>
          <input id="position" name="position" type="number" min={0} defaultValue={video.position} className="input" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={6} defaultValue={video.description} className="input" />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="published" defaultChecked={video.published} className="size-4" />
        Published (visible to students)
      </label>
      <div className="flex items-center gap-3">
        <button disabled={pending} className="btn-primary">{pending ? "Saving…" : "Save lesson"}</button>
        {state.error && <p className="text-sm text-[var(--red-fg)]">{state.error}</p>}
      </div>
    </form>
  );
}
