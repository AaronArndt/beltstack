import { notFound } from "next/navigation";
import { ReviewTemplate } from "@/components/reviews/ReviewTemplate";
import { getHrReviewBySlug, getHrReviewSlugs } from "@/lib/data/hrReviews";
import { getHrAlternativesPage } from "@/lib/data/hrAlternatives";
import type { Metadata } from "next";
import { getHrReviewUrl, getHrAlternativeUrl } from "@/lib/routes";
import { SEO_YEAR, siteMetadata } from "@/lib/seo/siteMetadata";

export async function generateStaticParams() {
  const slugs = getHrReviewSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function HrReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = getHrReviewBySlug(slug);
  if (!data) notFound();
  const alternativesPage = getHrAlternativesPage(slug);
  const reviewProps = {
    ...data,
    quickVerdict: data.quickVerdict,
    ...(alternativesPage && {
      alternativesPageHref: getHrAlternativeUrl(slug),
      alternativesPageLabel: `Best ${data.toolName} alternatives`,
    }),
  };

  return (
    <>
      <ReviewTemplate {...reviewProps} />
    </>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = getHrReviewBySlug(slug);
  if (!data) {
    return { title: "HR Software Reviews | BeltStack" };
  }
  const name = data.toolName;
  return siteMetadata({
    path: getHrReviewUrl(slug),
    title: `${name} Review (${SEO_YEAR}): Pricing, Features, Pros & Cons | BeltStack`,
    description: `Read our ${name} review covering pricing, features, pros and cons, best use cases, and whether it’s worth it for small businesses.`,
  });
}
