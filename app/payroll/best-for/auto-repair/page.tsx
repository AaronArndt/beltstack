import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { AUTO_REPAIR_PAGE_PROPS } from "@/lib/data/payrollBestForAutoRepair";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/auto-repair");

export default function BestPayrollForAutoRepairPage() {
  return <BestForPageWithStructuredData {...AUTO_REPAIR_PAGE_PROPS} />;
}
