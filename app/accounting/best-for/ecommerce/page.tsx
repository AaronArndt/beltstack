import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { ECOMMERCE_PAGE_PROPS } from "@/lib/data/accountingBestForEcommerce";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/accounting/best-for/ecommerce");

export default function BestAccountingForEcommercePage() {
  return <BestForPageWithStructuredData {...ECOMMERCE_PAGE_PROPS} />;
}
