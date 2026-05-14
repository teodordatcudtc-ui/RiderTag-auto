import { notFound } from "next/navigation";
import { findProfileByUserId } from "@/lib/db";
import { getSessionUserId } from "@/lib/session";
import { publicProfileUrl } from "@/lib/urls";
import { CopyButton } from "@/components/copy-button";
import { EmergencyProfileCard } from "@/components/emergency-profile-card";

export default async function DashboardPage() {
  const userId = await getSessionUserId();
  if (!userId) notFound();

  const profile = await findProfileByUserId(userId);
  if (!profile) notFound();

  const url = publicProfileUrl(profile.publicSlug);
  const qrSrc = `/api/qr?slug=${encodeURIComponent(profile.publicSlug)}`;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
      <header className="mb-10 border-b border-[var(--rt-border)] pb-8">
        <p
          className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8402A]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Panou
        </p>
        <h1
          className="text-3xl font-bold uppercase tracking-[0.04em] text-[var(--rt-text)] sm:text-4xl"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Profilul tău
        </h1>
        <p className="mt-3 max-w-xl text-sm text-[var(--rt-text-muted)]">
          Codul QR și linkul duc către pagina publică de urgență. Actualizezi datele
          din secțiunea Profil.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <section className="flex flex-col rounded-xl border border-[var(--rt-border)] bg-[var(--rt-surface)] p-6 shadow-sm">
          <h2
            className="border-b border-[var(--rt-border)] pb-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--rt-text)]"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
          >
            Cod QR
          </h2>
          <p className="mt-4 text-center text-sm leading-relaxed text-[var(--rt-text-muted)]">
            Descarcă sau printează QR-ul. Punctează către pagina publică de urgență.
          </p>
          <div className="mt-6 flex w-full justify-center rounded-lg border border-[var(--rt-border)] bg-[#F0EDE6] p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qrSrc} alt="Cod QR RiderTag" width={200} height={200} />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={qrSrc}
              download={`ridertag-${profile.publicSlug}.png`}
              className="inline-flex rounded-md bg-[#E8402A] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F0EDE6] transition hover:bg-[#cf3925]"
              style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
            >
              Descarcă PNG
            </a>
            <CopyButton text={url} />
          </div>
          <p className="mt-4 break-all text-center text-xs text-[var(--rt-text-faint)]">{url}</p>
        </section>

        <section className="flex flex-col rounded-xl border border-[var(--rt-border)] bg-[var(--rt-surface)] p-6 shadow-sm">
          <h2
            className="border-b border-[var(--rt-border)] pb-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--rt-text)]"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
          >
            Previzualizare scan
          </h2>
          <p className="mt-4 text-sm text-[var(--rt-text-muted)]">
            Așa arată profilul pentru cineva care scanează QR-ul.
          </p>
          <div className="mt-6 flex flex-1 items-center justify-center">
            <EmergencyProfileCard profile={profile} />
          </div>
        </section>
      </div>
    </main>
  );
}
