import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { PEST_CONTROL_PAGE_PROPS } from "@/lib/data/payrollBestForPestControl";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/pest-control");

export default function BestPayrollForPestControlPage() {
  return <BestForPageWithStructuredData {...PEST_CONTROL_PAGE_PROPS} />;
}
