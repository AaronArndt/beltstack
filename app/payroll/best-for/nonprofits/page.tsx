import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { NONPROFITS_PAGE_PROPS } from "@/lib/data/payrollBestForNonprofits";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/nonprofits");

export default function BestPayrollForNonprofitsPage() {
  return <BestForPageWithStructuredData {...NONPROFITS_PAGE_PROPS} />;
}
