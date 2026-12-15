import { notFound } from "next/navigation";
import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import {
  EMAIL_MARKETING_BEST_FOR_METADATA_BY_SLUG,
  getEmailMarketingBestForPageProps,
  getEmailMarketingBestForSlugs,
} from "@/lib/data/emailMarketingBestForPages";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

type Props = { params: Promise<{ scenario: string }> };

export default async function EmailMarketingBestForScenarioPage({ params }: Props) {
  const { scenario } = await params;
  const props = getEmailMarketingBestForPageProps(scenario);
  if (!props) notFound();
  return <BestForPageWithStructuredData {...props} />;
}

export function generateStaticParams() {
  return getEmailMarketingBestForSlugs().map((scenario) => ({ scenario }));
}

export async function generateMetadata({ params }: Props) {
  const { scenario } = await params;
  const props = getEmailMarketingBestForPageProps(scenario);
  const meta = EMAIL_MARKETING_BEST_FOR_METADATA_BY_SLUG[scenario];
  if (!props) return { title: "Best Email Marketing" };
  return {
    ...canonicalMetadata(`/email-marketing/best-for/${scenario}`),
    title: meta?.title ?? `${props.title} | BeltStack`,
    description: meta?.description ?? props.subtitle,
    keywords: meta?.keywords,
  };
}
