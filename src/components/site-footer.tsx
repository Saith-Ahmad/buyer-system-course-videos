import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{site.name} · Homebuyer System · Student Lessons</p>
        <p>© {new Date().getFullYear()} {site.shortName}</p>
      </div>
    </footer>
  );
}
