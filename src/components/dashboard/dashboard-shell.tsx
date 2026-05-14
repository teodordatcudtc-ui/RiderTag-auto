"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/lib/actions/profile";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ThemedLogoLink } from "@/components/theme/themed-logo-link";

const navBase =
  "rounded-md px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const item = (href: string, label: string) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`${navBase} ${
          active
            ? "bg-[#E8402A]/15 text-[#E8402A] ring-1 ring-[#E8402A]/40"
            : "text-[var(--rt-text-muted)] hover:bg-[var(--rt-surface-2)] hover:text-[var(--rt-text)]"
        }`}
        style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="flex min-h-full flex-col bg-[var(--rt-canvas)] text-[var(--rt-text)]">
      <header className="no-print border-b border-[var(--rt-border)] bg-[var(--rt-header-bg)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ThemedLogoLink href="/dashboard" />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="rounded-md border border-[var(--rt-border)] bg-[var(--rt-surface)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--rt-text-secondary)] transition hover:border-[var(--rt-border-strong)] hover:text-[var(--rt-text)]"
                  style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
                >
                  Ieșire
                </button>
              </form>
            </div>
          </div>
          <nav
            className="flex flex-wrap gap-1 rounded-lg border border-[var(--rt-border)] bg-[var(--rt-surface)] p-1 sm:gap-1.5"
            aria-label="Panou RiderTag"
          >
            {item("/dashboard", "Panou")}
            {item("/dashboard/profil", "Profil")}
            {item("/dashboard/sticker", "Sticker cască")}
            <Link
              href="/"
              className={`${navBase} ml-auto text-[var(--rt-text-muted)] hover:text-[var(--rt-text)]`}
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
            >
              Site
            </Link>
          </nav>
        </div>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}
