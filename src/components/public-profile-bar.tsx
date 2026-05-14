"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function PublicProfileBar() {
  return (
    <header className="flex items-center justify-between border-b border-[var(--rt-border)] bg-[var(--rt-header-bg)] px-4 py-3 backdrop-blur-md sm:px-6">
      <Link
        href="/"
        className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--rt-text-muted)] transition hover:text-[var(--rt-text)]"
        style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        RiderTag
      </Link>
      <ThemeToggle />
    </header>
  );
}
