import type { Metadata } from "next";
import { siteMetadata } from "@/lib/seo/siteMetadata";

/** Wraps only the category hub page. Descendant routes live outside this group. */
export const metadata: Metadata = siteMetadata({
  path: "/inventory",
  title: "Inventory Software for Small Businesses: Reviews, Comparisons & Tools (2026) | BeltStack",
  description:
    "Explore inventory software reviews, comparisons, buying guides, and recommendations for stock tracking, purchasing, and warehouse operations.",
});

export default function CategoryHubLayout({ children }: { children: React.ReactNode }) {
  return children;
}
