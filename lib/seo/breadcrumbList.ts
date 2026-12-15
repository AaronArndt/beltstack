import { absoluteCanonicalUrl } from "@/lib/seo/siteMetadata";

export type BreadcrumbListItem = {
  label: string;
  href?: string;
};

/**
 * BreadcrumbList from the visible trail.
 * Google requires an item URL on every step except the last. Unlinked
 * intermediate names are omitted and the remaining positions are renumbered.
 * No URL is invented for a step the visible nav does not link. The current
 * page uses currentPath when that crumb has no href. Returns null unless at
 * least two steps remain and every intermediate step has an absolute URL.
 */
export function breadcrumbListJsonLd(
  items: BreadcrumbListItem[],
  currentPath: string
): Record<string, unknown> | null {
  const cleaned = items
    .map((item) => ({
      label: item.label.trim(),
      href: item.href?.trim() || undefined,
    }))
    .filter((item) => item.label.length > 0);
  if (cleaned.length < 2) return null;

  const linked = cleaned.flatMap((item, index) => {
    const isLast = index === cleaned.length - 1;
    const path = item.href ?? (isLast ? currentPath : undefined);
    if (!path) return [];
    return [{ name: item.label, item: absoluteCanonicalUrl(path) }];
  });
  if (linked.length < 2) return null;

  const itemListElement = linked.map((entry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: entry.name,
    item: entry.item,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}
