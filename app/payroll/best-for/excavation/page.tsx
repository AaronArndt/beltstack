import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { EXCAVATION_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/excavation");

export default function BestPayrollForExcavationPage() {
  return <BestForPageWithStructuredData {...EXCAVATION_PAGE_PROPS} />;
}
