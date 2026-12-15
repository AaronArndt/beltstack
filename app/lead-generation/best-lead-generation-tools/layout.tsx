import type { Metadata } from "next";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

/** Leaf layout: this directory has no child routes, so the canonical cannot be inherited. */
export const metadata: Metadata = canonicalMetadata("/lead-generation/best-lead-generation-tools");

export default function BestLeadGenerationToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
