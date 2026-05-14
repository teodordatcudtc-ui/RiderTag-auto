import type { Profile } from "@/types/profile";

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="mb-2 flex flex-col gap-0.5 last:mb-0">
      <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--rt-profile-label)]">
        {label}
      </span>
      <span
        className={`text-xs font-normal ${highlight ? "text-[#E8402A]" : "text-[var(--rt-profile-body-text)]"}`}
      >
        {value}
      </span>
    </div>
  );
}

export function EmergencyProfileCard({ profile }: { profile: Profile }) {
  const bike =
    [profile.bikeModel, profile.bikeYear].filter(Boolean).join(" · ") || null;
  const icePhone = profile.iceContactPhone?.replace(/\s+/g, "") ?? "";
  const telHref = icePhone ? `tel:${icePhone.replace(/[^\d+]/g, "")}` : null;

  return (
    <article className="mx-auto w-full max-w-md overflow-hidden rounded-lg border border-[var(--rt-border-strong)] bg-[var(--rt-profile-card-bg)]">
      <div className="flex items-center gap-2 bg-[#E8402A] px-4 py-3">
        <span
          className="text-sm font-bold uppercase tracking-[0.08em] text-[#F0EDE6]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          RIDERTAG
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded bg-[#F0EDE6]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F0EDE6]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F0EDE6]" aria-hidden />
          Urgență
        </span>
      </div>
      <div className="px-4 py-4">
        <h1
          className="mb-1 text-lg font-bold uppercase leading-none tracking-[0.04em] text-[#F0EDE6]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          {profile.displayName}
        </h1>
        {bike ? <p className="mb-3 text-[11px] font-light text-[var(--rt-profile-label)]">{bike}</p> : null}

        {profile.bloodType ? (
          <Row label="Tip sânge" value={profile.bloodType} />
        ) : null}
        {profile.allergies ? <Row label="Alergii" value={profile.allergies} /> : null}
        {profile.iceContactName ? (
          <Row label="ICE — nume" value={profile.iceContactName} />
        ) : null}
        {profile.iceContactPhone ? (
          <Row label="ICE — telefon" value={profile.iceContactPhone} highlight />
        ) : null}
        {profile.medicalNotes ? (
          <Row label="Note medicale" value={profile.medicalNotes} />
        ) : null}

        {!profile.bloodType &&
        !profile.allergies &&
        !profile.iceContactPhone &&
        !profile.medicalNotes ? (
          <p className="text-sm font-light text-[var(--rt-profile-label)]">
            Nu sunt încă completate date medicale. Contactează persoana sau serviciile de urgență.
          </p>
        ) : null}
      </div>
      {telHref ? (
        <a
          href={telHref}
          className="block w-full bg-[#E8402A] py-2.5 text-center text-[9px] font-bold uppercase tracking-[0.16em] text-[#F0EDE6] transition hover:bg-[#cf3925]"
          style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
        >
          Apelează ICE contact
        </a>
      ) : null}
    </article>
  );
}
