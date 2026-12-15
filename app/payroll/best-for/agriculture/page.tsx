import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { AGRICULTURE_PAGE_PROPS } from "@/lib/data/payrollBestForAgriculture";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/agriculture");

export default function BestPayrollForAgriculturePage() {
  return <BestForPageWithStructuredData {...AGRICULTURE_PAGE_PROPS} />;
}
