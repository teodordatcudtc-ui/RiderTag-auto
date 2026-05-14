export function publicProfileUrl(slug: string): string {
  const base = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/$/, "");
  if (!base) return `/p/${slug}`;
  return `${base}/p/${slug}`;
}
