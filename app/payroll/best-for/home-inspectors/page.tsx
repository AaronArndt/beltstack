import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HOME_INSPECTORS_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/home-inspectors");

export default function BestPayrollForHomeInspectorsPage() {
  return <BestForPageWithStructuredData {...HOME_INSPECTORS_PAGE_PROPS} />;
}
