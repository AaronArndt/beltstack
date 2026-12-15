import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { GROWING_BUSINESSES_PAGE_PROPS } from "@/lib/data/payrollBestForGrowingBusinesses";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/growing-businesses");

export default function BestPayrollForGrowingBusinessesPage() {
  return <BestForPageWithStructuredData {...GROWING_BUSINESSES_PAGE_PROPS} />;
}
