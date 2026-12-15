import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SEO_YEAR, siteMetadata } from "@/lib/seo/siteMetadata";
import { getSeoToolsReviewBySlug, getSeoToolsReviewSlugs } from "@/lib/data/seoToolsReviews";
import { getSeoToolsAlternativesPage } from "@/lib/data/seoToolsAlternatives";
import { getSeoToolsAlternativeUrl, getSeoToolsReviewUrl } from "@/lib/routes";
import { ReviewPageClient } from "./ReviewPageClient";

type Props = { params: Promise<{ slug: string }> };

export default async function SeoToolsReviewPage({ params }: Props) {
  const { slug } = await params;
  const data = getSeoToolsReviewBySlug(slug);
  if (!data) notFound();
  const alternativesPage = getSeoToolsAlternativesPage(slug);
  const reviewProps = {
    ...data,
    ...(alternativesPage && {
      alternativesPageHref: getSeoToolsAlternativeUrl(slug),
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
  const data = getSeoToolsReviewBySlug(slug);
  if (!data) return { title: "SEO Software Reviews | BeltStack" };
  const name = data.toolName;
  return siteMetadata({
    path: getSeoToolsReviewUrl(slug),
    title: `${name} Review (${SEO_YEAR}): Pricing, Features, Pros & Cons | BeltStack`,
    description: `Read our ${name} review covering pricing, features, pros and cons, best use cases, and whether it’s worth it for small businesses.`,
  });
}

export function generateStaticParams() {
  return getSeoToolsReviewSlugs().map((slug) => ({ slug }));
}
