import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { getViewer } from "@/lib/auth";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export async function SiteHeader() {
  const viewer = await getViewer();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link href="/learn" className="rounded-full px-3 py-2 text-sm font-medium text-muted hover:text-fg">
            Lessons
          </Link>
          <Link href="/docs" className="rounded-full px-3 py-2 text-sm font-medium text-muted hover:text-fg">
            Docs
          </Link>
          {viewer?.isAdmin && (
            <Link href="/admin" className="rounded-full px-3 py-2 text-sm font-medium text-muted hover:text-fg">
              Admin
            </Link>
          )}
          <ThemeToggle />
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button className="btn-primary px-4 py-2">Sign in</button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <div className="ml-1 flex items-center">
              <UserButton />
            </div>
          </Show>
        </nav>
      </div>
    </header>
  );
}
