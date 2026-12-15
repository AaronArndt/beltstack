import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { EVENT_SERVICES_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/event-services");

export default function BestPayrollForEventServicesPage() {
  return <BestForPageWithStructuredData {...EVENT_SERVICES_PAGE_PROPS} />;
}
