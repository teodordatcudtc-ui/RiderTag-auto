import { notFound } from "next/navigation";
import { findProfileByUserId } from "@/lib/db";
import { getSessionUserId } from "@/lib/session";
import { ProfileForm } from "@/components/profile-form";

export default async function EditProfilePage() {
  const userId = await getSessionUserId();
  if (!userId) notFound();

  const profile = await findProfileByUserId(userId);
  if (!profile) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
      <header className="mb-8 border-b border-[var(--rt-border)] pb-8">
        <p
          className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8402A]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Profil de urgență
        </p>
        <h1
          className="mb-2 text-3xl font-bold uppercase tracking-[0.04em] text-[var(--rt-text)]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Editează datele
        </h1>
        <p className="text-sm text-[var(--rt-text-muted)]">
          Aceste informații sunt vizibile oricui scanează QR-ul. Nu include parole sau
          date financiare.
        </p>
      </header>

      <div className="rounded-xl border border-[var(--rt-border)] bg-[var(--rt-surface)] p-6 shadow-sm sm:p-8">
        <ProfileForm profile={profile} />
      </div>
    </main>
  );
}
