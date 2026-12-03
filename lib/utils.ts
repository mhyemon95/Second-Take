export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatRuntime(minutes: number | null | undefined): string | null {
  if (!minutes || minutes <= 0) return null;
  return `${Math.round(minutes)} min`;
}

/** Round a 0–5 score to the nearest half star. */
export function toHalfStars(rating: number | null | undefined): number | null {
  if (typeof rating !== "number" || Number.isNaN(rating)) return null;
  return Math.min(5, Math.max(0, Math.round(rating * 2) / 2));
}

/** Split CMS plain text into paragraphs on blank lines. */
export function toParagraphs(text: string | null | undefined): string[] {
  if (!text) return [];
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function formatDate(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
}

export function genreLabel(genres: { title: string }[]): string {
  return genres.map((g) => g.title).join(", ");
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

/** Average rounded to the nearest half star; null when there are no values. */
export function averageHalfStars(values: Array<number | null | undefined>): number | null {
  const nums = values.filter((v): v is number => typeof v === "number");
  if (nums.length === 0) return null;
  return toHalfStars(nums.reduce((a, b) => a + b, 0) / nums.length);
}

export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined) ??
    "http://localhost:3000";
  return url.replace(/\/$/, "");
}
