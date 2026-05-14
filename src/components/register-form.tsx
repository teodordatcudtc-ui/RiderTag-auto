"use client";

import { useActionState } from "react";
import { registerAction } from "@/lib/actions/auth";

const inputClass =
  "rounded-md border border-[var(--rt-input-border)] bg-[var(--rt-input-bg)] px-3 py-2.5 text-[var(--rt-text)] outline-none transition placeholder:text-[var(--rt-input-placeholder)] focus:border-[#E8402A] focus:ring-1 focus:ring-[#E8402A]/30";

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, null);

  return (
    <form action={action} className="flex flex-col gap-5">
      {state?.error ? (
        <p
          role="alert"
          className="rounded-md border border-[#E8402A]/40 bg-[#E8402A]/10 px-3 py-2 text-sm text-[var(--rt-text)]"
        >
          {state.error}
        </p>
      ) : null}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="displayName"
          className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--rt-text-muted)]"
        >
          Nume afișat pe profil
        </label>
        <input
          id="displayName"
          name="displayName"
          type="text"
          autoComplete="name"
          required
          placeholder="ex. Andrei Pop"
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="email"
          className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--rt-text-muted)]"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClass}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="password"
          className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--rt-text-muted)]"
        >
          Parolă (min. 8 caractere)
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-1 w-full rounded-md bg-[#E8402A] py-3 text-sm font-bold uppercase tracking-[0.14em] text-[#F0EDE6] transition hover:bg-[#cf3925] disabled:opacity-60"
        style={{ fontFamily: "var(--font-barlow-condensed), sans-serif" }}
      >
        {pending ? "Se creează contul…" : "Creează profil"}
      </button>
    </form>
  );
}
