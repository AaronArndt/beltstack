import type { Metadata } from "next";
import { siteMetadata } from "@/lib/seo/siteMetadata";

/** Wraps only the category hub page. Descendant routes live outside this group. */
export const metadata: Metadata = siteMetadata({
  path: "/accounting",
  title: "Accounting Software for Small Businesses: Reviews, Comparisons & Tools (2026) | BeltStack",
  description:
    "Explore accounting software reviews, comparisons, pricing guides, and recommendations to find the right tools for your small business.",
});

export default function CategoryHubLayout({ children }: { children: React.ReactNode }) {
  return children;
}
