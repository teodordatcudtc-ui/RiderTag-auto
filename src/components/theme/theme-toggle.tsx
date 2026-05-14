"use client";

import { useTheme } from "next-themes";
import { startTransition, useEffect, useState } from "react";

const btnBase =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8402A]";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    startTransition(() => setMounted(true));
  }, []);

  if (!mounted) {
    return (
      <span
        className={`${btnBase} border-[var(--rt-border)] bg-[var(--rt-surface)]`}
        aria-hidden
      />
    );
  }

  const isLight = resolvedTheme === "light";

  return (
    <button
      type="button"
      className={`${btnBase} border-[var(--rt-border)] bg-[var(--rt-surface)] text-[var(--rt-text-secondary)] hover:border-[var(--rt-border-strong)] hover:bg-[var(--rt-surface-2)] hover:text-[var(--rt-text)]`}
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-label={isLight ? "Activează tema întunecată" : "Activează tema deschisă"}
      title={isLight ? "Temă întunecată" : "Temă deschisă"}
    >
      {isLight ? <IconMoon /> : <IconSun />}
    </button>
  );
}

function IconSun() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
