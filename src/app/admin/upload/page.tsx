import Link from "next/link";
import { UploadForm } from "@/components/admin/upload-form";
import { listModulesWithStats } from "@/lib/queries";

export default async function UploadPage() {
  const modules = await listModulesWithStats({ includeDrafts: true });

  if (modules.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-muted">Create a module first, then upload lessons into it.</p>
        <Link href="/admin" className="btn-primary mt-4">Add a module</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-extrabold">Upload a lesson</h2>
      <p className="mt-1 text-sm text-muted">
        The file goes straight from your browser to Cloudinary in 20 MB chunks, so large videos are fine.
      </p>
      <div className="card mt-4 p-6">
        <UploadForm modules={modules.map((m) => ({ id: m.id, title: m.title }))} />
      </div>
    </div>
  );
}
