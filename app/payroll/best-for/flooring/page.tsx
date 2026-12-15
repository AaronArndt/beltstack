import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { FLOORING_CONTRACTORS_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/flooring");

export default function BestPayrollForFlooringPage() {
  return <BestForPageWithStructuredData {...FLOORING_CONTRACTORS_PAGE_PROPS} />;
}
