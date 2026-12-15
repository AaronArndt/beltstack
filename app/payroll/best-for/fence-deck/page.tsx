import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { FENCE_DECK_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/fence-deck");

export default function BestPayrollForFenceDeckPage() {
  return <BestForPageWithStructuredData {...FENCE_DECK_PAGE_PROPS} />;
}
