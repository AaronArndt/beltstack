import type { Metadata } from "next";
import { BestWebsiteBuildersPageClient } from "./BestWebsiteBuildersPageClient";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata: Metadata = {
  ...canonicalMetadata("/website-builders/best-website-builders"),
  title: "Best Website Builders (2026) | BeltStack",
  description:
    "2026 rankings of the best website builders for small businesses, contractors, and local SEO—Wix, Squarespace, Shopify, Webflow, Duda, GoDaddy, Hostinger—with reviews and comparisons.",
};

export default function BestWebsiteBuildersPage() {
  return <BestWebsiteBuildersPageClient />;
}
