import type { Metadata } from "next";
import { ModuleCard } from "@/components/module-card";
import { listModulesWithStats } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Lessons" };

export default async function LearnPage() {
  const modules = await listModulesWithStats();
  const lessons = modules.reduce((n, m) => n + m.videoCount, 0);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-12">
      <p className="eyebrow text-gold">Student Lessons</p>
      <h1 className="mt-3 text-4xl font-extrabold">All modules</h1>
      <p className="mt-2 text-muted">
        {modules.length} modules · {lessons} lessons. Pick up wherever you are in the process.
      </p>

      {modules.length === 0 ? (
        <div className="card mt-8 p-10 text-center text-muted">No modules yet.</div>
      ) : (
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => (
            <ModuleCard key={m.id} href={`/learn/${m.slug}`} index={i} {...m} />
          ))}
        </div>
      )}
    </div>
  );
}
