import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SEO_YEAR, siteMetadata } from "@/lib/seo/siteMetadata";
import { getCallTrackingReviewBySlug, getCallTrackingReviewSlugs } from "@/lib/data/callTrackingReviews";
import { getCallTrackingAlternativesPage } from "@/lib/data/callTrackingAlternatives";
import { getCallTrackingAlternativeUrl, getCallTrackingReviewUrl } from "@/lib/routes";
import { ReviewPageClient } from "./ReviewPageClient";

type Props = { params: Promise<{ slug: string }> };

export default async function CallTrackingReviewPage({ params }: Props) {
  const { slug } = await params;
  const data = getCallTrackingReviewBySlug(slug);
  if (!data) notFound();
  const alternativesPage = getCallTrackingAlternativesPage(slug);
  const reviewProps = {
    ...data,
    ...(alternativesPage && {
      alternativesPageHref: getCallTrackingAlternativeUrl(slug),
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
  const data = getCallTrackingReviewBySlug(slug);
  if (!data) return { title: "Call Tracking Software Reviews | BeltStack" };
  const name = data.toolName;
  return siteMetadata({
    path: getCallTrackingReviewUrl(slug),
    title: `${name} Review (${SEO_YEAR}): Pricing, Features, Pros & Cons | BeltStack`,
    description: `Read our ${name} review covering pricing, features, pros and cons, best use cases, and whether it’s worth it for small businesses.`,
  });
}

export function generateStaticParams() {
  return getCallTrackingReviewSlugs().map((slug) => ({ slug }));
}
