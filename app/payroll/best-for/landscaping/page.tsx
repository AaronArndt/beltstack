import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { LANDSCAPING_PAGE_PROPS } from "@/lib/data/payrollBestForLandscaping";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/landscaping");

export default function BestPayrollForLandscapingPage() {
  return <BestForPageWithStructuredData {...LANDSCAPING_PAGE_PROPS} />;
}
