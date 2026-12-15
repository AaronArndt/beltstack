import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { MOBILE_MECHANICS_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/mobile-mechanics");

export default function BestPayrollForMobileMechanicsPage() {
  return <BestForPageWithStructuredData {...MOBILE_MECHANICS_PAGE_PROPS} />;
}
