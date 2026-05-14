import Link from "next/link";
import { Logo } from "@/components/logo";

const linkClass =
  "text-sm text-[var(--rt-text-secondary)] transition hover:text-[var(--rt-text)]";

export function LandingFooter() {
  return (
    <footer className="border-t border-[var(--rt-border)] bg-[var(--rt-canvas-2)]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[minmax(0,1.1fr)_2fr]">
        <div className="rounded-lg bg-[#E8402A] p-8 lg:max-w-sm">
          <Logo size="small" variant="inverse" />
          <p className="mt-5 text-sm leading-relaxed text-[#F0EDE6]/90">
            Profil de urgență pentru motocicliști: QR pe cască, date medicale și
            contact ICE la un scan distanță.
          </p>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F0EDE6]/70">
            RiderTag nu înlocuiește serviciile medicale sau 112.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <h3
              className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#E8402A]"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
            >
              Linkuri rapide
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/#cum-functioneaza" className={linkClass}>
                  Cum funcționează
                </Link>
              </li>
              <li>
                <Link href="/#functii" className={linkClass}>
                  Funcții
                </Link>
              </li>
              <li>
                <Link href="/#intrebari" className={linkClass}>
                  Întrebări frecvente
                </Link>
              </li>
              <li>
                <Link href="/inregistrare" className={linkClass}>
                  Creează cont
                </Link>
              </li>
              <li>
                <Link href="/autentificare" className={linkClass}>
                  Autentificare
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3
              className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#E8402A]"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
            >
              Produs
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/dashboard" className={linkClass}>
                  Panou utilizator
                </Link>
              </li>
              <li>
                <span className="text-sm text-[var(--rt-text-faint)]">
                  Sticker vinil (DIY)
                </span>
              </li>
              <li>
                <span className="text-sm text-[var(--rt-text-faint)]">
                  Profil confidențial
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h3
              className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#E8402A]"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
            >
              Contact
            </h3>
            <p className="text-sm leading-relaxed text-[var(--rt-text-muted)]">
              Pentru sugestii sau parteneriate, folosește canalele tale obișnuite
              (placeholder — poți adăuga email aici).
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--rt-border)] py-5 text-center text-[10px] uppercase tracking-[0.12em] text-[var(--rt-text-faint)]">
        © {new Date().getFullYear()} RiderTag · Construit pentru comunitatea de
        motocicliști
      </div>
    </footer>
  );
}
