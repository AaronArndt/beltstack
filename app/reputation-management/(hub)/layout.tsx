import type { Metadata } from "next";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

/** Wraps only the category hub page. Descendant routes live outside this group. */
export const metadata: Metadata = canonicalMetadata("/reputation-management");

export default function CategoryHubLayout({ children }: { children: React.ReactNode }) {
  return children;
}
