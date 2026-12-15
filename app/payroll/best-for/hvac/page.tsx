import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HVAC_PAGE_PROPS } from "@/lib/data/payrollBestForHvac";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/hvac");

export default function BestPayrollForHvacPage() {
  return <BestForPageWithStructuredData {...HVAC_PAGE_PROPS} />;
}
