/**
 * Audience named in a best-for title.
 * "Best Payroll Software for HVAC Companies (2026)" → "HVAC companies".
 * "Best Payroll Software for Restaurants (2026)" → "restaurants".
 */
export function useCasePhraseFromBestForTitle(title: string, fallback = ""): string {
  const head = (title.split("|")[0] ?? title).trim();
  const withoutYear = head.replace(/\s*\(\d{4}\)\s*$/u, "").trim();
  const marker = " for ";
  const idx = withoutYear.toLowerCase().lastIndexOf(marker);
  const raw = (idx >= 0 ? withoutYear.slice(idx + marker.length) : fallback).trim();
  if (!raw) return fallback;
  return raw
    .split(/\s+/)
    .map((word) => {
      const core = word.replace(/[^A-Za-z0-9&]/g, "");
      const isAcronym = core.length > 1 && core === core.toUpperCase() && /[A-Z]/.test(core);
      if (isAcronym) return word;
      return word.toLowerCase();
    })
    .join(" ");
}
