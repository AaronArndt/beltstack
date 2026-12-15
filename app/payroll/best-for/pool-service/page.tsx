import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { POOL_SERVICE_PAGE_PROPS } from "@/lib/data/payrollBestForPoolService";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/pool-service");

export default function BestPayrollForPoolServicePage() {
  return <BestForPageWithStructuredData {...POOL_SERVICE_PAGE_PROPS} />;
}
