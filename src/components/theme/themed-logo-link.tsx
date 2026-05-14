"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { startTransition, useEffect, useState } from "react";
import { Logo } from "@/components/logo";

export function ThemedLogoLink({
  href,
  size = "small" as const,
}: {
  href: string;
  size?: "small" | "default" | "compact";
}) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    startTransition(() => setMounted(true));
  }, []);

  const variant =
    mounted && resolvedTheme === "light" ? ("light" as const) : ("dark" as const);

  return (
    <Link href={href} className="min-w-0 shrink">
      <Logo size={size} variant={variant} />
    </Link>
  );
}
