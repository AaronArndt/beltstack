import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SEO_YEAR, siteMetadata } from "@/lib/seo/siteMetadata";
import {
  getReputationManagementReviewBySlug,
  getReputationManagementReviewSlugs,
} from "@/lib/data/reputationManagementReviews";
import { getReputationManagementAlternativesPage } from "@/lib/data/reputationManagementAlternatives";
import { getReputationManagementAlternativeUrl, getReputationManagementReviewUrl } from "@/lib/routes";
import { ReviewPageClient } from "./ReviewPageClient";

type Props = { params: Promise<{ slug: string }> };

export default async function ReputationManagementReviewPage({ params }: Props) {
  const { slug } = await params;
  const data = getReputationManagementReviewBySlug(slug);
  if (!data) notFound();
  const alternativesPage = getReputationManagementAlternativesPage(slug);
  const reviewProps = {
    ...data,
    ...(alternativesPage && {
      alternativesPageHref: getReputationManagementAlternativeUrl(slug),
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
  const data = getReputationManagementReviewBySlug(slug);
  if (!data) return { title: "Reputation Management Software Reviews | BeltStack" };
  const name = data.toolName;
  const title =
    slug === "birdeye"
      ? `Birdeye Review (${SEO_YEAR}): How Custom Pricing Works | BeltStack`
      : `${name} Review (${SEO_YEAR}): Pricing, Features, Pros & Cons | BeltStack`;
  const description =
    slug === "birdeye"
      ? "Learn how Birdeye's custom pricing works, what affects software costs, and whether its reputation management tools fit your business."
      : `Read our ${name} review covering pricing, features, pros and cons, best use cases, and whether it’s worth it for small businesses.`;
  return siteMetadata({
    path: getReputationManagementReviewUrl(slug),
    title,
    description,
  });
}

export function generateStaticParams() {
  return getReputationManagementReviewSlugs().map((slug) => ({ slug }));
}
