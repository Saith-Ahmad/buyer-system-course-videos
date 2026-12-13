"use client";

import { BookOpen } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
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

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname]);

  return (
    <nav className="doc-nav sticky top-16 z-30 border-b border-line bg-bg/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1120px] items-center gap-0.5 overflow-x-auto px-6 py-2 whitespace-nowrap [scrollbar-width:thin]">
        <Link href="/docs" className="mr-2 inline-flex items-center gap-1.5 font-display text-sm font-bold">
          <BookOpen className="size-[18px] text-gold" />
          {trackTitle}
        </Link>
        {items.map((it) => {
          const active = pathname === it.href;
          return (
            <Link
              key={it.href}
              href={it.href}
              ref={active ? activeRef : undefined}
              className={cn(
                "rounded-full px-2.5 py-1.5 text-[13px] transition",
                active ? "bg-ink text-ink-fg" : "text-muted hover:bg-hover hover:text-fg",
              )}
            >
              {it.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
