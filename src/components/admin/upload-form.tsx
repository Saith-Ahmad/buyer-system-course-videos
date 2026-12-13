"use client";

import { CheckCircle2, UploadCloud } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createVideo, getUploadSignature } from "@/app/actions/admin";

const CHUNK = 20 * 1024 * 1024; // Cloudinary requires chunks of at least 5 MB (except the last).

type CloudinaryResult = { public_id: string; done?: boolean; error?: { message: string } };

function sendChunk(url: string, body: FormData, headers: Record<string, string>, onProgress: (loaded: number) => void) {
  return new Promise<CloudinaryResult>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v));
    xhr.upload.onprogress = (e) => onProgress(e.loaded);
    xhr.onload = () => {
      try {
        const json = JSON.parse(xhr.responseText) as CloudinaryResult;
        if (xhr.status >= 200 && xhr.status < 300) resolve(json);
        else reject(new Error(json.error?.message ?? `Upload failed (${xhr.status})`));
      } catch {
        reject(new Error(`Upload failed (${xhr.status})`));
      }
    };
    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.send(body);
  });
}

async function uploadToCloudinary(file: File, onProgress: (pct: number) => void) {
  const sig = await getUploadSignature();
  const url = `https://api.cloudinary.com/v1_1/${sig.cloudName}/video/upload`;
  const uploadId = crypto.randomUUID();
  let result: CloudinaryResult | null = null;

  for (let start = 0; start < file.size; start += CHUNK) {
    const end = Math.min(start + CHUNK, file.size);
    const body = new FormData();
    body.append("file", file.slice(start, end));
    body.append("api_key", sig.apiKey);
    body.append("timestamp", String(sig.timestamp));
    body.append("folder", sig.folder);
    body.append("signature", sig.signature);

    result = await sendChunk(
      url,
      body,
      { "X-Unique-Upload-Id": uploadId, "Content-Range": `bytes ${start}-${end - 1}/${file.size}` },
      (loaded) => onProgress(Math.min(99, Math.round(((start + loaded) / file.size) * 100))),
    );
  }
  if (!result?.public_id) throw new Error("Cloudinary did not return the uploaded file.");
  onProgress(100);
  return result.public_id;
}

export function UploadForm({ modules }: { modules: { id: string; title: string }[] }) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"idle" | "uploading" | "saving" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!file) return setError("Choose a video file.");
    const form = new FormData(e.currentTarget);
    setError(null);

    try {
      setStatus("uploading");
      const publicId = await uploadToCloudinary(file, setProgress);
      setStatus("saving");
      const res = await createVideo({
        moduleId: String(form.get("moduleId")),
        title: String(form.get("title")),
        description: String(form.get("description") ?? ""),
        published: form.get("published") === "on",
        publicId,
      });
      if (!res.ok) throw new Error(res.error ?? "Could not save the lesson.");
      setStatus("done");
      router.refresh();
    } catch (err) {
      setStatus("idle");
      setProgress(0);
      setError(err instanceof Error ? err.message : "Upload failed.");
    }
  }

  if (status === "done") {
    return (
      <div className="py-6 text-center">
        <CheckCircle2 className="mx-auto size-10 text-[var(--green-fg)]" />
        <p className="mt-3 font-display text-lg font-bold">Lesson uploaded</p>
        <div className="mt-5 flex justify-center gap-2">
          <button
            className="btn-primary"
            onClick={() => {
              setFile(null);
              setProgress(0);
              setStatus("idle");
            }}
          >
            Upload another
          </button>
          <button className="btn-ghost" onClick={() => router.push("/admin")}>Back to overview</button>
        </div>
      </div>
    );
  }

  const busy = status !== "idle";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line bg-surface-2 px-6 py-10 text-center transition hover:border-[var(--blue-fg)]">
        <UploadCloud className="size-8 text-muted" />
        {file ? (
          <span className="font-semibold">
            {file.name} <span className="font-normal text-muted">· {(file.size / 1024 ** 2).toFixed(1)} MB</span>
          </span>
        ) : (
          <span className="text-sm text-muted">Click to choose a video (MP4, MOV, WebM)</span>
        )}
        <input
          type="file"
          accept="video/*"
          className="sr-only"
          disabled={busy}
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>

      <div>
        <label className="label" htmlFor="title">Lesson title</label>
        <input
          id="title"
          name="title"
          required
          disabled={busy}
          className="input"
          placeholder="How a new lead lands on your pipeline"
        />
      </div>
      <div>
        <label className="label" htmlFor="moduleId">Module</label>
        <select id="moduleId" name="moduleId" required disabled={busy} className="input">
          {modules.map((m) => (
            <option key={m.id} value={m.id}>{m.title}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={4} disabled={busy} className="input" placeholder="What the student will learn in this lesson." />
      </div>
      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="published" defaultChecked disabled={busy} className="size-4" />
        Publish right away
      </label>

      {busy && (
        <div>
          <div className="flex justify-between text-sm font-medium">
            <span>{status === "uploading" ? "Uploading to Cloudinary…" : "Saving lesson…"}</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-ink transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        <button disabled={busy || !file} className="btn-primary">
          <UploadCloud className="size-4" /> {busy ? "Working…" : "Upload lesson"}
        </button>
        {error && <p className="text-sm text-[var(--red-fg)]">{error}</p>}
      </div>
    </form>
  );
}
