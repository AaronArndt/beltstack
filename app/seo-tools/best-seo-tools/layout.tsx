import type { Metadata } from "next";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

/** Leaf layout: this directory has no child routes, so the canonical cannot be inherited. */
export const metadata: Metadata = canonicalMetadata("/seo-tools/best-seo-tools");

export default function BestSeoToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
