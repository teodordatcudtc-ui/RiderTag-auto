import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProfileByPublicSlug } from "@/lib/db";
import { EmergencyProfileCard } from "@/components/emergency-profile-card";
import { PublicProfileBar } from "@/components/public-profile-bar";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let profile;
  try {
    profile = await findProfileByPublicSlug(slug);
  } catch {
    return { title: "Profil — RiderTag" };
  }
  if (!profile) return { title: "Profil — RiderTag" };
  return {
    title: `${profile.displayName} — RiderTag`,
    description: "Profil de urgență motociclist — RiderTag.",
    robots: { index: false, follow: false },
  };
}

export default async function PublicProfilePage({ params }: Props) {
  const { slug } = await params;
  let profile;
  try {
    profile = await findProfileByPublicSlug(slug);
  } catch {
    notFound();
  }
  if (!profile) notFound();

  return (
    <div className="flex min-h-full flex-col bg-[var(--rt-canvas)] text-[var(--rt-text)]">
      <PublicProfileBar />
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col px-4 py-10 sm:px-6 sm:py-10">
        <p
          className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#E8402A]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Profil de urgență
        </p>
        <EmergencyProfileCard profile={profile} />
        <p className="mt-10 text-center text-[11px] leading-relaxed text-[var(--rt-text-muted)]">
          Informațiile sunt furnizate de titular. RiderTag nu validează date medicale.
        </p>
        <p className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-semibold uppercase tracking-[0.12em] text-[#E8402A] hover:underline"
            style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
          >
            Despre RiderTag
          </Link>
        </p>
      </main>
    </div>
  );
}
