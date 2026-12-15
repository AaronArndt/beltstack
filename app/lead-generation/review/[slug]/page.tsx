import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SEO_YEAR, siteMetadata } from "@/lib/seo/siteMetadata";
import { getLeadGenerationReviewBySlug, getLeadGenerationReviewSlugs } from "@/lib/data/leadGenerationReviews";
import { getLeadGenerationAlternativesPage } from "@/lib/data/leadGenerationAlternatives";
import { getLeadGenerationAlternativeUrl, getLeadGenerationReviewUrl } from "@/lib/routes";
import { ReviewPageClient } from "./ReviewPageClient";

type Props = { params: Promise<{ slug: string }> };

export default async function LeadGenerationReviewPage({ params }: Props) {
  const { slug } = await params;
  const data = getLeadGenerationReviewBySlug(slug);
  if (!data) notFound();
  const alternativesPage = getLeadGenerationAlternativesPage(slug);
  const reviewProps = {
    ...data,
    ...(alternativesPage && {
      alternativesPageHref: getLeadGenerationAlternativeUrl(slug),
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
  const data = getLeadGenerationReviewBySlug(slug);
  if (!data) return { title: "Lead Generation Software Reviews | BeltStack" };
  const name = data.toolName;
  return siteMetadata({
    path: getLeadGenerationReviewUrl(slug),
    title: `${name} Review (${SEO_YEAR}): Pricing, Features, Pros & Cons | BeltStack`,
    description: `Read our ${name} review covering pricing, features, pros and cons, best use cases, and whether it’s worth it for small businesses.`,
  });
}

export function generateStaticParams() {
  return getLeadGenerationReviewSlugs().map((slug) => ({ slug }));
}
