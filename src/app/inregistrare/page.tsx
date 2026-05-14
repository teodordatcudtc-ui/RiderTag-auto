import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { RegisterForm } from "@/components/register-form";
import { getSessionUserId } from "@/lib/session";

export default async function RegisterPage() {
  if (await getSessionUserId()) redirect("/dashboard");

  return (
    <div className="flex min-h-full flex-col bg-[var(--rt-canvas)]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 py-14 sm:px-6 sm:py-16">
        <p
          className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8402A]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Cont nou
        </p>
        <h1
          className="mb-2 text-3xl font-bold uppercase tracking-[0.04em] text-[var(--rt-text)]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Creează RiderTag
        </h1>
        <p className="mb-8 text-sm text-[var(--rt-text-muted)]">
          Un profil, un link unic, un QR pentru cască.
        </p>
        <div className="rounded-xl border border-[var(--rt-border)] bg-[var(--rt-surface)] p-6 shadow-sm">
          <RegisterForm />
        </div>
        <p className="mt-8 text-center text-sm text-[var(--rt-text-muted)]">
          Ai deja cont?{" "}
          <Link href="/autentificare" className="text-[#E8402A] hover:underline">
            Autentificare
          </Link>
        </p>
      </main>
    </div>
  );
}
