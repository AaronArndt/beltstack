import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HOURLY_EMPLOYEES_PAGE_PROPS } from "@/lib/data/payrollBestForHourlyEmployees";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/hourly-employees");

export default function BestPayrollForHourlyEmployeesPage() {
  return <BestForPageWithStructuredData {...HOURLY_EMPLOYEES_PAGE_PROPS} />;
}
