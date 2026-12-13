import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-5 pt-24 text-center">
      <p className="eyebrow text-gold">404</p>
      <h1 className="mt-3 text-3xl font-extrabold">This page does not exist</h1>
      <p className="mt-2 text-muted">The lesson may have moved or been renamed.</p>
      <Link href="/learn" className="btn-primary mt-6">Browse lessons</Link>
    </div>
  );
}
