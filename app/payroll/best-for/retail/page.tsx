import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { RETAIL_PAGE_PROPS } from "@/lib/data/payrollBestForRetail";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/retail");

export default function BestPayrollForRetailPage() {
  return <BestForPageWithStructuredData {...RETAIL_PAGE_PROPS} />;
}
