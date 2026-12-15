import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { HOME_SERVICES_PAGE_PROPS } from "@/lib/data/payrollBestForHomeServices";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/home-services");

export default function BestPayrollForHomeServicesPage() {
  return <BestForPageWithStructuredData {...HOME_SERVICES_PAGE_PROPS} />;
}
