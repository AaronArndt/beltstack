import type { Metadata } from "next";
import HomeClient from "./HomeClient";
import { absoluteCanonicalUrl, canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata: Metadata = {
  ...canonicalMetadata("/"),
  openGraph: { url: absoluteCanonicalUrl("/") },
};

export default function Home() {
  return <HomeClient />;
}

