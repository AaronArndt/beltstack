import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { ELECTRICIANS_PAGE_PROPS } from "@/lib/data/payrollBestForElectricians";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/electricians");

export default function BestPayrollForElectriciansPage() {
  return <BestForPageWithStructuredData {...ELECTRICIANS_PAGE_PROPS} />;
}
