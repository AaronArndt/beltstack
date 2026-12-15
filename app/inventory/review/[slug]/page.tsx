import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getInventoryReviewBySlug, getInventoryReviewSlugs } from "@/lib/data/inventoryReviews";
import { getInventoryAlternativesPage } from "@/lib/data/inventoryAlternatives";
import { getInventoryReviewUrl, getInventoryAlternativeUrl } from "@/lib/routes";
import { SEO_YEAR, siteMetadata } from "@/lib/seo/siteMetadata";
import { ReviewPageClient } from "./ReviewPageClient";

type Props = { params: Promise<{ slug: string }> };

export default async function InventoryReviewPage({ params }: Props) {
  const { slug } = await params;
  const data = getInventoryReviewBySlug(slug);
  if (!data) notFound();
  const alternativesPage = getInventoryAlternativesPage(slug);
  const reviewProps = {
    ...data,
    ...(alternativesPage && {
      alternativesPageHref: getInventoryAlternativeUrl(slug),
      alternativesPageLabel: `Best ${data.toolName} alternatives`,
    }),
  };
  return (
    <>
      <ReviewPageClient {...reviewProps} />
    </>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = getInventoryReviewBySlug(slug);
  if (!data) return { title: "Inventory Software Reviews | BeltStack" };
  const name = data.toolName;
  return siteMetadata({
    path: getInventoryReviewUrl(slug),
    title: `${name} Review (${SEO_YEAR}): Pricing, Features, Pros & Cons | BeltStack`,
    description: `Read our ${name} review covering pricing, features, pros and cons, best use cases, and whether it’s worth it for small businesses.`,
  });
}

export function generateStaticParams() {
  return getInventoryReviewSlugs().map((slug) => ({ slug }));
}

