"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          setDone(false);
        }
      }}
      className="rounded-md border border-[var(--rt-border-strong)] bg-[var(--rt-surface-2)] px-3 py-2 text-xs font-medium uppercase tracking-[0.1em] text-[var(--rt-text-secondary)] transition hover:border-[var(--rt-border-strong)] hover:text-[var(--rt-text)]"
    >
      {done ? "Copiat" : "Copiază link"}
    </button>
  );
}
