import { notFound } from "next/navigation";
import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import {
  getSeoToolsBestForMetaKeywords,
  getSeoToolsBestForPageProps,
  getSeoToolsBestForSlugs,
} from "@/lib/data/seoToolsBestForPages";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

type Props = { params: Promise<{ scenario: string }> };

export default async function SeoToolsBestForScenarioPage({ params }: Props) {
  const { scenario } = await params;
  const props = getSeoToolsBestForPageProps(scenario);
  if (!props) notFound();
  return <BestForPageWithStructuredData {...props} />;
}

export function generateStaticParams() {
  return getSeoToolsBestForSlugs().map((scenario) => ({ scenario }));
}

export async function generateMetadata({ params }: Props) {
  const { scenario } = await params;
  const props = getSeoToolsBestForPageProps(scenario);
  if (!props) return { title: "Best SEO Tools" };
  const description =
    props.subtitle.length > 165 ? `${props.subtitle.slice(0, 162).trim()}…` : props.subtitle;
  const keywords = getSeoToolsBestForMetaKeywords(scenario);
  return {
    ...canonicalMetadata(`/seo-tools/best-for/${scenario}`),
    title: `${props.title} | BeltStack`,
    description,
    ...(keywords?.length ? { keywords } : {}),
  };
}
