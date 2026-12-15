import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { PAINTERS_PAGE_PROPS } from "@/lib/data/payrollBestForPainters";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/painters");

export default function BestPayrollForPaintersPage() {
  return <BestForPageWithStructuredData {...PAINTERS_PAGE_PROPS} />;
}
