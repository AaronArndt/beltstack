"use client";

import { usePathname } from "next/navigation";
import { breadcrumbListJsonLd, type BreadcrumbListItem } from "@/lib/seo/breadcrumbList";

/** JSON-LD for an existing visible breadcrumb. Renders no extra layout. */
export function BreadcrumbListJsonLd({ items }: { items: BreadcrumbListItem[] }) {
  const pathname = usePathname() || "/";
  const data = breadcrumbListJsonLd(items, pathname);
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
