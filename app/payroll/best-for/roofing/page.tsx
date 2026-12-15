import { BestForPageWithStructuredData } from "@/components/best/BestForPageWithStructuredData";
import { ROOFING_PAGE_PROPS } from "@/lib/data/payrollBestForRoofing";
import { canonicalMetadata } from "@/lib/seo/siteMetadata";

export const metadata = canonicalMetadata("/payroll/best-for/roofing");

export default function BestPayrollForRoofingPage() {
  return <BestForPageWithStructuredData {...ROOFING_PAGE_PROPS} />;
}
