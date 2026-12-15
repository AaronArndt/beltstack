import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { CLEANING_FRANCHISES_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/cleaning-franchises");

export default function BestPayrollForCleaningFranchisesPage() {
  return <BestForPageWithStructuredData {...CLEANING_FRANCHISES_PAGE_PROPS} />;
}
