import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-heading text-xl font-bold tracking-tight">
          75 Reps
        </Link>
        <div className="flex items-center gap-5 text-sm">
          <Link className="text-muted hover:text-text" href="/credits">Credits</Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
