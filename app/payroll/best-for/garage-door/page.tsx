import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { GARAGE_DOOR_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/garage-door");

export default function BestPayrollForGarageDoorPage() {
  return <BestForPageWithStructuredData {...GARAGE_DOOR_PAGE_PROPS} />;
}
