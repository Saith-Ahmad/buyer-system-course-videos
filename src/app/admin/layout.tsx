import { ShieldAlert } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const viewer = await getViewer();

  if (!viewer) {
    redirect("/sign-in");
  }

  if (!viewer.isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-5 pt-20 text-center">
        <ShieldAlert className="mx-auto size-10 text-[var(--red-fg)]" />
        <h1 className="mt-4 text-2xl font-extrabold">Admins only</h1>
        <p className="mt-2 text-muted">
          Your account does not have admin access. An existing admin can promote your account.
        </p>
        <Link href="/learn" className="btn-primary mt-6">Back to lessons</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow text-gold">Admin</p>
          <h1 className="mt-1 text-3xl font-extrabold">Content studio</h1>
        </div>
        <nav className="flex gap-2">
          <Link href="/admin" className="btn-ghost px-4 py-2">Overview</Link>
          <Link href="/admin/upload" className="btn-primary px-4 py-2">Upload lesson</Link>
        </nav>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}
