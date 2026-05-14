import Link from "next/link";
import { getSessionUserId } from "@/lib/session";
import { SiteHeaderActions } from "@/components/site-header-actions";
import { ThemedLogoLink } from "@/components/theme/themed-logo-link";

const navLink =
  "text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rt-text-muted)] transition hover:text-[var(--rt-text)]";

export async function SiteHeader() {
  const userId = await getSessionUserId();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--rt-border)] bg-[var(--rt-header-bg)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <ThemedLogoLink href="/" />

        {!userId ? (
          <nav
            className="order-3 flex w-full basis-full flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[var(--rt-border)] pt-3 md:order-none md:w-auto md:basis-auto md:border-t-0 md:pt-0"
            aria-label="Secțiuni"
          >
            <Link href="/#cum-functioneaza" className={navLink}>
              Cum funcționează
            </Link>
            <Link href="/#functii" className={navLink}>
              Funcții
            </Link>
            <Link href="/#de-ce" className={navLink}>
              De ce RiderTag
            </Link>
            <Link href="/#intrebari" className={navLink}>
              Întrebări
            </Link>
          </nav>
        ) : (
          <nav
            className="order-3 flex w-full basis-full flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[var(--rt-border)] pt-3 md:order-none md:w-auto md:basis-auto md:border-t-0 md:pt-0"
            aria-label="Cont"
          >
            <Link href="/dashboard" className={navLink}>
              Panou
            </Link>
            <Link href="/dashboard/profil" className={navLink}>
              Profil
            </Link>
            <Link href="/dashboard/sticker" className={navLink}>
              Sticker
            </Link>
          </nav>
        )}

        <SiteHeaderActions userId={userId} />
      </div>
    </header>
  );
}
