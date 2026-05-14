"use client";

import { useActionState } from "react";
import type { Profile } from "@/types/profile";
import { updateProfileAction } from "@/lib/actions/profile";

const fieldClass =
  "rounded-md border border-[var(--rt-input-border)] bg-[var(--rt-input-bg)] px-3 py-2.5 text-[var(--rt-text)] outline-none transition placeholder:text-[var(--rt-input-placeholder)] focus:border-[#E8402A] focus:ring-1 focus:ring-[#E8402A]/30";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, action, pending] = useActionState(updateProfileAction, null);
  return (
    <form action={action} className="flex flex-col gap-6">
      {state?.error ? (
        <p
          role="alert"
          className="rounded-md border border-[#E8402A]/40 bg-[#E8402A]/10 px-3 py-2 text-sm text-[var(--rt-text)]"
        >
          {state.error}
        </p>
      ) : null}
      {state?.ok ? (
        <p className="rounded-md border border-[var(--rt-border)] bg-[var(--rt-success-bg)] px-3 py-2 text-sm text-[var(--rt-text-secondary)]">
          Modificările au fost salvate.
        </p>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Nume afișat"
          name="displayName"
          defaultValue={profile.displayName}
          required
        />
        <Field
          label="Motocicletă (model)"
          name="bikeModel"
          defaultValue={profile.bikeModel ?? ""}
        />
        <Field
          label="An"
          name="bikeYear"
          defaultValue={profile.bikeYear ?? ""}
        />
        <Field
          label="Grupă sânge"
          name="bloodType"
          defaultValue={profile.bloodType ?? ""}
          placeholder="ex. A+"
        />
      </div>

      <Field
        label="Alergii / contraindicații"
        name="allergies"
        defaultValue={profile.allergies ?? ""}
        textarea
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="ICE — nume contact"
          name="iceContactName"
          defaultValue={profile.iceContactName ?? ""}
        />
        <Field
          label="ICE — telefon"
          name="iceContactPhone"
          defaultValue={profile.iceContactPhone ?? ""}
          placeholder="07xx xxx xxx"
        />
      </div>

      <Field
        label="Note medicale (opțional)"
        name="medicalNotes"
        defaultValue={profile.medicalNotes ?? ""}
        textarea
      />

      <button
        type="submit"
        disabled={pending}
        className="w-full max-w-xs rounded-md bg-[#E8402A] py-3 text-sm font-bold uppercase tracking-[0.14em] text-[#F0EDE6] transition hover:bg-[#cf3925] disabled:opacity-60 sm:w-auto"
        style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        {pending ? "Se salvează…" : "Salvează profilul"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
  placeholder,
  textarea,
}: {
  label: string;
  name: string;
  defaultValue: string;
  required?: boolean;
  placeholder?: string;
  textarea?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={name}
        className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--rt-text-muted)]"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={4}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className={fieldClass}
        />
      ) : (
        <input
          id={name}
          name={name}
          type="text"
          defaultValue={defaultValue}
          required={required}
          placeholder={placeholder}
          className={fieldClass}
        />
      )}
    </div>
  );
}
