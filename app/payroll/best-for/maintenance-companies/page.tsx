import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { MAINTENANCE_COMPANIES_PAGE_PROPS } from "@/lib/data/payrollBestForMaintenanceCompanies";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/maintenance-companies");

export default function BestPayrollForMaintenanceCompaniesPage() {
  return <BestForPageWithStructuredData {...MAINTENANCE_COMPANIES_PAGE_PROPS} />;
}
