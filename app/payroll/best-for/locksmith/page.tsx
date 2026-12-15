import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { LOCKSMITH_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/locksmith");

export default function BestPayrollForLocksmithPage() {
  return <BestForPageWithStructuredData {...LOCKSMITH_PAGE_PROPS} />;
}
