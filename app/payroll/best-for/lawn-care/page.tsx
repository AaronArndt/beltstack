import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { LAWN_CARE_PAGE_PROPS } from "@/lib/data/payrollBestForLawnCare";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/lawn-care");

export default function BestPayrollForLawnCarePage() {
  return <BestForPageWithStructuredData {...LAWN_CARE_PAGE_PROPS} />;
}
