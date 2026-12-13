import { notFound } from "next/navigation";
import { ModuleForm } from "@/components/admin/module-form";
import { getModuleById } from "@/lib/queries";

export default async function EditModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mod = /^[0-9a-f-]{36}$/i.test(id) ? await getModuleById(id) : undefined;
  if (!mod) notFound();

  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-extrabold">Edit module</h2>
      <div className="card mt-4 p-6">
        <ModuleForm module={mod} />
      </div>
    </div>
  );
}
