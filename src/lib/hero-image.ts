import fs from "node:fs";
import path from "node:path";

/** Imagine default hero (dacă nu există fișier în `public/` și nu e setat env). */
export const HERO_IMAGE_DEFAULT =
  "https://images.unsplash.com/photo-1568772585407-9361e9acc76f?auto=format&fit=crop&q=85&w=1800";

/** Numele de fișier recunoscute automat în `public/` (fără să setezi .env). */
const AUTO_HERO_FILENAMES = [
  "hero-background.jpg",
  "hero-background.jpeg",
  "hero-background.webp",
  "hero-background.png",
  "hero.jpg",
  "hero.jpeg",
  "hero.webp",
  "hero.png",
];

function normalizePublicPathOrUrl(v: string): string {
  const t = v.trim();
  if (/^https?:\/\//i.test(t)) return t;
  let s = t.replace(/^\.?\//, "");
  if (s.toLowerCase().startsWith("public/")) {
    s = s.slice("public/".length);
  }
  if (!s.startsWith("/")) s = `/${s}`;
  return s;
}

/**
 * Surse, în ordine:
 * 1. `NEXT_PUBLIC_HERO_BG` — `/fisier.ext` (din `public/`) sau URL `https://...`
 * 2. Primul fișier găsit din lista `AUTO_HERO_FILENAMES` în `public/`
 * 3. Imagine stock implicită
 */
export function getHeroBackgroundSrc(): string {
  const fromEnv = process.env.NEXT_PUBLIC_HERO_BG?.trim();
  if (fromEnv) return normalizePublicPathOrUrl(fromEnv);

  try {
    const publicDir = path.join(process.cwd(), "public");
    for (const name of AUTO_HERO_FILENAMES) {
      if (fs.existsSync(path.join(publicDir, name))) {
        return `/${name}`;
      }
    }
  } catch {
    // fs indisponibil (ex. edge) — folosim default
  }

  return HERO_IMAGE_DEFAULT;
}

export function isRemoteImageSrc(src: string): boolean {
  return /^https?:\/\//i.test(src);
}

/** False = poză ta (locală sau URL non-stock) → putem face fundalul mai vizibil. */
export function isDefaultHeroStock(src: string): boolean {
  return src === HERO_IMAGE_DEFAULT || src.includes("images.unsplash.com");
}
