import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { MOVING_PAGE_PROPS } from "@/lib/data/payrollBestForMoving";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/moving");

export default function BestPayrollForMovingPage() {
  return <BestForPageWithStructuredData {...MOVING_PAGE_PROPS} />;
}
