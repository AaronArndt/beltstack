import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { buildBestForMetaTitle } from "@/lib/seo/bestForTitles";
import { SMALL_BUSINESS_PAGE_PROPS } from "@/lib/data/invoicingBestForSmallBusiness";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export default function BestInvoicingForSmallBusinessPage() {
  return <BestForPageWithStructuredData {...SMALL_BUSINESS_PAGE_PROPS} />;
}

export function generateMetadata() {
  return {
    ...canonicalMetadata("/invoicing/best-for/small-business"),
    title: buildBestForMetaTitle("Best Invoicing Software for Small Businesses (2026)"),
    description:
      "Compare the best invoicing software for small businesses: FreshBooks, QuickBooks, Wave, Zoho Invoice. Invoice creation, payment tracking, and integrations.",
  };
}
