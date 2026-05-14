"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteHeaderActions({ userId }: { userId: string | null }) {
  return (
    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
      <ThemeToggle />
      {userId ? (
        <Link
          href="/dashboard"
          className="rounded bg-[#E8402A] px-3 py-2 font-[family-name:var(--font-barlow-condensed)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#F0EDE6] transition hover:bg-[#cf3925] sm:px-4"
        >
          Deschide panou
        </Link>
      ) : (
        <>
          <Link
            href="/autentificare"
            className="hidden font-[family-name:var(--font-barlow-condensed)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rt-text-secondary)] transition hover:text-[var(--rt-text)] sm:inline"
          >
            Autentificare
          </Link>
          <Link
            href="/inregistrare"
            className="rounded bg-[#E8402A] px-3 py-2 font-[family-name:var(--font-barlow-condensed)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#F0EDE6] transition hover:bg-[#cf3925] sm:px-4"
          >
            Creează cont
          </Link>
        </>
      )}
    </div>
  );
}
