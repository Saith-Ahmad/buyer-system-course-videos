import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      {/* Dark logo for light mode, inverted for dark mode */}
      <Image
        src="/logo-dark.webp"
        alt="EPIC Vision"
        width={140}
        height={36}
        className="h-8 w-auto dark:brightness-0 dark:invert"
        priority
      />
    </Link>
  );
}
