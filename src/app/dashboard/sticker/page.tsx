import { notFound } from "next/navigation";
import { findProfileByUserId } from "@/lib/db";
import { getSessionUserId } from "@/lib/session";
import StickerPrintControls from "./sticker-client";

function hostLabel() {
  const raw = process.env.NEXT_PUBLIC_APP_URL;
  if (!raw) return "ridertag.local";
  try {
    return new URL(raw).hostname;
  } catch {
    return "ridertag.ro";
  }
}

export default async function StickerPrintPage() {
  const userId = await getSessionUserId();
  if (!userId) notFound();

  const profile = await findProfileByUserId(userId);
  if (!profile) notFound();

  const qrSrc = `/api/qr?slug=${encodeURIComponent(profile.publicSlug)}`;
  const host = hostLabel();

  return (
    <main className="mx-auto max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
      <header className="no-print mb-10 border-b border-[var(--rt-border)] pb-8">
        <p
          className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8402A]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Print
        </p>
        <h1
          className="mb-2 text-2xl font-bold uppercase tracking-[0.04em] text-[var(--rt-text)] sm:text-3xl"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Sticker cască
        </h1>
        <p className="max-w-xl text-sm text-[var(--rt-text-muted)]">
          Format recomandat 70×35 mm, vinil UV. La print, setează scară 100% fără „fit
          to page”.
        </p>
      </header>

      <StickerPrintControls
        displayName={profile.displayName}
        qrSrc={qrSrc}
        host={host}
      />
    </main>
  );
}
