import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getHelpdeskReviewBySlug, getHelpdeskReviewSlugs } from "@/lib/data/helpdeskReviews";
import { getHelpdeskAlternativesPage } from "@/lib/data/helpdeskAlternatives";
import { getHelpdeskReviewUrl, getHelpdeskAlternativeUrl } from "@/lib/routes";
import { SEO_YEAR, siteMetadata } from "@/lib/seo/siteMetadata";
import { ReviewPageClient } from "./ReviewPageClient";

type Props = { params: Promise<{ slug: string }> };

export default async function HelpdeskReviewPage({ params }: Props) {
  const { slug } = await params;
  const data = getHelpdeskReviewBySlug(slug);
  if (!data) notFound();
  const alternativesPage = getHelpdeskAlternativesPage(slug);
  const reviewProps = {
    ...data,
    ...(alternativesPage && {
      alternativesPageHref: getHelpdeskAlternativeUrl(slug),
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
  const data = getHelpdeskReviewBySlug(slug);
  if (!data) return { title: "Helpdesk Software Reviews | BeltStack" };
  const name = data.toolName;
  return siteMetadata({
    path: getHelpdeskReviewUrl(slug),
    title: `${name} Review (${SEO_YEAR}): Pricing, Features, Pros & Cons | BeltStack`,
    description: `Read our ${name} review covering pricing, features, pros and cons, best use cases, and whether it’s worth it for small businesses.`,
  });
}

export function generateStaticParams() {
  return getHelpdeskReviewSlugs().map((slug) => ({ slug }));
}
