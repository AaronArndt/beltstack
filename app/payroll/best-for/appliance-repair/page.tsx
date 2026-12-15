import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { APPLIANCE_REPAIR_PAGE_PROPS } from "@/lib/data/payrollBestForExtendedServiceTrades2026";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/appliance-repair");

export default function BestPayrollForApplianceRepairPage() {
  return <BestForPageWithStructuredData {...APPLIANCE_REPAIR_PAGE_PROPS} />;
}
