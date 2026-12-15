import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { CLEANING_PAGE_PROPS } from "@/lib/data/payrollBestForCleaning";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/cleaning-business");

export default function BestPayrollForCleaningBusinessPage() {
  return <BestForPageWithStructuredData {...CLEANING_PAGE_PROPS} />;
}
