import type { Metadata } from "next";

/**
 * Internal search results stay out of the index.
 * Canonical is omitted on purpose: /search and its query variants must not
 * inherit or declare the homepage canonical, and each query is not its own URL.
 */
export const metadata: Metadata = {
  title: "Search | BeltStack",
  robots: { index: false, follow: false },
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
