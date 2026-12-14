"use client";

import { BookOpen, ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function DocNav({
  trackTitle,
  items,
}: {
  trackTitle: string;
  items: { href: string; label: string }[];
}) {
  const pathname = usePathname();
  const activeRef = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      setOpen(false);
    }
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  const navContent = (
    <nav className="flex h-full flex-col overflow-y-auto [scrollbar-width:thin]">
      <div className="border-b border-line px-4 py-4">
        <Link
          href="/docs"
          className="inline-flex items-center gap-2 font-display text-sm font-bold text-fg"
        >
          <BookOpen className="size-[18px] text-gold" />
          {trackTitle}
        </Link>
      </div>

      <div className="flex flex-col gap-0.5 p-3">
        {items.map((it) => {
          const active = pathname === it.href;
          return (
            <Link
              key={it.href}
              href={it.href}
              ref={active ? activeRef : undefined}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] transition",
                active
                  ? "bg-ink text-ink-fg font-medium"
                  : "text-muted hover:bg-hover hover:text-fg",
              )}
            >
              {active && <ChevronRight className="size-3.5 shrink-0" />}
              <span className="truncate">{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-50 flex size-12 items-center justify-center rounded-full bg-ink text-ink-fg shadow-lg lg:hidden"
        aria-label="Toggle docs navigation"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-line lg:block">
        <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          {navContent}
        </div>
      </aside>

      {/* Mobile sidebar */}
      {open && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 bg-bg pt-16 shadow-xl lg:hidden">
            {navContent}
          </aside>
        </>
      )}
    </>
  );
}
